import { BookChapter } from './types';

/**
 * Curriculum gap chapters covering:
 * - Vol 1: Handwritten vs. Printed Kana & Japanese Keyboard (IME) Rules
 * - Vol 3: Real Casual Spoken Contractions
 * - Vol 4: Passive vs. Causative vs. Causative-Passive Decision Guide
 * - Vol 5: N2 Emotional Emphasis, Occasion/Focus, and Business Email/Report Writing
 */

export const CURRICULUM_GAP_CHAPTERS: BookChapter[] = [
  {
    id: 'v1_gap_present_past_tense',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese',
    chapterNumber: 21,
    title: 'Present & Past Tense First: です vs. でした (Now vs. Yesterday)',
    subtitle: 'Master how Japanese marks Present, Negative, and Past right at the start—before jumping into daily topics and stories.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Learn Present & Past Tense Before Everything Else',
        body: [
          'In Japanese, tense (Present vs. Past) always sits at the VERY END of the sentence. Once you know the 4 endings for です (is/am/are), you can immediately talk about today, yesterday, and last week!',
          '• Present Positive: **です** (is / am / are) → きょうは にちようび **です**。',
          '• Present Negative: **じゃありません** (is not) → わたしは がくせい **じゃありません**。',
          '• Past Positive: **でした** (was / were) → きのうは あめ **でした**。',
          '• Past Negative: **じゃありませんでした** (was not) → きのうは やすみ **じゃありませんでした**。',
          'Time words like **きょう** (today), **あした** (tomorrow), and **きのう** (yesterday) signal the tense at the start, while です/でした locks it in at the end.',
        ],
        comparison: {
          leftLabel: 'Present / Future (きょう・あした)',
          leftText: 'です (is) / じゃありません (is not)',
          rightLabel: 'Past (きのう・せんしゅう)',
          rightText: 'でした (was) / じゃありませんでした (was not)',
        },
        takeaway: 'Every polite noun/な-adjective sentence uses this 4-box grid: です / じゃありません / でした / じゃありませんでした.',
      },
      {
        kind: 'builder',
        heading: 'How to Switch Between Present and Past',
        formula: '[Time] 、[Topic] は [Noun] + です / じゃありません / でした / じゃありませんでした',
        formulaMeaning: 'Swap only the final ending to move between Now and Yesterday.',
        whyItWorks: 'The middle of the sentence never changes—only the last word shifts!',
        examples: [
          {
            japanese: 'きょうは いい てんき です。',
            romaji: 'kyou wa ii tenki desu.',
            english: 'Today is nice weather.',
            breakdown: 'きょう (today) + です (present).',
          },
          {
            japanese: 'きのうは あめ でした。',
            romaji: 'kinou wa ame deshita.',
            english: 'Yesterday was rainy.',
            breakdown: 'きのう (yesterday) + でした (past).',
          },
          {
            japanese: 'きのうは やすみ じゃありませんでした。',
            romaji: 'kinou wa yasumi ja arimasen deshita.',
            english: 'Yesterday was not a day off.',
            breakdown: 'じゃありません + でした = past negative.',
          },
          {
            japanese: 'せんしゅうの パーティーは とても にぎやか でした。',
            romaji: 'senshuu no paatii wa totemo nigiyaka deshita.',
            english: 'Last week’s party was very lively.',
            breakdown: 'せんしゅう (last week) + にぎやか + でした.',
          },
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · Present vs. Past',
        instructions: 'Check the time word (きょう vs. きのう) and pick the matching ending.',
        exercises: [
          {
            prompt: '"Yesterday was Sunday":',
            sentenceWithBlank: 'きのうは にちようび [ _ ]。',
            options: ['でした', 'です', 'じゃありません', 'ます'],
            answer: 'でした',
            explanation: 'きのう (yesterday) requires past tense でした.',
          },
          {
            prompt: '"Yesterday was not cold/a holiday" (past negative):',
            sentenceWithBlank: 'きのうは やすみ [ _ ]。',
            options: ['じゃありませんでした', 'じゃありません', 'でした', 'です'],
            answer: 'じゃありませんでした',
            explanation: 'Past negative of です is じゃありませんでした.',
          },
          {
            prompt: '"Today is Tuesday":',
            sentenceWithBlank: 'きょうは かようび [ _ ]。',
            options: ['です', 'でした', 'じゃありませんでした', 'ました'],
            answer: 'です',
            explanation: 'きょう (today) uses present tense です.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which ending means "was NOT" (past negative of です)?',
        audioText: 'じゃありませんでした',
        options: [
          { label: 'じゃありませんでした', isCorrect: true },
          { label: 'じゃありません', isCorrect: false },
          { label: 'でした', isCorrect: false },
          { label: 'ではありません', isCorrect: false },
        ],
        gentleTip: 'Add でした to じゃありません to make it past negative: じゃありませんでした.',
      },
    ],
  },
  {
    id: 'v1_gap_handwritten_ime',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese',
    chapterNumber: 18,
    title: 'Handwritten vs. Printed Kana & Japanese Keyboard (IME) Rules',
    subtitle: 'Stop getting confused by handwritten さ/き/そ/り and learn every shortcut to type Japanese fast.',
    tag: 'Hiragana',
    pages: [
      {
        kind: 'concept',
        heading: 'Why Handwritten さ・き・そ Look Different From Fonts',
        body: [
          'Two things surprise beginners right after learning hiragana: (1) printed computer fonts connect strokes that people write separately by hand, and (2) typing Japanese on a phone/laptop has a few special key rules.',
          '1) Handwritten vs. Printed Shapes: In computer fonts (Mincho/Gothic), き, さ, and ふ often look like one connected curve. In real handwriting and school textbooks, the bottom loop of き and さ is broken into two separate strokes, and り has two separate vertical strokes.',
          '2) Essential Japanese IME Typing Rules:',
          '• ん (n): Type **nn** (double n) so your keyboard doesn’t merge it into な/に/ぬ (e.g., こんいちわ ❌ → こん**nn**いちは = こんにちは).',
          '• Small っ: Double the next consonant! (きって = **kitte**, ちょっと = **chotto**). Or type **ltsu** / **xtsu** for a standalone っ.',
          '• Particle を: Type **wo** (not "o").',
          '• Long vowels: Type the exact kana vowel—おおきい = **ookii**, とうきょう = **toukyou**.',
        ],
        comparison: {
          leftLabel: 'Typing Traps',
          leftText: 'n + a = な (so type nn + a for んあ) · o = お (type wo for を)',
          rightLabel: 'Small Kana Shortcuts',
          rightText: 'Double consonant = っ (kitte) · l/x prefix = small kana (la = ぁ, lya = ゃ)',
        },
        takeaway: 'Remember nn (for ん), wo (for を), and double-consonant (for っ) to type any Japanese word effortlessly.',
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · Japanese Typing (IME) Shortcuts',
        instructions: 'Choose the exact keystrokes needed to type each Japanese word.',
        exercises: [
          {
            prompt: 'How do you type the particle を on a romaji keyboard?',
            sentenceWithBlank: 'ほん [ _ ] よみます。',
            options: ['wo', 'o', 'wa', 'n'],
            answer: 'wo',
            explanation: 'Even though を is pronounced "o", you must type "wo" on a Japanese keyboard.',
          },
          {
            prompt: 'How do you type きって (kitte, postage stamp)?',
            sentenceWithBlank: 'Type: [ _ ]',
            options: ['kitte', 'kite', 'kiite', 'kitto'],
            answer: 'kitte',
            explanation: 'Doubling the consonant "t" automatically inserts the small っ.',
          },
          {
            prompt: 'How do you type ほんや (hon’ya, bookstore) without getting ほにゃ?',
            sentenceWithBlank: 'Type: [ _ ]',
            options: ['honnya', 'honya', 'hoya', 'hooya'],
            answer: 'honnya',
            explanation: 'Type "nn" before "y" or a vowel so ん doesn’t merge into にゃ.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'What do you type on a romaji keyboard to get the particle を?',
        audioText: 'を',
        options: [
          { label: 'wo', isCorrect: true },
          { label: 'o', isCorrect: false },
          { label: 'wa', isCorrect: false },
          { label: 'nn', isCorrect: false },
        ],
        gentleTip: 'Type "wo" for を, "o" for お.',
      },
    ],
  },

  {
    id: 'v3_gap_casual_contractions',
    partNumber: 3,
    partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan',
    chapterNumber: 158,
    title: 'Real Casual Speech: Contractions (〜てる・〜ちゃう・〜とく・〜なきゃ・〜じゃん)',
    subtitle: 'Understand how friends, anime, and everyday Tokyo speech compress textbook forms.',
    tag: 'Verbs',
    pages: [
      {
        kind: 'concept',
        heading: 'Why Spoken Japanese Sounds Different From Textbooks',
        body: [
          'In real life, nobody says 食べてしまいました or 見ておきます to their friends—they compress them into snappy contractions:',
          '• 〜ている → 〜てる (drop い): 見ている → 見**てる** (watching), 知っている → 知っ**てる** (know).',
          '• 〜てしまう / 〜でしまう → 〜ちゃう / 〜じゃう: 忘れてしまった → 忘れ**ちゃった** (oops, forgot!), 飲んでしまった → 飲ん**じゃった**.',
          '• 〜ておく / 〜でおく → 〜とく / 〜どく: 買っておく → 買っ**とく** (buy in advance), 読んでおく → 読ん**どく**.',
          '• 〜なければならない → 〜なきゃ / 〜なくちゃ: 行かなければならない → 行か**なきゃ** (gotta go!).',
          '• 〜じゃないか → 〜じゃん ("Isn’t it...!" / "See, I told you!"): いい**じゃん**! (That’s awesome!).',
        ],
        comparison: {
          leftLabel: 'Textbook Form',
          leftText: '食べてしまった / 買っておく / 行かなければならない',
          rightLabel: 'Casual Spoken Contraction',
          rightText: '食べちゃった / 買っとく / 行かなきゃ',
        },
        takeaway: 'Use these contractions with friends and family, and switch back to full forms with teachers, clients, and bosses.',
      },
      {
        kind: 'builder',
        heading: 'How Casual Contractions Work in Real Sentences',
        formula: 'て+いる→てる | て+しまう→ちゃう | て+おく→とく | なければ→なきゃ',
        formulaMeaning: 'Compress て-helpers into fast, natural casual speech.',
        whyItWorks: 'Every contraction follows a regular sound-blending rule—once you hear the pattern, anime and casual chats become dramatically easier.',
        examples: [
          {
            japanese: 'あ、ごめん！財布を家に忘れちゃった。',
            romaji: 'A, gomen! Saifu wo ie ni wasurechatta.',
            english: 'Oh, sorry! I accidentally left my wallet at home.',
            breakdown: '忘れてしまった → 忘れちゃった.',
          },
          {
            japanese: '飲み物、もう買っといたよ。',
            romaji: 'Nomimono, mou kattoita yo.',
            english: 'I already bought the drinks ahead of time.',
            breakdown: '買っておいた → 買っといた.',
          },
          {
            japanese: 'そろそろ帰らなきゃ！終電に遅れる。',
            romaji: 'Sorosoro kaeranakya! Shuuden ni okureru.',
            english: 'I gotta head home soon! I’ll miss the last train.',
            breakdown: '帰らなければならない → 帰らなきゃ.',
          },
          {
            japanese: 'えっ、そのスニーカー、めっちゃいいじゃん！',
            romaji: 'E, sono suniikaa, meccha ii jan!',
            english: 'Whoa, those sneakers are super cool!',
            breakdown: 'いいじゃないか → いいじゃん.',
          },
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · Decode Casual Contractions',
        instructions: 'Match each casual contraction to its meaning.',
        exercises: [
          {
            prompt: 'Which casual form comes from 飲んでしまった ("accidentally drank it all")?',
            sentenceWithBlank: '全部 [ _ ]！',
            options: ['飲んじゃった', '飲んどく', '飲んでる', '飲まなきゃ'],
            answer: '飲んじゃった',
            explanation: 'で + しまった contracts to じゃった (飲んじゃった).',
          },
          {
            prompt: 'Which casual form means "I have to study" (勉強しなければならない)?',
            sentenceWithBlank: '明日テストだから、勉強 [ _ ]。',
            options: ['しなきゃ', 'しちゃった', 'しとく', 'してる'],
            answer: 'しなきゃ',
            explanation: 'しなければ(ならない) contracts to しなきゃ.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'What is the full textbook form of 買っとく (kat-toku)?',
        audioText: 'かっとく',
        options: [
          { label: '買っておく (buy in advance)', isCorrect: true },
          { label: '買ってしまった (accidentally bought)', isCorrect: false },
          { label: '買っている (is buying)', isCorrect: false },
          { label: '買わなければならない (must buy)', isCorrect: false },
        ],
        gentleTip: '〜ておく contracts to 〜とく.',
      },
    ],
  },

  {
    id: 'v4_gap_voice_decision',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace',
    chapterNumber: 186,
    title: 'Passive vs. Causative vs. Causative-Passive: The Complete Decision Guide',
    subtitle: 'Stop mixing up 〜られる, 〜させる, and 〜させられる with one clear who-did-what-to-whom map.',
    tag: 'Verbs',
    pages: [
      {
        kind: 'concept',
        heading: 'One Simple Question Solves All Three Voices',
        body: [
          'Learners often mix up Passive (〜られる), Causative (〜させる), and Causative-Passive (〜させられる) because they look similar. Ask just ONE question: **Who is the subject (は/が), and did they choose it?**',
          '1) Passive (〜られる): Someone ELSE did it TO the subject (often annoying/unexpected): 私は先生に褒められた (I was praised by the teacher) / 雨に降られた (I got rained on).',
          '2) Causative (〜させる): The subject MADE or LET someone else do it: 先生は学生に発表させた (The teacher had the students present).',
          '3) Causative-Passive (〜させられる): The subject WAS FORCED/MADE to do it by someone else: 学生は先生に発表させられた (The students were made to present by the teacher).',
        ],
        comparison: {
          leftLabel: 'Active Boss/Teacher (Causative)',
          leftText: '部長は私に残業させた。(The manager made me work overtime.)',
          rightLabel: 'Suffering Employee (Causative-Passive)',
          rightText: '私は部長に残業させられた。(I was forced to work overtime by the manager.)',
        },
        takeaway: 'Look at the person marked with は/が: if they caused it → 〜させる; if it happened to them → 〜られる; if they were forced to do an action → 〜させられる.',
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · Choose the Right Voice',
        instructions: 'Check who the subject (は) is and pick the matching verb form.',
        exercises: [
          {
            prompt: '"I was made to wait 30 minutes at the hospital":',
            sentenceWithBlank: '病院で30分も [ _ ]。',
            options: ['待たされた', '待たせた', '待った', '待てた'],
            answer: '待たされた',
            explanation: '待つ → 待たされる (short causative-passive) = "was made to wait".',
          },
          {
            prompt: '"The mother let her child play outside":',
            sentenceWithBlank: '母は子どもを外で [ _ ]。',
            options: ['遊ばせた', '遊ばれた', '遊ばせられた', '遊んだ'],
            answer: '遊ばせた',
            explanation: 'Mother (subject) let the child play → Causative 遊ばせた.',
          },
          {
            prompt: '"My wallet was stolen on the train":',
            sentenceWithBlank: '電車の中で財布を [ _ ]。',
            options: ['盗まれた', '盗ませた', '盗ませられた', '盗んだ'],
            answer: '盗まれた',
            explanation: 'Action happened to you (suffering passive) → 盗まれた.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'In 私は上司に英語でメールを書かせられた, who actually wrote the email?',
        audioText: 'わたしはじょうしにえいごでめーるをかかせられた',
        options: [
          { label: 'I (私) wrote it, because my boss forced me to', isCorrect: true },
          { label: 'My boss (上司) wrote it for me', isCorrect: false },
          { label: 'I forced my boss to write it', isCorrect: false },
          { label: 'Nobody wrote it', isCorrect: false },
        ],
        gentleTip: 'Causative-passive (〜させられる) means the subject (私) was made to perform the action.',
      },
    ],
  },

  {
    id: 'v5_gap_n2_emotion_exclamation',
    partNumber: 5,
    partTitle: 'Volume 5 · Upper-Intermediate N2: Formal Structures & Nuance',
    chapterNumber: 221,
    title: 'N2 Emphasis & Reflection: 〜てしかたがない・〜ものだ・〜ことか',
    subtitle: 'Express deep reflection, universal truths, nostalgia, and overwhelming emotion at N2.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'How N2 Adds Emotional Weight & Reflection',
        body: [
          '• [V-て / Adj-て] + しかたがない / しょうがない: "Can’t help feeling X / Unbearably X" (similar to 〜てたまらない, slightly more conversational).',
          '• [Plain] + ものだ: Has three classic N2 uses: (1) General truth/expectation ("Time flies" = 時間が経つのは早いものだ), (2) Advice ("You ought to..." = 約束は守るものだ), (3) Nostalgia with た-form ("I used to..." = よく川で泳いだものだ).',
          '• なんと / どれほど / どんなに + [Plain] + ことか: "How very X it is!" (formal exclamation of deep emotion or effort).',
        ],
        takeaway: '〜ものだ with dictionary form states a general rule/truth; 〜たものだ looks back fondly on the past.',
      },
      {
        kind: 'builder',
        heading: 'N2 Reflection & Exclamation in Action',
        formula: 'V-て/Adj-て + しかたがない  |  Plain + ものだ  |  どんなに〜ことか',
        formulaMeaning: 'Unbearably... / As a rule / Used to... / How very...!',
        whyItWorks: 'These patterns appear frequently in N2 reading essays and reflective speeches.',
        examples: [
          {
            japanese: '子どものころは、夏休みが来るのが楽しみでしかたがなかった。',
            romaji: 'Kodomo no koro wa, natsuyasumi ga kuru no ga tanoshimi de shikata ga nakatta.',
            english: 'When I was a kid, I couldn’t wait for summer vacation to arrive.',
            breakdown: '楽しみだ → 楽しみで + しかたがなかった.',
          },
          {
            japanese: '学生時代には、夜遅くまで友達と語り合ったものだ。',
            romaji: 'Gakusei jidai ni wa, yoru osoku made tomodachi to katariatta mono da.',
            english: 'Back in my student days, we used to talk late into the night with friends.',
            breakdown: '語り合った (past) + ものだ = fond nostalgia.',
          },
          {
            japanese: 'その知らせを聞いたとき、どれほど嬉しかったことか。',
            romaji: 'Sono shirase wo kiita toki, dorehodo ureshikatta koto ka.',
            english: 'How happy I was when I heard that news!',
            breakdown: 'どれほど + plain past + ことか (deep exclamation).',
          },
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · N2 Reflection & Emotion',
        instructions: 'Choose the accurate N2 ending.',
        exercises: [
          {
            prompt: 'Nostalgia ("We used to play in that park every day"):',
            sentenceWithBlank: '昔は毎日あの公園で [ _ ]。',
            options: ['遊んだものだ', '遊ぶしかたがない', '遊んだことか', '遊ぶわけがない'],
            answer: '遊んだものだ',
            explanation: 'Verb-た + ものだ expresses fond memories of the past.',
          },
          {
            prompt: 'Exclamation ("How hard it must have been!"):',
            sentenceWithBlank: '異国での一人暮らしは、どんなに大変だった [ _ ]。',
            options: ['ことか', 'ものだ', 'しかたがない', 'ばかりに'],
            answer: 'ことか',
            explanation: 'どんなに〜ことか = "How very X!".',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'What nuance does Verb-た + ものだ carry?',
        audioText: 'よくあそんだものだ',
        options: [
          { label: 'Nostalgic memory ("used to do...")', isCorrect: true },
          { label: 'Strict prohibition ("must not...")', isCorrect: false },
          { label: 'Negative risk ("might happen")', isCorrect: false },
          { label: 'Hearsay ("I heard that...")', isCorrect: false },
        ],
        gentleTip: 'Verb-た + ものだ = nostalgic reflection; Verb-dict + ものだ = general truth/advice.',
      },
    ],
  },

  {
    id: 'v5_gap_n2_occasion_focus',
    partNumber: 5,
    partTitle: 'Volume 5 · Upper-Intermediate N2: Formal Structures & Nuance',
    chapterNumber: 222,
    title: 'N2 Occasion & Focus: 〜に際して・〜にあたって・〜をめぐって',
    subtitle: 'Master the formal event, milestone, and debate markers heard in N2 speeches, notices, and news.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Marking Milestones & Controversies at N2',
        body: [
          '• [V-dict / N] + に際して (にさいして): "On the occasion of..." (very formal, used for ceremonies, contracts, emergencies: 避難に際して = when evacuating).',
          '• [V-dict / N] + にあたって: "At the start of / Upon embarking on..." (positive milestone: 開店にあたって = upon opening a store, 新年の始まりにあたって).',
          '• [N] + をめぐって (をめぐる + N): "Surrounding / Over (a debate, issue, or competition)": 消費税をめぐる議論 = debate over consumption tax.',
        ],
        takeaway: 'にあたって = positive/forward-looking milestone; に際して = formal occasion/procedure; をめぐって = debate/issue at the center.',
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · N2 Formal Occasion & Focus',
        instructions: 'Select the accurate N2 marker.',
        exercises: [
          {
            prompt: '"Debate over the new redevelopment plan":',
            sentenceWithBlank: '新しい再開発計画 [ _ ]、住民の間で議論が続いている。',
            options: ['をめぐって', 'にあたって', 'に際して', 'ことから'],
            answer: 'をめぐって',
            explanation: '〜をめぐって = surrounding / over an issue or debate.',
          },
          {
            prompt: '"Upon starting a new project, let’s confirm our goals":',
            sentenceWithBlank: '新規プロジェクトを始める [ _ ]、目標を共有しておきたい。',
            options: ['にあたって', 'をめぐって', 'ばかりに', 'てたまらない'],
            answer: 'にあたって',
            explanation: '〜にあたって = upon embarking on a new phase/milestone.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which pattern means "surrounding / concerning a debate or disputed issue"?',
        audioText: 'をめぐって',
        options: [
          { label: '〜をめぐって', isCorrect: true },
          { label: '〜にあたって', isCorrect: false },
          { label: '〜に際して', isCorrect: false },
          { label: '〜につれて', isCorrect: false },
        ],
        gentleTip: '〜をめぐって (literally "circling around") marks the central topic of a debate or rivalry.',
      },
    ],
  },

  {
    id: 'v5_gap_n2_business_writing',
    partNumber: 5,
    partTitle: 'Volume 5 · Upper-Intermediate N2: Formal Structures & Nuance',
    chapterNumber: 223,
    title: 'N2 Business Email & Report Writing Workshop',
    subtitle: 'Learn the exact 5-part structure of a real Japanese business email and concise report.',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'The 5-Part Blueprint of Every Japanese Business Email',
        body: [
          'Japanese business emails follow a predictable, respectful template:',
          '1) Subject (件名): Clear & specific (e.g., 【ご確認のお願い】来週の打ち合わせについて).',
          '2) Recipient + Opening: [Company] [Name]様 → いつもお世話になっております。[Your Company]の[Name]です。',
          '3) Purpose (本題): 先日お送りいただいた資料につきまして… / 〜の件でご連絡いたしました。',
          '4) Action / Request (お願い): お手数ですが、〇月〇日までにご確認いただけますでしょうか。',
          '5) Closing: 引き続きよろしくお願いいたします。',
        ],
        takeaway: 'Use つきまして (regarding) and お手数ですが (sorry for the trouble, but...) to sound immediately professional in writing.',
      },
      {
        kind: 'free_output',
        heading: 'Active Output · Draft a Short N2 Business Email',
        jlptLevel: 'N2',
        prompt: 'Write a 4–5 sentence Japanese business email to Sato-san at ABC Corp asking them to confirm the attached meeting schedule by Friday.',
        requirements: [
          'Open with いつもお世話になっております',
          'State the purpose using 〜の件でご連絡いたしました',
          'Make a polite request with お手数ですが〜いただけますでしょうか',
          'Close with よろしくお願いいたします',
        ],
        modelAnswer: 'ABC商事 佐藤様\nいつもお世話になっております。株式会社さくらのケンです。\n来週の打ち合わせ日程の件でご連絡いたしました。\nお手数ですが、添付のスケジュールを今週金曜日までにご確認いただけますでしょうか。\nお忙しいところ恐れ入りますが、よろしくお願いいたします。',
        modelEnglish: 'Dear Mr. Sato (ABC Corp),\nThank you for your continued support. This is Ken from Sakura Corp.\nI am writing regarding next week’s meeting schedule.\nSorry for the trouble, but could you please confirm the attached schedule by this Friday?\nI apologize for troubling you while you are busy, and thank you in advance.',
        selfCheckRubric: [
          'Included external greeting (いつもお世話になっております)',
          'Used a clear cushion phrase (お手数ですが / お忙しいところ恐れ入りますが)',
          'Ended with a formal closing (よろしくお願いいたします)',
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which cushion phrase politely introduces a request in a Japanese business email?',
        audioText: 'おてすうですが',
        options: [
          { label: 'お手数ですが (Sorry for the trouble, but...)', isCorrect: true },
          { label: 'ただいま (I’m home)', isCorrect: false },
          { label: 'ごちそうさまでした (Thanks for the meal)', isCorrect: false },
          { label: 'またあした (See you tomorrow)', isCorrect: false },
        ],
        gentleTip: 'お手数ですが (おてすうですが) is the standard email cushion before asking someone to check or send something.',
      },
    ],
  },

  {
    id: 'v2_kanji_intro_how_to_write',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji',
    chapterNumber: 58,
    title: 'What Is Kanji? & The 6 Universal Rules to Write Any Kanji',
    subtitle: 'Learn what kanji actually are, why they have two readings, and the 6 stroke-order rules before learning them page by page.',
    tag: 'Kanji',
    pages: [
      {
        kind: 'concept',
        heading: 'Why Kanji Exists & How to Write Any Character in Order',
        body: [
          'Kanji (漢字) are meaning-bearing characters that make Japanese much faster to read than all-hiragana sentences. Instead of memorizing 2,000 random drawings, you only need to know **what a kanji means**, **its readings** (Kun = native Japanese word; On = Chinese-origin compound reading), and **the 6 universal stroke-order rules**:',
          '1) **Top to Bottom:** Start at the top and work down (e.g., 三, 言).',
          '2) **Left to Right:** Left side/radical first, then right side (e.g., 川, 明, 休).',
          '3) **Horizontal Before Vertical:** When two lines cross, draw horizontal first, then vertical (e.g., 十, 木).',
          '4) **Center Before Sides (Symmetrical):** Draw the middle line first, then left and right (e.g., 小, 水).',
          '5) **Outside Before Inside (Enclosures):** Draw left wall + top-right roof, fill the inside, then close the bottom last! (e.g., 日, 月, 国).',
          '6) **Diagonal Left Before Right:** Draw the left-slanting stroke first, then the right-slanting stroke (e.g., 人, 文).',
        ],
        comparison: {
          leftLabel: 'Kun-yomi (Native Japanese)',
          leftText: 'Used when a kanji stands alone or with hiragana: 山 (やま), 食べる (た・べる)',
          rightLabel: 'On-yomi (Compound Reading)',
          rightText: 'Used when kanji combine into 2-kanji words: 富士山 (ふじ・さん), 食事 (しょく・じ)',
        },
        takeaway: 'From this point forward, every page in the book will introduce 2–4 new kanji right where you see them—with meaning, readings, and how to write them!',
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · Kanji Stroke-Order Rules',
        instructions: 'Apply the 6 universal stroke-order rules.',
        exercises: [
          {
            prompt: 'When drawing a box kanji like 日 or 国, when do you draw the bottom closing line?',
            sentenceWithBlank: 'Always draw the bottom closing line [ _ ].',
            options: ['Last (after filling the inside)', 'First', 'Before the left wall', 'Right after the top'],
            answer: 'Last (after filling the inside)',
            explanation: 'Rule 5: Outside frame (left + top-right), fill the inside, then close the bottom last.',
          },
          {
            prompt: 'When two strokes cross like 十 (ten), which stroke comes first?',
            sentenceWithBlank: 'Draw the [ _ ] stroke first, then the vertical stroke.',
            options: ['horizontal', 'vertical', 'bottom', 'diagonal'],
            answer: 'horizontal',
            explanation: 'Rule 3: Horizontal before vertical.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'In what order do you draw a symmetrical kanji like 水 (water) or 小 (small)?',
        audioText: 'みず',
        options: [
          { label: 'Center stroke first, then left, then right', isCorrect: true },
          { label: 'Right side first, then center', isCorrect: false },
          { label: 'Bottom to top', isCorrect: false },
          { label: 'Close the box first', isCorrect: false },
        ],
        gentleTip: 'Rule 4: For symmetrical kanji (小, 水), draw the center line first!',
      },
    ],
  },
];
