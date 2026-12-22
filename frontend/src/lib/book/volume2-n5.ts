import { BookChapter } from './types';

export const VOLUME_2_N5: BookChapter[] = [
  {
    id: 'v2_l21_katakana_1',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 21,
    title: 'Katakana Part 1: ア〜ソ, the Dash (ー) & Lookalike Traps',
    subtitle: 'Learn the sharp, angular script used for foreign words, menus, and sound effects.',
    tag: 'Katakana',
    pages: [
      {
        kind: 'concept',
        heading: 'Why Japanese Has a Second Phonetic Alphabet',
        body: [
          'Every sound you learned in Hiragana has an identical twin in Katakana. Why keep two alphabets for the same 46 sounds? Because Katakana works like italics or bold print in English—it instantly tells your eyes, "This word is borrowed from another language, is a foreign name, or is a vivid sound effect!"',
          'Even better: Katakana makes long vowels effortless. Instead of guessing whether to add い or う like in Hiragana, Katakana simply draws a straight bar `ー` (horizontal when reading across, vertical when reading top-to-bottom) to stretch the vowel for 2 full beats.',
        ],
        comparison: {
          leftLabel: 'Hiragana (native words)',
          leftText: 'ありがとう · えいが',
          rightLabel: 'Katakana (uses ー bar)',
          rightText: 'コーヒー (koohii) · ケーキ (keeki)',
        },
        takeaway: 'Never skip the ー dash—コーラ (koora = cola) without ー becomes コラ ("Hey!").',
      },
      {
        kind: 'items',
        heading: 'Katakana Vowels, K-Row & S-Row',
        intro: 'Pay close attention to シ (shi) vs. ソ (so)—this is the #1 visual trap in Katakana.',
        itemType: 'kana',
        items: [
          { id: 'v2_a_o', japanese: 'ア・イ・ウ・エ・オ', romaji: 'a · i · u · e · o', english: 'Vowels', whyAndHow: 'Compare ア (top bar extends right) with マ (in Chapter 22). イ looks like a tall standing person.' },
          { id: 'v2_ka_ko', japanese: 'カ・キ・ク・ケ・コ', romaji: 'ka · ki · ku · ke · ko', english: 'K-row', whyAndHow: 'カ looks almost identical to Hiragana か without the dot. ク (ku) has no top bar; ケ (ke) has a top horizontal bar.' },
          { id: 'v2_sa_so', japanese: 'サ・シ・ス・セ・ソ', romaji: 'sa · shi · su · se · so', english: 'S-row', whyAndHow: 'Look at the two short ticks in シ (shi): they lie flatter, and the long stroke sweeps UPWARD like a smile. In ソ (so), the tick stands steeper and the long stroke sweeps DOWNWARD.' },
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · Read Real Katakana Menu Words',
        instructions: 'Sound out each loanword.',
        exercises: [
          {
            prompt: 'Which word means "ice cream" (aisukuriimu)?',
            sentenceWithBlank: '[ _ ] を食べます。',
            options: ['アイスクリーム', 'アソスクリーム'],
            answer: 'アイスクリーム',
            explanation: 'ア-イ-ス-ク-リ-ー-ム uses イ (i).',
          },
          {
            prompt: 'Which word means "taxi" (takushii)?',
            sentenceWithBlank: '[ _ ] に乗ります。',
            options: ['タクシー', 'タクンー'],
            answer: 'タクシー',
            explanation: 'シ has flatter ticks and sweeps upward.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which Katakana character sweeps UPWARD from bottom-left to top-right?',
        audioText: 'し',
        options: [
          { label: 'シ (shi)', isCorrect: true },
          { label: 'ソ (so)', isCorrect: false },
        ],
        gentleTip: 'シ (shi) and ツ (tsu) sweep UP; ソ (so) and ン (n) sweep DOWN.',
      },
    ],
  },
  {
    id: 'v2_l22_katakana_2',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 22,
    title: 'Katakana Part 2: タ〜ホ, Small ッ & Fun Word Blends',
    subtitle: 'Learn T, N, and H rows—plus how Japanese invented the name "Godzilla".',
    tag: 'Katakana',
    pages: [
      {
        kind: 'items',
        heading: 'Katakana T, N, and H Rows',
        intro: 'Use small ッ for double consonants in foreign words (ベッド = bed, トラック = truck).',
        itemType: 'kana',
        items: [
          { id: 'v2_ta_to', japanese: 'タ・チ・ツ・テ・ト', romaji: 'ta · chi · tsu · te · to', english: 'T-row', whyAndHow: 'ツ (tsu) has steeper top ticks and sweeps DOWNWARD—the opposite of シ (shi).' },
          { id: 'v2_na_no', japanese: 'ナ・ニ・ヌ・ネ・ノ', romaji: 'na · ni · nu · ne · no', english: 'N-row', whyAndHow: 'ニ (ni) looks identical to the Kanji 二 ("two"). ノ (no) is a single diagonal slash.' },
          { id: 'v2_ha_ho', japanese: 'ハ・ヒ・フ・ヘ・ホ', romaji: 'ha · hi · fu · he · ho', english: 'H-row', whyAndHow: 'Add ゛ for B-row (バス = bus) and ゜ for P-row (パン = bread).' },
        ],
      },
      {
        kind: 'culture',
        heading: 'How Godzilla Got Her Name',
        tipTitle: 'ゴリラ (gorira) + くじら (kujira) = ゴジラ (Gojira)',
        body: [
          'Katakana isn’t only for English words—it is also used for animal names in science books, comic-book sound effects, and creative word blends.',
          'The world-famous monster name ゴジラ (Gojira / Godzilla) was born by gluing together ゴリラ (gorilla) and くじら (whale)!',
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which character is "tsu"?',
        audioText: 'つ',
        options: [
          { label: 'ツ', isCorrect: true },
          { label: 'シ', isCorrect: false },
        ],
        gentleTip: 'ツ = tsu (steeper ticks, downward stroke).',
      },
    ],
  },
  {
    id: 'v2_l23_katakana_3',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 23,
    title: 'Katakana Part 3: マ〜ン, the Dot (・) & Foreign Sound Blends',
    subtitle: 'Complete all 46 Katakana and read modern blends like ティ, ファ, and チェ.',
    tag: 'Katakana',
    pages: [
      {
        kind: 'items',
        heading: 'Final Rows, ・ Separator & Foreign Blends',
        intro: 'Use a centered dot `・` between foreign first and last names or multi-word titles.',
        itemType: 'kana',
        items: [
          { id: 'v2_ma_mo', japanese: 'マ・ミ・ム・メ・モ', romaji: 'ma · mi · mu · me · mo', english: 'M-row', whyAndHow: 'Compare ア (a) vs. マ (ma): マ’s second stroke stops cleanly at the bottom.' },
          { id: 'v2_ya_n', japanese: 'ヤ・ユ・ヨ / ラ・リ・ル・レ・ロ / ワ・ヲ・ン', romaji: 'Y, R, W, N rows', english: 'Final 11 kana', whyAndHow: 'In ユ (yu), the bottom bar sticks out past the top (unlike コ). ヲ is rarely seen outside retro games or ヲタク.' },
          { id: 'v2_blends', japanese: 'ティ・ディ・ファ・フィ・フェ・フォ・チェ・ウィ', romaji: 'ti · di · fa · fi · fe · fo · che · wi', english: 'Modern foreign blends', whyAndHow: 'Because native Japanese lacked "ti", "fa", or "che", Katakana shrinks a vowel to build them: パーティー (party), カフェ (cafe), チェック (check).' },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'How is "cafe" written in Katakana?',
        audioText: 'カフェ',
        options: [
          { label: 'カフェ', isCorrect: true },
          { label: 'カヘ', isCorrect: false },
        ],
        gentleTip: 'フ + small ェ = "fe" (カフェ).',
      },
    ],
  },
  {
    id: 'v2_l24_verb_groups',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 24,
    title: 'The 3 Verb Families & the Hiragana Chart Trick',
    subtitle: 'See how every Japanese verb belongs to one of 3 simple families—making conjugation effortless.',
    tag: 'Verbs',
    pages: [
      {
        kind: 'concept',
        heading: 'Meet the Three Verb Families',
        body: [
          'Every Japanese verb in the dictionary ends in an "u"-sound (う, く, ぐ, す, つ, ぬ, ぶ, む, or る). To change a verb into polite speech, past tense, or negative, you only need to check which of 3 families it belongs to:',
          '1. The Two Irregulars (Group 3): Only TWO verbs break the pattern—する ("to do") and くる ("to come"). That’s it!',
          '2. The Drop-る Family (Group 2 / Ichidan): Verbs ending in "-iru" or "-eru" (like たべる eat, みる see, ねる sleep, おきる wake up). Just drop る and snap on the ending!',
          '3. The 5-Vowel Shifters (Group 1 / Godan): Every other verb (のむ drink, かく write, はなす speak), PLUS a handful of sneaky "-iru/-eru" lookalikes like かえる ("return home"), はしる ("run"), きる ("cut"), しる ("know"), and いります ("need").',
        ],
        comparison: {
          leftLabel: 'Group 1: Shift U → I + ます',
          leftText: 'のむ (nomu) → のみます (nomimasu)',
          rightLabel: 'Group 2: Drop る + ます',
          rightText: 'たべる (taberu) → たべます (tabemasu)',
        },
        takeaway: 'Look at the 5 vowels (a-i-u-e-o): Group 1 verbs slide up 1 row (u → i) for polite ます, and slide up 2 rows (u → a) for casual negative ない!',
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · Spot the Verb Family',
        instructions: 'Choose how each verb conjugates.',
        exercises: [
          {
            prompt: 'How do you make たべる (taberu, to eat) polite?',
            sentenceWithBlank: 'たべる → [ _ ]',
            options: ['たべます (Group 2: drop る)', 'たべります'],
            answer: 'たべます (Group 2: drop る)',
            explanation: 'たべる ends in -eru and belongs to Group 2: drop る + ます.',
          },
          {
            prompt: 'Watch out for the lookalike! How do you make かえる ("to return home") polite?',
            sentenceWithBlank: 'かえる → [ _ ]',
            options: ['かえります (Group 1 exception)', 'かえます'],
            answer: 'かえります (Group 1 exception)',
            explanation: 'かえる ("return") is a classic Group 1 exception: かえります!',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'What is the polite ます-form of かく (kaku, to write)?',
        audioText: 'かきます',
        options: [
          { label: 'かきます (u → i)', isCorrect: true },
          { label: 'かくます', isCorrect: false },
        ],
        gentleTip: 'く slides up to き + ます = かきます.',
      },
    ],
  },
  {
    id: 'v2_l25_masu_invitations',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 25,
    title: 'Polite Verbs (〜ます / 〜ません), Invitations & 行く vs. 来る',
    subtitle: 'Talk about daily habits, invite friends out, and avoid the English "I’m coming!" trap.',
    tag: 'Verbs',
    pages: [
      {
        kind: 'builder',
        heading: 'Present/Future, Invitations & Proposals',
        formula: '[Stem] + ます / ません / ませんか (Won’t you?) / ましょう (Let’s)',
        formulaMeaning: 'do / won’t do / Would you like to ~? / Let’s ~',
        whyItWorks:
          'Japanese verbs stay the same whether the subject is "I", "you", or "they", and the ます form covers both daily habits and future plans.',
        examples: [
          { japanese: 'いっしょにコーヒーを飲みませんか。', romaji: 'Issho ni koohii o nomimasen ka?', english: 'Won’t you drink coffee with me?', breakdown: '〜ませんか = warm, polite invitation.' },
          { japanese: 'ええ、飲みましょう！', romaji: 'Ee, nomimashou!', english: 'Yes, let’s!', breakdown: '〜ましょう = "Let’s ~".' },
        ],
      },
      {
        kind: 'dialogue',
        heading: 'Inviting a Friend to Dinner',
        setting: 'Ken invites Maya out after work.',
        lines: [
          { speaker: 'Ken', japanese: 'マヤさん、あしたの夜、いっしょにごはんを食べませんか。', romaji: 'Maya-san, ashita no yoru, issho ni gohan o tabemasen ka?', english: 'Maya, won’t you have dinner together tomorrow night?' },
          { speaker: 'Maya', japanese: 'いいですね！どこへ行きますか。', romaji: 'Ii desu ne! Doko e ikimasu ka?', english: 'Sounds great! Where shall we go?' },
          { speaker: 'Ken', japanese: '駅のまえのレストランへ行きましょう。', romaji: 'Eki no mae no resutoran e ikimashou.', english: 'Let’s go to the restaurant in front of the station.' },
        ],
      },
      {
        kind: 'culture',
        heading: 'Why "I’m Coming!" Is いきます (Not きます)',
        tipTitle: 'Japanese movement is anchored to WHERE YOU ARE standing right now',
        body: [
          'In English, if your friend calls from a café and asks where you are, you say "I’m coming right now!" because you imagine yourself at their café.',
          'In Japanese, くる ("come") ONLY means moving TOWARD where the speaker is right now. Moving away from yourself—even toward the person you are talking to—always uses いく ("go"): いま行きます ("I’m heading over right now!").',
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Your friend is waiting at a café and calls you. How do you say "I’m coming now!"?',
        audioText: 'いまいきます',
        options: [
          { label: 'いま行きます。', isCorrect: true },
          { label: 'いま来ます。', isCorrect: false },
        ],
        gentleTip: 'Moving toward the listener’s spot always uses 行く (いく).',
      },
    ],
  },
  {
    id: 'v2_l26_action_particles',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 26,
    title: 'Action Particles (を・へ・に・で・と・から・まで) & Time に Rule',
    subtitle: 'Master every action particle, when to drop に after time words, and しか vs. だけ.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Your Complete Map of Action Particles',
        body: [
          '• を ("o"): Marks the direct object you act on (パンを食べます) AND the space you travel through or leave (空をとぶ fly through the sky, バスをおりる get off the bus).',
          '• で: Marks the stage WHERE an action happens (カフェで勉強します) OR the tool/transport you use (電車で行きます).',
          '• に: Marks a specific clock time / day (7時に起きます) OR a destination (学校に行きます).',
          '• と: Together with someone (友だちと行きます). • から / まで: From ~ until ~.',
        ],
        comparison: {
          leftLabel: 'Use Time に (in/on/at)',
          leftText: '7時に・月曜日に・3月に',
          rightLabel: 'OMIT に (Relative Time)',
          rightText: 'きょう・あした・まいにち・いつ',
        },
        takeaway: 'Easy rule: If English uses "in/on/at" before a time word, use に; for "today, tomorrow, yesterday, every day, when", drop に!',
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · Particle Traps & しか vs. だけ',
        instructions: 'Choose the exact particle.',
        exercises: [
          {
            prompt: '"I study at the library."',
            sentenceWithBlank: '図書館 [ _ ] 勉強します。',
            options: ['で', 'に', 'を'],
            answer: 'で',
            explanation: 'Studying is an action happening at the library → で.',
          },
          {
            prompt: '"I wake up at 7:00 every day."',
            sentenceWithBlank: '毎日 [ _ ] 7時 [ _ ] 起きます。',
            options: ['(nothing) / に', 'に / に'],
            answer: '(nothing) / に',
            explanation: '毎日 takes no particle; 7時 (clock time) takes に.',
          },
          {
            prompt: '"Only one room is open." (Notice the positive verb あいています!)',
            sentenceWithBlank: 'へやはひとつ [ _ ] あいています。',
            options: ['だけ', 'しか'],
            answer: 'だけ',
            explanation: 'しか ("only") MUST pair with a negative verb (あいていません); positive verbs take だけ!',
          },
          {
            prompt: '"The bird flies through the sky."',
            sentenceWithBlank: '鳥が空 [ _ ] とんでいます。',
            options: ['を', 'で', 'に'],
            answer: 'を',
            explanation: 'を marks traversal through an open space (空をとぶ, 道をはしる).',
          },
        ],
      },
      {
        kind: 'workbook_order',
        heading: 'Practice · Build the Sentence',
        instructions: 'Tap the tiles in natural Japanese order.',
        exercises: [
          {
            englishPrompt: 'This neighborhood is a quiet and convenient place.',
            tiles: ['ところです。', 'べんりな', 'しずかで', 'この辺は'],
            correctSentence: 'この辺はしずかでべんりなところです。',
            romaji: 'Kono hen wa shizuka de benri na tokoro desu.',
            explanation: 'Topic (この辺は) → な-adj te-form (しずかで) → べんりな + noun.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which time word NEVER takes the particle に?',
        audioText: 'あした',
        options: [
          { label: 'あした (tomorrow)', isCorrect: true },
          { label: 'しちじ (7 o’clock)', isCorrect: false },
        ],
        gentleTip: 'Relative time words (きょう, あした, きのう, いつ) omit に.',
      },
    ],
  },
  {
    id: 'v2_l27_past_verbs_family',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 27,
    title: 'Past Tense Verbs (〜ました), Frequency & Family Words',
    subtitle: 'Talk about yesterday, use よく vs. あんまり, and switch smoothly between your family and someone else’s.',
    tag: 'Verbs',
    pages: [
      {
        kind: 'builder',
        heading: 'Polite Past & Frequency Adverbs',
        formula: '〜ました (did) · 〜ませんでした (didn’t) · よく (+pos) / あんまり (+neg)',
        formulaMeaning: 'past actions · often vs. not very often',
        whyItWorks:
          'よく always teams up with positive verbs ("often"), while あまり / あんまり ALWAYS teams up with negative verbs ("not much / not often").',
        examples: [
          { japanese: 'きのう、映画を見ました。', romaji: 'Kinou, eiga o mimashita.', english: 'Yesterday, I watched a movie.', breakdown: '見る → 見ました.' },
          { japanese: 'あんまりテレビを見ません。', romaji: 'Anmari terebi o mimasen.', english: 'I don’t watch TV much.', breakdown: 'あんまり + negative.' },
        ],
      },
      {
        kind: 'culture',
        heading: 'Talking About Family in Japanese',
        tipTitle: 'Why Japanese has two sets of words for Mom, Dad, Brother & Sister',
        body: [
          'When talking ABOUT YOUR OWN family to someone outside your home, Japanese uses humble, plain words: ちち (father), はは (mother), あに (older brother), あね (older sister), かない/つま (wife), しゅじん/おっと (husband).',
          'When talking TO your own family or asking about SOMEONE ELSE’S family, use warm, respectful words: おとうさん, おかあさん, おにいさん, おねえさん, おくさん, ごしゅじん.',
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which adverb MUST be followed by a negative verb?',
        audioText: 'あまりいきません',
        options: [
          { label: 'あまり / あんまり', isCorrect: true },
          { label: 'よく', isCorrect: false },
        ],
        gentleTip: 'あまり / あんまり always pairs with negative endings.',
      },
    ],
  },
  {
    id: 'v2_l28_adjectives_3types',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 28,
    title: '3 Types of Describing Words (い・な・の) & Past/Negative Forms',
    subtitle: 'Conjugate い-adjectives cleanly, spot the きれい trap, and avoid いいでした!',
    tag: 'Grammar',
    pages: [
      {
        kind: 'items',
        heading: 'い-Adjectives, な-Adjectives & の-Adjectives',
        intro: 'Warning: きれい (pretty/clean) and ゆうめい (famous) end in an "i" sound, yet they are な-adjectives!',
        itemType: 'vocab',
        items: [
          { id: 'v2_i_adj', japanese: 'おいしい → おいしくない → おいしかった → おいしくなかった', romaji: 'i-adj inflection', english: 'delicious / not / was / wasn’t', whyAndHow: 'Drop the final い and add くない / かった / くなかった. Famous irregular: いい ("good") ALWAYS changes to よ- (よくない / よかった—never いいでした!).' },
          { id: 'v2_na_adj', japanese: 'きれい（な）・しずか（な）・ゆうめい（な）・べんり（な）', romaji: 'na-adj', english: 'pretty · quiet · famous · convenient', whyAndHow: 'Add な before a noun (きれいなまち); negate just like nouns with じゃないです / じゃなかったです / でなくて.' },
          { id: 'v2_no_adj', japanese: 'みどりのくるま・にほんごのほん', romaji: 'no-adj', english: 'green car · Japanese book', whyAndHow: 'Nouns acting as descriptions link with の.' },
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · Adjective & Exam Traps',
        instructions: 'Pick the accurate Japanese form.',
        exercises: [
          {
            prompt: '"The sushi wasn’t expensive." (たかい = expensive)',
            sentenceWithBlank: 'すしは [ _ ] です。',
            options: ['たかくなかった', 'たかいじゃなかった'],
            answer: 'たかくなかった',
            explanation: 'い-adjective past negative: drop い + くなかった.',
          },
          {
            prompt: '"Yesterday’s weather was very good."',
            sentenceWithBlank: 'きのうのてんきはとても [ _ ]。',
            options: ['よかったです', 'いいでした'],
            answer: 'よかったです',
            explanation: 'いい ALWAYS conjugates via よ- (よかったです / よくなかった).',
          },
          {
            prompt: '"Not a black sweater, it was a white dress."',
            sentenceWithBlank: '黒いセーター [ _ ]、白いワンピースでした。',
            options: ['でなくて', 'くなくて'],
            answer: 'でなくて',
            explanation: 'Noun negative te-form is でなくて (or ではなくて), never くなくて.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'What is the negative of いい (good)?',
        audioText: 'よくないです',
        options: [
          { label: 'よくないです', isCorrect: true },
          { label: 'いくないです', isCorrect: false },
        ],
        gentleTip: 'いい always shifts to よ- when conjugated (よくない / よかった).',
      },
    ],
  },
  {
    id: 'v2_l29_adjective_nuances',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 29,
    title: 'Adjective Traps: 好き・欲しい (+ が), 忙しい vs. にぎやか & 上手 vs. 得意',
    subtitle: 'Avoid three classic mistakes that immediately give away a textbook learner.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'culture',
        heading: 'Three Subtle Nuances That Make You Sound Natural',
        tipTitle: 'Why you never call yourself 上手, and why places aren’t 忙しい',
        body: [
          '1. すき (like), きらい (dislike), and ほしい (want) take が (not を): りんごがすきです. Also, きらい sounds rather strong—in daily conversation, softening it to すきじゃない ("not really my favorite") is much kinder.',
          '2. いそがしい ("busy") describes PEOPLE and schedules; にぎやか ("lively/bustling") describes PLACES like cafés or downtown streets.',
          '3. Say だいすき ("love / really like") instead of とてもすき. And never call yourself じょうず ("skilled")—it sounds boastful! Praise others with じょうずですね, and describe your own strength humbly with とくい ("good at").',
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'How do you describe a lively, bustling city?',
        audioText: 'にぎやかなまち',
        options: [
          { label: 'にぎやかなまち', isCorrect: true },
          { label: 'いそがしいまち', isCorrect: false },
        ],
        gentleTip: 'にぎやか = lively (places); いそがしい = busy (people).',
      },
    ],
  },
  {
    id: 'v2_l30_counters_and_mou',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 30,
    title: 'Counting Anything (〜つ・〜個・〜本・〜枚・〜人・〜匹) & もう',
    subtitle: 'Pick the right counter by shape and master the 3 meanings of もう.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'items',
        heading: 'Everyday Counters',
        intro: 'No particle is needed after a counter in requests: コーヒーをふたつください.',
        itemType: 'vocab',
        items: [
          { id: 'v2_cnt_tsu', japanese: 'ひとつ・ふたつ・みっつ…とお (1–10)', romaji: 'hitotsu · futatsu...', english: 'general objects (1–10)', whyAndHow: 'Your universal fallback for almost any object from 1 to 10; above 10, switch to 〜個.' },
          { id: 'v2_cnt_hon_mai', japanese: '〜本（ほん/ぼん/ぽん）・〜枚（まい）・〜冊（さつ）', romaji: '-hon · -mai · -satsu', english: 'long objects · flat items · books', whyAndHow: 'ペン二本 (long/cylindrical), チケット三枚 (thin/flat), 本一冊 (bound books).' },
          { id: 'v2_cnt_nin_hiki', japanese: '〜人（ひとり/ふたり/さんにん）・〜匹（ひき/びき/ぴき）', romaji: '-nin · -hiki', english: 'people · small animals', whyAndHow: '1 person=ひとり, 2=ふたり, 3+=〜にん. Cats, dogs, and fish use 〜ひき.' },
        ],
      },
      {
        kind: 'concept',
        heading: 'The 3 Meanings of もう',
        body: [
          '1. もう + past positive ("already"): もう食べました (I already ate).',
          '2. もう + number/counter ("more"): もうひとつください (One more, please).',
          '3. もう + negative ("anymore"): もう食べません (I won’t eat anymore).',
        ],
        takeaway: 'Look at what follows もう (past, counter, or negative) and its meaning is crystal clear.',
      },
    ],
    quickCheck: [
      {
        prompt: 'What does もうひとつください mean?',
        audioText: 'もうひとつください',
        options: [
          { label: 'One more, please.', isCorrect: true },
          { label: 'Already one, please.', isCorrect: false },
        ],
        gentleTip: 'もう + counter = "more" (もうひとつ = one more).',
      },
    ],
  },
  {
    id: 'v2_l31_casual_verbs',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 31,
    title: 'Casual Verb Forms (う・ない・た・なかった) & Final よ / の',
    subtitle: 'Speak casually with friends—and unlock the plain forms used inside advanced grammar.',
    tag: 'Verbs',
    pages: [
      {
        kind: 'builder',
        heading: 'The 4 Plain Forms Every Speaker Needs',
        formula: 'Dict (う) · Neg (ない: u→a+ない) · Past (た) · Past-Neg (なかった)',
        formulaMeaning: 'eat / don’t eat / ate / didn’t eat',
        whyItWorks:
          'To make a Group 1 verb negative, slide its ending up to the "a" vowel + ない (watch verbs ending in standalone う: they shift う → わ + ない, so かう becomes かわない; ある simply becomes ない). Past た follows the exact same sound changes as the て-form you will learn next!',
        examples: [
          { japanese: 'あした、行く？ — うん、行くよ。', romaji: 'Ashita, iku? — Un, iku yo.', english: 'Going tomorrow? — Yeah, I’m going!', breakdown: 'Casual question (rising voice) + よ (friendly emphasis).' },
          { japanese: 'きのう、食べなかったの？', romaji: 'Kinou, tabenakatta no?', english: 'Didn’t you eat yesterday?', breakdown: '食べない → 食べなかった + の？' },
        ],
      },
      {
        kind: 'dialogue',
        heading: 'Friendly Casual Chat Between Classmates',
        setting: 'Two friends chatting outside the library.',
        lines: [
          { speaker: 'Ken', japanese: 'きのう、新しい映画見た？', romaji: 'Kinou, atarashii eiga mita?', english: 'Did you see the new movie yesterday?' },
          { speaker: 'Maya', japanese: 'ううん、見なかった。でも、あした行くよ！', romaji: 'Uun, minakatta. Demo, ashita iku yo!', english: 'Nope, didn’t see it. But I’m going tomorrow!' },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'What is the plain negative (ない-form) of 買う (かう, to buy)?',
        audioText: 'かわない',
        options: [
          { label: 'かわない (う → わ)', isCorrect: true },
          { label: 'かあない', isCorrect: false },
        ],
        gentleTip: 'Verbs ending in standalone う shift to わ before ない: かわない.',
      },
    ],
  },
  {
    id: 'v2_l32_te_form_rules',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 32,
    title: 'Mastering the て-Form (The Swiss-Army Knife of Verbs)',
    subtitle: 'Turn any verb into its て-form smoothly without guessing.',
    tag: 'Verbs',
    pages: [
      {
        kind: 'concept',
        heading: 'How to Build Any て-Form in Seconds',
        body: [
          '• Group 2: Just drop る and add て (たべる → たべて, みる → みて).',
          '• Group 3: する → して, くる → きて.',
          '• Group 1 endings: う/つ/る → って (かう → かって) | む/ぶ/ぬ → んで (よむ → よんで) | く → いて (かく → かいて; one exception: いく → いって) | ぐ → いで (およぐ → およいで) | す → して (はなす → はなして).',
        ],
        comparison: {
          leftLabel: 'Group 1 (む/ぶ/ぬ → んで)',
          leftText: 'のむ → のんで · あそぶ → あそんで',
          rightLabel: 'One Famous Exception (いく)',
          rightText: 'いく → いって (not いいて!)',
        },
        takeaway: 'Bonus: Once you know the て-form, swap て→た and で→だ to get the casual past た-form!',
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · Convert to て-Form',
        instructions: 'Pick the accurate て-form.',
        exercises: [
          {
            prompt: 'Convert 飲む (のむ, to drink):',
            sentenceWithBlank: 'のむ → [ _ ]',
            options: ['のんで', 'のって', 'のいて'],
            answer: 'のんで',
            explanation: 'む/ぶ/ぬ → んで.',
          },
          {
            prompt: 'Convert 行く (いく, to go):',
            sentenceWithBlank: 'いく → [ _ ]',
            options: ['いって', 'いいて'],
            answer: 'いって',
            explanation: 'いく is the famous Group 1 exception → いって.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'What is the て-form of 書く (かく)?',
        audioText: 'かいて',
        options: [
          { label: 'かいて', isCorrect: true },
          { label: 'かって', isCorrect: false },
        ],
        gentleTip: 'く → いて (except いく → いって).',
      },
    ],
  },
  {
    id: 'v2_l33_te_requests_rules',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 33,
    title: 'Requests, Chaining Actions, 〜ないで vs. 〜なくて & Rules',
    subtitle: 'Ask politely, connect actions in order, and avoid the 来る negative trap.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'builder',
        heading: 'Four Everyday て-Form Patterns',
        formula: '〜てください · 〜て、〜ます · 〜てもいいですか · 〜てはいけません',
        formulaMeaning: 'Please ~ · Do A, then B · May I ~? · Must not ~',
        whyItWorks:
          'Chaining verbs with て connects actions in time order ("wake up, eat, and go"), while the final verb sets the tense for the whole chain.',
        examples: [
          { japanese: 'ここに名前を書いてください。', romaji: 'Koko ni namae o kaite kudasai.', english: 'Please write your name here.', breakdown: '書く → 書いて + ください.' },
          { japanese: 'ここにすわってもいいですか。', romaji: 'Koko ni suwatte mo ii desu ka?', english: 'May I sit here?', breakdown: 'すわる → すわって + もいいですか.' },
          { japanese: 'ここで写真を撮ってはいけません。', romaji: 'Koko de shashin o totte wa ikemasen.', english: 'You must not take photos here.', breakdown: '撮る → 撮って + はいけません.' },
        ],
      },
      {
        kind: 'culture',
        heading: 'Negative Trap: 〜ないで vs. 〜なくて & 来る',
        tipTitle: 'Why "didn’t bring the textbook" is こなくて (NOT きなくて)',
        body: [
          '1. 〜ないで means doing B WITHOUT doing A (なにも買わないで帰りました = went home without buying anything), or asking someone NOT to do something (〜ないでください).',
          '2. 〜なくて shows a CAUSE or reason (食べなくて困っている = troubled because [they] won’t eat). And watch irregular 来る ("come"): its negative te-form is ALWAYS こなくて (テキストを持ってこなくてこまりました)—never きなくて!',
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'How do you ask "May I use this?"',
        audioText: 'これをつかってもいいですか',
        options: [
          { label: 'これをつかってもいいですか。', isCorrect: true },
          { label: 'これをつかってはいけません。', isCorrect: false },
        ],
        gentleTip: '〜てもいいですか = May I ~?',
      },
    ],
  },
  {
    id: 'v2_l34_te_iru_wearing',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 34,
    title: 'Ongoing States (〜ています), 知りません & Wearing Verbs',
    subtitle: 'Say "I live / I know / I am married"—and dress from head to toe in Japanese.',
    tag: 'Verbs',
    pages: [
      {
        kind: 'culture',
        heading: 'State Verbs & Four Different "Wear" Verbs',
        tipTitle: 'Why "I don’t know" is 知りません (never 知っていません)',
        body: [
          '1. Verbs like すんでいる ("lives"), けっこんしている ("is married"), and しっている ("knows") describe an ongoing result. Crucial trap: the negative of しっています is ALWAYS しりません ("I don’t know" a fact or person)—never しっていません! Also remember: しりません = don’t know a fact/person; わかりません = don’t understand.',
          '2. English uses "wear" for everything, but Japanese splits it by body zone: きる (upper body: shirt/coat), はく (lower body: pants/shoes/socks), かぶる (hats), かける (glasses), and ぬぐ (take off clothes/shoes).',
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'How do you say "I don’t know Tanaka-san"?',
        audioText: 'たなかさんをしりません',
        options: [
          { label: '田中さんを知りません。', isCorrect: true },
          { label: '田中さんを知っていません。', isCorrect: false },
        ],
        gentleTip: 'The negative of 知っています is always 知りません.',
      },
    ],
  },
  {
    id: 'v2_l35_desire_kara_politeness',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 35,
    title: 'Wants (〜たい), Reasons (から Politeness Rule) & Why',
    subtitle: 'Say what you want to do, give reasons politely, and choose なぜ vs. どうして.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: '〜たい + the "Never Step Down" Rule with から',
        body: [
          '• Attach たい to a verb’s ます-stem to say "I want to ~" (映画を見たいです). Once attached, 〜たい behaves just like an い-adjective (見たくない / 見なかった).',
          '• When connecting a reason with から ("because"): Informal → Polite (いい天気だから、行きましょう) and Polite → Polite both sound great. NEVER step DOWN from Polite → Informal!',
          '• Before から, drop です after い-adjectives (あついから), and swap です for だ after nouns and な-adjectives (ひまだから). Use どうして in daily conversation ("why?") and なぜ in formal writing.',
        ],
        comparison: {
          leftLabel: 'Natural (だ + から)',
          leftText: 'きょうは日曜日だから、休みます。',
          rightLabel: 'Avoid stepping down',
          rightText: '日曜日ですから、休む。(❌)',
        },
        takeaway: 'Keep the end of the sentence at least as polite as the から clause.',
      },
    ],
    quickCheck: [
      {
        prompt: 'How do you connect a な-adjective (ひま) to から?',
        audioText: 'ひまだから',
        options: [
          { label: 'ひまだから', isCorrect: true },
          { label: 'ひまいから', isCorrect: false },
        ],
        gentleTip: 'Nouns and な-adjectives take だ before から (ひまだから).',
      },
    ],
  },
  {
    id: 'v2_l36_kanji_pictographs',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 36,
    title: 'Visual Kanji 1: Pictures & Signs (日・月・木・山・川・上・下・中・本)',
    subtitle: 'See the original drawings hiding inside Japan’s oldest nature and space Kanji.',
    tag: 'Kanji',
    pages: [
      {
        kind: 'items',
        heading: 'Pictographs & Simple Signs',
        intro: 'Every kanji fits inside an imaginary square. Alone, they usually take their Japanese reading (Kun-yomi); teamed up with another kanji, they usually take their Chinese-style reading (On-yomi).',
        itemType: 'kanji',
        items: [
          { id: 'v2_bkb_nat', japanese: '日・月・木・山・川・田', romaji: 'hi/nichi · tsuki/getsu · ki · yama · kawa · ta', english: 'sun · moon · tree · mountain · river · rice field', whyAndHow: 'Direct drawings of nature! Watch how sounds soften in family names: 山田 (Yamada), 川田 (Kawada).' },
          { id: 'v2_bkb_elem', japanese: '火・水・金・土・人・口', romaji: 'hi/ka · mizu/sui · kane/kin · tsuchi/do · hito/jin · kuchi', english: 'fire · water · gold/money · earth · person · mouth', whyAndHow: 'Pair these with 曜 and you get every day of the week!' },
          { id: 'v2_bkb_ideo', japanese: '上・下・中・大・小・本', romaji: 'ue · shita · naka · oo · chii · hon/moto', english: 'up · down · middle · big · small · root/book', whyAndHow: 'Simple signs: dot above/below a line (上/下), line through the middle (中), mark at a tree’s root (本).' },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Why does 本 mean both "origin/root" and "book"?',
        audioText: 'ほん',
        options: [
          { label: 'It draws a tree (木) with a mark at its root', isCorrect: true },
          { label: 'It draws a stack of paper', isCorrect: false },
        ],
        gentleTip: '木 (tree) + root line = 本 (origin/book).',
      },
    ],
  },
  {
    id: 'v2_l37_kanji_compounds_kokuji',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 37,
    title: 'Visual Kanji 2: Kanji Math & Made-in-Japan Kanji (明・休・林・森・畑・働)',
    subtitle: 'Combine simple pictures to unlock new meanings automatically.',
    tag: 'Kanji',
    pages: [
      {
        kind: 'items',
        heading: 'Combining Pictures + Kokuji',
        intro: 'Some kanji (called kokuji) were invented right in Japan—so they usually only have a Japanese reading!',
        itemType: 'kanji',
        items: [
          { id: 'v2_bkb_mei', japanese: '明（日＋月）・休（イ＋木）・好（女＋子）', romaji: 'aka(rui) · yasu(mu) · su(ki)', english: 'bright · rest · like', whyAndHow: 'Sun + Moon = bright (明); Person leaning against a Tree = rest (休); Mother + Child = love/like (好).' },
          { id: 'v2_bkb_mori', japanese: '林（木×2）・森（木×3）・間（門＋日）', romaji: 'hayashi · mori · aida/ma', english: 'woods · forest · between/space', whyAndHow: 'Two trees = woods (林); three trees = deep forest (森); sun peeking through a gate = interval (間).' },
          { id: 'v2_bkb_kokuji', japanese: '畑（火＋田）・働（イ＋動）・峠（山＋上＋下）', romaji: 'hatake · hatara(ku) · touge', english: 'dry field · work · mountain pass', whyAndHow: 'Invented in Japan: person (イ) + move (動) = work (働).' },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'What is special about Japanese-made kanji like 畑 and 働?',
        audioText: 'はたらく',
        options: [
          { label: 'They were invented in Japan (often with no On-yomi)', isCorrect: true },
          { label: 'They are always written in Katakana', isCorrect: false },
        ],
        gentleTip: 'Kokuji = kanji created in Japan (畑, 働, 峠).',
      },
    ],
  },
  {
    id: 'v2_l38_kanji_numbers_time',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 38,
    title: 'Visual Kanji 3: Numbers, Yen, Days & Clock Time (一〜円・時・分)',
    subtitle: 'Read real price tags, calendars, and train timetables in Kanji.',
    tag: 'Kanji',
    pages: [
      {
        kind: 'items',
        heading: 'Numbers, Money & Calendar Kanji',
        intro: 'Pair number kanji with 円 for prices, and 日〜土 with 曜日 for days of the week.',
        itemType: 'kanji',
        items: [
          { id: 'v2_k_num', japanese: '一・二・三・四・五・六・七・八・九・十・百・千・万・円', romaji: '1–10, 100, 1000, 10000, yen', english: 'Numbers & Yen', whyAndHow: '三百円 (300 yen), 一万円 (10,000 yen).' },
          { id: 'v2_k_time', japanese: '年・月・日・時・分・半・毎・週・曜', romaji: 'nen · gatsu · nichi · ji · fun · han · mai · shuu · you', english: 'year · month · day · hour · min · half · every · week · weekday', whyAndHow: '毎日 (every day), 毎週 (every week), 三時半 (3:30).' },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'How do you read 五百円?',
        audioText: 'ごひゃくえん',
        options: [
          { label: 'ごひゃくえん (500 yen)', isCorrect: true },
          { label: 'ごせんえん (5,000 yen)', isCorrect: false },
        ],
        gentleTip: '五 = 5, 百 = 100, 円 = yen.',
      },
    ],
  },
  {
    id: 'v2_l39_kanji_actions_places',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 39,
    title: 'Visual Kanji 4: Station Signs & Everyday Verbs (見・食・飲・行・来・買)',
    subtitle: 'See how Kanji holds the unchanging root while Hiragana handles the endings.',
    tag: 'Kanji',
    pages: [
      {
        kind: 'items',
        heading: 'Action & Station Kanji',
        intro: 'The core meaning stays inside the Kanji while only the trailing Hiragana changes.',
        itemType: 'kanji',
        items: [
          { id: 'v2_k_act', japanese: '見（る）・聞（く）・食（べる）・飲（む）・行（く）・来（る）・買（う）', romaji: 'mi · ki · ta · no · i · ku · ka', english: 'see · listen · eat · drink · go · come · buy', whyAndHow: '食べる → 食べます → 食べた (the Kanji 食 never changes!).' },
          { id: 'v2_k_stn', japanese: '駅・店・北口・南口・東口・西口・入口・出口', romaji: 'eki · mise · exits', english: 'station · shop · N/S/E/W gates · entrance/exit', whyAndHow: 'Every train station in Japan marks its gates with North/South/East/West + 口 (gate/mouth).' },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'What does 出口 (でぐち) mean on a sign?',
        audioText: 'でぐち',
        options: [
          { label: 'Exit', isCorrect: true },
          { label: 'Entrance', isCorrect: false },
        ],
        gentleTip: '出 (exit) + 口 (opening) = Exit; 入 + 口 (入口) = Entrance.',
      },
    ],
  },
  {
    id: 'v2_l40_capstone',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 40,
    title: 'Volume 2 Capstone: Noodle Shop Menu & Real-Life Shopping',
    subtitle: 'Decode a real soba/udon menu (きつね・たぬき・月見) and order like a local.',
    tag: 'Reading',
    pages: [
      {
        kind: 'culture',
        heading: 'Ordering Food & Shopping Etiquette in Japan',
        tipTitle: 'What do "fox", "badger", and "moon-viewing" mean on a noodle menu?',
        body: [
          '• きつねうどん ("fox"): topped with sweet fried tofu (folklore says foxes love it!).',
          '• たぬきそば ("badger"): topped with crispy tempura bits.',
          '• 月見そば ("moon-viewing"): topped with a raw egg yolk floating like a full moon.',
          '• At checkout: say 袋はいりません ("No bag needed"). Never leave a tip in Japan—service is included! Splitting the bill evenly with friends is called 割り勘 (わりかん), and asking to leave out an ingredient is ～抜きで (e.g., ねぎ抜きで).',
        ],
      },
      {
        kind: 'reading',
        heading: 'Volume 2 Capstone Reading · 土曜日の昼ごはん',
        title: 'Saturday Lunch',
        paragraphs: [
          {
            japanese: '土曜日、友だちと駅の近くのそば屋に行きました。駅はとてもにぎやかでした。',
            romaji: 'Doyoubi, tomodachi to eki no chikaku no sobaya ni ikimashita. Eki wa totemo nigiyaka deshita.',
            english: 'On Saturday, I went with a friend to a soba shop near the station. The station was very lively.',
          },
          {
            japanese: 'わたしは月見そばをひとつ、友だちはきつねうどんをひとつ頼みました。ぜんぶで千二百円でした。とてもおいしかったです。',
            romaji: 'Watashi wa tsukimisoba o hitotsu, tomodachi wa kitsuneudon o hitotsu tanomimashita. Zenbu de sen-nihyaku-en deshita. Totemo oishikatta desu.',
            english: 'I ordered one moon-viewing soba, and my friend ordered one kitsune udon. In total it was 1,200 yen. It was very delicious.',
          },
        ],
        questions: [
          {
            question: 'How much was the total bill?',
            options: ['1,200 yen (千二百円)', '2,100 yen'],
            answer: '1,200 yen (千二百円)',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'What topping is on 月見うどん ("moon-viewing udon")?',
        audioText: 'つきみうどん',
        options: [
          { label: 'A raw egg yolk', isCorrect: true },
          { label: 'Sweet fried tofu', isCorrect: false },
        ],
        gentleTip: '月 (moon) + 見 (viewing) = egg yolk; きつね = fried tofu.',
      },
    ],
  },
];
