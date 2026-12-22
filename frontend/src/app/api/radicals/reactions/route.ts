import { NextRequest, NextResponse } from 'next/server';
import { readDatabaseJson } from '@/shared/lib/database-path';

export const dynamic = 'force-dynamic';

let cachedMergedReactions: any[] | null = null;

function mapThemeFromCategory(categoryTitle: string = ''): string {
  const lower = categoryTitle.toLowerCase();
  if (lower.includes('nature') || lower.includes('weather') || lower.includes('element') || lower.includes('plant') || lower.includes('animal')) {
    return 'nature';
  }
  if (lower.includes('action') || lower.includes('motion') || lower.includes('verb') || lower.includes('hand')) {
    return 'actions';
  }
  if (lower.includes('people') || lower.includes('body') || lower.includes('human') || lower.includes('family') || lower.includes('emotion')) {
    return 'human';
  }
  if (lower.includes('building') || lower.includes('place') || lower.includes('tool') || lower.includes('object')) {
    return 'structures';
  }
  return 'nature';
}

function getReactionsData(): any[] {
  if (cachedMergedReactions) return cachedMergedReactions;

  const curated = readDatabaseJson<any[]>('reactions.json', []) || [];
  const allKanji = readDatabaseJson<any[]>('kanji.json', []) || [];
  const allRadicals = readDatabaseJson<any[]>('radicals.json', []) || [];

  const radicalMetaMap = new Map<string, any>();
  for (const r of allRadicals) {
    radicalMetaMap.set(r.radical, r);
    for (const v of (r.variants || [])) {
      radicalMetaMap.set(v, r);
    }
  }

  const seenKanji = new Set<string>(curated.map(rx => rx.resultKanji));
  const merged: any[] = [...curated];

  for (const k of allKanji) {
    const literal = k.literal;
    if (!literal || seenKanji.has(literal)) continue;
    const etymRads = k.etymology?.radicals;
    if (!Array.isArray(etymRads) || etymRads.length < 2) continue;
    if (!etymRads.every((er: any) => Boolean(er?.radical))) continue;

    seenKanji.add(literal);
    const components = etymRads.map((er: any) => {
      const meta = radicalMetaMap.get(er.radical);
      return {
        radical: er.radical,
        name: meta ? `${meta.nameKana} (${er.name || meta.meaning})` : (er.name || er.radical),
        meaning: er.meaning || meta?.meaning || '',
        position: meta?.position || 'omni',
        role: er.role || 'semantic',
      };
    });

    const onyomi = (k.readings?.onyomi || []).map((r: any) => (r.romaji || r.kana || '').toUpperCase()).filter(Boolean);
    const kunyomi = (k.readings?.kunyomi || []).map((r: any) => r.romaji || r.kana || '').filter(Boolean);
    const meanings = Array.isArray(k.meanings) && k.meanings.length > 0 ? k.meanings.join(' / ') : literal;
    const eqParts = components.map((c: any) => `${c.radical} (${c.meaning || c.name})`).join(' + ');

    merged.push({
      id: `rx_db_${k.id || literal}`,
      resultKanji: literal,
      english: meanings,
      jlpt: k.jlpt || 'N3',
      strokeCount: k.strokeCount || 0,
      onyomi,
      kunyomi,
      theme: mapThemeFromCategory(k.categoryTitle),
      formationType: components.some((c: any) => c.role === 'phonetic') ? 'keisei' : 'kaii',
      components,
      equation: `${eqParts} ➔ ${literal} (${meanings})`,
      synthesisStory: k.etymology?.originStory || k.etymology?.visualMnemonic || `Combined from ${components.map((c: any) => c.radical).join(' + ')} to form ${literal}.`,
      vocabulary: (k.compounds || []).slice(0, 3).map((cmp: any) => ({
        word: cmp.word,
        kana: cmp.kana || '',
        romaji: cmp.romaji || '',
        meaning: cmp.english || '',
      })),
    });
  }

  cachedMergedReactions = merged;
  return merged;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const theme = searchParams.get('theme');

  // Direct read from database/reactions.json so updates are always live
  const allReactions = getReactionsData();

  if (theme && theme !== 'ALL' && theme !== 'all') {
    const filtered = allReactions.filter(r => r.theme === theme);
    return NextResponse.json(filtered);
  }

  return NextResponse.json(allReactions);
}
