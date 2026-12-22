import { BookChapter } from './types';

/**
 * Comprehensive Listening & Active Output Expansion (Volumes 1–6)
 * Covers natural spoken contractions, indirect refusals, all 5 JLPT listening task types,
 * and structured free_output production tasks at every level from Pre-N5 to N1.
 */

export const VOLUME_1_OUTPUT_LAB: BookChapter = {
  id: 'v1_listening_output_lab',
  partNumber: 1,
  partTitle: 'Volume 1 · From Zero to Your First Real Japanese',
  chapterNumber: 60,
  title: 'Volume 1 Listening & Speaking Lab: Rhythm, Minimal Pairs & First Output',
  subtitle: 'Train your ear to distinguish long vs. short vowels, double consonants (っ), and produce your own self-introduction.',
  tag: 'Listening',
  pages: [
    {
      kind: 'listening',
      heading: 'Pre-N5 Listening 1 · Vowel Length & Double Consonant Traps',
      jlptLevel: 'N5',
      taskType: 'ポイント理解 (Point)',
      scenario: 'A receptionist confirms a guest’s name and room request.',
      script: [
        {
          speaker: '受付',
          japanese: 'お名前は「おの」さんですか、「おおの」さんですか。',
          english: 'Is your name Ono-san or Oono-san?',
        },
        {
          speaker: '客',
          japanese: '「おおの」です。「お」がふたつです。それから、きってを三まいください。',
          english: 'It is Oono. Two "o"s. Also, please give me three stamps.',
        },
      ],
      questions: [
        {
          question: 'お客さんの名前はどれですか。',
          options: ['おおの', 'おの', 'おのの', 'おお'],
          answer: 'おおの',
          explanation: 'Long vowel おおの ("two o’s") vs. short おの.',
        },
        {
          question: 'お客さんは何を買いましたか。',
          options: ['きって (stamps)', 'きて (come)', 'きっぷ (ticket)', 'きってん (café)'],
          answer: 'きって (stamps)',
          explanation: 'Double consonant っ in きって (stamps) vs. きて (please come).',
        },
      ],
    },
    {
      kind: 'free_output',
      heading: 'Volume 1 Active Output · Self-Introduction & Polite Request',
      jlptLevel: 'Pre-N5',
      prompt: 'Write 3–4 short Hiragana/Katakana sentences introducing yourself, where you are from, and politely asking for water or coffee.',
      requirements: [
        'Use は (wa) and です (desu) accurately.',
        'Include at least one Katakana country or drink word and ください.',
      ],
      modelAnswer: 'はじめまして。わたしは アレックス です。カナダから きました。コーヒーを ください。よろしく おねがいします。',
      modelEnglish: 'Nice to meet you. I am Alex. I came from Canada. Coffee, please. Nice to meet you.',
      selfCheckRubric: [
        'Did I write the topic particle as は (not わ)?',
        'Did I use を before ください when ordering?',
        'Did I end with よろしく おねがいします?',
      ],
    },
  ],
  quickCheck: [
    {
      prompt: 'Why is the tiny っ in きって (stamp) critical when listening?',
      audioText: 'きって',
      options: [
        { label: 'It adds a full silent beat that changes the word’s meaning', isCorrect: true },
        { label: 'It is silent and does not affect meaning', isCorrect: false },
        { label: 'It always makes the vowel longer', isCorrect: false },
        { label: 'It means the sentence is a question', isCorrect: false },
      ],
      gentleTip: 'Every mora (including っ and ん) gets one full beat.',
    },
  ],
};

export const VOLUME_2_LISTENING_OUTPUT_2: BookChapter = {
  id: 'v2_listening_output_lab2',
  partNumber: 2,
  partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji',
  chapterNumber: 130,
  title: 'Volume 2 Listening & Speaking Lab II: Schedules, Negatives & Daily Output',
  subtitle: 'Catch N5 negative-verb traps, location particles, and write a full daily routine without romaji.',
  tag: 'Listening',
  pages: [
    {
      kind: 'listening',
      heading: 'N5 Listening 4 · Weekend Plan Revision (Task-Based)',
      jlptLevel: 'N5',
      taskType: '課題理解 (Task-Based)',
      scenario: 'Two friends decide when and where to meet on Sunday.',
      script: [
        {
          speaker: '山本',
          japanese: '日曜日の映画、十時からですね。九時半に駅のまえで会いましょうか。',
          english: 'Sunday’s movie starts at 10:00, right? Shall we meet in front of the station at 9:30?',
        },
        {
          speaker: 'リー',
          japanese: 'あ、その日は電車がおそいので、九時半はちょっとむずかしいです。十時十五分まえに、映画館のいりぐちはどうですか。',
          english: 'Ah, trains are slow that day, so 9:30 is a bit difficult. How about 9:45 at the movie theater entrance?',
        },
        {
          speaker: '山本',
          japanese: 'わかりました。じゃあ、そうしましょう。',
          english: 'Got it. Then let’s do that.',
        },
      ],
      questions: [
        {
          question: '二人は日曜日の何時にどこで会いますか。',
          options: [
            '9時45分に映画館の入り口',
            '9時30分に駅の前',
            '10時に駅の前',
            '10時15分に映画館の入り口',
          ],
          answer: '9時45分に映画館の入り口',
          explanation: '「十時十五分まえ」= 15 minutes before 10:00 (9:45), and the location changed to 映画館のいりぐち.',
        },
      ],
    },
    {
      kind: 'free_output',
      heading: 'Volume 2 Active Output · Daily Routine & Invitation',
      jlptLevel: 'N5',
      prompt: 'Write 4–5 sentences describing your weekday morning routine and inviting a friend to lunch.',
      requirements: [
        'Use time + に, place + で, and object + を.',
        'Include one invitation using 〜ませんか.',
      ],
      modelAnswer: 'まいあさ 七時に おきます。うちで パンと コーヒーを たべます。八時に バスで かいしゃへ いきます。きょう 十二時に レストランで ひるごはんを たべませんか。',
      modelEnglish: 'Every morning I wake up at 7:00. I eat bread and coffee at home. At 8:00 I go to the company by bus. Won’t you eat lunch at a restaurant at 12:00 today?',
      selfCheckRubric: [
        'Did I use で for action location (うちで・レストランで) and へ/に for destination?',
        'Did I end the invitation with 〜ませんか?',
      ],
    },
  ],
  quickCheck: [
    {
      prompt: 'What does 「十時十五分まえ」 mean?',
      audioText: '十時十五分まえ',
      options: [
        { label: '9:45 (15 minutes before 10:00)', isCorrect: true },
        { label: '10:15 (15 minutes after 10:00)', isCorrect: false },
        { label: '10:00 sharp', isCorrect: false },
        { label: '15:10', isCorrect: false },
      ],
      gentleTip: '〜分まえ = minutes BEFORE the hour.',
    },
  ],
};

export const VOLUME_3_LISTENING_OUTPUT_2: BookChapter = {
  id: 'v3_listening_output_lab2',
  partNumber: 3,
  partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan',
  chapterNumber: 198,
  title: 'Volume 3 Listening & Speaking Lab II: Casual Contractions & N4 Output',
  subtitle: 'Decode real-world spoken contractions (〜ちゃう・〜とく・〜てる) and produce conditional + giving/receiving sentences.',
  tag: 'Listening',
  pages: [
    {
      kind: 'listening',
      heading: 'N4 Listening 4 · Spoken Contractions in a Sharehouse',
      jlptLevel: 'N4',
      taskType: 'ポイント理解 (Point)',
      scenario: 'Roommates talk quickly using natural casual contractions.',
      script: [
        {
          speaker: 'ケン',
          japanese: 'あ、冷蔵庫のプリン、ぼくが食べちゃった。ごめん！',
          english: 'Oh, I accidentally ate the pudding in the fridge. Sorry!',
        },
        {
          speaker: 'ミキ',
          japanese: 'えー、楽しみにしてたのに！じゃあ、帰りにコンビニで買っといてよ。',
          english: 'What, I was looking forward to it! Then buy one at the convenience store on your way back.',
        },
        {
          speaker: 'ケン',
          japanese: 'わかった、すぐ買ってきとく。',
          english: 'Got it, I’ll go buy it in advance.',
        },
      ],
      questions: [
        {
          question: 'ミキさんはケンさんに何をしてほしいと言っていますか。',
          options: [
            '帰りにコンビニでプリンを買っておくこと',
            '今すぐ料理を作ること',
            '冷蔵庫を掃除しておくこと',
            '明日の朝まで待つこと',
          ],
          answer: '帰りにコンビニでプリンを買っておくこと',
          explanation: '買っといて = 買っておいて (buy in advance); 食べちゃった = 食べてしまった (ate by mistake).',
        },
      ],
    },
    {
      kind: 'free_output',
      heading: 'Volume 3 Active Output · Advice & Experience (N4)',
      jlptLevel: 'N4',
      prompt: 'Write a 4–5 sentence message giving travel advice to a friend visiting Japan for the first time.',
      requirements: [
        'Use 〜たことがあります (experience) and 〜たほうがいいです (advice).',
        'Use at least one conditional (〜たら or 〜ば).',
      ],
      modelAnswer: 'わたしは 去年 京都へ 行ったことがあります。春に 行ったら、とても きれいですよ。でも、バスは こむので、電車を 使ったほうがいいです。わからなかったら、駅の人に 聞いてみてください。',
      modelEnglish: 'I have been to Kyoto last year. If you go in spring, it is very pretty. However, buses get crowded, so you had better use the train. If you don’t understand, try asking station staff.',
      selfCheckRubric: [
        'Did I attach 〜たことがあります to past-plain form?',
        'Did I use 〜たほうがいいです for concrete advice?',
      ],
    },
  ],
  quickCheck: [
    {
      prompt: 'In casual spoken Japanese, what does 「忘れちゃった」 stand for?',
      audioText: '忘れちゃった',
      options: [
        { label: '忘れてしまった (completely/accidentally forgot)', isCorrect: true },
        { label: '忘れておいた (forgot in advance)', isCorrect: false },
        { label: '忘れなければならなかった (had to forget)', isCorrect: false },
        { label: '忘れていた (was forgetting)', isCorrect: false },
      ],
      gentleTip: '〜てしまう contracts to 〜ちゃう; 〜ておく contracts to 〜とく.',
    },
  ],
};

export const VOLUME_4_LISTENING_OUTPUT_2: BookChapter = {
  id: 'v4_listening_output_lab2',
  partNumber: 4,
  partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace',
  chapterNumber: 266,
  title: 'Volume 4 Listening & Speaking Lab II: Indirect Refusals, Keigo & Workplace Output',
  subtitle: 'Recognize soft Japanese refusals (ちょっと…・検討します), honorific/humble traps, and write a polite business email.',
  tag: 'Listening',
  pages: [
    {
      kind: 'listening',
      heading: 'N3 Listening 4 · Soft Refusal & Schedule Negotiation',
      jlptLevel: 'N3',
      taskType: '即時応答 (Quick Response)',
      scenario: 'A colleague invites another to dinner, and a client responds to a quote.',
      script: [
        {
          speaker: '同僚',
          japanese: '今夜、みんなで飲みに行くんだけど、高橋さんもどう？',
          english: 'Everyone is going for drinks tonight—how about you, Takahashi?',
        },
        {
          speaker: '高橋',
          japanese: 'ああ、誘ってくれてありがとう。ただ、今日はちょっと…。また今度ぜひ！',
          english: 'Ah, thanks for inviting me. It’s just that today is a bit… Definitely next time!',
        },
      ],
      questions: [
        {
          question: '高橋さんは今夜の飲み会に行きますか。',
          options: [
            '行かない（やわらかく断っている）',
            '少し遅れて必ず行く',
            '別の店なら行く',
            'まだ決めていないので後で連絡する',
          ],
          answer: '行かない（やわらかく断っている）',
          explanation: '「今日はちょっと…」followed by 「また今度」is the classic polite Japanese refusal.',
        },
      ],
    },
    {
      kind: 'free_output',
      heading: 'Volume 4 Active Output · Polite Business Reschedule Email (N3)',
      jlptLevel: 'N3',
      prompt: 'Write a 4–5 sentence polite business email to a client asking to move Thursday’s 2:00 PM meeting to Friday afternoon.',
      requirements: [
        'Use cushion phrases (恐れ入りますが / お忙しいところ).',
        'Use 〜ていただけますでしょうか or 〜ていただけませんか.',
      ],
      modelAnswer: 'いつも大変お世話になっております。お忙しいところ恐れ入りますが、木曜日の14時に予定していた打ち合わせの日程を変更していただけないでしょうか。急な出張が入ってしまったため、金曜日の午後にお願いできますと幸いです。ご検討のほど、よろしくお願いいたします。',
      modelEnglish: 'Thank you very much for your continued support. I apologize for the inconvenience while you are busy, but could we possibly change the schedule of the meeting planned for Thursday at 14:00? Because a sudden business trip came up, I would appreciate it if we could hold it Friday afternoon. Thank you for your consideration.',
      selfCheckRubric: [
        'Did I open with いつもお世話になっております and a cushion phrase?',
        'Did I give a brief reason using 〜ため / ので and make a polite request?',
      ],
    },
  ],
  quickCheck: [
    {
      prompt: 'When a Japanese speaker says 「今週はちょっと…」, what do they almost always mean?',
      audioText: '今週はちょっと',
      options: [
        { label: 'A polite refusal ("This week won’t work")', isCorrect: true },
        { label: 'An enthusiastic "Yes, let’s do it!"', isCorrect: false },
        { label: 'Asking for a slightly larger portion', isCorrect: false },
        { label: 'Saying the meeting is only 5 minutes', isCorrect: false },
      ],
      gentleTip: 'Trailing off with ちょっと… avoids direct 「いいえ」 while clearly declining.',
    },
  ],
};

export const VOLUME_5_LISTENING_OUTPUT_2: BookChapter = {
  id: 'v5_listening_output_lab2',
  partNumber: 5,
  partTitle: 'Volume 5 · Upper-Intermediate N2: Formal Structures & Nuance',
  chapterNumber: 337,
  title: 'Volume 5 Listening & Speaking Lab II: N2 Lecture Synthesis & Formal Proposal',
  subtitle: 'Track N2 lecture pivots (〜にもかかわらず・〜に際して) and produce a structured N2 workplace proposal.',
  tag: 'Listening',
  pages: [
    {
      kind: 'listening',
      heading: 'N2 Listening 4 · Corporate Sustainability Briefing (Main Idea)',
      jlptLevel: 'N2',
      taskType: '概要理解 (Main Idea)',
      scenario: 'A department head explains why packaging redesign failed last year and what must change.',
      script: [
        {
          speaker: '課長',
          japanese: '昨年、環境負荷を下げるために紙製の容器に切り替えましたが、輸送中に破損が相次ぎ、結局クレームが増えてしまいました。環境に配慮すること自体は不可欠ですが、強度やコストを度外視しては事業として成り立ちません。今後は素材メーカーと共同で耐久テストを重ねたうえで、段階的に導入を進めるべきだと考えています。',
          english: 'Last year we switched to paper containers to reduce environmental impact, but breakage occurred repeatedly during transit and complaints ended up rising. Caring for the environment itself is essential, but if we disregard strength and cost it cannot work as a business. Going forward, I believe we should conduct durability tests jointly with material makers before rolling it out in phases.',
        },
      ],
      questions: [
        {
          question: '課長が最も主張したいことは何か。',
          options: [
            '耐久テストを共同で行い、強度とコストを両立させた上で段階的に導入すべきだ',
            '環境対策はコストがかかるため、紙製容器の導入は完全に諦めるべきだ',
            'クレームを無視してでも、来月から全商品を一斉に紙製に切り替えるべきだ',
            '輸送会社の責任を追及し、損害賠償を請求すべきだ',
          ],
          answer: '耐久テストを共同で行い、強度とコストを両立させた上で段階的に導入すべきだ',
          explanation: 'The manager balances environmental goals with durability/cost and proposes joint testing + phased rollout.',
        },
      ],
    },
    {
      kind: 'free_output',
      heading: 'Volume 5 Active Output · N2 Structured Proposal Paragraph',
      jlptLevel: 'N2',
      prompt: 'Write a 4–5 sentence N2-level proposal arguing for flexible remote-work hours in your company.',
      requirements: [
        'Use at least two N2 connectors/patterns (e.g., 〜を踏まえ, 〜にあたって, 〜ざるを得ない, 〜ものの).',
        'Acknowledge one potential drawback before stating your solution.',
      ],
      modelAnswer: '通勤負担の増加を踏まえ、柔軟な勤務制度の導入を検討すべき時期に来ている。確かに、対面での意思疎通が減る懸念はあるものの、定例会議の時間を固定することで連携は維持できる。導入にあたっては、まず希望部署で試験運用を行い、課題を洗い出したうえで全社展開するのが現実的だ。',
      modelEnglish: 'In light of increasing commuting burdens, the time has come to consider introducing a flexible work system. While there are indeed concerns that face-to-face communication may decrease, coordination can be maintained by fixing regular meeting times. Upon introduction, it is realistic to first run a pilot in willing departments, identify issues, and then roll it out company-wide.',
      selfCheckRubric: [
        'Did I use 〜を踏まえ and 〜にあたって with accurate noun/verb connections?',
        'Did I include a balanced concession (確かに〜ものの)?',
      ],
    },
  ],
  quickCheck: [
    {
      prompt: 'In N2/N1 lectures, what does 「〜を度外視しては成り立たない」 mean?',
      audioText: '度外視',
      options: [
        { label: 'It cannot succeed if you completely ignore/disregard ~', isCorrect: true },
        { label: 'It works best when you look outside', isCorrect: false },
        { label: 'It only applies to foreign companies', isCorrect: false },
        { label: 'It means ~ is optional', isCorrect: false },
      ],
      gentleTip: '度外視 (どがいし) = completely ignoring/leaving out of consideration.',
    },
  ],
};

export const VOLUME_6_N1_LISTENING_OUTPUT_PACK: BookChapter[] = [
  {
    id: 'v6_n1_listening_mastery_3',
    partNumber: 6,
    partTitle: 'Volume 6 · Advanced N1 Mastery: Classical Stems, Reading & Exam Synthesis',
    chapterNumber: 377,
    title: 'N1 Listening Lab III: Natural-Speed Reductions, Lectures & Rapid Traps',
    subtitle: 'Master N1 課題理解, 概要理解 (unseen-option lectures), and rapid 即時応答 traps including implied refusal and humble keigo.',
    tag: 'Listening',
    pages: [
      {
        kind: 'listening',
        heading: 'N1 Listening 5 · Task Prioritization Under Constraints (課題理解)',
        jlptLevel: 'N1',
        taskType: '課題理解 (Task-Based)',
        scenario: 'A museum curator gives instructions to an assistant before an international exhibition opens.',
        script: [
          {
            speaker: '学芸員',
            japanese: '明日の特別展の開会式だけど、海外からの来賓用パンフレットの誤植が見つかってね。印刷所の差し替えは夕方になるから、君にはまず展示室の温湿度センサーの最終点検を済ませておいてもらいたい。来賓の席次表の確認は、そのあとで十分間に合うよ。あ、報道向けのプレスリリースはさっき僕が送っておいたから触らなくていいよ。',
            english: 'About tomorrow’s special exhibition opening—a typo was found in the pamphlet for overseas guests. The printer’s replacement won’t arrive until evening, so first I want you to finish the final check of the gallery’s temperature/humidity sensors. Checking the guest seating chart can wait until after that. Oh, I already sent out the press release earlier, so you don’t need to touch it.',
          },
        ],
        questions: [
          {
            question: 'アシスタントが最初にしなければならないことは何か。',
            options: [
              '展示室の温湿度センサーを点検すること',
              '印刷所にパンフレットの差し替えを取りに行くこと',
              '来賓の席次表を確認すること',
              '報道向けのプレスリリースを送信すること',
            ],
            answer: '展示室の温湿度センサーを点検すること',
            explanation: 'Press release is already done; seating chart is "after that"; pamphlet arrives in the evening. First task: 「まず展示室の温湿度センサーの最終点検」.',
          },
        ],
      },
      {
        kind: 'listening',
        heading: 'N1 Listening 6 · Academic Lecture Main Idea (概要理解)',
        jlptLevel: 'N1',
        taskType: '概要理解 (Main Idea)',
        scenario: 'A linguistics professor lectures on why endangered dialects matter beyond nostalgia.',
        script: [
          {
            speaker: '教授',
            japanese: '地域の方言が消滅しつつある現状に対し、「文化的な懐かしさが失われるのは寂しい」という情緒的な議論ばかりが先行しがちです。しかし、言語学の観点から見れば、方言の消失は単なる郷愁の問題にとどまりません。地域特有の自然環境や生業に根ざした語彙体系が失われることは、人類が数百年かけて蓄積してきた環境適応の知恵そのものを喪失することにほかならないのです。',
            english: 'Regarding the ongoing disappearance of regional dialects, emotional arguments like "it is sad to lose cultural nostalgia" tend to dominate. However, from a linguistic perspective, the loss of dialects goes beyond mere nostalgia. Losing a vocabulary system rooted in a region’s natural environment and livelihoods is nothing other than losing the very wisdom of environmental adaptation accumulated over centuries.',
          },
        ],
        questions: [
          {
            question: '教授が方言の消失を問題視している最大の理由は何か。',
            options: [
              '地域の自然や生活に根ざした環境適応の知恵そのものが失われるから',
              '観光地としての懐かしさが減り、旅行者が減少するから',
              '標準語だけでは日常会話がまったく成立しなくなるから',
              '方言を話す高齢者の数が急に増えすぎているから',
            ],
            answer: '地域の自然や生活に根ざした環境適応の知恵そのものが失われるから',
            explanation: 'Dismisses pure nostalgia (郷愁の問題にとどまりません) and states the core thesis after にほかならない.',
          },
        ],
      },
      {
        kind: 'listening',
        heading: 'N1 Listening 7 · Rapid Quick Response (即時応答): Implied Refusal & Idioms',
        jlptLevel: 'N1',
        taskType: '即時応答 (Quick Response)',
        scenario: 'Three rapid N1 exchanges testing soft business refusal, idiomatic concessions, and spoken contractions.',
        script: [
          {
            speaker: '取引先',
            japanese: 'お忙しいところ恐縮ですが、今週中のご回答は厳しいでしょうか。',
            english: 'I hate to impose while you are busy, but would a reply within this week be difficult?',
          },
          {
            speaker: '先輩',
            japanese: 'この企画、理想論としてはわかるんだけど、予算面でいかんせん無理があるよね。',
            english: 'I understand this proposal as an ideal, but regrettably, on budget it is just unrealistic.',
          },
          {
            speaker: '同僚',
            japanese: 'さっきの会議、結局うやむやのうちに終わっちゃったね。',
            english: 'That meeting earlier ended up finishing vaguely without a clear conclusion, didn’t it?',
          },
        ],
        questions: [
          {
            question: '「今週中のご回答は厳しいでしょうか。」への最も適切な応答はどれか。',
            options: [
              '申し訳ございません。社内で精査のうえ、来週月曜までには必ずお返事いたします。',
              'はい、厳しいので先週お送りしました。',
              'いいえ、恐縮ですので回答は不要です。',
              'ええ、今週中に厳しく叱っておきます。',
            ],
            answer: '申し訳ございません。社内で精査のうえ、来週月曜までには必ずお返事いたします。',
            explanation: 'Declines politely and offers a concrete alternative deadline (来週月曜までに).',
          },
          {
            question: '「予算面でいかんせん無理があるよね。」への最も適切な応答はどれか。',
            options: [
              'そうですね、規模を縮小するなど現実的な線に落とし込む必要がありますね。',
              'いいえ、無理があるからこそ予算をゼロにしましょう。',
              'はい、いかんせん理想論なので完璧に実現できます。',
              'ええ、予算はもう十分足りていますね。',
            ],
            answer: 'そうですね、規模を縮小するなど現実的な線に落とし込む必要がありますね。',
            explanation: 'いかんせん = regrettably / despite one’s wishes; responding with a realistic scaling-down fits naturally.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'What does the N1 adverb 「いかんせん」 signal in spoken or written Japanese?',
        audioText: 'いかんせん',
        options: [
          { label: '"Regrettably / unfortunately, despite wanting to..." (acknowledging an unavoidable constraint)', isCorrect: true },
          { label: '"Without a single doubt, it will succeed"', isCorrect: false },
          { label: '"Approximately 1,000 items"', isCorrect: false },
          { label: '"Immediately without thinking"', isCorrect: false },
        ],
        gentleTip: 'いかんせん (如何せん) literally means "what can one do?" — used before stating an unavoidable obstacle.',
      },
    ],
  },
  {
    id: 'v6_n1_active_output_studio',
    partNumber: 6,
    partTitle: 'Volume 6 · Advanced N1 Mastery: Classical Stems, Reading & Exam Synthesis',
    chapterNumber: 378,
    title: 'N1 Listening Lab IV & Active Output Studio: Debate, Rebuttal & Formal Writing',
    subtitle: 'Synthesize multi-speaker N1 debates (統合理解) and produce high-register N1 essays, executive summaries, and polite pushback.',
    tag: 'Listening',
    pages: [
      {
        kind: 'listening',
        heading: 'N1 Listening 8 · Integrated Policy Debate (統合理解): Municipal Transit',
        jlptLevel: 'N1',
        taskType: '統合理解 (Integrated)',
        scenario: 'A city planner presents four transit proposals, followed by two committee members weighing trade-offs.',
        script: [
          {
            speaker: '都市計画課',
            japanese: '中心部の渋滞対策として四案を検討しています。A案は中心部への自家用車乗り入れ全面禁止、B案は時間帯別の課金制導入、C案は市営バスの24時間無料化、D案は郊外に大規模駐車場を新設してシャトルバスを運行するパーク・アンド・ライド方式です。',
            english: 'We are considering four plans for downtown congestion. Plan A bans private cars completely. Plan B introduces time-based congestion pricing. Plan C makes city buses free 24 hours. Plan D builds large suburban lots with shuttle buses (park-and-ride).',
          },
          {
            speaker: '男性委員',
            japanese: 'A案の全面禁止は商店街の反発が強すぎて合意形成が困難でしょう。C案の24時間無料化は深夜の運転手不足と財源を考えると現実的ではありません。',
            english: 'Plan A’s total ban would draw too much pushback from shopping districts, making consensus hard. Plan C’s 24-hour free buses aren’t realistic given late-night driver shortages and funding.',
          },
          {
            speaker: '女性委員',
            japanese: 'B案の課金制も悪くありませんが、システム導入に数年かかりますし、逆進性の批判も出かねません。既存の郊外用地を転用できるなら、比較的早期に効果が見込めるD案を軸に詰めるのが得策ですね。',
            english: 'Plan B’s pricing isn’t bad, but installing the system takes years and could draw criticism for being regressive. If we can repurpose existing suburban land, refining Plan D for relatively early results is the wisest move.',
          },
        ],
        questions: [
          {
            question: '委員の二人は最終的にどの案を中心に検討することにしましたか。',
            options: [
              'D案（郊外駐車場とシャトルバスの併用）',
              'A案（自家用車乗り入れの全面禁止）',
              'B案（時間帯別の課金制）',
              'C案（市営バスの24時間無料化）',
            ],
            answer: 'D案（郊外駐車場とシャトルバスの併用）',
            explanation: 'A (merchant backlash), C (driver shortage & budget), and B (system delay & regressive critique) are eliminated, leaving D.',
          },
        ],
      },
      {
        kind: 'free_output',
        heading: 'N1 Active Output 1 · Executive Summary & Polite Pushback (Keigo)',
        jlptLevel: 'N1',
        prompt: 'Write a 4–5 sentence N1-level business message politely pushing back on an unrealistic client deadline while proposing a phased delivery.',
        requirements: [
          'Use N1 formal humility/cushioning (誠に恐縮ではございますが / ご要望に沿いかねる部分があり).',
          'Use 〜ざるを得ない or 〜かねない to explain the quality risk, and propose a concrete alternative.',
        ],
        modelAnswer: '平素は格別のご高配を賜り、厚く御礼申し上げます。ご提示いただいた納期につきまして、社内で精査いたしましたところ、品質検証の工程を短縮せざるを得ず、思わぬ不具合を招きかねない状況でございます。誠に恐縮ではございますが、まずは主要機能を今月末に先行納品し、残りの拡張機能は来月中旬にお納めする段階的導入をご検討いただけないでしょうか。何卒ご理解賜りますようお願い申し上げます。',
        modelEnglish: 'We deeply appreciate your continued patronage. Having thoroughly reviewed your proposed deadline internally, we would be forced to shorten our quality-verification process, which risks causing unforeseen defects. We are truly sorry to impose, but would you consider a phased rollout in which we deliver core features at the end of this month and the remaining extensions in mid-next month? We humbly ask for your understanding.',
        selfCheckRubric: [
          'Did I avoid blunt refusals while clearly stating the quality risk (〜かねない)?',
          'Did I maintain consistent ございます・いたします・賜る register?',
        ],
      },
      {
        kind: 'free_output',
        heading: 'N1 Active Output 2 · Editorial Synthesis & Counter-Argument (である体)',
        jlptLevel: 'N1',
        prompt: 'Write a 4–5 sentence N1 editorial paragraph evaluating whether university entrance exams should prioritize essay/interview assessments over standardized tests.',
        requirements: [
          'Maintain strict である/だ written register throughout.',
          'Include at least two N1 patterns (e.g., 〜きらいがある, 〜にほかならない, 〜とはいえ, 〜てやまない).',
        ],
        modelAnswer: '思考力や表現力を測るうえで、小論文や面接を重視すべきだという議論には一定の妥当性がある。とはいえ、評価基準の客観性を欠いたまま主観的選抜へ傾けば、かえって家庭環境による格差を拡大させかねない。重要なのは、筆記試験を単純な暗記競争と切り捨てるのではなく、両者の長所を組み合わせた公正な評価軸を模索することにほかならない。',
        modelEnglish: 'There is a degree of validity to the argument that essays and interviews should be emphasized to measure thinking and expression. Even so, if selection tilts toward subjective evaluation without objective criteria, it risks widening disparities based on family background. What matters is not dismissing written exams as mere rote competition, but nothing other than seeking a fair evaluation framework that combines the strengths of both.',
        selfCheckRubric: [
          'Did I keep である/だ consistent (zero です・ます)?',
          'Did I refute a one-sided view (とはいえ〜かえって) before stating my thesis (〜にほかならない)?',
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which N1 phrase politely declines a request in formal business writing without sounding abrupt?',
        audioText: 'ご要望に沿いかねます',
        options: [
          { label: '誠に恐縮ですが、ご要望に沿いかねます', isCorrect: true },
          { label: '絶対に無理なので諦めてください', isCorrect: false },
          { label: 'ご要望に沿いかねないです', isCorrect: false },
          { label: 'ご要望を無視させていただきます', isCorrect: false },
        ],
        gentleTip: '〜かねる = unable to / hesitant to (formal refusal). Never confuse it with 〜かねない (risk of bad outcome).',
      },
    ],
  },
];
