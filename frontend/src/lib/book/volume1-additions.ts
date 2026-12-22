import { BookChapter, BookPage } from './types';

/**
 * Volume 1 (Pre-N5) New Chapters & Pedagogical Upgrades.
 * Adds missing foundational chapters (Dakuten/Glides/Long Vowels, Survival Politeness)
 * and enriches core Volume 1 grammar chapters with full Explain -> How to Use ->
 * Progressive Examples -> Dialogue -> Practice flow.
 */

export const VOLUME_1_NEW_CHAPTERS: BookChapter[] = [
  {
    id: 'v1_add_dakuten_glides',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese',
    chapterNumber: 17,
    title: 'Sound Modifiers: Dakuten (゛), Handakuten (゜), Small っ & Glides (ゃ・ゅ・ょ)',
    subtitle: 'Master the 4 sound modifiers that unlock every real Japanese word.',
    tag: 'Hiragana',
    pages: [
      {
        kind: 'concept',
        heading: 'How 46 Basic Hiragana Become 100+ Sounds',
        body: [
          'Once you know the 46 basic hiragana, you do not need to memorize new shapes for sounds like G, Z, D, B, P, or KYA. Japanese simply adds two tiny marks or shrinks a character.',
          '1) Dakuten (゛) — two little dashes that turn voiceless sounds into voiced ones: K→G (か→が), S→Z (さ→ざ), T→D (た→だ), H→B (は→ば). Put your hand on your throat: your vocal cords vibrate!',
          '2) Handakuten (゜) — a tiny circle on the H-row only, turning H→P (は→ぱ, ひ→ぴ, ふ→ぷ, へ→ぺ, ほ→ぽ).',
          '3) Small っ (sokuon) — a tiny pause/beat where you hold the next consonant for one full beat (きって kit-te = stamp vs. きて ki-te = come).',
          '4) Compound Glides (拗音) — a big "-i" column kana + small ゃ/ゅ/ょ blends into one single syllable (き + ゃ = きゃ kya, し + ゅ = しゅ shu, ち + ょ = ちょ cho).',
        ],
        comparison: {
          leftLabel: '1 Beat vs. 2 Beats (Small っ)',
          leftText: 'きて (ki-te: 2 beats = "come") vs. きって (kit-te: 3 beats = "stamp")',
          rightLabel: '2 Beats vs. 1 Glide Beat (Small ゃ/ゅ/ょ)',
          rightText: 'きゅう (kyuu: 2 beats = "nine") vs. きゆう (ki-yuu: 3 beats)',
        },
        takeaway: 'Every small character (っ, ゃ, ゅ, ょ) changes rhythm and meaning—never skip the pause or glide!',
      },
      {
        kind: 'items',
        heading: 'Essential Modified Sounds & Real Words',
        intro: 'Tap audio on each pair to hear how dakuten, small っ, and glides sound in real everyday words.',
        itemType: 'vocab',
        items: [
          {
            id: 'v1_mod_gakusei',
            japanese: 'がくせい',
            furigana: 'がくせい',
            pitch: 'LHHL',
            romaji: 'gakusei',
            english: 'student',
            whyAndHow: 'か (ka) + ゛ becomes が (ga). Long "ei" is pronounced like a smooth "ee" in natural speech.',
            audioText: 'がくせい',
          },
          {
            id: 'v1_mod_kitte',
            japanese: 'きって',
            furigana: 'きって',
            pitch: 'LHH',
            romaji: 'kitte',
            english: 'postage stamp',
            whyAndHow: 'Hold the "t" for one silent beat on っ before releasing "te": ki - [hold] - te.',
            audioText: 'きって',
          },
          {
            id: 'v1_mod_chotto',
            japanese: 'ちょっと',
            furigana: 'ちょっと',
            pitch: 'HLL',
            romaji: 'chotto',
            english: 'a little / excuse me',
            whyAndHow: 'Combines BOTH a glide (ち + ょ = cho) AND a small っ (cho-t-to).',
            audioText: 'ちょっと',
          },
          {
            id: 'v1_mod_ryokou',
            japanese: 'りょこう',
            furigana: 'りょこう',
            pitch: 'LHHH',
            romaji: 'ryokou',
            english: 'travel / trip',
            whyAndHow: 'り + ょ = ryo (1 beat), followed by こ + う (long o: ryokō).',
            audioText: 'りょこう',
          },
          {
            id: 'v1_mod_pan',
            japanese: 'ぱん / パン',
            furigana: 'ぱん',
            pitch: 'HL',
            romaji: 'pan',
            english: 'bread',
            whyAndHow: 'は (ha) + ゜ becomes ぱ (pa). Handakuten only ever appears on the H-row.',
            audioText: 'ぱん',
          },
          {
            id: 'v1_mod_shashin',
            japanese: 'しゃしん',
            furigana: 'しゃしん',
            pitch: 'LHH',
            romaji: 'shashin',
            english: 'photograph',
            whyAndHow: 'し + ゃ = sha (1 beat). Compare with しや (shi-ya, 2 beats).',
            audioText: 'しゃしん',
          },
        ],
      },
      {
        kind: 'builder',
        heading: 'How to Read & Spell Sound Modifiers',
        formula: 'K/S/T/H + ゛ → G/Z/D/B  |  H + ゜ → P  |  っ = 1-beat consonant hold  |  -i + ゃ/ゅ/ょ = 1-beat glide',
        formulaMeaning: 'Notice how every modifier follows a predictable, mechanical rule.',
        whyItWorks: 'Once you master these four rules, you can read 100% of hiragana words in signs, menus, and textbooks.',
        examples: [
          {
            japanese: 'かばん が あります。',
            romaji: 'kaban ga arimasu.',
            english: 'There is a bag.',
            breakdown: 'か+゛=が (ga), は+゛=ば (ba).',
          },
          {
            japanese: 'きっぷ を かいます。',
            romaji: 'kippu wo kaimasu.',
            english: 'I will buy a ticket.',
            breakdown: 'ひ+゜=ぴ (pi) + っ + ぷ (pu) = ki-p-pu.',
          },
          {
            japanese: 'きょう は にちようび です。',
            romaji: 'kyou wa nichiyoubi desu.',
            english: 'Today is Sunday.',
            breakdown: 'き+ょ=kyo + う (long o) = kyō.',
          },
          {
            japanese: 'ちょっと まって ください。',
            romaji: 'chotto matte kudasai.',
            english: 'Please wait a moment.',
            breakdown: 'ち+ょ=cho + っ + と (to); ま + っ + て (mat-te).',
          },
          {
            japanese: 'りょこう の しゃしん です。',
            romaji: 'ryokou no shashin desu.',
            english: 'These are photos from my trip.',
            breakdown: 'り+ょ=ryo + こう; し+ゃ=sha + しん.',
          },
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · Catch the Beat & Sound',
        instructions: 'Choose the correct hiragana spelling for each sound.',
        exercises: [
          {
            prompt: 'Which word means "postage stamp" (3 beats: ki-t-te)?',
            sentenceWithBlank: 'ゆうびんきょく で [ _ ] を かいました。',
            options: ['きって', 'きて', 'きいて', 'きてえ'],
            answer: 'きって',
            explanation: 'Small っ doubles the consonant "t" (kitte = stamp; kite = come; kiite = listen).',
          },
          {
            prompt: 'Which kana correctly starts the word "pan" (bread)?',
            sentenceWithBlank: 'あさ [ _ ] ん を たべます。',
            options: ['ぱ', 'ば', 'は', 'ま'],
            answer: 'ぱ',
            explanation: 'Handakuten (゜) on は turns "ha" into "pa" (ぱん = bread).',
          },
          {
            prompt: 'How do you write "kyou" (today) with a glide?',
            sentenceWithBlank: '[ _ ] は いい てんき です。',
            options: ['きょう', 'きよう', 'ぎょう', 'きゅう'],
            answer: 'きょう',
            explanation: 'Small ょ shrinks into き to form "kyo", plus う for the long vowel.',
          },
          {
            prompt: 'Which word means "photograph" (sha-shi-n)?',
            sentenceWithBlank: 'ここ で [ _ ] を とっても いい です か。',
            options: ['しゃしん', 'しやしん', 'じゃしん', 'ちゃしん'],
            answer: 'しゃしん',
            explanation: 'し + small ゃ = sha (しゃしん = photo).',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'What does the small circle (゜ handakuten) do to は・ひ・ふ・へ・ほ?',
        audioText: 'ぱぴぷぺぽ',
        options: [
          { label: 'Turns H into P (pa, pi, pu, pe, po)', isCorrect: true },
          { label: 'Turns H into B (ba, bi, bu, be, bo)', isCorrect: false },
          { label: 'Doubles the vowel length', isCorrect: false },
          { label: 'Makes the sound silent', isCorrect: false },
        ],
        gentleTip: 'Two dashes (゛) = B (ばびぶべぼ); tiny circle (゜) = P (ぱぴぷぺぽ).',
      },
      {
        prompt: 'How many beats (morae) does きって (kitte) have?',
        audioText: 'きって',
        options: [
          { label: '3 beats (ki - t - te)', isCorrect: true },
          { label: '2 beats (ki - te)', isCorrect: false },
          { label: '1 beat (kitte)', isCorrect: false },
          { label: '4 beats (ki - t - t - e)', isCorrect: false },
        ],
        gentleTip: 'Small っ always counts as 1 full silent beat!',
      },
    ],
  },
  {
    id: 'v1_add_survival_politeness',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese',
    chapterNumber: 8,
    title: 'Day-1 Survival Politeness: すみません, ください & おねがいします',
    subtitle: 'Master the 4 Swiss-army-knife phrases that carry you through every shop, train, and café in Japan.',
    tag: 'Orientation',
    pages: [
      {
        kind: 'concept',
        heading: 'The 4 Magic Phrases You Will Use 50 Times a Day',
        body: [
          'Before you memorize 500 words, you only need 4 ultra-versatile phrases to navigate Japan politely and naturally.',
          '1) すみません (sumimasen) is NOT just "I am sorry." It does three jobs: (a) "Excuse me" to get a waiter’s or stranger’s attention, (b) "Sorry" when bumping someone, and (c) "Thank you for going out of your way for me."',
          '2) [Noun] + を ください (wo kudasai) means "Please give me [this item]" when pointing at a menu or item right in front of you.',
          '3) [Noun] + を おねがいします (wo onegaishimasu) is slightly softer and works for services, requests, and reservations ("Water, please", "Check, please", "Onegai-shimasu!").',
          '4) だいじょうぶ です (daijoubu desu) means "I’m okay / No thank you (I’m good)"—the politest way to decline a plastic bag or receipt at a convenience store.',
        ],
        comparison: {
          leftLabel: 'ください (Kudasai)',
          leftText: 'Best when ordering/buying a specific object: コーヒー を ください。',
          rightLabel: 'おねがいします (Onegaishimasu)',
          rightText: 'Best for services, bills, or polite requests: おかいけい おねがいします。',
        },
        takeaway: 'すみません + ください / おねがいします + ありがとうございます will handle 80% of daily interactions in Japan.',
      },
      {
        kind: 'builder',
        heading: 'How to Use Survival Politeness (Simple → Real-Life)',
        formula: 'すみません、[Noun] を ください / おねがいします。',
        formulaMeaning: 'Excuse me, [item/service] please.',
        whyItWorks: 'Start with すみません to open the interaction smoothly, name what you want, and end with ください or おねがいします.',
        examples: [
          {
            japanese: 'すみません。',
            romaji: 'sumimasen.',
            english: 'Excuse me. / Sorry.',
            breakdown: 'Use this to call a staff member or squeeze past someone on a train.',
          },
          {
            japanese: 'おみず を ください。',
            romaji: 'omizu wo kudasai.',
            english: 'Water, please.',
            breakdown: 'おみず (water, polite お) + を + ください.',
          },
          {
            japanese: 'メニュー を おねがいします。',
            romaji: 'menyuu wo onegaishimasu.',
            english: 'A menu, please.',
            breakdown: 'おねがいします sounds warm and natural at restaurants.',
          },
          {
            japanese: 'これ を ふたつ ください。',
            romaji: 'kore wo futatsu kudasai.',
            english: 'Two of these, please.',
            breakdown: 'Point at the item: これ (this) + を + ふたつ (two) + ください.',
          },
          {
            japanese: 'ふくろ は だいじょうぶ です。',
            romaji: 'fukuro wa daijoubu desu.',
            english: 'No bag needed, I’m good.',
            breakdown: 'ふくろ (bag) + は + だいじょうぶ です (polite decline).',
          },
        ],
      },
      {
        kind: 'dialogue',
        heading: 'Real-Life Scene · At a Tokyo Café Counter',
        setting: 'You walk up to the counter at a café in Shibuya to order coffee.',
        lines: [
          {
            speaker: '店員 (Staff)',
            japanese: 'いらっしゃいませ！ご注文はお決まりですか。',
            romaji: 'Irasshaimase! Go-chuumon wa okimari desu ka.',
            english: 'Welcome! Have you decided on your order?',
          },
          {
            speaker: 'あなた (You)',
            japanese: 'すみません、アイスコーヒー を ひとつ おねがいします。',
            romaji: 'Sumimasen, aisu koohii wo hitotsu onegaishimasu.',
            english: 'Excuse me, one iced coffee, please.',
          },
          {
            speaker: '店員 (Staff)',
            japanese: 'かしこまりました。お持ち帰りですか。',
            romaji: 'Kashikomarimashita. Omochikaeri desu ka.',
            english: 'Certainly. Is it for takeaway?',
          },
          {
            speaker: 'あなた (You)',
            japanese: 'はい、おもちかえり で おねがいします。',
            romaji: 'Hai, omochikaeri de onegaishimasu.',
            english: 'Yes, takeaway please.',
          },
          {
            speaker: '店員 (Staff)',
            japanese: '袋にお入れしますか。',
            romaji: 'Fukuro ni oire shimasu ka.',
            english: 'Shall I put it in a bag?',
          },
          {
            speaker: 'あなた (You)',
            japanese: 'あ、ふくろ は だいじょうぶ です。ありがとうございます！',
            romaji: 'A, fukuro wa daijoubu desu. Arigatou gozaimasu!',
            english: 'Oh, no bag needed (I’m fine). Thank you very much!',
          },
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · Choose the Natural Phrase',
        instructions: 'Pick the phrase that fits the Japanese social situation.',
        exercises: [
          {
            prompt: 'You want to call a waiter over to your table:',
            sentenceWithBlank: '[ _ ]、おみず を ください。',
            options: ['すみません', 'さようなら', 'おやすみなさい', 'いただきます'],
            answer: 'すみません',
            explanation: 'すみません is the standard way to politely get someone’s attention.',
          },
          {
            prompt: 'The convenience store clerk asks if you want a plastic bag, and you do not need one:',
            sentenceWithBlank: 'あ、ふくろ は [ _ ] です。',
            options: ['だいじょうぶ', 'ください', 'すみません', 'おねがい'],
            answer: 'だいじょうぶ',
            explanation: 'だいじょうぶ です ("I am fine") is the natural, polite way to decline.',
          },
          {
            prompt: 'You are pointing at a pastry in the display case and asking for it:',
            sentenceWithBlank: 'すみません、これ を [ _ ]。',
            options: ['ください', 'です', 'います', 'あります'],
            answer: 'ください',
            explanation: 'これ を ください = "This one, please."',
          },
          {
            prompt: 'You finished eating and want to ask for the bill:',
            sentenceWithBlank: 'おかいけい を [ _ ]。',
            options: ['おねがいします', 'いただきます', 'ごちそうさま', 'はじめまして'],
            answer: 'おねがいします',
            explanation: 'おねがいします is used for services like bringing the bill or checking out.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'How do you politely say "No thank you, I don’t need a bag" at a konbini?',
        audioText: 'ふくろはだいじょうぶです',
        options: [
          { label: 'ふくろ は だいじょうぶ です', isCorrect: true },
          { label: 'ふくろ を ください', isCorrect: false },
          { label: 'ふくろ は さようなら です', isCorrect: false },
          { label: 'ふくろ は おはよう ございます', isCorrect: false },
        ],
        gentleTip: 'だいじょうぶ です ("I’m fine/good") is much softer and more natural than saying いいえ!',
      },
    ],
  },
];

export const VOLUME_1_PAGE_SUPPLEMENTS: Record<string, BookPage[]> = {
  v1_l12_sentence_blueprint: [
    {
      kind: 'builder',
      heading: 'How to Build Your First Sentences (Step by Step)',
      formula: '[Topic] は [Noun / Adjective] です。(＋ か for questions)',
      formulaMeaning: 'X is Y. (Add か at the end to turn any statement into a yes/no question.)',
      whyItWorks: 'Japanese never changes word order for questions—just keep the sentence identical and add か at the end!',
      examples: [
        {
          japanese: 'わたし は がくせい です。',
          romaji: 'watashi wa gakusei desu.',
          english: 'I am a student.',
          breakdown: 'Topic (わたし は) + Noun (がくせい) + Polite ending (です).',
        },
        {
          japanese: 'これ は ほん です か。',
          romaji: 'kore wa hon desu ka.',
          english: 'Is this a book?',
          breakdown: 'Add か at the end—no "is/are" flipping needed.',
        },
        {
          japanese: 'それは なん です か。',
          romaji: 'sore wa nan desu ka.',
          english: 'What is that?',
          breakdown: 'Before です (d-sound), "what" becomes なん (not なに).',
        },
        {
          japanese: 'たなかさん は せんせい じゃありません。',
          romaji: 'Tanaka-san wa sensei ja arimasen.',
          english: 'Mr./Ms. Tanaka is not a teacher.',
          breakdown: 'Negative of です is じゃありません (casual) / ではありません (formal).',
        },
        {
          japanese: 'おなまえ は なん です か。',
          romaji: 'onamae wa nan desu ka.',
          english: 'What is your name?',
          breakdown: 'お + なまえ (polite "your name") + は + なんですか.',
        },
      ],
    },
    {
      kind: 'dialogue',
      heading: 'Real-Life Scene · First Day in Class',
      setting: 'Two classmates meet before their first Japanese lesson.',
      lines: [
        {
          speaker: 'ケン',
          japanese: 'おはようございます。わたしはケンです。おなまえは？',
          romaji: 'Ohayou gozaimasu. Watashi wa Ken desu. Onamae wa?',
          english: 'Good morning. I’m Ken. What’s your name?',
        },
        {
          speaker: 'マヤ',
          japanese: 'マヤです。よろしくおねがいします。ケンさんはがくせいですか。',
          romaji: 'Maya desu. Yoroshiku onegaishimasu. Ken-san wa gakusei desu ka.',
          english: 'I’m Maya. Nice to meet you. Are you a student, Ken?',
        },
        {
          speaker: 'ケン',
          japanese: 'いいえ、がくせいじゃありません。かいしゃいんです。',
          romaji: 'Iie, gakusei ja arimasen. Kaishain desu.',
          english: 'No, I’m not a student. I’m an office worker.',
        },
      ],
    },
  ],
  v1_l13_wa_vs_ga: [
    {
      kind: 'builder',
      heading: 'How to Choose Between は and が (5 Clear Rules)',
      formula: '[Known Topic] は [New Info]  vs.  [New / Question Word] が [Predicate]',
      formulaMeaning: 'は puts a spotlight on what comes AFTER it; が puts a spotlight on the word BEFORE it.',
      whyItWorks: 'Think of は as "Speaking of X..." and が as "X is the one that..."',
      examples: [
        {
          japanese: 'わたし は コーヒー が すき です。',
          romaji: 'watashi wa koohii ga suki desu.',
          english: 'As for me, I like coffee.',
          breakdown: 'Topic = わたし は; target of liking = コーヒー が.',
        },
        {
          japanese: 'だれ が きます か。',
          romaji: 'dare ga kimasu ka.',
          english: 'Who is coming?',
          breakdown: 'Question words (だれ, なに, どこ) ALWAYS take が, never は!',
        },
        {
          japanese: 'あ、ねこ が います よ！',
          romaji: 'a, neko ga imasu yo!',
          english: 'Oh, there’s a cat!',
          breakdown: 'Brand-new things you just noticed take が.',
        },
        {
          japanese: 'きょう は あめ です が、あした は はれ です。',
          romaji: 'kyou wa ame desu ga, ashita wa hare desu.',
          english: 'Today is rainy, but tomorrow is sunny.',
          breakdown: 'は contrasts two topics (today vs. tomorrow).',
        },
        {
          japanese: 'にほんご が じょうず です ね。',
          romaji: 'nihongo ga jouzu desu ne.',
          english: 'You’re good at Japanese!',
          breakdown: 'Skill/ability words (じょうず, へた, わかる) pair with が.',
        },
      ],
    },
  ],
};
