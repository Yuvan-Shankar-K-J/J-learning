import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { KanjiEntry } from '@/types';
import { getDatabaseFilePath } from '@/shared/lib/database-path';
import { tryFetchBackend } from '@/shared/lib/backend-client';

// Bounded single-level cache: only retains current active level to guarantee < 15MB RAM
let cachedLevel: string | null = null;
let cachedKanji: KanjiEntry[] = [];
let cachedPositionMap: Map<string, Set<string>> | null = null;

function getPositionMap(): Map<string, Set<string>> {
  if (cachedPositionMap) return cachedPositionMap;
  const map = new Map<string, Set<string>>();
  try {
    const prebuiltPath = getDatabaseFilePath('kanji-position-map.json');
    if (fs.existsSync(prebuiltPath)) {
      const parsed = JSON.parse(fs.readFileSync(prebuiltPath, 'utf-8')) as Record<string, string[]>;
      for (const [pos, list] of Object.entries(parsed)) {
        map.set(pos, new Set(list));
      }
      cachedPositionMap = map;
      return map;
    }
  } catch (err) {
    console.error('Failed loading kanji-position-map.json:', err);
  }
  cachedPositionMap = map;
  return map;
}

function loadKanjiLevel(lvl: string): KanjiEntry[] {
  const normLevel = (lvl || 'N5').toUpperCase();
  if (cachedLevel === normLevel && cachedKanji.length > 0) {
    return cachedKanji;
  }

  const dataDir = path.dirname(getDatabaseFilePath('kanji-catalog-n5.json'));

  if (normLevel === 'ALL') {
    // Ultra-light catalog mode for ALL levels (5.4 MB total vs 133 MB)
    try {
      const catalogs = ['n5', 'n4', 'n3', 'n1', 'n2'];
      let all: KanjiEntry[] = [];
      for (const c of catalogs) {
        const catPath = path.join(dataDir, `kanji-catalog-${c}.json`);
        if (fs.existsSync(catPath)) {
          all = all.concat(JSON.parse(fs.readFileSync(catPath, 'utf-8')));
        }
      }
      cachedLevel = 'ALL';
      cachedKanji = all;
      return all;
    } catch (e) {
      console.error('Failed to load ALL kanji catalogs', e);
    }
  }

  // Prefer lightweight catalog (< 5.5 MB) to stay safely within 400 MB Render limit
  const catalogPath = path.join(dataDir, `kanji-catalog-${normLevel.toLowerCase()}.json`);
  const detailPath = path.join(dataDir, `kanji-details-${normLevel.toLowerCase()}.json`);

  try {
    if (fs.existsSync(catalogPath)) {
      const items: KanjiEntry[] = JSON.parse(fs.readFileSync(catalogPath, 'utf-8'));
      cachedLevel = normLevel;
      cachedKanji = items;
      return items;
    } else if (fs.existsSync(detailPath)) {
      const items: KanjiEntry[] = JSON.parse(fs.readFileSync(detailPath, 'utf-8'));
      cachedLevel = normLevel;
      cachedKanji = items;
      return items;
    }
  } catch (err) {
    console.error(`Error loading kanji level ${normLevel}`, err);
  }

  // Fallback to legacy files if level files missing
  try {
    const p1Path = path.join(dataDir, 'kanji-part1.json');
    if (fs.existsSync(p1Path)) {
      const p1: KanjiEntry[] = JSON.parse(fs.readFileSync(p1Path, 'utf-8'));
      cachedLevel = normLevel;
      cachedKanji = p1;
      return p1;
    }
  } catch (err) {
    console.error('Error in kanji fallback', err);
  }

  return [];
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  const literal = searchParams.get('literal');
  const level = searchParams.get('level') || 'N5';
  const chapter = searchParams.get('chapter');
  const position = searchParams.get('position');
  const search = searchParams.get('search')?.trim().toLowerCase();
  const limit = Math.min(500, Math.max(1, Number(searchParams.get('limit')) || 60));
  const offset = Math.max(0, Number(searchParams.get('offset')) || 0);

  if (!id && !literal) {
    const backendData = await tryFetchBackend<{ items: KanjiEntry[]; total: number }>(
      '/api/kanji',
      searchParams,
    );
    if (backendData && Array.isArray(backendData.items)) {
      return NextResponse.json(backendData);
    }
  }

  // If specific ID or literal requested, try Supabase backend first
  if (id || literal) {
    const lookupKey = (literal || id)!;
    const backendItem = await tryFetchBackend<KanjiEntry>(
      `/api/kanji/${encodeURIComponent(lookupKey)}`,
    );
    if (backendItem && backendItem.id) {
      return NextResponse.json({ item: backendItem });
    }
    const allKanji = loadKanjiLevel(level);
    let found = allKanji.find(k => (id && k.id === id) || (literal && k.literal === literal));
    if (!found || !found.etymology) {
      const detailFiles = [
        'kanji-details-n5.json',
        'kanji-details-n4.json',
        'kanji-details-n3.json',
        'kanji-details-n1.json',
        'kanji-details-n2a.json',
        'kanji-details-n2b.json',
      ];
      for (const fname of detailFiles) {
        const p = getDatabaseFilePath(fname);
        if (fs.existsSync(p)) {
          const items: KanjiEntry[] = JSON.parse(fs.readFileSync(p, 'utf-8'));
          const fullItem = items.find(k => (id && k.id === id) || (literal && k.literal === literal));
          if (fullItem) {
            found = fullItem;
            break;
          }
        }
      }
    }
    if (found) {
      return NextResponse.json({ item: found });
    }
    return NextResponse.json({ error: 'Kanji not found' }, { status: 404 });
  }

  const allKanji = loadKanjiLevel(level);
  
  // Base filtered by level and search
  let baseFiltered = allKanji;

  if (level && level !== 'ALL') {
    baseFiltered = baseFiltered.filter(k => k.jlpt === level);
  }

  if (search) {
    baseFiltered = baseFiltered.filter(k =>
      k.literal.includes(search) ||
      (k.globalNumberStr && k.globalNumberStr.toLowerCase().includes(search)) ||
      (k.categoryNumberStr && k.categoryNumberStr.toLowerCase().includes(search)) ||
      k.meanings.some(m => m.toLowerCase().includes(search)) ||
      k.readings?.onyomi?.some(r => r.kana.includes(search) || r.romaji.toLowerCase().includes(search)) ||
      k.readings?.kunyomi?.some(r => r.kana.includes(search) || r.romaji.toLowerCase().includes(search))
    );
  }

  if (position && position !== 'ALL') {
    const posSet = getPositionMap().get(position);
    baseFiltered = posSet ? baseFiltered.filter(k => posSet.has(k.literal)) : [];
  }

  // Calculate category counts based on baseFiltered
  const categoryCounts: Record<string, number> = {};
  for (const k of baseFiltered) {
    const cid = k.categoryId || 'kanji_cat_12_abstract_mastery';
    categoryCounts[cid] = (categoryCounts[cid] || 0) + 1;
  }

  // Apply chapter filter if specified
  let finalFiltered = baseFiltered;
  if (chapter && chapter !== 'ALL') {
    finalFiltered = finalFiltered.filter(k => k.categoryId === chapter);
  }

  const total = finalFiltered.length;
  const items = finalFiltered.slice(offset, offset + limit);

  return NextResponse.json({
    items,
    total,
    baseTotal: baseFiltered.length,
    categoryCounts,
    hasMore: offset + limit < total,
    offset,
    limit
  });
}
