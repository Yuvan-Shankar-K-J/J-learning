import { NextRequest, NextResponse } from 'next/server';
import { readDatabaseJson } from '@/shared/lib/database-path';
import { BookItem } from '@/types';
import { tryFetchBackend } from '@/shared/lib/backend-client';

let cachedBooks: BookItem[] | null = null;

function getBooksData(): BookItem[] {
  if (!cachedBooks) {
    cachedBooks = readDatabaseJson<BookItem[]>('books.json', []);
  }
  return cachedBooks || [];
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  const category = searchParams.get('category');
  const level = searchParams.get('level');
  const query = searchParams.get('q')?.toLowerCase().trim();

  if (!id) {
    const backendData = await tryFetchBackend<{ items: BookItem[]; total: number }>(
      '/api/books',
      searchParams,
    );
    if (backendData && Array.isArray(backendData.items)) {
      return NextResponse.json({
        items: backendData.items,
        total: backendData.total,
        source: 'postgresql-prisma',
      });
    }
  }

  const books = getBooksData();

  if (id) {
    const book = books.find(b => b.id === id);
    if (!book) {
      return NextResponse.json({ error: 'Book not found' }, { status: 404 });
    }
    return NextResponse.json({ book });
  }

  let filtered = books;

  if (category && category !== 'ALL') {
    filtered = filtered.filter(b => b.category === category);
  }

  if (level && level !== 'ALL') {
    filtered = filtered.filter(b => b.level.includes(level as any) || b.level === 'Zero to N1');
  }

  if (query) {
    filtered = filtered.filter(b =>
      b.title.toLowerCase().includes(query) ||
      b.japaneseTitle.includes(query) ||
      b.authors.some(a => a.toLowerCase().includes(query)) ||
      b.description.toLowerCase().includes(query)
    );
  }

  return NextResponse.json({
    books: filtered,
    total: filtered.length,
    source: 'database/books.json'
  });
}
