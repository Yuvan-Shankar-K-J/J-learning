import { NextRequest, NextResponse } from 'next/server';
import { readDatabaseJson } from '@/shared/lib/database-path';
import { tryFetchBackend } from '@/shared/lib/backend-client';

let cachedConjugations: any[] | null = null;
let cachedCategories: any[] | null = null;

function getConjugationsData() {
  if (!cachedConjugations) {
    cachedConjugations = readDatabaseJson<any[]>('conjugations.json', []);
    cachedCategories = readDatabaseJson<any[]>('conjugation-categories.json', []);
  }
  return {
    conjugations: cachedConjugations,
    categories: cachedCategories || [],
  };
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  const level = searchParams.get('level');
  const search = searchParams.get('search')?.trim().toLowerCase();

  const { conjugations, categories } = getConjugationsData();

  if (!id) {
    const backendData = await tryFetchBackend<{ items: any[]; total: number }>(
      '/api/conjugations',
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
    const item = conjugations.find(c => c.id === id);
    if (!item) {
      return NextResponse.json({ error: 'Conjugation not found' }, { status: 404 });
    }
    return NextResponse.json({ item });
  }

  let filtered = conjugations;

  if (level && level !== 'ALL') {
    filtered = filtered.filter(c => (c.jlpt || c.level) === level);
  }

  if (search) {
    filtered = filtered.filter(c =>
      (c.name && c.name.toLowerCase().includes(search)) ||
      (c.japaneseName && c.japaneseName.includes(search)) ||
      (c.english && c.english.toLowerCase().includes(search)) ||
      (c.description && c.description.toLowerCase().includes(search))
    );
  }

  return NextResponse.json({
    items: filtered,
    total: filtered.length,
    categories,
    source: 'database/conjugations.json'
  });
}
