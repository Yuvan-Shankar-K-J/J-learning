import { KanjiEntry } from '@/types';

export interface KanjiSubGroup {
  title: string;
  items: KanjiEntry[];
}

function bucketByRules(
  kanji: KanjiEntry[],
  rules: Array<{ title: string; match: (k: KanjiEntry) => boolean }>,
  fallbackTitle: string
): KanjiSubGroup[] {
  const buckets = new Map<string, KanjiEntry[]>();
  for (const r of rules) buckets.set(r.title, []);
  const rest: KanjiEntry[] = [];

  for (const k of kanji) {
    const matched = rules.find((r) => r.match(k));
    if (matched) {
      buckets.get(matched.title)!.push(k);
    } else {
      rest.push(k);
    }
  }

  const out: KanjiSubGroup[] = [];
  for (const r of rules) {
    const items = buckets.get(r.title)!;
    if (items.length > 0) out.push({ title: r.title, items });
  }
  if (rest.length > 0) out.push({ title: fallbackTitle, items: rest });
  return out;
}

export function groupKanjiIntoSubheadings(
  categoryId: string,
  kanji: KanjiEntry[]
): KanjiSubGroup[] {
  if (kanji.length <= 5) {
    return [{ title: 'Core Kanji', items: kanji }];
  }

  const m = (k: KanjiEntry) => (k.meanings || []).join(' ').toLowerCase();

  switch (categoryId) {
    case 'kanji_cat_01_numbers_time':
      return bucketByRules(
        kanji,
        [
          {
            title: 'Numbers & Quantities (一〜万・半)',
            match: (k) =>
              /^(一|二|三|四|五|六|七|八|九|十|百|千|万|億|半|数|倍|第)$/.test(k.literal) ||
              /\b(one|two|three|four|five|six|seven|eight|nine|ten|hundred|thousand|million|half|number)\b/.test(m(k)),
          },
        ],
        'Time, Calendar & Sequence (年・月・日・時・前・後)'
      );

    case 'kanji_cat_02_nature_elements':
      return bucketByRules(
        kanji,
        [
          {
            title: 'Directions & Spatial Positions (北・南・東・西・上・下・左・右)',
            match: (k) =>
              /^(北|南|東|西|上|下|左|右|中|外|内|方|向)$/.test(k.literal) ||
              /\b(north|south|east|west|above|below|left|right|inside|outside|direction)\b/.test(m(k)),
          },
          {
            title: 'Elements, Sky & Weather (火・水・木・金・土・雨・天・電)',
            match: (k) =>
              /^(火|水|木|金|土|天|気|雨|雪|風|雲|空|海|川|山|電|光|星)$/.test(k.literal) ||
              /\b(fire|water|tree|gold|soil|earth|sky|weather|rain|snow|wind|cloud|sea|river|mountain|electricity|sun|moon)\b/.test(m(k)),
          },
        ],
        'Plants, Animals & Environment'
      );

    case 'kanji_cat_03_people_body':
      return bucketByRules(
        kanji,
        [
          {
            title: 'People, Family & Relationships',
            match: (k) =>
              /^(人|男|女|子|父|母|兄|弟|姉|妹|友|家族|夫|妻|親|私|彼|誰)$/.test(k.literal) ||
              /\b(person|male|female|woman|man|child|father|mother|brother|sister|friend|family|parent)\b/.test(m(k)),
          },
        ],
        'Body Parts & Health'
      );

    case 'kanji_cat_04_action_movement':
      return bucketByRules(
        kanji,
        [
          {
            title: 'Movement & Travel (行・来・出・入・車・駅)',
            match: (k) =>
              /^(行|来|出|入|帰|歩|走|乗|降|止|動|発|着|車|駅|道|旅|通)$/.test(k.literal) ||
              /\b(go|come|exit|enter|return|walk|run|ride|car|station|road|travel|move|stop)\b/.test(m(k)),
          },
        ],
        'Daily Actions (見・聞・読・書・食・休)'
      );

    case 'kanji_cat_07_education_arts':
      return bucketByRules(
        kanji,
        [
          {
            title: 'School & Learning (学・校・本・文・字)',
            match: (k) =>
              /^(学|校|本|文|字|教|習|勉|強|試|験|問|題|答|図|館|研|究)$/.test(k.literal) ||
              /\b(study|school|book|letter|teach|learn|exam|question|answer|library)\b/.test(m(k)),
          },
        ],
        'Arts, Culture & Knowledge'
      );

    case 'kanji_cat_11_qualities_senses':
      return bucketByRules(
        kanji,
        [
          {
            title: 'Size, Shape & Qualities (大・小・高・長・新・古)',
            match: (k) =>
              /^(大|小|高|低|長|短|広|狭|新|古|安|重|軽|強|弱|早|遅|近|遠|多|少)$/.test(k.literal) ||
              /\b(large|big|small|little|tall|high|long|short|new|old|cheap|heavy|light|fast|slow|near|far)\b/.test(m(k)),
          },
          {
            title: 'Colours & Senses (白・黒・赤・青・明・暗)',
            match: (k) =>
              /^(白|黒|赤|青|黄|緑|茶|色|明|暗|美|味|音|声)$/.test(k.literal) ||
              /\b(white|black|red|blue|color|colour|bright|dark|beauty|taste|sound)\b/.test(m(k)),
          },
        ],
        'Other Qualities & States'
      );

    default:
      return bucketByRules(
        kanji,
        [
          {
            title: 'Core High-Frequency Kanji (JLPT N5–N4)',
            match: (k) => k.jlpt === 'N5' || k.jlpt === 'N4',
          },
          {
            title: 'Intermediate Kanji (JLPT N3)',
            match: (k) => k.jlpt === 'N3',
          },
        ],
        'Advanced Kanji (JLPT N2–N1)'
      );
  }
}
