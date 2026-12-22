import { NextRequest, NextResponse } from 'next/server';
import { readDatabaseJson } from '@/shared/lib/database-path';
import { tryFetchBackend } from '@/shared/lib/backend-client';

let cachedKanaList: any[] | null = null;

function getKanaData(): any[] {
  if (!cachedKanaList) {
    cachedKanaList = readDatabaseJson<any[]>('kana.json', []);
  }
  return cachedKanaList || [];
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type');
  const category = searchParams.get('category');
  const id = searchParams.get('id');

  if (!id) {
    const backendData = await tryFetchBackend<any[]>('/api/kana', searchParams);
    if (Array.isArray(backendData) && backendData.length > 0) {
      return NextResponse.json({
        items: backendData,
        total: backendData.length,
        source: 'postgresql-prisma',
      });
    }
  }

  const kanaList = getKanaData();

  if (id) {
    const item = kanaList.find(k => k.id === id);
    if (!item) {
      return NextResponse.json({ error: 'Kana not found' }, { status: 404 });
    }
    return NextResponse.json({ item });
  }

  let filtered = kanaList;

  if (type && type !== 'all') {
    filtered = filtered.filter(k => k.type === type);
  }

  if (category && category !== 'all') {
    filtered = filtered.filter(k => k.category === category);
  }

  return NextResponse.json({
    items: filtered,
    total: filtered.length,
    source: 'database/kana.json'
  });
}
