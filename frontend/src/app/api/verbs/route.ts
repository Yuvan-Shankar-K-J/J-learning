import { NextRequest, NextResponse } from 'next/server';
import { readDatabaseJson } from '@/shared/lib/database-path';
import { tryFetchBackend } from '@/shared/lib/backend-client';

// Server-side in-memory cache to avoid re-reading and re-parsing 65MB verbs.json on every request
let cachedVerbs: any[] | null = null;
let cachedCategories: any[] | null = null;
let cachedVerbMap: Map<string, any> | null = null;

function getVerbsData() {
  if (!cachedVerbs) {
    cachedVerbs = readDatabaseJson<any[]>('verbs.json', []);
    cachedCategories = readDatabaseJson<any[]>('verb-categories.json', []);
    cachedVerbMap = new Map();
    for (const v of cachedVerbs) {
      if (v.id) cachedVerbMap.set(v.id, v);
    }
  }
  return {
    verbs: cachedVerbs,
    categories: cachedCategories || [],
    verbMap: cachedVerbMap!,
  };
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  const level = searchParams.get('level');
  const group = searchParams.get('group');
  const search = searchParams.get('search')?.trim().toLowerCase();
  const limit = Math.min(500, Math.max(1, Number(searchParams.get('limit')) || 100));
  const offset = Math.max(0, Number(searchParams.get('offset')) || 0);

  const { verbs, categories, verbMap } = getVerbsData();

  if (!id) {
    const backendData = await tryFetchBackend<{ items: any[]; total: number }>(
      '/api/verbs',
      searchParams,
    );
    if (backendData && Array.isArray(backendData.items)) {
      return NextResponse.json({
        items: backendData.items,
        total: backendData.total,
        categories,
        source: 'postgresql-prisma',
      });
    }
  }

  if (id) {
    const item = verbMap.get(id);
    if (!item) {
      return NextResponse.json({ error: 'Verb not found' }, { status: 404 });
    }
    return NextResponse.json({ item });
  }

  let filtered = verbs;

  if (level && level !== 'ALL') {
    filtered = filtered.filter(v => v.jlpt === level);
  }

  if (group && group !== 'ALL') {
    filtered = filtered.filter(v => v.group === group);
  }

  if (search) {
    filtered = filtered.filter(v =>
      (v.dictionaryForm && v.dictionaryForm.includes(search)) ||
      (v.reading && v.reading.includes(search)) ||
      (v.romaji && v.romaji.toLowerCase().includes(search)) ||
      (v.meaning && v.meaning.toLowerCase().includes(search))
    );
  }

  const total = filtered.length;
  const items = filtered.slice(offset, offset + limit);

  return NextResponse.json({
    items,
    total,
    categories,
    source: 'database/verbs.json'
  });
}
