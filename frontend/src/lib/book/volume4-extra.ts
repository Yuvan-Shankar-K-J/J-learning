import type { BookChapter } from './types';

export const VOLUME_4_EXTRA: BookChapter[] = [
  // =========================================================================
  // CHAPTER 135
  // =========================================================================
  {
    id: 'vol4-ch135',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 135,
    title: 'Keigo Masterclass 1: Respectful Language in Shops & Offices',
    subtitle: 'Elevate the listener with いらっしゃる, おっしゃる, めしあがる, ご覧になる, and お〜になる.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'What Respectful Language (Sonkeigo) Really Does',
        body: [
          'Imagine you are holding an invisible spotlight. In everyday Japanese, you shine that light evenly on everyone. When you step into a shop, speak to a client, or talk with a teacher or boss, respectful language—called sonkeigo (尊敬語)—lifts the spotlight high above the other person to show appreciation for their time and position.',
          'The golden rule of sonkeigo is simple: you NEVER use respectful verbs for yourself or your own family when talking to outsiders. Respectful verbs belong strictly to what the customer, teacher, boss, or honored guest does. You elevate their actions, never your own.',
          'Even if you do not work in a Tokyo office yet, you will hear these verbs every single day in Japan—at convenience stores, restaurants, train stations, and clinics. Knowing them means you will immediately understand what clerks and colleagues are asking you.'
        ],
        comparison: {
          leftLabel: 'Plain / Polite (You & Everyone)',
          leftText: '田中さんは東京に行きます。 (Tanaka is going to Tokyo.)',
          rightLabel: 'Respectful Sonkeigo (Elevating Tanaka)',
          rightText: '田中様は東京にいらっしゃいます。 (Mr./Ms. Tanaka is going to Tokyo.)'
        },
        takeaway: 'Sonkeigo lifts the other person’s actions up. Never apply a respectful verb to yourself.'
      },
      {
        kind: 'items',
        heading: 'The Big Five Special Respectful Verbs',
        intro: 'Instead of twisting normal verbs, Japanese swaps out the most common daily actions for special, elegant verbs. Meet the five stars you will hear everywhere.',
        itemType: 'vocab',
        items: [
          {
            id: 'v4-135-1',
            japanese: 'いらっしゃる',
            romaji: 'irassharu',
            english: 'to go / to come / to be (respectful)',
            whyAndHow: 'One superstar verb replaces 行く, 来る, and いる! In polite speech it becomes いらっしゃいます (notice the slightly unusual ます-stem いらっしゃい, which is also where いらっしゃいませ "Welcome!" comes from).'
          },
          {
            id: 'v4-135-2',
            japanese: 'おっしゃる',
            romaji: 'ossharu',
            english: 'to say / to tell (respectful)',
            whyAndHow: 'Replaces 言う (iu). Its polite form is おっしゃいます. You will often hear 「先生がおっしゃった通り」 ("just as the teacher said").'
          },
          {
            id: 'v4-135-3',
            japanese: 'めしあがる',
            romaji: 'meshiagaru',
            english: 'to eat / to drink (respectful)',
            whyAndHow: 'Replaces 食べる and 飲む. Waiters say 「どうぞおめしあがりください」 ("Please enjoy your meal") right as they set down your plate.'
          },
          {
            id: 'v4-135-4',
            japanese: 'ご覧になる',
            romaji: 'goran ni naru',
            english: 'to look / to watch / to read (respectful)',
            whyAndHow: 'Replaces 見る. Notice how ご覧 (goran) uses the kanji for "view" plus に なる. Shop staff say 「こちらをご覧ください」 ("Please take a look at this").'
          },
          {
            id: 'v4-135-5',
            japanese: 'なさる',
            romaji: 'nasaru',
            english: 'to do (respectful)',
            whyAndHow: 'Replaces する. Its polite form is なさいます. Use it for any noun+する action, like 「どうなさいますか」 ("What would you like to do?").'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'The Universal Formula: お + Verb Stem + になる',
        formula: 'お + [ます-stem of verb] + になる',
        formulaMeaning: 'Respectful way to describe someone else’s action',
        whyItWorks: 'What if a verb does not have a special respectful twin—like 待つ (to wait), 読む (to read), or 帰る (to go home)? Just take its ます-stem (drop ます), wrap it with お in front and になる at the end. It works like a polite velvet frame around almost any verb!',
        examples: [
          {
            japanese: '社長はもうお帰りになりました。',
            romaji: 'Shachō wa mō okaeri ni narimashita.',
            english: 'The company president has already gone home.',
            breakdown: '帰ります → stem 帰り → お帰りになる → お帰りになりました'
          },
          {
            japanese: '少々お待ちになってください。',
            romaji: 'Shōshō omachi ni natte kudasai.',
            english: 'Please wait just a moment.',
            breakdown: '待ちます → stem 待ち → お待ちになる → て-form お待ちになって'
          },
          {
            japanese: 'この本をお読みになりましたか。',
            romaji: 'Kono hon o oyomi ni narimashita ka.',
            english: 'Have you read this book?',
            breakdown: '読みます → stem 読み → お読みになる → お読みになりましたか'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'At a Traditional Bakery & Café',
        setting: 'A customer enters a cozy Kyoto café and speaks with the attentive staff member.',
        lines: [
          {
            speaker: 'Staff',
            japanese: 'いらっしゃいませ。何名様でいらっしゃいますか。',
            romaji: 'Irasshaimase. Nanmei-sama de irasshaimasu ka.',
            english: 'Welcome! How many people are in your party?'
          },
          {
            speaker: 'Customer',
            japanese: '一人です。窓の席は空いていますか。',
            romaji: 'Hitori desu. Mado no seki wa aite imasu ka.',
            english: 'Just one. Is a window seat available?'
          },
          {
            speaker: 'Staff',
            japanese: 'はい、どうぞ。メニューをご覧になって、お決まりになりましたらお呼びください。',
            romaji: 'Hai, dōzo. Menyū o goran ni natte, okimari ni narimashitara oyobi kudasai.',
            english: 'Yes, right this way. Please look over the menu, and call me once you have decided.'
          },
          {
            speaker: 'Staff',
            japanese: 'お待たせいたしました。抹茶ケーキでございます。どうぞごゆっくりめしあがりください。',
            romaji: 'Omatase itashimashita. Matcha kēki de gozaimasu. Dōzo goyukkuri meshiagari kudasai.',
            english: 'Thank you for waiting. Here is your matcha cake. Please take your time and enjoy it.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Culture Note: Why "Kanjiru" and "Iru" Have Rules',
        tipTitle: 'Never Over-Respect Yourself, and Watch Double Keigo!',
        body: [
          'When learners first discover お〜になる, they sometimes accidentally say 「私がお読みになりました」 ("I respectfully read it"). In Japanese, that sounds like crowning yourself king! Always switch back to plain polite forms (読みました) or humble forms (next chapter!) when talking about yourself.',
          'Also, avoid stacking two respectful patterns on the same verb, such as 「おっしゃられる」 or 「ご覧になられる」. One layer of respect is already elegant; doubling it sounds unnatural.'
        ],
        commonMistake: {
          wrong: '私は昨日、映画をご覧になりました。',
          right: '私は昨日、映画を見ました。(or 先生は映画をご覧になりました。)',
          why: 'ご覧になる is only for someone else’s action, never your own.'
        }
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Choosing the Right Respectful Verb',
        instructions: 'Select the natural respectful form to complete each sentence about a teacher, boss, or customer.',
        exercises: [
          {
            prompt: 'Ask a customer politely what they would like to drink.',
            sentenceWithBlank: 'お飲み物は何を＿＿＿ますか。',
            options: ['めしあがり', 'いただき', '食べ', 'まいり'],
            answer: 'めしあがり',
            explanation: 'めしあがる is the respectful verb for eating or drinking when speaking to a guest or customer.'
          },
          {
            prompt: 'Tell a visitor that the manager is in the conference room.',
            sentenceWithBlank: '部長は会議室に＿＿＿ます。',
            options: ['いらっしゃい', 'おっしゃい', 'なさい', 'ごらんになり'],
            answer: 'いらっしゃい',
            explanation: 'いらっしゃる replaces いる (to be) for respected people.'
          },
          {
            prompt: 'Ask your professor if they have already read your email.',
            sentenceWithBlank: '先生、私のメールを＿＿＿ましたか。',
            options: ['お読みになり', 'お読みし', 'おっしゃり', 'めしあがり'],
            answer: 'お読みになり',
            explanation: '読む uses the お + ます-stem + になる pattern: お読みになる.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which sentence correctly uses respectful language for a teacher?',
        audioText: '先生はもうお帰りになりました。',
        options: [
          { label: '先生はもうお帰りになりました。', sublabel: 'Sensei wa mō okaeri ni narimashita.', isCorrect: true },
          { label: '私はもうお帰りになりました。', sublabel: 'Watashi wa mō okaeri ni narimashita.', isCorrect: false },
          { label: '先生はもうお帰りしました。', sublabel: 'Sensei wa mō okaeri shimashita.', isCorrect: false }
        ],
        gentleTip: 'Respectful お〜になる elevates the teacher’s action, never your own!'
      },
      {
        prompt: 'What does ご覧になる (goran ni naru) replace?',
        audioText: 'こちらをご覧ください。',
        options: [
          { label: '見る (to look / see)', isCorrect: true },
          { label: '言う (to say)', isCorrect: false },
          { label: '食べる (to eat)', isCorrect: false }
        ],
        gentleTip: '覧 means "view", so ご覧になる is the respectful twin of 見る.'
      },
      {
        prompt: 'How do you say "What did the boss say?" respectfully?',
        audioText: '部長は何とおっしゃいましたか。',
        options: [
          { label: '部長は何とおっしゃいましたか。', isCorrect: true },
          { label: '部長は何といらっしゃいましたか。', isCorrect: false },
          { label: '部長は何となさいましたか。', isCorrect: false }
        ],
        gentleTip: 'おっしゃる is the respectful verb for 言う (to say).'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 136
  // =========================================================================
  {
    id: 'vol4-ch136',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 136,
    title: 'Keigo Masterclass 2: Humble Language & Business Calls',
    subtitle: 'Step down gracefully with まいる, いたす, 申す, 拝見する, お〜する, and cushion phrases.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Lowering Yourself to Lift Others (Kenjōgo)',
        body: [
          'If respectful language (sonkeigo) puts the other person on a stage, humble language—called kenjōgo (謙譲語)—takes a gentle bow yourself. You use humble verbs strictly for YOUR OWN actions (or your own company’s or family’s actions when speaking to outsiders) whenever those actions connect to someone you respect.',
          'Think of it like bowing your head: you do not bow someone else’s head! You only bow your own. By lowering your own action—saying "I humbly go," "I humbly look at your document," or "I humbly carry your bag"—you automatically show respect to the person on the receiving end.',
          'In Japanese offices and phone calls, humble language pairs with "cushion words" (クッション言葉, kusshon kotoba)—soft opening phrases that pad a request or refusal so it lands gently.'
        ],
        comparison: {
          leftLabel: 'Sonkeigo (Other Person’s Action)',
          leftText: 'お客様が資料をご覧になります。 (The client looks at the documents.)',
          rightLabel: 'Kenjōgo (Your Action Toward Client)',
          rightText: '私が資料を拝見します。 (I humbly look at your documents.)'
        },
        takeaway: 'Kenjōgo is only for your own (or your in-group’s) actions directed toward someone respected.'
      },
      {
        kind: 'items',
        heading: 'Essential Humble Verbs & Cushion Phrases',
        intro: 'Master these five humble verbs and three soft cushion phrases, and you will sound poised on any Japanese phone call.',
        itemType: 'vocab',
        items: [
          {
            id: 'v4-136-1',
            japanese: 'まいる (参る)',
            romaji: 'mairu',
            english: 'to go / to come (humble)',
            whyAndHow: 'Replaces 行く and 来る for yourself: 「明日、御社にまいります」 ("I will visit your company tomorrow"). Also used in 「電車がまいります」 ("The train is arriving")!'
          },
          {
            id: 'v4-136-2',
            japanese: 'いたす (致す)',
            romaji: 'itasu',
            english: 'to do (humble)',
            whyAndHow: 'Replaces する for yourself: 「確認いたします」 ("I will check right away"). Super common in emails and customer service.'
          },
          {
            id: 'v4-136-3',
            japanese: '申す / 申し上げる',
            romaji: 'mōsu / mōshiageru',
            english: 'to say / to be named (humble)',
            whyAndHow: 'Replaces 言う. Use 「田中と申します」 ("My name is Tanaka") when introducing yourself on the phone or in an interview.'
          },
          {
            id: 'v4-136-4',
            japanese: '拝見する',
            romaji: 'haiken suru',
            english: 'to look at / to read (humble)',
            whyAndHow: 'Replaces 見る when looking at something belonging to a respected person: 「メールを拝見しました」 ("I read your email").'
          },
          {
            id: 'v4-136-5',
            japanese: '恐れ入りますが',
            romaji: 'osoreirimasu ga',
            english: 'I am terribly sorry to trouble you, but… (cushion)',
            whyAndHow: 'A classic business cushion word used before asking a favor, asking someone’s name, or transferring a call.'
          },
          {
            id: 'v4-136-6',
            japanese: 'お手数ですが',
            romaji: 'otesū desu ga',
            english: 'Sorry for the bother, but… (cushion)',
            whyAndHow: 'Used when asking someone to take an action for you, like filling out a form or sending a file.'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'The Humble Frame: お + Verb Stem + する / いたす',
        formula: 'お + [ます-stem of verb] + する (or いたします)',
        formulaMeaning: 'Humble way to do something for someone else',
        whyItWorks: 'Notice how similar this looks to respectful お〜になる! The secret difference is the ending: になる is for THEM; する or いたします is for YOU doing something for them. For example, carrying a guest’s bag or sending them a map.',
        examples: [
          {
            japanese: 'お荷物をお持ちしましょうか。',
            romaji: 'Onimotsu o omochi shimashō ka.',
            english: 'Shall I carry your luggage for you?',
            breakdown: '持ちます → stem 持ち → お持ちする → お持ちしましょうか'
          },
          {
            japanese: 'すぐにお送りいたします。',
            romaji: 'Sugu ni ookuri itashimasu.',
            english: 'I will send it to you right away.',
            breakdown: '送ります → stem 送 → お送り + いたします (extra polite)'
          },
          {
            japanese: '駅までご案内します。',
            romaji: 'Eki made goannai shimasu.',
            english: 'I will guide you to the station.',
            breakdown: 'For Sino-Japanese する-verbs like 案内する, use ご instead of お: ご案内します'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Answering a Business Phone Call',
        setting: 'Kenji answers the office phone at Sakura Design. A client, Ms. Sato from Midori Foods, is calling.',
        lines: [
          {
            speaker: 'Kenji',
            japanese: 'お電話ありがとうございます。さくらデザインでございます。',
            romaji: 'Odenwa arigatō gozaimasu. Sakura Dezain de gozaimasu.',
            english: 'Thank you for calling. This is Sakura Design.'
          },
          {
            speaker: 'Ms. Sato',
            japanese: 'お世話になっております。みどり食品の佐藤と申します。山田様はいらっしゃいますか。',
            romaji: 'Osewa ni natte orimasu. Midori Shokuhin no Satō to mōshimasu. Yamada-sama wa irasshaimasu ka.',
            english: 'Thank you for your continued support. My name is Sato from Midori Foods. Is Mr. Yamada available?'
          },
          {
            speaker: 'Kenji',
            japanese: '佐藤様ですね。恐れ入りますが、山田はただいま外出しております。戻り次第、お電話差し上げましょうか。',
            romaji: 'Satō-sama desu ne. Osoreirimasu ga, Yamada wa tadaima gaishutsu shite orimasu. Modori shidai, odenwa sashiagemashō ka.',
            english: 'Ms. Sato, right. I am sorry, but Yamada is currently out of the office. Shall I have him call you as soon as he returns?'
          },
          {
            speaker: 'Ms. Sato',
            japanese: 'はい、お手数ですがよろしくお願いいたします。',
            romaji: 'Hai, otesū desu ga yoroshiku onegai itashimasu.',
            english: 'Yes, sorry for the trouble, and thank you very much.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Culture Note: Dropping "San" for Your Own Boss!',
        tipTitle: 'Inside vs. Outside (Uchi & Soto) on the Phone',
        body: [
          'Did you catch something surprising in the dialogue above? Ms. Sato asked for 「山田様」 (Mr. Yamada), but Kenji replied 「山田はただいま…」 without 様 or さん! Why did Kenji drop the honorific for his own coworker?',
          'In Japanese business culture, when you speak to someone outside your company (soto), everyone inside your company (uchi) belongs to your team. Giving your own boss a polite title like さん or 社長 to an outsider sounds like elevating your own team over the client. So to outsiders, you refer to your boss or coworkers simply by their last name!'
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Humble Actions & Phone Etiquette',
        instructions: 'Choose the best humble verb or cushion phrase for each business situation.',
        exercises: [
          {
            prompt: 'Introduce yourself politely on the phone: "My name is Alex."',
            sentenceWithBlank: 'アレックスと＿＿＿。',
            options: ['申します', 'おっしゃいます', 'いらっしゃいます', '拝見します'],
            answer: '申します',
            explanation: '申します is the humble verb for stating your name or saying something.'
          },
          {
            prompt: 'Tell a client you have read their proposal.',
            sentenceWithBlank: '企画書を＿＿＿ました。',
            options: ['拝見し', 'ご覧になり', 'めしあがり', 'なさい'],
            answer: '拝見し',
            explanation: '拝見する is the humble verb for looking at or reading something from a respected person.'
          },
          {
            prompt: 'Offer to explain the schedule to a guest.',
            sentenceWithBlank: 'スケジュールをご説明＿＿＿。',
            options: ['いたします', 'になります', 'いらっしゃいます', 'おっしゃいます'],
            answer: 'いたします',
            explanation: 'Because YOU are explaining to the guest, use the humble ending いたします (or します).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which phrase means "I will visit your office tomorrow" in humble keigo?',
        audioText: '明日、御社にまいります。',
        options: [
          { label: '明日、御社にまいります。', sublabel: 'Ashita, onsha ni mairimasu.', isCorrect: true },
          { label: '明日、御社にいらっしゃいます。', sublabel: 'Ashita, onsha ni irasshaimasu.', isCorrect: false },
          { label: '明日、御社になさいます。', sublabel: 'Ashita, onsha ni nasaimasu.', isCorrect: false }
        ],
        gentleTip: 'まいる is the humble verb for going or coming when you are the one moving.'
      },
      {
        prompt: 'Why do you drop さん when talking about your own manager to a client?',
        audioText: '山田はただいま外出しております。',
        options: [
          { label: 'Your manager is part of your in-group (uchi) when speaking to an outsider.', isCorrect: true },
          { label: 'Because you are angry at your manager.', isCorrect: false },
          { label: 'Because managers never use names in Japan.', isCorrect: false }
        ],
        gentleTip: 'In Japanese business, your whole company is humble toward clients.'
      },
      {
        prompt: 'Which cushion word softens a request like "please sign here"?',
        audioText: 'お手数ですが、こちらにお名前をお願いします。',
        options: [
          { label: 'お手数ですが (Otesū desu ga)', isCorrect: true },
          { label: 'おっしゃいますが (Osshaimasu ga)', isCorrect: false },
          { label: 'まいります (Mairimasu)', isCorrect: false }
        ],
        gentleTip: 'お手数ですが literally means "It is trouble for your hands, but…"'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 137
  // =========================================================================
  {
    id: 'vol4-ch137',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 137,
    title: 'Visual vs. Hearsay vs. Deduction',
    subtitle: 'See the difference between そうだ (eyes vs. ears), ようだ, みたいだ, and らしい.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'How Do You Know? Eyes, Ears, or Brain?',
        body: [
          'In English, we say "It looks like rain" or "I heard it’s going to rain" using small changes. Japanese is wonderfully precise: it marks HOW you got your information right at the end of the sentence!',
          'First, meet そうだ, which actually wears two completely different hats depending on what comes before it. When attached to a verb stem or adjective stem, そうだ means "I see it with my own eyes—it looks like it is about to happen!" When attached to a full plain sentence, そうだ means "I heard from someone or the news that…"',
          'Then we have ようだ (formal/written) and みたいだ (casual spoken), which mean "based on clues I’m seeing or sensing, it seems like…" Finally, らしい means "reliable sources or typical rumors say…" Understanding which sense you are using—eyes, ears, or detective brain—makes all four crystal clear.'
        ],
        comparison: {
          leftLabel: 'そうだ (Visual — Stem)',
          leftText: '雨が降りそうだ。 (Look at those dark clouds—it’s about to rain!)',
          rightLabel: 'そうだ (Hearsay — Full Plain Form)',
          rightText: '明日、雨が降るそうだ。 (I heard on the forecast that it will rain tomorrow.)'
        },
        takeaway: 'Stem + そうだ = your eyes; Full plain sentence + そうだ = your ears.'
      },
      {
        kind: 'builder',
        heading: 'How Each Form Connects',
        formula: 'V-stem / A-stem + そうだ (Visual)  |  Plain Form + そうだ (Hearsay)  |  Plain Form + ようだ / らしい',
        formulaMeaning: 'Four ways to express appearance, hearsay, and deduction',
        whyItWorks: 'Notice the tiny grammar clue for adjectives and nouns: with visual そうだ, drop い and な (おいしそうだ, 元気そうだ). With hearsay そうだ, ようだ, and らしい, keep the full plain sentence—and for ようだ, nouns take の (雨のようだ) and な-adjectives take な (静かなようだ).',
        examples: [
          {
            japanese: 'このケーキ、とてもおいしそうですね！',
            romaji: 'Kono kēki, totemo oishisō desu ne!',
            english: 'This cake looks so delicious!',
            breakdown: 'おいしい → drop い → おいし + そうだ (Visual impression)'
          },
          {
            japanese: 'ニュースによると、来週は寒いそうです。',
            romaji: 'Nyūsu ni yoru to, raishū wa samui sō desu.',
            english: 'According to the news, it will be cold next week.',
            breakdown: '寒い (full plain form) + そうです (Hearsay)'
          },
          {
            japanese: '玄関が濡れている。外は雨が降っているようだ。',
            romaji: 'Genkan ga nurete iru. Soto wa ame ga futte iru yō da.',
            english: 'The entryway is wet. It seems to be raining outside.',
            breakdown: 'Clue (wet floor) → 降っている + ようだ (Deduction)'
          },
          {
            japanese: '田中さんは来月、大阪に転勤するらしいよ。',
            romaji: 'Tanaka-san wa raigetsu, Ōsaka ni tenkin suru rashii yo.',
            english: 'I hear Tanaka is transferring to Osaka next month.',
            breakdown: 'Rumors / secondhand info → 転勤する + らしい'
          }
        ]
      },
      {
        kind: 'items',
        heading: 'Quick Nuance Guide: ようだ vs. みたいだ vs. らしい',
        intro: 'These three overlap a little, so keep these friendly mental pictures in mind.',
        itemType: 'vocab',
        items: [
          {
            id: 'v4-137-1',
            japanese: '〜ようだ',
            romaji: '~yō da',
            english: 'it seems that… (evidence-based / slightly formal)',
            whyAndHow: 'You noticed direct clues yourself (footprints, a smell, a sound) and drew a conclusion. Also used for metaphors: 「夢のようだ」 ("It’s like a dream").'
          },
          {
            id: 'v4-137-2',
            japanese: '〜みたいだ',
            romaji: '~mitai da',
            english: 'it looks like… / seems like… (casual spoken)',
            whyAndHow: 'The everyday spoken twin of ようだ! Easier grammar too: nouns and な-adjectives attach directly without の or な (雨みたいだ, 元気みたいだ).'
          },
          {
            id: 'v4-137-3',
            japanese: '〜らしい',
            romaji: '~rashii',
            english: 'I hear that… / apparently… / typical of…',
            whyAndHow: 'Information gathered from other people or general vibe rather than your own direct clue. Also attached to nouns to mean "just like a true [noun]": 「春らしい天気」 ("spring-like weather").'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Checking the Weather Before Lunch',
        setting: 'Mina and Tom look out the office window while deciding where to eat.',
        lines: [
          {
            speaker: 'Mina',
            japanese: 'うわあ、空が暗いね。今にも雨が降りそうだよ。',
            romaji: 'Uwā, sora ga kurai ne. Ima ni mo ame ga furisō da yo.',
            english: 'Whoa, the sky is dark. It looks like it’s about to rain any second.'
          },
          {
            speaker: 'Tom',
            japanese: '本当だ。天気予報によると、午後は台風が近づくそうだ。',
            romaji: 'Hontō da. Tenki yohō ni yoru to, gogo wa taifū ga chikazuku sō da.',
            english: 'You’re right. According to the weather forecast, a typhoon is going to approach this afternoon.'
          },
          {
            speaker: 'Mina',
            japanese: 'じゃあ、外に出るのはやめて、社員食堂にしようか。',
            romaji: 'Jā, soto ni deru no wa yamete, shain shokudō ni shiyō ka.',
            english: 'Then let’s skip going outside and eat at the company cafeteria.'
          },
          {
            speaker: 'Tom',
            japanese: 'そうだね。あ、廊下がにぎやかだね。今日はカレーの日みたいだよ。',
            romaji: 'Sō da ne. A, rōka ga nigiyaka da ne. Kyō wa karē no hi mitai da yo.',
            english: 'Good idea. Oh, the hallway is lively. It looks like today is curry day!'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Eyes, Ears, or Clues?',
        instructions: 'Pick the form that matches both the grammar and the source of information.',
        exercises: [
          {
            prompt: 'You see a stack of boxes and your friend looks exhausted. Say "That looks heavy!"',
            sentenceWithBlank: 'わあ、その荷物、とても＿＿＿ですね。',
            options: ['重そう', '重いそう', '重よう', '重いらしい'],
            answer: '重そう',
            explanation: 'Visual impression from an い-adjective drops い: 重い → 重そう.'
          },
          {
            prompt: 'You read in a guidebook that this ramen shop is very famous.',
            sentenceWithBlank: 'ガイドブックによると、このラーメン屋はとても＿＿＿です。',
            options: ['有名だそう', '有名そう', '有名よう', '有名のよう'],
            answer: '有名だそう',
            explanation: 'Hearsay そうだ takes the full plain form, so a な-adjective keeps だ: 有名だそう.'
          },
          {
            prompt: 'The lights in the house are all off and nobody answers the bell. Say "It seems nobody is home."',
            sentenceWithBlank: '電気が消えているから、誰もいない＿＿＿です。',
            options: ['よう', 'そう', 'さそう', 'らしいの'],
            answer: 'よう',
            explanation: 'Drawing a conclusion from direct visual clues (lights off) uses ようだ.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which sentence means "I heard that Ken is going to Japan" (hearsay)?',
        audioText: 'ケンさんは日本に行くそうです。',
        options: [
          { label: 'ケンさんは日本に行くそうです。', sublabel: 'Ken-san wa Nihon ni iku sō desu.', isCorrect: true },
          { label: 'ケンさんは日本に行きそうです。', sublabel: 'Ken-san wa Nihon ni ikisō desu.', isCorrect: false },
          { label: 'ケンさんは日本に行くようです。', sublabel: 'Ken-san wa Nihon ni iku yō desu.', isCorrect: false }
        ],
        gentleTip: 'Full plain verb (行く) + そうです = hearsay ("I heard that…").'
      },
      {
        prompt: 'What is the visual そうだ form of いい (good)?',
        audioText: 'この靴は履きやすくてよさそうですね。',
        options: [
          { label: 'よさそう (yosasō)', isCorrect: true },
          { label: 'いそう (isō)', isCorrect: false },
          { label: 'いいそう (iisō)', isCorrect: false }
        ],
        gentleTip: 'いい is a special exception! It becomes よさそう (and ない becomes なさそう).'
      },
      {
        prompt: 'Which sentence uses らしい to mean "typical of spring"?',
        audioText: '今日はとても春らしい天気ですね。',
        options: [
          { label: '今日はとても春らしい天気ですね。', isCorrect: true },
          { label: '今日はとても春ようだ天気ですね。', isCorrect: false },
          { label: '今日はとても春そう天気ですね。', isCorrect: false }
        ],
        gentleTip: 'Noun + らしい expresses the ideal, typical qualities of that noun.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 138
  // =========================================================================
  {
    id: 'vol4-ch138',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 138,
    title: 'Certainty & Possibility',
    subtitle: 'Measure how sure you are with かもしれない, はずだ, にちがいない, and わけがない.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'The Confidence Thermometer',
        body: [
          'Human conversation is full of guesses. Sometimes we are only 30% sure ("Maybe I left my umbrella on the train"). Sometimes we are 90% sure based on logic ("The train left at 8:00, so she should be here by 8:30"). And sometimes we are 99% sure—either "There is no doubt!" or "There is no way!"',
          'Japanese gives you four clean building blocks that sit right along this confidence thermometer. At the gentle, uncertain end sits かもしれない ("might / maybe"). Moving up to logical expectation sits はずだ ("supposed to / should be"). At the very top sit にちがいない ("must be / no doubt") and its opposite わけがない ("there’s no way!").',
          'Learning where each phrase sits on the thermometer stops you from sounding too bossy when you are guessing, or too unsure when you have solid proof.'
        ],
        comparison: {
          leftLabel: 'Low Certainty (~30–50%)',
          leftText: '明日は雨が降るかもしれない。 (It might rain tomorrow.)',
          rightLabel: 'High Certainty (~95–100%)',
          rightText: '彼は犯人にちがいない！ (He must be the culprit—no doubt!)'
        },
        takeaway: 'かもしれない = maybe; はずだ = logical expectation; にちがいない = 100% sure; わけがない = impossible.'
      },
      {
        kind: 'items',
        heading: 'Meet the Four Certainty Expressions',
        intro: 'All four attach after plain-form sentences—just watch how nouns and な-adjectives behave before はずだ and わけがない.',
        itemType: 'vocab',
        items: [
          {
            id: 'v4-138-1',
            japanese: '〜かもしれない',
            romaji: '~kamo shirenai',
            english: 'might / maybe / perhaps',
            whyAndHow: 'Attaches directly to plain verbs, い-adjectives, nouns, and な-adjective stems (no だ needed!): 「遅れるかもしれない」 ("I might be late"), 「本当かもしれない」 ("It might be true"). Polite: かもしれません.'
          },
          {
            id: 'v4-138-2',
            japanese: '〜はずだ',
            romaji: '~hazu da',
            english: 'should be / is supposed to be (logical expectation)',
            whyAndHow: 'You have a logical reason to expect something. Nouns take の (休みの はずだ) and な-adjectives take な (元気な はずだ). Negative expectation: 「〜はずがない」 ("couldn’t possibly").'
          },
          {
            id: 'v4-138-3',
            japanese: '〜にちがいない',
            romaji: '~ni chigai nai',
            english: 'must be / without a doubt',
            whyAndHow: 'Strong personal conviction! Literally "there is no mistake about it." Attaches directly to plain forms without だ for nouns/な-adjectives: 「彼にちがいない」.'
          },
          {
            id: 'v4-138-4',
            japanese: '〜わけがない',
            romaji: '~wake ga nai',
            english: 'there is no way that… / impossible',
            whyAndHow: 'Strong denial based on common sense or facts: 「そんな高いものが買えるわけがない」 ("There’s no way I can afford something that expensive!").'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Putting Certainty Into Real Sentences',
        formula: 'Plain Form + かもしれない / はずだ / にちがいない / わけがない',
        formulaMeaning: 'Expressing possibility, expectation, certainty, or impossibility',
        whyItWorks: 'Notice that はず and わけ behave like nouns, so verbs and い-adjectives attach normally, while な-adjectives add な and nouns add の. Meanwhile, かもしれない and にちがいない skip だ after nouns and な-adjectives.',
        examples: [
          {
            japanese: '道が混んでいるから、少し遅れるかもしれません。',
            romaji: 'Michi ga konde iru kara, sukoshi okureru kamo shiremasen.',
            english: 'Because the roads are crowded, I might be a little late.',
            breakdown: '遅れる (plain verb) + かもしれません'
          },
          {
            japanese: '昨日送ったから、もう届いているはずです。',
            romaji: 'Kinō okutta kara, mō todoite iru hazu desu.',
            english: 'Since I sent it yesterday, it should have arrived by now.',
            breakdown: '届いている (plain verb) + はずです (logical expectation)'
          },
          {
            japanese: '鍵がここにあるから、犯人は部屋に入ったにちがいない。',
            romaji: 'Kagi ga koko ni aru kara, hannin wa heya ni haitta ni chigai nai.',
            english: 'Since the key is here, the culprit must have entered the room.',
            breakdown: '入った + にちがいない (strong deduction)'
          },
          {
            japanese: '昨日始めたばかりなのに、漢字が全部読めるわけがないよ。',
            romaji: 'Kinō hajimeta bakari na noni, kanji ga zenbu yomeru wake ga nai yo.',
            english: 'Since I only started yesterday, there’s no way I can read all the kanji!',
            breakdown: '読める + わけがない (impossible)'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Where Did My Wallet Go?',
        setting: 'Yuki is patting her pockets outside a café with her friend Ren.',
        lines: [
          {
            speaker: 'Yuki',
            japanese: 'あれ、お財布がない！さっきのカフェに忘れたかもしれない。',
            romaji: 'Are, osaifu ga nai! Sakki no kafe ni wasureta kamo shirenai.',
            english: 'Huh, my wallet is gone! I might have left it at that café earlier.'
          },
          {
            speaker: 'Ren',
            japanese: '本当？でも、レジでお金を払ったあと、バッグに入れたはずだよ。',
            romaji: 'Hontō? Demo, reji de okane o haratta ato, baggu ni ireta hazu da yo.',
            english: 'Really? Wait, after you paid at the register, you were supposed to have put it in your bag—I saw you.'
          },
          {
            speaker: 'Yuki',
            japanese: 'あ、本当だ！一番下のポケットに入っていた！よかった〜。',
            romaji: 'A, hontō da! Ichiban shita no poketto ni haitte ita! Yokatta~.',
            english: 'Oh, you’re right! It was in the bottom pocket! What a relief!'
          },
          {
            speaker: 'Ren',
            japanese: 'ほらね。ユキが大事な財布をなくすわけがないと思ったよ。',
            romaji: 'Hora ne. Yuki ga daiji na saifu o nakusu wake ga nai to omotta yo.',
            english: 'See? I thought there was no way you’d lose your favorite wallet.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Match the Speaker’s Certainty',
        instructions: 'Choose the expression that fits the speaker’s level of confidence.',
        exercises: [
          {
            prompt: 'You have no proof, just a 40% guess that it might snow tonight.',
            sentenceWithBlank: '今夜は雪が降る＿＿＿。',
            options: ['かもしれません', 'にちがいありません', 'わけがありません', 'はずです'],
            answer: 'かもしれません',
            explanation: 'かもしれません expresses an uncertain possibility ("might").'
          },
          {
            prompt: 'The schedule clearly says the store opens at 10:00, and it is 10:15 now.',
            sentenceWithBlank: 'もう十時十五分だから、店は開いている＿＿＿。',
            options: ['はずです', 'かもしれません', 'わけがありません', 'つもりです'],
            answer: 'はずです',
            explanation: 'はずです expresses a logical expectation based on known facts (the opening hours).'
          },
          {
            prompt: 'Someone claims a 2-year-old wrote a 500-page novel. Deny it strongly!',
            sentenceWithBlank: '二歳の子供がそんな小説を書ける＿＿＿。',
            options: ['わけがない', 'かもしれない', 'はずだ', 'にちがいない'],
            answer: 'わけがない',
            explanation: 'わけがない means "there is no way that could happen."'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which sentence expresses "There is no way he knows the password"?',
        audioText: '彼がパスワードを知っているわけがない。',
        options: [
          { label: '彼がパスワードを知っているわけがない。', isCorrect: true },
          { label: '彼がパスワードを知っているかもしれない。', isCorrect: false },
          { label: '彼がパスワードを知っているにちがいない。', isCorrect: false }
        ],
        gentleTip: 'わけがない strongly denies a possibility as impossible.'
      },
      {
        prompt: 'How do you connect a noun like 休み (holiday) to はずだ?',
        audioText: '今日は祝日だから、銀行は休みのはずだ。',
        options: [
          { label: '休みのはずだ (with の)', isCorrect: true },
          { label: '休みはずだ (nothing)', isCorrect: false },
          { label: '休みなはずだ (with な)', isCorrect: false }
        ],
        gentleTip: 'はず acts like a noun, so another noun connects with の: 休みのはずだ.'
      },
      {
        prompt: 'Which expression is closest to "I am 100% sure / no doubt"?',
        audioText: 'これは本物にちがいない。',
        options: [
          { label: '〜にちがいない', isCorrect: true },
          { label: '〜かもしれない', isCorrect: false },
          { label: '〜わけがない', isCorrect: false }
        ],
        gentleTip: 'にちがいない literally means "there is no mistake about it."'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 139
  // =========================================================================
  {
    id: 'vol4-ch139',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 139,
    title: 'Contrast, Cause & Credit',
    subtitle: 'Choose cleanly between のに vs. ても, ために vs. ように, and せいで vs. おかげで.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Three Classic Pairs That Trip Up Learners',
        body: [
          'At the N3 level, you start seeing pairs of grammar points that translate to the same English word—like "even though," "in order to," or "because of"—yet carry completely different feelings in Japanese.',
          'First, のに and ても both mean "even though," but のに is strictly for real facts and carries a sigh of surprise or disappointment ("Even though I studied so hard, I failed!"). Meanwhile, ても can handle hypothetical "even if" situations ("Even if it rains tomorrow, I will go").',
          'Second, ために and ように both mean "in order to," but ために pairs with actions YOU control ("I save money in order to buy a car"), while ように pairs with goals you hope for or cannot directly force ("I study hard so that I can speak Japanese"). Finally, おかげで gives happy credit ("thanks to you!"), while せいで points a finger of blame ("because of the rain…").'
        ],
        comparison: {
          leftLabel: 'Positive Credit (おかげで)',
          leftText: '先生のおかげで、試験に合格しました。 (Thanks to my teacher, I passed!)',
          rightLabel: 'Negative Blame (せいで)',
          rightText: '雨のせいで、電車が止まりました。 (Because of the rain, the train stopped.)'
        },
        takeaway: 'のに = real fact + emotion; ても = even if; ために = controllable goal; ように = potential/state goal; おかげで = thanks to; せいで = fault of.'
      },
      {
        kind: 'builder',
        heading: 'Side-by-Side Patterns',
        formula: 'Fact + のに  vs.  て-form + も   |   Volitional + ために  vs.  Potential/Neg + ように',
        formulaMeaning: 'Connecting contrast and purpose accurately',
        whyItWorks: 'Here is a handy shortcut for ために vs. ように: look at the verb right before it. If it is a regular action you can choose to do right now (買う, 行く), use ために. If it is a potential verb (話せる, わかる) or a negative goal (忘れない, 遅れない), use ように!',
        examples: [
          {
            japanese: '毎日練習したのに、試合に負けてしまった。',
            romaji: 'Mainichi renshū shita noni, shiai ni makete shimatta.',
            english: 'Even though I practiced every day, we lost the match.',
            breakdown: 'Real past fact + disappointment → のに'
          },
          {
            japanese: '明日雨が降っても、サッカーの試合はあります。',
            romaji: 'Ashita ame ga futte mo, sakkā no shiai wa arimasu.',
            english: 'Even if it rains tomorrow, the soccer match will still happen.',
            breakdown: 'Hypothetical future → 降っても'
          },
          {
            japanese: '日本へ行くために、アルバイトをしています。',
            romaji: 'Nihon e iku tame ni, arubaito o shite imasu.',
            english: 'I am working a part-time job in order to go to Japan.',
            breakdown: 'Going to Japan is a controllable action → 行くために'
          },
          {
            japanese: '忘れないように、メモを書きました。',
            romaji: 'Wasurenai yō ni, memo o kakimashita.',
            english: 'I wrote a memo so that I wouldn’t forget.',
            breakdown: 'Not forgetting is a non-volitional / negative goal → 忘れないように'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Culture Note: Giving Credit Gracefully with おかげで',
        tipTitle: 'Why "Okage-sama de" Is Everywhere',
        body: [
          'When someone in Japan asks 「お元気ですか」 ("How are you?"), you will often hear the reply 「おかげさまで、元気です」 ("Thanks to you / everyone, I am doing well").',
          'Using おかげで—and never せいで—when talking about good news shows warmth and humility. On the flip side, be careful never to say 「あなたのせいで」 ("because of your fault") lightly, because せいで sounds sharp and accusing!'
        ],
        commonMistake: {
          wrong: 'あなたのおかげで、電車に乗り遅れました！',
          right: '渋滞のせいで、電車に乗り遅れました。',
          why: 'おかげで is only for good results (unless being sarcastic). For bad results, use せいで.'
        }
      },
      {
        kind: 'dialogue',
        heading: 'After the JLPT Exam',
        setting: 'Ken and Lisa chat outside the university building after finishing their test.',
        lines: [
          {
            speaker: 'Ken',
            japanese: 'お疲れさま！どうだった？',
            romaji: 'Otsukaresama! Dō datta?',
            english: 'Good work! How was it?'
          },
          {
            speaker: 'Lisa',
            japanese: 'うーん、漢字をたくさん覚えたのに、読解が難しかったよ。',
            romaji: 'Ūn, kanji o takusan oboeta noni, dokkai ga muzukashikatta yo.',
            english: 'Hmm, even though I memorized lots of kanji, the reading section was tough.'
          },
          {
            speaker: 'Ken',
            japanese: 'わかる！でも、リサと毎日勉強したおかげで、文法は全部できたよ。',
            romaji: 'Wakaru! Demo, Risa to mainichi benkyō shita okage de, bunpō wa zenbu dekita yo.',
            english: 'I get it! Still, thanks to studying together with you every day, I got through all the grammar.'
          },
          {
            speaker: 'Lisa',
            japanese: '本当？よかった！次はもっと速く読めるように、日本の小説を読もうかな。',
            romaji: 'Hontō? Yokatta! Tsugi wa motto hayaku yomeru yō ni, Nihon no shōsetsu o yomō ka na.',
            english: 'Really? That’s great! Next time, so that I can read faster, maybe I’ll read Japanese novels.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Pick the Right Connector',
        instructions: 'Choose between のに/ても, ために/ように, and おかげで/せいで.',
        exercises: [
          {
            prompt: 'Express frustration: "Even though I set an alarm, I overslept."',
            sentenceWithBlank: '目覚まし時計をかけた＿＿＿、寝坊してしまった。',
            options: ['のに', 'ても', 'ために', 'おかげで'],
            answer: 'のに',
            explanation: 'You are stating a real past fact with frustration, which calls for のに.'
          },
          {
            prompt: 'Explain a goal with a potential verb: "I practice so that I can speak Japanese."',
            sentenceWithBlank: '日本語が話せる＿＿＿、毎日練習しています。',
            options: ['ように', 'ために', 'のに', 'せいで'],
            answer: 'ように',
            explanation: '話せる is a potential verb (a state/ability you aim for), so it takes ように.'
          },
          {
            prompt: 'Blame the bad weather for canceling the picnic.',
            sentenceWithBlank: '台風の＿＿＿、ピクニックが中止になりました。',
            options: ['せいで', 'おかげで', 'ために', 'ように'],
            answer: 'せいで',
            explanation: 'A canceled picnic is an undesirable result, so use せいで.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which sentence correctly uses ように for a goal?',
        audioText: '遅刻しないように、早く家を出ます。',
        options: [
          { label: '遅刻しないように、早く家を出ます。', isCorrect: true },
          { label: '遅刻しないために、早く家を出ます。', isCorrect: false },
          { label: '遅刻しないのに、早く家を出ます。', isCorrect: false }
        ],
        gentleTip: 'Negative verbs (〜ない) before "so that" use ように!'
      },
      {
        prompt: 'Which phrase fits: "Thanks to this app, my Japanese improved"?',
        audioText: 'このアプリのおかげで、日本語が上手になりました。',
        options: [
          { label: 'このアプリのおかげで', isCorrect: true },
          { label: 'このアプリのせいで', isCorrect: false },
          { label: 'このアプリのに', isCorrect: false }
        ],
        gentleTip: 'Positive outcomes take おかげで ("thanks to").'
      },
      {
        prompt: 'When can you use ても, but NOT のに?',
        audioText: 'たとえ雨が降っても、行きます。',
        options: [
          { label: 'For hypothetical "even if" situations in the future', isCorrect: true },
          { label: 'For expressing regret about past facts', isCorrect: false },
          { label: 'For thanking someone', isCorrect: false }
        ],
        gentleTip: 'のに only works on real facts; ても handles both facts and hypotheticals.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 140
  // =========================================================================
  {
    id: 'vol4-ch140',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 140,
    title: 'Timing & Repetition',
    subtitle: 'Master all 5 uses of ばかり, 〜たところ, and 〜中 (ちゅう vs. じゅう).',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'One Little Word, Five Big Jobs: ばかり',
        body: [
          'If there is a Swiss Army knife in Japanese grammar, it is ばかり (bakari). At its heart, ばかり always points to "one thing, narrowed down, or right at the edge." Depending on what you attach it to, it unlocks five super-useful meanings.',
          'With a noun, it means "nothing but / only" (お菓子ばかり食べる = eating only sweets). With a number, it means "about / roughly" (十分ばかり = about ten minutes). With a て-form verb, it means "doing something over and over" (ゲームをしてばかりいる = playing games constantly).',
          'And with past-tense た-form, it means "just finished doing" (着いたばかり = just arrived), while with a plain verb in formal writing it can even mean "all that’s left is…" (あとは出発するばかりだ). Let’s line them up side by side so they never blur together!'
        ],
        comparison: {
          leftLabel: 'V-てばかり (Repetition)',
          leftText: '彼は毎日寝てばかりいる。 (All he does is sleep every day!)',
          rightLabel: 'V-たばかり (Just Finished)',
          rightText: '彼は今起きたばかりだ。 (He literally just woke up!)'
        },
        takeaway: 'Noun+ばかり = only; Counter+ばかり = approx; V-てばかり = constantly; V-たばかり = just did.'
      },
      {
        kind: 'items',
        heading: 'All 5 Uses of ばかり + 〜たところ',
        intro: 'Here are all five flavors of ばかり plus its close cousin 〜たところ ("just finished right this second").',
        itemType: 'vocab',
        items: [
          {
            id: 'v4-140-1',
            japanese: '名詞 + ばかり',
            romaji: 'Meishi + bakari',
            english: 'only / nothing but [noun]',
            whyAndHow: 'Example: 「野菜ばかり食べています」 ("I’m eating nothing but vegetables"). Often carries a slight feeling of "too much of one thing."'
          },
          {
            id: 'v4-140-2',
            japanese: '数字 + ばかり',
            romaji: 'Sūji + bakari',
            english: 'about / approximately',
            whyAndHow: 'Example: 「三日ばかり休みます」 ("I’ll take about three days off"). Slightly softer than ぐらい.'
          },
          {
            id: 'v4-140-3',
            japanese: 'V-て + ばかりいる',
            romaji: 'V-te + bakari iru',
            english: 'constantly doing / nothing but [verb]',
            whyAndHow: 'Example: 「文句を言ってばかりいる」 ("Always complaining!"). Almost always used when something annoys or surprises you.'
          },
          {
            id: 'v4-140-4',
            japanese: 'V-た + ばかり',
            romaji: 'V-ta + bakari',
            english: 'just finished [verb] (subjective)',
            whyAndHow: 'Example: 「先月日本に来たばかりです」 ("I just came to Japan last month"). Even if it was a few weeks ago, it still feels brand new to the speaker!'
          },
          {
            id: 'v4-140-5',
            japanese: 'V-た + ところ',
            romaji: 'V-ta + tokoro',
            english: 'just finished right now (literal timing)',
            whyAndHow: 'Example: 「今、駅に着いたところです」 ("I just arrived at the station right this moment"). Unlike たばかり, たところ is strictly for things that happened moments ago.'
          },
          {
            id: 'v4-140-6',
            japanese: 'V-る + ばかりだ',
            romaji: 'V-ru + bakari da',
            english: 'all that’s left is to… / only getting worse',
            whyAndHow: 'Example: 「準備は終わった。あとは待つばかりだ」 ("Preparations are done; now all that’s left is to wait").'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'The Two Readings of 〜中: ちゅう (chū) vs. じゅう (jū)',
        formula: 'Action Noun + 中(ちゅう) = in the middle of   |   Time/Place + 中(じゅう) = all through / by the end of',
        formulaMeaning: 'Same kanji 中, two completely different meanings!',
        whyItWorks: 'Look at the word before 中. If it is an action like 授業 (class), 電話 (phone call), or 営業 (business), read it ちゅう: "currently in progress." If it is a place like 世界 (world) or a time like 一日 (one day), read it じゅう: "all over / all day long." Add に after a time+じゅう (今日中に) to mean a deadline: "by the end of today!"',
        examples: [
          {
            japanese: 'ただいま電話中です。',
            romaji: 'Tadaima denwa-chū desu.',
            english: 'They are currently on the phone.',
            breakdown: '電話 (action) + 中 → でんわちゅう (in progress)'
          },
          {
            japanese: '今日は一日中雨が降っていた。',
            romaji: 'Kyō wa ichinichi-jū ame ga futte ita.',
            english: 'It rained all day long today.',
            breakdown: '一日 (time span) + 中 → いちにちじゅう (no に!)'
          },
          {
            japanese: 'この書類は今日中に提出してください。',
            romaji: 'Kono shorui wa kyō-jū ni teishutsu shite kudasai.',
            english: 'Please submit this document by the end of today.',
            breakdown: '今日 + 中 + に → きょうじゅうに (deadline!)'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Busy Afternoon at the Office',
        setting: 'Hana checks in with her teammate Sho about a report.',
        lines: [
          {
            speaker: 'Hana',
            japanese: 'ショウさん、さっきのメール、見ましたか。',
            romaji: 'Shō-san, sakki no mēru, mimashita ka.',
            english: 'Sho, did you see the email from earlier?'
          },
          {
            speaker: 'Sho',
            japanese: 'あ、ごめん！今、会議から戻ったところなんだ。すぐ確認するね。',
            romaji: 'A, gomen! Ima, kaigi kara modotta tokoro nan da. Sugu kakunin suru ne.',
            english: 'Oh, sorry! I literally just got back from a meeting. I’ll check it right away.'
          },
          {
            speaker: 'Hana',
            japanese: 'ありがとうございます。お客様が今日中に返事がほしいそうです。',
            romaji: 'Arigatō gozaimasu. Okyakusama ga kyō-jū ni henji ga hoshii sō desu.',
            english: 'Thank you. The client says they want a reply by the end of today.'
          },
          {
            speaker: 'Sho',
            japanese: 'わかった。今週は残業ばかりだけど、あと少しだから頑張ろう！',
            romaji: 'Wakatta. Konshū wa zangyō bakari da kedo, ato sukoshi da kara ganbarō!',
            english: 'Got it. This week has been nothing but overtime, but we’re almost done so let’s hang in there!'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: ばかり, ところ, and 中',
        instructions: 'Select the natural form for each timing or repetition sentence.',
        exercises: [
          {
            prompt: 'Say "My little brother does nothing but play video games."',
            sentenceWithBlank: '弟は毎日ゲームを＿＿＿いる。',
            options: ['してばかり', 'したばかり', 'したところ', 'し中'],
            answer: 'してばかり',
            explanation: 'Repetitive, constant action uses V-て + ばかりいる.'
          },
          {
            prompt: 'Tell someone "I moved to Tokyo last month (it still feels brand new)."',
            sentenceWithBlank: '先月、東京に＿＿＿です。',
            options: ['引っ越したばかり', '引っ越してばかり', '引っ越したところ', '引っ越し中'],
            answer: '引っ越したばかり',
            explanation: 'Because it was last month (not seconds ago), use たばかり for subjective recency.'
          },
          {
            prompt: 'Say "Please finish this homework by the end of this week."',
            sentenceWithBlank: 'この宿題は＿＿＿終わらせてください。',
            options: ['今週中に', '今週中', '今週ちゅうに', '今週ばかり'],
            answer: '今週中に',
            explanation: 'Time + じゅう + に marks a deadline ("by the end of this week").'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'How is 中 read in 営業中 (Open for business) vs. 世界中 (All over the world)?',
        audioText: '営業中と世界中。',
        options: [
          { label: '営業ちゅう (chū) and 世界じゅう (jū)', isCorrect: true },
          { label: '営業じゅう (jū) and 世界ちゅう (chū)', isCorrect: false },
          { label: 'Both are read ちゅう (chū)', isCorrect: false }
        ],
        gentleTip: 'Action in progress = ちゅう; all over a place or time = じゅう.'
      },
      {
        prompt: 'Which phrase means "I literally just got off the train 10 seconds ago"?',
        audioText: '今、電車を降りたところです。',
        options: [
          { label: '今、電車を降りたところです。', isCorrect: true },
          { label: '今、電車を降りてばかりです。', isCorrect: false },
          { label: '今、電車を降りるばかりです。', isCorrect: false }
        ],
        gentleTip: 'たところ pinpoints an action that finished just moments ago.'
      },
      {
        prompt: 'What does お菓子ばかり食べる mean?',
        audioText: 'お菓子ばかり食べないでください。',
        options: [
          { label: 'Eating nothing but sweets', isCorrect: true },
          { label: 'Just finished eating sweets', isCorrect: false },
          { label: 'About to eat sweets', isCorrect: false }
        ],
        gentleTip: 'Noun + ばかり means "only / nothing but [noun]."'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 141
  // =========================================================================
  {
    id: 'vol4-ch141',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 141,
    title: 'Causative-Passive & Obligations',
    subtitle: 'Talk about being made to do things (させられる/される) and duties (べきだ/なければならない).',
    tag: 'Verbs',
    pages: [
      {
        kind: 'concept',
        heading: 'When You Have No Choice: Being Made to Do Something',
        body: [
          'In Volume 3 you learned causative verbs ("make/let someone do something") and passive verbs ("something was done to me"). Now we snap those two Lego bricks together into the causative-passive: "I was MADE to do something (and I wasn’t thrilled about it!)."',
          'Think of classic everyday moments: your mom made you eat broccoli, your boss made you work late, or your teacher made you memorize fifty kanji. In Japanese, the person who forced you takes the particle に, and the verb ends in 〜させられる (or its super-common short twin 〜される for Group 1 verbs).',
          'Right alongside "being forced," we also talk about rules and moral duties: なければならない ("must / have to") for strict rules, and べきだ ("should / ought to") for what is the right, sensible thing to do.'
        ],
        comparison: {
          leftLabel: 'Causative (Boss makes you)',
          leftText: '部長は私に残業させた。 (The boss made me work overtime.)',
          rightLabel: 'Causative-Passive (You were made to)',
          rightText: '私は部長に残業させられた。 (I was made to work overtime by the boss.)'
        },
        takeaway: 'Causative-passive flips the spotlight onto the person who was forced to do something.'
      },
      {
        kind: 'builder',
        heading: 'Building Causative-Passive (and the Short Cut!)',
        formula: 'Group 1: a-stem + せられる / される   |   Group 2: stem + させられる   |   する → させられる / 来る → こさせられる',
        formulaMeaning: 'To be made / forced to do [verb]',
        whyItWorks: 'Saying 待たせられる is a bit of a tongue-twister, so Japanese speakers almost always shorten Group 1 verbs to 〜される: 待つ → 待たされる ("made to wait"), 飲む → 飲まされる ("made to drink"). Just watch out for verbs already ending in す (like 話す)—those keep the full させられる (話させられる) so they don’t collide with normal passive!',
        examples: [
          {
            japanese: '病院で一時間も待たされました。',
            romaji: 'Byōin de ichijikan mo matasaremashita.',
            english: 'I was made to wait a whole hour at the hospital.',
            breakdown: '待つ (Group 1) → 待たされる (shortened from 待たせられる)'
          },
          {
            japanese: '子供のころ、嫌いな野菜を食べさせられました。',
            romaji: 'Kodomo no koro, kirai na yasai o tabesasemashita → tabesaseraremashita.',
            english: 'When I was a child, I was made to eat vegetables I hated.',
            breakdown: '食べる (Group 2) → 食べさせられる (full form)'
          },
          {
            japanese: '先生の前で、みんなの前で歌を歌わされました。',
            romaji: 'Sensei no mae de, minna no mae de uta o utawasaremashita.',
            english: 'I was made to sing a song in front of everyone.',
            breakdown: '歌う (Group 1, う→わ) → 歌わされる'
          }
        ]
      },
      {
        kind: 'items',
        heading: 'Obligation & Duty: べきだ vs. なければならない',
        intro: 'Both express "should" or "must," but one is about rules and the other is about moral or practical sense.',
        itemType: 'vocab',
        items: [
          {
            id: 'v4-141-1',
            japanese: '〜なければならない / 〜なくてはいけない',
            romaji: '~nakereba naranai / ~nakute wa ikenai',
            english: 'must / have to (rule or necessity)',
            whyAndHow: 'Literally "if I don’t do it, it won’t do." Use it for daily necessities and strict rules: 「毎日薬を飲まなければならない」 ("I have to take medicine every day").'
          },
          {
            id: 'v4-141-2',
            japanese: '〜べきだ',
            romaji: '~beki da',
            english: 'should / ought to (moral or logical duty)',
            whyAndHow: 'Attaches to dictionary form (する becomes するべきだ or すべきだ). Stronger than たほうがいい! Use it for what is right or wise: 「約束は守るべきだ」 ("You ought to keep promises").'
          },
          {
            id: 'v4-141-3',
            japanese: '〜べきではない',
            romaji: '~beki dewa nai',
            english: 'should not / ought not to',
            whyAndHow: 'Negative duty: 「そんなことは言うべきではない」 ("You shouldn’t say things like that").'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Long Day at the Clinic',
        setting: 'Taro meets his friend Mai after visiting a busy clinic.',
        lines: [
          {
            speaker: 'Mai',
            japanese: 'タロウさん、どうしたの？すごく疲れた顔をしているよ。',
            romaji: 'Tarō-san, dō shita no? Sugoku tsukareta kao o shite iru yo.',
            english: 'Taro, what happened? You look exhausted.'
          },
          {
            speaker: 'Taro',
            japanese: '聞いてよ。予約したのに、病院で二時間も待たされたんだ。',
            romaji: 'Kiite yo. Yoyaku shita noni, byōin de nijikan mo matasaretan da.',
            english: 'Listen to this. Even though I made an appointment, I was made to wait two hours at the clinic!'
          },
          {
            speaker: 'Mai',
            japanese: 'えっ、二時間も？それは大変だったね。予約システムを改善するべきだよね。',
            romaji: 'E’, nijikan mo? Sore wa taihen datta ne. Yoyaku shisutemu o kaizen suru beki da yo ne.',
            english: 'What, two hours?! That sounds awful. They really ought to improve their booking system.'
          },
          {
            speaker: 'Taro',
            japanese: '本当だよ。でも、これから一週間、毎日薬を飲まなければならないんだ。',
            romaji: 'Hontō da yo. Demo, kore kara isshūkan, mainichi kusuri o nomanakereba naranain da.',
            english: 'Seriously. Anyway, from now on I have to take medicine every day for a week.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Causative-Passive & Duty',
        instructions: 'Select the correct verb form or obligation expression.',
        exercises: [
          {
            prompt: 'Say "I was made to walk for an hour by my older brother."',
            sentenceWithBlank: '兄に一時間も＿＿＿。',
            options: ['歩かされました', '歩かせました', '歩かれました', '歩くべきです'],
            answer: '歩かされました',
            explanation: '歩く is Group 1, so causative-passive shortens to 歩かされる → 歩かされました.'
          },
          {
            prompt: 'Say "When you borrow something, you ought to return it."',
            sentenceWithBlank: '借りたものは必ず＿＿＿。',
            options: ['返すべきだ', '返さされた', '返させられた', '返さなかった'],
            answer: '返すべきだ',
            explanation: 'Returning borrowed things is a moral/common-sense duty: 返すべきだ.'
          },
          {
            prompt: 'Notice the special する verb with べきだ: "You should apologize."',
            sentenceWithBlank: '遅れたときは、すぐに謝罪＿＿＿。',
            options: ['すべきだ', 'しべきだ', 'したべきだ', 'されべきだ'],
            answer: 'すべきだ',
            explanation: 'する + べきだ can be するべきだ or the classic contracted form すべきだ.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What is the natural causative-passive form of 飲む (to drink)?',
        audioText: 'パーティーで変なジュースを飲まされました。',
        options: [
          { label: '飲まされる (nomasareru)', isCorrect: true },
          { label: '飲ませる (nomaseru)', isCorrect: false },
          { label: '飲まれる (nomareru)', isCorrect: false }
        ],
        gentleTip: '飲む is Group 1: 飲ま + される = 飲まされる ("made to drink").'
      },
      {
        prompt: 'Which sentence means "You should not tell lies"?',
        audioText: 'うそをつくべきではない。',
        options: [
          { label: 'うそをつくべきではない。', isCorrect: true },
          { label: 'うそをつくはずではない。', isCorrect: false },
          { label: 'うそをつかされる。', isCorrect: false }
        ],
        gentleTip: 'べきではない expresses "ought not to / should not."'
      },
      {
        prompt: 'In 「先生に漢字を書かされた」, who did the writing?',
        audioText: '先生に漢字を書かされた。',
        options: [
          { label: 'The speaker (forced by the teacher)', isCorrect: true },
          { label: 'The teacher (forced by the speaker)', isCorrect: false },
          { label: 'Nobody wrote anything', isCorrect: false }
        ],
        gentleTip: 'With causative-passive, the に-person is the boss/teacher giving the order, and the subject is the one who had to do it.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 142
  // =========================================================================
  {
    id: 'vol4-ch142',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 142,
    title: 'Advice, Regret & 3rd-Person Feelings',
    subtitle: 'Give advice with たほうがいい, express regret with ばよかった, and describe others with たがる.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Friendly Advice, Looking Back, and Reading Other People',
        body: [
          'In Japanese, giving advice, wishing you had done something differently, and talking about someone else’s feelings each have their own special grammar.',
          'For advice, use V-たほうがいい ("you’d better do…") and V-ないほうがいい ("you’d better not do…"). Notice the past tense た in positive advice—even though it is about the future, Japanese pictures the action already done so it feels safer! (Just be gentle with this around bosses, since it can sound a little direct.)',
          'For regret, take the conditional ば-form and add よかった ("It would have been good if…"): もっと勉強すればよかった ("I wish I had studied more!"). And finally, remember how たい ("I want to") is only for yourself? When talking about a third person wanting something, swap たい for たがる—and watch the object particle switch to を!'
        ],
        comparison: {
          leftLabel: '1st Person (Your Desire)',
          leftText: '私は日本に行きたい。(が/を) (I want to go to Japan.)',
          rightLabel: '3rd Person (Someone Else’s Desire)',
          rightText: '弟は日本に行きたがっている。(を) (My little brother wants to go to Japan.)'
        },
        takeaway: 'Advice = たほうがいい / ないほうがいい; Regret = ばよかった; 3rd-person desire = たがる (takes を).'
      },
      {
        kind: 'builder',
        heading: 'Three Handy Formulas',
        formula: 'V-た / V-ない + ほうがいい   |   V-ば + よかった   |   V-stem + たがる / たがっている',
        formulaMeaning: 'Advice, past regret, and third-person desires',
        whyItWorks: 'Why does Japanese use たがる for other people? Because you cannot directly feel inside someone else’s mind! Adding がる ("shows signs of") turns an inner feeling into something you can observe—like a dog wagging its tail because it wants to go outside (外に出たがっている). You can do the same with adjectives like 寒い → 寒がる ("act cold") or 怖い → 怖がる ("act scared")!',
        examples: [
          {
            japanese: '風邪のときは、早く寝たほうがいいですよ。',
            romaji: 'Kaze no toki wa, hayaku neta hō ga ii desu yo.',
            english: 'When you have a cold, you’d better go to bed early.',
            breakdown: '寝る → た-form 寝た + ほうがいい'
          },
          {
            japanese: '夜遅くにコーヒーを飲まないほうがいいです。',
            romaji: 'Yoru osoku ni kōhī o nomanai hō ga ii desu.',
            english: 'You’d better not drink coffee late at night.',
            breakdown: '飲む → ない-form 飲まない + ほうがいい'
          },
          {
            japanese: '傘を持ってくればよかった！',
            romaji: 'Kasa o motte kureba yokatta!',
            english: 'I wish I had brought an umbrella!',
            breakdown: '持ってくる → ば-form 持ってくれば + よかった'
          },
          {
            japanese: '妹は新しいスマホをほしがっています。',
            romaji: 'Imōto wa atarashii sumaho o hoshigatte imasu.',
            english: 'My little sister wants a new smartphone.',
            breakdown: 'ほしい → ほしがる → ほしがっている (takes を!)'
          }
        ]
      },
      {
        kind: 'items',
        heading: 'Bonus: 〜がり Tendency Nouns',
        intro: 'Drop る from 〜がる and you get a cute noun describing a person’s personality trait!',
        itemType: 'vocab',
        items: [
          {
            id: 'v4-142-1',
            japanese: '寒がり (さむがり)',
            romaji: 'samugari',
            english: 'someone who gets cold easily',
            whyAndHow: 'From 寒い + がる. 「私は寒がりなので、冬は苦手です」 ("I’m sensitive to the cold, so I don’t like winter").'
          },
          {
            id: 'v4-142-2',
            japanese: '暑がり (あつがり)',
            romaji: 'atsugari',
            english: 'someone who gets hot easily',
            whyAndHow: 'From 暑い + がる. The opposite of 寒がり!'
          },
          {
            id: 'v4-142-3',
            japanese: '怖がり (こわがり)',
            romaji: 'kowagari',
            english: 'a scaredy-cat / someone easily frightened',
            whyAndHow: 'From 怖い + がる. 「うちの犬は怖がりです」 ("Our dog is a scaredy-cat").'
          },
          {
            id: 'v4-142-4',
            japanese: '恥ずかしがり屋',
            romaji: 'hazukashigariya',
            english: 'a shy person',
            whyAndHow: 'Add 屋 (ya) after 恥ずかしがり to mean a person who tends to feel shy.'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Caught in a Sudden Rainstorm',
        setting: 'Sora and Emma stand under a train station awning watching the rain pour down.',
        lines: [
          {
            speaker: 'Sora',
            japanese: 'うわあ、すごい雨だね。朝、天気予報を見ればよかったよ。',
            romaji: 'Uwā, sugoi ame da ne. Asa, tenki yohō o mireba yokatta yo.',
            english: 'Whoa, what a heavy rain. I wish I had checked the weather forecast this morning.'
          },
          {
            speaker: 'Emma',
            japanese: '私も！コンビニで傘を買ったほうがいいかな。',
            romaji: 'Watashi mo! Konbini de kasa o katta hō ga ii ka na.',
            english: 'Me too! Should we buy an umbrella at the convenience store?'
          },
          {
            speaker: 'Sora',
            japanese: 'うん、びしょ濡れにならないほうがいいよ。あ、見て！あの子犬、お家に帰りたがっているね。',
            romaji: 'Un, bishonure ni naranai hō ga ii yo. A, mite! Ano koinu, ouchi ni kaeritagatte iru ne.',
            english: 'Yeah, it’s better not to get soaked. Oh, look! That puppy looks like it wants to go home.'
          },
          {
            speaker: 'Emma',
            japanese: '本当だ。すごく寒がっているみたい。早く家に帰ろう！',
            romaji: 'Hontō da. Sugoku samugatte iru mitai. Hayaku ie ni kaerō!',
            english: 'You’re right. It looks really cold. Let’s hurry home too!'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Advice, Regret, and 3rd-Person Feelings',
        instructions: 'Choose the natural grammar pattern for each sentence.',
        exercises: [
          {
            prompt: 'Regret: "I wish I had bought that ticket yesterday."',
            sentenceWithBlank: '昨日、あのチケットを＿＿＿。',
            options: ['買えばよかった', '買ったほうがいい', '買いたがっている', '買わないほうがいい'],
            answer: '買えばよかった',
            explanation: 'Looking back with regret uses V-ば + よかった.'
          },
          {
            prompt: 'Third-person desire: "My friend wants to eat ramen."',
            sentenceWithBlank: '友達はラーメン＿＿＿。',
            options: ['を食べたがっている', 'が食べたい', 'を食べたい', 'を食べればよかった'],
            answer: 'を食べたがっている',
            explanation: 'Use たがっている for a third person’s desire, and mark the object with を.'
          },
          {
            prompt: 'Negative advice: "You’d better not skip breakfast."',
            sentenceWithBlank: '朝ごはんは＿＿＿ですよ。',
            options: ['抜かないほうがいい', '抜くほうがいい', '抜けばよかった', '抜きたがる'],
            answer: '抜かないほうがいい',
            explanation: 'Negative advice uses V-ない + ほうがいい.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which particle marks the object with 〜たがっている?',
        audioText: '子供が犬をほしがっています。',
        options: [
          { label: 'を (o)', isCorrect: true },
          { label: 'が (ga)', isCorrect: false },
          { label: 'で (de)', isCorrect: false }
        ],
        gentleTip: 'Unlike たい/ほしい (which can take が), 〜たがる / 〜ほしがる take を!'
      },
      {
        prompt: 'How do you say "I wish I had practiced more"?',
        audioText: 'もっと練習すればよかった。',
        options: [
          { label: 'もっと練習すればよかった。', isCorrect: true },
          { label: 'もっと練習したほうがいい。', isCorrect: false },
          { label: 'もっと練習したがっている。', isCorrect: false }
        ],
        gentleTip: 'ば-form + よかった expresses regret ("If only I had…").'
      },
      {
        prompt: 'What does 寒がり (samugari) mean?',
        audioText: '私はとても寒がりです。',
        options: [
          { label: 'Someone who gets cold easily', isCorrect: true },
          { label: 'A winter coat', isCorrect: false },
          { label: 'Someone who loves snow', isCorrect: false }
        ],
        gentleTip: '寒 + がり = a person who tends to feel cold.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 143
  // =========================================================================
  {
    id: 'vol4-ch143',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 143,
    title: 'N3 Kanji & Compound Structure Workshop',
    subtitle: 'Decode office contracts, 47 prefectures (都道府県), and apartment fees like 敷金 and 礼金.',
    tag: 'Kanji',
    pages: [
      {
        kind: 'concept',
        heading: 'How N3 Kanji Compounds Work Like Word Legos',
        body: [
          'Once you pass the beginner stage, kanji stop feeling like random drawings and start acting like clear, logical Lego bricks. Two-kanji compounds (熟語, jukugo) usually combine in one of three friendly ways: modifier + noun (高速 = high + speed), verb + object (契約 = pledge + promise), or two synonyms/opposites side by side (売買 = buy + sell).',
          'In real life in Japan—whether you are signing a phone plan, reading an apartment listing, or looking at a map of Japan’s 47 prefectures—knowing how these compounds snap together lets you guess the meaning of brand-new words even before you look them up.',
          'Today we are exploring three real-world kanji sets: office & contract terms, Japan’s four prefecture suffixes (都道府県), and the famous apartment-hunting words 敷金 and 礼金.'
        ],
        comparison: {
          leftLabel: 'Synonym Pair',
          leftText: '契約 (けいやく) = pledge + promise → Contract',
          rightLabel: 'Opposite Pair',
          rightText: '輸出入 (ゆしゅつにゅう) = send out + bring in → Export & Import'
        },
        takeaway: 'Spotting how two kanji relate (modifier, verb+object, synonym, or opposite) unlocks thousands of N3 words.'
      },
      {
        kind: 'items',
        heading: 'Office, Contract & Apartment Kanji',
        intro: 'These high-frequency compounds appear on forms, emails, and real-estate windows across Japan.',
        itemType: 'kanji',
        items: [
          {
            id: 'v4-143-1',
            japanese: '契約 (けいやく)',
            romaji: 'keiyaku',
            english: 'contract / agreement',
            whyAndHow: '契 (pledge) + 約 (promise). Used for apartments, jobs, and phone plans: 「契約書にサインする」 ("sign a contract").'
          },
          {
            id: 'v4-143-2',
            japanese: '提出 (ていしゅつ)',
            romaji: 'teishutsu',
            english: 'submission / handing in',
            whyAndHow: '提 (present) + 出 (put out). You will see 「提出期限」 ("submission deadline") on every office or school notice.'
          },
          {
            id: 'v4-143-3',
            japanese: '確認 (かくにん)',
            romaji: 'kakunin',
            english: 'confirmation / verification',
            whyAndHow: '確 (certain) + 認 (recognize). Probably the single most common verb in Japanese offices: 「ご確認お願いします」 ("Please check/confirm").'
          },
          {
            id: 'v4-143-4',
            japanese: '敷金 (しききん)',
            romaji: 'shikikin',
            english: 'refundable security deposit',
            whyAndHow: '敷 (spread/lay down) + 金 (money). Money you lay down when renting an apartment; used to cover repairs when you move out, with the rest returned.'
          },
          {
            id: 'v4-143-5',
            japanese: '礼金 (れいきん)',
            romaji: 'reikin',
            english: 'key money (non-refundable gift to landlord)',
            whyAndHow: '礼 (thanks/gratitude) + 金 (money). A traditional thank-you fee paid to the landlord when moving in—unlike 敷金, you do not get 礼金 back!'
          },
          {
            id: 'v4-143-6',
            japanese: '家賃 (やちん)',
            romaji: 'yachin',
            english: 'monthly rent',
            whyAndHow: '家 (house) + 賃 (fee/wage). Look for 「家賃八万円」 on apartment listings!'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Culture Note: Japan’s 47 Prefectures (都道府県)',
        tipTitle: 'Why Tokyo Is 都, Hokkaido Is 道, Kyoto/Osaka Are 府, and Everything Else Is 県',
        body: [
          'The word for Japan’s 47 prefectures is 都道府県 (とどうふけん, todōfuken)—a four-kanji compound built from the four exact endings used across the country!',
          'There is only one 都 (と, Metropolis): 東京都 (Tokyo). There is only one 道 (どう, Circuit/Territory): 北海道 (Hokkaido). There are two 府 (ふ, Urban Prefectures): 大阪府 (Osaka) and 京都府 (Kyoto). And the remaining 43 are all 県 (けん, Prefectures), such as 沖縄県 (Okinawa), 福岡県 (Fukuoka), and 長野県 (Nagano). Now you can read every single address in Japan!'
        ]
      },
      {
        kind: 'builder',
        heading: 'Reading a Real-World Apartment Listing',
        formula: '家賃 (Monthly Rent) + 敷金 (Deposit) + 礼金 (Key Money)',
        formulaMeaning: 'Decoding Japanese rental ads in seconds',
        whyItWorks: 'Japanese real-estate ads pack a lot of numbers into tiny boxes, often writing 「敷1・礼1」 (one month’s rent for deposit, one month’s rent for key money) or 「敷0・礼0」 (zero deposit, zero key money!).',
        examples: [
          {
            japanese: '東京都渋谷区・家賃9万円・敷金1ヶ月・礼金なし',
            romaji: 'Tōkyō-to Shibuya-ku · Yachin kyūman-en · Shikikin ikkagetsu · Reikin nashi',
            english: 'Shibuya Ward, Tokyo · Rent 90,000 yen · 1-month deposit · No key money',
            breakdown: '東京都 (Tokyo Metropolis) + 家賃 + 敷金 + 礼金なし (none)'
          },
          {
            japanese: '契約書の提出期限は今週の金曜日です。',
            romaji: 'Keiyakusho no teishutsu kigen wa konshū no kin’yōbi desu.',
            english: 'The submission deadline for the contract is this Friday.',
            breakdown: '契約書 (contract document) + 提出期限 (submission deadline)'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Kanji Compound Match',
        instructions: 'Pick the right kanji compound for each situation.',
        exercises: [
          {
            prompt: 'Which fee is a non-refundable "thank-you" payment to the landlord?',
            sentenceWithBlank: 'このアパートは＿＿＿がないので、初期費用が安いです。',
            options: ['礼金', '敷金', '家賃', '提出'],
            answer: '礼金',
            explanation: '礼 (gratitude) + 金 (money) = 礼金, the non-refundable key money.'
          },
          {
            prompt: 'Which prefecture suffix belongs to Osaka and Kyoto?',
            sentenceWithBlank: '大阪＿＿＿と京都＿＿＿は西日本にあります。',
            options: ['府 (ふ)', '都 (と)', '道 (どう)', '県 (けん)'],
            answer: '府 (ふ)',
            explanation: 'Osaka (大阪府) and Kyoto (京都府) are the two 府 prefectures.'
          },
          {
            prompt: 'Ask a coworker to double-check a document: "Please confirm."',
            sentenceWithBlank: 'お時間のあるときに、ご＿＿＿をお願いします。',
            options: ['確認', '契約', '提出', '家賃'],
            answer: '確認',
            explanation: '確認 (かくにん) means confirmation or verification.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What is the difference between 敷金 and 礼金?',
        audioText: '敷金と礼金の違いは何ですか。',
        options: [
          { label: '敷金 is a refundable security deposit; 礼金 is a non-refundable gift to the landlord.', isCorrect: true },
          { label: '敷金 is monthly rent; 礼金 is electricity.', isCorrect: false },
          { label: 'Both are always refunded when you move out.', isCorrect: false }
        ],
        gentleTip: '敷金 = deposit (敷 = lay down); 礼金 = thank-you gift (礼 = gratitude).'
      },
      {
        prompt: 'Which of the 47 prefectures ends in 都 (と)?',
        audioText: '東京都。',
        options: [
          { label: '東京 (Tokyo)', isCorrect: true },
          { label: '大阪 (Osaka)', isCorrect: false },
          { label: '北海道 (Hokkaido)', isCorrect: false }
        ],
        gentleTip: 'Only Tokyo uses 都 (東京都)!'
      },
      {
        prompt: 'What does 提出 (ていしゅつ) mean?',
        audioText: 'レポートを提出しました。',
        options: [
          { label: 'Submitting / handing in', isCorrect: true },
          { label: 'Confirming / checking', isCorrect: false },
          { label: 'Signing a lease', isCorrect: false }
        ],
        gentleTip: '提 (present) + 出 (put out) = submit / hand in.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 144
  // =========================================================================
  {
    id: 'vol4-ch144',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 144,
    title: 'Workplace Dialogues: Scheduling, Apologizing & Soft Refusals',
    subtitle: 'Sound natural and considerate with 〜のですが and 〜はちょっと.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'The Art of Saying "No" Without Breaking the Vibe',
        body: [
          'In many languages, if a friend invites you to dinner on Friday and you are busy, you simply say, "No, I can’t." In Japanese, a flat "いいえ、できません" can feel like slamming a door shut. Instead, Japanese speakers leave the door gently ajar with soft trailing endings!',
          'Two of the most useful softeners in daily and workplace life are 〜のですが (or casual 〜んだけど) and 〜はちょっと… 〜のですが sets up background context before you ask a favor or deliver awkward news. And 〜はちょっと… literally means "that is a little…," letting the listener understand you are declining without ever having to utter the word "no."',
          'Mastering these softeners—plus natural apology and rescheduling phrases—will make Japanese coworkers and friends feel instantly comfortable talking with you.'
        ],
        comparison: {
          leftLabel: 'Too Blunt',
          leftText: '金曜日は無理です。行きません。 (Friday is impossible. I won’t go.)',
          rightLabel: 'Natural & Considerate',
          rightText: '金曜日はちょっと都合が悪くて… (Friday is a bit inconvenient for me, so…)'
        },
        takeaway: 'Use 〜のですが to introduce a request/problem, and 〜はちょっと to decline softly.'
      },
      {
        kind: 'items',
        heading: 'Soft Openers, Apologies & Scheduling Phrases',
        intro: 'Keep these five expressions in your back pocket for polite requests, apologies, and schedule changes.',
        itemType: 'vocab',
        items: [
          {
            id: 'v4-144-1',
            japanese: '〜のですが / 〜んですが',
            romaji: '~no desu ga / ~n desu ga',
            english: 'the thing is… / I’d like to… (background opener)',
            whyAndHow: 'Never translate this literally as "but"! It simply signals: "Here is my situation, and a question or request is coming next." Example: 「来週お休みしたいのですが…」 ("I’d like to take a day off next week…").'
          },
          {
            id: 'v4-144-2',
            japanese: '〜はちょっと…',
            romaji: '~wa chotto…',
            english: 'that’s a little difficult… (soft refusal)',
            whyAndHow: 'Trailing off after ちょっと lets you decline politely: 「辛いものはちょっと…」 ("Spicy food is a bit… [not for me]").'
          },
          {
            id: 'v4-144-3',
            japanese: 'あいにくですが',
            romaji: 'ainiku desu ga',
            english: 'unfortunately / as luck would have it',
            whyAndHow: 'A polite word used when you have to give disappointing news, like a booked-out restaurant or an unavailable manager.'
          },
          {
            id: 'v4-144-4',
            japanese: '申し訳ありません',
            romaji: 'mōshiwake arimasen',
            english: 'I am terribly sorry (formal apology)',
            whyAndHow: 'Stronger and more professional than すみません. Use it when you make a mistake at work or have to cancel an appointment.'
          },
          {
            id: 'v4-144-5',
            japanese: '別の日にしていただけますか',
            romaji: 'betsu no hi ni shite itadakemasu ka',
            english: 'Could we reschedule for another day?',
            whyAndHow: 'Polite way to propose moving a meeting without sounding demanding.'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Rescheduling a Client Meeting',
        setting: 'Daniel calls his colleague Ms. Takahashi to gently move a Thursday meeting.',
        lines: [
          {
            speaker: 'Daniel',
            japanese: 'お疲れさまです、ダニエルです。今、少しよろしいでしょうか。',
            romaji: 'Otsukaresama desu, Danieru desu. Ima, sukoshi yoroshii deshō ka.',
            english: 'Hi, this is Daniel. Do you have a quick moment right now?'
          },
          {
            speaker: 'Takahashi',
            japanese: 'はい、大丈夫ですよ。どうしましたか。',
            romaji: 'Hai, daijōbu desu yo. Dō shimashita ka.',
            english: 'Yes, I’m free. What’s up?'
          },
          {
            speaker: 'Daniel',
            japanese: '木曜日の打ち合わせのことなのですが、急な出張が入ってしまいまして…。',
            romaji: 'Mokuyōbi no uchiawase no koto na no desu ga, kyū na shutchō ga haitte shimaimashite….',
            english: 'About Thursday’s meeting—the thing is, a sudden business trip came up…'
          },
          {
            speaker: 'Takahashi',
            japanese: 'そうなんですね。では、金曜日の午後はいかがですか。',
            romaji: 'Sō nan desu ne. Dewa, kin’yōbi no gogo wa ikaga desu ka.',
            english: 'I see. In that case, how about Friday afternoon?'
          },
          {
            speaker: 'Daniel',
            japanese: 'すみません、金曜日の午後はちょっと他の予定がありまして…。来週の月曜日はいかがでしょうか。',
            romaji: 'Sumimasen, kin’yōbi no gogo wa chotto hoka no yotei ga arimashite…. Raishū no getsuyōbi wa ikaga deshō ka.',
            english: 'Sorry, Friday afternoon is a little tricky because I have another plan… How would next Monday work?'
          },
          {
            speaker: 'Takahashi',
            japanese: '来週の月曜日ですね。はい、大丈夫です！',
            romaji: 'Raishū no getsuyōbi desu ne. Hai, daijōbu desu!',
            english: 'Next Monday, right? Yes, that works!'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Culture Note: Why "Sumimasen" Is a Swiss Army Knife',
        tipTitle: 'Gratitude + Apology in One Word',
        body: [
          'Notice how often people say すみません in Japanese—not just when they bump into someone, but also when receiving a gift, getting off a crowded train, or asking a coworker for help. It carries both "I’m sorry to trouble you" and "Thank you for your kindness."',
          'When someone praises your Japanese at work, though, avoid saying すみません! Instead, smile and use a humble kenson response like 「いいえ、まだまだです」 ("No, I still have a long way to go!").'
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Soft & Polite Workplace Japanese',
        instructions: 'Choose the most natural, considerate expression for each workplace moment.',
        exercises: [
          {
            prompt: 'Start a polite request about taking time off next week.',
            sentenceWithBlank: '来週、少しお休みをいただきたい＿＿＿。',
            options: ['のですが', 'から', 'わけがない', 'べきだ'],
            answer: 'のですが',
            explanation: '〜のですが smoothly introduces a request or topic without sounding abrupt.'
          },
          {
            prompt: 'Decline a dinner invitation for tonight gently.',
            sentenceWithBlank: 'すみません、今夜は＿＿＿先約がありまして…。',
            options: ['ちょっと', 'とても', 'ぜんぜん', 'かならず'],
            answer: 'ちょっと',
            explanation: 'ちょっと softens a refusal so it feels polite and considerate.'
          },
          {
            prompt: 'Apologize formally to a client for a shipping delay.',
            sentenceWithBlank: '商品の到着が遅れまして、大変＿＿＿。',
            options: ['申し訳ありません', 'おかげさまです', 'おめでとうございます', 'いらっしゃいません'],
            answer: '申し訳ありません',
            explanation: '申し訳ありません is the standard formal workplace apology.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What does 「土曜日はちょっと…」 mean when invited to a party?',
        audioText: '土曜日はちょっと…。',
        options: [
          { label: 'A polite, soft way of saying "I can’t make it on Saturday."', isCorrect: true },
          { label: 'Saturday is a very short day.', isCorrect: false },
          { label: 'I definitely want to go on Saturday!', isCorrect: false }
        ],
        gentleTip: '〜はちょっと… is the classic gentle refusal in Japanese.'
      },
      {
        prompt: 'Why do speakers add 〜のですが at the start of a request?',
        audioText: 'ちょっとお願いがあるのですが。',
        options: [
          { label: 'To provide background context and soften the upcoming request', isCorrect: true },
          { label: 'To show anger', isCorrect: false },
          { label: 'To make the sentence past tense', isCorrect: false }
        ],
        gentleTip: '〜のですが prepares the listener gently before you ask for something.'
      },
      {
        prompt: 'How should you humbly respond when a Japanese coworker praises your Japanese?',
        audioText: 'いいえ、まだまだです。',
        options: [
          { label: 'いいえ、まだまだです。', isCorrect: true },
          { label: 'はい、私は完璧です。', isCorrect: false },
          { label: '申し訳ありません。', isCorrect: false }
        ],
        gentleTip: 'いいえ、まだまだです ("No, I still have a long way to go") is warm and culturally natural.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 145
  // =========================================================================
  {
    id: 'vol4-ch145',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 145,
    title: 'N3 Nuance & ★ Sentence-Ordering Workbook',
    subtitle: 'Practice JLPT-style sentence assembly combining keigo, certainty, timing, and nuance.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'How to Solve Sentence-Ordering Puzzles Effortlessly',
        body: [
          'On the JLPT N3 exam (and in real-world speaking!), one of the best tests of fluency is assembling a scrambled sentence in the right order. When you first look at four or five loose Japanese word tiles, it can feel like a jigsaw puzzle—unless you know where to start!',
          'Here is a three-step secret: Step 1, find the verb or ending at the very end of the sentence (for example, はずだ, かもしれない, or お帰りになりました). Step 2, look for "sticky pairs"—particles that MUST glue to a specific word, like に + ちがいない, お + stem + になる, or の + おかげで. Step 3, read the whole assembled sentence out loud to hear if the rhythm flows smoothly.',
          'In this workshop chapter, you will assemble sentences using everything you learned in Volume 4—from keigo to causative-passive!'
        ],
        takeaway: 'Start from the sentence ending, glue sticky particle pairs together, and check the rhythm.'
      },
      {
        kind: 'workbook_order',
        heading: 'Workshop 1: Keigo & Deduction Ordering',
        instructions: 'Arrange the tiles into natural, grammatically accurate Japanese sentences.',
        exercises: [
          {
            englishPrompt: 'The company president has already looked at the report.',
            tiles: ['社長は', 'レポートを', 'もう', 'ご覧に', 'なりました。'],
            correctSentence: '社長は もう レポートを ご覧に なりました。',
            romaji: 'Shachō wa mō repōto o goran ni narimashita.',
            explanation: 'Topic (社長は) + time (もう) + object (レポートを) + respectful verb (ご覧になりました).'
          },
          {
            englishPrompt: 'I will check your email right away (humble).',
            tiles: ['すぐに', 'メールを', '拝見', 'いたします。'],
            correctSentence: 'すぐに メールを 拝見 いたします。',
            romaji: 'Sugu ni mēru o haiken itashimasu.',
            explanation: '拝見 (humble look) glues directly to いたします.'
          },
          {
            englishPrompt: 'Since the lights are on, Tanaka must be in the room.',
            tiles: ['電気が', 'ついているから、', '田中さんは', '部屋に', 'いるにちがいない。'],
            correctSentence: '電気が ついているから、 田中さんは 部屋に いるにちがいない。',
            romaji: 'Denki ga tsuite iru kara, Tanaka-san wa heya ni iru ni chigai nai.',
            explanation: 'Reason clause (ついているから) comes first, followed by 田中さんは部屋にいる + にちがいない.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Workshop 2: Contrast, Timing & Causative-Passive',
        instructions: 'Watch the particles carefully as you snap each sentence together.',
        exercises: [
          {
            englishPrompt: 'Even though I practiced every day, I couldn’t win.',
            tiles: ['毎日', '練習した', 'のに、', '勝つことが', 'できなかった。'],
            correctSentence: '毎日 練習した のに、 勝つことが できなかった。',
            romaji: 'Mainichi renshū shita noni, katsu koto ga dekinakatta.',
            explanation: 'のに attaches to the past plain verb 練習した to show disappointed contrast.'
          },
          {
            englishPrompt: 'Please submit this form by the end of today.',
            tiles: ['この書類は', '今日中に', '提出して', 'ください。'],
            correctSentence: 'この書類は 今日中に 提出して ください。',
            romaji: 'Kono shorui wa kyō-jū ni teishutsu shite kudasai.',
            explanation: '今日中に (by the end of today) modifies the action 提出してください.'
          },
          {
            englishPrompt: 'I was made to wait an hour at the station.',
            tiles: ['駅で', '一時間も', '待たされ', 'ました。'],
            correctSentence: '駅で 一時間も 待たされ ました。',
            romaji: 'Eki de ichijikan mo matasaremashita.',
            explanation: 'Place (駅で) + duration (一時間も) + causative-passive (待たされました).'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Workshop 3: Nuance Fine-Tuning',
        instructions: 'Pick the word that fits the exact nuance of the sentence.',
        exercises: [
          {
            prompt: 'You see dark clouds outside: "It looks like it’s going to rain."',
            sentenceWithBlank: '黒い雲が出ている。雨が＿＿＿だ。',
            options: ['降りそう', '降るそう', '降るわけがない', '降ったばかり'],
            answer: '降りそう',
            explanation: 'Visual prediction from clouds uses V-stem + そうだ: 降りそうだ.'
          },
          {
            prompt: 'You blame the heavy snow for the delayed train.',
            sentenceWithBlank: '大雪の＿＿＿、電車が遅れています。',
            options: ['せいで', 'おかげで', 'ように', 'ばかり'],
            answer: 'せいで',
            explanation: 'An unwanted delay uses せいで.'
          },
          {
            prompt: 'Regret: "I wish I had saved more money!"',
            sentenceWithBlank: 'もっとお金を＿＿＿！',
            options: ['貯めればよかった', '貯めたほうがいい', '貯めたがる', '貯めるわけがない'],
            answer: '貯めればよかった',
            explanation: 'Past regret uses ば-form + よかった.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Study Tip: Read Out Loud to Train Your Ear',
        tipTitle: 'Your Ear Knows Grammar Faster Than You Think',
        body: [
          'When you assemble a Japanese sentence correctly and read it aloud three times, your brain stores the melody of the particles—like 「〜たのに」「〜にちがいない」「〜お〜になる」.',
          'Later, when you are speaking or taking a test, a wrong particle will immediately "sound off" to your ear, just like a wrong note in a song!'
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which order is completely natural?',
        audioText: '忘れ物をしないように、メモを書きました。',
        options: [
          { label: '忘れ物をしないように、メモを書きました。', isCorrect: true },
          { label: '忘れ物をしないために、メモを書きました。', isCorrect: false },
          { label: 'メモを書きました、忘れ物をしないように。', isCorrect: false }
        ],
        gentleTip: 'Negative purpose ("so that I don’t forget") uses しないように before the action.'
      },
      {
        prompt: 'Which sentence uses ばかり for "literally just finished"?',
        audioText: 'さっき家に帰ったばかりです。',
        options: [
          { label: 'さっき家に帰ったばかりです。', isCorrect: true },
          { label: 'さっき家に帰ってばかりです。', isCorrect: false },
          { label: 'さっき家に帰るばかりです。', isCorrect: false }
        ],
        gentleTip: 'Past た-form + ばかり = just finished.'
      },
      {
        prompt: 'In 「姉は新しいカメラをほしがっている」, which particle is used?',
        audioText: '姉は新しいカメラをほしがっている。',
        options: [
          { label: 'を (o)', isCorrect: true },
          { label: 'に (ni)', isCorrect: false },
          { label: 'で (de)', isCorrect: false }
        ],
        gentleTip: 'Third-person 〜ほしがる / 〜たがる marks the object with を.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 146
  // =========================================================================
  {
    id: 'vol4-ch146',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 146,
    title: 'Volume 4 Grand Reading: Moving Into a Japanese Apartment & Neighborhood Rules',
    subtitle: 'Put all of Volume 4 together in an authentic story about renting, trash sorting, and meeting neighbors.',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'Welcome to Your New Japanese Apartment!',
        body: [
          'You made it to the final chapter of Volume 4! Let’s celebrate by stepping into a real-life milestone in Japan: moving into your very own apartment in Tokyo.',
          'As you read the story of Alex’s moving day, notice how effortlessly all the grammar you have mastered comes alive—keigo with the real-estate agent, 敷金 and 礼金, trash separation rules (ゴミの分別), soft openers like 〜のですが, and neighborhood etiquette like bringing a small moving-in gift (引っ越しの挨拶).',
          'Take your time, enjoy the story, and test your comprehension at the end!'
        ],
        takeaway: 'Real-world Japanese blends keigo, daily rules, and warm consideration for neighbors.'
      },
      {
        kind: 'reading',
        heading: 'Grand Reading: 新しいアパートでの生活 (Life in a New Apartment)',
        title: '新しいアパートでの生活',
        paragraphs: [
          {
            japanese: '先月、私は東京の小さなアパートに引っ越したばかりです。部屋を探すとき、不動産屋さんが「こちらをご覧ください」と親切に案内してくれました。敷金は一ヶ月分でしたが、礼金がなかったおかげで、思ったより安く契約できました。',
            romaji: 'Sengetsu, watashi wa Tōkyō no chiisana apāto ni hikkoshita bakari desu. Heya o sagasu toki, fudōsan’ya-san ga "Kochira o goran kudasai" to shinsetsu ni annai shite kuremashita. Shikikin wa ikkagetsu-bun deshita ga, reikin ga nakatta okage de, omotta yori yasuku keiyaku dekimashita.',
            english: 'Last month, I just moved into a small apartment in Tokyo. When I was looking for a room, the real-estate agent kindly guided me, saying, "Please take a look at this one." There was a one-month security deposit, but thanks to there being no key money, I was able to sign the contract for less than I expected.'
          },
          {
            japanese: '引っ越した日に、私は隣の部屋に住んでいる佐藤さんに挨拶に行きました。「今日引っ越してきたアレックスと申します。これからお世話になります」と言って、小さいタオルを渡しました。佐藤さんはとても優しそうな人で、「困ったことがあったら、いつでも言ってくださいね」とおっしゃいました。',
            romaji: 'Hikkoshita hi ni, watashi wa tonari no heya ni sunde iru Satō-san ni aisatsu ni ikimashita. "Kyō hikkoshite kita Arekkusu to mōshimasu. Kore kara osewa ni narimasu" to itte, chiisai taoru o watashimashita. Satō-san wa totemo yasashisō na hito de, "Komatta koto ga attara, itsudemo itte kudasai ne" to osshaimashita.',
            english: 'On moving day, I went to greet Ms. Sato, who lives in the apartment next door. I said, "My name is Alex, and I just moved in today. Thank you in advance for your kindness," and handed her a small towel. Ms. Sato seemed like a very kind person and said, "If you ever have any trouble, please tell me anytime."'
          },
          {
            japanese: '日本の生活で一番びっくりしたのは、ゴミのルールです。燃えるゴミ、燃えないゴミ、資源ゴミをちゃんと分けなければなりません。しかも、朝の八時までにゴミ出し場に出さなければならないので、最初は少し大変でした。',
            romaji: 'Nihon no seikatsu de ichiban bikkuri shita no wa, gomi no rūru desu. Moeru gomi, moenai gomi, shigen gomi o chanto wakenakereba narimasen. Shikamo, asa no hachiji made ni gomidashiba ni dasanakereba naranai no de, saisho wa sukoshi taihen deshita.',
            english: 'What surprised me most about life in Japan was the trash rules. You have to properly separate burnable trash, non-burnable trash, and recyclables. On top of that, you have to put it out at the collection spot by 8:00 a.m., so at first it was a bit tough.'
          },
          {
            japanese: '昨日、私がゴミの曜日を間違えてしまったとき、佐藤さんが「水曜日は資源ゴミの日ですよ」と教えてくれました。これからは間違えないように、冷蔵庫にゴミのカレンダーを貼りました。新しい生活は始まったばかりですが、毎日とても楽しいです。',
            romaji: 'Kinō, watashi ga gomi no yōbi o machigaete shimatta toki, Satō-san ga "Suiyōbi wa shigen gomi no hi desu yo" to oshiete kuremashita. Kore kara wa machigaenai yō ni, reizōko ni gomi no karendā o harimashita. Atarashii seikatsu wa hajimatta bakari desu ga, mainichi totemo tanoshii desu.',
            english: 'Yesterday, when I accidentally got the trash day wrong, Ms. Sato told me, "Wednesday is recyclables day." So that I won’t make a mistake from now on, I stuck the trash calendar onto my fridge. My new life has only just begun, and every day is so much fun.'
          }
        ],
        questions: [
          {
            question: 'Why was Alex able to sign the apartment contract for less than expected?',
            options: [
              'Because there was no key money (礼金).',
              'Because there was no monthly rent.',
              'Because Ms. Sato paid the deposit.'
            ],
            answer: 'Because there was no key money (礼金).'
          },
          {
            question: 'What did Alex bring to Ms. Sato when saying hello?',
            options: [
              'A small towel',
              'A trash calendar',
              'A box of chocolates'
            ],
            answer: 'A small towel'
          },
          {
            question: 'What did Alex stick onto the refrigerator?',
            options: [
              'A trash collection calendar (so as not to forget the days)',
              'The apartment contract',
              'A map of Tokyo'
            ],
            answer: 'A trash collection calendar (so as not to forget the days)'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Culture Note: Trash Sorting & Emergency Numbers',
        tipTitle: 'Two Essential Life Facts in Japan',
        body: [
          'Every Japanese city has its own trash calendar, usually divided into 燃えるゴミ (burnable), 燃えないゴミ (non-burnable), 資源ゴミ (recyclables like PET bottles, cans, and cardboard), and 粗大ゴミ (oversized items like furniture, which need a paid sticker).',
          'Also, keep these two free emergency numbers memorized just in case: 110 for the police, and 119 for fire and ambulance (ambulance rides in Japan are free!).'
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Asking a Neighbor About Trash Day',
        setting: 'Alex runs into Ms. Sato in the hallway and uses a polite opener.',
        lines: [
          {
            speaker: 'Alex',
            japanese: '佐藤さん、おはようございます。ちょっとお聞きしたいのですが…。',
            romaji: 'Satō-san, ohayō gozaimasu. Chotto okiki shitai no desu ga….',
            english: 'Good morning, Ms. Sato. There is something I’d like to ask you…'
          },
          {
            speaker: 'Ms. Sato',
            japanese: 'おはようございます。何ですか。',
            romaji: 'Ohayō gozaimasu. Nan desu ka.',
            english: 'Good morning. What is it?'
          },
          {
            speaker: 'Alex',
            japanese: 'ペットボトルは資源ゴミですよね。キャップは外したほうがいいですか。',
            romaji: 'Petto botoru wa shigen gomi desu yo ne. Kyappu wa hazushita hō ga ii desu ka.',
            english: 'PET bottles go with recyclables, right? Should I take off the caps?'
          },
          {
            speaker: 'Ms. Sato',
            japanese: 'ええ、キャップとラベルを外して、中を軽く洗ってから出してくださいね。',
            romaji: 'Ē, kyappu to raberu o hazushite, naka o karuku aratte kara dashite kudasai ne.',
            english: 'Yes, please take off the cap and label, rinse the inside lightly, and then put them out.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Volume 4 Final Review',
        instructions: 'Test your mastery of Volume 4 grammar in one quick wrap-up!',
        exercises: [
          {
            prompt: 'Humble self-introduction: "My name is Alex."',
            sentenceWithBlank: 'アレックスと＿＿＿。',
            options: ['申します', 'おっしゃいます', 'いらっしゃいます', 'ご覧になります'],
            answer: '申します',
            explanation: '申します is the humble verb for stating your name.'
          },
          {
            prompt: 'Purpose without direct control: "I put up a calendar so I won’t forget."',
            sentenceWithBlank: '忘れない＿＿＿、カレンダーを貼りました。',
            options: ['ように', 'ために', 'のに', 'せいで'],
            answer: 'ように',
            explanation: 'Negative goal (忘れない) uses ように.'
          },
          {
            prompt: 'Recent event: "I just moved in last month."',
            sentenceWithBlank: '先月、引っ越した＿＿＿です。',
            options: ['ばかり', 'ところ', 'ちゅう', 'はず'],
            answer: 'ばかり',
            explanation: 'Subjectively recent events (like last month) use たばかり.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What does 燃えるゴミ (moeru gomi) mean?',
        audioText: '今日は燃えるゴミの日です。',
        options: [
          { label: 'Burnable trash', isCorrect: true },
          { label: 'Non-burnable trash', isCorrect: false },
          { label: 'Oversized furniture', isCorrect: false }
        ],
        gentleTip: '燃える = to burn, so 燃えるゴミ is burnable trash.'
      },
      {
        prompt: 'Which number do you dial in Japan for an ambulance or fire?',
        audioText: '救急車は119番です。',
        options: [
          { label: '119', isCorrect: true },
          { label: '110', isCorrect: false },
          { label: '911', isCorrect: false }
        ],
        gentleTip: '110 is police; 119 is fire & ambulance.'
      },
      {
        prompt: 'Which polite phrase did the real-estate agent use to say "Please look at this"?',
        audioText: 'こちらをご覧ください。',
        options: [
          { label: 'こちらをご覧ください。', isCorrect: true },
          { label: 'こちらを拝見してください。', isCorrect: false },
          { label: 'こちらをおっしゃってください。', isCorrect: false }
        ],
        gentleTip: 'ご覧になる elevates the customer’s action of looking!'
      }
    ]
  }
];
