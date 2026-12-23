import { NextRequest, NextResponse } from 'next/server';
import { tryFetchBackend } from '@/shared/lib/backend-client';
import { readDatabaseJson } from '@/shared/lib/database-path';

let cachedRadicals: any[] | null = null;

function getRadicalsData(): any[] {
  if (!cachedRadicals) {
    cachedRadicals = readDatabaseJson<any[]>('radicals.json', []);
  }
  return cachedRadicals || [];
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const requestedLimit = Number(searchParams.get('limit') || '50');
  const requestedOffset = Number(searchParams.get('offset') || '0');

  if (requestedLimit > 50 && requestedOffset === 0) {
    const pageCount = Math.min(Math.ceil(requestedLimit / 50), 6);
    const pages = await Promise.all(
      Array.from({ length: pageCount }, (_, i) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('offset', String(i * 50));
        params.set('limit', '50');
        return tryFetchBackend<{ items?: { number?: number }[]; total?: number }>('/api/radicals', params);
      }),
    );
    const seen = new Set<number>();
    const mergedItems: { number?: number }[] = [];
    for (const p of pages) {
      for (const item of p?.items || []) {
        if (typeof item?.number === 'number') {
          if (seen.has(item.number)) continue;
          seen.add(item.number);
        }
        mergedItems.push(item);
      }
    }
    if (mergedItems.length > 0) {
      const total = pages.find((p) => typeof p?.total === 'number')?.total ?? mergedItems.length;
      return NextResponse.json({ items: mergedItems.slice(0, requestedLimit), total });
    }
  } else {
    const backendData = await tryFetchBackend<{ items?: unknown[] }>('/api/radicals', searchParams);
    if (backendData && Array.isArray(backendData.items) && backendData.items.length > 0) {
      return NextResponse.json(backendData);
    }
  }

  // 2. Direct read from database/radicals.json (cached)
  const allRadicals = getRadicalsData();

  const position = searchParams.get('position');
  const strokes = searchParams.get('strokes');
  const isHighYield = searchParams.get('isHighYield');
  const search = searchParams.get('search')?.trim().toLowerCase();
  const limit = Math.min(250, Math.max(1, Number(searchParams.get('limit')) || 214));
  const offset = Math.max(0, Number(searchParams.get('offset')) || 0);

  let filtered = allRadicals;

  if (position && position !== 'ALL' && position !== 'all') {
    filtered = filtered.filter(r => r.position === position);
  }

  if (strokes && strokes !== 'ALL' && strokes !== 'all') {
    const stNum = Number(strokes);
    if (!isNaN(stNum)) {
      filtered = filtered.filter(r => r.strokes === stNum);
    }
  }

  if (isHighYield !== null && isHighYield !== undefined) {
    const hy = isHighYield === 'true';
    filtered = filtered.filter(r => Boolean(r.isHighYield) === hy);
  }

  if (search) {
    filtered = filtered.filter(r =>
      r.radical.includes(search) ||
      (r.variants && r.variants.some((v: string) => v.includes(search))) ||
      r.nameKana.includes(search) ||
      r.nameRomaji.toLowerCase().includes(search) ||
      r.meaning.toLowerCase().includes(search)
    );
  }

  const total = filtered.length;
  const items = filtered.slice(offset, offset + limit);

  return NextResponse.json({
    items,
    total,
    offset,
    limit,
    source: 'database/radicals.json'
  });
}
