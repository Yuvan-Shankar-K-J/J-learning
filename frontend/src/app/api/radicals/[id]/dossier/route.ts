import { NextRequest, NextResponse } from 'next/server';
import { tryFetchBackend } from '@/shared/lib/backend-client';
import { readDatabaseJson } from '@/shared/lib/database-path';

let cachedDossiersList: any[] | null = null;
let cachedAllKanji: any[] | null = null;

const JLPT_ORDER: Record<string, number> = {
  N5: 1,
  N4: 2,
  N3: 3,
  N2: 4,
  N1: 5,
};

function hiraToKata(str: string): string {
  return str.replace(/[\u3041-\u3096]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) + 0x60));
}

function getDossiersData(): any[] {
  if (!cachedDossiersList) {
    const rawDossiers = readDatabaseJson<any>('radical_dossiers.json', []);
    cachedDossiersList = Array.isArray(rawDossiers) ? rawDossiers : Object.values(rawDossiers);
  }
  return cachedDossiersList || [];
}

function getAllKanjiData(): any[] {
  if (!cachedAllKanji) {
    const raw = readDatabaseJson<any>('kanji.json', []);
    cachedAllKanji = Array.isArray(raw) ? raw : Object.values(raw);
  }
  return cachedAllKanji || [];
}

function enrichAndSortKanjiExamples(dossier: any) {
  const targetChars = new Set<string>([
    dossier.radical,
    ...(Array.isArray(dossier.variants) ? dossier.variants : []),
  ]);

  const curatedList: any[] = Array.isArray(dossier.sampleKanjiDetailed)
    ? dossier.sampleKanjiDetailed.map((ex: any) => ({
        ...ex,
        onyomi: ex.onyomi ? hiraToKata(String(ex.onyomi)) : '—',
        _curated: true,
      }))
    : [];

  const seenKanji = new Set<string>(curatedList.map((ex) => ex.kanji));
  const allKanji = getAllKanjiData();
  const extraMatches: any[] = [];

  for (const k of allKanji) {
    if (!k?.literal || seenKanji.has(k.literal)) continue;
    const rads: any[] = k.etymology?.radicals || [];
    const matchedRad = rads.find((r) => targetChars.has(r.radical));
    if (!matchedRad) continue;

    seenKanji.add(k.literal);
    const on = (k.readings?.onyomi || []).slice(0, 3).map((r: any) => hiraToKata(r.kana)).join('、 ');
    const kun = (k.readings?.kunyomi || []).slice(0, 3).map((r: any) => r.kana).join('、 ');
    extraMatches.push({
      kanji: k.literal,
      meaning: (k.meanings || []).slice(0, 2).join(', ') || k.literal,
      onyomi: on || '—',
      kunyomi: kun || '—',
      jlpt: k.jlpt || 'N2',
      role: matchedRad.role === 'semantic' ? 'Meaning component' : 'Structural component',
      breakdown: k.etymology?.originStory || k.etymology?.visualMnemonic || '',
      _freq: k.frequencyRank ?? 99999,
      _curated: false,
    });
  }

  const combined = [...curatedList, ...extraMatches].sort((a, b) => {
    const jlptDiff = (JLPT_ORDER[a.jlpt] ?? 9) - (JLPT_ORDER[b.jlpt] ?? 9);
    if (jlptDiff !== 0) return jlptDiff;
    if (a._curated !== b._curated) return a._curated ? -1 : 1;
    return (a._freq ?? 99999) - (b._freq ?? 99999);
  });

  return {
    ...dossier,
    sampleKanjiDetailed: combined.map(({ _curated, _freq, ...rest }) => rest),
  };
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const backendDossier = await tryFetchBackend<Record<string, unknown>>(
    `/api/radicals/${encodeURIComponent(id)}/dossier`,
  );
  if (backendDossier) {
    return NextResponse.json(backendDossier);
  }

  // 1. Direct read from database/radical_dossiers.json + enrich with all matching kanji from kanji.json
  const dossiersList = getDossiersData();

  const num = Number(id);
  if (!isNaN(num)) {
    const found = dossiersList.find((d: any) => d.number === num);
    if (found) {
      return NextResponse.json(enrichAndSortKanjiExamples(found));
    }
  }

  // Find by radical glyph
  const cleanId = decodeURIComponent(id).trim();
  const foundByChar = dossiersList.find(
    (d: any) => d.radical === cleanId || (d.variants && d.variants.includes(cleanId))
  );

  if (foundByChar) {
    return NextResponse.json(enrichAndSortKanjiExamples(foundByChar));
  }

  return NextResponse.json({ error: 'Radical dossier not found in database' }, { status: 404 });
}
