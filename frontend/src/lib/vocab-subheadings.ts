import { VocabularyEntry } from '@/types';

export interface VocabSubGroup {
  title: string;
  items: VocabularyEntry[];
}

function bucketByRules(
  words: VocabularyEntry[],
  rules: Array<{ title: string; match: (w: VocabularyEntry) => boolean }>,
  fallbackTitle: string
): VocabSubGroup[] {
  const buckets = new Map<string, VocabularyEntry[]>();
  for (const r of rules) buckets.set(r.title, []);
  const rest: VocabularyEntry[] = [];

  for (const w of words) {
    const matched = rules.find((r) => r.match(w));
    if (matched) {
      buckets.get(matched.title)!.push(w);
    } else {
      rest.push(w);
    }
  }

  const out: VocabSubGroup[] = [];
  for (const r of rules) {
    const items = buckets.get(r.title)!;
    if (items.length > 0) out.push({ title: r.title, items });
  }
  if (rest.length > 0) out.push({ title: fallbackTitle, items: rest });
  return out;
}

export function groupTopicWordsIntoSubheadings(
  categoryId: string,
  words: VocabularyEntry[]
): VocabSubGroup[] {
  if (words.length <= 6) {
    return [{ title: 'All Words', items: words }];
  }

  const m = (w: VocabularyEntry) => (w.meanings || []).join(' ').toLowerCase();
  const pos = (w: VocabularyEntry) =>
    (Array.isArray(w.partOfSpeech) ? w.partOfSpeech.join(' ') : String(w.partOfSpeech || '')).toLowerCase();

  switch (categoryId) {
    case 'vocab_cat_17_time_calendar':
      return bucketByRules(
        words,
        [
          {
            title: 'Clock Time (Hours, Minutes & Seconds)',
            match: (w) => /(時|分|秒|午前|午後|半)$/.test(w.word) || /\b(o'clock|hour|minute|second|am|pm)\b/.test(m(w)),
          },
          {
            title: 'Days of the Week',
            match: (w) => /曜日/.test(w.word) || /\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|weekday|weekend)\b/.test(m(w)),
          },
          {
            title: 'Days of the Month',
            match: (w) => /(日|何日)$/.test(w.word) && /\b(day of the month|which day)\b/.test(m(w)),
          },
          {
            title: 'Months & Years',
            match: (w) =>
              /(月|年|ヶ月|半年|去年|今年|来年|一昨年|再来年|毎年|毎月|先月|今月|来月)$/.test(w.word) ||
              /\b(january|february|march|april|may|june|july|august|september|october|november|december|month|year)\b/.test(m(w)),
          },
        ],
        'Daily Times, Weeks & Relative Days'
      );

    case 'vocab_cat_02_time_numbers':
      return bucketByRules(
        words,
        [
          {
            title: 'Core Numbers (0–1,000,000+)',
            match: (w) => /^(零|一|二|三|四|五|六|七|八|九|十|百|三百|六百|八百|何百|千|三千|八千|何千|万|一万|十万|百万|何万)$/.test(w.word),
          },
          {
            title: 'Native Counters (ひとつ〜とお)',
            match: (w) => /つ$/.test(w.word) || /^(とお|幾つ|幾ら|何)$/.test(w.word),
          },
          {
            title: 'People & Age Counters (人・歳)',
            match: (w) => /(人|歳)$/.test(w.word),
          },
        ],
        'Object, Animal & Measure Counters'
      );

    case 'vocab_cat_01_greetings':
      return bucketByRules(
        words,
        [
          {
            title: 'Time-of-Day Greetings',
            match: (w) => /(おはよう|こんにちは|こんばんは|お休み|左様なら)/.test(w.word),
          },
          {
            title: 'Home & Meal Pairs',
            match: (w) => /(頂きます|ご馳走|行って|只今|お帰り)/.test(w.word),
          },
          {
            title: 'Thanks, Apologies & Politeness',
            match: (w) => /(ありがとう|有難う|済みません|ごめんなさい|失礼|お願い|どうぞ|どうも|お疲れ)/.test(w.word),
          },
        ],
        'Everyday Responses & Expressions'
      );

    case 'vocab_cat_03_food_dining':
      return bucketByRules(
        words,
        [
          {
            title: 'Meals & Dishes',
            match: (w) => /(ご飯|ごはん|パン|弁当|料理|食事)/.test(w.word),
          },
          {
            title: 'Drinks & Beverages',
            match: (w) => /(水|茶|コーヒー|牛乳|ジュース|ビール|酒)/.test(w.word),
          },
          {
            title: 'Meat, Fish, Vegetables & Fruit',
            match: (w) => /(肉|魚|卵|野菜|果物|林檎|蜜柑|バナナ|トマト)/.test(w.word),
          },
        ],
        'Dining Places & Taste Descriptions'
      );

    case 'vocab_cat_04_family_people':
      return bucketByRules(
        words,
        [
          {
            title: 'Family & Relatives',
            match: (w) => /(家族|両親|父|母|夫婦|兄|弟|姉|妹|祖父|祖母|孫|いとこ|夫|妻|主人)/.test(w.word),
          },
          {
            title: 'Pronouns (I, You, Who, We)',
            match: (w) => /^(私|あなた|彼|彼女|私たち|誰)$/.test(w.word),
          },
        ],
        'People & Age Groups'
      );

    case 'vocab_cat_05_home_lifestyle':
      return bucketByRules(
        words,
        [
          {
            title: 'Rooms & House Structure',
            match: (w) => /(家|部屋|玄関|台所|風呂|トイレ|庭|門|ドア|窓)/.test(w.word),
          },
          {
            title: 'Furniture & Appliances',
            match: (w) => /(机|椅子|ベッド|布団|電気|テレビ|ラジオ|電話|時計|鏡)/.test(w.word),
          },
          {
            title: 'Clothes & Accessories',
            match: (w) => /(服|シャツ|洋袴|スカート|靴|帽子|眼鏡|鞄|財布|鍵|傘)/.test(w.word),
          },
        ],
        'Books, Mail & Everyday Items'
      );

    case 'vocab_cat_06_travel_transport':
      return bucketByRules(
        words,
        [
          {
            title: 'Trains, Buses & Vehicles',
            match: (w) => /(電車|地下鉄|新幹線|特急|快速|バス|タクシー|車|自転車|飛行機|船)/.test(w.word),
          },
          {
            title: 'Stations, Roads & Crossings',
            match: (w) => /(道|角|交差点|信号|横断歩道|踏切|橋|駅|改札|切符|旅行)/.test(w.word),
          },
        ],
        'Locations, Directions & Positions'
      );

    case 'vocab_cat_07_school_study':
      return bucketByRules(
        words,
        [
          {
            title: 'Schools & People',
            match: (w) => /(学校|高校|大学|年生|学生|生徒|先生|教室|図書館|クラス)/.test(w.word),
          },
          {
            title: 'Stationery & Materials',
            match: (w) => /(鉛筆|消しゴム|ノート|教科書|ペン|紙|黒板)/.test(w.word),
          },
        ],
        'Languages, Study & Exams'
      );

    case 'vocab_cat_08_work_business':
      return bucketByRules(
        words,
        [
          {
            title: 'Workplaces & Professions',
            match: (w) => /(会社|事務所|仕事|店員|医者|看護師|警察官)/.test(w.word),
          },
        ],
        'Shops, Banks, Money & Shopping'
      );

    case 'vocab_cat_09_nature_weather':
      return bucketByRules(
        words,
        [
          {
            title: 'Weather & Sky',
            match: (w) => /(天気|晴れ|曇り|雨|雪|風|空|太陽|星|雲|月)/.test(w.word),
          },
          {
            title: 'Seasons',
            match: (w) => /^(春|夏|秋|冬)$/.test(w.word),
          },
          {
            title: 'Animals',
            match: (w) => /(動物|犬|猫|鳥|馬|牛)/.test(w.word),
          },
        ],
        'Landscapes, Trees & Flowers'
      );

    case 'vocab_cat_10_body_health':
      return bucketByRules(
        words,
        [
          {
            title: 'Body Parts',
            match: (w) => /(体|頭|髪|顔|目|耳|口|鼻|歯|首|肩|胸|お腹|手|指|足|背中)/.test(w.word),
          },
        ],
        'Health, Clinics & Medicine'
      );

    case 'vocab_cat_15_action_verbs':
      return bucketByRules(
        words,
        [
          {
            title: 'Ichidan Verbs (〜る Verbs)',
            match: (w) => pos(w).includes('ichidan'),
          },
          {
            title: 'Godan Verbs (〜う Verbs)',
            match: (w) => pos(w).includes('godan'),
          },
          {
            title: 'Suru & Kuru Verbs',
            match: (w) => pos(w).includes('suru') || pos(w).includes('kuru') || w.word.endsWith('する'),
          },
        ],
        'Other Action Verbs'
      );

    case 'vocab_cat_13_emotions_mind':
    case 'vocab_cat_16_descriptions_adjectives':
      return bucketByRules(
        words,
        [
          {
            title: 'い-Adjectives',
            match: (w) => pos(w).includes('i-adj') || (w.word.endsWith('い') && !pos(w).includes('na-adj')),
          },
          {
            title: 'な-Adjectives',
            match: (w) => pos(w).includes('na-adj'),
          },
        ],
        'Related Expressions & Nouns'
      );

    case 'vocab_cat_14_grammar_abstract':
      return bucketByRules(
        words,
        [
          {
            title: 'Frequency & Degree Adverbs',
            match: (w) => pos(w).includes('adverb') || /(とても|たくさん|少し|もっと|いつも|時々|全然|ゆっくり|もう|まだ)/.test(w.word),
          },
          {
            title: 'Conjunctions & Question Words',
            match: (w) => pos(w).includes('conj') || /(どうして|なぜ|どんな|だから|でも|それから|そして)/.test(w.word),
          },
        ],
        'Grammar & Abstract Words'
      );

    default:
      return bucketByRules(
        words,
        [
          {
            title: 'Core Nouns & Terms',
            match: (w) => pos(w).includes('noun'),
          },
          {
            title: 'Verbs & Actions',
            match: (w) => pos(w).includes('verb') || pos(w).includes('godan') || pos(w).includes('ichidan'),
          },
          {
            title: 'Adjectives & Modifiers',
            match: (w) => pos(w).includes('adj') || pos(w).includes('adv'),
          },
        ],
        'Expressions & Other Words'
      );
  }
}
