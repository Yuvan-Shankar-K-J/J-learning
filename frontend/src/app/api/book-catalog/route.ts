import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

type JlptLevel = 'N5' | 'N4' | 'N3' | 'N2' | 'N1';
const VALID_LEVELS = new Set<JlptLevel>(['N5', 'N4', 'N3', 'N2', 'N1']);

interface CatalogEntry {
  id: string;
  primary: string;
  reading: string;
  meaning: string;
  meta?: string;
}

const cache = new Map<string, CatalogEntry[]>();

function loadCatalog(level: JlptLevel, type: 'kanji' | 'vocab'): CatalogEntry[] {
  const key = `${level}:${type}`;
  const cached = cache.get(key);
  if (cached) return cached;

  const dataDir = path.join(process.cwd(), 'src', 'lib', 'data');
  const fileName =
    type === 'kanji'
      ? `kanji-catalog-${level.toLowerCase()}.json`
      : `vocab-${level.toLowerCase()}.json`;
  const filePath = path.join(dataDir, fileName);

  if (!fs.existsSync(filePath)) {
    return [];
  }

  const raw = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const arr = Array.isArray(raw) ? raw : [];

  const entries: CatalogEntry[] =
    type === 'kanji'
      ? arr.map((k: any, idx: number) => {
          const on = (k.readings?.onyomi || []).map((r: any) => r.kana).slice(0, 2).join('・');
          const kun = (k.readings?.kunyomi || []).map((r: any) => r.kana).slice(0, 2).join('・');
          const reading = [on ? `音: ${on}` : '', kun ? `訓: ${kun}` : ''].filter(Boolean).join(' / ');
          return {
            id: k.id || `k_${level}_${idx}`,
            primary: k.literal || '',
            reading,
            meaning: Array.isArray(k.meanings) ? k.meanings.slice(0, 3).join(', ') : '',
            meta: k.strokeCount ? `${k.strokeCount} strokes` : undefined,
          };
        })
      : arr.map((v: any, idx: number) => ({
          id: v.id || `v_${level}_${idx}`,
          primary: v.word || '',
          reading: v.reading || '',
          meaning: Array.isArray(v.meanings) ? v.meanings.slice(0, 3).join('; ') : '',
          meta: v.partOfSpeech || undefined,
        }));

  cache.set(key, entries);
  return entries;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const levelParam = (searchParams.get('level') || 'N5').toUpperCase() as JlptLevel;
  const typeParam = searchParams.get('type') === 'kanji' ? 'kanji' : 'vocab';
  const offset = Math.max(0, Number.parseInt(searchParams.get('offset') || '0', 10) || 0);
  const limit = Math.min(50, Math.max(1, Number.parseInt(searchParams.get('limit') || '24', 10) || 24));

  if (!VALID_LEVELS.has(levelParam)) {
    return NextResponse.json({ error: 'Invalid JLPT level' }, { status: 400 });
  }

  const all = loadCatalog(levelParam, typeParam);
  const items = all.slice(offset, offset + limit);

  return NextResponse.json({
    level: levelParam,
    type: typeParam,
    total: all.length,
    offset,
    limit,
    items,
  });
}
