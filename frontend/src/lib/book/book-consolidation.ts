import { BookChapter, BookCheckQuestion, BookPage } from './types';
import { VOLUME_1_PAGE_SUPPLEMENTS } from './volume1-additions';

/**
 * Pedagogical page order inside every consolidated chapter:
 * 1. Explain (concept)
 * 2. Core Vocabulary / Kana / Kanji (items)
 * 3. How to Use & Progressive Examples (builder)
 * 4. Real-Life Context (dialogue, reading, comparative_reading, info_retrieval, listening)
 * 5. Watch Out & Culture (culture)
 * 6. Active Practice (workbook_fill, workbook_order, free_output)
 * 7. Vaults & Exams (catalog_bridge, jlpt_mock_exam)
 */
const PAGE_KIND_RANK: Record<BookPage['kind'], number> = {
  concept: 1,
  items: 2,
  builder: 3,
  dialogue: 4,
  reading: 5,
  comparative_reading: 6,
  info_retrieval: 7,
  listening: 8,
  culture: 9,
  workbook_fill: 10,
  workbook_order: 11,
  free_output: 12,
  catalog_bridge: 13,
  jlpt_mock_exam: 14,
};

/**
 * Repetitive chapter clusters across Volumes 1–6 to merge into single,
 * comprehensive, non-repetitive chapters.
 * Primary IDs referenced by GuidedModeStudio.tsx are always preserved as targetId.
 */
const MERGE_GROUPS: Array<{ targetId: string; mergeIds: string[] }> = [
  // Volume 1 (Pre-N5)
  { targetId: 'v1_l03_greetings_day_one', mergeIds: ['vol1-ch287'] },
  { targetId: 'v1_l13_wa_vs_ga', mergeIds: ['vol1-ch281'] },
  { targetId: 'v1_l14_kosoado_part1', mergeIds: ['v1_l15_kosoado_part2', 'vol1-ch283'] },
  { targetId: 'v1_l16_no_to_mo', mergeIds: ['vol1-ch282'] },
  { targetId: 'v1_l17_numbers_age_money', mergeIds: ['v1_c165_large_numbers_yen_math', 'vol1-ch284'] },
  { targetId: 'v1_l18_time_calendar_approx', mergeIds: ['v1_c163_days_months_birthdays', 'v1_c106_time_daily_routines', 'vol1-ch285'] },
  { targetId: 'v1_l19_existence_and_locations', mergeIds: ['vol1-ch286'] },
  { targetId: 'v1_c104_about_yourself', mergeIds: ['v1-ch221', 'v1_c161_hometown_hobbies_family'] },
  { targetId: 'v1_c110_v1_master_review', mergeIds: ['v1-ch228', 'vol1-ch288'] },

  // Volume 2 (N5)
  { targetId: 'v2_e111_katakana_loanwords', mergeIds: ['vol2-ch289', 'ch-169'] },
  { targetId: 'v2_l24_verb_groups', mergeIds: ['vol2-ch290', 'v2_e112_verb_conjugation_workshop'] },
  { targetId: 'v2_l31_casual_verbs', mergeIds: ['vol2-ch294', 'ch-178'] },
  { targetId: 'v2_l26_action_particles', mergeIds: ['v2_e113_particle_clinic', 'vol2-ch291'] },
  { targetId: 'v2_l28_adjectives_3types', mergeIds: ['v2_l29_adjective_nuances', 'v2_e114_adjective_mastery', 'vol2-ch292'] },
  { targetId: 'v2_l30_counters_and_mou', mergeIds: ['v2_e115_counters_shopping', 'vol2-ch296'] },
  { targetId: 'v2_l32_te_form_rules', mergeIds: ['v2_l33_te_requests_rules', 'v2_e116_te_form_plain_drills', 'vol2-ch293'] },
  { targetId: 'v2_l34_te_iru_wearing', mergeIds: ['vol2-ch295'] },
  { targetId: 'v2_milestone_exam', mergeIds: ['v2-ch39'] },

  // Volume 3 (N4)
  { targetId: 'v3_l41_comparisons', mergeIds: ['ch123-comparisons-preferences', 'ch-244'] },
  { targetId: 'v3_l43_noun_modification', mergeIds: ['ch124-noun-modification', 'vol3-ch301'] },
  { targetId: 'v3_l44_potential', mergeIds: ['ch125-potential-changes', 'vol3-ch302'] },
  { targetId: 'v3_l46_giving_receiving', mergeIds: ['v3_l47_te_giving_receiving', 'ch126-giving-receiving', 'vol3-ch303'] },
  { targetId: 'v3_l48_conditionals_tara', mergeIds: ['v3_l49_conditionals_ba_nara_to', 'ch127-conditionals-masterclass', 'vol3-ch304'] },
  { targetId: 'v3_l50_trying_te_miru', mergeIds: ['v3_l51_te_oku_and_te_aru', 'ch129-preparation-states', 'vol3-ch308'] },
  { targetId: 'v3_l53_transitive_intransitive', mergeIds: ['ch128-transitivity-pairs', 'vol3-ch305'] },
  { targetId: 'v3_l54_passive', mergeIds: ['v3_l55_causative', 'ch130-passive-causative', 'vol3-ch306', 'vol3-ch307'] },
  { targetId: 'v3_l57_kanji_radicals', mergeIds: ['vol3-ch310', 'ch131-kanji-radicals'] },
  { targetId: 'v3_milestone_exam', mergeIds: ['ch-251'] },

  // Volume 4 (N3)
  { targetId: 'v4_l61_keigo_sonkeigo', mergeIds: ['vol4-ch135', 'vol4-ch313'] },
  { targetId: 'v4_l62_keigo_kenjougo', mergeIds: ['vol4-ch136'] },
  { targetId: 'v4_l63_keigo_requests', mergeIds: ['vol4-ch314'] },
  { targetId: 'v4_l64_souda_appearance', mergeIds: ['v4_l65_souda_hearsay', 'vol4-ch137', 'vol4-ch315'] },
  { targetId: 'v4_l66_youda_mitaida', mergeIds: ['v4_l67_kamoshirenai_hazu', 'vol4-ch138', 'vol4-ch316'] },
  { targetId: 'v4_l68_noni_vs_temo', mergeIds: ['vol4-ch139', 'vol4-ch317'] },
  { targetId: 'v4_l69_tame_youni_sei_okage', mergeIds: ['vol4-ch318', 'vol4-ch255'] },
  { targetId: 'v4_l71_bakari_tokoro_chuu', mergeIds: ['vol4-ch140', 'vol4-ch196', 'vol4-ch319'] },
  { targetId: 'v4_l73_youni_naru_koto_ni', mergeIds: ['vol4-ch256', 'vol4-ch320'] },
  { targetId: 'v4_l76_passive_causative_n3', mergeIds: ['vol4-ch141', 'vol4-ch194'] },
  { targetId: 'v4_l77_advice_regret_traps', mergeIds: ['vol4-ch142', 'vol4-ch321'] },
  { targetId: 'v4_milestone_exam', mergeIds: ['vol4-ch263'] },

  // Volume 5 (N2)
  { targetId: 'v5_l81_nioite_nikanshite', mergeIds: ['ch-147', 'ch-325'] },
  { targetId: 'v5_l82_wakedehanai', mergeIds: ['v5_l85_koto_patterns', 'ch-148', 'ch-326'] },
  { targetId: 'v5_l83_nimokakawarazu', mergeIds: ['ch-149', 'ch-327'] },
  { targetId: 'v5_l86_n2_time_order', mergeIds: ['ch-150', 'ch-266'] },

  // Volume 6 (N1)
  { targetId: 'v5_l91_zaru_o_enai', mergeIds: ['ch-151', 'ch-268'] },
  { targetId: 'v5_l92_nihokanaranai', mergeIds: ['ch-329'] },
  { targetId: 'v5_l95_n1_limits_extremes', mergeIds: ['v5-n1-evaluation-boundaries', 'ch-211'] },
  { targetId: 'v5_l96_n1_conditional_formal', mergeIds: ['ch-153', 'ch-269', 'ch-331'] },
  { targetId: 'v5_l99_spoken_vs_written_style', mergeIds: ['ch-155', 'ch-333'] },
  { targetId: 'v5-n1-adverbs-connectors', mergeIds: ['v6-n1-adverbs-markers'] },
  { targetId: 'v5-n1-sentence-ordering-clinic', mergeIds: ['ch-157', 'ch-217'] },
  { targetId: 'v5_milestone_exam', mergeIds: ['ch-277'] },
];

const ROMAJI_TO_HIRA: Array<[string, string]> = [
  ['kya', 'きゃ'], ['kyu', 'きゅ'], ['kyo', 'きょ'],
  ['sha', 'しゃ'], ['shu', 'しゅ'], ['sho', 'しょ'],
  ['cha', 'ちゃ'], ['chu', 'ちゅ'], ['cho', 'ちょ'],
  ['nya', 'にゃ'], ['nyu', 'にゅ'], ['nyo', 'にょ'],
  ['hya', 'ひゃ'], ['hyu', 'ひゅ'], ['hyo', 'ひょ'],
  ['mya', 'みゃ'], ['myu', 'みゅ'], ['myo', 'みょ'],
  ['rya', 'りゃ'], ['ryu', 'りゅ'], ['ryo', 'りょ'],
  ['gya', 'ぎゃ'], ['gyu', 'ぎゅ'], ['gyo', 'ぎょ'],
  ['ja', 'じゃ'], ['ju', 'じゅ'], ['jo', 'じょ'],
  ['bya', 'びゃ'], ['byu', 'びゅ'], ['byo', 'びょ'],
  ['pya', 'ぴゃ'], ['pyu', 'ぴゅ'], ['pyo', 'ぴょ'],
  ['shi', 'し'], ['chi', 'ち'], ['tsu', 'つ'], ['fu', 'ふ'],
  ['ka', 'か'], ['ki', 'き'], ['ku', 'く'], ['ke', 'け'], ['ko', 'こ'],
  ['sa', 'さ'], ['su', 'す'], ['se', 'せ'], ['so', 'そ'],
  ['ta', 'た'], ['te', 'て'], ['to', 'と'],
  ['na', 'な'], ['ni', 'に'], ['nu', 'ぬ'], ['ne', 'ね'], ['no', 'の'],
  ['ha', 'は'], ['hi', 'ひ'], ['he', 'へ'], ['ho', 'ほ'],
  ['ma', 'ま'], ['mi', 'み'], ['mu', 'む'], ['me', 'め'], ['mo', 'も'],
  ['ya', 'や'], ['yu', 'ゆ'], ['yo', 'よ'],
  ['ra', 'ら'], ['ri', 'り'], ['ru', 'る'], ['re', 'れ'], ['ro', 'ろ'],
  ['wa', 'わ'], ['wo', 'を'],
  ['ga', 'が'], ['gi', 'ぎ'], ['gu', 'ぐ'], ['ge', 'げ'], ['go', 'ご'],
  ['za', 'ざ'], ['ji', 'じ'], ['zu', 'ず'], ['ze', 'ぜ'], ['zo', 'ぞ'],
  ['da', 'だ'], ['de', 'で'], ['do', 'ど'],
  ['ba', 'ば'], ['bi', 'び'], ['bu', 'ぶ'], ['be', 'べ'], ['bo', 'ぼ'],
  ['pa', 'ぱ'], ['pi', 'ぴ'], ['pu', 'ぷ'], ['pe', 'ぺ'], ['po', 'ぽ'],
  ['a', 'あ'], ['i', 'い'], ['u', 'う'], ['e', 'え'], ['o', 'お'],
];

function romajiToHiragana(input: string): string {
  const s = input.toLowerCase().split('/')[0].split(',')[0].replace(/[^a-z']/g, '');
  if (!s) return '';
  let out = '';
  let i = 0;
  while (i < s.length) {
    if (s[i] === "'") {
      i++;
      continue;
    }
    // Double consonant -> small tsu
    if (i + 1 < s.length && s[i] === s[i + 1] && 'bcdfghjklmpqrstvwxyz'.includes(s[i]) && s[i] !== 'n') {
      out += 'っ';
      i++;
      continue;
    }
    let matched = false;
    for (const [rom, hira] of ROMAJI_TO_HIRA) {
      if (s.startsWith(rom, i)) {
        out += hira;
        i += rom.length;
        matched = true;
        break;
      }
    }
    if (matched) continue;
    if (s[i] === 'n') {
      out += 'ん';
      i++;
      continue;
    }
    i++;
  }
  return out;
}

const FALLBACK_DISTRACTORS = [
  'わかりません (I do not know)',
  'ちがいます (That is different)',
  'おねがいします (Please)',
  'だいじょうぶです (It is okay)',
];

function collectChapterDistractors(chapter: BookChapter): string[] {
  const pool: string[] = [];
  for (const p of chapter.pages) {
    if (p.kind === 'items') {
      for (const it of p.items) {
        pool.push(`${it.japanese} (${it.english})`);
      }
    } else if (p.kind === 'workbook_fill') {
      for (const ex of p.exercises) {
        for (const opt of ex.options) {
          pool.push(opt);
        }
      }
    }
  }
  for (const qc of chapter.quickCheck) {
    for (const opt of qc.options) {
      pool.push(opt.label);
    }
  }
  return pool;
}

function ensureFourQuickCheckOptions(qc: BookCheckQuestion, chapterPool: string[]): BookCheckQuestion {
  if (qc.options.length >= 4) return qc;
  const existingLabels = new Set(qc.options.map((o) => o.label.trim().toLowerCase()));
  const padded = [...qc.options];
  for (const candidate of [...chapterPool, ...FALLBACK_DISTRACTORS]) {
    if (padded.length >= 4) break;
    const norm = candidate.trim().toLowerCase();
    if (norm && !existingLabels.has(norm)) {
      padded.push({ label: candidate, isCorrect: false });
      existingLabels.add(norm);
    }
  }
  return { ...qc, options: padded };
}

function sortAndDedupePages(pages: BookPage[]): BookPage[] {
  const seen = new Set<string>();
  const unique: Array<{ page: BookPage; rank: number; idx: number }> = [];
  pages.forEach((p, idx) => {
    const key = `${p.kind}::${p.heading.trim().toLowerCase()}`;
    if (seen.has(key)) return;
    seen.add(key);
    unique.push({
      page: p,
      rank: PAGE_KIND_RANK[p.kind] ?? 99,
      idx,
    });
  });

  return unique
    .sort((a, b) => (a.rank !== b.rank ? a.rank - b.rank : a.idx - b.idx))
    .map((x) => x.page);
}

export function consolidateAndEnrichChapters(chapters: BookChapter[]): BookChapter[] {
  const byId = new Map<string, BookChapter>();
  for (const ch of chapters) {
    byId.set(ch.id, ch);
  }

  const absorbedIds = new Set<string>();
  const mergedMap = new Map<string, BookChapter>();

  for (const group of MERGE_GROUPS) {
    const target = byId.get(group.targetId);
    if (!target) continue;

    const combinedPages: BookPage[] = [...target.pages];
    const combinedQuickChecks: BookCheckQuestion[] = [...target.quickCheck];
    const qcPrompts = new Set(target.quickCheck.map((q) => q.prompt.trim().toLowerCase()));

    for (const mid of group.mergeIds) {
      const donor = byId.get(mid);
      if (!donor) continue;
      absorbedIds.add(mid);
      combinedPages.push(...donor.pages);
      for (const qc of donor.quickCheck) {
        const key = qc.prompt.trim().toLowerCase();
        if (!qcPrompts.has(key)) {
          qcPrompts.add(key);
          combinedQuickChecks.push(qc);
        }
      }
    }

    mergedMap.set(group.targetId, {
      ...target,
      pages: sortAndDedupePages(combinedPages),
      quickCheck: combinedQuickChecks,
    });
  }

  const result: BookChapter[] = [];
  for (const ch of chapters) {
    if (absorbedIds.has(ch.id)) continue;
    const base = mergedMap.get(ch.id) || ch;

    const supplements = VOLUME_1_PAGE_SUPPLEMENTS[base.id];
    const pagesWithSupplements = supplements
      ? sortAndDedupePages([...base.pages, ...supplements])
      : base.pages;

    const enrichedPages = pagesWithSupplements.map((page) => {
      if (page.kind === 'items') {
        return {
          ...page,
          items: page.items.map((item) => {
            const derivedFuri = item.furigana || (item.romaji ? romajiToHiragana(item.romaji) : '') || item.japanese;
            return {
              ...item,
              furigana: page.itemType === 'kana' ? item.furigana : derivedFuri,
              audioText: item.audioText || derivedFuri || item.japanese,
            };
          }),
        };
      }
      if (page.kind === 'builder') {
        return {
          ...page,
          examples: page.examples.map((ex) => ({
            ...ex,
            romaji: ex.romaji || ex.japanese,
          })),
        };
      }
      if (page.kind === 'dialogue') {
        return {
          ...page,
          lines: page.lines.map((line) => ({
            ...line,
            romaji: line.romaji || line.japanese,
          })),
        };
      }
      if (page.kind === 'reading') {
        return {
          ...page,
          paragraphs: page.paragraphs.map((para) => ({
            ...para,
            romaji: para.romaji || para.japanese,
          })),
        };
      }
      return page;
    });

    const chapterPool = collectChapterDistractors(base);
    const enrichedQuickCheck = base.quickCheck.map((qc) => ensureFourQuickCheckOptions(qc, chapterPool));

    result.push({
      ...base,
      pages: enrichedPages,
      quickCheck: enrichedQuickCheck,
    });
  }

  return result;
}
