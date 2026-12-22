import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import { ConversationEntry } from '@/types';
import { getDatabaseFilePath } from '@/shared/lib/database-path';

let cachedConversations: ConversationEntry[] = [];

function getConversationsData(): ConversationEntry[] {
  if (cachedConversations.length > 0) return cachedConversations;
  try {
    const filePath = getDatabaseFilePath('conversations.json');
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf-8');
      const parsed: ConversationEntry[] = JSON.parse(raw);
      cachedConversations = parsed || [];
      return cachedConversations;
    }
    return [];
  } catch (err) {
    console.error('Error reading conversations catalog', err);
    return [];
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  const level = searchParams.get('level');
  const chapter = searchParams.get('chapter');
  const search = searchParams.get('search')?.trim().toLowerCase();
  const limit = Math.min(500, Math.max(1, Number(searchParams.get('limit')) || 60));
  const offset = Math.max(0, Number(searchParams.get('offset')) || 0);

  const allConversations = getConversationsData();

  if (id) {
    const found = allConversations.find(c => c.id === id);
    if (!found) {
      return NextResponse.json({ error: 'Conversation not found' }, { status: 404 });
    }
    return NextResponse.json({ item: found });
  }

  // Base filtered by level and search
  let baseFiltered = allConversations;

  if (level && level !== 'ALL') {
    baseFiltered = baseFiltered.filter(c => c.jlpt === level);
  }

  if (search) {
    baseFiltered = baseFiltered.filter(c =>
      c.title.toLowerCase().includes(search) ||
      c.japaneseTitle.includes(search) ||
      c.englishTitle.toLowerCase().includes(search) ||
      (c.globalNumberStr && c.globalNumberStr.toLowerCase().includes(search)) ||
      (c.categoryNumberStr && c.categoryNumberStr.toLowerCase().includes(search)) ||
      c.situation.toLowerCase().includes(search) ||
      c.dialogue.some(d => d.japanese.includes(search) || d.romaji.toLowerCase().includes(search) || d.english.toLowerCase().includes(search)) ||
      c.keyVocabulary.some(v => v.japanese.includes(search) || v.english.toLowerCase().includes(search))
    );
  }

  // Calculate category counts based on baseFiltered
  const categoryCounts: Record<string, number> = {};
  for (const c of baseFiltered) {
    const cid = c.categoryId || 'convcat_01_greetings';
    categoryCounts[cid] = (categoryCounts[cid] || 0) + 1;
  }

  // Apply chapter filter if specified
  let finalFiltered = baseFiltered;
  if (chapter && chapter !== 'ALL') {
    finalFiltered = finalFiltered.filter(c => c.categoryId === chapter);
  }

  const paginatedItems = finalFiltered.slice(offset, offset + limit);

  return NextResponse.json({
    items: paginatedItems,
    total: finalFiltered.length,
    baseTotal: baseFiltered.length,
    totalAll: allConversations.length,
    categoryCounts,
    offset,
    limit,
    hasMore: offset + limit < finalFiltered.length
  });
}
