import type { BookChapter } from './types';

export const VOLUME_4_PART3: BookChapter[] = [
  // =========================================================================
  // CHAPTER 253
  // =========================================================================
  {
    id: 'vol4-ch253',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 253,
    title: 'N3 Nuance: 〜ばかり vs 〜だけ vs 〜しか',
    subtitle: 'Express "only," "nothing but," and "just did" with the exact emotional flavor you mean.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Three Ways to Narrow the Spotlight',
        body: [
          'In English, we use the single word "only" for almost everything: "I only ate salad," "I only have 100 yen left," or "He only plays games all day." In Japanese, however, speakers choose between だけ, しか, and ばかり depending on whether they feel neutral, disappointed, or mildly annoyed.',
          'Think of だけ as a calm, neutral spotlight. It simply states a limit without any extra drama. On the other hand, しか always teams up with a negative verb (〜ない / 〜ません) to say "there is nothing except this," which naturally carries a feeling of "not enough!"',
          'Finally, ばかり means "nothing but" or "over and over again." When you say someone eats cake ばかり, you are gently complaining that they keep doing it too much. Paired with the past tense (た-form + ばかり), it flips meaning to "just finished doing something moments ago."'
        ],
        comparison: {
          leftLabel: 'Neutral Limit (だけ)',
          leftText: '水だけ飲みました。 (I drank only water — plain fact.)',
          rightLabel: 'Not Enough! (しか〜ない)',
          rightText: '水しか飲みませんでした。 (I drank nothing but water — maybe I wanted juice too.)'
        },
        takeaway: 'Use だけ for neutral limits, しか + negative for "not enough," and ばかり for "too much of one thing" or "just happened."'
      },
      {
        kind: 'items',
        heading: 'Core Nuance Patterns at a Glance',
        intro: 'Compare how each ending changes the mood of an everyday sentence.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch253-dake',
            japanese: '名詞＋だけ',
            romaji: 'meishi + dake',
            english: 'only / just (neutral fact)',
            whyAndHow: 'Attaches directly to nouns, adjectives, or verbs. You can pair it with affirmative or negative verbs without changing the calm tone.',
            audioText: 'きょうはコーヒーだけのみました'
          },
          {
            id: 'ch253-shika',
            japanese: '名詞＋しか〜ない',
            romaji: 'meishi + shika ~ nai',
            english: 'only / nothing but (feels scarce or insufficient)',
            whyAndHow: 'Always requires a negative verb at the end of the clause. Replaces particles が and を, while particles like に or で stay before しか (にしか, でしか).',
            audioText: 'ひゃくえんしかもっていません'
          },
          {
            id: 'ch253-bakari-noun',
            japanese: '名詞＋ばかり',
            romaji: 'meishi + bakari',
            english: 'nothing but / always (often a mild complaint)',
            whyAndHow: 'Shows that one thing takes over everything else, like a child eating sweets all day. Casual speech often softens ばかり to ばっかり.',
            audioText: 'あまいものばかりたべています'
          },
          {
            id: 'ch253-te-bakari',
            japanese: '動詞て形＋ばかりいる',
            romaji: 'doushi te-kei + bakari iru',
            english: 'keep doing nothing but ~',
            whyAndHow: 'Used when someone repeats the same action endlessly instead of doing other things they probably should be doing.',
            audioText: 'おとうとはゲームをしてばかりいます'
          },
          {
            id: 'ch253-ta-bakari',
            japanese: '動詞た形＋ばかりだ',
            romaji: 'doushi ta-kei + bakari da',
            english: 'just did ~ (freshly completed)',
            whyAndHow: 'Expresses that an action feels brand new to the speaker—whether it happened two minutes ago or two weeks ago (like starting a new job).',
            audioText: 'さっきひるごはんをたべたばかりです'
          },
          {
            id: 'ch253-bakari-approx',
            japanese: '数量＋ばかり',
            romaji: 'suuryou + bakari',
            english: 'about / approximately (spoken)',
            whyAndHow: 'When attached to a number or time expression like 十分ばかり (about ten minutes), it means "roughly" rather than "only."',
            audioText: 'じゅっぷんばかりおまちください'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Building Sentences with だけ, しか, and ばかり',
        formula: '[Noun / Verb] + だけ / しか〜ない / ばかり',
        formulaMeaning: 'Choose the ending that matches your emotion: neutral, scarce, or repetitive',
        whyItWorks: 'Notice how particles behave: が and を disappear before しか and ばかり, while だけ can keep or drop them. Remember to flip the final verb to negative whenever しか appears.',
        examples: [
          {
            japanese: '会議には田中さんだけ参加しました。',
            romaji: 'Kaigi ni wa Tanaka-san dake sanka shimashita.',
            english: 'Only Tanaka-san attended the meeting.',
            breakdown: '田中さん + だけ (neutral limit) + 参加しました (affirmative verb).'
          },
          {
            japanese: '時間がなくて、パンしか食べられませんでした。',
            romaji: 'Jikan ga nakute, pan shika taberaremasen deshita.',
            english: 'I had no time, so I could only eat bread.',
            breakdown: 'パン + しか + 食べられませんでした (negative potential verb shows regret).'
          },
          {
            japanese: '最近、残業ばかりしていて疲れています。',
            romaji: 'Saikin, zangyou bakari shite ite tsukarete imasu.',
            english: 'Lately I have been doing nothing but overtime, and I am tired.',
            breakdown: '残業 (overtime) + ばかり + していて (ongoing repetition).'
          },
          {
            japanese: '日本に来たばかりなので、まだ漢字が難しいです。',
            romaji: 'Nihon ni kita bakari na no de, mada kanji ga muzukashii desu.',
            english: 'Since I just came to Japan, kanji is still difficult for me.',
            breakdown: '来た (past tense) + ばかり (feels very recent) + なので.'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Lunch Break Chat at the Office',
        setting: 'Kenji and Maya are eating lunch in the break room.',
        lines: [
          {
            speaker: 'マヤ',
            japanese: 'あれ、健二さん、今日はおにぎりだけですか。',
            romaji: 'Are, Kenji-san, kyou wa onigiri dake desu ka.',
            english: 'Oh, Kenji, are you only having a rice ball today?'
          },
          {
            speaker: '健二',
            japanese: 'ええ、朝寝坊して、コンビニで一つしか買えなかったんです。',
            romaji: 'Ee, asanebou shite, konbini de hitotsu shika kaenakatta n desu.',
            english: 'Yeah, I overslept this morning and could only buy one at the convenience store.'
          },
          {
            speaker: 'マヤ',
            japanese: 'それは大変でしたね。最近、健二さん、仕事ばかりしていませんか。',
            romaji: 'Sore wa taihen deshita ne. Saikin, Kenji-san, shigoto bakari shite imasen ka.',
            english: 'That sounds rough. Lately, haven’t you been doing nothing but work?'
          },
          {
            speaker: '健二',
            japanese: '先月この部署に来たばかりだから、早く覚えたいんです。',
            romaji: 'Sengetsu kono busho ni kita bakari da kara, hayaku oboetai n desu.',
            english: 'Because I just joined this department last month, I want to learn quickly.'
          },
          {
            speaker: 'マヤ',
            japanese: '頑張りすぎないでくださいね。少しだけでも休んだほうがいいですよ。',
            romaji: 'Ganbarisuginaide kudasai ne. Sukoshi dake de mo yasunda hou ga ii desu yo.',
            english: 'Please don’t overdo it. You should rest even if just for a little while.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Nuance Check: Pick the Right Spotlight',
        instructions: 'Read the mood of each sentence and choose だけ, しか, or ばかり.',
        exercises: [
          {
            prompt: 'The verb at the end is negative (ありません), showing regret that there is not enough time.',
            sentenceWithBlank: 'あと５分＿＿＿ありませんから、急ぎましょう。',
            options: ['だけ', 'しか', 'ばかり'],
            answer: 'しか',
            explanation: 'Because the verb is negative (ありません) and expresses "only 5 minutes left," しか is the natural fit.'
          },
          {
            prompt: 'Complaining gently that your younger brother plays video games all day.',
            sentenceWithBlank: '弟は一日中ゲームをして＿＿＿います。',
            options: ['だけ', 'しか', 'ばかり'],
            answer: 'ばかり',
            explanation: 'Verb て-form + ばかりいる expresses doing one activity endlessly.'
          },
          {
            prompt: 'Stating calmly that you just graduated from university last week.',
            sentenceWithBlank: '先週、大学を卒業した＿＿＿です。',
            options: ['だけ', 'しか', 'ばかり'],
            answer: 'ばかり',
            explanation: 'Verb た-form + ばかりだ means "just finished doing ~."'
          },
          {
            prompt: 'Asking politely for just one cup of coffee (neutral request).',
            sentenceWithBlank: 'コーヒーを一つ＿＿＿お願いします。',
            options: ['だけ', 'しか', 'ばかり'],
            answer: 'だけ',
            explanation: 'A calm, affirmative request uses だけ, not しか (which needs a negative verb).'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'How "Just" Feels in Japanese Time',
        tipTitle: 'Why たばかり Works Even for "Last Year"',
        body: [
          'In English, "just" usually means minutes or hours ago. In Japanese, たばかり is measured by how fresh something feels in your heart, not by a stopwatch!',
          'If you moved to Tokyo three months ago or bought a new car last month, you can still happily say 日本に来たばかりです or 車を買ったばかりです because the experience still feels brand new to you.',
          'Meanwhile, if you want to say you literally arrived thirty seconds ago, Japanese also has ところ (着いたところです), which is tied strictly to clock time.'
        ],
        commonMistake: {
          wrong: '五分しかあります。',
          right: '五分しかありません。 / 五分だけあります。',
          why: 'Remember that しか is glued to a negative verb! If your verb is positive (あります), you must use だけ.'
        }
      }
    ],
    quickCheck: [
      {
        prompt: 'Which sentence correctly expresses "I only have 500 yen (and it is not enough)"?',
        audioText: 'ごひゃくえんしかもっていません',
        options: [
          { label: '５００円しか持っていません。', sublabel: 'gohyaku-en shika motte imasen', isCorrect: true },
          { label: '５００円しか持っています。', sublabel: 'gohyaku-en shika motte imasu', isCorrect: false },
          { label: '５００円ばかり持っていません。', sublabel: 'gohyaku-en bakari motte imasen', isCorrect: false }
        ],
        gentleTip: 'しか always pairs with a negative verb like 持っていません.'
      },
      {
        prompt: 'What does 弟は漫画を読んでばかりいます mean?',
        audioText: 'おとうとはまんがをよんでばかりいます',
        options: [
          { label: 'My brother just finished reading a manga.', sublabel: 'past completion', isCorrect: false },
          { label: 'My brother does nothing but read manga.', sublabel: 'repetitive habit', isCorrect: true },
          { label: 'My brother read only one manga.', sublabel: 'single limit', isCorrect: false }
        ],
        gentleTip: 'て-form + ばかりいる means someone keeps repeating that same action over and over.'
      },
      {
        prompt: 'How do you say "I just arrived in Japan" (even if it was two weeks ago)?',
        audioText: 'にほんにきたばかりです',
        options: [
          { label: '日本に来たばかりです。', sublabel: 'Nihon ni kita bakari desu', isCorrect: true },
          { label: '日本に来るばかりです。', sublabel: 'Nihon ni kuru bakari desu', isCorrect: false },
          { label: '日本に来ただけです。', sublabel: 'Nihon ni kita dake desu', isCorrect: false }
        ],
        gentleTip: 'Past tense (た-form) + ばかり expresses that an event feels freshly completed.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 254
  // =========================================================================
  {
    id: 'vol4-ch254',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 254,
    title: 'N3 Nuance: 〜うちに vs 〜あいだに vs 〜ながら',
    subtitle: 'Talk smoothly about things happening at the same time—or before a golden window closes.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Sharing Time: Overlap vs. Window of Opportunity',
        body: [
          'When two things happen around the same time, English often uses "while" for all of them. In Japanese, we split "while" into three distinct pictures so the listener knows exactly what is going on.',
          'First, ながら is for one person juggling two actions at the exact same moment, like listening to music while jogging. Next, あいだに zooms in on a quiet, neutral block of time during which a single event happens—for instance, a package arriving while you were taking a shower.',
          'Finally, うちに adds a gentle sense of urgency: "while this good condition still lasts, before it changes!" You eat ramen 温かいうちに (while it is still hot), because if you wait too long, it will get cold.'
        ],
        comparison: {
          leftLabel: 'Neutral Time Window (あいだに)',
          leftText: '留守のあいだに荷物が届きました。 (A package arrived while I was out.)',
          rightLabel: 'Before It Changes! (うちに)',
          rightText: '暗くならないうちに帰りましょう。 (Let’s go home before it gets dark!)'
        },
        takeaway: 'ながら = one person doing two things; あいだに = something happens during a timeframe; うちに = act before the situation changes.'
      },
      {
        kind: 'items',
        heading: 'Three "While" Patterns and How They Connect',
        intro: 'Pay close attention to which verb form attaches to each expression.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch254-nagara',
            japanese: '動詞ます形＋ながら',
            romaji: 'doushi masu-kei + nagara',
            english: 'while doing A, also doing B (same subject)',
            whyAndHow: 'Take the ます-stem (食べながら, 聞きながら). The second verb at the end of the sentence is the main action.',
            audioText: 'おんがくをききながらべんきょうします'
          },
          {
            id: 'ch254-aidani',
            japanese: '〜ている／名詞の＋あいだに',
            romaji: '~ te iru / meishi no + aida ni',
            english: 'while / during the time that ~ (a single event occurs)',
            whyAndHow: 'Marks a shorter event that happens inside a longer background state. Contrast with あいだ (no に), which means the second action lasted the entire time.',
            audioText: 'こどもがねているあいだにそうじをします'
          },
          {
            id: 'ch254-uchini-pos',
            japanese: '〜ている／い形／な形な＋うちに',
            romaji: '~ te iru / i-kei / na-kei na + uchi ni',
            english: 'while ~ is still true (before it changes)',
            whyAndHow: 'Often used with words like 若い (young), 温かい (warm), 明るい (bright), or 元気な (healthy) to encourage acting before the window closes.',
            audioText: 'あたたかいうちにめしあがってください'
          },
          {
            id: 'ch254-uchini-neg',
            japanese: '動詞ない形＋うちに',
            romaji: 'doushi nai-kei + uchi ni',
            english: 'before ~ happens / while ~ has not happened yet',
            whyAndHow: 'Using the negative verb + うちに (e.g., 忘れないうちに, 雨が降らないうちに) is one of the most natural ways in Japanese to say "before it happens!"',
            audioText: 'わすれないうちにメモをしておきます'
          },
          {
            id: 'ch254-uchini-change',
            japanese: '〜ているうちに',
            romaji: '~ te iru uchi ni',
            english: 'while doing ~, naturally / before I knew it...',
            whyAndHow: 'When the second half describes an unintentional change (like falling asleep while reading), ているうちに means "before I even realized it."',
            audioText: 'ほんをよんでいるうちにねてしまいました'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Putting Time Expressions Together',
        formula: '[Condition A] + ながら / あいだに / うちに + [Action B]',
        formulaMeaning: 'Match the connector to whether two actions are simultaneous, contained, or urgent',
        whyItWorks: 'Notice that あいだに requires の after nouns (夏休みのあいだに), and うちに requires な after な-adjectives (暇なうちに) and の after nouns (独身のうちに).',
        examples: [
          {
            japanese: 'アルバイトをしながら日本語を勉強しています。',
            romaji: 'Arubaito o shinagara Nihongo o benkyou shite imasu.',
            english: 'I am studying Japanese while working a part-time job.',
            breakdown: 'し (stem of する) + ながら + 勉強しています (same person doing both).'
          },
          {
            japanese: '私が料理を作っているあいだに、テーブルを拭いてください。',
            romaji: 'Watashi ga ryouri o tsukutte iru aida ni, teeburu o fuite kudasai.',
            english: 'While I am making dinner, please wipe the table.',
            breakdown: '作っている + あいだに (different people, one action inside another).'
          },
          {
            japanese: '忘れないうちに、メールの返事を書いておきます。',
            romaji: 'Wasurenai uchi ni, meeru no henji o kaite okimasu.',
            english: 'Before I forget, I will write the email reply.',
            breakdown: '忘れない (negative) + うちに = while I still remember!'
          },
          {
            japanese: '何度も練習しているうちに、漢字が読めるようになりました。',
            romaji: 'Nando mo renshuu shite iru uchi ni, kanji ga yomeru you ni narimashita.',
            english: 'While practicing many times, I gradually became able to read kanji.',
            breakdown: '練習している + うちに + natural change over time.'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Cooking Dinner Before the Guests Arrive',
        setting: 'Sora and Leo are preparing dinner together in the kitchen.',
        lines: [
          {
            speaker: 'ソラ',
            japanese: 'レオさん、お湯が冷めないうちに、スープをよそいましょうか。',
            romaji: 'Reo-san, oyu ga samenai uchi ni, suupu o yosoimashou ka.',
            english: 'Leo, shall we ladle the soup while the hot water hasn’t cooled down yet?'
          },
          {
            speaker: 'レオ',
            japanese: 'あ、それなら、僕がスープを入れているあいだに、サラダを出してもらえますか。',
            romaji: 'A, sore nara, boku ga suupu o irete iru aida ni, sarada o dashite moraemasu ka.',
            english: 'Oh, in that case, while I am pouring the soup, could you put out the salad?'
          },
          {
            speaker: 'ソラ',
            japanese: 'もちろんです。音楽を聞きながら準備すると楽しいですね。',
            romaji: 'Mochiron desu. Ongaku o kikinagara junbi suru to tanoshii desu ne.',
            english: 'Of course! Preparing dinner while listening to music is fun, isn’t it?'
          },
          {
            speaker: 'レオ',
            japanese: '本当ですね。料理をしているうちに、お腹がすいてきましたよ。',
            romaji: 'Hontou desu ne. Ryouri o shite iru uchi ni, onaka ga suite kimashita yo.',
            english: 'It really is. While cooking, I started getting hungry without even noticing!'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Sentence Ordering Practice (★)',
        instructions: 'Arrange the four tiles to build a natural Japanese sentence.',
        exercises: [
          {
            englishPrompt: 'Let’s go home before it starts raining.',
            tiles: ['うちに', '雨が', '帰りましょう', '降らない'],
            correctSentence: '雨が降らないうちに帰りましょう。',
            romaji: 'Ame ga furanai uchi ni kaerimashou.',
            explanation: '雨が降らない (while it is not raining) + うちに + 帰りましょう.'
          },
          {
            englishPrompt: 'While my baby is sleeping, I read a book.',
            tiles: ['本を', 'あいだに', '赤ちゃんが', '寝ている'],
            correctSentence: '赤ちゃんが寝ているあいだに本を読みます。',
            romaji: 'Akachan ga nete iru aida ni hon o yomimasu.',
            explanation: '赤ちゃんが寝ている (background state) + あいだに + 本を読みます.'
          },
          {
            englishPrompt: 'I drank coffee while reading the newspaper.',
            tiles: ['コーヒーを', '新聞を', '飲みました', '読みながら'],
            correctSentence: '新聞を読みながらコーヒーを飲みました。',
            romaji: 'Shinbun o yominagara koohii o nomimashita.',
            explanation: '新聞を読みながら (action A while) + コーヒーを飲みました (main action B).'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'The Secret Warmth of うちに',
        tipTitle: 'A Phrase You Will Hear at Every Japanese Table',
        body: [
          'If you ever eat at a Japanese restaurant or a friend’s home, you will almost certainly hear the host smile and say, 温かいうちにどうぞ (Atatakai uchi ni douzo — "Please enjoy it while it is still warm!").',
          'You will also hear 冷めないうちに (before it cools down) for hot tea or soup, and 氷が溶けないうちに (before the ice melts) for iced coffee.',
          'Unlike あいだに, which sounds matter-of-fact, うちに shows that the speaker cares about you catching the best moment before it slips away.'
        ],
        commonMistake: {
          wrong: '私が寝ているながら、雨が降りました。',
          right: '私が寝ているあいだに、雨が降りました。',
          why: 'You cannot use ながら when the subjects are different ("I" slept, "rain" fell). ながら only works when the exact same person does both actions!'
        }
      }
    ],
    quickCheck: [
      {
        prompt: 'Which connector is best when ONE person does two things at once (walking and talking)?',
        audioText: 'あるきながらはなします',
        options: [
          { label: '〜ながら', sublabel: '〜nagara', isCorrect: true },
          { label: '〜あいだに', sublabel: '〜aida ni', isCorrect: false },
          { label: '〜うちに', sublabel: '〜uchi ni', isCorrect: false }
        ],
        gentleTip: 'Verb stem + ながら always describes one person performing two actions simultaneously.'
      },
      {
        prompt: 'How do you say "Let’s take a photo before it gets dark"?',
        audioText: 'くらくならないうちにしゃしんをとりましょう',
        options: [
          { label: '暗くならないうちに写真を撮りましょう。', sublabel: 'Kuraku naranai uchi ni...', isCorrect: true },
          { label: '暗くならないながら写真を撮りましょう。', sublabel: 'Kuraku naranai nagara...', isCorrect: false },
          { label: '暗くならないあいだに写真を撮りましょう。', sublabel: 'Kuraku naranai aida ni...', isCorrect: false }
        ],
        gentleTip: 'Negative verb + うちに expresses "before a change happens."'
      },
      {
        prompt: 'What does 日本にいるあいだに、富士山に登りたいです mean?',
        audioText: 'にほんにいるあいだに、ふじさんにのぼりたいです',
        options: [
          { label: 'While I am in Japan, I want to climb Mt. Fuji.', sublabel: 'during my stay', isCorrect: true },
          { label: 'I climb Mt. Fuji every time I am in Japan.', sublabel: 'repeatedly', isCorrect: false },
          { label: 'I want to climb Mt. Fuji after leaving Japan.', sublabel: 'afterward', isCorrect: false }
        ],
        gentleTip: 'あいだに marks a single event (climbing Mt. Fuji) happening within a longer timeframe (being in Japan).'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 255
  // =========================================================================
  {
    id: 'vol4-ch255',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 255,
    title: 'N3 Nuance: 〜おかげで vs 〜せいで vs 〜ために',
    subtitle: 'Give credit, place blame gently, or explain a neutral cause without hurting anyone’s feelings.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Thank-You, Oops, or Just the Facts',
        body: [
          'In English, we can use "because of" for good news, bad news, and neutral news alike: "Because of you, I passed!" or "Because of the rain, the game was canceled." In Japanese, using the wrong "because of" can accidentally sound sarcastic or rude!',
          'おかげで is filled with gratitude. You use it when something turned out well and you want to say "thanks to..." Even if it is an inanimate thing like good weather or medicine, おかげで expresses warm appreciation.',
          'せいで is the exact opposite: it blames a cause for an unfortunate or frustrating result ("it is because of the traffic that I am late"). Meanwhile, ために sits right in the middle—calm, objective, and neutral, making it ideal for news reports and formal explanations.'
        ],
        comparison: {
          leftLabel: 'Grateful Result (おかげで)',
          leftText: '先生のおかげで合格できました。 (Thanks to my teacher, I passed!)',
          rightLabel: 'Unwanted Result (せいで)',
          rightText: '事故のせいで電車が遅れました。 (Because of an accident, the train was delayed.)'
        },
        takeaway: 'おかげで = thanks to (good result); せいで = due to the fault of (bad result); ために = neutral cause or purpose.'
      },
      {
        kind: 'builder',
        heading: 'How to Connect Nouns, Adjectives, and Verbs',
        formula: '[Plain Form / な-adj + な / Noun + の] + おかげで・せいで・ために',
        formulaMeaning: 'All three follow the exact same noun-modifying grammar bridge!',
        whyItWorks: 'Because おかげ, せい, and ため are technically nouns, any noun before them takes の (先生の〜, 雨の〜), and any な-adjective takes な (便利な〜, 静かな〜).',
        examples: [
          {
            japanese: '毎日練習したおかげで、上手に弾けるようになりました。',
            romaji: 'Mainichi renshuu shita okage de, jouzu ni hikeru you ni narimashita.',
            english: 'Thanks to practicing every day, I became able to play well.',
            breakdown: '練習した (past plain verb) + おかげで + positive achievement.'
          },
          {
            japanese: '昨日あまり寝なかったせいで、頭が痛いです。',
            romaji: 'Kinou amari nenakatta sei de, atama ga itai desu.',
            english: 'Because I didn’t sleep much yesterday, I have a headache.',
            breakdown: '寝なかった (negative plain verb) + せいで + unpleasant result.'
          },
          {
            japanese: '台風のために、本日のイベントは中止になりました。',
            romaji: 'Taifuu no tame ni, honjitsu no ibento wa chuushi ni narimashita.',
            english: 'Due to the typhoon, today’s event has been canceled.',
            breakdown: '台風 + の + ために (calm, official announcement without blaming).'
          },
          {
            japanese: '健康のために、毎朝３０分歩いています。',
            romaji: 'Kenkou no tame ni, maiasa sanjuppun aruite imasu.',
            english: 'For the sake of my health, I walk 30 minutes every morning.',
            breakdown: '健康 + の + ために (here ために expresses purpose: "in order to / for").'
          }
        ]
      },
      {
        kind: 'items',
        heading: 'Useful Phrases with おかげ, せい, and ため',
        intro: 'These everyday expressions appear constantly in both conversation and JLPT N3 reading passages.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch255-okagesama',
            japanese: 'おかげさまで',
            romaji: 'okagesama de',
            english: 'thanks to you / thankfully (polite reply)',
            whyAndHow: 'When someone asks how you are (お元気ですか), answering おかげさまで元気です is a warm, classic Japanese response.',
            audioText: 'おかげさまでげんきです'
          },
          {
            id: 'ch255-seika',
            japanese: '〜のせいか',
            romaji: '~ no sei ka',
            english: 'perhaps because of ~ (soft guess)',
            whyAndHow: 'Adding か softens せい into a gentle wonder: "Maybe it’s because of the weather, but I feel sleepy."',
            audioText: 'つかれのせいか、ねむいです'
          },
          {
            id: 'ch255-seini',
            japanese: '〜のせいにする',
            romaji: '~ no sei ni suru',
            english: 'to blame it on ~',
            whyAndHow: 'Useful when talking about responsibility: 人のせいにしないで (Don’t blame it on other people!).',
            audioText: 'ひとのせいにしないでください'
          },
          {
            id: 'ch255-tame-cause',
            japanese: '〜ため（に）［原因］',
            romaji: '~ tame (ni) [gen’in]',
            english: 'due to ~ (formal/objective cause)',
            whyAndHow: 'Used on train signs, weather reports, and formal emails when stating a reason objectively without emotional blame.',
            audioText: 'おおゆきのためにでんしゃがとまっています'
          },
          {
            id: 'ch255-tame-purpose',
            japanese: '辞書形／名詞の＋ために［目的］',
            romaji: 'jishokei / meishi no + tame ni [mokuteki]',
            english: 'in order to ~ / for the sake of ~',
            whyAndHow: 'When paired with a dictionary-form verb (買うために) or a goal noun (将来のために), ために means "in order to" rather than "because."',
            audioText: 'にほんへいくためにちょきんしています'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Catching Up After the Exam',
        setting: 'Yuki meets her tutor, Sato-san, at a neighborhood cafe.',
        lines: [
          {
            speaker: '佐藤',
            japanese: 'ユキさん、久しぶりですね。試験はどうでしたか。',
            romaji: 'Yuki-san, hisashiburi desu ne. Shiken wa dou deshita ka.',
            english: 'Yuki, long time no see! How was the exam?'
          },
          {
            speaker: 'ユキ',
            japanese: 'あ、佐藤さん！おかげさまで、無事に合格できました。',
            romaji: 'A, Satou-san! Okagesama de, buji ni goukaku dekimashita.',
            english: 'Oh, Sato-san! Thanks to you, I managed to pass safely!'
          },
          {
            speaker: '佐藤',
            japanese: 'それはよかった！ユキさんが毎日頑張ったおかげですよ。',
            romaji: 'Sore wa yokatta! Yuki-san ga mainichi ganbatta okage desu yo.',
            english: 'That’s wonderful! It’s thanks to you working hard every day.'
          },
          {
            speaker: 'ユキ',
            japanese: '実は、前日は緊張のせいで全然眠れなかったんです。',
            romaji: 'Jitsu wa, zenjitsu wa kinchou no sei de zenzen nemurenakatta n desu.',
            english: 'Actually, the night before, I couldn’t sleep at all because of nervousness.'
          },
          {
            speaker: '佐藤',
            japanese: 'それでも合格できたんですから、本当にすごいですね。',
            romaji: 'Sore de mo goukaku dekita n desu kara, hontou ni sugoi desu ne.',
            english: 'Since you passed even despite that, it’s truly impressive!'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Choose the Right Mood: Gratitude, Blame, or Neutral',
        instructions: 'Fill in the blank with おかげで, せいで, or ために.',
        exercises: [
          {
            prompt: 'A happy outcome: you recovered quickly thanks to the medicine.',
            sentenceWithBlank: '薬を飲んだ＿＿＿、すぐ元気になりました。',
            options: ['おかげで', 'せいで', 'せいに'],
            answer: 'おかげで',
            explanation: 'Recovering quickly is a welcome result, so we express gratitude with おかげで.'
          },
          {
            prompt: 'An unfortunate outcome: you missed the train because you overslept.',
            sentenceWithBlank: '朝寝坊した＿＿＿、電車に乗り遅れました。',
            options: ['おかげで', 'せいで', 'おかげさまで'],
            answer: 'せいで',
            explanation: 'Missing a train is an unwanted result, so せいで fits naturally.'
          },
          {
            prompt: 'An official train station announcement (neutral and objective).',
            sentenceWithBlank: '強風の＿＿＿、電車が遅れております。',
            options: ['おかげで', 'せいで', 'ために'],
            answer: 'ために',
            explanation: 'Public announcements avoid emotional blame (せいで) and state the cause neutrally with ために.'
          },
          {
            prompt: 'Explaining your goal: saving money in order to study abroad.',
            sentenceWithBlank: '留学する＿＿＿、アルバイトをしています。',
            options: ['おかげで', 'せいで', 'ために'],
            answer: 'ために',
            explanation: 'Dictionary-form verb + ために expresses purpose ("in order to study abroad").'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Never Use おかげで for Bad News!',
        tipTitle: 'Why Sarcasm Doesn’t Translate Well',
        body: [
          'In English, someone might joke, "Thanks to the rain, my shoes are soaked!" In Japanese, saying 雨のおかげで靴が濡れた sounds unnatural or sharply sarcastic in a way that can confuse listeners.',
          'Similarly, if a coworker accidentally causes a small delay, saying あなたのせいで (because of your fault!) sounds very harsh and confrontational. In a workplace, people soften it or use neutral phrasing instead.',
          'Whenever you want to give warm credit—even for something small like a friend recommending a great ramen shop—おかげで will instantly make your Japanese sound kind and natural.'
        ],
        commonMistake: {
          wrong: '風のせいで、涼しくなりました。（when happy about the breeze）',
          right: '風のおかげで、涼しくなりました。',
          why: 'If you are happy that it cooled down, use おかげで! Use せいで only when the result bothers you.'
        }
      }
    ],
    quickCheck: [
      {
        prompt: 'Which expression shows gratitude for a positive result?',
        audioText: 'せんせいのおかげでごうかくしました',
        options: [
          { label: '〜おかげで', sublabel: '~ okage de', isCorrect: true },
          { label: '〜せいで', sublabel: '~ sei de', isCorrect: false },
          { label: '〜せいに', sublabel: '~ sei ni', isCorrect: false }
        ],
        gentleTip: 'おかげで always celebrates a good outcome.'
      },
      {
        prompt: 'Which sentence would you see on an official weather or train notice?',
        audioText: 'おおあめのために、でんしゃがおくれています',
        options: [
          { label: '大雨のために、電車が遅れています。', sublabel: 'Ooame no tame ni...', isCorrect: true },
          { label: '大雨のおかげで、電車が遅れています。', sublabel: 'Ooame no okage de...', isCorrect: false },
          { label: '大雨のせいに、電車が遅れています。', sublabel: 'Ooame no sei ni...', isCorrect: false }
        ],
        gentleTip: 'Official announcements use ために for a calm, neutral explanation.'
      },
      {
        prompt: 'What does 人のせいにしないでください mean?',
        audioText: 'ひとのせいにしないでください',
        options: [
          { label: 'Please don’t blame other people.', sublabel: 'placing blame', isCorrect: true },
          { label: 'Please thank other people.', sublabel: 'gratitude', isCorrect: false },
          { label: 'Please help other people.', sublabel: 'support', isCorrect: false }
        ],
        gentleTip: '〜のせいにする means "to blame it on ~."'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 256
  // =========================================================================
  {
    id: 'vol4-ch256',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 256,
    title: 'N3 Nuance: 〜ようにする vs 〜ようになる vs 〜ことにする vs 〜ことになる',
    subtitle: 'Master the famous four-way grid of habits, abilities, personal decisions, and outside rules.',
    tag: 'Verbs',
    pages: [
      {
        kind: 'concept',
        heading: 'The Two Axes: Effort vs. Decision, Self vs. Outside',
        body: [
          'These four expressions look almost identical at first glance, which is why they are a favorite on JLPT N3! Once you see the two-by-two grid, however, they become crystal clear.',
          'First, look at よう vs こと. Anything with よう (ようにする / ようになる) is about gradual habits, states, or abilities—things you try to do or naturally become able to do. Anything with こと (ことにする / ことになる) is about a concrete decision or plan.',
          'Second, look at する vs なる. する means YOU choose or make the effort ("I try to..." / "I decided to..."). なる means it happens naturally or someone else decided it ("I became able to..." / "It has been decided that...").'
        ],
        comparison: {
          leftLabel: 'Personal Effort / Choice (する)',
          leftText: '野菜を食べるようにしています。 (I make an effort to eat vegetables.) / 留学することにしました。 (I decided to study abroad.)',
          rightLabel: 'Natural Change / Outside Rule (なる)',
          rightText: '日本語が話せるようになりました。 (I became able to speak Japanese.) / 出張することになりました。 (It was decided that I’ll go on a business trip.)'
        },
        takeaway: 'よう = habit/ability; こと = decision/plan. する = my own action/choice; なる = natural shift or outside decision.'
      },
      {
        kind: 'items',
        heading: 'The Four-Way Grid Explained',
        intro: 'Keep these four anchor sentences in your pocket and you will never mix them up.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch256-younisuru',
            japanese: '辞書形／ない形＋ようにする',
            romaji: 'jishokei / nai-kei + you ni suru',
            english: 'to make an effort to ~ / try to make a habit of ~',
            whyAndHow: 'Often used in the ongoing form ようにしています to describe healthy daily habits you actively work on, like sleeping early or not drinking too much coffee.',
            audioText: 'まいにちはやくねるようにしています'
          },
          {
            id: 'ch256-youninaru',
            japanese: '可能形／ない形＋ようになる',
            romaji: 'kanoukei / nai-kei + you ni naru',
            english: 'to come to be able to ~ / reach the point where ~',
            whyAndHow: 'Frequently pairs with potential verbs (話せる, 読める) or state changes (食べられなくなる) to show gradual progress over time.',
            audioText: 'かんじがよめるようになりました'
          },
          {
            id: 'ch256-kotonisuru',
            japanese: '辞書形／ない形＋ことにする',
            romaji: 'jishokei / nai-kei + koto ni suru',
            english: 'to decide to ~ (my own decision)',
            whyAndHow: 'Used when you make a clear, one-time choice: "I’ve decided to take the train today" (電車で行くことにしました).',
            audioText: 'らいげつからジムにかようことにしました'
          },
          {
            id: 'ch256-kotoninaru',
            japanese: '辞書形／ない形＋ことになる',
            romaji: 'jishokei / nai-kei + koto ni naru',
            english: 'it has been decided that ~ (rule, schedule, or group decision)',
            whyAndHow: 'Very polite in Japanese workplaces! Even if you helped decide, using ことになる sounds humble because it frames the result as a group or company decision.',
            audioText: 'らいしゅうおおさかへしゅっちょうすることになりました'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Practicing All Four Patterns Side by Side',
        formula: '[Verb Plain Form] + ようにする / ようになる / ことにする / ことになる',
        formulaMeaning: 'Always use the plain non-past (dictionary or ない) form before よう and こと',
        whyItWorks: 'Notice that even when talking about a past decision, the verb BEFORE こと or よう stays in present plain form (行くことにしました, not 行ったことにしました).',
        examples: [
          {
            japanese: '体に悪いので、甘いものを食べないようにしています。',
            romaji: 'Karada ni warui no de, amai mono o tabenai you ni shite imasu.',
            english: 'Since it’s bad for my body, I try not to eat sweet things.',
            breakdown: '食べない (negative plain) + ようにしています (ongoing personal effort).'
          },
          {
            japanese: '練習したおかげで、速く泳げるようになりました。',
            romaji: 'Renshuu shita okage de, hayaku oyogeru you ni narimashita.',
            english: 'Thanks to practicing, I became able to swim fast.',
            breakdown: '泳げる (potential verb) + ようになりました (new ability acquired).'
          },
          {
            japanese: '雨が降りそうなので、傘を持って行くことにしました。',
            romaji: 'Ame ga furisou na no de, kasa o motte iku koto ni shimashita.',
            english: 'Since it looks like rain, I decided to bring an umbrella.',
            breakdown: '持って行く (dictionary form) + ことにしました (personal decision).'
          },
          {
            japanese: '来月から新しいプロジェクトを担当することになりました。',
            romaji: 'Raigetsu kara atarashii purojekuto o tantou suru koto ni narimashita.',
            english: 'It has been decided that I will be in charge of a new project starting next month.',
            breakdown: '担当する + ことになりました (company/outside decision).'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'New Year’s Resolutions at the Break Table',
        setting: 'Ken and Aoi are talking about their goals and upcoming schedule.',
        lines: [
          {
            speaker: 'アオイ',
            japanese: 'ケンさん、来月から大阪支店に転勤することになったそうですね。',
            romaji: 'Ken-san, raigetsu kara Oosaka shiten ni tenkin suru koto ni natta sou desu ne.',
            english: 'Ken, I heard it was decided that you’re transferring to the Osaka branch next month!'
          },
          {
            speaker: 'ケン',
            japanese: 'はい、そうなんです。新しい環境なので、少し緊張しています。',
            romaji: 'Hai, sou nan desu. Atarashii kankyou na no de, sukoshi kinchou shite imasu.',
            english: 'Yes, that’s right. Since it’s a new environment, I’m a little nervous.'
          },
          {
            speaker: 'アオイ',
            japanese: '大丈夫ですよ。私も去年東京に来たばかりの時、不安でした。',
            romaji: 'Daijoubu desu yo. Watashi mo kyonen Toukyou ni kita bakari no toki, fuan deshita.',
            english: 'You’ll be fine! When I just came to Tokyo last year, I was anxious too.'
          },
          {
            speaker: 'ケン',
            japanese: '大阪に行ったら、毎日自炊するようにしようと思っています。',
            romaji: 'Oosaka ni ittara, mainichi jisui suru you ni shiyou to omotte imasu.',
            english: 'Once I go to Osaka, I’m thinking of trying to cook for myself every day.'
          },
          {
            speaker: 'アオイ',
            japanese: 'いいですね！私も最近、やっと和食が作れるようになりましたよ。',
            romaji: 'Ii desu ne! Watashi mo saikin, yatto washoku ga tsukureru you ni narimashita yo.',
            english: 'Nice! Lately, I finally became able to make Japanese food too!'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Sentence Ordering Practice (★)',
        instructions: 'Put the four tiles in order to form a natural sentence.',
        exercises: [
          {
            englishPrompt: 'I try to drink plenty of water every day.',
            tiles: ['しています', '飲む', '毎日水を', 'ように'],
            correctSentence: '毎日水を飲むようにしています。',
            romaji: 'Mainichi mizu o nomu you ni shite imasu.',
            explanation: '毎日水を飲む + ように + しています (making a daily effort).'
          },
          {
            englishPrompt: 'I became able to understand Japanese news.',
            tiles: ['分かる', '日本語のニュースが', 'なりました', 'ように'],
            correctSentence: '日本語のニュースが分かるようになりました。',
            romaji: 'Nihongo no nyuusu ga wakaru you ni narimashita.',
            explanation: '日本語のニュースが分かる + ように + なりました (gradual growth in ability).'
          },
          {
            englishPrompt: 'I decided not to drink coffee at night.',
            tiles: ['ことにしました', '飲まない', 'コーヒーを', '夜は'],
            correctSentence: '夜はコーヒーを飲まないことにしました。',
            romaji: 'Yoru wa koohii o nomanai koto ni shimashita.',
            explanation: '夜はコーヒーを飲まない + ことにしました (personal decision).'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Why ことになりました Sounds So Polite',
        tipTitle: 'Softening Your Own Decisions in Japan',
        body: [
          'Suppose you and your partner decided to get married, or you applied for a transfer and got approved. In English, you might proudly say, "We decided to get married!" or "I decided to move to Tokyo."',
          'In Japanese, people often use ことになりました ("it came to be decided that...") even when they were actively involved in the choice. Saying 結婚することになりました sounds softer and more modest than 結婚することにしました, as if fate and everyone’s support brought it together.',
          'Similarly, in company emails, 〜ことになりました is the standard way to announce schedule changes or new rules smoothly.'
        ],
        commonMistake: {
          wrong: '毎日運動することにしました。（when meaning "I try to exercise daily"）',
          right: '毎日運動するようにしています。',
          why: 'ことにする is a single decision ("I decided to..."), whereas ようにしています describes an ongoing effort to keep up a habit.'
        }
      }
    ],
    quickCheck: [
      {
        prompt: 'Which pattern means "I became able to ~" (gradual progress)?',
        audioText: 'およげるようになりました',
        options: [
          { label: '〜ようになる', sublabel: '~ you ni naru', isCorrect: true },
          { label: '〜ようにする', sublabel: '~ you ni suru', isCorrect: false },
          { label: '〜ことになる', sublabel: '~ koto ni naru', isCorrect: false }
        ],
        gentleTip: 'よう + なる describes a natural shift in ability or state.'
      },
      {
        prompt: 'How do you announce politely that the company decided you will go on a business trip?',
        audioText: 'しゅっちょうすることになりました',
        options: [
          { label: '出張することになりました。', sublabel: 'Shucchou suru koto ni narimashita.', isCorrect: true },
          { label: '出張することにしました。', sublabel: 'Shucchou suru koto ni shimashita.', isCorrect: false },
          { label: '出張するようになりました。', sublabel: 'Shucchou suru you ni narimashita.', isCorrect: false }
        ],
        gentleTip: 'ことになりました expresses an outside or organizational decision.'
      },
      {
        prompt: 'Which sentence means "I make an effort not to skip breakfast"?',
        audioText: 'あさごはんをぬかないようにしています',
        options: [
          { label: '朝ごはんを抜かないようにしています。', sublabel: 'nukanai you ni shite imasu', isCorrect: true },
          { label: '朝ごはんを抜かないことになりました。', sublabel: 'nukanai koto ni narimashita', isCorrect: false },
          { label: '朝ごはんを抜かないようになりました。', sublabel: 'nukanai you ni narimashita', isCorrect: false }
        ],
        gentleTip: 'Negative verb + ようにしています shows ongoing personal effort.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 257
  // =========================================================================
  {
    id: 'vol4-ch257',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 257,
    title: 'N3 Nuance: 〜てしまう vs 〜ておく vs 〜てみる in Everyday Storytelling',
    subtitle: 'Add rich storytelling flavor—regret, preparation, and curiosity—to every verb.',
    tag: 'Verbs',
    pages: [
      {
        kind: 'concept',
        heading: 'Three Helper Verbs That Bring Stories to Life',
        body: [
          'When you tell a story in Japanese, a plain past-tense verb like 食べました (I ate it) only gives the bare facts. By attaching a helper verb to the て-form, you can instantly show how you felt about what happened.',
          'てしまう (casual: ちゃう / じゃう) has two faces: it can mean you finished something completely ("I read the whole book!"), or that something happened by accident and you feel a pang of regret ("Oops, I forgot my umbrella!").',
          'Meanwhile, ておく (casual: とく) means "do it in advance to be ready for later," like chilling drinks before guests arrive. And てみる means "try doing it to see what happens," full of gentle curiosity.'
        ],
        comparison: {
          leftLabel: 'Done in Advance (ておく)',
          leftText: 'ホテルを予約しておきます。 (I’ll book the hotel ahead of time so we’re set.)',
          rightLabel: 'Oops / Completely Done (てしまう)',
          rightText: 'パスポートを忘れてしまいました。 (Oh no, I accidentally forgot my passport!)'
        },
        takeaway: 'てしまう = complete or accidental regret; ておく = prepare in advance; てみる = try and see.'
      },
      {
        kind: 'items',
        heading: 'Storytelling Helpers & Their Casual Twins',
        intro: 'In real conversation with friends, てしまう and ておく almost always shrink into shorter, bouncy forms.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch257-teshimau-regret',
            japanese: '〜てしまう（後悔・失敗）',
            romaji: '~ te shimau (koukai / shippai)',
            english: 'accidentally did ~ / ended up doing ~ (regret)',
            whyAndHow: 'Used for mistakes, spills, oversleeping, or things you wish hadn’t happened: 電車に乗り遅れてしまった (I ended up missing the train).',
            audioText: 'かぎをなくしてしまいました'
          },
          {
            id: 'ch257-chau',
            japanese: '〜ちゃう／〜じゃう（口語）',
            romaji: '~ chau / ~ jau (kougo)',
            english: 'casual spoken form of てしまう／でしまう',
            whyAndHow: '食べてしまう becomes 食べちゃう; 飲んでしまう becomes 飲んじゃう. You will hear this every day in casual Japanese!',
            audioText: 'ケーキをぜんぶたべちゃった'
          },
          {
            id: 'ch257-teoku',
            japanese: '〜ておく（準備・そのまま）',
            romaji: '~ te oku (junbi / sono mama)',
            english: 'do ~ in advance / leave ~ as it is',
            whyAndHow: 'Either prepare something for the future (予習しておく) or intentionally leave a state unchanged (電気をつけておく — leave the light on).',
            audioText: 'あしたのためにじゅんびしておきます'
          },
          {
            id: 'ch257-toku',
            japanese: '〜とく／〜どく（口語）',
            romaji: '~ toku / ~ doku (kougo)',
            english: 'casual spoken form of ておく／でおく',
            whyAndHow: '買っておく becomes 買っとく; 読んでおく becomes 読んどく. Super common among coworkers and friends.',
            audioText: 'あとでやっておくね'
          },
          {
            id: 'ch257-temiru',
            japanese: '〜てみる',
            romaji: '~ te miru',
            english: 'try doing ~ (to see what it is like)',
            whyAndHow: 'Softens requests too! 食べてみてください (Please try tasting it) sounds much friendlier than 食べてください.',
            audioText: 'いちどやってみます'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Attaching Storytelling Helpers to the て-Form',
        formula: '[Verb て-form] + しまう / おく / みる',
        formulaMeaning: 'Plug any て-form verb into these three helpers to add emotion, planning, or curiosity',
        whyItWorks: 'Notice that all three helpers conjugate just like regular verbs afterward! You can say 食べてみました (tried eating), 買っておきましょう (let’s buy it ahead of time), or 忘れてしまいました (accidentally forgot).',
        examples: [
          {
            japanese: '面白くて、一晩でその小説を全部読んでしまいました。',
            romaji: 'Omoshirokute, hitoban de sono shousetsu o zenbu yonde shimaimashita.',
            english: 'It was so interesting that I ended up reading the whole novel in one night.',
            breakdown: '読んで + しまいました (here showing complete completion with excitement).'
          },
          {
            japanese: 'お客さんが来る前に、部屋を片付けておきます。',
            romaji: 'Okyakusan ga kuru mae ni, heya o katazukete okimasu.',
            english: 'Before the guests arrive, I will tidy up the room in advance.',
            breakdown: '片付けて + おきます (preparation for a future event).'
          },
          {
            japanese: '窓を開けておいてもいいですか。',
            romaji: 'Mado o akete oite mo ii desu ka.',
            english: 'May I leave the window open?',
            breakdown: '開けて + おく = leave it in that open state.'
          },
          {
            japanese: '新しいカフェができたので、今度行ってみようと思います。',
            romaji: 'Atarashii kafe ga dekita no de, kondo itte miyou to omoimasu.',
            english: 'A new cafe opened, so I’m thinking of trying going there next time.',
            breakdown: '行って + みよう (volitional of みる = let’s try going!).'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Short Story: A Sunday Trip That Didn’t Go as Planned',
        title: '日曜日の小さなハプニング (A Little Sunday Mishap)',
        paragraphs: [
          {
            japanese: '先週の日曜日、友達と鎌倉へ遊びに行くことにしました。前日に電車の時間を調べておいたのですが、当日、目覚まし時計を止めて二度寝してしまいました。',
            romaji: 'Senshuu no nichiyoubi, tomodachi to Kamakura e asobi ni iku koto ni shimashita. Zenjitsu ni densha no jikan o shirabete oita no desu ga, toujitsu, mezamashidokei o tomete nidone shite shimaimashita.',
            english: 'Last Sunday, I decided to go hang out in Kamakura with a friend. I had checked the train times the day before, but on the day itself, I turned off my alarm and accidentally went back to sleep.'
          },
          {
            japanese: '急いで駅へ向かいましたが、乗る予定だった電車はもう出てしまっていました。友達に謝ってから、次の電車に乗ってみると、意外と空いていて座ることができました。',
            romaji: 'Isoide eki e mukaimashita ga, noru yotei datta densha wa mou dete shimatte imashita. Tomodachi ni ayamatte kara, tsugi no densha ni notte miru to, igai to suite ite suwaru koto ga dekimashita.',
            english: 'I hurried to the station, but the train I had planned to take had already left. After apologizing to my friend, I tried getting on the next train, and surprisingly it was empty enough that I could sit down.'
          },
          {
            japanese: '鎌倉に着いてから、有名なお寺を見て回り、人気の抹茶アイスも食べてみました。少し遅刻してしまいましたが、とても楽しい一日になりました。',
            romaji: 'Kamakura ni tsuite kara, yuumei na otera o mite mawari, ninki no maccha aisu mo tabete mimashita. Sukoshi chikoku shite shimaimashita ga, totemo tanoshii ichinichi ni narimashita.',
            english: 'After arriving in Kamakura, we walked around famous temples and even tried eating popular matcha ice cream. Even though I ended up being a little late, it turned into a very fun day.'
          }
        ],
        questions: [
          {
            question: 'Why did the writer miss the planned train?',
            options: [
              'They forgot to check the train times.',
              'They turned off their alarm and went back to sleep.',
              'The train was canceled due to rain.'
            ],
            answer: 'They turned off their alarm and went back to sleep.'
          },
          {
            question: 'What was surprising about the next train?',
            options: [
              'It was empty enough to sit down.',
              'It arrived in five minutes.',
              'Their friend was on the same train.'
            ],
            answer: 'It was empty enough to sit down.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Pick the Right Storytelling Helper',
        instructions: 'Choose てしまう, ておく, or てみる (conjugated to fit) for each situation.',
        exercises: [
          {
            prompt: 'Preparing ahead of time before a meeting starts.',
            sentenceWithBlank: '会議の前に、資料をコピーして＿＿＿。',
            options: ['おきます', 'しまいます', 'みます'],
            answer: 'おきます',
            explanation: 'Copying handouts before a meeting is classic advance preparation: ておきます.'
          },
          {
            prompt: 'Oops! You accidentally deleted an important email.',
            sentenceWithBlank: '大事なメールを消して＿＿＿！',
            options: ['おきました', 'しまいました', 'みました'],
            answer: 'しまいました',
            explanation: 'Accidental mistakes carry regret, which uses てしまいました.'
          },
          {
            prompt: 'Encouraging a friend to try a new Japanese snack.',
            sentenceWithBlank: 'とてもおいしいから、一度食べて＿＿＿ください。',
            options: ['しまって', 'おいて', 'みて'],
            answer: 'みて',
            explanation: 'てみてください politely invites someone to try something.'
          },
          {
            prompt: 'Leaving the air conditioner on because it is hot.',
            sentenceWithBlank: '暑いので、エアコンをつけて＿＿＿ましょう。',
            options: ['おき', 'しまい', 'み'],
            answer: 'おき',
            explanation: 'Leaving something in a state on purpose uses ておく (つけておきましょう).'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'How Casual てしまう & ておく Sound in Real Life',
        tipTitle: 'Listen for ちゃった and とく!',
        body: [
          'If you watch Japanese dramas or listen to friends chatting on the train, you will hear ちゃった (from てしまった) and とく (from ておく) far more often than their full textbook versions.',
          'For example, 忘れちゃった！ (Oops, I forgot!) or 先に帰っとくね (I’ll head home ahead of you, okay?) sound warm, natural, and conversational.',
          'Just remember to switch back to the full forms—てしまいました and ておきます—when speaking politely to a boss, teacher, or customer.'
        ],
        commonMistake: {
          wrong: '明日テストがあるから、今夜勉強してみます。（when meaning "prepare in advance"）',
          right: '明日テストがあるから、今夜勉強しておきます。',
          why: 'てみます means "try it out to see what it’s like." Preparing ahead for tomorrow’s test requires ておきます!'
        }
      }
    ],
    quickCheck: [
      {
        prompt: 'Which sentence means "I accidentally lost my wallet"?',
        audioText: 'さいふをなくしてしまいました',
        options: [
          { label: '財布をなくしてしまいました。', sublabel: 'saifu o nakushite shimaimashita', isCorrect: true },
          { label: '財布をなくしておきました。', sublabel: 'saifu o nakushite okimashita', isCorrect: false },
          { label: '財布をなくしてみました。', sublabel: 'saifu o nakushite mimashita', isCorrect: false }
        ],
        gentleTip: 'てしまう expresses an accidental or regrettable event.'
      },
      {
        prompt: 'What does 電気をつけておいてください mean?',
        audioText: 'でんきをつけておいてください',
        options: [
          { label: 'Please leave the light on.', sublabel: 'keep in that state', isCorrect: true },
          { label: 'Please try turning on the light.', sublabel: 'test it', isCorrect: false },
          { label: 'Oops, you left the light on.', sublabel: 'regret', isCorrect: false }
        ],
        gentleTip: 'ておく can mean either preparing ahead or leaving something in its current state.'
      },
      {
        prompt: 'What is the casual spoken form of 読んでしまった?',
        audioText: 'よんじゃった',
        options: [
          { label: '読んじゃった', sublabel: 'yonjatta', isCorrect: true },
          { label: '読んといた', sublabel: 'yontoita', isCorrect: false },
          { label: '読んみた', sublabel: 'yonmita', isCorrect: false }
        ],
        gentleTip: 'でしまう contracts to じゃう in casual speech (読んでしまった → 読んじゃった).'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 258
  // =========================================================================
  {
    id: 'vol4-ch258',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 258,
    title: 'N3 Kanji Workshop 4: Technology, Media & Daily News',
    subtitle: 'Decode modern headlines and everyday tech words with 情報, 技術, 通信, 番組, 記事, 発表, and 調査.',
    tag: 'Kanji',
    pages: [
      {
        kind: 'concept',
        heading: 'Reading the Modern World in Two-Kanji Teams',
        body: [
          'If you open a Japanese news app or turn on the morning TV, you will notice that almost every modern topic—smartphones, weather reports, tech updates, and surveys—is built from crisp two-kanji compound words.',
          'The secret to reading N3 kanji without feeling overwhelmed is to spot the story inside each pair. For instance, 情報 (information) combines "feelings/conditions" with "report," while 発表 (announcement) combines "emit/send out" with "surface"—literally bringing news out into the open!',
          'In this workshop, we will unlock seven high-frequency news and technology compounds so you can read real Japanese headlines with confidence.'
        ],
        comparison: {
          leftLabel: 'Spoken Everyday Hint',
          leftText: 'ニュースで言っていました。 (They said it on the news.)',
          rightLabel: 'Written News Kanji',
          rightText: '調査結果が発表されました。 (The survey results were announced.)'
        },
        takeaway: 'Two-kanji compounds (熟語) usually use On-yomi readings and combine two clear ideas into one sharp concept.'
      },
      {
        kind: 'items',
        heading: 'Seven Essential News & Tech Kanji Compounds',
        intro: 'Tap into the readings, meanings, and visual clues for these seven N3 power words.',
        itemType: 'kanji',
        items: [
          {
            id: 'ch258-jouhou',
            japanese: '情報',
            romaji: 'jouhou',
            english: 'information / news / data',
            whyAndHow: '情 (emotion/situation) + 報 (report/news). You will see 個人情報 (personal information) and 交通情報 (traffic info) everywhere in Japan.',
            audioText: 'じょうほう'
          },
          {
            id: 'ch258-gijutsu',
            japanese: '技術',
            romaji: 'gijutsu',
            english: 'technology / skill / technique',
            whyAndHow: '技 (skill/craft) + 術 (art/method). Used for everything from AI技術 (AI technology) to cooking skills!',
            audioText: 'ぎじゅつ'
          },
          {
            id: 'ch258-tsuushin',
            japanese: '通信',
            romaji: 'tsuushin',
            english: 'communication / telecommunications',
            whyAndHow: '通 (pass through) + 信 (message/trust). Shows up on phone screens as 通信エラー (connection error) or 通信販売 (mail order).',
            audioText: 'つうしん'
          },
          {
            id: 'ch258-bangumi',
            japanese: '番組',
            romaji: 'bangumi',
            english: 'TV or radio program / show',
            whyAndHow: '番 (number/order) + 組 (group/set). Used for テレビ番組 (TV program) and ラジオ番組 (radio show).',
            audioText: 'ばんぐみ'
          },
          {
            id: 'ch258-kiji',
            japanese: '記事',
            romaji: 'kiji',
            english: 'article / news story',
            whyAndHow: '記 (write down/record) + 事 (matter/thing). Used for newspaper articles (新聞の記事) and online blog posts.',
            audioText: 'きじ'
          },
          {
            id: 'ch258-happyou',
            japanese: '発表',
            romaji: 'happyou',
            english: 'announcement / presentation',
            whyAndHow: '発 (send out) + 表 (surface/show). Used both for official news releases and for giving a presentation in class or at work (発表する).',
            audioText: 'はっぴょう'
          },
          {
            id: 'ch258-chousa',
            japanese: '調査',
            romaji: 'chousa',
            english: 'survey / investigation / research',
            whyAndHow: '調 (investigate/tone) + 査 (inspect). Often paired with 結果 (result) as 調査結果 (survey results).',
            audioText: 'ちょうさ'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Using News & Tech Compounds in Real Sentences',
        formula: '[Compound Noun] + を集める / を見る / する / が行われる',
        formulaMeaning: 'Pair these nouns with natural verbs like 集める (gather), 読む (read), or する (do)',
        whyItWorks: 'Many two-kanji nouns—like 発表, 調査, and 通信—turn straight into verbs when you add する!',
        examples: [
          {
            japanese: 'インターネットで旅行の情報を集めています。',
            romaji: 'Intaanetto de ryokou no jouhou o atsumete imasu.',
            english: 'I am gathering travel information on the internet.',
            breakdown: '情報 (information) + を集める (to gather).'
          },
          {
            japanese: '日本の新しい技術についての記事を読みました。',
            romaji: 'Nihon no atarashii gijutsu ni tsuite no kiji o yomimashita.',
            english: 'I read an article about new Japanese technology.',
            breakdown: '技術 (technology) + についての + 記事 (article).'
          },
          {
            japanese: '昨日のテレビ番組で、新しい調査が発表されました。',
            romaji: 'Kinou no terebi bangumi de, atarashii chousa ga happyou saremashita.',
            english: 'On yesterday’s TV program, a new survey was announced.',
            breakdown: '番組 (program) + 調査 (survey) + 発表されました (passive: was announced).'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Mini News Brief: Smartphone Habits',
        title: '若い世代の情報収集に関する調査',
        paragraphs: [
          {
            japanese: '先週、若者のニュースの見方についての調査結果が発表されました。調査によると、新聞の記事を読む人より、スマートフォンの通信を使って情報を集める人のほうがずっと多いそうです。',
            romaji: 'Senshuu, wakamono no nyuusu no mikata ni tsuite no chousa kekka ga happyou saremashita. Chousa ni yoru to, shinbun no kiji o yomu hito yori, sumaatofon no tsuushin o tsukatte jouhou o atsumeru hito no hou ga zutto ooi sou desu.',
            english: 'Last week, the results of a survey on how young people view news were announced. According to the survey, far more people gather information using smartphone connections than people who read newspaper articles.'
          },
          {
            japanese: 'また、テレビ番組をリアルタイムで見る人も減っています。新しい技術のおかげで、いつでも好きな時にニュースを見られるようになったからです。',
            romaji: 'Mata, terebi bangumi o riarutaimu de miru hito mo hette imasu. Atarashii gijutsu no okage de, itsu demo suki na toki ni nyuusu o mirareru you ni natta kara desu.',
            english: 'Also, the number of people watching TV programs in real time is decreasing. This is because, thanks to new technology, people have become able to watch the news whenever they like.'
          }
        ],
        questions: [
          {
            question: 'How do most young people in the survey gather information?',
            options: [
              'By reading printed newspaper articles',
              'By using smartphone connections',
              'By watching TV programs in real time'
            ],
            answer: 'By using smartphone connections'
          },
          {
            question: 'Why are fewer people watching TV news in real time?',
            options: [
              'Because new technology lets them watch whenever they like',
              'Because TV programs are too short',
              'Because smartphones cannot show news'
            ],
            answer: 'Because new technology lets them watch whenever they like'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Kanji & Reading Match',
        instructions: 'Choose the right kanji compound to complete each sentence.',
        exercises: [
          {
            prompt: 'I like watching cooking shows on TV.',
            sentenceWithBlank: '料理のテレビ＿＿＿を見るのが好きです。',
            options: ['番組', '記事', '通信'],
            answer: '番組',
            explanation: '番組 (bangumi) means a TV or radio program.'
          },
          {
            prompt: 'The company will announce the new product tomorrow.',
            sentenceWithBlank: '明日、会社が新しい商品を＿＿＿します。',
            options: ['調査', '発表', '情報'],
            answer: '発表',
            explanation: '発表する (happyou suru) means to announce or present publicly.'
          },
          {
            prompt: 'I read an interesting article in this morning’s paper.',
            sentenceWithBlank: '今朝の新聞で面白い＿＿＿を読みました。',
            options: ['技術', '記事', '番組'],
            answer: '記事',
            explanation: '記事 (kiji) means a newspaper or magazine article.'
          },
          {
            prompt: 'Please protect your personal information carefully.',
            sentenceWithBlank: '個人の＿＿＿を大切に守ってください。',
            options: ['情報', '調査', '通信'],
            answer: '情報',
            explanation: '個人情報 (kojin jouhou) means personal information.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Spotting Kanji Clues in Japanese News',
        tipTitle: 'Why Headlines Drop Particles',
        body: [
          'When you look at a Japanese news app or train screen, headlines look super short because they drop particles like を and が and use bare kanji nouns instead of full sentences.',
          'For example, instead of 新しい技術が発表されました, a headline simply says 新技術を発表! Once you know compounds like 調査, 発表, 情報, and 記事, you can understand the core meaning of a headline in just two seconds.'
        ],
        commonMistake: {
          wrong: '記事を読む → きごとを読む',
          right: '記事を読む → きじを読む',
          why: 'While 事 alone is often read こと, inside the compound 記事 it uses its On-yomi reading じ (きじ).'
        }
      }
    ],
    quickCheck: [
      {
        prompt: 'How do you read 情報?',
        audioText: 'じょうほう',
        options: [
          { label: 'じょうほう', sublabel: 'jouhou (information)', isCorrect: true },
          { label: 'せいほう', sublabel: 'seihou', isCorrect: false },
          { label: 'じょうきょう', sublabel: 'joukyou', isCorrect: false }
        ],
        gentleTip: '情 (じょう) + 報 (ほう) = じょうほう (information).'
      },
      {
        prompt: 'Which word means "TV or radio program"?',
        audioText: 'ばんぐみ',
        options: [
          { label: '番組', sublabel: 'bangumi', isCorrect: true },
          { label: '記事', sublabel: 'kiji', isCorrect: false },
          { label: '調査', sublabel: 'chousa', isCorrect: false }
        ],
        gentleTip: '番組 (ばんぐみ) is the standard word for a broadcast show.'
      },
      {
        prompt: 'What does 調査結果が発表されました mean?',
        audioText: 'ちょうさけっかがはっぴょうされました',
        options: [
          { label: 'The survey results were announced.', sublabel: 'chousa + happyou', isCorrect: true },
          { label: 'The article was translated.', sublabel: 'translation', isCorrect: false },
          { label: 'The connection was lost.', sublabel: 'communication', isCorrect: false }
        ],
        gentleTip: '調査 (survey) + 結果 (results) + 発表されました (were announced).'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 259
  // =========================================================================
  {
    id: 'vol4-ch259',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 259,
    title: 'N3 Kanji Workshop 5: Relationships, Feelings & Character',
    subtitle: 'Talk warmly about personality, habits, trust, and teamwork with 性格, 習慣, 感謝, 信頼, 協力, 経験, and 努力.',
    tag: 'Kanji',
    pages: [
      {
        kind: 'concept',
        heading: 'Heart Radicals and Human Connections',
        body: [
          'When Japanese kanji describe feelings, personality, and trust, look closely at the left side or bottom of the characters. You will spot the "heart" radical (忄 or 心) everywhere—just like in 性格 (personality) and 感謝 (gratitude)!',
          'At the N3 level, these seven compounds help you move beyond simple words like "nice" or "good" so you can describe someone’s character, praise a teammate’s effort, and talk about your own life experience.',
          'Every single one of these seven words also appears frequently in Japanese job interviews, self-introductions, and thank-you speeches—which makes them the perfect bridge to our next chapter!'
        ],
        comparison: {
          leftLabel: 'Simple N5 Description',
          leftText: '田中さんはいい人です。 (Tanaka-san is a good person.)',
          rightLabel: 'Rich N3 Expression',
          rightText: '田中さんは努力家で、みんなに信頼されています。 (Tanaka-san is a hard worker and is trusted by everyone.)'
        },
        takeaway: 'Heart-radical kanji (忄 / 心) are your visual clue for words about feelings, personality, and human bonds.'
      },
      {
        kind: 'items',
        heading: 'Seven Character & Relationship Kanji Compounds',
        intro: 'Learn how each two-kanji pair captures a warm human quality.',
        itemType: 'kanji',
        items: [
          {
            id: 'ch259-seikaku',
            japanese: '性格',
            romaji: 'seikaku',
            english: 'personality / character',
            whyAndHow: '性 (nature, with heart radical 忄) + 格 (status/rank). Used in phrases like 明るい性格 (bright personality) or 性格が合う (our personalities click).',
            audioText: 'せいかく'
          },
          {
            id: 'ch259-shuukan',
            japanese: '習慣',
            romaji: 'shuukan',
            english: 'habit / custom',
            whyAndHow: '習 (learn/practice) + 慣 (get used to). Used both for daily habits (朝散歩する習慣) and cultural customs (日本の習慣).',
            audioText: 'しゅうかん'
          },
          {
            id: 'ch259-kansha',
            japanese: '感謝',
            romaji: 'kansha',
            english: 'gratitude / appreciation',
            whyAndHow: '感 (feel, with 心) + 謝 (thank). 感謝する means to feel and express deep thanks—stronger and warmer than a casual ありがとう.',
            audioText: 'かんしゃ'
          },
          {
            id: 'ch259-shinrai',
            japanese: '信頼',
            romaji: 'shinrai',
            english: 'trust / reliance',
            whyAndHow: '信 (believe/trust) + 頼 (rely on). Used for deep interpersonal trust: 信頼できる人 (a trustworthy person).',
            audioText: 'しんらい'
          },
          {
            id: 'ch259-kyouryoku',
            japanese: '協力',
            romaji: 'kyouryoku',
            english: 'cooperation / working together',
            whyAndHow: '協 (cooperate) + 力 (power). Combining power together! ご協力ありがとうございます (Thank you for your cooperation) is a classic polite phrase.',
            audioText: 'きょうりょく'
          },
          {
            id: 'ch259-keiken',
            japanese: '経験',
            romaji: 'keiken',
            english: 'experience',
            whyAndHow: '経 (pass through) + 験 (test/try). Used for work experience (仕事の経験) and life experiences (いい経験になりました).',
            audioText: 'けいけん'
          },
          {
            id: 'ch259-doryoku',
            japanese: '努力',
            romaji: 'doryoku',
            english: 'effort / hard work',
            whyAndHow: '努 (strive/exert) + 力 (power). Notice 力 appears in both 協力 and 努力! 努力する means to put in steady effort toward a goal.',
            audioText: 'どりょく'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Describing People, Habits, and Teamwork',
        formula: '[Personality / Effort Compound] + が + ある / できる / する',
        formulaMeaning: 'Combine these nouns with natural verbs to praise others or reflect on your growth',
        whyItWorks: '感謝, 信頼, 協力, 経験, and 努力 can all become verbs simply by adding する!',
        examples: [
          {
            japanese: '姉と私は性格が全然違いますが、とても仲がいいです。',
            romaji: 'Ane to watashi wa seikaku ga zenzen chigaimasu ga, totemo naka ga ii desu.',
            english: 'My older sister and I have completely different personalities, but we get along very well.',
            breakdown: '性格 (personality) + が違う (differ).'
          },
          {
            japanese: '毎日少しずつ勉強する習慣をつけました。',
            romaji: 'Mainichi sukoshi zutsu benkyou suru shuukan o tsukemashita.',
            english: 'I built a habit of studying a little bit every day.',
            breakdown: '習慣 (habit) + をつける (to build/form a habit).'
          },
          {
            japanese: '皆さんのご協力に心から感謝しています。',
            romaji: 'Minasan no gokyouryoku ni kokoro kara kansha shite imasu.',
            english: 'I appreciate everyone’s cooperation from the bottom of my heart.',
            breakdown: 'ご協力 (polite cooperation) + に感謝しています (am grateful for).'
          },
          {
            japanese: 'いろいろな経験を通して、努力することの大切さを学びました。',
            romaji: 'Iroiro na keiken o tooshite, doryoku suru koto no taisetsusa o manabimashita.',
            english: 'Through various experiences, I learned the importance of making an effort.',
            breakdown: '経験 (experience) + 努力する (making an effort).'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'A Warm Farewell Speech at Work',
        setting: 'Hana is saying a few words before transferring to another city.',
        lines: [
          {
            speaker: 'ハナ',
            japanese: 'この三年間、本当にお世話になりました。皆さんと働けたことは、私にとって大切な経験です。',
            romaji: 'Kono sannenkan, hontou ni osewa ni narimashita. Minasan to hataraketa koto wa, watashi ni totte taisetsu na keiken desu.',
            english: 'Thank you so much for everything over these three years. Being able to work with all of you is a precious experience for me.'
          },
          {
            speaker: '部長',
            japanese: 'ハナさんはいつも明るい性格で、周りのみんなを助けてくれましたね。',
            romaji: 'Hana-san wa itsumo akarui seikaku de, mawari no minna o tasukete kuremashita ne.',
            english: 'Hana, with your always bright personality, you helped everyone around you.'
          },
          {
            speaker: 'ハナ',
            japanese: 'いいえ、私がここまで頑張れたのは、チームの皆さんのご協力のおかげです。心から感謝しております。',
            romaji: 'Iie, watashi ga koko made ganbareta no wa, chiimu no minasan no gokyouryoku no okage desu. Kokoro kara kansha shite orimasu.',
            english: 'Not at all—the reason I could work hard up to now is thanks to everyone on the team’s cooperation. I am grateful from the bottom of my heart.'
          },
          {
            speaker: '部長',
            japanese: '新しい職場でも、きっとみんなに信頼されると思いますよ。応援しています！',
            romaji: 'Atarashii shokuba de mo, kitto minna ni shinrai sareru to omoimasu yo. Ouen shite imasu!',
            english: 'I’m sure you’ll be trusted by everyone at your new workplace too. We’re cheering for you!'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Sentence Ordering Practice (★)',
        instructions: 'Arrange the four tiles to build a natural sentence.',
        exercises: [
          {
            englishPrompt: 'I am grateful for my teacher’s cooperation.',
            tiles: ['感謝しています', '先生の', 'に', 'ご協力'],
            correctSentence: '先生のご協力に感謝しています。',
            romaji: 'Sensei no gokyouryoku ni kansha shite imasu.',
            explanation: '先生の + ご協力 + に + 感謝しています.'
          },
          {
            englishPrompt: 'He is a trustworthy person with a gentle personality.',
            tiles: ['優しい', '信頼できる', '彼は', '性格で'],
            correctSentence: '彼は優しい性格で信頼できる人です。',
            romaji: 'Kare wa yasashii seikaku de shinrai dekiru hito desu.',
            explanation: '彼は + 優しい + 性格で + 信頼できる人です.'
          },
          {
            englishPrompt: 'I formed a habit of running every morning.',
            tiles: ['毎朝走る', 'つけました', 'を', '習慣'],
            correctSentence: '毎朝走る習慣をつけました。',
            romaji: 'Maiasa hashiru shuukan o tsukemashita.',
            explanation: '毎朝走る + 習慣 + を + つけました.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'The Japanese Value of 努力 (Doryoku)',
        tipTitle: 'Praising Effort Over Raw Talent',
        body: [
          'In Japanese schools and workplaces, praising someone’s 努力 (steady effort) is one of the highest compliments you can give. Even more than natural genius, showing up every day and trying your best earns deep 信頼 (trust).',
          'And whenever a project succeeds, Japanese speakers love to share the credit using 協力 (cooperation) and 感謝 (gratitude): 皆さんのご協力のおかげで成功しました!'
        ],
        commonMistake: {
          wrong: 'いい経験をしましたから、ありがとうございます。',
          right: 'いい経験になりました。ありがとうございました。',
          why: 'In Japanese, いい経験になりました ("It became a good experience for me") sounds much more natural and humble than 経験をしました.'
        }
      }
    ],
    quickCheck: [
      {
        prompt: 'How do you read 感謝?',
        audioText: 'かんしゃ',
        options: [
          { label: 'かんしゃ', sublabel: 'kansha (gratitude)', isCorrect: true },
          { label: 'かんじ', sublabel: 'kanji', isCorrect: false },
          { label: 'しんしゃ', sublabel: 'shinsha', isCorrect: false }
        ],
        gentleTip: '感 (かん) + 謝 (しゃ) = かんしゃ (gratitude).'
      },
      {
        prompt: 'Which word means "habit / custom"?',
        audioText: 'しゅうかん',
        options: [
          { label: '習慣', sublabel: 'shuukan', isCorrect: true },
          { label: '性格', sublabel: 'seikaku', isCorrect: false },
          { label: '経験', sublabel: 'keiken', isCorrect: false }
        ],
        gentleTip: '習慣 (しゅうかん) means a daily habit or cultural custom.'
      },
      {
        prompt: 'What does 信頼できる人 mean?',
        audioText: 'しんらいできるひと',
        options: [
          { label: 'A trustworthy person', sublabel: 'reliable person', isCorrect: true },
          { label: 'A strict person', sublabel: 'strict', isCorrect: false },
          { label: 'A quiet person', sublabel: 'quiet', isCorrect: false }
        ],
        gentleTip: '信頼 (shinrai) means trust or reliance.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 260
  // =========================================================================
  {
    id: 'vol4-ch260',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 260,
    title: 'Job Interviews & Self-Introductions in Japan (自己紹介・志望動機)',
    subtitle: 'Introduce your background, strengths, and motivation politely and confidently.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'What Japanese Interviewers Listen For',
        body: [
          'Whether you are interviewing for a part-time cafe job, a teaching position, or a full-time company role in Japan, the structure of a Japanese job interview (面接 — mensetsu) is remarkably warm and predictable.',
          'You will almost always be asked two signature questions: first, 自己紹介をお願いします ("Please give us your self-introduction"), and second, 志望動機は何ですか ("What made you want to apply here?").',
          'Instead of bragging loudly, Japanese interviews shine when you connect three things calmly: what you have studied or experienced (経験), what you care about (興味), and how you hope to contribute to the team (貢献・頑張りたい).'
        ],
        comparison: {
          leftLabel: 'Too Casual for an Interview',
          leftText: 'アニメが好きだから、この会社に入りたいです。 (Because I like anime, I want to join this company.)',
          rightLabel: 'Polite & Thoughtful',
          rightText: '日本の文化に興味があり、これまでの経験を活かして頑張りたいと思いました。 (I have an interest in Japanese culture and felt I want to do my best using my past experience.)'
        },
        takeaway: 'In a Japanese interview, connect your past experience + interest in the company + how you want to contribute.'
      },
      {
        kind: 'items',
        heading: 'Golden Interview & Self-Introduction Phrases',
        intro: 'Memorize these polite building blocks and swap in your own story.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch260-jikoshoukai',
            japanese: '〜と申します',
            romaji: '~ to moushimasu',
            english: 'My name is ~ (humble/polite)',
            whyAndHow: 'Always use 〜と申します instead of 〜と言います in job interviews or formal meetings.',
            audioText: 'アレックスともうします'
          },
          {
            id: 'ch260-shibou',
            japanese: '志望動機',
            romaji: 'shibou douki',
            english: 'reason for applying / motivation',
            whyAndHow: 'One of the most common interview terms. Start your answer with 私が御社を志望した理由は〜です (The reason I applied to your company is...).',
            audioText: 'しぼうどうきをおしえてください'
          },
          {
            id: 'ch260-onsha',
            japanese: '御社（おんしゃ）／貴社（きしゃ）',
            romaji: 'onsha / kisha',
            english: 'your company (spoken / written)',
            whyAndHow: 'Use 御社 (onsha) when speaking out loud in an interview, and 貴社 (kisha) when writing an email or resume!',
            audioText: 'おんしゃでしごとがしたいです'
          },
          {
            id: 'ch260-ikasu',
            japanese: '経験を活かす',
            romaji: 'keiken o ikasu',
            english: 'to make good use of one’s experience',
            whyAndHow: 'A magical interview phrase! 前職の経験を活かして働きたいです means "I want to work putting my previous job’s experience to good use."',
            audioText: 'これまでのけいけんをいかしたいです'
          },
          {
            id: 'ch260-chousho',
            japanese: '長所と短所',
            romaji: 'chousho to tansho',
            english: 'strengths and weaknesses',
            whyAndHow: 'Interviewers love asking about your 長所 (strong point) and 短所 (weak point) to see how self-aware you are.',
            audioText: 'わたしのちょうしょはせきにんかんがつよいところです'
          },
          {
            id: 'ch260-yoroshiku',
            japanese: 'よろしくお願いいたします',
            romaji: 'yoroshiku onegai itashimasu',
            english: 'thank you very much / I look forward to your consideration',
            whyAndHow: 'Wrap up your self-introduction with a slight bow and 本日はよろしくお願いいたします!',
            audioText: 'ほんじつはよろしくおねがいいたします'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Structuring Your 60-Second Self-Introduction',
        formula: 'Greeting + Name (〜と申します) + Background + Strength/Interest + Closing',
        formulaMeaning: 'A clear, 4-sentence blueprint that works for almost any interview',
        whyItWorks: 'Keeping your self-introduction around 45–60 seconds shows respect for the interviewer’s time and leaves room for them to ask follow-up questions.',
        examples: [
          {
            japanese: 'はじめまして。マリア・ロペスと申します。',
            romaji: 'Hajimemashite. Maria Ropesu to moushimasu.',
            english: 'Nice to meet you. My name is Maria Lopez.',
            breakdown: 'Polite greeting + humble name introduction.'
          },
          {
            japanese: '大学では経済を専攻し、卒業後は営業の仕事をしておりました。',
            romaji: 'Daigaku de wa keizai o senkou shi, sotsugyougo wa eigyou no shigoto o shite orimashita.',
            english: 'I majored in economics at university, and after graduating I worked in sales.',
            breakdown: '専攻し (majored in) + しておりました (humble past ongoing).'
          },
          {
            japanese: '私の長所は、誰とでもすぐに仲良くなれるコミュニケーション力です。',
            romaji: 'Watashi no chousho wa, dare to de mo sugu ni nakayoku nareru komyunikeeshon-ryoku desu.',
            english: 'My strength is my communication ability to get along quickly with anyone.',
            breakdown: '私の長所は〜です (stating your strength clearly).'
          },
          {
            japanese: '本日はよろしくお願いいたします。',
            romaji: 'Honjitsu wa yoroshiku onegai itashimasu.',
            english: 'Thank you for your time today.',
            breakdown: 'Classic polite closing with a bow.'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Mock Job Interview: Speaking with Calm Confidence',
        setting: 'Kenji is interviewing with Sato-san at a Tokyo travel company.',
        lines: [
          {
            speaker: '面接官',
            japanese: '本日はお越しいただきありがとうございます。まず、簡単に自己紹介をお願いします。',
            romaji: 'Honjitsu wa okoshi itadaki arigatou gozaimasu. Mazu, kantan ni jikoshoukai o onegai shimasu.',
            english: 'Thank you for coming today. First, please give us a brief self-introduction.'
          },
          {
            speaker: '健二',
            japanese: 'はい。高橋健二と申します。これまで三年間、ホテルでフロントの仕事をしておりました。本日はよろしくお願いいたします。',
            romaji: 'Hai. Takahashi Kenji to moushimasu. Kore made sannenkan, hoteru de furonto no shigoto o shite orimashita. Honjitsu wa yoroshiku onegai itashimasu.',
            english: 'Yes. My name is Kenji Takahashi. For the past three years, I have been working at the front desk of a hotel. Thank you for your time today.'
          },
          {
            speaker: '面接官',
            japanese: 'ホテルでのご経験があるんですね。御社を…あ、弊社を志望された理由は何ですか。',
            romaji: 'Hoteru de no gokeiken ga aru n desu ne. Heisha o shibou sareta riyuu wa nan desu ka.',
            english: 'You have experience at a hotel, I see. What is your reason for applying to our company?'
          },
          {
            speaker: '健二',
            japanese: 'はい。御社の「お客様に寄り添う」という考え方に共感したからです。これまでの接客経験を活かして、旅行の楽しさを伝えたいと思いました。',
            romaji: 'Hai. Onsha no "okyakusama ni yorisou" to iu kangaekata ni kyoukan shita kara desu. Kore made no sekkyaku keiken o ikashite, ryokou no tanoshisa o tsutaetai to omoimashita.',
            english: 'Yes. It is because I resonated with your company’s philosophy of "staying close to the customer." Putting my customer-service experience to use, I wanted to share the joy of travel.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Interview Politeness Check',
        instructions: 'Choose the most appropriate word for a Japanese job interview.',
        exercises: [
          {
            prompt: 'Introducing your own name politely at the start of an interview.',
            sentenceWithBlank: 'はじめまして。リーと＿＿＿。',
            options: ['申します', '言います', 'おっしゃいます'],
            answer: '申します',
            explanation: '申します (moushimasu) is the humble form of 言います used when giving your own name.'
          },
          {
            prompt: 'Referring to the interviewer’s company while speaking.',
            sentenceWithBlank: '＿＿＿の新しいサービスに興味があります。',
            options: ['御社', '貴社', '弊社'],
            answer: '御社',
            explanation: 'In spoken interviews, say 御社 (onsha). Save 貴社 (kisha) for written resumes and emails.'
          },
          {
            prompt: 'Saying you want to put your past experience to good use.',
            sentenceWithBlank: 'これまでの経験を＿＿＿働きたいです。',
            options: ['活かして', '生活して', '助けて'],
            answer: '活かして',
            explanation: '経験を活かして (keiken o ikashite) means "making use of my experience."'
          },
          {
            prompt: 'Talking about your strong point.',
            sentenceWithBlank: '私の＿＿＿は、約束の時間を必ず守ることです。',
            options: ['長所', '短所', '動機'],
            answer: '長所',
            explanation: '長所 (chousho) means a personal strength or strong point.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'The Gentle Art of Turning a Weakness into a Strength',
        tipTitle: 'How to Answer "What is your 短所 (weakness)?"',
        body: [
          'In Japanese interviews, saying "I have no weaknesses" can sound slightly out of touch, while saying "I am always late" is an instant red flag! Instead, people share a small flaw paired with how they actively manage it.',
          'For example: "My weakness is that I sometimes worry too much about details (細かいことを気にしすぎるところです). Because of that, I try to check my schedule and prioritize tasks every morning."'
        ],
        commonMistake: {
          wrong: '貴社で働きたいです。（spoken aloud in an interview）',
          right: '御社で働きたいです。',
          why: '貴社 (kisha) sounds identical to words like 記者 (reporter) or 汽車 (steam train), so in spoken Japanese people always say 御社 (onsha)!'
        }
      }
    ],
    quickCheck: [
      {
        prompt: 'Which word do you say OUT LOUD to refer to the company interviewing you?',
        audioText: 'おんしゃ',
        options: [
          { label: '御社（おんしゃ）', sublabel: 'onsha (spoken)', isCorrect: true },
          { label: '貴社（きしゃ）', sublabel: 'kisha (written)', isCorrect: false },
          { label: '弊社（へいしゃ）', sublabel: 'heisha (my own company)', isCorrect: false }
        ],
        gentleTip: '御社 (onsha) is for speaking; 貴社 (kisha) is for writing.'
      },
      {
        prompt: 'How do you humbly say "My name is Tanaka"?',
        audioText: 'たなかともうします',
        options: [
          { label: '田中と申します。', sublabel: 'Tanaka to moushimasu.', isCorrect: true },
          { label: '田中と言います。', sublabel: 'Tanaka to iimasu.', isCorrect: false },
          { label: '田中とおっしゃいます。', sublabel: 'Tanaka to osshaimasu.', isCorrect: false }
        ],
        gentleTip: '〜と申します is the standard humble way to give your name.'
      },
      {
        prompt: 'What does 志望動機 mean?',
        audioText: 'しぼうどうき',
        options: [
          { label: 'Reason for applying / motivation', sublabel: 'shibou douki', isCorrect: true },
          { label: 'Previous job salary', sublabel: 'salary', isCorrect: false },
          { label: 'Commute time', sublabel: 'commute', isCorrect: false }
        ],
        gentleTip: '志望 (desire/application) + 動機 (motive) = reason for applying.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 261
  // =========================================================================
  {
    id: 'vol4-ch261',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 261,
    title: 'Reading Japanese Recipes, Product Labels & Medicine Boxes',
    subtitle: 'Decode everyday packaging—expiration dates, dosages, and cooking steps—with total confidence.',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'Real-Life Japanese Beyond the Textbook',
        body: [
          'Living in Japan—or even browsing a Japanese grocery store—means suddenly facing tiny labels packed with kanji: expiration dates on milk cartons, cooking instructions on curry boxes, and dosage rules on cold medicine.',
          'The good news is that product labels use a very small, predictable set of kanji! Once you recognize pairs like 賞味期限 (best-before date) vs. 消費期限 (use-by date), or 食後 (after meals) vs. 1日3回 (three times a day), you can shop and cook safely without guessing.',
          'You will also notice that recipes and instructions often use the plain dictionary form (切る, 入れる, 混ぜる) instead of 〜てください to keep steps short and clear.'
        ],
        comparison: {
          leftLabel: 'Flavor Quality Date (賞味期限)',
          leftText: '賞味期限：2026年12月 (Best taste before Dec 2026 — snacks, canned goods)',
          rightLabel: 'Safety Date (消費期限)',
          rightText: '消費期限：本日中 (Consume safely today — bento, fresh sandwiches)'
        },
        takeaway: '賞味期限 = best-before (taste); 消費期限 = use-by (safety). Recipes use crisp plain verbs like 切る and 混ぜる.'
      },
      {
        kind: 'items',
        heading: 'Must-Know Label & Medicine Words',
        intro: 'Keep these eight practical terms handy for supermarkets, kitchens, and pharmacies.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch261-shoumi',
            japanese: '賞味期限',
            romaji: 'shoumi kigen',
            english: 'best-before date (taste/quality)',
            whyAndHow: 'Found on snacks, sauces, and dry foods. Foods are often still safe to eat shortly after this date.',
            audioText: 'しょうみきげん'
          },
          {
            id: 'ch261-shouhi',
            japanese: '消費期限',
            romaji: 'shouhi kigen',
            english: 'use-by / expiration date (safety)',
            whyAndHow: 'Found on fresh bento, raw meat, and pastries. Do not eat past this date!',
            audioText: 'しょうひきげん'
          },
          {
            id: 'ch261-genzairyou',
            japanese: '原材料名',
            romaji: 'genzairyoumei',
            english: 'list of ingredients',
            whyAndHow: 'Look for this heading on the back of any food package to check for allergens like 小麦 (wheat), 卵 (egg), or 乳 (dairy).',
            audioText: 'げんざいりょうめい'
          },
          {
            id: 'ch261-youhou',
            japanese: '用法・用量',
            romaji: 'youhou / youryou',
            english: 'directions & dosage (on medicine)',
            whyAndHow: 'Tells you how many pills (錠 — jou) to take and how many times a day (1日3回).',
            audioText: 'ようほう・ようりょう'
          },
          {
            id: 'ch261-shokugo',
            japanese: '食後・食前',
            romaji: 'shokugo / shokuzen',
            english: 'after meals / before meals',
            whyAndHow: 'Most Japanese stomach and cold medicines say 食後30分以内に服用 (take within 30 minutes after eating).',
            audioText: 'しょくごにのんでください'
          },
          {
            id: 'ch261-chuui',
            japanese: '使用上の注意',
            romaji: 'shiyoujou no chuui',
            english: 'precautions for use',
            whyAndHow: 'Important safety warnings, such as avoiding driving if medicine causes drowsiness (眠気 — nemuke).',
            audioText: 'しようじょうのちゅうい'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Reading Practice: Curry Box Recipe & Medicine Box',
        title: 'パッケージを読んでみよう (Let’s Read the Packaging)',
        paragraphs: [
          {
            japanese: '【レトルトカレーの作り方】① 袋の封を切らずに、そのまま熱湯の中に入れ、３〜５分温めます。② ご飯の上にかけたらできあがりです。※電子レンジを使う場合は、必ずお皿に移してから温めてください。',
            romaji: '[Retoruto karee no tsukurikata] 1. Fukuro no fuu o kirazu ni, sono mama nettou no naka ni ire, san-go-fun atatamemasu. 2. Gohan no ue ni kaketara dekiagari desu. *Denshi renji o tsukau baai wa, kanarazu osara ni utsushite kara atatamete kudasai.',
            english: '[How to Make Pouch Curry] 1. Without cutting open the pouch seal, place it directly into boiling water and heat for 3–5 minutes. 2. Pour it over rice and it’s ready! *When using a microwave, be sure to transfer it to a plate first before heating.'
          },
          {
            japanese: '【かぜ薬の用法・用量】成人（１５歳以上）：１回２錠、１日３回、食後に水またはお湯で飲んでください。７歳未満は服用しないでください。保管方法：直射日光を避け、涼しい所に保管してください。',
            romaji: '[Kazegusuri no youhou / youryou] Seijin (juugosai ijou): ikkai nijou, ichinichi sankai, shokugo ni mizu mata wa oyu de nonde kudasai. Nanasai miman wa fukuyou shinaide kudasai. Hokan houhou: chokusha nikkou o sake, suzushii tokoro ni hokan shite kudasai.',
            english: '[Cold Medicine Directions & Dosage] Adults (15 and older): 2 tablets per dose, 3 times a day, take with water or warm water after meals. Children under 7 should not take this. Storage: Avoid direct sunlight and store in a cool place.'
          }
        ],
        questions: [
          {
            question: 'If you heat the curry in a microwave, what must you do first?',
            options: [
              'Put the sealed pouch straight into the microwave',
              'Transfer the curry onto a plate first',
              'Boil water for 5 minutes'
            ],
            answer: 'Transfer the curry onto a plate first'
          },
          {
            question: 'How many tablets should an adult take in one full day of the cold medicine?',
            options: [
              '2 tablets total',
              '3 tablets total',
              '6 tablets total (2 tablets × 3 times a day)'
            ],
            answer: '6 tablets total (2 tablets × 3 times a day)'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Recipe Action Verbs in Action',
        formula: '[Ingredient] + を + 切る / 混ぜる / 焼く / 温める',
        formulaMeaning: 'Four everyday cooking verbs that unlock almost any Japanese recipe',
        whyItWorks: 'In recipes, you will often see 〜ずに ("without doing ~," like 切らずに = without cutting) and 〜てから ("after doing ~").',
        examples: [
          {
            japanese: '玉ねぎを細かく切ります。',
            romaji: 'Tamanegi o komakaku kirimasu.',
            english: 'Cut the onion finely.',
            breakdown: '細かく (finely) + 切る (to cut).'
          },
          {
            japanese: 'ボウルに卵と牛乳を入れて、よく混ぜます。',
            romaji: 'Bouru ni tamago to gyuunyuu o irete, yoku mazemasu.',
            english: 'Put the eggs and milk into a bowl and mix well.',
            breakdown: '入れる (put in) + 混ぜる (mix).'
          },
          {
            japanese: 'フライパンで両面を焼いてください。',
            romaji: 'Furaipan de ryoumen o yaite kudasai.',
            english: 'Please fry/grill both sides in a frying pan.',
            breakdown: '両面 (both sides) + 焼く (fry/bake/grill).'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Packaging & Label Reading Check',
        instructions: 'Select the best match for each real-world label.',
        exercises: [
          {
            prompt: 'Checking when a fresh convenience-store sandwich must be eaten for safety.',
            sentenceWithBlank: 'このサンドイッチの＿＿＿は今日までです。',
            options: ['消費期限', '賞味期限', '原材料名'],
            answer: '消費期限',
            explanation: 'Fresh foods like sandwiches use 消費期限 (use-by safety date).'
          },
          {
            prompt: 'Taking medicine after eating dinner.',
            sentenceWithBlank: 'この薬は＿＿＿に飲んでください。',
            options: ['食後', '食前', '保管'],
            answer: '食後',
            explanation: '食後 (shokugo) means "after meals."'
          },
          {
            prompt: 'Checking what ingredients are inside a snack for allergies.',
            sentenceWithBlank: 'アレルギーがあるので、裏の＿＿＿を見ます。',
            options: ['原材料名', '用法・用量', '賞味期限'],
            answer: '原材料名',
            explanation: '原材料名 (genzairyoumei) lists all ingredients on the back.'
          },
          {
            prompt: 'Storing food away from direct sunlight.',
            sentenceWithBlank: '＿＿＿を避けて保存してください。',
            options: ['直射日光', '電子レンジ', '熱湯'],
            answer: '直射日光',
            explanation: '直射日光 (chokusha nikkou) means direct sunlight.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Why Japanese Labels Use 以上 and 未満',
        tipTitle: 'Don’t Mix Up Age Limits on Medicine!',
        body: [
          'On Japanese medicine boxes, train tickets, and museum signs, you will constantly see 以上 (ijou) and 未満 (miman).',
          '以上 means "this number and up" (15歳以上 = 15 and older), while 未満 means "strictly less than this number" (7歳未満 = 6 and younger, NOT including 7!).',
          'Knowing that single distinction helps you read tickets, discounts, and medicine safety rules accurately.'
        ],
        commonMistake: {
          wrong: '賞味期限が切れたから、絶対に食べられない。',
          right: '賞味期限は「おいしく食べられる期限」、消費期限は「安全に食べられる期限」です。',
          why: '賞味期限 is about peak flavor, whereas 消費期限 is the strict safety deadline!'
        }
      }
    ],
    quickCheck: [
      {
        prompt: 'Which date tells you the strict safety deadline for fresh food like bento?',
        audioText: 'しょうひきげん',
        options: [
          { label: '消費期限', sublabel: 'shouhi kigen', isCorrect: true },
          { label: '賞味期限', sublabel: 'shoumi kigen', isCorrect: false },
          { label: '原材料名', sublabel: 'genzairyoumei', isCorrect: false }
        ],
        gentleTip: '消費 (consume) + 期限 (deadline) = strict use-by safety date.'
      },
      {
        prompt: 'What does 1日3回、食後に服用してください mean?',
        audioText: 'いちにちさんかい、しょくごにふくようしてください',
        options: [
          { label: 'Take 3 times a day after meals.', sublabel: 'after meals', isCorrect: true },
          { label: 'Take 3 times a day before meals.', sublabel: 'before meals', isCorrect: false },
          { label: 'Take 1 time a day before bed.', sublabel: 'before bed', isCorrect: false }
        ],
        gentleTip: '食後 (shokugo) = after meals; 1日3回 = 3 times a day.'
      },
      {
        prompt: 'What does 15歳以上 mean?',
        audioText: 'じゅうごさいいじょう',
        options: [
          { label: 'Age 15 and older', sublabel: '15 or above', isCorrect: true },
          { label: 'Under age 15', sublabel: '14 or younger', isCorrect: false },
          { label: 'Exactly age 15 only', sublabel: 'only 15', isCorrect: false }
        ],
        gentleTip: '以上 includes the number itself and everything above it.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 262
  // =========================================================================
  {
    id: 'vol4-ch262',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 262,
    title: 'Understanding Indirect Speech & Reading Between the Lines (本音と建前)',
    subtitle: 'Hear the gentle "no" hidden inside polite Japanese phrases and respond with grace.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Why Japanese "No" Sounds Like "Maybe"',
        body: [
          'In many cultures, saying a clear "No, I can’t make it" is considered honest and efficient. In Japan, saying いいえ、無理です ("No, impossible!") can feel like slamming a door in someone’s face. Instead, speakers leave the door gently ajar so nobody loses face.',
          'You may have heard the famous pair 本音 (honne — one’s true feelings) and 建前 (tatemae — polite public harmony). Far from being "fake," 建前 is simply a warm social cushion that keeps relationships comfortable.',
          'Once you learn to listen for trailing sentences (〜て… / 〜んですが…), soft hesitation words like ちょっと…, and polite pauses like 考えておきます ("I’ll think about it"), you will understand what people really mean—without ever feeling confused!'
        ],
        comparison: {
          leftLabel: 'Blunt Rejection',
          leftText: '金曜日は行けません。 (I cannot go on Friday.)',
          rightLabel: 'Soft Japanese Refusal',
          rightText: '金曜日はちょっと用事があって…。 (On Friday I have a little errand, so...)'
        },
        takeaway: 'In Japanese, trailing off with 〜が… or ちょっと… is a polite, considerate way to say "no" without harshness.'
      },
      {
        kind: 'items',
        heading: 'Six Classic "Soft No" & Cushion Expressions',
        intro: 'Learn to decode what these polite phrases usually mean in everyday life.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch262-chotto',
            japanese: 'ちょっと…（難しいです）',
            romaji: 'chotto... (muzukashii desu)',
            english: 'that’s a bit... (polite way to decline)',
            whyAndHow: 'When someone tilts their head and says それはちょっと… ("That’s a little..."), it almost always means "I’m sorry, we can’t do that."',
            audioText: 'そのひはちょっと…'
          },
          {
            id: 'ch262-kangaete',
            japanese: '考えておきます／検討します',
            romaji: 'kangaete okimasu / kentou shimasu',
            english: 'I’ll think about it / We’ll consider it',
            whyAndHow: 'Sometimes genuine, but in sales or invitations it often gently means "Probably not, thank you."',
            audioText: 'いちどかんがえておきます'
          },
          {
            id: 'ch262-mata-kondo',
            japanese: 'また今度／また機会があれば',
            romaji: 'mata kondo / mata kikai ga areba',
            english: 'maybe next time / if there’s another chance',
            whyAndHow: 'A friendly way to turn down an invitation for today without closing the door on future friendship.',
            audioText: 'またこんどおねがいします'
          },
          {
            id: 'ch262-osoreirimasu',
            japanese: '恐れ入りますが…',
            romaji: 'osoreirimasu ga...',
            english: 'I’m terribly sorry to trouble you, but...',
            whyAndHow: 'A cushion word (クッション言葉) used in shops and offices right before making a request or delivering bad news.',
            audioText: 'おそれいりますが、おなまえをおねがいします'
          },
          {
            id: 'ch262-ainiku',
            japanese: 'あいにくですが…',
            romaji: 'ainiku desu ga...',
            english: 'unfortunately... (gentle refusal)',
            whyAndHow: 'Used when something is sold out or someone is away: あいにく、田中はただいま席を外しております.',
            audioText: 'あいにくですが、ただいままんせきです'
          },
          {
            id: 'ch262-kekkoudesu',
            japanese: '結構です',
            romaji: 'kekkou desu',
            english: 'no thank you / that’s fine (context-dependent!)',
            whyAndHow: 'At a convenience store, レジ袋は結構です means "No bag needed, thank you." Say it with a warm smile and a small nod!',
            audioText: 'ふくろはけっこうです'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Reading Between the Lines at Work & After Hours',
        setting: 'Mina invites her coworker Yuki to dinner, and later talks with a shop clerk.',
        lines: [
          {
            speaker: 'ミナ',
            japanese: 'ユキさん、今日の夜、みんなで飲みに行くんだけど、よかったらどう？',
            romaji: 'Yuki-san, kyou no yoru, minna de nomi ni iku n da kedo, yokattara dou?',
            english: 'Yuki, everyone is going out for drinks tonight—if you’d like, how about joining?'
          },
          {
            speaker: 'ユキ',
            japanese: 'あ、誘ってくれてありがとう！でも、今日はちょっと予定があって…。また今度ぜひ！',
            romaji: 'A, sasotte kurete arigatou! De mo, kyou wa chotto yotei ga atte... Mata kondo zehi!',
            english: 'Oh, thanks for inviting me! But today I have some plans, so... Definitely next time!'
          },
          {
            speaker: 'ミナ',
            japanese: 'そうなんだ、残念！じゃあ、また来週ね。',
            romaji: 'Sou nan da, zannen! Jaa, mata raishuu ne.',
            english: 'I see, too bad! Well then, see you next week!'
          },
          {
            speaker: '店員',
            japanese: '恐れ入りますが、こちらのサイズはあいにく売り切れておりまして…。',
            romaji: 'Osoreirimasu ga, kochira no saizu wa ainiku urikirete orimashite...',
            english: 'I’m very sorry, but this size is unfortunately sold out...'
          },
          {
            speaker: 'ユキ',
            japanese: 'あ、そうなんですね。分かりました。ありがとうございます。',
            romaji: 'A, sou nan desu ne. Wakarimashita. Arigatou gozaimasu.',
            english: 'Oh, I see. Understood. Thank you very much.'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'How to Soften Your Own Refusals',
        formula: '[Thank / Cushion] + [Reason] + ので／て… + [Future Hope]',
        formulaMeaning: 'Four gentle steps so you never sound abrupt when saying no',
        whyItWorks: 'By thanking the person first and leaving the sentence unfinished after ので or て, you let the listener infer the "no" comfortably.',
        examples: [
          {
            japanese: 'お誘いありがとうございます。あいにくその日は予定がありまして…。',
            romaji: 'Osasoi arigatou gozaimasu. Ainiku sono hi wa yotei ga arimashite...',
            english: 'Thank you for the invitation. Unfortunately, I have plans that day, so...',
            breakdown: 'Thank you + あいにく (unfortunately) + trailing 〜まして…'
          },
          {
            japanese: 'せっかくですが、今日はちょっと遠慮しておきます。',
            romaji: 'Sekkaku desu ga, kyou wa chotto enryo shite okimasu.',
            english: 'It’s so kind of you, but I’ll politely pass today.',
            breakdown: 'せっかくですが (acknowledging their kindness) + 遠慮しておきます (politely decline).'
          },
          {
            japanese: '申し訳ありませんが、今週中は難しいかもしれません。',
            romaji: 'Moushiwake arimasen ga, konshuuchuu wa muzukashii kamo shiremasen.',
            english: 'I’m terribly sorry, but within this week might be difficult.',
            breakdown: 'Using 難しい (difficult) instead of できない (impossible) sounds much softer.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Decode the Cushion & Soft Refusal',
        instructions: 'Choose the most natural indirect phrase for each situation.',
        exercises: [
          {
            prompt: 'Politely telling a store clerk you don’t need a plastic bag.',
            sentenceWithBlank: 'あ、袋は＿＿＿。',
            options: ['結構です', 'あいにくです', '難しいです'],
            answer: '結構です',
            explanation: '結構です (kekkou desu) is the everyday polite way to say "No thank you" at a register.'
          },
          {
            prompt: 'A polite cushion before telling a customer an item is out of stock.',
            sentenceWithBlank: '＿＿＿ですが、ただいま在庫がございません。',
            options: ['あいにく', 'せっかく', 'ぜひ'],
            answer: 'あいにく',
            explanation: 'あいにくですが ("Unfortunately...") softens bad news.'
          },
          {
            prompt: 'Softly declining a deadline that is too tight.',
            sentenceWithBlank: '明日までにお送りするのは、少し＿＿＿。',
            options: ['難しいです', '無理です', '嫌です'],
            answer: '難しいです',
            explanation: 'Saying 難しいです ("it is difficult") instead of 無理です ("impossible") is polite workplace Japanese.'
          },
          {
            prompt: 'Ending an invitation refusal warmly.',
            sentenceWithBlank: '今日は用事があるので、また＿＿＿お願いします。',
            options: ['今度', '結構', 'あいにく'],
            answer: '今度',
            explanation: 'また今度お願いします ("Maybe next time!") keeps the relationship warm.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'The Kyoto "Bubuzuke" Legend & Modern Reality',
        tipTitle: 'Don’t Overthink It—Just Notice the Tone!',
        body: [
          'There is a famous lighthearted stereotype in Japan that if a host in Kyoto asks, "Would you like some tea-over-rice (ぶぶ漬け)?" after you’ve stayed for hours, they are actually hinting that it’s time to go home!',
          'In modern everyday life, people aren’t trying to trick you. When someone says ちょっと… or pauses gently, they are simply trying to protect your feelings. Once you recognize that soft pause, you’ll feel completely at ease.'
        ],
        commonMistake: {
          wrong: 'いいえ、絶対に行けません！',
          right: 'すみません、その日はちょっと予定があって…。',
          why: 'In Japanese, いいえ + absolute refusal sounds unusually harsh. A soft reason + trailing off is much warmer.'
        }
      }
    ],
    quickCheck: [
      {
        prompt: 'If a coworker says 金曜日はちょっと… with a small pause, what do they mean?',
        audioText: 'きんようびはちょっと',
        options: [
          { label: 'Friday probably won’t work for them.', sublabel: 'soft refusal', isCorrect: true },
          { label: 'Friday is their favorite day.', sublabel: 'enthusiasm', isCorrect: false },
          { label: 'They want to meet earlier on Friday.', sublabel: 'time change', isCorrect: false }
        ],
        gentleTip: 'ちょっと… at the end of a sentence is the classic soft "no."'
      },
      {
        prompt: 'What does あいにくですが mean at the start of a sentence?',
        audioText: 'あいにくですが',
        options: [
          { label: 'Unfortunately, ...', sublabel: 'softening bad news', isCorrect: true },
          { label: 'Congratulations, ...', sublabel: 'celebration', isCorrect: false },
          { label: 'By the way, ...', sublabel: 'topic change', isCorrect: false }
        ],
        gentleTip: 'あいにく (ainiku) means "unfortunately."'
      },
      {
        prompt: 'At a convenience store, how do you politely say "No bag, thank you"?',
        audioText: 'ふくろはけっこうです',
        options: [
          { label: '袋は結構です。', sublabel: 'Fukuro wa kekkou desu.', isCorrect: true },
          { label: '袋は難しいです。', sublabel: 'Fukuro wa muzukashii desu.', isCorrect: false },
          { label: '袋はあいにくです。', sublabel: 'Fukuro wa ainiku desu.', isCorrect: false }
        ],
        gentleTip: '結構です politely declines an offer ("I’m good, thank you").'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 263
  // =========================================================================
  {
    id: 'vol4-ch263',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 263,
    title: 'JLPT N3 Final Mock Exam (Grammar + Kanji + Reading + ★ Ordering)',
    subtitle: 'Put everything from Volume 4 to the test in a realistic, friendly N3 practice exam.',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'Welcome to Your N3 Capstone Check-Up',
        body: [
          'You have come a long way! Across Volume 4, you explored keigo, passive and causative verbs, nuanced connectors like ばかり・うちに・おかげで, modern kanji compounds, and real-world reading.',
          'This chapter is your friendly JLPT N3 dress rehearsal. We have designed four real exam sections just like the official test: Grammar & Kanji Fill-in-the-Blank, ★ Sentence Ordering, a Short Workplace Notice Reading, and a Medium Essay Reading.',
          'Take a calm breath, read the whole sentence before picking an answer, and remember: every question here tests something you have already mastered!'
        ],
        comparison: {
          leftLabel: 'Rushing Strategy',
          leftText: 'Only looking at the words right next to the blank.',
          rightLabel: 'N3 Pro Strategy',
          rightText: 'Checking the sentence ending (negative? polite? past?) and the overall mood first.'
        },
        takeaway: 'Always read to the very end of a Japanese sentence before choosing a grammar particle or nuance ending.'
      },
      {
        kind: 'workbook_fill',
        heading: 'Mock Exam Part 1: Grammar & Kanji',
        instructions: 'Choose the best option for each N3-level question.',
        exercises: [
          {
            prompt: 'Question 1 (Nuance): Check the negative verb at the end.',
            sentenceWithBlank: '財布の中に５００円＿＿＿入っていなかった。',
            options: ['しか', 'だけ', 'ばかり'],
            answer: 'しか',
            explanation: '入っていなかった is negative, and the meaning is "only 500 yen (not enough)," so しか is required.'
          },
          {
            prompt: 'Question 2 (Kanji Reading): Choose the correct reading for 調査.',
            sentenceWithBlank: '新しい製品の＿＿＿（調査）の結果が発表された。',
            options: ['ちょうさ', 'ちょうざ', 'しゅさ'],
            answer: 'ちょうさ',
            explanation: '調査 is read ちょうさ (chousa).'
          },
          {
            prompt: 'Question 3 (Keigo): Your boss is speaking to you.',
            sentenceWithBlank: '部長はもうお帰りに＿＿＿か。',
            options: ['なりました', 'しました', 'いたました'],
            answer: 'なりました',
            explanation: 'Respectful pattern: お + ます-stem + になる → お帰りになりました.'
          },
          {
            prompt: 'Question 4 (Habit vs. Decision): Describing an acquired ability.',
            sentenceWithBlank: '毎日練習したので、速く走れる＿＿＿。',
            options: ['ようになった', 'ことにした', 'ようにした'],
            answer: 'ようになった',
            explanation: 'Potential verb (走れる) + ようになった expresses becoming able to do something.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Mock Exam Part 2: ★ Sentence Ordering',
        instructions: 'Arrange the four tiles into a grammatically accurate N3 sentence.',
        exercises: [
          {
            englishPrompt: 'Thanks to my friend’s help, I finished the work on time.',
            tiles: ['おかげで', '間に合いました', '手伝ってくれた', '友達が'],
            correctSentence: '友達が手伝ってくれたおかげで間に合いました。',
            romaji: 'Tomodachi ga tetsudatte kureta okage de maniaimashita.',
            explanation: '友達が手伝ってくれた (friend helped me) + おかげで (thanks to) + 間に合いました.'
          },
          {
            englishPrompt: 'I wrote a memo before I forgot the appointment.',
            tiles: ['メモを', 'うちに', '忘れない', '書きました'],
            correctSentence: '忘れないうちにメモを書きました。',
            romaji: 'Wasurenai uchi ni memo o kakimashita.',
            explanation: '忘れない (negative) + うちに (before forgetting) + メモを書きました.'
          },
          {
            englishPrompt: 'It has been decided that I will attend the meeting tomorrow.',
            tiles: ['ことになりました', '会議に', '明日の', '出席する'],
            correctSentence: '明日の会議に出席することになりました。',
            romaji: 'Ashita no kaigi ni shusseki suru koto ni narimashita.',
            explanation: '明日の会議に出席する + ことになりました.'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Mock Exam Part 3: Short Office Notice',
        title: '社内ネットワーク工事のお知らせ',
        paragraphs: [
          {
            japanese: '社員の皆様へ。今週の土曜日、午前９時から午後１時まで、ビルの通信設備の工事を行います。このあいだは、会社のメールやインターネットが使えなくなります。',
            romaji: 'Shain no minasama e. Konshuu no doyoubi, gozen kuji kara gogo ichiji made, biru no tsuushin setsubi no kouji o okonaimasu. Kono aida wa, kaisha no meeru ya intaanetto ga tsukaenaku narimasu.',
            english: 'To all employees: This Saturday from 9:00 AM to 1:00 PM, we will conduct maintenance on the building’s communication equipment. During this time, company email and internet will become unavailable.'
          },
          {
            japanese: '土曜日に出勤される方は、金曜日までに必要な資料をダウンロードしておいてください。ご不便をおかけしますが、ご協力をお願いいたします。',
            romaji: 'Doyoubi ni shukkin sareru kata wa, kinyoubi made ni hitsuyou na shiryou o daunroodo shite oite kudasai. Gofuben o okake shimasu ga, gokyouryoku o onegai itashimasu.',
            english: 'Those coming to work on Saturday, please download any necessary documents in advance by Friday. We apologize for the inconvenience and thank you for your cooperation.'
          }
        ],
        questions: [
          {
            question: 'When will the internet be unavailable?',
            options: [
              'Friday from 9:00 AM to 1:00 PM',
              'Saturday from 9:00 AM to 1:00 PM',
              'All weekend'
            ],
            answer: 'Saturday from 9:00 AM to 1:00 PM'
          },
          {
            question: 'What should Saturday workers do by Friday?',
            options: [
              'Download needed documents in advance',
              'Send an email to the building manager',
              'Work from home on Friday'
            ],
            answer: 'Download needed documents in advance'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Mock Exam Part 4: Medium Reading Passage',
        title: '小さな習慣の力 (The Power of Small Habits)',
        paragraphs: [
          {
            japanese: '新しいことを始めたいと思っても、最初から大きな目標を立てると、すぐに疲れてやめてしまうことが多い。例えば、「毎日一時間走る」と決めても、忙しい日が続くと、つい休んでしまうものだ。',
            romaji: 'Atarashii koto o hajimetai to omotte mo, saisho kara ookina mokuhyou o tateru to, sugu ni tsukarete yamete shimau koto ga ooi. Tatoeba, "mainichi ichijikan hashiru" to kimete mo, isogashii hi ga tsuzuku to, tsui yasunde shimau mono da.',
            english: 'Even if you want to start something new, if you set a huge goal from the beginning, you often get tired quickly and end up quitting. For instance, even if you decide to "run for an hour every day," when busy days continue, you end up taking a break.'
          },
          {
            japanese: 'それよりも、まずは「毎日５分だけ歩く」というように、簡単に続けられることから始めるのがおすすめだ。毎日続けているうちに、それが自然な習慣になり、少しずつ長い時間も走れるようになる。大切なのは、完璧を目指すことではなく、毎日少しずつ努力を続けることなのである。',
            romaji: 'Sore yori mo, mazu wa "mainichi gofun dake aruku" to iu you ni, kantan ni tsuzukerareru koto kara hajimeru no ga osusume da. Mainichi tsuzukete iru uchi ni, sore ga shizen na shuukan ni nari, sukoshi zutsu nagai jikan mo hashireru you ni naru. Taisetsu na no wa, kanpeki o mezasu koto de wa naku, mainichi sukoshi zutsu doryoku o tsuzukeru koto na no de aru.',
            english: 'Rather than that, starting with something easy to keep up—like "walk just 5 minutes every day"—is recommended. While continuing every day, it naturally becomes a habit, and bit by bit you become able to run for longer times too. What matters is not aiming for perfection, but continuing small efforts every day.'
          }
        ],
        questions: [
          {
            question: 'According to the author, why do people often quit new goals?',
            options: [
              'They set goals that are too big from the start.',
              'They don’t buy good running shoes.',
              'They ask too many friends for advice.'
            ],
            answer: 'They set goals that are too big from the start.'
          },
          {
            question: 'What does the author say is most important?',
            options: [
              'Aiming for perfection every single day',
              'Continuing small efforts a little bit every day',
              'Running at least one hour from day one'
            ],
            answer: 'Continuing small efforts a little bit every day'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Test-Day Calm: How to Ace JLPT N3',
        tipTitle: 'Skip, Mark, and Keep Moving!',
        body: [
          'On the real JLPT N3 exam, time management is your superpower. If a single kanji or ★ ordering question stumps you for more than 45 seconds, circle it lightly, pick your best guess, and keep moving so you have plenty of calm minutes for the reading passages.',
          'Remember: you do not need 100% to pass N3—steady accuracy across vocabulary, grammar, and reading is what carries you across the finish line!'
        ],
        commonMistake: {
          wrong: 'Spending 5 minutes stuck on one tricky ★ ordering question.',
          right: 'Mark it, move on to secure easy points in reading, and come back if time remains.',
          why: 'Every reading question is worth valuable points, and rushing reading at the end is the #1 reason students lose points.'
        }
      }
    ],
    quickCheck: [
      {
        prompt: 'In an N3 ★ ordering question, what should you check FIRST?',
        audioText: 'ぶんのさいごをかくにんします',
        options: [
          { label: 'How the tiles connect grammatically and the sentence ending', sublabel: 'particles & ending', isCorrect: true },
          { label: 'Which tile has the fewest strokes', sublabel: 'stroke count', isCorrect: false },
          { label: 'Alphabetical order', sublabel: 'alphabetical', isCorrect: false }
        ],
        gentleTip: 'Checking particles (が, を, に) and how verbs attach (e.g. negative + うちに) locks the tiles together fast.'
      },
      {
        prompt: 'Which phrase in a notice means "please do it in advance"?',
        audioText: 'だうんろーどしておいてください',
        options: [
          { label: '〜ておいてください', sublabel: 'preparation in advance', isCorrect: true },
          { label: '〜てしまってください', sublabel: 'regret/completion', isCorrect: false },
          { label: '〜てみてください', sublabel: 'try and see', isCorrect: false }
        ],
        gentleTip: 'ておく (〜ておいてください) always signals preparing ahead of time.'
      },
      {
        prompt: 'What is the reading of 努力?',
        audioText: 'どりょく',
        options: [
          { label: 'どりょく', sublabel: 'doryoku (effort)', isCorrect: true },
          { label: 'きょうりょく', sublabel: 'kyouryoku', isCorrect: false },
          { label: 'ぬりょく', sublabel: 'nuryoku', isCorrect: false }
        ],
        gentleTip: '努 (ど) + 力 (りょく) = どりょく (effort).'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 264
  // =========================================================================
  {
    id: 'vol4-ch264',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 264,
    title: 'Volume 4 Graduation Story: First Month at a Japanese Office',
    subtitle: 'Celebrate completing Volume 4 with an inspiring, real-world story weaving N3 grammar, keigo, and heart.',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'Congratulations on Completing Volume 4!',
        body: [
          'Take a moment to look back at how far you have traveled. You started Volume 4 stepping into intermediate Japanese, and now you can read news compounds, navigate keigo, catch subtle emotional nuances, and understand real workplace conversations.',
          'In this graduation chapter, you will follow Maya through her very first month at a Tokyo office. Every paragraph naturally weaves together the grammar and kanji you learned in Volume 4—from 〜たばかり and 〜ようにしています to 〜おかげで and polite workplace phrases.',
          'Read smoothly for enjoyment first, and notice how naturally the Japanese flows without needing to translate every single word.'
        ],
        comparison: {
          leftLabel: 'Day 1 of Volume 4',
          leftText: '敬語やニュアンスが難しそうです。 (Keigo and nuance look difficult.)',
          rightLabel: 'Today (N3 Graduate!)',
          rightText: '少しずつ自然な日本語が分かるようになりました！ (Bit by bit, I’ve become able to understand natural Japanese!)'
        },
        takeaway: 'Real fluency grows through daily moments—listening, trying, making small mistakes, and celebrating your progress.'
      },
      {
        kind: 'items',
        heading: 'Capstone Expressions from Maya’s First Month',
        intro: 'Spot these six Volume 4 expressions as you read Maya’s story.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch264-kinchou',
            japanese: '緊張する',
            romaji: 'kinchou suru',
            english: 'to feel nervous / tense',
            whyAndHow: 'Every newcomer feels 緊張 on day one—and saying 少し緊張しています makes people smile and cheer for you.',
            audioText: 'すこしきんちょうしています'
          },
          {
            id: 'ch264-memo',
            japanese: 'メモを取る',
            romaji: 'memo o toru',
            english: 'to take notes',
            whyAndHow: 'In Japanese offices, taking notes during explanations shows seriousness and respect.',
            audioText: 'わすれないうちにメモをとります'
          },
          {
            id: 'ch264-hourensou',
            japanese: '報連相（ほうれんそう）',
            romaji: 'hourensou',
            english: 'Report, Communicate, Consult (報告・連絡・相談)',
            whyAndHow: 'A famous Japanese workplace motto! Sharing updates early builds deep 信頼 (trust) with your team.',
            audioText: 'ほうれんそうをたいせつにしています'
          },
          {
            id: 'ch264-osewa',
            japanese: 'お世話になっております',
            romaji: 'osewa ni natte orimasu',
            english: 'Thank you for your continued support',
            whyAndHow: 'The golden greeting that opens every phone call and business email smoothly.',
            audioText: 'いつもおせわになっております'
          },
          {
            id: 'ch264-otsukare',
            japanese: 'お疲れ様です',
            romaji: 'otsukaresama desu',
            english: 'Thank you for your hard work / Good job today',
            whyAndHow: 'Used when passing coworkers in the hall, starting a chat, or heading home.',
            audioText: 'きょうもおつかれさまでした'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Graduation Story Part 1: Week One & Orientation',
        title: '東京のオフィスでの最初の一ヶ月（前編）',
        paragraphs: [
          {
            japanese: '四月から、東京の会社で働くことになった。入社したばかりの頃は、毎朝緊張のせいで少し早く目が覚めてしまった。電車に乗り遅れないように、家を出る前に天気や運行情報を確認しておくのが私の新しい習慣になった。',
            romaji: 'Shigatsu kara, Toukyou no kaisha de hataraku koto ni natta. Nyuusha shita bakari no koro wa, maiasa kinchou no sei de sukoshi hayaku me ga samete shimatta. Densha ni noriokurenai you ni, ie o deru mae ni tenki ya unkou jouhou o kakunin shite oku no ga watashi no atarashii shuukan ni natta.',
            english: 'Starting in April, it was decided that I would work at a company in Tokyo. When I had just joined, I would wake up a little early every morning out of nervousness. So as not to miss the train, checking the weather and transit info before leaving home became my new habit.'
          },
          {
            japanese: '最初の週は、先輩の佐藤さんが仕事を教えてくれた。言葉遣いや電話の出方など、最初は分からないことばかりだったが、忘れないうちに必ずメモを取るようにした。ある日、電話で「いつもお世話になっております」と自然に出た時、佐藤さんが「今の、とても上手でしたよ」と褒めてくれて、本当に嬉しかった。',
            romaji: 'Saisho no shuu wa, senpai no Satou-san ga shigoto o oshiete kureta. Kotobazukai ya denwa no dekata nado, saisho wa wakaranai koto bakari datta ga, wasurenai uchi ni kanarazu memo o toru you ni shita. Aru hi, denwa de "Itsumo osewa ni natte orimasu" to shizen ni deta toki, Satou-san ga "Ima no, totemo jouzu deshita yo" to homete kurete, hontou ni ureshikatta.',
            english: 'During the first week, my senior colleague Sato-san taught me the ropes. At first there was nothing but things I didn’t know, like polite phrasing and how to answer the phone, so I made sure to take notes before forgetting. One day, when "Itsumo osewa ni natte orimasu" came out naturally on the phone, Sato-san praised me saying, "That was really well done!" and I was truly happy.'
          }
        ],
        questions: [
          {
            question: 'What new habit did Maya start before leaving home?',
            options: [
              'Checking the weather and transit information',
              'Calling Sato-san every morning',
              'Practicing phone greetings for one hour'
            ],
            answer: 'Checking the weather and transit information'
          },
          {
            question: 'Why was Maya especially happy one day?',
            options: [
              'She got to leave work early.',
              'Sato-san praised her natural phone greeting.',
              'She finished a huge presentation alone.'
            ],
            answer: 'Sato-san praised her natural phone greeting.'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Graduation Story Part 2: Teamwork & Reflection',
        title: '東京のオフィスでの最初の一ヶ月（後編）',
        paragraphs: [
          {
            japanese: '三週目には、小さな企画の調査を担当することになった。最初は一人で抱え込んでしまいそうになったが、「困った時はすぐ相談してくださいね」という佐藤さんの言葉を思い出し、チームに協力をお願いしてみた。',
            romaji: 'Sanshuume ni wa, chiisana kikaku no chousa o tantou suru koto ni natta. Saisho wa hitori de kakaekonde shimaisou ni natta ga, "Komatta toki wa sugu soudan shite kudasai ne" to iu Satou-san no kotoba o omoidashi, chiimu ni kyouryoku o onegai shite mita.',
            english: 'In the third week, I was put in charge of research for a small project. At first I almost tried to carry everything alone, but remembering Sato-san’s words—"Please consult us right away when you’re stuck"—I tried asking the team for their cooperation.'
          },
          {
            japanese: '皆さんが快く助けてくれたおかげで、発表の日までに無事に資料をまとめることができた。この一ヶ月を通して、完璧にできることよりも、周りの人との信頼や感謝の気持ちが何より大切だと学んだ。来月からも、毎日の努力を続けていきたい。',
            romaji: 'Minasan ga kokoroyoku tasukete kureta okage de, happyou no hi made ni buji ni shiryou o matomeru koto ga dekita. Kono ikkagetsu o tooshite, kanpeki ni dekiru koto yori mo, mawari no hito to no shinrai ya kansha no kimochi ga nani yori taisetsu da to mananda. Raigetsu kara mo, mainichi no doryoku o tsuzukete ikitai.',
            english: 'Thanks to everyone gladly helping me, I was able to put the materials together safely before presentation day. Through this one month, I learned that more than doing things perfectly, trust and gratitude with the people around you matter most. From next month onward too, I want to keep up my daily effort.'
          }
        ],
        questions: [
          {
            question: 'What did Maya do when she felt stuck on the research project?',
            options: [
              'She worked silently until midnight.',
              'She asked the team for cooperation.',
              'She asked someone else to take over.'
            ],
            answer: 'She asked the team for cooperation.'
          },
          {
            question: 'What did Maya learn matters most after her first month?',
            options: [
              'Trust and gratitude with the people around you',
              'Never taking notes',
              'Doing every task completely alone'
            ],
            answer: 'Trust and gratitude with the people around you'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'End-of-Month Coffee Chat with Mentor Sato',
        setting: 'Friday afternoon at a cozy cafe near the office.',
        lines: [
          {
            speaker: '佐藤',
            japanese: 'マヤさん、最初の一ヶ月、本当にお疲れ様でした！どうでしたか。',
            romaji: 'Maya-san, saisho no ikkagetsu, hontou ni otsukaresama deshita! Dou deshita ka.',
            english: 'Maya, great job on your first month! How was it?'
          },
          {
            speaker: 'マヤ',
            japanese: 'ありがとうございます。最初は不安ばかりでしたが、佐藤さんのおかげで少しずつ仕事に慣れてきました。',
            romaji: 'Arigatou gozaimasu. Saisho wa fuan bakari deshita ga, Satou-san no okage de sukoshi zutsu shigoto ni narete kimashita.',
            english: 'Thank you. At first I had nothing but worries, but thanks to you, Sato-san, I’ve gradually gotten used to the work.'
          },
          {
            speaker: '佐藤',
            japanese: 'マヤさんは報連相も丁寧だし、もうすっかり頼りになる存在ですよ。これからも一緒に頑張りましょうね。',
            romaji: 'Maya-san wa hourensou mo teinei da shi, mou sukkari tayori ni naru sonzai desu yo. Kore kara mo issho ni ganbarimashou ne.',
            english: 'You’re so thoughtful with reporting and consulting too—you’ve already become someone we can truly rely on. Let’s keep doing our best together!'
          },
          {
            speaker: 'マヤ',
            japanese: 'はい！これからもよろしくお願いいたします。',
            romaji: 'Hai! Kore kara mo yoroshiku onegai itashimasu.',
            english: 'Yes! I look forward to working with you from here on too!'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Looking Ahead to Volume 5 (N2 & N1)',
        tipTitle: 'You Are Ready for Upper-Intermediate Japanese!',
        body: [
          'By finishing Volume 4, you now hold the complete toolkit for everyday independence in Japan—from reading labels and passing interviews to understanding subtle emotional nuance.',
          'In Volume 5, you will step into N2 and N1: reading full newspaper editorials, expressing complex opinions, and enjoying Japanese literature and nuance at an advanced level. Take a proud bow—お疲れ様でした!'
        ],
        commonMistake: {
          wrong: 'I still make mistakes, so I’m not ready for real conversations.',
          right: 'Making small mistakes while staying curious and polite is how real fluency is built!',
          why: 'Japanese speakers deeply appreciate effort (努力) and warmth far more than textbook perfection.'
        }
      }
    ],
    quickCheck: [
      {
        prompt: 'What does 報連相 (ほうれんそう) stand for in a Japanese workplace?',
        audioText: 'ほうれんそう',
        options: [
          { label: 'Report, Communicate, Consult (報告・連絡・相談)', sublabel: 'team communication', isCorrect: true },
          { label: 'Eat, Sleep, Work', sublabel: 'daily routine', isCorrect: false },
          { label: 'Read, Write, Translate', sublabel: 'study', isCorrect: false }
        ],
        gentleTip: '報連相 is the golden three-step rule of Japanese teamwork.'
      },
      {
        prompt: 'What is the warm everyday greeting for "Good job / Thank you for your hard work"?',
        audioText: 'おつかれさまです',
        options: [
          { label: 'お疲れ様です。', sublabel: 'Otsukaresama desu.', isCorrect: true },
          { label: 'お先に失礼します。', sublabel: 'Excuse me for leaving first', isCorrect: false },
          { label: '恐れ入ります。', sublabel: 'Excuse me / I beg your pardon', isCorrect: false }
        ],
        gentleTip: 'お疲れ様です is the heartbeat of Japanese workplace friendliness.'
      },
      {
        prompt: 'Which expression celebrates that you gradually became used to something?',
        audioText: 'しごとになれてきました',
        options: [
          { label: '仕事に慣れてきました。', sublabel: 'shigoto ni narete kimashita', isCorrect: true },
          { label: '仕事に慣れるばかりです。', sublabel: 'nareru bakari desu', isCorrect: false },
          { label: '仕事に慣れるせいです。', sublabel: 'nareru sei desu', isCorrect: false }
        ],
        gentleTip: '〜てきました shows a gradual change up to the present moment.'
      }
    ]
  }
];

