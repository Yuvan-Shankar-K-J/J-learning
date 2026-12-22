import { NextRequest, NextResponse } from 'next/server';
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

  // 1. Try querying backend service on port 4000 if available
  try {
    const backendUrl = `http://localhost:4000/api/radicals?${searchParams.toString()}`;
    const res = await fetch(backendUrl, { next: { revalidate: 30 } });
    if (res.ok) {
      const data = await res.json();
      if (data && Array.isArray(data.items) && data.items.length > 0) {
        return NextResponse.json(data);
      }
    }
  } catch {
    // Backend offline or unreachable, read directly from database folder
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
