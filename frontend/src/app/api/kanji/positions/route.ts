import { NextRequest, NextResponse } from 'next/server';
import { tryFetchBackend } from '@/shared/lib/backend-client';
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

const POSITION_META: Record<string, {
  japaneseName: string;
  romaji: string;
  englishTitle: string;
  shortLabel: string;
  diagram: string;
  roleSummary: string;
  learningTip: string;
}> = {
  hen: {
    japaneseName: '偏',
    romaji: 'Hen',
    englishTitle: 'Left-Side Radicals',
    shortLabel: 'Left',
    diagram: 'left',
    roleSummary: 'Sits on the left side of a kanji and usually gives the core meaning category (water, person, tree, hand, speech).',
    learningTip: 'Look at the left edge first to guess the general topic of the kanji before reading the right phonetic or secondary part.',
  },
  tsukuri: {
    japaneseName: '旁',
    romaji: 'Tsukuri',
    englishTitle: 'Right-Side Radicals',
    shortLabel: 'Right',
    diagram: 'right',
    roleSummary: 'Appears on the right side of a kanji, often carrying the sound cue (onyomi) or modifying the action.',
    learningTip: 'Check the right side for familiar kanji shapes—they frequently hint at the kanji’s reading.',
  },
  kanmuri: {
    japaneseName: '冠',
    romaji: 'Kanmuri',
    englishTitle: 'Top Crown Radicals',
    shortLabel: 'Top',
    diagram: 'top',
    roleSummary: 'Sits like a crown over the top of the kanji (e.g., grass 艹, bamboo ⺮, roof 宀, rain 雨).',
    learningTip: 'Crown radicals frame the whole character from above, setting a theme like plants, shelter, or weather.',
  },
  ashi: {
    japaneseName: '脚',
    romaji: 'Ashi',
    englishTitle: 'Bottom Base Radicals',
    shortLabel: 'Bottom',
    diagram: 'bottom',
    roleSummary: 'Forms the supporting base at the bottom of a kanji (e.g., heart 心, fire 灬, legs 儿).',
    learningTip: 'Many bottom radicals compress vertically (like 灬 for fire or 心 for heart) to support the upper component.',
  },
  tare: {
    japaneseName: '垂',
    romaji: 'Tare',
    englishTitle: 'Hanging Cliff Radicals',
    shortLabel: 'Top-Left',
    diagram: 'top-left',
    roleSummary: 'Drapes over the top and down the left side (e.g., cliff 厂, building 广, sickness 疒).',
    learningTip: 'Recognize the overhanging L-hook from top-left; the inner component sits tucked underneath it.',
  },
  nyou: {
    japaneseName: '繞',
    romaji: 'Nyou',
    englishTitle: 'Wrapping L-Shape Radicals',
    shortLabel: 'Bottom-Left',
    diagram: 'bottom-left',
    roleSummary: 'Wraps around the left side and stretches across the bottom (e.g., road ⻌, stride 廴).',
    learningTip: 'Draw the inner part first, then sweep the wrapping radical along the left and bottom (except ⻌ which comes last).',
  },
  kamae: {
    japaneseName: '構',
    romaji: 'Kamae',
    englishTitle: 'Enclosure Radicals',
    shortLabel: 'Frame',
    diagram: 'frame',
    roleSummary: 'Surrounds the inner component on three or four sides (e.g., enclosure 囗, gate 門, box 匚).',
    learningTip: 'Treat kamae as a frame or container holding the core meaning inside.',
  },
  omni: {
    japaneseName: '独体・全体',
    romaji: 'Zentai',
    englishTitle: 'Standalone & Flexible',
    shortLabel: 'Omni',
    diagram: 'omni',
    roleSummary: 'Standalone pictographs and flexible radicals that appear as whole kanji or in multiple positions.',
    learningTip: 'Master these foundational shapes early—they act as building blocks inside hundreds of compound kanji.',
  },
};

let cachedBackendPositions: any[] | null = null;

async function getEnrichedPositionsFromBackend(): Promise<any[]> {
  if (cachedBackendPositions && cachedBackendPositions.length > 0) {
    return cachedBackendPositions;
  }

  const [posRows, radP1, radP2, radP3, radP4, radP5, kanjiP1, kanjiP2] = await Promise.all([
    tryFetchBackend<any[]>('/api/kanji/positions'),
    tryFetchBackend<{ items?: any[] }>('/api/radicals?offset=0&limit=50'),
    tryFetchBackend<{ items?: any[] }>('/api/radicals?offset=50&limit=50'),
    tryFetchBackend<{ items?: any[] }>('/api/radicals?offset=100&limit=50'),
    tryFetchBackend<{ items?: any[] }>('/api/radicals?offset=150&limit=50'),
    tryFetchBackend<{ items?: any[] }>('/api/radicals?offset=200&limit=50'),
    tryFetchBackend<{ items?: any[] }>('/api/kanji?offset=0&limit=100'),
    tryFetchBackend<{ items?: any[] }>('/api/kanji?offset=100&limit=100'),
  ]);

  const radicals = [
    ...(Array.isArray(radP1?.items) ? radP1.items : []),
    ...(Array.isArray(radP2?.items) ? radP2.items : []),
    ...(Array.isArray(radP3?.items) ? radP3.items : []),
    ...(Array.isArray(radP4?.items) ? radP4.items : []),
    ...(Array.isArray(radP5?.items) ? radP5.items : []),
  ];
  const kanjiItems = [
    ...(Array.isArray(kanjiP1?.items) ? kanjiP1.items : []),
    ...(Array.isArray(kanjiP2?.items) ? kanjiP2.items : []),
  ];

  const kanjiByLiteral = new Map<string, any>();
  for (const k of kanjiItems) {
    if (k?.literal) kanjiByLiteral.set(k.literal, k);
  }

  const radByPos = new Map<string, any[]>();
  const radGlyphToPos = new Map<string, { pos: string; glyph: string }>();

  for (const r of radicals) {
    const pos = r.position || 'omni';
    if (!radByPos.has(pos)) radByPos.set(pos, []);
    const formattedRad = {
      number: r.number,
      radical: r.radical,
      nameKana: r.nameKana || r.name || r.radical,
      nameRomaji: r.nameRomaji || r.romaji || '',
      meaning: r.meaning || '',
      strokes: r.strokes || 1,
      variants: Array.isArray(r.variants) ? r.variants : [],
      sampleKanji: Array.isArray(r.sampleKanji) ? r.sampleKanji : [],
    };
    radByPos.get(pos)!.push(formattedRad);
    radGlyphToPos.set(r.radical, { pos, glyph: r.radical });
    for (const v of formattedRad.variants) {
      radGlyphToPos.set(v, { pos, glyph: r.radical });
    }
  }

  const formatBackendKanji = (k: any, part: string, baseRadical: string) => {
    const kunyomi = (k?.readings?.kunyomi || []).map((r: any) => r.kana).slice(0, 2);
    const onyomi = (k?.readings?.onyomi || []).map((r: any) => r.kana).slice(0, 2);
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
      parts: Array.from(new Set([part, baseRadical].filter(Boolean))),
    };
  };

  const dbExamplesByPos = new Map<string, Map<string, any>>();
  for (const r of radicals) {
    const pos = r.position || 'omni';
    if (!dbExamplesByPos.has(pos)) dbExamplesByPos.set(pos, new Map());
    const posMap = dbExamplesByPos.get(pos)!;
    for (const sk of r.sampleKanji || []) {
      const kMeta = kanjiByLiteral.get(sk);
      const existing = posMap.get(sk);
      if (existing) {
        if (!existing.parts.includes(r.radical)) existing.parts.push(r.radical);
      } else if (kMeta) {
        posMap.set(sk, formatBackendKanji(kMeta, r.radical, r.radical));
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

  for (const k of kanjiItems) {
    const etymRads = k?.etymology?.radicals || [];
    for (const er of etymRads) {
      const match = radGlyphToPos.get(er.radical);
      if (!match) continue;
      if (!dbExamplesByPos.has(match.pos)) dbExamplesByPos.set(match.pos, new Map());
      const posMap = dbExamplesByPos.get(match.pos)!;
      const existing = posMap.get(k.literal);
      if (!existing) {
        posMap.set(k.literal, formatBackendKanji(k, er.radical, match.glyph));
      } else {
        if (!existing.parts.includes(er.radical)) existing.parts.push(er.radical);
        if (!existing.parts.includes(match.glyph)) existing.parts.push(match.glyph);
      }
    }
  }

  const orderedKeys = Array.isArray(posRows) && posRows.length > 0
    ? posRows.map((row) => row.positionKey).filter(Boolean)
    : Object.keys(POSITION_META);

  const enriched = orderedKeys.map((posKey) => {
    const meta = POSITION_META[posKey] || POSITION_META.omni;
    const row = Array.isArray(posRows) ? posRows.find((r) => r.positionKey === posKey) : null;
    const posMap = dbExamplesByPos.get(posKey) || new Map<string, any>();

    if (Array.isArray(row?.kanjiList)) {
      for (const literal of row.kanjiList) {
        if (!posMap.has(literal)) {
          const kMeta = kanjiByLiteral.get(literal);
          if (kMeta) {
            posMap.set(literal, formatBackendKanji(kMeta, '', ''));
          } else {
            posMap.set(literal, {
              literal,
              jlpt: 'N3',
              meaning: '',
              reading: '',
              romaji: '',
              part: '',
              baseRadical: '',
              parts: [],
            });
          }
        }
      }
    }

    const posRadicals = radByPos.get(posKey) || [];
    const allDb = Array.from(posMap.values());

    return {
      id: posKey,
      ...meta,
      examples: allDb.slice(0, 12).map((ex) => ({
        ...ex,
        breakdown: `${ex.part || ex.baseRadical || posKey} + component`,
      })),
      radicals: posRadicals,
      databaseExamples: allDb,
      totalDatabaseExamples: allDb.length,
    };
  });

  if (enriched.some((entry) => entry.radicals.length > 0 || entry.databaseExamples.length > 0)) {
    cachedBackendPositions = enriched;
  }
  return enriched;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const positionId = searchParams.get('id');

  let data = getEnrichedPositions();
  if (!data || data.length === 0) {
    data = await getEnrichedPositionsFromBackend();
  }

  if (positionId) {
    const found = data.find(p => p.id === positionId);
    if (!found) {
      return NextResponse.json({ error: 'Position not found' }, { status: 404 });
    }
    return NextResponse.json(found);
  }

  return NextResponse.json(data);
}
