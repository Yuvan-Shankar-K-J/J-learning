import { BookItem, JLPTLevel, BookCategory } from '@/types';
import booksData from './books.json';

export const ALL_BOOKS: BookItem[] = booksData as BookItem[];

export function getBookById(id: string): BookItem | undefined {
  return ALL_BOOKS.find((b) => b.id === id);
}

export function getBooksByCategory(category: BookCategory | 'ALL'): BookItem[] {
  if (category === 'ALL') return ALL_BOOKS;
  return ALL_BOOKS.filter((b) => b.category === category);
}

export function getBooksByLevel(level: JLPTLevel | 'ALL'): BookItem[] {
  if (level === 'ALL') return ALL_BOOKS;
  return ALL_BOOKS.filter((b) => b.level.includes(level) || b.level === 'Zero to N1');
}

export function searchBooks(query: string): BookItem[] {
  if (!query.trim()) return ALL_BOOKS;
  const q = query.toLowerCase().trim();
  return ALL_BOOKS.filter((b) => 
    b.title.toLowerCase().includes(q) ||
    b.japaneseTitle.includes(q) ||
    b.authors.some(a => a.toLowerCase().includes(q)) ||
    b.description.toLowerCase().includes(q) ||
    (b.chapters && b.chapters.some(c => 
      c.title.toLowerCase().includes(q) || 
      c.japaneseTitle.includes(q) ||
      c.grammarPoints.some(g => g.title.toLowerCase().includes(q))
    ))
  );
}
