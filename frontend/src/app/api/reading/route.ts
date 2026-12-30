import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { ReadingPassageEntry } from '@/types';
import { getDatabaseFilePath } from '@/shared/lib/database-path';
import { tryFetchBackend } from '@/shared/lib/backend-client';

let cachedReadingLevel: string | null = null;
let cachedReadingStories: ReadingPassageEntry[] = [];

function loadReadingLevel(lvl: string): ReadingPassageEntry[] {
  const normLevel = (lvl || 'ALL').toUpperCase();
  if (cachedReadingLevel === normLevel && cachedReadingStories.length > 0) {
    return cachedReadingStories;
  }
  const dataDir = path.dirname(getDatabaseFilePath('reading-n5.json'));

  if (normLevel === 'ALL') {
    try {
      const unifiedPath = path.join(dataDir, 'reading.json');
      if (fs.existsSync(unifiedPath)) {
        const items = JSON.parse(fs.readFileSync(unifiedPath, 'utf-8'));
        cachedReadingLevel = 'ALL';
        cachedReadingStories = items;
        return items;
      }
      const levels = ['n5', 'n4', 'n3', 'n2', 'n1'];
      let all: ReadingPassageEntry[] = [];
      for (const l of levels) {
        const p = path.join(dataDir, `reading-${l}.json`);
        if (fs.existsSync(p)) {
          all = all.concat(JSON.parse(fs.readFileSync(p, 'utf-8')));
        }
      }
      cachedReadingLevel = 'ALL';
      cachedReadingStories = all;
      return all;
    } catch (e) {
      console.error('Failed reading ALL reading levels', e);
    }
  }

  const levelPath = path.join(dataDir, `reading-${normLevel.toLowerCase()}.json`);
  try {
    if (fs.existsSync(levelPath)) {
      const items = JSON.parse(fs.readFileSync(levelPath, 'utf-8'));
      cachedReadingLevel = normLevel;
      cachedReadingStories = items;
      return items;
    }
  } catch (err) {
    console.error(`Error loading reading level ${normLevel}`, err);
  }

  // Fallback to legacy single file
  try {
    const p1Path = path.join(dataDir, 'reading-part1.json');
    if (fs.existsSync(p1Path)) {
      return JSON.parse(fs.readFileSync(p1Path, 'utf-8'));
    }
  } catch (err) {
    console.error('Error in reading fallback', err);
  }

  return [];
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  const level = searchParams.get('level') || 'ALL';
  const chapter = searchParams.get('chapter');
  const search = searchParams.get('search')?.trim().toLowerCase();
  const limit = Math.min(200, Math.max(1, Number(searchParams.get('limit')) || 30));
  const offset = Math.max(0, Number(searchParams.get('offset')) || 0);

  if (id) {
    const backendItem = await tryFetchBackend<ReadingPassageEntry>(
      `/api/reading/${encodeURIComponent(id)}`,
    );
    if (backendItem) {
      return NextResponse.json({ item: backendItem });
    }

    const allReadings = loadReadingLevel(level);
    let found = allReadings.find(r => r.id === id);
    if (!found) {
      const levels = ['n5', 'n4', 'n3', 'n2', 'n1'];
      for (const l of levels) {
        const p = getDatabaseFilePath(`reading-${l}.json`);
        if (fs.existsSync(p)) {
          const items: ReadingPassageEntry[] = JSON.parse(fs.readFileSync(p, 'utf-8'));
          found = items.find(r => r.id === id);
          if (found) break;
        }
      }
    }
    if (!found) {
      return NextResponse.json({ error: 'Reading passage not found' }, { status: 404 });
    }
    return NextResponse.json({ item: found });
  }

  const backendParams = new URLSearchParams();
  if (level && level !== 'ALL') backendParams.set('level', level);
  if (chapter && chapter !== 'ALL') backendParams.set('chapter', chapter);
  if (search) backendParams.set('search', search);
  backendParams.set('limit', String(limit));
  backendParams.set('offset', String(offset));

  const backendData = await tryFetchBackend<{
    items?: ReadingPassageEntry[];
    total?: number;
  }>('/api/reading', backendParams);

  if (backendData && Array.isArray(backendData.items)) {
    const items = backendData.items;
    const total = typeof backendData.total === 'number' ? backendData.total : items.length;
    const categoryCounts: Record<string, number> = {};
    for (const r of items) {
      const cid = r.categoryId || 'readcat_01_folktales';
      categoryCounts[cid] = (categoryCounts[cid] || 0) + 1;
    }
    return NextResponse.json({
      items,
      total,
      baseTotal: total,
      totalAll: total,
      categoryCounts,
      offset,
      limit,
      hasMore: offset + limit < total,
    });
  }

  const allReadings = loadReadingLevel(level);
  let baseFiltered = allReadings;

  if (level && level !== 'ALL') {
    baseFiltered = baseFiltered.filter(r => r.jlpt === level);
  }

  if (search) {
    baseFiltered = baseFiltered.filter(r =>
      r.title.toLowerCase().includes(search) ||
      r.japaneseTitle.includes(search) ||
      r.englishTitle.toLowerCase().includes(search) ||
      (r.globalNumberStr && r.globalNumberStr.toLowerCase().includes(search)) ||
      (r.categoryNumberStr && r.categoryNumberStr.toLowerCase().includes(search)) ||
      r.synopsis.toLowerCase().includes(search) ||
      r.paragraphs.some(p => p.japanese.includes(search) || p.romaji.toLowerCase().includes(search) || p.english.toLowerCase().includes(search)) ||
      r.vocabularyGlossary.some(v => v.word.includes(search) || v.english.toLowerCase().includes(search))
    );
  }

  // Calculate category counts based on baseFiltered
  const categoryCounts: Record<string, number> = {};
  for (const r of baseFiltered) {
    const cid = r.categoryId || 'readcat_01_folktales';
    categoryCounts[cid] = (categoryCounts[cid] || 0) + 1;
  }

  // Apply chapter filter if specified
  let finalFiltered = baseFiltered;
  if (chapter && chapter !== 'ALL') {
    finalFiltered = finalFiltered.filter(r => r.categoryId === chapter);
  }

  const paginatedItems = finalFiltered.slice(offset, offset + limit);

  return NextResponse.json({
    items: paginatedItems,
    total: finalFiltered.length,
    baseTotal: baseFiltered.length,
    totalAll: allReadings.length,
    categoryCounts,
    offset,
    limit,
    hasMore: offset + limit < finalFiltered.length
  });
}
