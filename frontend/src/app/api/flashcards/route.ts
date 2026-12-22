import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import { FlashcardItem, FlashcardTopic, JLPTLevel } from '@/types';
import { getDatabaseFilePath } from '@/shared/lib/database-path';
import { tryFetchBackend } from '@/shared/lib/backend-client';

// In-memory caches for snappy sub-millisecond response times
// Single bounded cache for active flashcards
let cachedVocabLevel: string | null = null;
let cachedVocab: any[] | null = null;
let cachedKanjiLevel: string | null = null;
let cachedKanji: any[] | null = null;
let cachedVerbs: any[] | null = null;
let cachedParticles: any[] | null = null;
let cachedGrammar: any[] | null = null;
let cachedConjugations: any[] | null = null;
let cachedConversations: any[] | null = null;
let cachedReading: any[] | null = null;
let cachedReadingLevel: string | null = null;

function loadGrammar(): any[] {
  if (cachedGrammar) return cachedGrammar;
  try {
    const p = getDatabaseFilePath('grammar.json');
    if (fs.existsSync(p)) {
      const data = JSON.parse(fs.readFileSync(p, 'utf-8'));
      const list = Array.isArray(data.catalog) ? data.catalog : Object.values(data.catalog || {}).flat();
      cachedGrammar = list;
      return list || [];
    }
  } catch (e) {
    console.error('Failed to load grammar.json for flashcards', e);
  }
  return [];
}

function loadVocab(lvl: string = 'N5'): any[] {
  const norm = (lvl === 'ALL' ? 'n5' : lvl).toLowerCase();
  if (cachedVocabLevel === norm && cachedVocab && cachedVocab.length > 0) return cachedVocab;

  // Prefer lightweight catalog (< 5.5 MB) to stay under 400 MB Render heap limit
  const catFile = getDatabaseFilePath(`vocab-catalog-${norm}.json`);
  if (fs.existsSync(catFile)) {
    try {
      const items = JSON.parse(fs.readFileSync(catFile, 'utf-8'));
      cachedVocabLevel = norm;
      cachedVocab = items;
      return items;
    } catch (e) {
      console.error(`Failed to load vocab-catalog-${norm}`, e);
    }
  }

  const fastWords = getDatabaseFilePath('words-catalog.json');
  if (fs.existsSync(fastWords)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(fastWords, 'utf-8'));
      return [...(parsed.nouns || []), ...(parsed.actions || []), ...(parsed.adjectives || [])];
    } catch (e) {}
  }
  return [];
}

function loadVerbs(): any[] {
  if (cachedVerbs) return cachedVerbs;
  try {
    const catPath = getDatabaseFilePath('verbs-catalog.json');
    const p = fs.existsSync(catPath) ? catPath : getDatabaseFilePath('verbs.json');
    if (fs.existsSync(p)) {
      cachedVerbs = JSON.parse(fs.readFileSync(p, 'utf-8'));
      return cachedVerbs || [];
    }
  } catch (e) {
    console.error('Failed to load verbs', e);
  }
  return [];
}

function loadKanji(lvl: string = 'N5'): any[] {
  const norm = (lvl === 'ALL' ? 'n5' : lvl).toLowerCase();
  if (cachedKanjiLevel === norm && cachedKanji && cachedKanji.length > 0) return cachedKanji;

  const catFile = getDatabaseFilePath(`kanji-catalog-${norm}.json`);
  const detailFile = getDatabaseFilePath(`kanji-details-${norm}.json`);

  try {
    if (fs.existsSync(catFile)) {
      const items = JSON.parse(fs.readFileSync(catFile, 'utf-8'));
      cachedKanjiLevel = norm;
      cachedKanji = items;
      return items;
    } else if (fs.existsSync(detailFile)) {
      const items = JSON.parse(fs.readFileSync(detailFile, 'utf-8'));
      cachedKanjiLevel = norm;
      cachedKanji = items;
      return items;
    }
  } catch (e) {
    console.error(`Failed to load kanji level ${norm}`, e);
  }
  return [];
}

function loadParticles(): any[] {
  if (cachedParticles) return cachedParticles;
  try {
    const p = getDatabaseFilePath('particles.json');
    if (fs.existsSync(p)) {
      cachedParticles = JSON.parse(fs.readFileSync(p, 'utf-8'));
      return cachedParticles || [];
    }
  } catch (e) {
    console.error('Failed to load particles', e);
  }
  return [];
}

function loadConjugations(): any[] {
  if (cachedConjugations) return cachedConjugations;
  try {
    const p = getDatabaseFilePath('conjugations.json');
    if (fs.existsSync(p)) {
      cachedConjugations = JSON.parse(fs.readFileSync(p, 'utf-8'));
      return cachedConjugations || [];
    }
  } catch (e) {
    console.error('Failed to load conjugations', e);
  }
  return [];
}

function loadConversations(): any[] {
  if (cachedConversations) return cachedConversations;
  try {
    const p = getDatabaseFilePath('conversations.json');
    if (fs.existsSync(p)) {
      cachedConversations = JSON.parse(fs.readFileSync(p, 'utf-8'));
      return cachedConversations || [];
    }
  } catch (e) {
    console.error('Failed to load conversations', e);
  }
  return [];
}

function loadReading(lvl: string = 'N5'): any[] {
  const norm = (lvl === 'ALL' ? 'n5' : lvl).toLowerCase();
  if (cachedReadingLevel === norm && cachedReading && cachedReading.length > 0) return cachedReading;

  const levelFile = getDatabaseFilePath(`reading-${norm}.json`);
  if (fs.existsSync(levelFile)) {
    try {
      const items = JSON.parse(fs.readFileSync(levelFile, 'utf-8'));
      cachedReadingLevel = norm;
      cachedReading = items;
      return items;
    } catch (e) {
      console.error(`Failed to load reading-${norm}`, e);
    }
  }

  try {
    const p1 = getDatabaseFilePath('reading-part1.json');
    if (fs.existsSync(p1)) {
      const items = JSON.parse(fs.readFileSync(p1, 'utf-8'));
      cachedReadingLevel = norm;
      cachedReading = items;
      return items;
    }
  } catch (e) {
    console.error('Failed to load reading', e);
  }
  return [];
}

function shuffleArray<T>(arr: T[]): T[] {
  const clone = [...arr];
  for (let i = clone.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [clone[i], clone[j]] = [clone[j], clone[i]];
  }
  return clone;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const topic = (searchParams.get('topic') || 'vocab') as FlashcardTopic;
  const level = (searchParams.get('level') || 'N5') as 'ALL' | JLPTLevel;
  const limit = Math.min(100, Math.max(5, Number(searchParams.get('limit')) || 20));
  const isShuffle = searchParams.get('shuffle') !== 'false';
  const direction = (searchParams.get('direction') || 'recognition') as 'recognition' | 'recall' | 'audio';
  const subType = searchParams.get('subType') || 'all';
  const chapter = searchParams.get('chapter') || 'ALL';

  const backendRouteMap: Partial<Record<FlashcardTopic, string>> = {
    vocab: '/api/vocabulary',
    kanji: '/api/kanji',
    verbs: '/api/verbs',
    particles: '/api/particles',
    conjugations: '/api/conjugations',
    grammar: '/api/grammar',
  };

  let rawItems: any[] = [];
  const backendPath = backendRouteMap[topic];
  if (backendPath) {
    const bParams = new URLSearchParams();
    if (level && level !== 'ALL') bParams.set('level', level);
    if (chapter && chapter !== 'ALL') {
      bParams.set(topic === 'vocab' || topic === 'kanji' ? 'chapter' : 'category', chapter);
    }
    bParams.set('limit', '500');
    const backendData = await tryFetchBackend<{ items?: any[]; catalog?: any[] }>(
      backendPath,
      bParams,
    );
    const fetched = backendData?.items || backendData?.catalog;
    if (Array.isArray(fetched) && fetched.length > 0) {
      rawItems = fetched;
    }
  }

  if (rawItems.length === 0) {
    switch (topic) {
      case 'vocab':
        rawItems = loadVocab(level);
        break;
      case 'verbs':
        rawItems = loadVerbs();
        break;
      case 'kanji':
        rawItems = loadKanji(level);
        break;
      case 'grammar':
        rawItems = loadGrammar();
        break;
      case 'particles':
        rawItems = loadParticles();
        break;
      case 'conjugations':
        rawItems = loadConjugations();
        break;
      case 'conversations':
        rawItems = loadConversations();
        break;
      case 'reading':
        rawItems = loadReading(level);
        break;
      default:
        rawItems = loadVocab(level);
        break;
    }
  }

  if (topic === 'vocab' && subType !== 'all') {
    if (subType === 'nouns') {
      rawItems = rawItems.filter(item => (item.partOfSpeech || '').startsWith('n') && !(item.partOfSpeech || '').startsWith('num'));
    } else if (subType === 'verbs') {
      rawItems = rawItems.filter(item => (item.partOfSpeech || '').startsWith('v'));
    } else if (subType === 'adjectives') {
      rawItems = rawItems.filter(item => (item.partOfSpeech || '').startsWith('adj'));
    } else if (subType === 'expressions') {
      rawItems = rawItems.filter(item => !(item.partOfSpeech || '').startsWith('n') && !(item.partOfSpeech || '').startsWith('v') && !(item.partOfSpeech || '').startsWith('adj'));
    }
  }

  // Filter by JLPT level & optional chapter/topic
  let filtered = rawItems;
  if (level !== 'ALL') {
    filtered = filtered.filter(item => {
      const itemLevel = item.jlpt || item.level;
      if (!itemLevel) return true;
      if (itemLevel === level) return true;
      // Pre-N5 matches N5
      if (level === 'N5' && itemLevel === 'Pre-N5') return true;
      return false;
    });
  }
  if (chapter && chapter !== 'ALL') {
    filtered = filtered.filter(item => (item.categoryId || item.category) === chapter);
  }

  const totalAvailable = filtered.length;

  // Shuffle or slice
  let selected = filtered;
  if (isShuffle) {
    selected = shuffleArray(selected);
  }
  selected = selected.slice(0, limit);

  // Normalize into standard FlashcardItem format
  const normalizedCards: FlashcardItem[] = selected.map((item, idx) => {
    const rawLevel = item.jlpt || item.level || level || 'N5';
    const itemLevel = (rawLevel === 'Pre-N5' ? 'N5' : rawLevel) as JLPTLevel;
    const cardId = item.id || `card_${topic}_${idx}`;

    switch (topic) {
      case 'vocab': {
        const word = item.word || item.kanji || item.kana || '';
        const reading = item.reading || item.kana || '';
        const romaji = item.romaji || '';
        const primaryMeaning = (item.meanings && item.meanings[0]) || item.meaning || item.english || 'Vocabulary word';
        const secondary = (item.meanings && item.meanings.slice(1)) || [];
        const ex = item.exampleSentences && item.exampleSentences[0];
        const safeVocabId = String(cardId).replace(/[^a-zA-Z0-9_-]/g, '_');

        return {
          id: cardId,
          topic: 'vocab',
          level: itemLevel,
          front: {
            primary: direction === 'recall' ? primaryMeaning : word,
            reading: direction === 'recall' ? 'English Prompt' : reading,
            romaji: direction === 'recall' ? 'Recall Japanese word' : romaji,
            subtext: `${item.partOfSpeech || 'Noun'} • JLPT ${itemLevel}`,
            audioText: word || reading
          },
          back: {
            primaryMeaning,
            secondaryMeanings: secondary,
            reading,
            romaji,
            partOfSpeech: item.partOfSpeech || 'Word',
            exampleJapanese: ex?.japanese,
            exampleReading: ex?.furigana,
            exampleRomaji: ex?.romaji,
            exampleEnglish: ex?.english,
            notes: item.nuanceNotes || (secondary.length > 0 ? `Also: ${secondary.join(', ')}` : undefined),
            imageUrl: `https://svjiebpiboaeacdrzery.supabase.co/storage/v1/object/public/learning-media/vocab/${safeVocabId}.svg`
          }
        };
      }

      case 'verbs': {
        const kanji = item.kanji || item.reading || '';
        const reading = item.reading || '';
        const romaji = item.romaji || '';
        const meaning = item.meaning || '';
        const group = item.group || 'Verb';
        const transitivity = item.transitivity || '';
        const polite = item.conjugations?.polite?.japanese;
        const te = item.conjugations?.te?.japanese;
        const pair = item.transitivityPair?.verb ? `${item.transitivityPair.verb} (${item.transitivityPair.type})` : undefined;

        return {
          id: cardId,
          topic: 'verbs',
          level: itemLevel,
          front: {
            primary: direction === 'recall' ? meaning : kanji,
            reading: direction === 'recall' ? 'Action Verb' : reading,
            romaji: direction === 'recall' ? 'Recall verb & reading' : romaji,
            subtext: `${group} • ${transitivity}`,
            audioText: kanji
          },
          back: {
            primaryMeaning: meaning,
            reading,
            romaji,
            partOfSpeech: `${group} • ${transitivity}`,
            exampleJapanese: polite ? `ます形: ${polite}  |  て形: ${te || ''}` : undefined,
            exampleEnglish: pair ? `Transitivity Pair: ${pair}` : undefined,
            notes: `Dictionary Form: ${kanji} (${reading})`
          }
        };
      }

      case 'kanji': {
        const literal = item.literal || '';
        const on = (item.readings?.onyomi || []).map((o: any) => o.kana).slice(0, 3).join('、');
        const kun = (item.readings?.kunyomi || []).map((k: any) => k.kana).slice(0, 3).join('、');
        const meanings = (item.meanings || []).slice(0, 3).join(', ');
        const compound = item.compounds && item.compounds[0];
        const kHex = literal ? literal.codePointAt(0)?.toString(16).padStart(5, '0') : null;

        return {
          id: cardId,
          topic: 'kanji',
          level: itemLevel,
          front: {
            primary: direction === 'recall' ? meanings : literal,
            reading: direction === 'recall' ? 'Kanji Meaning' : (on || kun || '—'),
            romaji: direction === 'recall' ? 'Recall character & readings' : `Strokes: ${item.strokeCount || '?'}`,
            subtext: `Radical: ${item.radical || '部首'} • JLPT ${itemLevel}`,
            audioText: literal
          },
          back: {
            primaryMeaning: meanings,
            reading: `音: ${on || '—'}  |  訓: ${kun || '—'}`,
            romaji: `Grade ${item.grade || 'General'} • ${item.strokeCount || '?'} strokes`,
            partOfSpeech: 'Kanji Character',
            exampleJapanese: compound ? `${compound.word || compound.compound} (${compound.kana || compound.reading})` : undefined,
            exampleEnglish: compound ? compound.english || compound.meaning : undefined,
            notes: typeof item.etymology === 'string' 
              ? item.etymology 
              : item.etymology?.visualMnemonic || item.etymology?.originStory || (typeof compound?.kanjiMix === 'string' ? compound.kanjiMix : undefined),
            imageUrl: kHex ? `https://svjiebpiboaeacdrzery.supabase.co/storage/v1/object/public/learning-media/kanji/${kHex}.svg` : null
          }
        };
      }

      case 'grammar': {
        const title = item.title || '';
        const meaning = item.meaning || '';
        const formation = item.structure || item.formation || '';
        const romaji = item.romajiStructure || item.romaji || '';
        const ex = item.examples && item.examples[0];

        return {
          id: cardId,
          topic: 'grammar',
          level: itemLevel,
          front: {
            primary: direction === 'recall' ? meaning : title,
            reading: direction === 'recall' ? 'Grammar Function' : formation,
            romaji: direction === 'recall' ? 'Recall grammatical pattern' : romaji,
            subtext: `JLPT ${itemLevel} • Grammar Point`,
            audioText: title
          },
          back: {
            primaryMeaning: meaning,
            reading: formation,
            romaji,
            partOfSpeech: 'Grammar Rule',
            exampleJapanese: ex?.japanese,
            exampleReading: ex?.furigana,
            exampleRomaji: ex?.romaji,
            exampleEnglish: ex?.english,
            notes: item.cautions || item.nuance
          }
        };
      }

      case 'particles': {
        const particle = item.particle || '';
        const romaji = item.romaji || '';
        const ex = item.exampleSentences && item.exampleSentences[0];
        const role = ex?.particleRole || 'Case/Binding Particle';

        return {
          id: cardId,
          topic: 'particles',
          level: itemLevel,
          front: {
            primary: direction === 'recall' ? role : particle,
            reading: direction === 'recall' ? 'Particle Function' : romaji,
            romaji: direction === 'recall' ? 'Recall particle & usage' : `JLPT ${itemLevel}`,
            subtext: `Japanese Particle • JLPT ${itemLevel}`,
            audioText: particle.split(' ')[0]
          },
          back: {
            primaryMeaning: role,
            reading: particle,
            romaji,
            partOfSpeech: 'Particle (助詞)',
            exampleJapanese: ex?.japanese,
            exampleReading: ex?.furigana,
            exampleRomaji: ex?.romaji,
            exampleEnglish: ex?.english,
            notes: ex?.contextNote
          }
        };
      }

      case 'conjugations': {
        const ruleName = item.ruleName || '';
        const jName = item.japaneseName || '';
        const romaji = item.romaji || '';
        const func = item.primaryFunction || '';
        const ex = item.sampleVerbs && item.sampleVerbs[0];

        return {
          id: cardId,
          topic: 'conjugations',
          level: itemLevel,
          front: {
            primary: direction === 'recall' ? func : jName,
            reading: direction === 'recall' ? 'Conjugation Rule' : ruleName,
            romaji: direction === 'recall' ? 'Recall formation & rule' : romaji,
            subtext: `JLPT ${itemLevel} • Verb Inflection`,
            audioText: jName
          },
          back: {
            primaryMeaning: func,
            reading: item.formationGodan || jName,
            romaji: item.formationIchidan || romaji,
            partOfSpeech: 'Conjugation Form',
            exampleJapanese: ex ? `${ex.dictionary} ➔ ${ex.conjugated}` : item.formationGodan,
            exampleEnglish: ex ? ex.meaning : item.detailedExplanation,
            notes: item.nuanceNotes || item.formationIrregular
          }
        };
      }

      case 'conversations': {
        const title = item.title || '';
        const situation = item.situation || '';
        const line = item.dialogue && item.dialogue[0];
        const speaker = line?.speaker || 'Speaker';
        const jText = line?.japanese || title;
        const eText = line?.english || '';
        const rText = line?.romaji || '';
        const reply = item.dialogue && item.dialogue[1];

        return {
          id: cardId,
          topic: 'conversations',
          level: itemLevel,
          front: {
            primary: direction === 'recall' ? eText : jText,
            reading: direction === 'recall' ? situation : line?.furigana,
            romaji: direction === 'recall' ? 'Recall conversational phrase' : rText,
            subtext: `Situation: ${situation} • [${speaker}]`,
            audioText: jText
          },
          back: {
            primaryMeaning: eText,
            reading: reply ? `${reply.speaker}: ${reply.japanese}` : jText,
            romaji: reply ? reply.romaji : rText,
            partOfSpeech: `Dialogue • ${title}`,
            exampleJapanese: reply ? reply.japanese : undefined,
            exampleEnglish: reply ? reply.english : undefined,
            notes: item.culturalNote || (item.keyVocabulary?.map((k: any) => `${k.word} (${k.english})`).slice(0, 3).join(' • '))
          }
        };
      }

      case 'reading': {
        const title = item.title || '';
        const p = item.paragraphs && item.paragraphs[0];
        const jText = p?.japanese || title;
        const eText = p?.english || '';
        const rText = p?.romaji || '';

        return {
          id: cardId,
          topic: 'reading',
          level: itemLevel,
          front: {
            primary: direction === 'recall' ? eText : jText,
            reading: direction === 'recall' ? title : p?.furigana,
            romaji: direction === 'recall' ? 'Recall reading passage expression' : rText,
            subtext: `${item.genre || 'Reading'} • JLPT ${itemLevel}`,
            audioText: jText.slice(0, 100)
          },
          back: {
            primaryMeaning: eText,
            reading: title,
            romaji: rText,
            partOfSpeech: item.genre || 'Reading Sentence',
            exampleJapanese: item.paragraphs && item.paragraphs[1]?.japanese,
            exampleEnglish: item.paragraphs && item.paragraphs[1]?.english,
            notes: item.synopsis || (item.vocabularyGlossary?.slice(0, 4).map((v: any) => `${v.word} (${v.english})`).join(' • '))
          }
        };
      }

      default: {
        return {
          id: cardId,
          topic: 'vocab',
          level: itemLevel,
          front: {
            primary: item.word || item.target || '',
            reading: item.reading || item.kana || '',
            romaji: item.romaji || '',
            subtext: `JLPT ${itemLevel}`,
            audioText: item.word || item.target || ''
          },
          back: {
            primaryMeaning: item.meaning || '',
            reading: item.reading || item.kana || '',
            romaji: item.romaji || '',
            partOfSpeech: 'Card'
          }
        };
      }
    }
  });

  return NextResponse.json({
    cards: normalizedCards,
    totalAvailable,
    topic,
    level,
    limit: normalizedCards.length
  });
}
