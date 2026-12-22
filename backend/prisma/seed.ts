import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();
const DB_DIR = path.resolve(__dirname, '../../database');

function readJson<T>(filename: string): T | null {
  const fullPath = path.join(DB_DIR, filename);
  if (!fs.existsSync(fullPath)) {
    console.warn(`Skipping missing file: ${filename}`);
    return null;
  }
  return JSON.parse(fs.readFileSync(fullPath, 'utf-8')) as T;
}

function toInt(val: unknown): number | null {
  if (val === null || val === undefined || val === '') return null;
  const n = Number(val);
  return Number.isFinite(n) ? Math.trunc(n) : null;
}

function toStr(val: unknown): string | null {
  if (val === null || val === undefined) return null;
  if (Array.isArray(val)) return val.map(String).join('\n');
  if (typeof val === 'object') return JSON.stringify(val);
  return String(val);
}

async function batchInsert<T>(
  label: string,
  items: T[],
  inserter: (chunk: T[]) => Promise<unknown>,
  chunkSize = 500,
) {
  let count = 0;
  for (let i = 0; i < items.length; i += chunkSize) {
    const chunk = items.slice(i, i + chunkSize);
    await inserter(chunk);
    count += chunk.length;
  }
  console.log(`Seeded ${count} ${label}`);
}

async function seedKana() {
  const data = readJson<any[]>('kana.json');
  if (!data) return;
  await batchInsert(
    'kana',
    data.map((k) => ({
      id: String(k.id),
      kana: k.kana,
      romaji: k.romaji,
      type: k.type,
      category: k.category ?? null,
      row: k.row ?? null,
      column: k.column ?? null,
      strokeCount: k.strokeCount ?? null,
      mnemonic: k.mnemonic ?? null,
      audioText: k.audioText ?? null,
      exampleWord: k.exampleWord ?? null,
    })),
    (dataChunk) =>
      prisma.kana.createMany({ data: dataChunk, skipDuplicates: true }),
  );
}

async function seedRadicals() {
  const radicals = readJson<any[]>('radicals.json');
  if (!radicals) return;
  const dossiersRaw = readJson<any>('radical_dossiers.json');
  const dossierMap = new Map<number, any>();
  if (Array.isArray(dossiersRaw)) {
    for (const d of dossiersRaw) dossierMap.set(Number(d.number), d);
  } else if (dossiersRaw && typeof dossiersRaw === 'object') {
    for (const [k, v] of Object.entries(dossiersRaw)) {
      dossierMap.set(Number(k), v);
    }
  }

  await batchInsert(
    'radicals',
    radicals.map((r) => ({
      number: Number(r.number),
      radical: r.radical,
      variants: Array.isArray(r.variants) ? r.variants : [],
      strokes: Number(r.strokes),
      nameKana: r.nameKana ?? null,
      nameRomaji: r.nameRomaji ?? null,
      meaning: r.meaning,
      position: r.position ?? null,
      positionName: r.positionName ?? null,
      isHighYield: Boolean(r.isHighYield),
      mnemonic: r.mnemonic ?? null,
      sampleKanji: r.sampleKanji ?? null,
      dossier: dossierMap.get(Number(r.number)) ?? null,
    })),
    (dataChunk) =>
      prisma.radical.createMany({ data: dataChunk, skipDuplicates: true }),
  );
}

async function seedReactions() {
  const reactions = readJson<any[]>('reactions.json');
  if (!reactions) return;
  await batchInsert(
    'kanji reactions',
    reactions.map((r) => ({
      id: String(r.id),
      resultKanji: r.resultKanji,
      english: r.english,
      jlpt: r.jlpt,
      strokeCount: r.strokeCount ?? null,
      onyomi: Array.isArray(r.onyomi) ? r.onyomi : [],
      kunyomi: Array.isArray(r.kunyomi) ? r.kunyomi : [],
      theme: r.theme ?? null,
      formationType: r.formationType ?? null,
      components: r.components ?? [],
      equation: r.equation,
      synthesisStory: r.synthesisStory ?? null,
      vocabulary: r.vocabulary ?? null,
    })),
    (dataChunk) =>
      prisma.kanjiReaction.createMany({ data: dataChunk, skipDuplicates: true }),
  );
}

async function seedKanji() {
  const posMap = readJson<Record<string, string[]>>('kanji-position-map.json');
  const posPayload = readJson<Record<string, any>>(
    'kanji-positions-payload.json',
  );
  if (posMap) {
    const posRows = Object.entries(posMap).map(([positionKey, kanjiList]) => ({
      id: positionKey,
      positionKey,
      kanjiList: Array.isArray(kanjiList) ? kanjiList : [],
      payload: posPayload?.[positionKey] ?? null,
    }));
    await batchInsert('kanji positions', posRows, (dataChunk) =>
      prisma.kanjiPosition.createMany({ data: dataChunk, skipDuplicates: true }),
    );
  }

  const kanjiFiles = [
    'kanji-details-n5.json',
    'kanji-details-n4.json',
    'kanji-details-n3.json',
    'kanji-details-n2a.json',
    'kanji-details-n2b.json',
    'kanji-details-n1.json',
  ];

  const charToPositions = new Map<string, string[]>();
  if (posMap) {
    for (const [pos, chars] of Object.entries(posMap)) {
      for (const ch of chars) {
        const list = charToPositions.get(ch) ?? [];
        list.push(pos);
        charToPositions.set(ch, list);
      }
    }
  }

  for (const file of kanjiFiles) {
    const items = readJson<any[]>(file);
    if (!items) continue;
    await batchInsert(
      `kanji (${file})`,
      items.map((k) => ({
        id: String(k.id ?? k.literal),
        literal: k.literal,
        jlpt: String(k.jlpt ?? 'N5').toUpperCase(),
        grade: toInt(k.grade),
        strokeCount: toInt(k.strokeCount),
        meanings: Array.isArray(k.meanings) ? k.meanings : [],
        readings: k.readings ?? { onyomi: [], kunyomi: [] },
        etymology: k.etymology ?? null,
        compounds: k.compounds ?? null,
        frequencyRank: toInt(k.frequencyRank),
        categoryId: k.categoryId ?? null,
        categoryNumber: toInt(k.categoryNumber),
        categoryTitle: k.categoryTitle ?? null,
        globalIndex: toInt(k.globalIndex),
        globalNumberStr: k.globalNumberStr ?? null,
        categoryIndex: toInt(k.categoryIndex),
        categoryNumberStr: k.categoryNumberStr ?? null,
        positions: charToPositions.get(k.literal) ?? [],
      })),
      (dataChunk) =>
        prisma.kanji.createMany({ data: dataChunk, skipDuplicates: true }),
      250,
    );
  }
}

async function seedVocabulary() {
  const vocabFiles = [
    'vocab-n5.json',
    'vocab-n4.json',
    'vocab-n3.json',
    'vocab-n2.json',
    'vocab-n1.json',
  ];
  for (const file of vocabFiles) {
    const items = readJson<any[]>(file);
    if (!items) continue;
    await batchInsert(
      `vocabulary (${file})`,
      items.map((v) => ({
        id: String(v.id),
        word: v.word,
        reading: v.reading ?? '',
        romaji: v.romaji ?? '',
        meanings: Array.isArray(v.meanings) ? v.meanings : [],
        partOfSpeech: v.partOfSpeech ?? null,
        jlpt: String(v.jlpt ?? 'N5').toUpperCase(),
        commonRank: toInt(v.commonRank),
        pitchAccent: v.pitchAccent ?? null,
        nuanceNotes: v.nuanceNotes ?? null,
        kanjiUsed: Array.isArray(v.kanjiUsed) ? v.kanjiUsed : [],
        exampleSentences: v.exampleSentences ?? null,
        categoryId: v.categoryId ?? null,
        categoryNumber: toInt(v.categoryNumber),
        categoryTitle: v.categoryTitle ?? null,
        globalIndex: toInt(v.globalIndex),
        globalNumberStr: v.globalNumberStr ?? null,
        categoryIndex: toInt(v.categoryIndex),
        categoryNumberStr: v.categoryNumberStr ?? null,
      })),
      (dataChunk) =>
        prisma.vocabulary.createMany({ data: dataChunk, skipDuplicates: true }),
      500,
    );
  }
}

async function seedGrammarAndCurriculum() {
  const gRaw = readJson<{ catalog: any; taxonomy: any }>('grammar.json');
  if (gRaw) {
    const list: any[] = Array.isArray(gRaw.catalog)
      ? gRaw.catalog
      : Object.values(gRaw.catalog || {}).flat();

    await batchInsert(
      'grammar',
      list.map((g) => ({
        id: String(g.id),
        title: g.title,
        structure: g.structure ?? '',
        romajiStructure: g.romajiStructure ?? null,
        stage: toInt(g.stage),
        stageName: g.stageName ?? null,
        jlpt: String(g.jlpt ?? 'N5').toUpperCase(),
        category: g.category ?? null,
        difficulty: g.difficulty ?? null,
        lessonDuration: g.lessonDuration ?? null,
        meaning: toStr(g.meaning) ?? '',
        explanation: toStr(g.explanation),
        whenToUse: g.whenToUse ?? null,
        formationRules: g.formationRules ?? null,
        commonMistakes: g.commonMistakes ?? null,
        exampleSentences: g.exampleSentences ?? null,
        starQuestionPractice: g.starQuestionPractice ?? null,
        sectionNumber: toInt(g.sectionNumber),
        sectionPart: toStr(g.sectionPart),
        sectionName: toStr(g.sectionName),
        register: toStr(g.register),
        references: g.references ?? null,
        linguisticOrigin: toStr(g.linguisticOrigin),
        nativeMentalModel: toStr(g.nativeMentalModel),
        structuralMechanics: toStr(g.structuralMechanics),
        usageWarnings: toStr(g.usageWarnings),
      })),
      (dataChunk) =>
        prisma.grammar.createMany({ data: dataChunk, skipDuplicates: true }),
    );

    if (gRaw.taxonomy) {
      await prisma.taxonomyMetadata.upsert({
        where: { key: 'grammar_taxonomy' },
        update: { data: gRaw.taxonomy },
        create: { key: 'grammar_taxonomy', data: gRaw.taxonomy },
      });
    }
  }

  const particles = readJson<any[]>('particles.json');
  if (particles) {
    await batchInsert(
      'particles',
      particles.map((p) => ({
        id: String(p.id),
        particle: p.particle,
        romaji: p.romaji ?? '',
        jlpt: String(p.jlpt ?? 'N5').toUpperCase(),
        category: p.category ?? null,
        categoryId: p.categoryId ?? null,
        categoryNumber: toInt(p.categoryNumber),
        categoryTitle: p.categoryTitle ?? null,
        primaryFunction: p.primaryFunction ?? '',
        detailedExplanation: p.detailedExplanation ?? null,
        nuanceNotes: p.nuanceNotes ?? null,
        contrastingPairs: p.contrastingPairs ?? null,
        commonMistakes: p.commonMistakes ?? null,
        exampleSentences: p.exampleSentences ?? null,
        linguisticOrigin: p.linguisticOrigin ?? null,
        nativeMentalModel: p.nativeMentalModel ?? null,
        structuralMechanics: p.structuralMechanics ?? null,
        usageWarnings: p.usageWarnings ?? null,
        childAnalogy: p.childAnalogy ?? null,
        threeWs: p.threeWs ?? null,
        globalIndex: toInt(p.globalIndex),
        categoryIndex: toInt(p.categoryIndex),
      })),
      (dataChunk) =>
        prisma.particle.createMany({ data: dataChunk, skipDuplicates: true }),
    );
  }

  const conjugations = readJson<any[]>('conjugations.json');
  if (conjugations) {
    await batchInsert(
      'conjugations',
      conjugations.map((c) => ({
        id: String(c.id),
        ruleName: c.ruleName,
        japaneseName: c.japaneseName ?? '',
        romaji: c.romaji ?? '',
        category: c.category ?? null,
        categoryId: c.categoryId ?? null,
        categoryNumber: toInt(c.categoryNumber),
        categoryTitle: c.categoryTitle ?? null,
        jlpt: String(c.jlpt ?? 'N5').toUpperCase(),
        primaryFunction: c.primaryFunction ?? '',
        detailedExplanation: c.detailedExplanation ?? null,
        formationGodan: c.formationGodan ?? null,
        formationIchidan: c.formationIchidan ?? null,
        formationIrregular: c.formationIrregular ?? null,
        exceptions: c.exceptions ?? null,
        nuanceNotes: c.nuanceNotes ?? null,
        commonMistakes: c.commonMistakes ?? null,
        exampleSentences: c.exampleSentences ?? null,
        globalIndex: toInt(c.globalIndex),
        categoryIndex: toInt(c.categoryIndex),
      })),
      (dataChunk) =>
        prisma.conjugation.createMany({ data: dataChunk, skipDuplicates: true }),
    );
  }

  const verbs = readJson<any[]>('verbs.json');
  if (verbs) {
    await batchInsert(
      'verbs',
      verbs.map((v) => ({
        id: String(v.id),
        kanji: v.kanji ?? '',
        reading: v.reading ?? '',
        romaji: v.romaji ?? '',
        meaning: v.meaning ?? '',
        jlpt: String(v.jlpt ?? 'N5').toUpperCase(),
        group: v.group ?? null,
        transitivity: v.transitivity ?? null,
        transitivityPair: v.transitivityPair ?? null,
        conjugations: v.conjugations ?? null,
        particles: v.particles ?? null,
        nuanceExplanation: v.nuanceExplanation ?? null,
        commonCollocations: v.commonCollocations ?? null,
        exampleSentences: v.exampleSentences ?? null,
        formExamples: v.formExamples ?? null,
        categoryId: v.categoryId ?? null,
        categoryTitle: v.categoryTitle ?? null,
        categoryNumber: toInt(v.categoryNumber),
        categoryJapanese: v.categoryJapanese ?? null,
        globalIndex: toInt(v.globalIndex),
        categoryIndex: toInt(v.categoryIndex),
      })),
      (dataChunk) =>
        prisma.verb.createMany({ data: dataChunk, skipDuplicates: true }),
    );
  }

  const conversations = readJson<any[]>('conversations.json');
  if (conversations) {
    await batchInsert(
      'conversations',
      conversations.map((c) => ({
        id: String(c.id),
        categoryId: c.categoryId ?? null,
        categoryNumber: toInt(c.categoryNumber),
        categoryTitle: c.categoryTitle ?? null,
        title: c.title,
        japaneseTitle: c.japaneseTitle ?? null,
        romajiTitle: c.romajiTitle ?? null,
        englishTitle: c.englishTitle ?? null,
        jlpt: String(c.jlpt ?? 'N5').toUpperCase(),
        situation: c.situation ?? null,
        speakers: c.speakers ?? null,
        culturalNotes: c.culturalNotes ?? null,
        keyVocabulary: c.keyVocabulary ?? null,
        dialogue: c.dialogue ?? null,
        globalIndex: toInt(c.globalIndex),
      })),
      (dataChunk) =>
        prisma.conversation.createMany({
          data: dataChunk,
          skipDuplicates: true,
        }),
    );
  }

  for (const file of [
    'reading-n5.json',
    'reading-n4.json',
    'reading-n3.json',
    'reading-n2.json',
    'reading-n1.json',
  ]) {
    const passages = readJson<any[]>(file);
    if (!passages) continue;
    await batchInsert(
      `reading (${file})`,
      passages.map((r) => ({
        id: String(r.id),
        title: r.title,
        japaneseTitle: r.japaneseTitle ?? null,
        romajiTitle: r.romajiTitle ?? null,
        englishTitle: r.englishTitle ?? null,
        jlpt: String(r.jlpt ?? 'N5').toUpperCase(),
        estimatedReadingTime: r.estimatedReadingTime ?? null,
        wordCount: toInt(r.wordCount),
        genre: r.genre ?? null,
        synopsis: r.synopsis ?? null,
        paragraphs: r.paragraphs ?? null,
        vocabularyGlossary: r.vocabularyGlossary ?? null,
        comprehensionQuiz: r.comprehensionQuiz ?? null,
        categoryId: r.categoryId ?? null,
        categoryNumber: toInt(r.categoryNumber),
        categoryTitle: r.categoryTitle ?? null,
        globalIndex: toInt(r.globalIndex),
      })),
      (dataChunk) =>
        prisma.readingPassage.createMany({
          data: dataChunk,
          skipDuplicates: true,
        }),
      200,
    );
  }

  const books = readJson<any[]>('books.json');
  if (books) {
    await batchInsert(
      'books',
      books.map((b) => ({
        id: String(b.id),
        title: b.title,
        japaneseTitle: b.japaneseTitle ?? null,
        authors: b.authors ?? null,
        publisher: b.publisher ?? null,
        level: b.level ?? null,
        category: b.category ?? null,
        pageCount: toInt(b.pageCount),
        fileSize: b.fileSize ?? null,
        pdfFile: b.pdfFile ?? null,
        coverGradient: b.coverGradient ?? null,
        accentColor: b.accentColor ?? null,
        badge: b.badge ?? null,
        description: b.description ?? null,
        keyFeatures: b.keyFeatures ?? null,
      })),
      (dataChunk) =>
        prisma.book.createMany({ data: dataChunk, skipDuplicates: true }),
    );
  }
}

async function main() {
  console.log('Starting SQL seed from database/*.json...');
  if ((await prisma.kana.count()) === 0) await seedKana();
  if ((await prisma.radical.count()) === 0) await seedRadicals();
  if ((await prisma.kanjiReaction.count()) === 0) await seedReactions();
  if ((await prisma.kanji.count()) === 0) await seedKanji();
  if ((await prisma.vocabulary.count()) === 0) await seedVocabulary();
  await seedGrammarAndCurriculum();
  console.log('SQL seed complete.');
}

main()
  .catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
