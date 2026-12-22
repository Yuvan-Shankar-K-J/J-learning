import { NextRequest, NextResponse } from 'next/server';
import { readDatabaseJson } from '@/shared/lib/database-path';
import { tryFetchBackend } from '@/shared/lib/backend-client';

let cachedGrammarData: { catalog: any; taxonomy: any } | null = null;
let cachedRawList: any[] | null = null;

function getGrammarData() {
  if (!cachedGrammarData) {
    cachedGrammarData = readDatabaseJson<{ catalog: any; taxonomy: any }>('grammar.json', { catalog: [], taxonomy: [] });
    cachedRawList = Array.isArray(cachedGrammarData.catalog)
      ? cachedGrammarData.catalog
      : Object.values(cachedGrammarData.catalog || {}).flat();
  }
  return { data: cachedGrammarData, rawList: cachedRawList || [] };
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const level = searchParams.get('level');
  const search = searchParams.get('search')?.trim().toLowerCase();
  const id = searchParams.get('id');

  // 1. Try querying NestJS SQL backend first
  if (!id) {
    const backendData = await tryFetchBackend<{ items: any[]; total: number; taxonomy: any }>(
      '/api/grammar',
      searchParams,
    );
    if (backendData && Array.isArray(backendData.items) && backendData.items.length > 0) {
      return NextResponse.json({
        ...backendData,
        source: 'postgresql-prisma',
      });
    }
  }

  const { data, rawList } = getGrammarData();

  if (id) {
    const found = rawList.find(g => g.id === id);
    if (found) {
      return NextResponse.json({ item: found });
    }
    return NextResponse.json({ error: 'Grammar point not found' }, { status: 404 });
  }

  let filtered = rawList;

  if (level && level !== 'ALL') {
    filtered = filtered.filter(g => g.jlpt === level);
  }

  if (search) {
    filtered = filtered.filter(g =>
      (g.title && g.title.toLowerCase().includes(search)) ||
      (g.meaning && g.meaning.toLowerCase().includes(search)) ||
      (g.structure && g.structure.toLowerCase().includes(search)) ||
      (g.explanation && g.explanation.toLowerCase().includes(search))
    );
  }

  return NextResponse.json({
    items: filtered,
    total: filtered.length,
    taxonomy: data.taxonomy,
    source: 'database/grammar.json'
  });
}
