import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { VocabularyEntry } from '@/types';
import { getRealExampleSentences } from '@/shared/lib/sentence-engine';
import { getDatabaseFilePath } from '@/shared/lib/database-path';
import { tryFetchBackend } from '@/shared/lib/backend-client';

// Bounded single-level cache: only keeps current active level in memory
let cachedLevel: string | null = null;
let cachedVocab: VocabularyEntry[] = [];

function loadVocabLevel(lvl: string): VocabularyEntry[] {
  const normLevel = (lvl || 'N5').toUpperCase();
  if (cachedLevel === normLevel && cachedVocab.length > 0) {
    return cachedVocab;
  }

  const dataDir = path.dirname(getDatabaseFilePath('vocab-catalog-n5.json'));

  if (normLevel === 'ALL') {
    // Ultra-light catalog mode for ALL levels (9.5 MB total vs 49 MB)
    try {
      const catalogs = ['n5', 'n4', 'n3', 'n2', 'n1'];
      let all: VocabularyEntry[] = [];
      for (const c of catalogs) {
        const catPath = path.join(dataDir, `vocab-catalog-${c}.json`);
        if (fs.existsSync(catPath)) {
          all = all.concat(JSON.parse(fs.readFileSync(catPath, 'utf-8')));
        }
      }
      cachedLevel = 'ALL';
      cachedVocab = all;
      return all;
    } catch (e) {
      console.error('Failed to load ALL vocab catalogs', e);
    }
  }

  // Load requested level - PREFER ultra-lightweight catalog (250KB - 5.4MB vs 62MB)
  const catPath = path.join(dataDir, `vocab-catalog-${normLevel.toLowerCase()}.json`);
  const lvlPath = path.join(dataDir, `vocab-${normLevel.toLowerCase()}.json`);

  try {
    if (fs.existsSync(catPath)) {
      const items: VocabularyEntry[] = JSON.parse(fs.readFileSync(catPath, 'utf-8'));
      cachedLevel = normLevel;
      cachedVocab = items;
      return items;
    } else if (fs.existsSync(lvlPath)) {
      const items: VocabularyEntry[] = JSON.parse(fs.readFileSync(lvlPath, 'utf-8'));
      cachedLevel = normLevel;
      cachedVocab = items;
      return items;
    }
  } catch (err) {
    console.error(`Error loading vocab level ${normLevel}`, err);
  }

  // Fallback to legacy full catalog if level files missing
  try {
    const fullPath = path.join(dataDir, 'vocabulary-all.json');
    if (fs.existsSync(fullPath)) {
      const all: VocabularyEntry[] = JSON.parse(fs.readFileSync(fullPath, 'utf-8'));
      cachedLevel = normLevel;
      cachedVocab = all;
      return all;
    }
  } catch (err) {
    console.error('Error reading fallback vocabulary-all.json', err);
  }

  return [];
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  const level = searchParams.get('level') || 'N5';
  const chapter = searchParams.get('chapter');
  const search = searchParams.get('search')?.trim().toLowerCase();
  const limit = Math.min(500, Math.max(1, Number(searchParams.get('limit')) || 60));
  const offset = Math.max(0, Number(searchParams.get('offset')) || 0);

  // If specific ID requested, try Supabase backend first
  if (id) {
    const backendItem = await tryFetchBackend<VocabularyEntry>(
      `/api/vocabulary/${encodeURIComponent(id)}`,
    );
    if (backendItem && backendItem.id) {
      return NextResponse.json({ item: backendItem });
    }
    const allVocab = loadVocabLevel(level);
    let found = allVocab.find(v => v.id === id);
    if (!found) {
      const levels = ['n5', 'n4', 'n3', 'n2', 'n1'];
      for (const l of levels) {
        const p = getDatabaseFilePath(`vocab-catalog-${l}.json`);
        if (fs.existsSync(p)) {
          const items: VocabularyEntry[] = JSON.parse(fs.readFileSync(p, 'utf-8'));
          found = items.find(v => v.id === id);
          if (found) break;
        }
      }
    }
    if (found) {
      // Resolve sentences on-demand from lightweight partition
      let sentences = (found as any).exampleSentences || (found as any).examples;
      if (!sentences || sentences.length === 0) {
        const sentPath = getDatabaseFilePath(`sentences-${(found.jlpt || level).toLowerCase()}.json`);
        if (fs.existsSync(sentPath)) {
          try {
            const sentMap = JSON.parse(fs.readFileSync(sentPath, 'utf-8'));
            sentences = sentMap[found.id] || [];
          } catch (e) {
            console.error('Error reading sentence partition', e);
          }
        }
      }
      return NextResponse.json({
        item: {
          ...found,
          exampleSentences: sentences && sentences.length > 0 ? sentences : getRealExampleSentences(found as any)
        }
      });
    }
    return NextResponse.json({ error: 'Vocabulary item not found' }, { status: 404 });
  }

  if (!id) {
    const backendData = await tryFetchBackend<{ items: VocabularyEntry[]; total: number }>(
      '/api/vocabulary',
      searchParams,
    );
    if (backendData && Array.isArray(backendData.items)) {
      return NextResponse.json(backendData);
    }
  }

  const allVocab = loadVocabLevel(level);
  
  // Base filtered by level and search
  let baseFiltered = allVocab;

  if (level && level !== 'ALL') {
    baseFiltered = baseFiltered.filter(v => v.jlpt === level);
  }

  if (search) {
    baseFiltered = baseFiltered.filter(v =>
      v.word.toLowerCase().includes(search) ||
      (v.globalNumberStr && v.globalNumberStr.toLowerCase().includes(search)) ||
      (v.categoryNumberStr && v.categoryNumberStr.toLowerCase().includes(search)) ||
      v.reading.toLowerCase().includes(search) ||
      v.romaji.toLowerCase().includes(search) ||
      v.meanings.some(m => m.toLowerCase().includes(search))
    );
  }

  // Calculate live category counts based on baseFiltered
  const categoryCounts: Record<string, number> = {};
  for (const v of baseFiltered) {
    const cid = v.categoryId || 'vocab_cat_14_grammar_abstract';
    categoryCounts[cid] = (categoryCounts[cid] || 0) + 1;
  }

  // Apply chapter filter if specified
  let finalFiltered = baseFiltered;
  if (chapter && chapter !== 'ALL') {
    finalFiltered = finalFiltered.filter(v => v.categoryId === chapter);
  }

  const total = finalFiltered.length;
  const rawItems = finalFiltered.slice(offset, offset + limit);
  const items = rawItems.map(v => ({
    ...v,
    exampleSentences: getRealExampleSentences(v as any)
  }));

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
