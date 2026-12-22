import type { BookChapter } from './types';

export const VOLUME_2_PART4: BookChapter[] = [
  // =========================================================================
  // CHAPTER 289
  // =========================================================================
  {
    id: 'vol2-ch289',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 289,
    title: 'Deep Dive: How English Words Transform into Katakana (Every Sound Rule Explained)',
    subtitle: 'Crack the secret code behind Japanese loanwords so you can read menus, signs, and pop culture effortlessly.',
    tag: 'Katakana',
    pages: [
      {
        kind: 'concept',
        heading: 'The Secret Rhythm Behind Every Katakana Word',
        body: [
          'Have you ever looked at a Japanese menu, sounded out a katakana word like コンピューター (konpyuutaa), and suddenly gasped, "Wait—that is just computer!"? It feels like a magic trick at first, but there is actually a very logical, predictable recipe behind how English words transform into Japanese. Once you learn the five core rules of that recipe, thousands of words you already know in English instantly become part of your Japanese vocabulary.',
          'Rule number one is the "vowel cushion" rule. In English, we love stacking consonants together without any vowels—think of the word "street" (s-t-r at the start, t at the end) or "milk" (l-k at the end). Japanese, however, is built on neat consonant-plus-vowel beats called morae. Except for the lone nasal ん/ン, a Japanese syllable almost never ends in a bare consonant. So whenever English leaves a consonant standing alone, Japanese gently tucks a vowel underneath it—almost always "u" (ウ). That is why "milk" becomes ミルク (mi-ru-ku) and "street" becomes ストリート (su-to-ri-i-to).',
          'Rule number two is the special cushion for "t" and "d". If Japanese put "u" after "t" or "d", it would turn into ツ (tsu) or ヅ (zu), which changes the sound completely! Instead, Japanese uses "o" (オ) after "t" and "d". That is why "cat" becomes キャット (kyatto), "bed" becomes ベッド (beddo), and "salad" becomes サラダ (sarada, borrowing the vowel feel). Knowing that T and D prefer O—while almost every other lone consonant prefers U—solves half of all katakana mysteries on the spot.',
          'Rule number three handles sounds that do not exist in traditional Japanese. Because Japanese has one liquid sound between L and R, both "L" and "R" map to the ラ・リ・ル・レ・ロ row (so "light" and "right" both sound like ライト!). The English "V" sound traditionally becomes "B" (so "violin" is バイオリン and "vitamin" is ビタミン), though modern writers sometimes use ヴ. Meanwhile, "TH" softens into the S row (サ・シ・ス・セ・ソ) for voiceless "th" like "thank you" (サンキュー), or the Z row (ザ・ジ・ズ・ゼ・ゾ) for voiced "th" like "mother" (マザー).',
          'Rule number four and five govern rhythm and length: the long dash ー and the tiny pause ッ. When an English word has a long vowel or ends in "-er" or "-or", Japanese stretches the vowel with ー, turning "coffee" into コーヒー and "super" into スーパー. When an English word has a short, punchy vowel followed by a crisp stop like P, T, K, or S, Japanese inserts a tiny silent pause ッ before that consonant—so "cup" becomes カップ (kappu) and "ticket" becomes チケット (chiketto). You are not memorizing random spellings; you are hearing English through Japanese ears!'
        ],
        comparison: {
          leftLabel: 'English Sound Pattern',
          leftText: 'Consonant clusters (milk, street)\nFinal -t / -d (bed, test)\nLong -er / -or (super, coffee)\nShort clipped vowel + stop (cup, bag)',
          rightLabel: 'Katakana Transformation',
          rightText: 'Add "u" cushion → ミルク / ストリート\nAdd "o" cushion → ベッド / テスト\nStretch with ー → スーパー / コーヒー\nAdd small ッ → カップ / バッグ'
        },
        takeaway: 'Every katakana loanword follows Japanese syllable rhythm: add "u" after most lone consonants, "o" after t/d, ー for long vowels, and ッ for short clipped stops.'
      },
      {
        kind: 'items',
        heading: 'Eight Classic Sound Transformations in Action',
        intro: 'Study how each English word reshapes itself into Japanese beats. Read the "whyAndHow" aloud as you go!',
        itemType: 'kana',
        items: [
          {
            id: 'kata-1',
            japanese: 'アイスクリーム',
            romaji: 'aisukuriimu',
            english: 'ice cream',
            whyAndHow: 'Notice the "u" cushion after "s" (ス) and "c" (ク), the R-row for "r" (リ), the long vowel ー for "ea", and the final "u" after "m" (ム).',
            audioText: 'アイスクリーム'
          },
          {
            id: 'kata-2',
            japanese: 'ハンバーガー',
            romaji: 'hanbaagaa',
            english: 'hamburger',
            whyAndHow: 'The "m" before "b" becomes ン (n/m nasal), and both "-ur-" and "-er" turn into long "aa" (バーガー).',
            audioText: 'ハンバーガー'
          },
          {
            id: 'kata-3',
            japanese: 'チョコレート',
            romaji: 'chokoreeto',
            english: 'chocolate',
            whyAndHow: 'Ch becomes チョ, L becomes レ, the long "a" vowel stretches with ー, and final T gets the "o" cushion (ト).',
            audioText: 'チョコレート'
          },
          {
            id: 'kata-4',
            japanese: 'ペットボトル',
            romaji: 'petto botoru',
            english: 'plastic bottle (PET bottle)',
            whyAndHow: 'Short "e" + T triggers the tiny pause ッ plus ト (ペット). "Bottle" drops its silent "e" and cushions L with "u" (ボトル).',
            audioText: 'ペットボトル'
          },
          {
            id: 'kata-5',
            japanese: 'スマートフォン',
            romaji: 'sumaatofon',
            english: 'smartphone',
            whyAndHow: 'S+M splits into ス+マ, the "ar" stretches to アー, T gets ト, and "ph" uses the modern combo フォ (fo) + ン.',
            audioText: 'スマートフォン'
          },
          {
            id: 'kata-6',
            japanese: 'テレビ',
            romaji: 'terebi',
            english: 'television / TV',
            whyAndHow: 'Japanese loves shortening long loanwords to 4 beats! "Tele-vi-sion" clips cleanly to テ・レ・ビ, with V becoming B.',
            audioText: 'テレビ'
          },
          {
            id: 'kata-7',
            japanese: 'エレベーター',
            romaji: 'erebeetaa',
            english: 'elevator',
            whyAndHow: 'Every L becomes R (エ・レ), V becomes B (ベ), long "a" gets ー, and final "-tor" stretches to ター.',
            audioText: 'エレベーター'
          },
          {
            id: 'kata-8',
            japanese: 'レストラン',
            romaji: 'resutoran',
            english: 'restaurant',
            whyAndHow: 'S+T splits with "u" (スト), R becomes ラ, and the final "-nt" simplifies to ン.',
            audioText: 'レストラン'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Build Katakana Words Step by Step',
        formula: 'English Sound → Split Clusters (u / o) + Stretch (ー) + Clip (ッ)',
        formulaMeaning: 'Turn any English word into natural Japanese pronunciation',
        whyItWorks: 'Instead of guessing letter by letter from English spelling, listen to how the word actually sounds. Break every consonant cluster with "u" (or "o" for t/d), stretch long vowels with ー, and mark short crisp stops with ッ.',
        examples: [
          {
            japanese: 'ネクタイ',
            romaji: 'nekutai',
            english: 'necktie',
            breakdown: 'neck (ネ・ク) + tie (タ・イ) — the "k" gets a "u" cushion before "t"'
          },
          {
            japanese: 'スーパーマーケット',
            romaji: 'suupaamaaketto',
            english: 'supermarket',
            breakdown: 'su-per (ス・ー・パ・ー) + mar-ket (マ・ー・ケ・ッ・ト) — short "e" before "t" adds ッ, final "t" gets オ'
          },
          {
            japanese: 'パソコン',
            romaji: 'pasokon',
            english: 'personal computer (PC)',
            breakdown: 'pa-so (personal) + kon (computer) — shortened into a breezy 4-beat Japanese nickname!'
          },
          {
            japanese: 'サンドイッチ',
            romaji: 'sandoitchi',
            english: 'sandwich',
            breakdown: 'sand (サ・ン・ド, d gets o) + witch (イ・ッ・チ, short i before ch adds ッ)'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Watch Out for "Made-in-Japan English" (Wasei-eigo)',
        tipTitle: 'Looks Like English, Means Something Uniquely Japanese!',
        body: [
          'As you get better at decoding katakana, you will run into a delightful surprise called 和製英語 (wasei-eigo)—words made from English pieces that were invented or remixed right inside Japan. If you ask an American for a "consent," they will think you mean permission, but in Japan コンセント (konsento) means an electrical wall outlet! (It comes from "concentric plug.")',
          'Similarly, マンション (manshon) does not mean a billionaire estate—it simply means a modern concrete apartment or condominium! アルバイト (arubaito, shortened to バイト) comes from the German word "Arbeit" and means a part-time job for students or workers. And サービス (saabisu) at a restaurant often means "on the house / free of charge" rather than just customer service. Learning these fun twists saves you from hilarious misunderstandings and makes you sound truly tuned in to daily life in Japan.'
        ],
        commonMistake: {
          wrong: 'Thinking マンション means a huge luxury mansion',
          right: 'マンション = modern apartment/condo building',
          why: 'Japanese borrowed the word to distinguish sturdy concrete apartments from wooden アパート (apaato).'
        }
      },
      {
        kind: 'dialogue',
        heading: 'Ordering at a Shibuya Cafe',
        setting: 'Maya and Kenji are taking a break at a cozy coffee shop in Tokyo.',
        lines: [
          {
            speaker: '店員 (Clerk)',
            japanese: 'いらっしゃいませ。ご注文はお決まりですか。',
            romaji: 'Irasshaimase. Go-chuumon wa okimari desu ka.',
            english: 'Welcome! Have you decided on your order?'
          },
          {
            speaker: 'マヤ (Maya)',
            japanese: 'ホットコーヒーとチーズケーキを一つください。',
            romaji: 'Hotto koohii to chiizukeeki o hitotsu kudasai.',
            english: 'One hot coffee and one cheesecake, please.'
          },
          {
            speaker: 'ケンジ (Kenji)',
            japanese: 'ぼくはアイスティーとサンドイッチにします。',
            romaji: 'Boku wa aisutii to sandoitchi ni shimasu.',
            english: 'I will have an iced tea and a sandwich.'
          },
          {
            speaker: '店員 (Clerk)',
            japanese: 'かしこまりました。店内でお召し上がりですか。',
            romaji: 'Kashikomarimashita. Tennai de omeshiagari desu ka.',
            english: 'Certainly. Will you be dining in?'
          },
          {
            speaker: 'マヤ (Maya)',
            japanese: 'はい、ここで食べます。あ、Wi-Fiのパスワードはありますか。',
            romaji: 'Hai, koko de tabemasu. A, Waifai no pasuwaado wa arimasu ka.',
            english: 'Yes, we will eat here. Oh, do you have a Wi-Fi password?'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Katakana Transformation Check',
        instructions: 'Choose the natural Japanese katakana spelling for each English word.',
        exercises: [
          {
            prompt: 'How do you write "ticket" in katakana?',
            sentenceWithBlank: '電車の＿＿＿を買いました。(I bought a train ticket.)',
            options: ['チケット', 'チケツ', 'ティケットウ', 'チケト'],
            answer: 'チケット',
            explanation: 'Short "e" before "t" takes the small ッ pause, and the final "t" takes the "o" cushion → チケット.'
          },
          {
            prompt: 'How do you write "salad" in katakana?',
            sentenceWithBlank: 'ランチに＿＿＿を食べました。(I ate a salad for lunch.)',
            options: ['サラド', 'サラダ', 'サラドゥ', 'サッラダ'],
            answer: 'サラダ',
            explanation: 'In Japanese, "salad" is traditionally borrowed as サラダ (sarada).'
          },
          {
            prompt: 'Which word means "electrical wall outlet" in Japan?',
            sentenceWithBlank: 'スマホの充電器を＿＿＿にさしました。(I plugged my phone charger into the outlet.)',
            options: ['マンション', 'コンセント', 'サービス', 'アルバイト'],
            answer: 'コンセント',
            explanation: 'コンセント (konsento) is wasei-eigo for a power outlet.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Cafe Order',
        instructions: 'Arrange the tiles to form a natural Japanese sentence.',
        exercises: [
          {
            englishPrompt: 'One hot coffee and a sandwich, please.',
            tiles: ['ホットコーヒー', 'と', 'サンドイッチ', 'を', 'ください'],
            correctSentence: 'ホットコーヒーとサンドイッチをください',
            romaji: 'Hotto koohii to sandoitchi o kudasai',
            explanation: 'Connect the two items with と ("and"), mark the whole pair as the object with を, and finish with ください.'
          },
          {
            englishPrompt: 'I bought a smartphone at the supermarket.',
            tiles: ['スーパーで', 'スマートフォン', 'を', '買いました'],
            correctSentence: 'スーパーでスマートフォンを買いました',
            romaji: 'Suupaa de sumaatofon o kaimashita',
            explanation: 'Place where the action happens (スーパーで) comes before the object (スマートフォンを) and verb (買いました).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Why does "bed" become ベッド (beddo) instead of ベドゥ (bedu)?',
        audioText: 'ベッド',
        options: [
          { label: 'Lone "t" and "d" take an "o" cushion in Japanese', isCorrect: true },
          { label: 'Japanese does not have the letter B', isCorrect: false },
          { label: 'Every English word must end in "o"', isCorrect: false }
        ],
        gentleTip: 'Most lone consonants take "u", but "t" and "d" take "o" so they stay crisp instead of turning into "tsu" or "zu".'
      },
      {
        prompt: 'What does the small ッ do in カップ (kappu, cup)?',
        audioText: 'カップ',
        options: [
          { label: 'It creates a brief silent pause before P for a short clipped vowel', isCorrect: true },
          { label: 'It makes the "a" sound twice as long', isCorrect: false },
          { label: 'It turns P into B', isCorrect: false }
        ],
        gentleTip: 'Small ッ is a tiny rhythmic beat of silence before the next consonant, matching short English vowels like "cup" or "ticket".'
      },
      {
        prompt: 'What does アルバイト (arubaito) mean in daily Japanese?',
        audioText: 'アルバイト',
        options: [
          { label: 'A part-time job', isCorrect: true },
          { label: 'A computer byte', isCorrect: false },
          { label: 'A bakery', isCorrect: false }
        ],
        gentleTip: 'Borrowed from German "Arbeit," アルバイト (often shortened to バイト) is the everyday word for a part-time job.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 290
  // =========================================================================
  {
    id: 'vol2-ch290',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 290,
    title: 'Deep Dive: The 3 Verb Groups & Why Exceptions Exist (かえる, しる, きる, はいる, いる)',
    subtitle: 'Understand the inner engine of Japanese verbs—and conquer the famous Group 1 lookalikes once and for all.',
    tag: 'Verbs',
    pages: [
      {
        kind: 'concept',
        heading: 'Why Japanese Verbs Split Into Three Friendly Teams',
        body: [
          'Every Japanese verb in its dictionary form ends with a syllable from the "u" column—things like う, く, す, つ, ぬ, む, る, ぐ, or ぶ. To conjugate any verb into polite ます-form, past tense, negative, or て-form, you only need to know which of the three verb teams it belongs to. Think of these three groups like three different gearboxes: once you know which gearbox a verb uses, every single form snaps into place with zero guesswork.',
          'Group 2 (called ichidan or "ru-verbs") is the easiest gearbox of all. These verbs ALWAYS end in either "-iru" or "-eru" (like たべる "to eat" or みる "to see"). To conjugate them, you simply snip off the final る and glue on whatever ending you need: たべる → たべます, みる → みます. Imagine る as a removable cap that pops right off.',
          'Group 1 (called godan or "u-verbs") is the largest team. It includes every verb that does NOT end in -iru or -eru (like のむ, かく, はなす, かう), PLUS a handful of sneaky verbs that happen to end in -iru or -eru! Instead of snipping off the ending, Group 1 verbs shift their final vowel up and down the five Japanese vowel steps (a-i-u-e-o). For ます-form, the final "u" shifts to "i": のむ (nomu) → のみます (nomimasu), かく (kaku) → かきます (kakimasu).',
          'Group 3 has just two irregular superstars: する (to do) and くる (to come). Because people use them thousands of times a day, they wore down into unique shapes over centuries: する → します, and くる → きます. That is it—only two truly irregular verbs in the entire language! Compared to English ("go/went/gone," "eat/ate/eaten"), Japanese is amazingly consistent.',
          'Now for the famous mystery: why do verbs like かえる (to return home), しる (to know), きる (to cut), はいる (to enter), and いる (to need) end in -iru or -eru yet stubbornly act like Group 1 verbs (かえります, しります, きります, はいります, いります)? Because centuries ago, their "-r-" sound was part of the verb root itself, not a removable cap! Notice how kanji often reveals the secret: 帰る (kae-ru) has two syllables before る, and 切る (ki-ru, to cut, Group 1) has a completely different kanji and root from 着る (ki-ru, to wear, Group 2). Treat these five as a VIP squad, and you will never be fooled by a lookalike again!'
        ],
        comparison: {
          leftLabel: 'Group 2 (Snip off る)',
          leftText: '食べる (taberu) → 食べます\n見る (miru) → 見ます\n着る (kiru, wear) → 着ます\n居る (iru, exist/be) → います',
          rightLabel: 'Group 1 Lookalikes (Shift u → i + ます)',
          rightText: '帰る (kaeru, return) → 帰ります\n知る (shiru, know) → 知ります\n切る (kiru, cut) → 切ります\n入る (hairu, enter) → 入ります\n要る (iru, need) → 要ります'
        },
        takeaway: 'Only Group 2 drops る cleanly. A small VIP squad of -iru/-eru verbs (帰る, 知る, 切る, 入る, 要る) belong to Group 1, so their る shifts to り before ます.'
      },
      {
        kind: 'items',
        heading: 'Meet the Famous Lookalike Pairs',
        intro: 'Compare these tricky verbs side by side. Notice how kanji and meaning separate the twins!',
        itemType: 'vocab',
        items: [
          {
            id: 'v290-1',
            japanese: '帰る（かえる）',
            romaji: 'kaeru → kaerimasu',
            english: 'to return home (Group 1)',
            whyAndHow: 'Looks like an -eru verb, but it is Group 1! Always say 帰ります (kaerimasu), never 帰ます.',
            audioText: 'かえる、かえります'
          },
          {
            id: 'v290-2',
            japanese: '変える（かえる）',
            romaji: 'kaeru → kaemasu',
            english: 'to change something (Group 2)',
            whyAndHow: 'Same sound as 帰る, different kanji! 変える is Group 2, so it drops る cleanly: 変えます (kaemasu).',
            audioText: 'かえる、かえます'
          },
          {
            id: 'v290-3',
            japanese: '切る（きる）',
            romaji: 'kiru → kirimasu',
            english: 'to cut (Group 1)',
            whyAndHow: 'Only one kanji character with る sticking out, and it is Group 1: 切ります (kirimasu), 切って (kitte).',
            audioText: 'きる、きります'
          },
          {
            id: 'v290-4',
            japanese: '着る（きる）',
            romaji: 'kiru → kimasu',
            english: 'to wear on upper body (Group 2)',
            whyAndHow: 'Twin sound to 切る, but 着る (to put on a shirt/coat) is Group 2: 着ます (kimasu), 着て (kite).',
            audioText: 'きる、きます'
          },
          {
            id: 'v290-5',
            japanese: '知る（しる）',
            romaji: 'shiru → shirimasu',
            english: 'to know / find out (Group 1)',
            whyAndHow: 'One of the most common N5 verbs—and it is Group 1! 知ります / 知っています (I know).',
            audioText: 'しる、しります'
          },
          {
            id: 'v290-6',
            japanese: '入る（はいる）',
            romaji: 'hairu → hairimasu',
            english: 'to enter (Group 1)',
            whyAndHow: 'Ends in -iru, yet belongs to Group 1: 入ります (hairimasu), 入って (haitte).',
            audioText: 'はいる、はいります'
          },
          {
            id: 'v290-7',
            japanese: '要る（いる）',
            romaji: 'iru → irimasu',
            english: 'to need (Group 1)',
            whyAndHow: '要る ("to need") is Group 1: 要ります (irimasu). Do not confuse it with 居る (います, "to exist")!',
            audioText: 'いる、いります'
          },
          {
            id: 'v290-8',
            japanese: '走る（はしる）',
            romaji: 'hashiru → hashirimasu',
            english: 'to run (Group 1)',
            whyAndHow: 'Another classic -iru Group 1 verb: 走ります (hashirimasu), 走って (hashitte).',
            audioText: 'はしる、はしります'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'How Each Group Builds Its ます-Form',
        formula: 'G1: u → i + ます | G2: drop る + ます | G3: する→します / くる→きます',
        formulaMeaning: 'Turn any dictionary verb into polite present speech',
        whyItWorks: 'Once you spot the group, the transformation takes half a second. Watch how Group 1 keeps the "r" sound (changing る to り), while Group 2 throws る away completely.',
        examples: [
          {
            japanese: '家に帰ります。',
            romaji: 'Ie ni kaerimasu.',
            english: 'I am going home.',
            breakdown: '帰る (G1 lookalike) → 帰 + り + ます'
          },
          {
            japanese: '部屋に入ります。',
            romaji: 'Heya ni hairimasu.',
            english: 'I enter the room.',
            breakdown: '入る (G1 lookalike) → 入 + り + ます'
          },
          {
            japanese: 'シャツを着ます。',
            romaji: 'Shatsu o kimasu.',
            english: 'I put on a shirt.',
            breakdown: '着る (G2) → drop る → 着 + ます'
          },
          {
            japanese: '明日、友達が来ます。',
            romaji: 'Ashita, tomodachi ga kimasu.',
            english: 'My friend is coming tomorrow.',
            breakdown: '来る (G3 irregular) → 来ます (kimasu)'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Why Does Kana Pitch & Kanji Matter for Twins?',
        tipTitle: 'How Native Speakers Tell かえる and きる Apart',
        body: [
          'You might wonder: if 帰る (to go home) and 変える (to change) are both pronounced kaeru, or if 切る (to cut) and 着る (to wear) are both pronounced kiru, how do Japanese people avoid getting confused when speaking? Two ways! First, context does 90% of the heavy lifting—nobody puts on a piece of paper (紙を切る) or cuts a T-shirt onto their shoulders (シャツを着る).',
          'Second, Japanese uses subtle pitch accent—a gentle high-low melody—to separate twins. In Tokyo speech, 切る (to cut) starts high and drops (KI-ru), whereas 着る (to wear) starts low and rises (ki-RU). Even before you master pitch accent, learning the conjugated forms (きります vs きます) instantly makes your meaning 100% crystal clear!'
        ],
        commonMistake: {
          wrong: '× うちにかえます (trying to say "I go home")',
          right: '○ うちにかえります (uchi ni kaerimasu)',
          why: '帰る is Group 1, so it must shift る → り before ます. Saying かえます actually sounds like "I change home" or "I can buy"!'
        }
      },
      {
        kind: 'dialogue',
        heading: 'Getting Ready for a Rainy Morning',
        setting: 'Yuki and Leo are getting ready to leave their apartment.',
        lines: [
          {
            speaker: 'ユキ (Yuki)',
            japanese: 'あ、外は雨だよ。コートを着ますか。',
            romaji: 'A, soto wa ame da yo. Kooto o kimasu ka.',
            english: 'Oh, it is raining outside. Are you going to wear a coat?'
          },
          {
            speaker: 'レオ (Leo)',
            japanese: 'うん、着ます。あ、かさはいりますか。',
            romaji: 'Un, kimasu. A, kasa wa irimasu ka.',
            english: 'Yeah, I will wear one. Oh, do we need an umbrella?'
          },
          {
            speaker: 'ユキ (Yuki)',
            japanese: 'はい、要りますよ！駅まで走りますか。',
            romaji: 'Hai, irimasu yo! Eki made hashirimasu ka.',
            english: 'Yes, we definitely need one! Should we run to the station?'
          },
          {
            speaker: 'レオ (Leo)',
            japanese: '大丈夫、まだ時間があります。今日は六時に帰りますね。',
            romaji: 'Daijoubu, mada jikan ga arimasu. Kyou wa roku-ji ni kaerimasu ne.',
            english: 'It is okay, we still have time. I will come home at six today, alright?'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Spot the Right Verb Group',
        instructions: 'Pick the correct polite ます-form for each sentence.',
        exercises: [
          {
            prompt: 'Use 知る (to know, Group 1) in polite negative form:',
            sentenceWithBlank: 'すみません、その人の名前を＿＿＿。',
            options: ['知りません', '知ません', '知るません', '知いません'],
            answer: '知りません',
            explanation: '知る is a Group 1 lookalike, so る shifts to り before ません → 知りません.'
          },
          {
            prompt: 'Use 切る (to cut, Group 1) in polite form:',
            sentenceWithBlank: 'はさみで紙を＿＿＿。',
            options: ['切ます', '切ります', '切って', '切るます'],
            answer: '切ります',
            explanation: '切る (to cut) is Group 1, so it becomes 切ります. (着ます means "to wear"!).'
          },
          {
            prompt: 'Use 要る (to need, Group 1) in polite form:',
            sentenceWithBlank: 'あしたのテストにペンが＿＿＿。',
            options: ['います', 'いります', 'いるます', 'いえます'],
            answer: 'いります',
            explanation: '要る ("to need") is Group 1 → いります. (います means "to be/exist" for people and animals).'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Assemble the Verb Sentences',
        instructions: 'Put the tiles in order to make a natural Japanese sentence.',
        exercises: [
          {
            englishPrompt: 'I enter the cafe and drink coffee.',
            tiles: ['カフェに', '入って、', 'コーヒーを', '飲みます'],
            correctSentence: 'カフェに入って、コーヒーを飲みます',
            romaji: 'Kafe ni haitte, koohii o nomimasu',
            explanation: '入る (Group 1) takes に for entering a space and forms its て-form as 入って.'
          },
          {
            englishPrompt: 'I am going to wear a warm sweater today.',
            tiles: ['今日は', 'あたたかい', 'セーターを', '着ます'],
            correctSentence: '今日はあたたかいセーターを着ます',
            romaji: 'Kyou wa atatakai seetaa o kimasu',
            explanation: '着る (to wear, Group 2) drops る cleanly to become 着ます.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which of these -iru/-eru verbs is actually Group 2 (drops る cleanly)?',
        audioText: '着る',
        options: [
          { label: '着る (kiru, to wear) → 着ます', isCorrect: true },
          { label: '帰る (kaeru, to return) → 帰ります', isCorrect: false },
          { label: '入る (hairu, to enter) → 入ります', isCorrect: false }
        ],
        gentleTip: '着る (to wear) is Group 2 (着ます), while 帰る, 入る, 知る, 切る, and 要る are Group 1 lookalikes!'
      },
      {
        prompt: 'What is the polite form of 要る (iru, to need)?',
        audioText: '要ります',
        options: [
          { label: '要ります (irimasu)', isCorrect: true },
          { label: 'います (imasu)', isCorrect: false },
          { label: 'いるます (irumasu)', isCorrect: false }
        ],
        gentleTip: '要る ("to need") is Group 1, so it becomes 要ります (irimasu). います comes from 居る ("to exist").'
      },
      {
        prompt: 'How many truly irregular verbs exist in Japanese Group 3?',
        audioText: 'する、くる',
        options: [
          { label: 'Just two: する (to do) and くる (to come)', isCorrect: true },
          { label: 'About fifty common verbs', isCorrect: false },
          { label: 'Twelve, one for each month', isCorrect: false }
        ],
        gentleTip: 'Only する and くる are irregular in Group 3—every other verb follows Group 1 or Group 2!'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 291
  // =========================================================================
  {
    id: 'vol2-ch291',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 291,
    title: 'Deep Dive: Every Particle You Need at N5 (を・に・で・へ・と・から・まで・より・しか)',
    subtitle: 'Think of particles as tiny GPS tags that tell you exactly what role each noun plays in a sentence.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Particles Are Little Labels—Not Prepositions!',
        body: [
          'In English, we put little helper words BEFORE nouns: "IN Tokyo," "TO the station," "WITH a friend," "FROM nine." Japanese flips this around completely: it puts tiny one- or two-syllable tags AFTER the noun. Because those tags—called particles—stay glued to the back of their nouns, Japanese speakers can rearrange words for emphasis without losing the meaning! Once you picture each particle as a colorful sticky-note label slapped onto the end of a noun, Japanese sentence structure becomes wonderfully clear.',
          'The two particles that trip up beginners most often are に (ni) and で (de), because both can translate to "in" or "at" in English. Here is the golden mental picture: に is a quiet pin on a map. It marks where something EXISTS (駅にいます = is at the station), a specific TIME point (七時に = at 7:00), or a DESTINATION point you land on (日本に行く = go to Japan). By contrast, で is an action stage! It marks the place where an ACTION happens (カフェで勉強する = study at a cafe) AND the TOOL or vehicle you use to do an action (バスで行く = go by bus, はしで食べる = eat with chopsticks).',
          'Next, compare に and へ (pronounced "e" as a particle!) when talking about movement. Both work with verbs like 行く (go), 来る (come), and 帰る (return). The difference is subtle and poetic: に points like a laser dot at your arrival point ("to Tokyo"), while へ points like a compass arrow toward a general direction ("toward Tokyo"). That is why へ is the classic choice on welcome signs and postcards (日本へようこそ = Welcome to Japan).',
          'For grouping and ranges, Japanese gives you と, から, and まで. Use と between nouns to mean "and" as a complete list (パンと卵 = bread and eggs), or after a person to mean "together with" (友達と話す = talk with a friend). Use から for "from / starting point" (九時から = from 9:00) and まで for "until / up to" (五時まで = until 5:00). Together, から〜まで works for both time and distance!',
          'Finally, two powerhouse N5 particles for comparing and limiting: より and しか. より means "more than..." and marks the baseline you are comparing against (電車はバスより速いです = The train is faster than the bus). Meanwhile, しか means "only / nothing but"—and here is the fun catch: しか ALWAYS teams up with a NEGATIVE verb! Saying 千円しかありません literally means "Other than 1,000 yen, there is nothing," which translates smoothly to "I only have 1,000 yen."'
        ],
        comparison: {
          leftLabel: 'に (Pin / Target / Time)',
          leftText: '公園に犬がいます。(Exists AT park)\n七時に起きます。(AT 7:00)\n東京に行きます。(TO Tokyo)',
          rightLabel: 'で (Action Stage / Tool)',
          rightText: '公園で遊びます。(Play AT the park)\n電車で行きます。(Go BY train)\n日本語で話します。(Speak IN Japanese)'
        },
        takeaway: 'に pins existence, time, and destination; で marks the action stage and tool; へ points in a direction; and しか always pairs with a negative verb.'
      },
      {
        kind: 'items',
        heading: 'Your Complete N5 Particle Toolkit',
        intro: 'Nine essential particles—each with one crystal-clear job.',
        itemType: 'vocab',
        items: [
          {
            id: 'p291-1',
            japanese: 'を (o)',
            romaji: 'o',
            english: 'direct object marker',
            whyAndHow: 'Marks the noun that receives an action: コーヒーを飲む (drink coffee), 本を読む (read a book).',
            audioText: 'コーヒーを飲む'
          },
          {
            id: 'p291-2',
            japanese: 'に (ni)',
            romaji: 'ni',
            english: 'time / existence / destination',
            whyAndHow: 'Static location (部屋にある), exact time (八時に), or arrival target (学校に行く).',
            audioText: '八時に学校に行く'
          },
          {
            id: 'p291-3',
            japanese: 'で (de)',
            romaji: 'de',
            english: 'action location / means / tool',
            whyAndHow: 'Where you do something (図書館で読む) or what you use (ペンで書く, バスで行く).',
            audioText: '図書館で読む'
          },
          {
            id: 'p291-4',
            japanese: 'へ (e)',
            romaji: 'e',
            english: 'direction ("toward")',
            whyAndHow: 'Written with kana へ, pronounced "e"! Pairs with 行く, 来る, 帰る: 京都へ行く.',
            audioText: '京都へ行く'
          },
          {
            id: 'p291-5',
            japanese: 'と (to)',
            romaji: 'to',
            english: 'and (exhaustive) / with (someone)',
            whyAndHow: 'Joins nouns completely (犬と猫) or marks a partner (兄と遊ぶ).',
            audioText: '兄と遊ぶ'
          },
          {
            id: 'p291-6',
            japanese: 'から (kara)',
            romaji: 'kara',
            english: 'from (time / place / giver)',
            whyAndHow: 'Starting point: 九時から (from 9:00), 日本から (from Japan).',
            audioText: '九時から'
          },
          {
            id: 'p291-7',
            japanese: 'まで (made)',
            romaji: 'made',
            english: 'until / up to',
            whyAndHow: 'Ending point: 五時まで (until 5:00), 駅まで歩く (walk as far as the station).',
            audioText: '五時まで'
          },
          {
            id: 'p291-8',
            japanese: 'より (yori)',
            romaji: 'yori',
            english: 'than (comparison)',
            whyAndHow: 'Follows the item being compared against: 夏は冬より暑いです.',
            audioText: '夏は冬より暑い'
          },
          {
            id: 'p291-9',
            japanese: 'しか (shika)',
            romaji: 'shika (+ negative)',
            english: 'only / nothing but',
            whyAndHow: 'Always needs a negative verb! 水しか飲みません (I only drink water).',
            audioText: '水しか飲みません'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Stacking Multiple Particles in One Natural Sentence',
        formula: '[Time に] [Partner と] [Place で] [Tool で] [Object を] [Verb]',
        formulaMeaning: 'Every noun carries its own clear sticky-note tag',
        whyItWorks: 'Because every noun wears its particle on its back, you can stack time, partner, place, and object smoothly in one sentence without any confusion.',
        examples: [
          {
            japanese: '日曜日に友達と映画館で映画を見ました。',
            romaji: 'Nichiyoubi ni tomodachi to eigakan de eiga o mimashita.',
            english: 'On Sunday, I watched a movie with a friend at the movie theater.',
            breakdown: '日曜日に (time) + 友達と (partner) + 映画館で (action place) + 映画を (object)'
          },
          {
            japanese: '家から駅まで自転車で行きます。',
            romaji: 'Ie kara eki made jitensha de ikimasu.',
            english: 'I go from home to the station by bicycle.',
            breakdown: '家から (start) + 駅まで (end) + 自転車で (means)'
          },
          {
            japanese: '飛行機は新幹線より速いです。',
            romaji: 'Hikouki wa shinkansen yori hayai desu.',
            english: 'Airplanes are faster than the bullet train.',
            breakdown: '飛行機は (topic) + 新幹線より (compared against) + 速いです'
          },
          {
            japanese: '冷蔵庫に卵が二つしかありません。',
            romaji: 'Reizouko ni tamago ga futatsu shika arimasen.',
            english: 'There are only two eggs in the fridge.',
            breakdown: '冷蔵庫に (existence place) + 二つしか (only two) + ありません (negative)'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'The Freedom of Word Order—and the One Unbreakable Rule',
        tipTitle: 'Why Particles Let You Shuffle Nouns',
        body: [
          'In English, "The dog bit the man" and "The man bit the dog" mean totally opposite things because English relies on word order to show who did what. In Japanese, because が (subject) and を (object) are glued onto the nouns, you can actually move phrases around to emphasize whatever is on your mind first! Both 私は今日カフェで本を読みます and カフェで今日私は本を読みます are completely grammatical.',
          'There is only one unbreakable rule: the VERB always stays at the very end of the sentence! Everything else—time, place, partner, object—dances around in front of the verb, wearing its particle tag proudly.'
        ],
        commonMistake: {
          wrong: '× カフェにコーヒーを飲みます。',
          right: '○ カフェでコーヒーを飲みます。',
          why: 'Drinking coffee is an action! Actions happen at a place marked with で, while に is for static existence (カフェにいます).'
        }
      },
      {
        kind: 'dialogue',
        heading: 'Planning a Weekend Trip to Kyoto',
        setting: 'Sora and Hanna are chatting over lunch about Saturday.',
        lines: [
          {
            speaker: 'ハンナ (Hanna)',
            japanese: '土曜日、だれと京都へ行きますか。',
            romaji: 'Doyoubi, dare to Kyouto e ikimasu ka.',
            english: 'Who are you going to Kyoto with on Saturday?'
          },
          {
            speaker: 'ソラ (Sora)',
            japanese: '姉と行きます。東京から新幹線で行きます。',
            romaji: 'Ane to ikimasu. Toukyou kara shinkansen de ikimasu.',
            english: 'I am going with my older sister. We are going from Tokyo by bullet train.'
          },
          {
            speaker: 'ハンナ (Hanna)',
            japanese: 'いいですね！新幹線はバスよりずっと速いですね。',
            romaji: 'Ii desu ne! Shinkansen wa basu yori zutto hayai desu ne.',
            english: 'That sounds great! The bullet train is much faster than the bus, isn’t it?'
          },
          {
            speaker: 'ソラ (Sora)',
            japanese: 'ええ。でも、一日しか時間がありませんから、お寺を二つ見ます。',
            romaji: 'Ee. Demo, ichinichi shika jikan ga arimasen kara, otera o futatsu mimasu.',
            english: 'Yes. But since we only have one day, we will visit two temples.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Choose the Right Particle Tag',
        instructions: 'Select the particle that fits each sentence naturally.',
        exercises: [
          {
            prompt: 'Mark the place where you eat lunch:',
            sentenceWithBlank: '毎日、学校の食堂＿＿＿昼ご飯を食べます。',
            options: ['に', 'で', 'へ', 'を'],
            answer: 'で',
            explanation: 'Eating is an action, so the location takes で.'
          },
          {
            prompt: 'Say "I only have 500 yen":',
            sentenceWithBlank: '五百円＿＿＿ありません。',
            options: ['より', 'しか', 'まで', 'と'],
            answer: 'しか',
            explanation: 'しか pairs with a negative verb (ありません) to mean "only."'
          },
          {
            prompt: 'Compare Japanese and English:',
            sentenceWithBlank: '漢字はひらがな＿＿＿難しいです。',
            options: ['しか', 'から', 'より', 'へ'],
            answer: 'より',
            explanation: 'より means "more than" and marks the baseline (hiragana).'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Arrange the Particle Phrases',
        instructions: 'Put the tiles in order to form a natural sentence.',
        exercises: [
          {
            englishPrompt: 'I study Japanese at the library from 2:00 until 4:00.',
            tiles: ['二時から', '四時まで', '図書館で', '日本語を', '勉強します'],
            correctSentence: '二時から四時まで図書館で日本語を勉強します',
            romaji: 'Niji kara yoji made toshokan de nihongo o benkyou shimasu',
            explanation: 'Time range (二時から四時まで), action place (図書館で), object (日本語を), verb (勉強します).'
          },
          {
            englishPrompt: 'I only drink tea in the morning.',
            tiles: ['朝は', 'お茶', 'しか', '飲みません'],
            correctSentence: '朝はお茶しか飲みません',
            romaji: 'Asa wa ocha shika nomimasen',
            explanation: 'しか replaces を and teams up with the negative verb 飲みません.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which particle marks the place where an action happens?',
        audioText: '図書館で勉強します',
        options: [
          { label: 'で (de)', isCorrect: true },
          { label: 'に (ni)', isCorrect: false },
          { label: 'へ (e)', isCorrect: false }
        ],
        gentleTip: 'Think of で as the stage where an action unfolds (図書館で勉強します = study at the library).'
      },
      {
        prompt: 'What kind of verb MUST follow しか ("only")?',
        audioText: '千円しかありません',
        options: [
          { label: 'A negative verb (〜ません / 〜ない)', isCorrect: true },
          { label: 'A past affirmative verb (〜ました)', isCorrect: false },
          { label: 'A question word', isCorrect: false }
        ],
        gentleTip: 'しか literally means "other than X, not..." so it always requires a negative ending like ありません or 食べません.'
      },
      {
        prompt: 'In 東京は大阪より大きいです, which city is bigger?',
        audioText: '東京は大阪より大きいです',
        options: [
          { label: 'Tokyo (東京)', isCorrect: true },
          { label: 'Osaka (大阪)', isCorrect: false },
          { label: 'They are the same size', isCorrect: false }
        ],
        gentleTip: 'より means "than", so "Tokyo is bigger THAN Osaka."'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 292
  // =========================================================================
  {
    id: 'vol2-ch292',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 292,
    title: 'Deep Dive: い-Adjectives vs. な-Adjectives vs. の-Adjectives (Full Inflection Guide)',
    subtitle: 'Master every tense of Japanese describing words—including the sneaky lookalikes like きれい and いい.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Why Japanese Adjectives Come in Three Flavors',
        body: [
          'In English, adjectives never change shape—"a new book," "the book is new," "the book was not new" all use the exact same word "new." Japanese adjectives are much more expressive! They come in three distinct families—い-adjectives, な-adjectives, and の-adjectives—and knowing which family a word belongs to tells you both how to connect it to a noun and how to put it into past or negative tense.',
          'First are true い-adjectives (like おいしい, たかい, あたらしい). Think of い-adjectives as mini-verbs: they carry their own tense inside their final い! When you put an い-adjective before a noun, it connects directly (あたらしい本 = a new book). When you want to change its tense, you snip off that final い and attach 〜くない (not), 〜かった (was), or 〜くなかった (was not). Notice that です at the end is just a polite hat—all the tense work happens inside the adjective itself (高かったです = was expensive)!',
          'One famous い-adjective has a tiny quirk: いい ("good"). Centuries ago, いい was pronounced よい (yoi). Even today, whenever いい conjugates—negative, past, or past-negative—it snaps back to its old root よ-: よくない (not good), よかった (was good), よくなかった (was not good). Never say いくない! Always remember: "いい goes back to よ!"',
          'Second are な-adjectives (like しずか, げんき, すき, べんり). Grammatically, な-adjectives act just like nouns! When they sit at the end of a sentence, they use です / じゃありません / でした / じゃありませんでした—exactly like a noun. When they sit in front of a noun to describe it, they need the glue word な: しずかな町 (a quiet town), げんきな人 (an energetic person). Watch out for two famous traps: きれい (pretty/clean) and ゆうめい (famous) end in the sound "ei," so they LOOK like い-adjectives, yet they are 100% な-adjectives! Always say きれいな花 and きれいじゃありません.',
          'Third are の-adjectives—nouns that describe another noun using the connector の (like みどりの = green, ほんとうの = true, 日本語の = Japanese-language, びょうきの = sick). You cannot say みどりなシャツ; because みどり is a pure noun ("the color green"), you link it with の: みどりのシャツ (a green shirt). Together, these three patterns—direct い, glue な, and noun-linker の—cover every describing word in Japanese!'
        ],
        comparison: {
          leftLabel: 'い-Adjectives (Conjugate the い)',
          leftText: 'Present: 高いです (is expensive)\nNegative: 高くないです (not expensive)\nPast: 高かったです (was expensive)\nPast Neg: 高くなかったです (was not)',
          rightLabel: 'な-Adjectives (Conjugate like Nouns)',
          rightText: 'Present: 静かです (is quiet)\nNegative: 静かじゃありません\nPast: 静かでした\nPast Neg: 静かじゃありませんでした'
        },
        takeaway: 'い-adjectives change their final い (with いい → よ-); な-adjectives use な before nouns and conjugate です; の-adjectives are nouns linked with の.'
      },
      {
        kind: 'items',
        heading: 'Eight Essential Adjectives Across All Three Types',
        intro: 'Pay special attention to いい and the two "trap" な-adjectives (きれい and ゆうめい).',
        itemType: 'vocab',
        items: [
          {
            id: 'adj-1',
            japanese: 'いい（よい）',
            romaji: 'ii (yoi)',
            english: 'good (い-adjective, special root)',
            whyAndHow: 'Use いい in plain/polite present (いいです), but switch to よ- for every other form: よくない, よかった, よくなかった.',
            audioText: 'いい、よかった、よくない'
          },
          {
            id: 'adj-2',
            japanese: 'おいしい',
            romaji: 'oishii',
            english: 'delicious (い-adjective)',
            whyAndHow: 'Regular い-adjective: おいしいです / おいしくないです / おいしかったです / おいしくなかったです.',
            audioText: 'おいしい、おいしかった'
          },
          {
            id: 'adj-3',
            japanese: 'きれい（な）',
            romaji: 'kirei (na)',
            english: 'pretty / clean (な-adjective trap!)',
            whyAndHow: 'Ends in い in hiragana, yet it is a な-adjective! Say きれいな部屋, きれいじゃありません.',
            audioText: 'きれいな部屋'
          },
          {
            id: 'adj-4',
            japanese: 'ゆうめい（な）',
            romaji: 'yuumei (na)',
            english: 'famous (な-adjective trap!)',
            whyAndHow: 'Another "ei" ending な-adjective: ゆうめいな店 (a famous shop), ゆうめいでした.',
            audioText: 'ゆうめいな店'
          },
          {
            id: 'adj-5',
            japanese: 'しずか（な）',
            romaji: 'shizuka (na)',
            english: 'quiet (な-adjective)',
            whyAndHow: 'Needs な before nouns: しずかな公園 (a quiet park).',
            audioText: 'しずかな公園'
          },
          {
            id: 'adj-6',
            japanese: 'すき（な）',
            romaji: 'suki (na)',
            english: 'liked / favorite (な-adjective)',
            whyAndHow: 'Marks the liked thing with が: 猫が好きです. Before a noun: 好きな音楽 (favorite music).',
            audioText: '好きな音楽'
          },
          {
            id: 'adj-7',
            japanese: 'みどり（の）',
            romaji: 'midori (no)',
            english: 'green (の-adjective)',
            whyAndHow: 'A color noun! Always connect to another noun with の: みどりのカバン (a green bag).',
            audioText: 'みどりのカバン'
          },
          {
            id: 'adj-8',
            japanese: 'ほんとう（の）',
            romaji: 'hontou (no)',
            english: 'real / true (の-adjective)',
            whyAndHow: 'Connects with の: ほんとうの話 (a true story).',
            audioText: 'ほんとうの話'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Adjective Inflection Builder',
        formula: 'い-adj: drop い + 〜くない / 〜かった / 〜くなかった | な-adj: + です / じゃありません / でした',
        formulaMeaning: 'Put any adjective into all four polite tenses',
        whyItWorks: 'Notice that negative forms for い-adjectives (〜くない) behave like a brand-new い-adjective! Snip off the final い of ない and add かった to get past negative: 〜くなかった.',
        examples: [
          {
            japanese: '昨日の映画はおもしろくなかったです。',
            romaji: 'Kinou no eiga wa omoshirokunakatta desu.',
            english: 'Yesterday’s movie was not interesting.',
            breakdown: 'おもしろい → おもしろくなかった + です'
          },
          {
            japanese: '先週の天気はよかったです。',
            romaji: 'Senshuu no tenki wa yokatta desu.',
            english: 'Last week’s weather was good.',
            breakdown: 'いい → よ + かった + です'
          },
          {
            japanese: 'この町は昔、静かじゃありませんでした。',
            romaji: 'Kono machi wa mukashi, shizuka ja arimasen deshita.',
            english: 'This town was not quiet in the past.',
            breakdown: '静か (な-adj) + じゃありませんでした'
          },
          {
            japanese: 'それは有名なレストランです。',
            romaji: 'Sore wa yuumei na resutoran desu.',
            english: 'That is a famous restaurant.',
            breakdown: '有名 (な-adj) + な + レストラン'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'How Japanese Softens Negative Adjectives',
        tipTitle: 'Using あまり〜ない and ちょっと for Polite Tact',
        body: [
          'In Japanese conversation, saying a blunt negative like "It is not delicious!" (おいしくないです) or "That room is not clean!" (きれいじゃありません) can feel a little sharp. To sound warm and considerate, Japanese speakers love adding the cushion word あまり ("not very...") before a negative adjective: あまりおいしくないです ("It is not very tasty") sounds much gentler!',
          'Even softer is trailing off with ちょっと... ("a little bit..."). If someone asks whether a pricey jacket is cheap, you might smile and say, "ちょっと高いですね..." ("It is a little expensive, isn’t it..."). Mastering these softeners makes your Japanese sound genuinely polite and natural.'
        ],
        commonMistake: {
          wrong: '× 昨日のテストはいくなかったです。',
          right: '○ 昨日のテストはよくなかったです。',
          why: 'いい always switches back to its historical root よ- whenever you conjugate it!'
        }
      },
      {
        kind: 'dialogue',
        heading: 'Comparing Two Apartments',
        setting: 'Mina is telling Taro about two apartments she visited.',
        lines: [
          {
            speaker: 'タロウ (Taro)',
            japanese: 'ミナさん、新しいアパートはどうでしたか。',
            romaji: 'Mina-san, atarashii apaato wa dou deshita ka.',
            english: 'Mina, how was the new apartment?'
          },
          {
            speaker: 'ミナ (Mina)',
            japanese: '一つ目はとてもきれいな部屋でした。でも、駅に近くなかったです。',
            romaji: 'Hitotsume wa totemo kirei na heya deshita. Demo, eki ni chikakunakatta desu.',
            english: 'The first one was a very clean room. However, it was not close to the station.'
          },
          {
            speaker: 'タロウ (Taro)',
            japanese: '二つ目はどうでしたか。',
            romaji: 'Futatsume wa dou deshita ka.',
            english: 'How was the second one?'
          },
          {
            speaker: 'ミナ (Mina)',
            japanese: '静かな町にあって、家賃もあまり高くなかったです！そこがいいと思います。',
            romaji: 'Shizuka na machi ni atte, yachin mo amari takakunakatta desu! Soko ga ii to omoimasu.',
            english: 'It is in a quiet town, and the rent was not very expensive either! I think that one is good.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Adjective Conjugation Practice',
        instructions: 'Choose the grammatically correct adjective form.',
        exercises: [
          {
            prompt: 'Say "The weather was not good yesterday":',
            sentenceWithBlank: '昨日の天気は＿＿＿。',
            options: ['いくなかったです', 'よくなかったです', 'いいじゃありませんでした', 'よかったです'],
            answer: 'よくなかったです',
            explanation: 'いい shifts to よ-, and past negative of an い-adjective is 〜くなかったです → よくなかったです.'
          },
          {
            prompt: 'Describe a "pretty flower" using きれい:',
            sentenceWithBlank: '庭に＿＿＿花が咲いています。',
            options: ['きれいの', 'きれいだ', 'きれいな', 'きれい'],
            answer: 'きれいな',
            explanation: 'きれい is a な-adjective, so it takes な before a noun.'
          },
          {
            prompt: 'Describe a "green bag" using みどり:',
            sentenceWithBlank: 'それは私の＿＿＿カバンです。',
            options: ['みどりな', 'みどりの', 'みどりい', 'みどりだ'],
            answer: 'みどりの',
            explanation: 'みどり is a color noun (の-adjective), so it connects with の.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build Adjective Sentences',
        instructions: 'Arrange the tiles into a natural Japanese sentence.',
        exercises: [
          {
            englishPrompt: 'Kyoto is a very famous and quiet city.',
            tiles: ['京都は', 'とても', '有名で', '静かな', '町です'],
            correctSentence: '京都はとても有名で静かな町です',
            romaji: 'Kyouto wa totemo yuumei de shizuka na machi desu',
            explanation: 'To connect two な-adjectives, the first takes で (有名で) and the second takes な before the noun (静かな町).'
          },
          {
            englishPrompt: 'Yesterday’s ramen was not very spicy.',
            tiles: ['昨日の', 'ラーメンは', 'あまり', '辛くなかったです'],
            correctSentence: '昨日のラーメンはあまり辛くなかったです',
            romaji: 'Kinou no raamen wa amari karakunakatta desu',
            explanation: 'あまり ("not very") pairs with the past negative い-adjective 辛くなかったです.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What is the past tense of いいです ("is good")?',
        audioText: 'よかったです',
        options: [
          { label: 'よかったです (yokatta desu)', isCorrect: true },
          { label: 'いかったです (ikatta desu)', isCorrect: false },
          { label: 'いいでした (ii deshita)', isCorrect: false }
        ],
        gentleTip: 'いい uses its historical root よ- for all conjugations: よくない, よかった, よくなかった.'
      },
      {
        prompt: 'Which adjective is actually a な-adjective even though it ends in い?',
        audioText: 'きれい',
        options: [
          { label: 'きれい (pretty / clean)', isCorrect: true },
          { label: 'おおきい (big)', isCorrect: false },
          { label: 'あたらしい (new)', isCorrect: false }
        ],
        gentleTip: 'きれい and ゆうめい end in "ei" and are な-adjectives (きれいな花, ゆうめいな人).'
      },
      {
        prompt: 'How do you say "a green car" using みどり?',
        audioText: 'みどりの車',
        options: [
          { label: 'みどりの車', isCorrect: true },
          { label: 'みどりな車', isCorrect: false },
          { label: 'みどり車', isCorrect: false }
        ],
        gentleTip: 'みどり is a noun (の-adjective), so it links to 車 with の.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 293
  // =========================================================================
  {
    id: 'vol2-ch293',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 293,
    title: 'Deep Dive: How the て-Form Works & All 7 Ways It’s Used at N5',
    subtitle: 'Unlock the Swiss Army knife of Japanese verbs—from polite requests to chaining actions and asking permission.',
    tag: 'Verbs',
    pages: [
      {
        kind: 'concept',
        heading: 'One Verb Shape, Seven Everyday Superpowers',
        body: [
          'If there is one verb form that unlocks real conversation in Japanese, it is the て-form. On its own, a て-form verb is not past, present, or future—it is an open hand reaching out to connect to whatever comes next! You can use it to link two actions together, ask someone a favor, talk about what is happening right now, ask for permission, or even try something out.',
          'Building the て-form for Group 2 and Group 3 is effortless. For Group 2 (たべる, みる), simply drop る and add て: たべて, みて. For Group 3, する becomes して and くる becomes きて. Every single time, no surprises!',
          'For Group 1, the consonant right before る/う changes so the word flows smoothly off your tongue. There are four neat sound-change teams: (1) う・つ・る become って (かう→かって, まつ→まって, かえる→かえって); (2) む・ぶ・ぬ become んで (のむ→のんで, あそぶ→あそんで, しぬ→しんで); (3) く becomes いて and ぐ becomes いで (かく→かいて, およぐ→およいで); and (4) す becomes して (はなす→はなして). Just one tiny exception: 行く (いく, to go) becomes 行って (itte) instead of いいて, because it is faster to say!',
          'Once you can snap any verb into its て-form, you instantly unlock ALL SEVEN N5 grammar patterns! Let us count them: (1) Chaining actions in order: 朝起きて、コーヒーを飲みます (I wake up and drink coffee). (2) Polite requests with 〜てください: ここに書いてください (Please write here). (3) Ongoing actions or states with 〜ている: 今、本を読んでいます (I am reading a book now).',
          '(4) Asking or giving permission with 〜てもいいです: 写真を撮ってもいいですか (May I take a photo?). (5) Saying something is forbidden with 〜てはいけません: ここで走ってはいけません (You must not run here). (6) "Try doing..." with 〜てみる: 日本のカレーを食べてみます (I will try eating Japanese curry). And (7) Giving a light reason or sequence: 遅くなって、すみません (I am sorry for being late). One form, seven superpowers!'
        ],
        comparison: {
          leftLabel: 'Group 1 て-Form Teams',
          leftText: 'う・つ・る → って (買って, 待って, 帰って)\nむ・ぶ・ぬ → んで (飲んで, 遊んで)\nく / ぐ → いて / いで (書いて, 泳いで)\nす → して (話して) | 行く → 行って!',
          rightLabel: 'Group 2 & 3 て-Form',
          rightText: 'Group 2: drop る + て (食べて, 見て)\nGroup 3: する → して, 来る → きて'
        },
        takeaway: 'Master the 4 Group 1 sound-change teams (って, んで, いて/いで, して, plus 行って), and you unlock 7 essential N5 patterns at once.'
      },
      {
        kind: 'items',
        heading: 'The 7 N5 て-Form Superpowers',
        intro: 'See how the exact same て-form plugs into seven different everyday meanings.',
        itemType: 'vocab',
        items: [
          {
            id: 'te-1',
            japanese: '〜て、〜ます (Action chain)',
            romaji: '...te, ...masu',
            english: 'do A, and then do B',
            whyAndHow: 'Links actions in chronological order. The final verb sets the tense for the whole sentence!',
            audioText: '朝起きて、ご飯を食べます'
          },
          {
            id: 'te-2',
            japanese: '〜てください',
            romaji: '...te kudasai',
            english: 'Please do ...',
            whyAndHow: 'Standard polite request: ゆっくり話してください (Please speak slowly).',
            audioText: 'ゆっくり話してください'
          },
          {
            id: 'te-3',
            japanese: '〜ています',
            romaji: '...te imasu',
            english: 'is currently doing / ongoing state',
            whyAndHow: 'Describes an action happening right now or a lasting state: 今、音楽を聞いています.',
            audioText: '今、音楽を聞いています'
          },
          {
            id: 'te-4',
            japanese: '〜てもいいですか',
            romaji: '...te mo ii desu ka',
            english: 'May I ...? / Is it okay if I ...?',
            whyAndHow: 'Polite permission: ここに座ってもいいですか (May I sit here?).',
            audioText: 'ここに座ってもいいですか'
          },
          {
            id: 'te-5',
            japanese: '〜てはいけません',
            romaji: '...te wa ikemasen',
            english: 'must not / is not allowed',
            whyAndHow: 'States a rule clearly: 美術館で写真を撮ってはいけません.',
            audioText: '写真を撮ってはいけません'
          },
          {
            id: 'te-6',
            japanese: '〜てみます',
            romaji: '...te mimasu',
            english: 'try doing ... (and see how it goes)',
            whyAndHow: 'Literally "do and see": この靴をはいてみます (I will try on these shoes).',
            audioText: 'この靴をはいてみます'
          },
          {
            id: 'te-7',
            japanese: '〜て、すみません',
            romaji: '...te, sumimasen',
            english: 'I am sorry for ...',
            whyAndHow: 'て-form expresses a natural cause for feelings: 遅れて、すみません (Sorry for being late).',
            audioText: '遅れて、すみません'
          },
          {
            id: 'te-8',
            japanese: '行って (いって)',
            romaji: 'itte',
            english: 'go (て-form of 行く)',
            whyAndHow: 'The one famous Group 1 exception: 行く → 行って (not いいて).',
            audioText: '行って'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'From Dictionary Form to 7 Patterns',
        formula: 'Verb → て-form + [ください / います / もいい / はいけません / みます]',
        formulaMeaning: 'Snap any ending onto the て-form stem',
        whyItWorks: 'Because the て-form never changes once you make it, you only have to learn each pattern once and it works with every verb in Japanese.',
        examples: [
          {
            japanese: '窓を開けてもいいですか。',
            romaji: 'Mado o akete mo ii desu ka.',
            english: 'May I open the window?',
            breakdown: '開ける (G2) → 開けて + もいいですか'
          },
          {
            japanese: 'ここでタバコを吸ってはいけません。',
            romaji: 'Koko de tabako o sutte wa ikemasen.',
            english: 'You must not smoke here.',
            breakdown: '吸う (G1, う→って) → 吸って + はいけません'
          },
          {
            japanese: '日本語で書いてみます。',
            romaji: 'Nihongo de kaite mimasu.',
            english: 'I will try writing in Japanese.',
            breakdown: '書く (G1, く→いて) → 書いて + みます'
          },
          {
            japanese: 'スーパーへ行って、野菜を買いました。',
            romaji: 'Suupaa e itte, yasai o kaimashita.',
            english: 'I went to the supermarket and bought vegetables.',
            breakdown: '行く (exception → 行って) + 買いました (sets past tense for both!)'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'When 〜てください Sounds Too Direct',
        tipTitle: 'Softening Requests Like a Native Speaker',
        body: [
          'Textbooks teach 〜てください as "please do," and it is wonderful for signs, instructions, and friendly requests ("Please look at page 10," "Please take a seat"). However, if you use 〜てください directly with a boss, professor, or someone doing you a big favor, it can sound a bit like a polite command.',
          'To sound extra warm and respectful, Japanese speakers often switch to 〜てくれませんか ("Could you do this for me?") or 〜ていただけますか ("Would you kindly...?")—or simply use 〜ませんか ("Won’t you...?"). Keep 〜てください for everyday hospitality and instructions, and you will always strike the right tone.'
        ],
        commonMistake: {
          wrong: '× 駅へいいて、電車に乗ります。',
          right: '○ 駅へ行って、電車に乗ります。',
          why: '行く is the famous exception to the く→いて rule; its て-form is always 行って (itte).'
        }
      },
      {
        kind: 'dialogue',
        heading: 'At the Art Museum',
        setting: 'Nina and Daiki are visiting a museum in Ueno.',
        lines: [
          {
            speaker: 'ニナ (Nina)',
            japanese: 'わあ、すてきな絵ですね。写真を撮ってもいいですか。',
            romaji: 'Waa, suteki na e desu ne. Shashin o totte mo ii desu ka.',
            english: 'Wow, what a lovely painting! May I take a photo?'
          },
          {
            speaker: 'ダイキ (Daiki)',
            japanese: 'あ、あそこに「写真を撮ってはいけません」と書いてありますよ。',
            romaji: 'A, asoko ni "shashin o totte wa ikemasen" to kaite arimasu yo.',
            english: 'Oh, it says "You must not take photos" over there.'
          },
          {
            speaker: 'ニナ (Nina)',
            japanese: '本当ですね。教えてくれて、ありがとうございます。',
            romaji: 'Hontou desu ne. Oshiete kurete, arigatou gozaimasu.',
            english: 'You are right. Thank you for telling me.'
          },
          {
            speaker: 'ダイキ (Daiki)',
            japanese: 'じゃあ、あとでミュージアムショップに行って、ポストカードを買ってみましょう！',
            romaji: 'Jaa, ato de myuujiamu shoppu ni itte, posutokaado o katte mimashou!',
            english: 'Then let’s go to the museum shop later and try buying some postcards!'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'て-Form Mastery Check',
        instructions: 'Choose the correct て-form or pattern.',
        exercises: [
          {
            prompt: 'Form the て-form of 飲む (to drink):',
            sentenceWithBlank: '朝、お茶を＿＿＿学校へ行きます。',
            options: ['飲って', '飲んで', '飲いて', '飲して'],
            answer: '飲んで',
            explanation: 'む・ぶ・ぬ verbs take んで → 飲んで.'
          },
          {
            prompt: 'Ask permission to use a pen:',
            sentenceWithBlank: 'このペンを＿＿＿。',
            options: ['使ってもいいですか', '使ってはいけません', '使ってています', '使ってあります'],
            answer: '使ってもいいですか',
            explanation: '〜てもいいですか means "May I ...?"'
          },
          {
            prompt: 'Say "You must not enter this room":',
            sentenceWithBlank: 'この部屋に＿＿＿。',
            options: ['入ってもいいです', '入ってはいけません', '入ってみます', '入ってください'],
            answer: '入ってはいけません',
            explanation: '〜てはいけません expresses prohibition ("must not").'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build て-Form Sentences',
        instructions: 'Arrange the tiles to form a natural Japanese sentence.',
        exercises: [
          {
            englishPrompt: 'I went home, ate dinner, and watched TV.',
            tiles: ['家に', '帰って、', '晩ご飯を', '食べて、', 'テレビを見ました'],
            correctSentence: '家に帰って、晩ご飯を食べて、テレビを見ました',
            romaji: 'Ie ni kaette, bangohan o tabete, terebi o mimashita',
            explanation: 'Chain the earlier actions with て-form (帰って, 食べて) and put the past tense on the final verb (見ました).'
          },
          {
            englishPrompt: 'May I sit on this chair?',
            tiles: ['このいすに', '座っても', 'いいですか'],
            correctSentence: 'このいすに座ってもいいですか',
            romaji: 'Kono isu ni suwatte mo ii desu ka',
            explanation: '座る (G1) becomes 座って, followed by もいいですか.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What is the て-form of 行く (iku, to go)?',
        audioText: '行って',
        options: [
          { label: '行って (itte)', isCorrect: true },
          { label: 'いいて (iite)', isCorrect: false },
          { label: 'いくて (ikute)', isCorrect: false }
        ],
        gentleTip: '行く is the famous Group 1 exception—its て-form is always 行って (itte).'
      },
      {
        prompt: 'Which pattern means "try doing X (to see what it is like)"?',
        audioText: '食べてみます',
        options: [
          { label: '〜てみます', isCorrect: true },
          { label: '〜てはいけません', isCorrect: false },
          { label: '〜てもいいです', isCorrect: false }
        ],
        gentleTip: '〜てみます literally means "do X and see," so it expresses trying something out.'
      },
      {
        prompt: 'What is the て-form of 泳ぐ (oyogu, to swim)?',
        audioText: '泳いで',
        options: [
          { label: '泳いで (oyoide)', isCorrect: true },
          { label: '泳いて (oyoite)', isCorrect: false },
          { label: '泳って (oyotte)', isCorrect: false }
        ],
        gentleTip: 'ぐ verbs keep their voiced "d" sound and become いで → 泳いで.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 294
  // =========================================================================
  {
    id: 'vol2-ch294',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 294,
    title: 'Deep Dive: Plain (Casual) Verb Forms & Why Polite Speech Needs Them Too',
    subtitle: 'Discover why dictionary, ない, and た forms are the secret building blocks inside polite Japanese sentences.',
    tag: 'Verbs',
    pages: [
      {
        kind: 'concept',
        heading: 'The Big Secret: Polite Japanese Runs on Plain Forms!',
        body: [
          'Many beginners hear "plain form = casual speech with friends" and think, "I want to be polite, so maybe I can skip plain forms for now!" That is one of the biggest myths in Japanese learning. In reality, even the most formal, respectful Japanese sentences—the kind spoken by news anchors and CEOs—use plain forms INSIDE the sentence, while keeping です or ます only at the very end!',
          'Why? Because Japanese grammar connectors love plain forms. Whenever you say "I think that..." (〜と思います), "I can..." (〜ことができます), "Before doing..." (〜まえに), "I have been to..." (〜たことがあります), or "Because..." (〜んです), the verb tucked inside that phrase MUST be in its plain form! The politeness lives at the outer edge of the sentence, like a polite bow at the end.',
          'There are four core plain verb forms you need at N5: (1) Plain Present Affirmative—which is simply the dictionary form (食べる, 飲む, する, 来る). (2) Plain Present Negative—the ない-form (食べない, 飲まない, しない, 来ない). To make ない-form for Group 1, shift the final "u" sound down to "a" + ない (飲む → 飲まない, 書く → 書かない). Watch out: if a verb ends in う itself (like 買う), it shifts to わ instead of あ (買わない)! And the verb ある ("to exist") has the shortest negative of all: just ない!',
          '(3) Plain Past Affirmative—the た-form (食べた, 飲んだ, した, 来た). Here is wonderful news: if you already know the て-form, you already know the た-form! Just swap て for た and で for だ: 食べて → 食べた, 飲んで → 飲んだ, 行って → 行った!',
          '(4) Plain Past Negative—the なかった-form (食べなかった, 飲まなかった). Because ない acts just like an い-adjective, you simply snip off the い of ない and add かった: 飲まない → 飲まなかった! Put those four pieces together, and you can both chat casually with close friends AND build rich, multi-layered polite sentences.'
        ],
        comparison: {
          leftLabel: 'Polite Form (Outer Bow)',
          leftText: '飲みます (drink)\n飲みません (do not drink)\n飲みました (drank)\n飲みませんでした (did not drink)',
          rightLabel: 'Plain Form (Casual & Inside Clauses)',
          rightText: '飲む (nomu)\n飲まない (nomanai)\n飲んだ (nonda)\n飲まなかった (nomanakatta)'
        },
        takeaway: 'Plain forms are not just for casual chat—they are required inside polite patterns like 〜と思います, 〜まえに, 〜ことができます, and 〜たことがあります.'
      },
      {
        kind: 'items',
        heading: 'Essential Plain Forms & Polite Clauses That Need Them',
        intro: 'See how plain forms snap right into everyday polite expressions.',
        itemType: 'vocab',
        items: [
          {
            id: 'pl-1',
            japanese: '〜と思います',
            romaji: '...to omoimasu',
            english: 'I think that ...',
            whyAndHow: 'Takes any plain form before と: 明日は雨が降ると思います (I think it will rain tomorrow).',
            audioText: '雨が降ると思います'
          },
          {
            id: 'pl-2',
            japanese: '〜ことができます',
            romaji: '...koto ga dekimasu',
            english: 'can do ... (ability)',
            whyAndHow: 'Always uses dictionary form + こと: 日本語を話すことができます.',
            audioText: '日本語を話すことができます'
          },
          {
            id: 'pl-3',
            japanese: '〜たことがあります',
            romaji: '...ta koto ga arimasu',
            english: 'have had the experience of ...',
            whyAndHow: 'Always uses た-form + こと: 日本に行ったことがあります (I have been to Japan).',
            audioText: '日本に行ったことがあります'
          },
          {
            id: 'pl-4',
            japanese: '〜まえに',
            romaji: '...mae ni',
            english: 'before doing ...',
            whyAndHow: 'Always uses dictionary form (even for past events!): 寝るまえに本を読みます.',
            audioText: '寝るまえに本を読みます'
          },
          {
            id: 'pl-5',
            japanese: '〜ないでください',
            romaji: '...naide kudasai',
            english: 'Please do not ...',
            whyAndHow: 'Uses the plain negative ない-form + でください: 忘れないでください (Please don’t forget).',
            audioText: '忘れないでください'
          },
          {
            id: 'pl-6',
            japanese: 'ある → ない',
            romaji: 'aru → nai',
            english: 'there is not (plain negative of ある)',
            whyAndHow: 'Super important exception! Never say あらない; the plain negative of ある is simply ない.',
            audioText: '時間がない'
          },
          {
            id: 'pl-7',
            japanese: '買う → 買わない',
            romaji: 'kau → kawanai',
            english: 'do not buy',
            whyAndHow: 'Verbs ending in う shift to わ before ない (使う→使わない, 会う→会わない).',
            audioText: '買わない'
          },
          {
            id: 'pl-8',
            japanese: '来る → 来ない (こない)',
            romaji: 'kuru → konai',
            english: 'do not come',
            whyAndHow: 'Group 3 irregular: 来る is kuru, 来ます is kimasu, and 来ない is konai!',
            audioText: 'こない'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Plugging Plain Forms Into Polite Sentences',
        formula: '[Plain Verb Form] + [Polite Connector]',
        formulaMeaning: 'Keep the inside plain and the ending polite',
        whyItWorks: 'Putting です/ます inside a sub-clause sounds clunky in Japanese. Keeping the inner verb plain makes the sentence flow cleanly to the polite ending.',
        examples: [
          {
            japanese: 'すしを食べたことがありますか。',
            romaji: 'Sushi o tabeta koto ga arimasu ka.',
            english: 'Have you ever eaten sushi?',
            breakdown: '食べる → た-form 食べた + ことがありますか'
          },
          {
            japanese: '田中さんは今日来ないと思います。',
            romaji: 'Tanaka-san wa kyou konai to omoimasu.',
            english: 'I think Tanaka-san is not coming today.',
            breakdown: '来る → ない-form 来ない (konai) + と思います'
          },
          {
            japanese: 'ピアノを弾くことができます。',
            romaji: 'Piano o hiku koto ga dekimasu.',
            english: 'I can play the piano.',
            breakdown: '弾く (dictionary form) + ことができます'
          },
          {
            japanese: 'ここで写真を撮らないでください。',
            romaji: 'Koko de shashin o toranaide kudasai.',
            english: 'Please do not take photos here.',
            breakdown: '撮る → 撮らない + でください'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'When Should You Use Plain Form Out Loud?',
        tipTitle: 'Reading the Social Distance Meter',
        body: [
          'In Japan, polite です/ます form is your default "friendly armor" whenever you meet someone new, talk to clerks, teachers, coworkers, or anyone older than you. Switching to plain form at the end of a sentence signals closeness—like family, childhood friends, or peers who have mutually agreed to drop formalities.',
          'As a learner, nobody expects you to switch to plain endings too early; staying in です/ます at the end of sentences is always safe and warmly appreciated. Meanwhile, using plain forms INSIDE polite sentences (〜と思います, 〜たことがあります) will immediately make your Japanese sound natural and advanced!'
        ],
        commonMistake: {
          wrong: '× 日本に行きましたことがあります。',
          right: '○ 日本に行ったことがあります。',
          why: 'Inside 〜たことがあります, the verb must be in plain past (行った), never polite past (行きました).'
        }
      },
      {
        kind: 'workbook_fill',
        heading: 'Plain Form & Clause Practice',
        instructions: 'Select the correct plain verb form to complete each polite sentence.',
        exercises: [
          {
            prompt: 'Say "Please do not forget your umbrella":',
            sentenceWithBlank: 'かさを＿＿＿ください。',
            options: ['忘れないで', '忘れませんで', '忘らないで', '忘れたで'],
            answer: '忘れないで',
            explanation: '忘れる is Group 2, so its ない-form is 忘れない, followed by でください.'
          },
          {
            prompt: 'Say "Have you ever climbed Mt. Fuji?":',
            sentenceWithBlank: '富士山に＿＿＿ことがありますか。',
            options: ['登った', '登りました', '登る', '登って'],
            answer: '登った',
            explanation: '〜たことがあります requires the plain past た-form (登った).'
          },
          {
            prompt: 'Say "I think there is no time":',
            sentenceWithBlank: '時間が＿＿＿と思います。',
            options: ['あらない', 'ない', 'ありません', 'なかった'],
            answer: 'ない',
            explanation: 'The plain negative of ある is always ない.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Assemble Polite Sentences with Plain Clauses',
        instructions: 'Put the tiles in order to form a natural sentence.',
        exercises: [
          {
            englishPrompt: 'I wash my hands before eating dinner.',
            tiles: ['晩ご飯を', '食べる', 'まえに、', '手を', '洗います'],
            correctSentence: '晩ご飯を食べるまえに、手を洗います',
            romaji: 'Bangohan o taberu mae ni, te o araimasu',
            explanation: 'まえに always follows the dictionary form (食べる), even if the main verb is past or polite.'
          },
          {
            englishPrompt: 'I think Ken is not going to buy that car.',
            tiles: ['ケンさんは', 'その車を', '買わない', 'と思います'],
            correctSentence: 'ケンさんはその車を買わないと思います',
            romaji: 'Ken-san wa sono kuruma o kawanai to omoimasu',
            explanation: '買う shifts to 買わない before と思います.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What is the plain negative form of ある ("to exist")?',
        audioText: 'ない',
        options: [
          { label: 'ない (nai)', isCorrect: true },
          { label: 'あらない (aranai)', isCorrect: false },
          { label: 'あない (anai)', isCorrect: false }
        ],
        gentleTip: 'ある has a unique, super-short plain negative: simply ない!'
      },
      {
        prompt: 'Which verb form goes before まえに ("before doing...")?',
        audioText: '寝るまえに',
        options: [
          { label: 'Dictionary form (e.g., 寝るまえに)', isCorrect: true },
          { label: 'た-form (e.g., 寝たまえに)', isCorrect: false },
          { label: 'ます-form (e.g., 寝ますまえに)', isCorrect: false }
        ],
        gentleTip: '〜まえに always takes the plain dictionary form.'
      },
      {
        prompt: 'How do you make the plain negative of 待つ (matsu, to wait)?',
        audioText: '待たない',
        options: [
          { label: '待たない (matanai)', isCorrect: true },
          { label: '待てない (matenai)', isCorrect: false },
          { label: '待つない (matsunai)', isCorrect: false }
        ],
        gentleTip: 'つ shifts to た in the a-row before ない → 待たない.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 295
  // =========================================================================
  {
    id: 'vol2-ch295',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 295,
    title: 'Deep Dive: State Verbs (〜ている) vs. Resulting States & Wearing Verbs',
    subtitle: 'Why 〜ている does not always mean "-ing"—and how Japanese describes clothes by body zone.',
    tag: 'Verbs',
    pages: [
      {
        kind: 'concept',
        heading: 'The Two Faces of 〜ている: Ongoing Action vs. Resulting State',
        body: [
          'When learners first meet 〜ている (or politely 〜ています), textbooks usually introduce it as "is doing ~ing"—like 食べています ("is eating") or 読んでいます ("is reading"). That works wonderfully for action verbs that take time. You start eating, you chew for ten minutes, and you are right in the middle of that action: 食べています!',
          'However, Japanese also uses the exact same 〜ている form for something that sounds totally different in English: a RESULTING STATE after an instant change! Think about getting married (結婚する). The wedding ceremony happens once, and afterward you stay in the state of "being married." In Japanese, you say 結婚しています! If you said 結婚します, that would mean "I am going to get married in the future."',
          'The same logic applies to 住んでいます ("I live in Tokyo"—the result of moving there), 知っています ("I know"—the result of finding out!), 持っています ("I have/own"—the result of picking up or acquiring), and 死んでいます ("is dead"). Notice a cool twist with 知る ("to know"): the affirmative is 知っています ("I know"), while the negative is simply 知りません ("I do not know")—NOT 知っていません! Because if you never found out, there is no resulting state to be in.',
          'Now let us connect this to Japanese "wearing" verbs—one of the most fun cultural quirks in the language! In English, we lazily use "wear" for everything from hats to shoes to glasses. Japanese splits "wearing" by body zone: 着る (きる) is for upper-body clothes like shirts and coats; はく is for lower-body items you step into like pants, skirts, socks, and shoes; かぶる is for things you pull over your head like hats and caps; かける is for glasses (hanging on your ears/nose); and する is for accessories like neckties, watches, and rings.',
          'And here is the magic connection back to 〜ている: if you say シャツを着ます, it means "I will put on a shirt (right now or later)." To say "He is wearing a white shirt today," you MUST use the resulting-state form: 白いシャツを着ています! Every wearing verb follows this rule: 帽子をかぶっています (is wearing a hat), めがねをかけています (is wearing glasses), くつをはいています (is wearing shoes).'
        ],
        comparison: {
          leftLabel: 'Ongoing Action (Happening Now)',
          leftText: 'ご飯を食べています (is eating)\n本を読んでいます (is reading)\n雨が降っています (is raining)',
          rightLabel: 'Resulting State (Still True Now)',
          rightText: '東京に住んでいます (lives in Tokyo)\n結婚しています (is married)\nめがねをかけています (is wearing glasses)'
        },
        takeaway: '〜ている marks both ongoing actions AND lasting states after a change—including living somewhere, knowing, being married, and wearing clothes.'
      },
      {
        kind: 'items',
        heading: 'Eight Essential State & Wearing Verbs',
        intro: 'Learn both the verb and which body zone or state it describes.',
        itemType: 'vocab',
        items: [
          {
            id: 'st-1',
            japanese: '住んでいる（すんでいる）',
            romaji: 'sunde iru',
            english: 'lives in (resulting state)',
            whyAndHow: 'Takes に for the place where you live: 大阪に住んでいます (I live in Osaka).',
            audioText: '大阪に住んでいます'
          },
          {
            id: 'st-2',
            japanese: '知っている（しっている）',
            romaji: 'shitte iru',
            english: 'knows (negative: 知りません)',
            whyAndHow: 'Affirmative uses 知っています, but "I don’t know" is always 知りません (never 知っていません).',
            audioText: '知っています、知りません'
          },
          {
            id: 'st-3',
            japanese: '持っている（もっている）',
            romaji: 'motte iru',
            english: 'has / owns / is carrying',
            whyAndHow: 'Means "hold" as an action, and "own/have with you" as a state: 車を持っています.',
            audioText: '車を持っています'
          },
          {
            id: 'st-4',
            japanese: '結婚している（けっこんしている）',
            romaji: 'kekkon shite iru',
            english: 'is married',
            whyAndHow: '結婚します = "will get married"; 結婚しています = "is currently married."',
            audioText: '結婚しています'
          },
          {
            id: 'st-5',
            japanese: '着ている（きている）',
            romaji: 'kite iru',
            english: 'is wearing (upper body)',
            whyAndHow: 'For shirts, sweaters, coats, dresses: 赤いセーターを着ています.',
            audioText: 'セーターを着ています'
          },
          {
            id: 'st-6',
            japanese: 'はいている',
            romaji: 'haite iru',
            english: 'is wearing (lower body / feet)',
            whyAndHow: 'For pants, skirts, socks, shoes, boots: ジーンズをはいています.',
            audioText: 'ジーンズをはいています'
          },
          {
            id: 'st-7',
            japanese: 'かぶっている',
            romaji: 'kabutte iru',
            english: 'is wearing (on head)',
            whyAndHow: 'Group 1 (かぶる → かぶって): 黒い帽子をかぶっています (wearing a black hat).',
            audioText: '帽子をかぶっています'
          },
          {
            id: 'st-8',
            japanese: 'かけている',
            romaji: 'kakete iru',
            english: 'is wearing (glasses)',
            whyAndHow: 'Group 2 (かける → かけて): めがねをかけています (wearing glasses).',
            audioText: 'めがねをかけています'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Describing People & States Naturally',
        formula: '[Person は] [Item を] [Wearing Verb ています]',
        formulaMeaning: 'Describe what someone is wearing right now',
        whyItWorks: 'In Japanese, you describe someone’s outfit as a current resulting state using ています, which is especially useful when spotting someone in a crowd!',
        examples: [
          {
            japanese: '姉は白いコートを着ています。',
            romaji: 'Ane wa shiroi kooto o kite imasu.',
            english: 'My older sister is wearing a white coat.',
            breakdown: 'コート (upper body) → 着る → 着ています'
          },
          {
            japanese: 'あの人は青い帽子をかぶっています。',
            romaji: 'Ano hito wa aoi boushi o kabutte imasu.',
            english: 'That person is wearing a blue hat.',
            breakdown: '帽子 (head) → かぶる → かぶっています'
          },
          {
            japanese: '父はネクタイをしています。',
            romaji: 'Chichi wa nekutai o shite imasu.',
            english: 'My father is wearing a necktie.',
            breakdown: 'ネクタイ (accessory) → する → しています'
          },
          {
            japanese: '私は兄の電話番号を知っています。',
            romaji: 'Watashi wa ani no denwa bangou o shitte imasu.',
            english: 'I know my older brother’s phone number.',
            breakdown: '知る → 知っています (current state of knowing)'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Meeting a Friend at Shinjuku Station',
        setting: 'Sara is on the phone with Emma, trying to spot Emma’s friend Ken in the crowd.',
        lines: [
          {
            speaker: 'サラ (Sara)',
            japanese: 'エマさん、今、新宿駅の南口にいます。ケンさんはどこですか。',
            romaji: 'Ema-san, ima, Shinjuku-eki no minamiguchi ni imasu. Ken-san wa doko desu ka.',
            english: 'Emma, I am at the South Exit of Shinjuku Station now. Where is Ken?'
          },
          {
            speaker: 'エマ (Emma)',
            japanese: 'ケンさんは本屋のまえで待っていますよ。',
            romaji: 'Ken-san wa hon’ya no mae de matte imasu yo.',
            english: 'Ken is waiting in front of the bookstore.'
          },
          {
            speaker: 'サラ (Sara)',
            japanese: '人がたくさんいますね…。どんな服を着ていますか。',
            romaji: 'Hito ga takusan imasu ne... Donna fuku o kite imasu ka.',
            english: 'There are so many people... What kind of clothes is he wearing?'
          },
          {
            speaker: 'エマ (Emma)',
            japanese: '緑のジャケットを着て、黒い帽子をかぶっています。めがねもかけていますよ。',
            romaji: 'Midori no jaketto o kite, kuroi boushi o kabutte imasu. Megane mo kakete imasu yo.',
            english: 'He is wearing a green jacket and a black hat. He is wearing glasses too.'
          },
          {
            speaker: 'サラ (Sara)',
            japanese: 'あ、見つけました！ありがとうございます！',
            romaji: 'A, mitsukemashita! Arigatou gozaimasu!',
            english: 'Oh, I found him! Thank you!'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'State & Wearing Verb Check',
        instructions: 'Choose the right verb or state form for each sentence.',
        exercises: [
          {
            prompt: 'Say "I do not know that song":',
            sentenceWithBlank: 'すみません、その歌を＿＿＿。',
            options: ['知りません', '知っていません', '知ります', '知ってないです'],
            answer: '知りません',
            explanation: 'The negative of 知っています is always 知りません.'
          },
          {
            prompt: 'Say "He is wearing white sneakers":',
            sentenceWithBlank: '彼は白いスニーカーを＿＿＿。',
            options: ['着ています', 'はいています', 'かぶっています', 'かけています'],
            answer: 'はいています',
            explanation: 'Shoes and pants are worn on the lower body/feet, so they use はく → はいています.'
          },
          {
            prompt: 'Say "My uncle lives in Sapporo":',
            sentenceWithBlank: 'おじは札幌に＿＿＿。',
            options: ['住みます', '住んでいます', '住みました', '住んであります'],
            answer: '住んでいます',
            explanation: 'Living somewhere is a resulting state, expressed with 住んでいます.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build Wearing & State Sentences',
        instructions: 'Arrange the tiles into a natural sentence.',
        exercises: [
          {
            englishPrompt: 'My younger sister is wearing a red skirt and glasses.',
            tiles: ['妹は', '赤いスカートを', 'はいて、', 'めがねを', 'かけています'],
            correctSentence: '妹は赤いスカートをはいて、めがねをかけています',
            romaji: 'Imouto wa akai sukaato o haite, megane o kakete imasu',
            explanation: 'Skirt uses はく (はいて) and glasses use かける (かけています).'
          },
          {
            englishPrompt: 'Do you know this teacher?',
            tiles: ['この先生を', '知って', 'いますか'],
            correctSentence: 'この先生を知っていますか',
            romaji: 'Kono sensei o shitte imasu ka',
            explanation: 'Knowing a person uses 知っていますか.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'How do you say "I do not know" in polite Japanese?',
        audioText: '知りません',
        options: [
          { label: '知りません (shirimasen)', isCorrect: true },
          { label: '知っていません (shitte imasen)', isCorrect: false },
          { label: '知るません (shirumasen)', isCorrect: false }
        ],
        gentleTip: 'Knowing is 知っています, but not knowing is always 知りません!'
      },
      {
        prompt: 'Which verb do you use for wearing a hat (帽子)?',
        audioText: '帽子をかぶっています',
        options: [
          { label: 'かぶる (かぶっています)', isCorrect: true },
          { label: 'きる (きています)', isCorrect: false },
          { label: 'はく (はいています)', isCorrect: false }
        ],
        gentleTip: 'Headwear uses かぶる, upper body uses きる, lower body/shoes use はく.'
      },
      {
        prompt: 'What does 田中さんは結婚しています mean?',
        audioText: '田中さんは結婚しています',
        options: [
          { label: 'Tanaka-san is married', isCorrect: true },
          { label: 'Tanaka-san is getting married next year', isCorrect: false },
          { label: 'Tanaka-san is at a wedding party right now', isCorrect: false }
        ],
        gentleTip: '結婚しています expresses the resulting state of being married.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 296
  // =========================================================================
  {
    id: 'vol2-ch296',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 296,
    title: 'Deep Dive: Counters Masterguide (People, Animals, Flat, Long, Small, Books, Cups, Shoes)',
    subtitle: 'Why Japanese counts by shape and category—and the easy rhythm rules that make counters click.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Counting by Shape: A Visual Way to See the World',
        body: [
          'In English, we occasionally use counter words without even thinking about it: "two SHEETS of paper," "three CUPS of coffee," "a PAIR of shoes." Japanese simply takes that exact same idea and applies it to EVERYTHING! Instead of saying "three apples" or "two cats," Japanese attaches a tiny shape-or-category tag called a counter right onto the number.',
          'Japanese actually has two number systems working side by side. The native Japanese series—ひとつ, ふたつ, みっつ, よっつ, いつつ, むっつ, ななつ, やっつ, ここのつ, とお—is your built-in universal backup! It counts general objects (like apples, chairs, questions, or things you do not know the counter for) from 1 to 10. Just remember that after 10, you switch back to regular numbers!',
          'The second system uses Sino-Japanese numbers (いち, に, さん, よん, ご, ろく, なな, はち, きゅう, じゅう) paired with specific counters: 〜枚 (まい) for flat things, 〜本 (ほん) for long skinny things, 〜匹 (ひき) for small animals, 〜冊 (さつ) for books, 〜杯 (はい) for cups/bowls, and 〜足 (そく) for pairs of shoes or socks.',
          'Why do counters like 〜本 and 〜匹 sometimes change from H to P or B (いっぽん, さんぼん, ろっぴき)? It is all about mouth comfort! Saying "ichi-hon" feels clunky, so Japanese blends it into いっぽん (ippon). Saying "san-hon" softens into さんぼん (sanbon). Almost every sound change happens on the exact same "magic numbers": 1, 3, 6, 8, and 10 (plus the question word なん)!',
          'Finally, where do you put a counter in a sentence? Place it AFTER the noun and its particle, right before the verb! Say りんごを三つ買いました ("I bought three apples") rather than putting the counter before the noun. Think of it as: [Item + particle] + [how many] + [verb]!'
        ],
        comparison: {
          leftLabel: 'Universal Native Counter (〜つ)',
          leftText: '1: ひとつ | 2: ふたつ | 3: みっつ\n4: よっつ | 5: いつつ | 6: むっつ\n7: ななつ | 8: やっつ | 9: ここのつ | 10: とお',
          rightLabel: 'Special People Counter (〜人)',
          rightText: '1 person: ひとり (irregular!)\n2 people: ふたり (irregular!)\n3 people: さんにん\n4 people: よにん (not よんにん!)'
        },
        takeaway: 'Counters go AFTER the noun + particle (りんごを三つ買いました). Use 〜つ as your universal 1–10 backup, and watch 1, 3, 6, 8, 10 for smooth sound blends.'
      },
      {
        kind: 'items',
        heading: 'The 8 Essential N5 Counters',
        intro: 'Master these eight counters and you can count almost anything in daily Japanese life.',
        itemType: 'vocab',
        items: [
          {
            id: 'cnt-1',
            japanese: '〜人（にん）',
            romaji: 'hitori, futari, sannin, yonin...',
            english: 'people',
            whyAndHow: '1 and 2 are native irregulars: ひとり, ふたり. From 3 up, use にん (4 is よにん!).',
            audioText: 'ひとり、ふたり、さんにん、よにん'
          },
          {
            id: 'cnt-2',
            japanese: '〜匹（ひき）',
            romaji: 'ippiki, nihiki, sanbiki...',
            english: 'small animals (cats, dogs, fish, bugs)',
            whyAndHow: 'Blends on 1 (いっぴき), 3 (さんびき), 6 (ろっぴき), 8 (はっぴき), 10 (じゅっぴき).',
            audioText: 'いっぴき、にひき、さんびき'
          },
          {
            id: 'cnt-3',
            japanese: '〜枚（まい）',
            romaji: 'ichimai, nimai, sanmai...',
            english: 'flat, thin objects (paper, shirts, plates, tickets)',
            whyAndHow: 'Zero sound changes! Super easy: いちまい, にまい, さんまい, よんまい...',
            audioText: 'いちまい、にまい、さんまい'
          },
          {
            id: 'cnt-4',
            japanese: '〜本（ほん）',
            romaji: 'ippon, nihon, sanbon...',
            english: 'long, cylindrical objects (pens, bottles, umbrellas, bananas)',
            whyAndHow: 'Blends just like 匹: いっぽん, にほん, さんぼん, ろっぽん, はっぽん, じゅっぽん.',
            audioText: 'いっぽん、にほん、さんぼん'
          },
          {
            id: 'cnt-5',
            japanese: '〜つ',
            romaji: 'hitotsu, futatsu, mittsu...',
            english: 'general objects (1–10)',
            whyAndHow: 'Works for fruit, boxes, ideas, or anything without a specialized counter. Question word: いくつ.',
            audioText: 'ひとつ、ふたつ、みっつ'
          },
          {
            id: 'cnt-6',
            japanese: '〜冊（さつ）',
            romaji: 'issatsu, nisatsu, sansatsu...',
            english: 'bound books, notebooks, magazines',
            whyAndHow: 'Blends on 1 (いっさつ), 8 (はっさつ), 10 (じゅっさつ).',
            audioText: 'いっさつ、にさつ、さんさつ'
          },
          {
            id: 'cnt-7',
            japanese: '〜杯（はい）',
            romaji: 'ippai, nihai, sanbai...',
            english: 'cups, glasses, bowls of food/drink',
            whyAndHow: 'Blends like 本: いっぱい (1 cup), にはい (2 cups), さんばい (3 cups).',
            audioText: 'いっぱい、にはい、さんばい'
          },
          {
            id: 'cnt-8',
            japanese: '〜足（そく）',
            romaji: 'issoku, nisoku, sanzoku...',
            english: 'pairs of shoes, socks, slippers',
            whyAndHow: '1 pair is いっそく, 3 pairs is さんぞく, 8 pairs is はっそく, 10 pairs is じゅっそく.',
            audioText: 'いっそく、にそく、さんぞく'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Putting Counters Into Real Sentences',
        formula: '[Noun + を/が] + [Number + Counter] + [Verb]',
        formulaMeaning: 'State what you are counting, then how many, then the action',
        whyItWorks: 'Putting the counter right before the verb keeps the noun crystal clear and avoids cluttering the noun with の.',
        examples: [
          {
            japanese: '切手を五枚ください。',
            romaji: 'Kitte o gomai kudasai.',
            english: 'Five stamps, please.',
            breakdown: '切手を (stamps) + 五枚 (5 flat things) + ください'
          },
          {
            japanese: '机の上にペンが三本あります。',
            romaji: 'Tsukue no ue ni pen ga sanbon arimasu.',
            english: 'There are three pens on the desk.',
            breakdown: 'ペンが + 三本 (sanbon, 3 long things) + あります'
          },
          {
            japanese: 'うちには猫が二匹います。',
            romaji: 'Uchi ni wa neko ga nihiki imasu.',
            english: 'We have two cats at home.',
            breakdown: '猫が + 二匹 (2 small animals) + います'
          },
          {
            japanese: '家族は四人です。',
            romaji: 'Kazoku wa yonin desu.',
            english: 'There are four people in my family.',
            breakdown: '四人 is read よにん (yonin), not よんにん!'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Lucky & Unlucky Numbers in Japan',
        tipTitle: 'Why 4 and 9 Are Treated Gently',
        body: [
          'Have you noticed that 4 can be read either し (shi) or よん (yon), and 9 can be read either く (ku) or きゅう (kyuu)? In daily counting, Japanese people often prefer よん and きゅう because し sounds just like the word for "death" (死) and く sounds like "suffering" (苦)!',
          'Because of this, many Japanese hospitals and hotels skip room 4 and room 9, and traditional gift sets (like tea cups or plates) usually come in sets of 3 or 5 rather than 4! Knowing this cultural detail explains why よにん (4 people) and よっつ (4 things) use the "yo" sound.'
        ],
        commonMistake: {
          wrong: '× 三本のペンを買いました (unnatural word order for simple counting)',
          right: '○ ペンを三本買いました。',
          why: 'In natural Japanese, counters usually float right after the particle (ペンを三本) instead of sitting before the noun with の.'
        }
      },
      {
        kind: 'dialogue',
        heading: 'Shopping at a Stationery & Cafe Corner',
        setting: 'Hana is buying school supplies and a drink.',
        lines: [
          {
            speaker: 'ハナ (Hana)',
            japanese: 'すみません、このノートを二冊と、赤いペンを一本ください。',
            romaji: 'Sumimasen, kono nooto o nisatsu to, akai pen o ippon kudasai.',
            english: 'Excuse me, two of these notebooks and one red pen, please.'
          },
          {
            speaker: '店員 (Clerk)',
            japanese: 'はい、ノートが二冊とペンが一本ですね。袋は要りますか。',
            romaji: 'Hai, nooto ga nisatsu to pen ga ippon desu ne. Fukuro wa irimasu ka.',
            english: 'Yes, two notebooks and one pen. Do you need a bag?'
          },
          {
            speaker: 'ハナ (Hana)',
            japanese: 'はい、一枚お願いします。あ、あとコーヒーを二杯ください。',
            romaji: 'Hai, ichimai onegai shimasu. A, ato koohii o nihai kudasai.',
            english: 'Yes, one (bag), please. Oh, and two cups of coffee, please.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Pick the Right Counter',
        instructions: 'Choose the natural counter for each item.',
        exercises: [
          {
            prompt: 'Count 3 umbrellas (long, thin objects):',
            sentenceWithBlank: '玄関にかさが＿＿＿あります。',
            options: ['三本（さんぼん）', '三枚（さんまい）', '三冊（さんさつ）', '三匹（さんびき）'],
            answer: '三本（さんぼん）',
            explanation: 'Umbrellas are long and cylindrical, so they use 本, which voices to さんぼん on 3.'
          },
          {
            prompt: 'Count 2 people:',
            sentenceWithBlank: '部屋に学生が＿＿＿います。',
            options: ['ににん', 'ふたり', 'ふたつ', 'にめい'],
            answer: 'ふたり',
            explanation: '1 person is ひとり and 2 people is ふたり.'
          },
          {
            prompt: 'Count 4 T-shirts (flat items):',
            sentenceWithBlank: 'Tシャツを＿＿＿買いました。',
            options: ['四枚（よんまい）', '四本（よんほん）', '四冊（よんさつ）', '四足（よんそく）'],
            answer: '四枚（よんまい）',
            explanation: 'Shirts, paper, and plates are flat, so they use 枚 (まい).'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Assemble Counter Sentences',
        instructions: 'Put the tiles in order to form a natural sentence.',
        exercises: [
          {
            englishPrompt: 'I drank three cups of tea today.',
            tiles: ['今日は', 'お茶を', '三杯', '飲みました'],
            correctSentence: '今日はお茶を三杯飲みました',
            romaji: 'Kyou wa ocha o sanbai nomimashita',
            explanation: 'Place 三杯 (sanbai) right after お茶を and before 飲みました.'
          },
          {
            englishPrompt: 'There is one dog and two cats in the garden.',
            tiles: ['庭に', '犬が一匹と', '猫が二匹', 'います'],
            correctSentence: '庭に犬が一匹と猫が二匹います',
            romaji: 'Niwa ni inu ga ippiki to neko ga nihiki imasu',
            explanation: 'Small animals use 匹 (いっぴき for 1, にひき for 2) with います.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'How do you read 一本 ("one long object")?',
        audioText: 'いっぽん',
        options: [
          { label: 'いっぽん (ippon)', isCorrect: true },
          { label: 'いちほん (ichihon)', isCorrect: false },
          { label: 'いっぼん (ibbon)', isCorrect: false }
        ],
        gentleTip: '1 + 本 blends into いっぽん (ippon), and 3 + 本 voices into さんぼん (sanbon).'
      },
      {
        prompt: 'Which counter is used for books and magazines?',
        audioText: '二冊',
        options: [
          { label: '〜冊 (さつ)', isCorrect: true },
          { label: '〜枚 (まい)', isCorrect: false },
          { label: '〜足 (そく)', isCorrect: false }
        ],
        gentleTip: '〜冊 counts bound books and notebooks; 〜枚 counts flat sheets; 〜足 counts pairs of shoes.'
      },
      {
        prompt: 'How do you say "four people"?',
        audioText: 'よにん',
        options: [
          { label: 'よにん (yonin)', isCorrect: true },
          { label: 'よんにん (yonnin)', isCorrect: false },
          { label: 'しにん (shinin)', isCorrect: false }
        ],
        gentleTip: '4 people is always よにん (yonin)—dropping the "n" of よん!'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 297
  // =========================================================================
  {
    id: 'vol2-ch297',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 297,
    title: 'Deep Dive: How Kanji Evolved from Pictures to Modern Characters (On vs. Kun Explained)',
    subtitle: 'See the ancient drawings inside kanji—and learn the golden rule for knowing which reading to use.',
    tag: 'Kanji',
    pages: [
      {
        kind: 'concept',
        heading: 'From Ancient Pictures to Dual-Reading Superstars',
        body: [
          'Kanji can look intimidating when you see a page full of intricate strokes, but every single kanji started its life over 3,000 years ago as a simple, recognizable sketch! Ancient scribes carved drawings of mountains (山), rivers (川), the sun (日), the moon (月), and trees (木) onto tortoise shells and ox bones. Over centuries of writing with ink brushes, curved lines straightened into crisp strokes—yet if you squint just a little, the original picture is still smiling right back at you.',
          'Not everything can be drawn as a single object, so kanji evolved four clever ways to build meaning. (1) Pictographs are direct sketches like 山 (mountain) and 木 (tree). (2) Simple ideographs point to abstract ideas, like 上 (up, a dot above a line) and 下 (down, a dot below a line). (3) Compound ideographs combine two pictures to tell a mini-story: put a person 人 next to a tree 木 and you get 休 ("rest," leaning against a tree)! Put the sun 日 next to the moon 月 and you get 明 ("bright")!',
          '(4) Phono-semantic compounds make up over 80% of all kanji: one half gives a meaning hint (called the radical, like 氵 "water" or 亻 "person"), and the other half gives a sound hint! Once you spot these building blocks, kanji stop being random squiggles and start feeling like Lego bricks.',
          'Now for the #1 question every beginner asks: "Why does one kanji have two (or more!) completely different readings?" Here is the fascinating history. Long ago, Japan had a rich spoken language—words like yama (mountain), kawa (river), and hi (sun)—but NO writing system. When Japan imported kanji from China, it imported TWO things at once: the Chinese character AND the Chinese pronunciation!',
          'So Japanese kept its native spoken word as the Kun’yomi (くんよみ, meaning reading)—like 山 = yama—AND kept the borrowed Chinese sound as the On’yomi (おんよみ, sound reading)—like 山 = SAN. Here is the golden rule of thumb: when a kanji stands ALONE (or has hiragana sticking out, called okurigana, like 食べる or 高い), use the native Kun’yomi! When two or more kanji team up in a compound word (like 富士山 Fuji-san, or 火山 ka-zan "volcano"), use the On’yomi!'
        ],
        comparison: {
          leftLabel: 'Kun’yomi (Native Japanese Word)',
          leftText: 'Used when kanji stands ALONE or has hiragana attached:\n山 (やま, yama) = mountain\n水 (みず, mizu) = water\n食べる (た・べる, taberu) = to eat',
          rightLabel: 'On’yomi (Chinese-Borrowed Sound)',
          rightText: 'Used when kanji combine into COMPOUNDS:\n火山 (かざん, kazan) = volcano\n水曜日 (すいようび, suiyoubi) = Wednesday\n食事 (しょくじ, shokuji) = meal'
        },
        takeaway: 'Kanji grew from pictures and meaningful combinations. Use Kun’yomi when a kanji stands alone (or with hiragana), and On’yomi when kanji team up in compounds.'
      },
      {
        kind: 'items',
        heading: 'Eight Visual Kanji: Picture → Kun’yomi → On’yomi',
        intro: 'See the picture inside each character, then compare its solo reading with its compound reading.',
        itemType: 'kanji',
        items: [
          {
            id: 'kj-1',
            japanese: '山',
            romaji: 'Kun: やま | On: サン',
            english: 'mountain',
            whyAndHow: 'Picture of three mountain peaks! Alone: 山 (やま). Compound: 富士山 (ふじさん, Mt. Fuji).',
            audioText: 'やま、ふじさん'
          },
          {
            id: 'kj-2',
            japanese: '川',
            romaji: 'Kun: かわ | On: セン',
            english: 'river',
            whyAndHow: 'Picture of three flowing streams of water! Alone: 川 (かわ).',
            audioText: 'かわ'
          },
          {
            id: 'kj-3',
            japanese: '木',
            romaji: 'Kun: き | On: モク・ボク',
            english: 'tree / wood',
            whyAndHow: 'Picture of a trunk with branches and roots! Alone: 木 (き). Compound: 木曜日 (もくようび, Thursday).',
            audioText: 'き、もくようび'
          },
          {
            id: 'kj-4',
            japanese: '林',
            romaji: 'Kun: はやし | On: リン',
            english: 'woods / grove',
            whyAndHow: 'Two trees side by side = a small woods! Alone: 林 (はやし).',
            audioText: 'はやし'
          },
          {
            id: 'kj-5',
            japanese: '森',
            romaji: 'Kun: もり | On: シン',
            english: 'dense forest',
            whyAndHow: 'Three trees stacked together = a deep forest! Alone: 森 (もり).',
            audioText: 'もり'
          },
          {
            id: 'kj-6',
            japanese: '日',
            romaji: 'Kun: ひ・か | On: ニチ・ジツ',
            english: 'sun / day',
            whyAndHow: 'Originally a circle with a dot in the center! Alone: 日 (ひ). Compound: 日本 (にほん, Japan), 日曜日 (にちようび).',
            audioText: 'ひ、にほん、にちようび'
          },
          {
            id: 'kj-7',
            japanese: '月',
            romaji: 'Kun: つき | On: ゲツ・ガツ',
            english: 'moon / month',
            whyAndHow: 'Picture of a crescent moon! Alone: 月 (つき). Compound: 月曜日 (げつようび), 一月 (いちがつ).',
            audioText: 'つき、げつようび'
          },
          {
            id: 'kj-8',
            japanese: '明',
            romaji: 'Kun: あか(るい) | On: メイ',
            english: 'bright / clear',
            whyAndHow: 'Sun (日) + Moon (月) shining together = bright! With hiragana: 明るい (あかるい). Compound: 明日 (あした, special) / 説明 (せつめい).',
            audioText: 'あかるい、せつめい'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Predicting Readings Using the Golden Rule',
        formula: 'Solo Kanji / Kanji + Hiragana → Kun’yomi | Kanji + Kanji → On’yomi',
        formulaMeaning: 'Spot the word shape to guess the right reading',
        whyItWorks: 'Even when you meet a new compound word, recognizing whether it is a solo kanji or a kanji team tells you which reading family to reach for.',
        examples: [
          {
            japanese: '高い山',
            romaji: 'takai yama',
            english: 'a tall mountain',
            breakdown: '山 stands alone → Kun’yomi やま (yama)'
          },
          {
            japanese: '火山',
            romaji: 'kazan',
            english: 'volcano (fire + mountain)',
            breakdown: '火 + 山 compound → On’yomi カ + ザン (kazan)'
          },
          {
            japanese: '明るい部屋',
            romaji: 'akarui heya',
            english: 'a bright room',
            breakdown: '明 has hiragana るい attached → Kun’yomi あかるい'
          },
          {
            japanese: '水曜日',
            romaji: 'suiyoubi',
            english: 'Wednesday (water + day)',
            breakdown: 'Three-kanji compound → On’yomi スイ + ヨウ + ビ'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Short Reading: A Walk in the Forest',
        title: '森のさんぽ (A Walk in the Forest)',
        paragraphs: [
          {
            japanese: '日曜日、天気はとても明るいです。私は友だちと山の森へさんぽに行きました。',
            romaji: 'Nichiyoubi, tenki wa totemo akarui desu. Watashi wa tomodachi to yama no mori e sanpo ni ikimashita.',
            english: 'On Sunday, the weather is very bright. I went for a walk to the mountain forest with my friend.'
          },
          {
            japanese: '森の中には大きい木がたくさんあります。きれいな川のそばで休みました。',
            romaji: 'Mori no naka ni wa ookii ki ga takusan arimasu. Kirei na kawa no soba de yasumimashita.',
            english: 'Inside the forest, there are many big trees. We rested beside a clean river.'
          }
        ],
        questions: [
          {
            question: 'How is 山 read in 山の森?',
            options: ['やま (yama)', 'さん (san)', 'ざん (zan)'],
            answer: 'やま (yama)'
          },
          {
            question: 'Where did they rest?',
            options: ['Beside a clean river (きれいな川のそば)', 'Inside a cafe', 'At the train station'],
            answer: 'Beside a clean river (きれいな川のそば)'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'On’yomi vs. Kun’yomi Practice',
        instructions: 'Choose the reading that fits the kanji’s position.',
        exercises: [
          {
            prompt: 'Read 木 in 木曜日 (Thursday):',
            sentenceWithBlank: '＿＿＿にテストがあります。',
            options: ['きようび', 'もくようび', 'ぼくようび', 'はやしようび'],
            answer: 'もくようび',
            explanation: '木曜日 is a kanji compound, so 木 uses its On’yomi もく → もくようび.'
          },
          {
            prompt: 'Read 木 when it stands alone:',
            sentenceWithBlank: '公園に大きい＿＿＿があります。',
            options: ['もく', 'き', 'ぼく', 'もり'],
            answer: 'き',
            explanation: 'Standing alone, 木 uses its native Kun’yomi き.'
          },
          {
            prompt: 'Which kanji means "rest" (a person leaning against a tree)?',
            sentenceWithBlank: 'いすに座って＿＿＿ましょう。',
            options: ['休み', '森み', '明み', '川み'],
            answer: '休み',
            explanation: '休 combines 亻 (person) + 木 (tree) to mean "rest" (やすみ).'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build Kanji Sentences',
        instructions: 'Arrange the tiles to form a natural sentence.',
        exercises: [
          {
            englishPrompt: 'I saw a bright moon in the sky.',
            tiles: ['空に', '明るい', '月を', '見ました'],
            correctSentence: '空に明るい月を見ました',
            romaji: 'Sora ni akarui tsuki o mimashita',
            explanation: '明 + るい = 明るい (akarui), and 月 alone = つき (tsuki).'
          },
          {
            englishPrompt: 'Mt. Fuji is a famous mountain in Japan.',
            tiles: ['富士山は', '日本の', '有名な', '山です'],
            correctSentence: '富士山は日本の有名な山です',
            romaji: 'Fujisan wa nihon no yuumei na yama desu',
            explanation: 'In 富士山, 山 uses On’yomi (さん); standing alone as 山です, it uses Kun’yomi (やま).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'When do you usually use a kanji’s Kun’yomi (native Japanese reading)?',
        audioText: 'やま、かわ、き',
        options: [
          { label: 'When the kanji stands alone or has hiragana attached', isCorrect: true },
          { label: 'Only in three-kanji compound words', isCorrect: false },
          { label: 'Only on weekends', isCorrect: false }
        ],
        gentleTip: 'Solo kanji (山, 木) and kanji + hiragana (明るい, 食べる) almost always use Kun’yomi.'
      },
      {
        prompt: 'What picture is inside the kanji 明 ("bright")?',
        audioText: 'あかるい',
        options: [
          { label: 'The sun (日) and the moon (月) together', isCorrect: true },
          { label: 'Three trees stacked together', isCorrect: false },
          { label: 'A person leaning on a tree', isCorrect: false }
        ],
        gentleTip: 'Sun (日) + Moon (月) = 明 ("bright"). Three trees is 森 ("forest"), and person + tree is 休 ("rest").'
      },
      {
        prompt: 'How is 月 read in 一月 ("January")?',
        audioText: 'いちがつ',
        options: [
          { label: 'がつ (gatsu)', isCorrect: true },
          { label: 'つき (tsuki)', isCorrect: false },
          { label: 'ひ (hi)', isCorrect: false }
        ],
        gentleTip: 'In month names (一月, 二月...), 月 uses its On’yomi がつ!'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 298
  // =========================================================================
  {
    id: 'vol2-ch298',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 298,
    title: 'Deep Dive: Common N5 Mistakes That Trip Up Even Careful Learners',
    subtitle: 'Spot and fix the six classic beginner traps—from particle mix-ups to overusing あなた.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Shining a Friendly Spotlight on the 6 Classic Traps',
        body: [
          'Making mistakes is a normal, healthy part of learning any language—in fact, catching the same few sneaky traps early saves you months of frustration later! After teaching thousands of beginners, teachers notice the exact same six mistakes popping up in diaries and conversations. Let us walk through each one warmly so you can sidestep them with confidence.',
          'Trap #1: Using を instead of が with わかります ("understand"), 好きです ("like"), and あります/います ("have/exist"). In English, "I understand Japanese" has a direct object, so learners naturally want to say 日本語をわかります. In Japanese, however, わかる means "is understandable to me," and 好き means "is likable to me"—so the thing you understand or like is actually the grammatical subject marked with が! Always say 日本語がわかります and 猫が好きです.',
          'Trap #2: Mixing up に and で for events versus places. Remember: if an event like a party, concert, or class TAKES PLACE somewhere, that location uses で (学校でパーティーがあります = There is a party at school), because an event is an action/happening! By contrast, static objects and people existing in a room use に (部屋にテレビがあります).',
          'Trap #3: Saying いいじゃない or いいでした for いい ("good"), or treating きれい as an い-adjective. Keep that golden rule pinned to your wall: いい always conjugates from よ- (よくない, よかった), and きれい / ゆうめい are な-adjectives (きれいな花, きれいじゃありません).',
          'Trap #4 & #5: Forgetting that 出る ("to leave/exit") uses を—NOT から—when you step out of a place (部屋を出る = leave the room, 電車を降りる = get off the train), AND forgetting that noun+する verbs like 勉強する ("to study") only take ONE を! Never say 日本語を勉強をします; say either 日本語を勉強します OR 日本語の勉強をします. Finally, Trap #6: overusing あなた ("you")! In Japanese, calling someone あなた to their face can sound distant or overly intimate (like "darling"). Instead, use the person’s name + さん (田中さん), or simply leave out "you" completely when context makes it obvious!'
        ],
        comparison: {
          leftLabel: 'Classic Mistake (×)',
          leftText: '× 日本語をわかります。\n× いいくなかったです。\n× 日本語を勉強をします。\n× あなたは元気ですか。',
          rightLabel: 'Natural Japanese (○)',
          rightText: '○ 日本語がわかります。\n○ よくなかったです。\n○ 日本語を勉強します。\n○ 田中さんは元気ですか。'
        },
        takeaway: 'Use が with わかります/好きです/あります, use で for event locations, use を with 出る/降りる, avoid double を with する-verbs, and call people by name + さん instead of あなた.'
      },
      {
        kind: 'items',
        heading: 'Eight "Trap vs. Natural Fix" Pairs',
        intro: 'Keep these clean fixes handy whenever you write or speak Japanese.',
        itemType: 'vocab',
        items: [
          {
            id: 'mk-1',
            japanese: '日本語がわかります',
            romaji: 'Nihongo ga wakarimasu',
            english: 'I understand Japanese (use が, not を)',
            whyAndHow: 'わかります, できます, 好きです, 上手です, and あります all take が.',
            audioText: '日本語がわかります'
          },
          {
            id: 'mk-2',
            japanese: 'うちを出ます',
            romaji: 'uchi o demasu',
            english: 'leave home (use を, not に)',
            whyAndHow: 'Exiting a space (出る) or getting off a vehicle (降りる) marks the exit point with を.',
            audioText: 'うちを出ます'
          },
          {
            id: 'mk-3',
            japanese: '電車に乗ります',
            romaji: 'densha ni norimasu',
            english: 'get on a train (use に, not を)',
            whyAndHow: '乗る (get on) and 入る (enter) mark the destination you step into with に!',
            audioText: '電車に乗ります'
          },
          {
            id: 'mk-4',
            japanese: 'よくなかったです',
            romaji: 'yokunakatta desu',
            english: 'was not good (not いいくなかった)',
            whyAndHow: 'いい always reverts to よ- before any ending.',
            audioText: 'よくなかったです'
          },
          {
            id: 'mk-5',
            japanese: 'きれいな町',
            romaji: 'kirei na machi',
            english: 'a pretty/clean town (use な)',
            whyAndHow: 'きれい and ゆうめい are な-adjectives, never い-adjectives.',
            audioText: 'きれいな町'
          },
          {
            id: 'mk-6',
            japanese: '公園でパーティーがあります',
            romaji: 'kouen de paatii ga arimasu',
            english: 'There is a party at the park (use で)',
            whyAndHow: 'Events happen on a stage, so event locations take で even with あります!',
            audioText: '公園でパーティーがあります'
          },
          {
            id: 'mk-7',
            japanese: '漢字を勉強します',
            romaji: 'kanji o benkyou shimasu',
            english: 'study kanji (only one を)',
            whyAndHow: 'Treat 勉強します as one glued verb, or link nouns with の: 漢字の勉強をします.',
            audioText: '漢字を勉強します'
          },
          {
            id: 'mk-8',
            japanese: 'ケンさんはどうですか',
            romaji: 'Ken-san wa dou desu ka',
            english: 'How about you, Ken? (use Name + さん)',
            whyAndHow: 'Avoid あなた; use the listener’s name + さん or omit it!',
            audioText: 'ケンさんはどうですか'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Why Japanese Speakers Avoid Saying あなた ("You")',
        tipTitle: 'Names + さん Feel Warm; Pronouns Feel Distant',
        body: [
          'In English, we say "you" dozens of times in a five-minute chat—"Do you like coffee? Where do you live? What do you think?" If you translate every English "you" into あなた in Japanese, native speakers will feel a chilly wall between you, or wonder if you are speaking like a stern teacher or an old married couple!',
          'Instead, Japanese handles "you" in two warm ways: either you drop it completely when looking at the person (コーヒーが好きですか = "Do [you] like coffee?"), or you use their name + さん (田中さんはコーヒーが好きですか). Using someone’s name shows personal warmth and attentiveness—it is one of the fastest ways to sound naturally polite in Japanese.'
        ],
        commonMistake: {
          wrong: '× あなたは明日何をしますか。',
          right: '○ （さとうさんは）明日何をしますか。',
          why: 'Using the person’s name + さん (or omitting it in a 1-on-1 chat) sounds natural and friendly.'
        }
      },
      {
        kind: 'dialogue',
        heading: 'A Friendly Tutor Checking a Student’s Diary',
        setting: 'Aoi-sensei is gently reviewing Leo’s short Japanese diary entry.',
        lines: [
          {
            speaker: 'レオ (Leo)',
            japanese: '先生、私の日記を見てください。「昨日はいい天気でした。友だちと日本語を勉強をしました。」',
            romaji: 'Sensei, watashi no nikki o mite kudasai. "Kinou wa ii tenki deshita. Tomodachi to nihongo o benkyou o shimashita."',
            english: 'Teacher, please look at my diary. "Yesterday was good weather. I studied Japanese with my friend."'
          },
          {
            speaker: 'あおい先生 (Aoi)',
            japanese: 'すごく上手ですよ！一つだけ、「日本語を勉強しました」にすると、もっと自然ですよ。',
            romaji: 'Sugoku jouzu desu yo! Hitotsu dake, "Nihongo o benkyou shimashita" ni suru to, motto shizen desu yo.',
            english: 'It is very good! Just one thing: if you make it "nihongo o benkyou shimashita," it is even more natural.'
          },
          {
            speaker: 'レオ (Leo)',
            japanese: 'あ、をが二つありましたね！気をつけます。あ、先生はコーヒーが好きですか。',
            romaji: 'A, o ga futatsu arimashita ne! Ki o tsukemasu. A, sensei wa koohii ga suki desu ka.',
            english: 'Oh, there were two "o"s! I will be careful. Oh, do you like coffee, Teacher?'
          },
          {
            speaker: 'あおい先生 (Aoi)',
            japanese: 'はい、大好きです！「先生は」と呼んでくれて、とても自然ですね。',
            romaji: 'Hai, daisuki desu! "Sensei wa" to yonde kurete, totemo shizen desu ne.',
            english: 'Yes, I love it! Calling me "Sensei" instead of "anata" is very natural too!'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Spot and Fix the Trap',
        instructions: 'Choose the natural, mistake-free option for each sentence.',
        exercises: [
          {
            prompt: 'Fix: "I understand hiragana":',
            sentenceWithBlank: '私はひらがな＿＿＿わかります。',
            options: ['を', 'が', 'に', 'で'],
            answer: 'が',
            explanation: 'わかります always marks what you understand with が.'
          },
          {
            prompt: 'Fix: "I get off the bus at the station":',
            sentenceWithBlank: '駅でバス＿＿＿降ります。',
            options: ['に', 'を', 'へ', 'で'],
            answer: 'を',
            explanation: '降りる (to get off) marks the vehicle you exit with を.'
          },
          {
            prompt: 'Fix: "There is a festival at the shrine tomorrow":',
            sentenceWithBlank: '明日、神社＿＿＿お祭りがあります。',
            options: ['に', 'で', 'を', 'へ'],
            answer: 'で',
            explanation: 'An event (お祭り) taking place at a location uses で.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build Mistake-Free Sentences',
        instructions: 'Arrange the tiles into natural Japanese.',
        exercises: [
          {
            englishPrompt: 'I leave home at 8:00 and get on the train.',
            tiles: ['八時に', '家を出て、', '電車に', '乗ります'],
            correctSentence: '八時に家を出て、電車に乗ります',
            romaji: 'Hachiji ni ie o dete, densha ni norimasu',
            explanation: '出る (leave) takes を (家を出て), while 乗る (board) takes に (電車に乗ります).'
          },
          {
            englishPrompt: 'I like Japanese music very much.',
            tiles: ['私は', '日本の音楽が', 'とても', '好きです'],
            correctSentence: '私は日本の音楽がとても好きです',
            romaji: 'Watashi wa nihon no ongaku ga totemo suki desu',
            explanation: '好きです marks the liked thing with が.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which particle is correct with わかります ("understand")?',
        audioText: '英語がわかります',
        options: [
          { label: 'が (e.g., 英語がわかります)', isCorrect: true },
          { label: 'を (e.g., 英語をわかります)', isCorrect: false },
          { label: 'で (e.g., 英語でわかります)', isCorrect: false }
        ],
        gentleTip: 'わかります takes が, never を!'
      },
      {
        prompt: 'Which sentence is natural when talking to your coworker Sato-san?',
        audioText: '佐藤さんは日曜日に何をしますか',
        options: [
          { label: '佐藤さんは日曜日に何をしますか。', isCorrect: true },
          { label: 'あなたは日曜日に何をしますか。', isCorrect: false },
          { label: 'きみは日曜日に何をしますか。', isCorrect: false }
        ],
        gentleTip: 'Using Name + さん (or omitting it) is warm and natural; avoid あなた.'
      },
      {
        prompt: 'Which particle marks the vehicle you get OFF (降りる)?',
        audioText: '電車を降ります',
        options: [
          { label: 'を (電車を降ります)', isCorrect: true },
          { label: 'に (電車に降ります)', isCorrect: false },
          { label: 'へ (電車へ降ります)', isCorrect: false }
        ],
        gentleTip: 'You get ON with に (電車に乗る) and get OFF with を (電車を降りる).'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 299
  // =========================================================================
  {
    id: 'vol2-ch299',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 299,
    title: 'Deep Dive: Reading Real Japanese Menus, Receipts & Train Signs',
    subtitle: 'Step out of the textbook and decode real-world Japanese signs, prices, and station boards.',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'How Real-World Japanese Text Differs from Textbooks',
        body: [
          'The first time you walk into a Japanese cafe or train station, you might blink and think, "Wait—there are no spaces, half the words are in katakana, and some kanji look super compact!" Real-world Japanese loves efficiency. Instead of writing long polite sentences on signs and receipts, it packs big meaning into short two- or three-kanji tags.',
          'On menus, look out for three superstar words: 定食 (ていしょく, set meal—usually rice, miso soup, main dish, and pickles), 単品 (たんぴん, single item à la carte), and 飲み放題 (のみほうだい, all-you-can-drink). You will also see sizes written in English letters (S・M・L) or kanji: 小 (しょう, small), 中 (ちゅう, medium), 大 (だい, large).',
          'On receipts, your eyes should jump straight to four key kanji pairs: 円 (えん, yen), 税込 (ぜいこみ, tax included), 合計 (ごうけい, total), and お釣り (おつり, change). Many stores show both the pre-tax price and the 税込 price in parentheses, so spotting 税込 tells you the exact amount you will pay at the register!',
          'At train stations, signs follow a clean, predictable anatomy. You will see the line name (〜線, sen), the platform number (〜番線, bansen), the train type—各駅停車 (かくえきていしゃ, local, stops at every station) vs. 急行 (きゅうこう, express)—and the destination marked with 行 (ゆき, bound for).',
          'Finally, do not panic if you see vertical writing (縦書き, tategaki) on traditional restaurant menus, where columns read from top to bottom and right to left! Take a breath, spot the katakana loanwords and the kanji numbers + 円, and you will realize you can read far more real Japanese than you ever imagined.'
        ],
        comparison: {
          leftLabel: 'Menu & Receipt Words',
          leftText: '定食 (ていしょく) = set meal\n税込 (ぜいこみ) = tax included\n合計 (ごうけい) = total\nお釣り (おつり) = change',
          rightLabel: 'Train Station Words',
          rightText: '〜駅 (えき) = station\n〜番線 (ばんせん) = track / platform #\n〜行 (ゆき) = bound for ...\n出口 (でぐち) / 入口 (いりぐち) = exit / entrance'
        },
        takeaway: 'Real-world Japanese packs meaning into compact kanji tags like 税込 (tax included), 合計 (total), 〜番線 (platform), and 〜行 (bound for).'
      },
      {
        kind: 'items',
        heading: 'Eight Essential Real-World Sign & Receipt Words',
        intro: 'Memorize these eight high-frequency tags and you can navigate cafes, shops, and trains in Japan.',
        itemType: 'kanji',
        items: [
          {
            id: 'rw-1',
            japanese: '税込（ぜいこみ）',
            romaji: 'zeikomi',
            english: 'tax included',
            whyAndHow: '税 (tax) + 込 (included). Shows the final price you actually pay.',
            audioText: 'ぜいこみ'
          },
          {
            id: 'rw-2',
            japanese: '合計（ごうけい）',
            romaji: 'goukei',
            english: 'total amount',
            whyAndHow: 'Look for 合計 near the bottom of every receipt right before the yen amount.',
            audioText: 'ごうけい'
          },
          {
            id: 'rw-3',
            japanese: '定食（ていしょく）',
            romaji: 'teishoku',
            english: 'set meal',
            whyAndHow: 'A balanced Japanese meal tray: main dish + rice + miso soup + pickles.',
            audioText: 'ていしょく'
          },
          {
            id: 'rw-4',
            japanese: '営業時間（えいぎょうじかん）',
            romaji: 'eigyou jikan',
            english: 'business hours',
            whyAndHow: 'Posted on every shop door, usually followed by times like 10:00〜21:00.',
            audioText: 'えいぎょうじかん'
          },
          {
            id: 'rw-5',
            japanese: '〜番線（ばんせん）',
            romaji: '...bansen',
            english: 'track / platform number',
            whyAndHow: '3番線 = Platform 3. Follow the arrows!',
            audioText: 'さんばんせん'
          },
          {
            id: 'rw-6',
            japanese: '〜行（ゆき）',
            romaji: '...yuki',
            english: 'bound for ...',
            whyAndHow: 'Appears after the final destination on trains: 新宿行 = Bound for Shinjuku.',
            audioText: 'しんじゅくゆき'
          },
          {
            id: 'rw-7',
            japanese: '出口（でぐち）',
            romaji: 'deguchi',
            english: 'exit',
            whyAndHow: '出 (exit) + 口 (mouth/opening). Often paired with 北口 (North Exit) or 南口 (South Exit).',
            audioText: 'でぐち'
          },
          {
            id: 'rw-8',
            japanese: '入口（いりぐち）',
            romaji: 'iriguchi',
            english: 'entrance',
            whyAndHow: '入 (enter) + 口 (opening). Notice how 入 changes from はいる to いり in this compound!',
            audioText: 'いりぐち'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Ordering Lunch at a Teishoku Diner',
        setting: 'Kenji and Maya are looking at a lunch menu.',
        lines: [
          {
            speaker: 'マヤ (Maya)',
            japanese: 'あ、からあげ定食は税込で九百円ですよ。安いですね！',
            romaji: 'A, karaage teishoku wa zeikomi de kyuuhyaku-en desu yo. Yasui desu ne!',
            english: 'Oh, the fried chicken set meal is 900 yen with tax included. That is cheap!'
          },
          {
            speaker: 'ケンジ (Kenji)',
            japanese: 'ほんとうだ。ぼくはカレーライスにします。大盛りもできますか。',
            romaji: 'Hontou da. Boku wa kareeraisu ni shimasu. Oomori mo dekimasu ka.',
            english: 'You are right. I will have curry rice. Can we get a large portion too?'
          },
          {
            speaker: '店員 (Clerk)',
            japanese: 'はい、大盛りはプラス百円です。お飲み物はいかがですか。',
            romaji: 'Hai, oomori wa purasu hyaku-en desu. Onomimono wa ikaga desu ka.',
            english: 'Yes, a large portion is plus 100 yen. Would you like anything to drink?'
          },
          {
            speaker: 'マヤ (Maya)',
            japanese: 'お水だけで大丈夫です。ありがとうございます！',
            romaji: 'Omizu dake de daijoubu desu. Arigatou gozaimasu!',
            english: 'Just water is fine. Thank you!'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Reading a Real-Style Receipt & Train Notice',
        title: 'カフェのレシートと電車のお知らせ (Cafe Receipt & Train Notice)',
        paragraphs: [
          {
            japanese: '【さくらカフェ】ホットコーヒー 450円 / チーズケーキ 500円 / 合計（税込） 950円 / お預かり 1,000円 / お釣り 50円',
            romaji: '[Sakura Kafe] Hotto koohii 450-en / Chiizukeeki 500-en / Goukei (zeikomi) 950-en / Oazukari 1,000-en / Otsuri 50-en',
            english: '[Sakura Cafe] Hot coffee 450 yen / Cheesecake 500 yen / Total (tax included) 950 yen / Paid 1,000 yen / Change 50 yen'
          },
          {
            japanese: '【JR山手線のお知らせ】東京行の電車は3番線から出ます。出口は左です。',
            romaji: '[JR Yamanote-sen no oshirase] Toukyou-yuki no densha wa san-bansen kara demasu. Deguchi wa hidari desu.',
            english: '[JR Yamanote Line Notice] The train bound for Tokyo departs from Platform 3. The exit is on the left.'
          }
        ],
        questions: [
          {
            question: 'How much change (お釣り) did the customer receive at Sakura Cafe?',
            options: ['50 yen (50円)', '950 yen (950円)', '1,000 yen (1,000円)'],
            answer: '50 yen (50円)'
          },
          {
            question: 'Which platform does the train bound for Tokyo leave from?',
            options: ['Platform 3 (3番線)', 'Platform 1 (1番線)', 'Platform 5 (5番線)'],
            answer: 'Platform 3 (3番線)'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Decode Signs & Receipts',
        instructions: 'Choose the right real-world Japanese term for each situation.',
        exercises: [
          {
            prompt: 'You want to know if tax is already in the price:',
            sentenceWithBlank: 'この値段は＿＿＿ですか。',
            options: ['税込', '出口', '番線', '定休'],
            answer: '税込',
            explanation: '税込 (zeikomi) means "tax included."'
          },
          {
            prompt: 'You are looking for the way OUT of the station:',
            sentenceWithBlank: 'すみません、北＿＿＿はどこですか。',
            options: ['入口', '出口', '番線', '合計'],
            answer: '出口',
            explanation: '出口 (deguchi) means "exit" (北出口 / 北口 = North Exit).'
          },
          {
            prompt: 'You want to check which platform your train leaves from:',
            sentenceWithBlank: '京都行の電車は何＿＿＿ですか。',
            options: ['番線', '合計', '定食', '税込'],
            answer: '番線',
            explanation: '何番線 (nanbansen) asks "which platform/track number?"'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Order Real-World Japanese Sentences',
        instructions: 'Arrange the tiles to form a natural sentence.',
        exercises: [
          {
            englishPrompt: 'The train bound for Osaka leaves from Platform 2.',
            tiles: ['大阪行の', '電車は', '二番線から', '出ます'],
            correctSentence: '大阪行の電車は二番線から出ます',
            romaji: 'Oosaka-yuki no densha wa nibansen kara demasu',
            explanation: 'Destination + 行の電車 marks "the train bound for Osaka," and から marks the departing platform.'
          },
          {
            englishPrompt: 'The total with tax included is 1,200 yen.',
            tiles: ['合計は', '税込で', '千二百円', 'です'],
            correctSentence: '合計は税込で千二百円です',
            romaji: 'Goukei wa zeikomi de sen-nihyaku-en desu',
            explanation: '合計は (the total) + 税込で (with tax included) + 千二百円です.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What does 税込 (ぜいこみ) mean on a Japanese price tag?',
        audioText: 'ぜいこみ',
        options: [
          { label: 'Tax included', isCorrect: true },
          { label: 'Half price', isCorrect: false },
          { label: 'Sold out', isCorrect: false }
        ],
        gentleTip: '税 (tax) + 込 (included) = 税込 (zeikomi).'
      },
      {
        prompt: 'On a train sign, what does 新宿行 (しんじゅくゆき) tell you?',
        audioText: 'しんじゅくゆき',
        options: [
          { label: 'The train is bound for Shinjuku', isCorrect: true },
          { label: 'The train just left Shinjuku', isCorrect: false },
          { label: 'Shinjuku Station is closed', isCorrect: false }
        ],
        gentleTip: '〜行 (ゆき) means "bound for ..."'
      },
      {
        prompt: 'What is a 定食 (ていしょく) on a restaurant menu?',
        audioText: 'ていしょく',
        options: [
          { label: 'A complete set meal (main dish, rice, soup, pickles)', isCorrect: true },
          { label: 'A dessert menu', isCorrect: false },
          { label: 'A drink-only ticket', isCorrect: false }
        ],
        gentleTip: '定食 is Japan’s classic balanced set meal!'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 300
  // =========================================================================
  {
    id: 'vol2-ch300',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 300,
    title: 'Volume 2 Complete N5 Mastery Essay & Workbook',
    subtitle: 'Celebrate everything you have learned—and weave katakana, verbs, adjectives, particles, counters, and kanji into one joyful story.',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'Look How Far You Have Come: Your Complete N5 Toolkit',
        body: [
          'Take a moment to look back at everything you have mastered in Volume 2! When you started, katakana looked like sharp geometric puzzles, verbs seemed mysterious, and particles felt like tiny invisible hurdles. Today, you understand the sound-mapping logic behind every English loanword, the three verb gearboxes (including those tricky Group 1 lookalikes like 帰る, 知る, 切る, 入る, and 要る), and how the て-form unlocks seven essential everyday patterns.',
          'You now know that adjectives come in three distinct families—い-adjectives that conjugate inside themselves (with いい returning to よ-), な-adjectives that behave like nouns (including きれい and ゆうめい), and の-adjectives that link with の. You also discovered the secret that plain verb forms are not just for casual chats—they power polite clauses like 〜と思います, 〜まえに, 〜ことができます, and 〜たことがあります.',
          'You can tell the difference between an ongoing action (食べています) and a resulting state (住んでいます, 結婚しています, めがねをかけています), count people, animals, books, cups, flat things, and long things with natural rhythm, and see the ancient pictures hiding inside modern kanji.',
          'Best of all, you have learned how real Japanese feels in daily life: softening negatives with あまり〜ない, calling people by name + さん instead of あなた, and reading real cafe receipts and train platform signs with confidence.',
          'In this final chapter of Volume 2, you are going to put EVERY piece of that toolkit together in a warm, full-length N5 mastery essay and review workbook. Read slowly, enjoy the rhythm of the sentences, and feel proud of your foundation—you are ready for real N5 reading and conversation!'
        ],
        comparison: {
          leftLabel: 'Core Grammar Pillars',
          leftText: '• 3 Verb Groups + て-form (7 uses)\n• Plain forms inside polite clauses\n• い / な / の Adjectives\n• Particles を・に・で・へ・と・から・まで・より・しか',
          rightLabel: 'Real-World Literacy',
          rightText: '• Katakana loanword decoding\n• State & wearing verbs (〜ている)\n• Counters (人・匹・枚・本・つ・冊・杯・足)\n• Visual Kanji + Signs & Receipts'
        },
        takeaway: 'Every piece of N5 grammar, vocabulary, katakana, and kanji works together as one harmonious system—and you now hold the keys to all of it.'
      },
      {
        kind: 'builder',
        heading: 'The Master N5 Sentence Weaver',
        formula: '[Time に] [Partner と] [Place で] [Object を] [Verb て]、[Plain Clause + Polite Ending]',
        formulaMeaning: 'Weave rich, multi-part Japanese sentences effortlessly',
        whyItWorks: 'By chaining actions with て-form and tucking plain forms inside polite endings like 〜と思います, you can express full stories in smooth, natural Japanese.',
        examples: [
          {
            japanese: '日曜日に友だちとカフェに行って、コーヒーを二杯飲みました。',
            romaji: 'Nichiyoubi ni tomodachi to kafe ni itte, koohii o nihai nomimashita.',
            english: 'On Sunday, I went to a cafe with my friend and drank two cups of coffee.',
            breakdown: 'Time に + Partner と + Place に + て-form + Counter 二杯 + Past Verb'
          },
          {
            japanese: '新しいメガネをかけている人は私の兄だと思います。',
            romaji: 'Atarashii megane o kakete iru hito wa watashi no ani da to omoimasu.',
            english: 'I think the person wearing new glasses is my older brother.',
            breakdown: 'Wearing state (かけている) + Plain noun clause (兄だ) + と思います'
          },
          {
            japanese: '寝るまえに、日本語の本を少し読むことができます。',
            romaji: 'Neru mae ni, nihongo no hon o sukoshi yomu koto ga dekimasu.',
            english: 'Before sleeping, I can read a Japanese book a little.',
            breakdown: 'Plain 寝る + まえに + Plain 読む + ことができます'
          },
          {
            japanese: '財布に五百円しかありませんから、バスで帰ります。',
            romaji: 'Saifu ni gohyaku-en shika arimasen kara, basu de kaerimasu.',
            english: 'Since I only have 500 yen in my wallet, I will go home by bus.',
            breakdown: 'しか + negative ありません + reason から + バスで + G1 帰ります'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'N5 Mastery Essay: A Sunday in Tokyo',
        title: '東京の日曜日 (A Sunday in Tokyo)',
        paragraphs: [
          {
            japanese: '先週の日曜日、天気がとてもよかったですから、私は友だちのケンさんと上野公園へ行きました。ケンさんは白いシャツを着て、黒い帽子をかぶっていました。家から駅まで歩いて、電車に乗りました。',
            romaji: 'Senshuu no nichiyoubi, tenki ga totemo yokatta desu kara, watashi wa tomodachi no Ken-san to Ueno-kouen e ikimashita. Ken-san wa shiroi shatsu o kite, kuroi boushi o kabutte imashita. Ie kara eki made aruite, densha ni norimashita.',
            english: 'Last Sunday, because the weather was very good, I went to Ueno Park with my friend Ken. Ken was wearing a white shirt and a black hat. We walked from home to the station and got on the train.'
          },
          {
            japanese: '公園はとても静かで、きれいな木や花がたくさんありました。私たちは大きい木の下で休んで、おにぎりを二つと、お茶を二本買いました。おにぎりは本当においしかったです。',
            romaji: 'Kouen wa totemo shizuka de, kirei na ki ya hana ga takusan arimashita. Watashitachi wa ookii ki no shita de yasunde, onigiri o futatsu to, ocha o nihon kaimashita. Onigiri wa hontou ni oishikatta desu.',
            english: 'The park was very quiet, and there were many big trees and pretty flowers. We rested under a big tree and bought two rice balls and two bottles of tea. The rice balls were really delicious.'
          },
          {
            japanese: '午後、公園の近くの美術館に入りました。中では「写真を撮ってはいけません」と書いてありましたから、静かに有名な絵を見ました。私は日本の絵を見たことがありませんでしたから、とてもおもしろかったです。',
            romaji: 'Gogo, kouen no chikaku no bijutsukan ni hairimashita. Naka de wa "Shashin o totte wa ikemasen" to kaite arimashita kara, shizuka ni yuumei na e o mimashita. Watashi wa nihon no e o mita koto ga arimasen deshita kara, totemo omoshirokatta desu.',
            english: 'In the afternoon, we entered an art museum near the park. Inside, it said "You must not take photos," so we quietly looked at famous paintings. Since I had never seen Japanese paintings before, it was very interesting.'
          },
          {
            japanese: '帰り道で、カフェに寄ってチーズケーキを食べてみました。合計は税込で九百円でした。電車はバスより速いですから、六時まえに家に帰ることができました。またケンさんと遊びに行きたいと思います。',
            romaji: 'Kaerimichi de, kafe ni yotte chiizukeeki o tabete mimashita. Goukei wa zeikomi de kyuuhyaku-en deshita. Densha wa basu yori hayai desu kara, rokuji mae ni ie ni kaeru koto ga dekimashita. Mata Ken-san to asobi ni ikitai to omoimasu.',
            english: 'On the way home, we stopped by a cafe and tried eating cheesecake. The total was 900 yen with tax included. Because the train is faster than the bus, I was able to get home before six o’clock. I think I want to go hang out with Ken again.'
          }
        ],
        questions: [
          {
            question: 'What was Ken wearing on Sunday?',
            options: ['A white shirt and a black hat', 'A green coat and glasses', 'A blue jacket and sneakers'],
            answer: 'A white shirt and a black hat'
          },
          {
            question: 'Why did they look at the paintings quietly without taking photos?',
            options: ['Because a sign said "You must not take photos"', 'Because their cameras were broken', 'Because the museum was closed'],
            answer: 'Because a sign said "You must not take photos"'
          },
          {
            question: 'How much was the total at the cafe?',
            options: ['900 yen (tax included)', '500 yen', '1,200 yen'],
            answer: '900 yen (tax included)'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Looking Ahead: From N5 Foundation to Real Fluency',
        tipTitle: 'How Volume 2 Unlocks Volume 3 & Beyond',
        body: [
          'With N5 firmly under your belt, you have already conquered the steepest hill in Japanese: learning a brand-new writing system, flipping your brain to verb-final word order, and mastering particles and verb groups. Everything from here—past, potential, passive, and natural storytelling at N4 and N3—grows directly out of the exact て-form, た-form, and plain-form roots you just built!',
          'Keep reading small things every day: sound out katakana on snack packages, spot kanji like 入口 and 税込, and narrate your own morning in simple Japanese sentences. Little by little, Japanese stops feeling like a puzzle you are translating and starts feeling like a cozy second voice in your head.'
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Volume 2 Comprehensive N5 Review',
        instructions: 'Test your full N5 mastery across verbs, adjectives, particles, and counters.',
        exercises: [
          {
            prompt: 'Complete with the correct past tense of いい:',
            sentenceWithBlank: '昨日のコンサートはとても＿＿＿。',
            options: ['いかったです', 'よかったです', 'いいでした', 'よくでした'],
            answer: 'よかったです',
            explanation: 'いい conjugates from よ- → よかったです.'
          },
          {
            prompt: 'Complete with the correct Group 1 lookalike form:',
            sentenceWithBlank: '毎日、七時に家に＿＿＿。',
            options: ['帰ます', '帰ります', '帰って', '帰るます'],
            answer: '帰ります',
            explanation: '帰る is Group 1, so it becomes 帰ります.'
          },
          {
            prompt: 'Complete the "only" sentence:',
            sentenceWithBlank: '冷蔵庫にりんごが一つ＿＿＿ありません。',
            options: ['より', 'しか', 'まで', 'から'],
            answer: 'しか',
            explanation: 'しか pairs with negative ありません to mean "only."'
          },
          {
            prompt: 'Choose the right counter for two notebooks:',
            sentenceWithBlank: 'ノートを＿＿＿買いました。',
            options: ['二本', '二枚', '二冊', '二匹'],
            answer: '二冊',
            explanation: 'Books and notebooks use 〜冊 (さつ).'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Final N5 Sentence Assembly',
        instructions: 'Arrange the tiles into smooth, natural Japanese.',
        exercises: [
          {
            englishPrompt: 'I have never been to Kyoto, so I think I want to go next year.',
            tiles: ['京都に', '行ったことが', 'ありませんから、', '来年', '行きたいと', '思います'],
            correctSentence: '京都に行ったことがありませんから、来年行きたいと思います',
            romaji: 'Kyouto ni itta koto ga arimasen kara, rainen ikitai to omoimasu',
            explanation: 'Combine experience (行ったことがありません) + reason (から) + plain desire (行きたい) + と思います.'
          },
          {
            englishPrompt: 'Before entering the room, please take off your shoes.',
            tiles: ['部屋に', '入る', 'まえに、', 'くつを', 'ぬいでください'],
            correctSentence: '部屋に入るまえに、くつをぬいでください',
            romaji: 'Heya ni hairu mae ni, kutsu o nuide kudasai',
            explanation: '入る (dictionary form) + まえに + polite request (ぬいでください).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which sentence is 100% grammatically natural?',
        audioText: '私は日本語がわかります',
        options: [
          { label: '私は日本語がわかります。', isCorrect: true },
          { label: '私は日本語をわかります。', isCorrect: false },
          { label: '私は日本語でわかります。', isCorrect: false }
        ],
        gentleTip: 'わかります always marks what you understand with が!'
      },
      {
        prompt: 'How do you say "is wearing glasses"?',
        audioText: 'めがねをかけています',
        options: [
          { label: 'めがねをかけています', isCorrect: true },
          { label: 'めがねを着ています', isCorrect: false },
          { label: 'めがねをはいています', isCorrect: false }
        ],
        gentleTip: 'Glasses use かける → かけています.'
      },
      {
        prompt: 'What does 田中さんは来ないと思います mean?',
        audioText: '田中さんは来ないと思います',
        options: [
          { label: 'I think Tanaka-san is not coming', isCorrect: true },
          { label: 'Tanaka-san came yesterday', isCorrect: false },
          { label: 'Tanaka-san must not come', isCorrect: false }
        ],
        gentleTip: '来ない (konai) is the plain negative of 来る, paired with と思います ("I think...").'
      },
      {
        prompt: 'Which counter is used for flat objects like tickets and shirts?',
        audioText: '二枚',
        options: [
          { label: '〜枚 (まい)', isCorrect: true },
          { label: '〜本 (ほん)', isCorrect: false },
          { label: '〜杯 (はい)', isCorrect: false }
        ],
        gentleTip: '〜枚 counts flat items like paper, tickets, plates, and shirts.'
      },
      {
        prompt: 'What does 税込で八百円です mean?',
        audioText: '税込で八百円です',
        options: [
          { label: 'It is 800 yen with tax included', isCorrect: true },
          { label: 'It is 800 yen before tax', isCorrect: false },
          { label: 'It is 800 yen off', isCorrect: false }
        ],
        gentleTip: '税込 (zeikomi) means "tax included," and 八百円 is 800 yen.'
      }
    ]
  }
];

