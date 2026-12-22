import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { readDatabaseJson, getDatabaseFilePath } from '@/shared/lib/database-path';

export const dynamic = 'force-dynamic';

let cachedPositionsPayload: any[] | null = null;

function getEnrichedPositions(): any[] {
  if (cachedPositionsPayload) return cachedPositionsPayload;

  const prebuilt = readDatabaseJson<any[]>('kanji-positions-payload.json', []);
  if (Array.isArray(prebuilt) && prebuilt.length > 0) {
    cachedPositionsPayload = prebuilt;
    return prebuilt;
  }

  const positions = readDatabaseJson<any[]>('kanji-positions.json', []) || [];
  const radicals = readDatabaseJson<any[]>('radicals.json', []) || [];

  const radByPos = new Map<string, any[]>();
  const radGlyphToPos = new Map<string, { pos: string; glyph: string }>();

  for (const r of radicals) {
    const pos = r.position;
    if (!pos || pos === 'omni') continue;
    if (!radByPos.has(pos)) radByPos.set(pos, []);
    radByPos.get(pos)!.push({
      number: r.number,
      radical: r.radical,
      variants: r.variants || [],
      strokes: r.strokes,
      nameKana: r.nameKana,
      nameRomaji: r.nameRomaji,
      meaning: r.meaning,
      sampleKanji: r.sampleKanji || [],
    });
    radGlyphToPos.set(r.radical, { pos, glyph: r.radical });
    for (const v of r.variants || []) {
      radGlyphToPos.set(v, { pos, glyph: r.radical });
    }
  }

  const dbExamplesByPos = new Map<string, Map<string, any>>();
  const kanjiByLiteral = new Map<string, any>();
  const dataDir = path.dirname(getDatabaseFilePath('kanji-details-n5.json'));
  const detailFiles = [
    'kanji-details-n5.json',
    'kanji-details-n4.json',
    'kanji-details-n3.json',
    'kanji-details-n2a.json',
    'kanji-details-n2b.json',
    'kanji-details-n1.json',
  ];

  const formatKanjiMeta = (k: any, part: string, baseRadical: string) => {
    const onyomi = (k?.readings?.onyomi || []).map((r: any) => r.kana || r.romaji).slice(0, 2);
    const kunyomi = (k?.readings?.kunyomi || []).map((r: any) => r.kana || r.romaji).slice(0, 2);
    const romajiParts = [
      ...(k?.readings?.kunyomi || []).map((r: any) => r.romaji).slice(0, 1),
      ...(k?.readings?.onyomi || []).map((r: any) => r.romaji).slice(0, 1),
    ].filter(Boolean);
    return {
      literal: k.literal,
      jlpt: k.jlpt || 'N3',
      meaning: Array.isArray(k.meanings) ? k.meanings.slice(0, 2).join(' / ') : '',
      reading: [...kunyomi, ...onyomi].join(' / '),
      romaji: romajiParts.join(' / '),
      part,
      baseRadical,
      parts: [part, baseRadical],
    };
  };

  const LEADING_POSITIONS = new Set(['hen', 'kanmuri', 'kamae', 'tare', 'nyou']);
  const TRAILING_POSITIONS = new Set(['tsukuri', 'ashi']);

  for (const fname of detailFiles) {
    const fpath = path.join(dataDir, fname);
    if (!fs.existsSync(fpath)) continue;
    const items: any[] = JSON.parse(fs.readFileSync(fpath, 'utf-8'));
    for (const k of items) {
      if (k.literal) kanjiByLiteral.set(k.literal, k);
      const etymRads = k.etymology?.radicals || [];
      if (etymRads.length < 2) continue;

      for (let idx = 0; idx < etymRads.length; idx++) {
        const er = etymRads[idx];
        const match = radGlyphToPos.get(er.radical);
        if (!match) continue;

        if (LEADING_POSITIONS.has(match.pos) && idx !== 0) continue;
        if (TRAILING_POSITIONS.has(match.pos) && idx !== etymRads.length - 1) continue;

        if (!dbExamplesByPos.has(match.pos)) {
          dbExamplesByPos.set(match.pos, new Map());
        }
        const posMap = dbExamplesByPos.get(match.pos)!;
        const existing = posMap.get(k.literal);
        if (!existing) {
          posMap.set(k.literal, formatKanjiMeta(k, er.radical, match.glyph));
        } else {
          if (!existing.parts.includes(er.radical)) existing.parts.push(er.radical);
          if (!existing.parts.includes(match.glyph)) existing.parts.push(match.glyph);
        }
      }
    }
  }

  // Also link every sampleKanji from radicals.json to its radical & real metadata
  for (const r of radicals) {
    const pos = r.position;
    if (!pos || pos === 'omni') continue;
    if (!dbExamplesByPos.has(pos)) dbExamplesByPos.set(pos, new Map());
    const posMap = dbExamplesByPos.get(pos)!;
    for (const sk of r.sampleKanji || []) {
      const existing = posMap.get(sk);
      if (existing) {
        if (!existing.parts.includes(r.radical)) existing.parts.push(r.radical);
      } else {
        const kMeta = kanjiByLiteral.get(sk);
        if (kMeta) {
          posMap.set(sk, formatKanjiMeta(kMeta, r.radical, r.radical));
        } else {
          posMap.set(sk, {
            literal: sk,
            jlpt: 'N3',
            meaning: '',
            reading: '',
            romaji: '',
            part: r.radical,
            baseRadical: r.radical,
            parts: [r.radical],
          });
        }
      }
    }
  }

  const enriched = positions.map(pos => {
    const posRadicals = radByPos.get(pos.id) || [];
    const allDb = Array.from(dbExamplesByPos.get(pos.id)?.values() || []);
    return {
      ...pos,
      radicals: posRadicals,
      databaseExamples: allDb,
      totalDatabaseExamples: allDb.length,
    };
  });

  cachedPositionsPayload = enriched;
  return enriched;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const positionId = searchParams.get('id');

  const data = getEnrichedPositions();

  if (positionId) {
    const found = data.find(p => p.id === positionId);
    if (!found) {
      return NextResponse.json({ error: 'Position not found' }, { status: 404 });
    }
    return NextResponse.json(found);
  }

  return NextResponse.json(data);
}
