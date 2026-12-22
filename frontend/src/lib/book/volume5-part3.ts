import { BookChapter } from './types';

const PART_NUMBER = 5;
const PART_TITLE = 'Volume 5 · Advanced Expression & Full N2–N1 Mastery (Chapters 81–100)';

export const VOLUME_5_PART3: BookChapter[] = [
  // =========================================================================
  // CHAPTER 265: N2 Mastery: Comparisons & Standards
  // =========================================================================
  {
    id: 'ch-265',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 265,
    title: 'N2 Mastery: Comparisons & Standards',
    subtitle: 'Weighing things side by side and expressing surprise with 〜に比べて, 〜に対して, 〜のわりに, and 〜にしては.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Putting Two Things on a Scale',
        body: [
          'Every day, we compare things without even thinking about it. We say that today is warmer than yesterday, or that a tiny café makes surprisingly good coffee for its cheap price. In Japanese, N2 grammar gives you four sharp tools to make these comparisons sound completely natural.',
          'The first two—〜に比べて (compared to) and 〜に対して (in contrast to)—line two things up side by side. 〜に比べて looks at a scale like size, speed, or temperature, while 〜に対して highlights a sharp contrast, like one twin being quiet while the other loves to talk.',
          'The other two—〜のわりに and 〜にしては—bring in the feeling of surprise! They both mean "for..." or "considering...", like saying "He speaks great Japanese for someone who only studied for three months!" Learning which one fits a general standard versus a specific category will make your comparisons shine.'
        ],
        comparison: {
          leftLabel: '〜のわりに (General Expectation)',
          leftText: 'このパソコンは値段のわりに性能がいい。(For the price, this laptop performs well.)',
          rightLabel: '〜にしては (Specific Standard)',
          rightText: '初心者にしては上手に弾けている。(For a beginner, they are playing really well.)'
        },
        takeaway: 'Use 〜に比べて for measurable comparisons, 〜に対して for contrasts, and 〜のわりに / 〜にしては when reality beats (or falls short of) expectations!'
      },
      {
        kind: 'builder',
        heading: 'How to Build Comparison & Standard Sentences',
        formula: '[Noun] + に比べて / に対して  |  [Plain Form / Noun + の] + わりに  |  [Noun / Plain Form] + にしては',
        formulaMeaning: 'Compared to A / In contrast to A / Considering A, B is surprising',
        whyItWorks: 'Notice the small glue words: に比べて and に対して attach directly to nouns (or clauses with の). わりに needs の after a noun, whereas にしては attaches straight to a noun without の.',
        examples: [
          {
            japanese: '去年に比べて、今年の夏はずいぶん涼しい。',
            romaji: 'Kyonen ni kurabete, kotoshi no natsu wa zuibun suzushii.',
            english: 'Compared to last year, this summer is quite cool.',
            breakdown: '去年 (last year) + に比べて (compared to) + 今年の夏はずいぶん涼しい'
          },
          {
            japanese: '兄が社交的なのに対して、弟はとても内気だ。',
            romaji: 'Ani ga shakōteki na no ni taishite, otōto wa totemo uchiki da.',
            english: 'Whereas my older brother is outgoing, my younger brother is very shy.',
            breakdown: '社交的なの (being outgoing) + に対して (in contrast to) + 弟はとても内気だ'
          },
          {
            japanese: 'このレストランは駅前のわりに静かで落ち着いている。',
            romaji: 'Kono resutoran wa ekimae no wari ni shizuka de ochitsuite iru.',
            english: 'For being right in front of the station, this restaurant is quiet and calm.',
            breakdown: '駅前 (in front of the station) + のわりに (for/considering) + 静かで落ち着いている'
          },
          {
            japanese: '彼は十年間日本に住んでいたにしては、あまり日本語が話せない。',
            romaji: 'Kare wa jūnenkan Nihon ni sunde ita ni shite wa, amari Nihongo ga hanasenai.',
            english: 'For someone who lived in Japan for ten years, he cannot speak much Japanese.',
            breakdown: '住んでいた (lived) + にしては (considering that) + あまり日本語が話せない'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Polite Compliments Without Accidentally Insulting Someone',
        tipTitle: 'Careful with 〜にしては and 〜のわりに in Real Conversations!',
        body: [
          'Have you ever meant to give someone a compliment, only to realize it sounded a little backhanded? In Japanese, saying "For a beginner, you are good!" (初心者にしては上手ですね) can be encouraging to a true beginner, because they know they are just starting out.',
          'However, if you say to an older colleague or a boss, "For your age, you look young!" (年齢のわりに若いですね), it can sometimes draw attention to their age in an awkward way. When speaking to superiors, it is usually safer to skip the comparison and just give a direct compliment!'
        ],
        commonMistake: {
          wrong: 'このケーキは高いにしてはおいしくない。',
          right: 'このケーキは高いわりにおいしくない。',
          why: 'With adjectives like 高い (expensive) or 安い (cheap) representing a degree or price-performance ratio, 〜わりに sounds much more natural than 〜にしては.'
        }
      },
      {
        kind: 'dialogue',
        heading: 'Apartment Hunting in Tokyo',
        setting: 'Mina and Kenji are looking at two apartments with a real estate agent.',
        lines: [
          {
            speaker: 'Mina',
            japanese: 'さっき見た部屋に比べて、ここは日当たりがとてもいいですね。',
            romaji: 'Sakki mita heya ni kurabete, koko wa hiatari ga totemo ii desu ne.',
            english: 'Compared to the room we saw earlier, the sunlight here is really great.'
          },
          {
            speaker: 'Kenji',
            japanese: 'うん。駅から近いわりには、家賃もそれほど高くないよ。',
            romaji: 'Un. Eki kara chikai wari ni wa, yachin mo sorehodo takakunai yo.',
            english: 'Yeah. For being close to the station, the rent is not that expensive either.'
          },
          {
            speaker: 'Mina',
            japanese: 'ただ、築三十年にしては内装がすごくきれいだけど、冬は寒くないかな。',
            romaji: 'Tada, chiku sanjūnen ni shite wa naisō ga sugoku kirei da kedo, fuyu wa samukunai ka na.',
            english: 'Though for a thirty-year-old building the interior is super clean—I wonder if it gets cold in winter.'
          },
          {
            speaker: 'Kenji',
            japanese: '前の部屋が北向きだったのに対して、ここは南向きだから大丈夫だと思うよ。',
            romaji: 'Mae no heya ga kitamuki datta no ni taishite, koko wa minamimuki da kara daijōbu da to omou yo.',
            english: 'In contrast to the previous room which faced north, this one faces south, so I think it will be fine.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Pick the Best Comparison',
        instructions: 'Choose the expression that best completes each sentence.',
        exercises: [
          {
            prompt: 'Comparing this year and last year on a measurable scale:',
            sentenceWithBlank: '今年は例年（　　　）、桜の開花がずっと早い。',
            options: ['に比べて', 'にしては', 'のわりに', 'に対して'],
            answer: 'に比べて',
            explanation: '例年に比べて means "compared to an average year"—a direct measurable comparison.'
          },
          {
            prompt: 'Highlighting a contrast between two groups:',
            sentenceWithBlank: '都市部の人口が増えている（　　　）、地方では減少が続いている。',
            options: ['のに対して', 'のわりに', 'にしては', 'に比べては'],
            answer: 'のに対して',
            explanation: '都市部 (urban areas) increasing versus 地方 (rural areas) decreasing is a classic contrast, so のに対して fits best.'
          },
          {
            prompt: 'Surprised by the quality given a specific category (noun without の):',
            sentenceWithBlank: '小学生（　　　）、とても大人びた文章を書く子だ。',
            options: ['にしては', 'のわりに', 'に比べて', 'に対して'],
            answer: 'にしては',
            explanation: '小学生 is a specific category noun followed directly without の, making にしては ("for an elementary schooler") the exact fit.'
          },
          {
            prompt: 'Expressing surprise at effort vs. result:',
            sentenceWithBlank: 'あまり勉強しなかった（　　　）、テストの点数は悪くなかった。',
            options: ['わりに', 'にしては', 'に対して', 'に比べて'],
            answer: 'わりに',
            explanation: '勉強しなかったわりに means "considering I did not study much"—evaluating a result against an effort.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Sentence Puzzle: Build the Contrast',
        instructions: 'Arrange the tiles to form a natural Japanese sentence.',
        exercises: [
          {
            englishPrompt: 'For someone who says he is bad at cooking, his curry is delicious.',
            tiles: ['料理が苦手だ', '彼の作るカレーは', 'にしては', 'と言っている', 'おいしい'],
            correctSentence: '料理が苦手だと言っているにしては彼の作るカレーはおいしい',
            romaji: 'Ryōri ga nigate da to itte iru ni shite wa kare no tsukuru karē wa oishii',
            explanation: 'Attach にしては to the clause 料理が苦手だと言っている, then follow with the surprising result.'
          },
          {
            englishPrompt: 'Compared to yesterday, the wind has calmed down quite a bit.',
            tiles: ['昨日の強風に', '今日は', '比べて', 'ずいぶん', '穏やかだ'],
            correctSentence: '昨日の強風に比べて今日はずいぶん穏やかだ',
            romaji: 'Kinō no kyōfū ni kurabete kyō wa zuibun odayaka da',
            explanation: 'Place 昨日の強風に比べて ("compared to yesterday’s strong wind") first, then state how calm today is.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which sentence correctly uses 〜にしては?',
        audioText: '大人にしては少し子どもっぽい行動だった。',
        options: [
          { label: '大人にしては少し子どもっぽい行動だった。', sublabel: 'Otona ni shite wa sukoshi kodomoppoi kōdō datta.', isCorrect: true },
          { label: '大人のにしては少し子どもっぽい行動だった。', sublabel: 'Otona no ni shite wa...', isCorrect: false },
          { label: '大人にしてはに比べて少し子どもっぽい。', sublabel: 'Double marker', isCorrect: false }
        ],
        gentleTip: '〜にしては attaches directly to a noun without の!'
      },
      {
        prompt: 'How do you say "In contrast to my quiet sister, my brother is noisy"?',
        audioText: '静かな姉に対して、弟はにぎやかだ。',
        options: [
          { label: '静かな姉に対して、弟はにぎやかだ。', isCorrect: true },
          { label: '静かな姉のわりに、弟はにぎやかだ。', isCorrect: false },
          { label: '静かな姉にしては、弟はにぎやかだ。', isCorrect: false }
        ],
        gentleTip: 'Use 〜に対して when contrasting two opposite people or things side by side.'
      },
      {
        prompt: 'Which pattern pairs naturally with 値段 (price) when saying "It is cheap for the quality"?',
        audioText: '品質のわりに値段が安い。',
        options: [
          { label: '品質のわりに', isCorrect: true },
          { label: '品質にしては', isCorrect: false },
          { label: '品質に対して', isCorrect: false }
        ],
        gentleTip: '〜のわりに is the go-to choice for comparing quality, cost, or effort against expectations.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 266: N2 Mastery: Time & Sequence
  // =========================================================================
  {
    id: 'ch-266',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 266,
    title: 'N2 Mastery: Time & Sequence',
    subtitle: 'Tell stories with vivid timing using 〜かと思うと, 〜たばかりに, 〜て以来, and 〜に際して.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Capturing the Exact Moment Things Happen',
        body: [
          'Good storytelling is all about timing. Did something change in the blink of an eye? Did one tiny mistake cause a chain reaction of regret? Or did a big milestone mark the start of a whole new chapter?',
          'With 〜かと思うと (just when I thought...), you can show sudden, almost comical changes—like a baby crying loudly one second and laughing the very next. With 〜たばかりに (just because I did...), you express deep regret that one small action led to an unhappy result.',
          'For longer timelines, 〜て以来 (ever since...) traces a continuous state from a turning point up to now. And for formal occasions—like a wedding, graduation, or starting a new job—〜に際して (on the occasion of...) sets a respectful, ceremonial tone.'
        ],
        comparison: {
          leftLabel: '〜かと思うと (Sudden Shift)',
          leftText: 'さっきまで晴れていたかと思うと、急に雨が降り出した。(Just when I thought it was sunny, it suddenly poured.)',
          rightLabel: '〜たばかりに (Regrettable Cause)',
          rightText: '一言余計なことを言ったばかりに、彼を怒らせてしまった。(Just because I said one extra thing, I made him mad.)'
        },
        takeaway: 'Match your time expression to the emotion: sudden surprise (〜かと思うと), bitter regret (〜たばかりに), lasting change (〜て以来), or formal milestones (〜に際して).'
      },
      {
        kind: 'builder',
        heading: 'Connecting Clauses Across Time',
        formula: '[Verb た] + かと思うと  |  [Verb た] + ばかりに  |  [Verb て] + 以来  |  [Noun / Verb Dict.] + に際して',
        formulaMeaning: 'Just when A happened, B / Simply because A happened, B / Ever since A / On the occasion of A',
        whyItWorks: 'Notice that the first three attach to verb forms (た-form or て-form), while に際して is much more formal and pairs with action nouns like 出発 (departure) or 開会 (opening).',
        examples: [
          {
            japanese: '空が暗くなったかと思うと、たちまち雷が鳴り始めた。',
            romaji: 'Sora ga kuraku natta ka to omou to, tachimachi kaminari ga narihajimeta.',
            english: 'No sooner had the sky darkened than thunder immediately began to rumble.',
            breakdown: '暗くなった (darkened) + かと思うと (just when I thought) + 雷が鳴り始めた'
          },
          {
            japanese: '傘を持たずに出かけたばかりに、びしょ濡れになってしまった。',
            romaji: 'Kasa o motazu ni dekaketa bakari ni, bishonure ni natte shimatta.',
            english: 'Just because I went out without an umbrella, I got soaking wet.',
            breakdown: '出かけた (went out) + ばかりに (simply because) + びしょ濡れになった'
          },
          {
            japanese: '大学を卒業して以来、一度も故郷に帰っていない。',
            romaji: 'Daigaku o sotsugyō shite irai, ichido mo kokyō ni kaette inai.',
            english: 'Ever since graduating from university, I have not gone back to my hometown once.',
            breakdown: '卒業して (graduated) + 以来 (ever since) + 一度も帰っていない'
          },
          {
            japanese: '新店舗のオープンに際して、記念セールを行います。',
            romaji: 'Shintenpo no ōpun ni saishite, kinen sēru o okonaimasu.',
            english: 'On the occasion of the new store’s opening, we will hold a commemorative sale.',
            breakdown: 'オープン (opening) + に際して (on the occasion of) + 記念セールを行います'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Why 〜て以来 Loves Long-Term Memories',
        tipTitle: 'Do Not Use 〜て以来 for Things That Happened Five Minutes Ago!',
        body: [
          'In English, we might jokingly say "Ever since I ate lunch ten minutes ago, I have been sleepy." In Japanese, however, 〜て以来 carries a sense of weight and a noticeable stretch of time—days, months, or years.',
          'If something happened earlier today or just a moment ago, stick to 〜てから (after doing...). Save 〜て以来 for real milestones, like moving to a new city, meeting your best friend, or quitting a habit years ago.'
        ],
        commonMistake: {
          wrong: '今朝起きて以来、ずっと頭が痛い。',
          right: '今朝起きてから、ずっと頭が痛い。',
          why: 'Since waking up this morning is too short a span for 〜て以来; 〜てから sounds natural for same-day events.'
        }
      },
      {
        kind: 'reading',
        heading: 'Short Essay: A Sudden Change in the Mountains',
        title: '山の天気と旅の思い出 (Mountain Weather and Travel Memories)',
        paragraphs: [
          {
            japanese: '今年の秋、私は初めて一人で北アルプスに登った。出発に際して、経験豊富な友人から「山の天気は変わりやすいから気をつけろ」と何度も注意されていた。',
            romaji: 'Kotoshi no aki, watashi wa hajimete hitori de Kita Arupusu ni nobotta. Shuppatsu ni saishite, keiken hōfu na yūjin kara "yama no tenki wa kawariyasui kara ki o tsukero" to nando mo chūi sarete ita.',
            english: 'This autumn, I climbed the Northern Alps alone for the first time. On the occasion of my departure, an experienced friend warned me many times to be careful because mountain weather changes easily.'
          },
          {
            japanese: '頂上に着いたかと思うと、急に白い霧が立ち込め、視界が真っ白になった。少し油断して薄着で登ったばかりに、体の芯まで冷え切ってしまったのだ。',
            romaji: 'Chōjō ni tsuita ka to omou to, kyū ni shiroi kiri ga tachikome, shikai ga masshiro ni natta. Sukoshi yudan shite usugi de nobotta bakari ni, karada no shin made hiekitte shimatta no da.',
            english: 'No sooner had I reached the summit than white fog suddenly rolled in, turning my view completely white. Simply because I got careless and climbed in light clothes, I ended up chilled to the bone.'
          },
          {
            japanese: '無事に下山できてほっとしたが、あの経験をして以来、どんな短いハイキングでも必ず防寒着を持っていくようにしている。',
            romaji: 'Buji ni gezan dekite hotto shita ga, ano keiken o shite irai, donna mijikai haikingu de mo kanarazu bōkangi o motte iku yō ni shite iru.',
            english: 'I was relieved to make it down safely, and ever since having that experience, I make sure to bring warm clothes no matter how short the hike is.'
          }
        ],
        questions: [
          {
            question: 'Why did the author get chilled to the bone?',
            options: [
              'Because they climbed in light clothes after getting careless.',
              'Because they forgot their map at the station.',
              'Because their friend refused to lend them a jacket.'
            ],
            answer: 'Because they climbed in light clothes after getting careless.'
          },
          {
            question: 'What habit has the author kept ever since that experience?',
            options: [
              'Always bringing warm clothes even on short hikes.',
              'Never climbing mountains in autumn again.',
              'Only hiking with five or more friends.'
            ],
            answer: 'Always bringing warm clothes even on short hikes.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Choose the Right Time Link',
        instructions: 'Select the grammar pattern that fits the meaning and tone.',
        exercises: [
          {
            prompt: 'Expressing regret over a small mistake:',
            sentenceWithBlank: '目覚まし時計をセットし忘れた（　　　）、大切な会議に遅刻した。',
            options: ['ばかりに', 'かと思うと', 'て以来', 'に際して'],
            answer: 'ばかりに',
            explanation: 'Forgetting to set the alarm caused a regrettable result (being late), which calls for ばかりに.'
          },
          {
            prompt: 'Describing a sudden back-and-forth shift:',
            sentenceWithBlank: '赤ちゃんが泣き止んだ（　　　）、今度は大きな声で笑い出した。',
            options: ['かと思うと', 'ばかりに', 'に際して', 'て以来'],
            answer: 'かと思うと',
            explanation: 'The baby stopped crying and immediately started laughing—a classic sudden shift for かと思うと.'
          },
          {
            prompt: 'Tracing a long-term habit from a turning point:',
            sentenceWithBlank: '京都に引っ越して（　　　）、毎週末お寺を巡るのが趣味になった。',
            options: ['以来', 'ばかりに', 'に際して', 'かと思うと'],
            answer: '以来',
            explanation: 'Since moving to Kyoto, visiting temples every weekend became a lasting hobby: 〜て以来.'
          },
          {
            prompt: 'Formal announcement on a special occasion:',
            sentenceWithBlank: 'ご入学（　　　）、心よりお祝い申し上げます。',
            options: ['に際して', 'ばかりに', 'かと思うと', 'て以来'],
            answer: 'に際して',
            explanation: '入学 (school entrance) is a formal milestone, pairing naturally with に際して.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Sentence Puzzle: Story Sequencing',
        instructions: 'Put the tiles in the right order.',
        exercises: [
          {
            englishPrompt: 'Ever since I started working at this company, I have learned a lot.',
            tiles: ['この会社で', '多くのことを', '働き始めて', '学んだ', '以来'],
            correctSentence: 'この会社で働き始めて以来多くのことを学んだ',
            romaji: 'Kono kaisha de hatarakihajimete irai ōku no koto o mananda',
            explanation: 'Connect 働き始めて with 以来 first, then add 多くのことを学んだ.'
          },
          {
            englishPrompt: 'Just because I trusted his words, I ended up losing money.',
            tiles: ['彼の言葉を', '損をして', 'ばかりに', '信じた', 'しまった'],
            correctSentence: '彼の言葉を信じたばかりに損をしてしまった',
            romaji: 'Kare no kotoba o shinjita bakari ni son o shite shimatta',
            explanation: '彼の言葉を信じたばかりに sets up the regrettable cause, followed by 損をしてしまった.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which sentence expresses bitter regret ("Just because I did A, B happened")?',
        audioText: '安いからといって買ったばかりに、すぐ壊れてしまった。',
        options: [
          { label: '安いからといって買ったばかりに、すぐ壊れてしまった。', isCorrect: true },
          { label: '安いからといって買ったかと思うと、すぐ壊れてしまった。', isCorrect: false },
          { label: '安いからといって買って以来、すぐ壊れてしまった。', isCorrect: false }
        ],
        gentleTip: '〜たばかりに always points to a cause that led to an unfortunate or regrettable outcome.'
      },
      {
        prompt: 'Which expression fits a formal speech at a graduation ceremony?',
        audioText: '卒業に際して、先生方に感謝の言葉を述べたい。',
        options: [
          { label: '卒業に際して', isCorrect: true },
          { label: '卒業したばかりに', isCorrect: false },
          { label: '卒業したかと思うと', isCorrect: false }
        ],
        gentleTip: '〜に際して means "on the occasion of" and is ideal for ceremonies, departures, and formal announcements.'
      },
      {
        prompt: 'What does 〜かと思うと show?',
        audioText: '風が吹いたかと思うと、雪が降り始めた。',
        options: [
          { label: 'One event happens immediately after another, often unexpectedly', isCorrect: true },
          { label: 'An action that has continued for many years', isCorrect: false },
          { label: 'A polite invitation to a party', isCorrect: false }
        ],
        gentleTip: 'Think of 〜かと思うと as "No sooner had A happened than B happened!"'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 267: N2 Mastery: Formal Explanations
  // =========================================================================
  {
    id: 'ch-267',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 267,
    title: 'N2 Mastery: Formal Explanations',
    subtitle: 'Clarify what you really mean using 〜というものだ, 〜というより, 〜わけではない, and 〜にすぎない.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Saying "Actually, What I Mean Is..."',
        body: [
          'Sometimes a simple "yes" or "no" is not enough. You want to soften a claim, correct a misunderstanding, or sum up a big truth about life. That is where N2 explanatory patterns come in!',
          'When you want to say "That is just how life is" or "That is what you call true friendship," you use 〜というものだ. When one word is not quite accurate and another fits better ("He is not lazy—rather, he is just careful"), 〜というより helps you swap in the better description.',
          'And when someone jumps to the wrong conclusion? 〜わけではない ("it does not mean that...") gently denies an assumption, while 〜にすぎない ("it is nothing more than...") keeps things in perspective so nobody blows a small fact out of proportion.'
        ],
        comparison: {
          leftLabel: '〜わけではない (Partial Denial)',
          leftText: '甘いものが嫌いなわけではないが、今は食べたくない。(It is not that I hate sweets, I just do not want any right now.)',
          rightLabel: '〜にすぎない (Downplaying)',
          rightText: 'それは単なる噂にすぎない。(That is nothing more than a mere rumor.)'
        },
        takeaway: 'Use these four patterns to add nuance: define a truth (〜というものだ), refine a word (〜というより), clear up a misconception (〜わけではない), or downplay scale (〜にすぎない).'
      },
      {
        kind: 'builder',
        heading: 'Shaping Nuanced Explanations',
        formula: '[Plain Form] + というものだ / わけではない / にすぎない  |  [A] + というより + [B]',
        formulaMeaning: 'That is what you call... / It is not that... / Nothing more than... / Rather than A, it is B',
        whyItWorks: 'All four connect smoothly to plain forms. With nouns and な-adjectives, remember to add だ or な before わけではない (e.g., 嫌いなわけではない) and drop だ before にすぎない (e.g., 噂にすぎない).',
        examples: [
          {
            japanese: '困ったときに助け合うのが、本当の友達というものだ。',
            romaji: 'Komatta toki ni tasukeau no ga, hontō no tomodachi to iu mono da.',
            english: 'Helping each other in times of trouble—that is what a true friend is.',
            breakdown: '本当の友達 (true friend) + というものだ (is what it means to be)'
          },
          {
            japanese: '彼女は厳しいというより、とても熱心な先生なのだ。',
            romaji: 'Kanojo wa kibishii to iu yori, totemo nesshin na sensei na no da.',
            english: 'Rather than being strict, she is a very passionate teacher.',
            breakdown: '厳しい (strict) + というより (rather than) + 熱心な先生なのだ'
          },
          {
            japanese: 'お金があれば必ず幸せになれるというわけではない。',
            romaji: 'Okane ga areba kanarazu shiawase ni nareru to iu wake de wa nai.',
            english: 'It is not necessarily true that if you have money, you can become happy.',
            breakdown: '幸せになれる (can become happy) + というわけではない (does not mean)'
          },
          {
            japanese: '私が知っているのは、この問題のほんの一部にすぎない。',
            romaji: 'Watashi ga shitte iru no wa, kono mondai no honno ichibu ni suginai.',
            english: 'What I know is nothing more than a tiny part of this problem.',
            breakdown: 'ほんの一部 (just a tiny part) + にすぎない (nothing more than)'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'The Japanese Art of Softening a "No"',
        tipTitle: 'Why 〜わけではない Is Your Best Friend in Polite Conversation',
        body: [
          'In Japanese communication, saying a flat "No, I do not like it" or "No, I disagree" can feel too sharp. By using 〜わけではない, you leave room for harmony while still being completely honest.',
          'For example, if a coworker invites you to karaoke and you are exhausted, saying 「行きたくないわけではないんですが、今日はちょっと…」 ("It is not that I do not want to go, it is just that today...") lets everyone save face. It shows goodwill while politely declining.'
        ],
        commonMistake: {
          wrong: '私は忙しいではないわけではない。',
          right: '私は暇なわけではない。',
          why: 'When using a な-adjective or noun before わけではない, use な (for な-adj) or の/である (for nouns), never ではない.'
        }
      },
      {
        kind: 'dialogue',
        heading: 'Debating a New Café',
        setting: 'Yuki and Ren are chatting after trying a trendy new café.',
        lines: [
          {
            speaker: 'Ren',
            japanese: 'あのカフェ、高いわりに量が多くて人気なんだね。',
            romaji: 'Ano kafe, takai wari ni ryō ga ōkute ninki nan da ne.',
            english: 'That café is popular because even though it is pricey, the portions are big.'
          },
          {
            speaker: 'Yuki',
            japanese: 'うーん、高いというより、場所代が含まれているんじゃないかな。',
            romaji: 'Ūn, takai to iu yori, bashodai ga fukumarete iru n ja nai ka na.',
            english: 'Hmm, rather than expensive, I think the prime location cost is included.'
          },
          {
            speaker: 'Ren',
            japanese: 'なるほど。でも、毎日通えるわけではないから、週末のご褒美だね。',
            romaji: 'Naruhodo. Demo, mainichi kayoeru wake de wa nai kara, shūmatsu no gohōbi da ne.',
            english: 'I see. Still, it is not like we can go every day, so it is a weekend treat.'
          },
          {
            speaker: 'Yuki',
            japanese: 'そうだね。でも、たまにはこういう贅沢をするのもいいというものだよ。',
            romaji: 'Sō da ne. Demo, tama ni wa kō iu zeitaku o suru no mo ii to iu mono da yo.',
            english: 'True. Treating yourself like this once in a while is what makes life fun.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Fine-Tune the Meaning',
        instructions: 'Pick the expression that best matches the speaker’s intention.',
        exercises: [
          {
            prompt: 'Downplaying something as small or insignificant:',
            sentenceWithBlank: 'これは個人の意見（　　　）、会社の公式見解ではありません。',
            options: ['にすぎず', 'というものだ', 'というわけではない', 'というより'],
            answer: 'にすぎず',
            explanation: 'にすぎず (the conjunctive form of にすぎない) means "is nothing more than a personal opinion."'
          },
          {
            prompt: 'Clearing up a misunderstanding:',
            sentenceWithBlank: '運動が嫌いな（　　　）が、時間がなくてジムに行けない。',
            options: ['わけではない', 'にすぎない', 'というより', 'というものだ'],
            answer: 'わけではない',
            explanation: 'It is not that I dislike exercise—I just do not have time: 嫌いなわけではない.'
          },
          {
            prompt: 'Choosing a more accurate description:',
            sentenceWithBlank: '今日の天気は寒い（　　　）、肌寒いといった感じだ。',
            options: ['というより', 'というものだ', 'わけではない', 'にすぎない'],
            answer: 'というより',
            explanation: 'Rather than "cold," it feels "chilly"—というより swaps in the better word.'
          },
          {
            prompt: 'Stating a general truth about human nature:',
            sentenceWithBlank: '一生懸命努力して成功すれば、誰だって嬉しい（　　　）。',
            options: ['ものだ', 'にすぎない', 'わけではない', 'というより'],
            answer: 'ものだ',
            explanation: '嬉しいものだ (short for 〜というものだ) expresses a warm general truth about how people feel.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Sentence Puzzle: Nuanced Statements',
        instructions: 'Arrange the tiles to create a natural sentence.',
        exercises: [
          {
            englishPrompt: 'It is not that I do not understand your feelings.',
            tiles: ['あなたの気持ちが', 'ではない', 'という', '分からない', 'わけ'],
            correctSentence: 'あなたの気持ちが分からないというわけではない',
            romaji: 'Anata no kimochi ga wakaranai to iu wake de wa nai',
            explanation: 'Build 分からない + というわけではない ("it is not that I do not understand").'
          },
          {
            englishPrompt: 'He is not a genius; he is merely a hard worker.',
            tiles: ['天才というより', '努力家に', '彼は', 'すぎない', 'ただの'],
            correctSentence: '彼は天才というよりただの努力家にすぎない',
            romaji: 'Kare wa tensai to iu yori tada no doryokuka ni suginai',
            explanation: 'Combine 天才というより ("rather than a genius") with ただの努力家にすぎない ("merely a hard worker").'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which sentence means "It is nothing more than a small mistake"?',
        audioText: 'それは小さなミスにすぎない。',
        options: [
          { label: 'それは小さなミスにすぎない。', isCorrect: true },
          { label: 'それは小さなミスというわけではない。', isCorrect: false },
          { label: 'それは小さなミスというものだ。', isCorrect: false }
        ],
        gentleTip: '〜にすぎない always minimizes or downplays something ("nothing more than...").'
      },
      {
        prompt: 'How do you say "Rather than tired, I am sleepy"?',
        audioText: '疲れているというより、眠い。',
        options: [
          { label: '疲れているというより、眠い。', isCorrect: true },
          { label: '疲れているわけではない、眠い。', isCorrect: false },
          { label: '疲れているにすぎない、眠い。', isCorrect: false }
        ],
        gentleTip: 'Use 〜というより when replacing one description with a more accurate one.'
      },
      {
        prompt: 'What nuance does 〜わけではない add?',
        audioText: '反対しているわけではない。',
        options: [
          { label: 'Gently denies an assumption or total conclusion', isCorrect: true },
          { label: 'Expresses strong regret over a past action', isCorrect: false },
          { label: 'Marks a formal ceremony', isCorrect: false }
        ],
        gentleTip: '〜わけではない clarifies "that is not necessarily what it means."'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 268: N1 Mastery: Inevitable Outcomes
  // =========================================================================
  {
    id: 'ch-268',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 268,
    title: 'N1 Mastery: Inevitable Outcomes',
    subtitle: 'Step into N1 territory with powerful expressions of necessity and certainty: 〜を余儀なくされる, 〜ざるを得ない, and 〜にほかならない.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'When There Is Only One Road Left',
        body: [
          'Welcome to N1 grammar! At this level, you learn how news anchors, authors, and leaders talk about situations where there is simply no other choice. Imagine a typhoon forcing an airline to cancel flights, or a company having no choice but to raise prices.',
          '〜を余儀なくされる means "to be forced into doing something" by outside circumstances—nobody wanted it, but reality left no room to refuse. It is very common in newspapers and formal reports.',
          '〜ざるを得ない is slightly more personal: "I cannot help but..." or "I have no choice but to..." And 〜にほかならない means "it is nothing other than..."—a bold, dramatic way to point straight at the true cause or essence of something.'
        ],
        comparison: {
          leftLabel: '〜を余儀なくされる (Forced by Circumstances)',
          leftText: '悪天候のため、イベントの中止を余儀なくされた。(Due to bad weather, we were forced to cancel the event.)',
          rightLabel: '〜ざるを得ない (No Other Choice)',
          rightText: '証拠がある以上、事実を認めざるを得ない。(Given the evidence, we have no choice but to admit the truth.)'
        },
        takeaway: 'Use 〜を余儀なくされる for external pressure in formal writing, 〜ざるを得ない for unavoidable actions, and 〜にほかならない to declare an undeniable truth.'
      },
      {
        kind: 'builder',
        heading: 'Building High-Level Inevitability',
        formula: '[Noun] + を余儀なくされる  |  [Verb ない-stem] + ざるを得ない  |  [Noun / Clause] + にほかならない',
        formulaMeaning: 'Be forced to A / Have no choice but to A / Be nothing other than A',
        whyItWorks: 'Watch out for する verbs with 〜ざるを得ない: instead of しざる, する becomes せざるを得ない! That classic N1 irregular form shows up everywhere.',
        examples: [
          {
            japanese: '建物の老朽化により、その歴史的な劇場は閉鎖を余儀なくされた。',
            romaji: 'Tatemono no rōkyūka ni yori, sono rekishiteki na gekijō wa heisa o yoginaku sareta.',
            english: 'Due to the aging of the building, that historic theater was forced to close.',
            breakdown: '閉鎖 (closure) + を余儀なくされた (was forced to undergo)'
          },
          {
            japanese: 'これ以上赤字が続けば、計画を見直さざるを得ない。',
            romaji: 'Kore ijō akaji ga tsuzukeba, keikaku o minaosa zaru o enai.',
            english: 'If the deficit continues any further, we will have no choice but to revise the plan.',
            breakdown: '見直さ (ない-stem of 見直す) + ざるを得ない (have no choice but to)'
          },
          {
            japanese: '彼女が成功したのは、長年のたゆまぬ努力の結果にほかならない。',
            romaji: 'Kanojo ga seikō shita no wa, naganen no tayumanu doryoku no kekka ni hoka naranai.',
            english: 'Her success is nothing other than the result of years of tireless effort.',
            breakdown: '努力の結果 (result of effort) + にほかならない (is nothing other than)'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Why News Reports Love 〜を余儀なくされる',
        tipTitle: 'Softening Blame by Pointing at Circumstances',
        body: [
          'In Japanese journalism and corporate announcements, nobody likes to sound impulsive. If a train line stops or a factory closes, saying "we decided to close" can sound cold. Using 〜を余儀なくされる ("was left with no alternative") shows that the decision was unavoidable despite everyone’s best efforts.',
          'Meanwhile, 〜にほかならない is the favorite tool of editorial writers. When they want to ring a bell and say "This problem is caused by X—and nothing else!", 〜にほかならない delivers that punch with elegance.'
        ],
        commonMistake: {
          wrong: '中止しざるを得ない。',
          right: '中止せざるを得ない。',
          why: 'The verb する is irregular before ざるを得ない: always change する to せざるを得ない!'
        }
      },
      {
        kind: 'reading',
        heading: 'News Brief: Adapting to a Changing Climate',
        title: '地域農業の新たな挑戦 (A New Challenge for Local Agriculture)',
        paragraphs: [
          {
            japanese: '近年、異常気象の影響で、多くの農家が従来の栽培方法の変更を余儀なくされている。夏の猛暑が続く地域では、これまでの品種を諦めざるを得ないケースも増えているという。',
            romaji: 'Kinnen, ijō kishō no eikyō de, ōku no nōka ga jūrai no saibai hōhō no henkō o yoginaku sarete iru. Natsu no mōsho ga tsudzuku chiiki de wa, kore made no hinshu o akirame zaru o enai kēsu mo fuete iru to iu.',
            english: 'In recent years, due to extreme weather, many farmers have been forced to change their traditional cultivation methods. In regions with persistent summer heatwaves, cases where they have no choice but to give up previous crop varieties are also increasing.'
          },
          {
            japanese: 'しかし、ピンチをチャンスに変えようと、暑さに強い新品種の開発に挑む若者たちも現れた。彼らの情熱こそ、日本の農業を未来へつなぐ希望にほかならない。',
            romaji: 'Shikashi, pinchi o chansu ni kaeyō to, atsusa ni tsuyoi shinhinshu no kaihatsu ni idomu wakamonotachi mo arawareta. Karera no jōnetsu koso, Nihon no nōgyō o mirai e tsunagu kibō ni hoka naranai.',
            english: 'However, young people have also emerged who challenge the development of heat-resistant varieties to turn crisis into opportunity. Their passion is nothing less than the hope that connects Japanese agriculture to the future.'
          }
        ],
        questions: [
          {
            question: 'Why are farmers changing their traditional cultivation methods?',
            options: [
              'Because extreme weather has forced them to.',
              'Because consumers stopped eating vegetables.',
              'Because the government banned traditional farming.'
            ],
            answer: 'Because extreme weather has forced them to.'
          },
          {
            question: 'What does the author call "nothing less than the hope for the future"?',
            options: [
              'The passion of the young people developing new varieties.',
              'The summer heatwaves.',
              'Importing more crops from abroad.'
            ],
            answer: 'The passion of the young people developing new varieties.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: N1 Inevitability',
        instructions: 'Choose the best expression to complete each formal sentence.',
        exercises: [
          {
            prompt: 'Using the irregular する form with "no choice but to":',
            sentenceWithBlank: '予算が大幅に削られたため、研究を中断（　　　）。',
            options: ['せざるを得ない', 'しざるを得ない', 'を余儀なくされた', 'にほかならない'],
            answer: 'せざるを得ない',
            explanation: '中断する becomes 中断せざるを得ない ("have no choice but to suspend").'
          },
          {
            prompt: 'Describing an unavoidable change forced by outside events:',
            sentenceWithBlank: '台風の上陸により、多くの住民が避難（　　　）。',
            options: ['を余儀なくされた', 'ざるを得ない', 'にほかならない', 'というわけではない'],
            answer: 'を余儀なくされた',
            explanation: '避難 (evacuation) is a noun followed by を余儀なくされた ("were forced to evacuate").'
          },
          {
            prompt: 'Pointing directly at the true cause:',
            sentenceWithBlank: 'この事故は、確認不足による人災（　　　）。',
            options: ['にほかならない', 'を余儀なくされた', 'ざるを得ない', 'にすぎない'],
            answer: 'にほかならない',
            explanation: '人災 (human-caused disaster) + にほかならない means "is nothing other than a human-caused disaster."'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Sentence Puzzle: Formal Statements',
        instructions: 'Order the tiles into a complete N1 sentence.',
        exercises: [
          {
            englishPrompt: 'Due to a sudden injury, the athlete was forced to retire.',
            tiles: ['突然のけがにより', '引退を', '余儀なくされた', 'その選手は'],
            correctSentence: '突然のけがによりその選手は引退を余儀なくされた',
            romaji: 'Totsuzen no kega ni yori sono senshu wa intai o yoginaku sareta',
            explanation: 'Start with the cause (突然のけがにより), then the subject (その選手は), and end with 引退を余儀なくされた.'
          },
          {
            englishPrompt: 'This victory is nothing other than the fruit of teamwork.',
            tiles: ['チームワークの', '今回の勝利は', 'にほかならない', '成果'],
            correctSentence: '今回の勝利はチームワークの成果にほかならない',
            romaji: 'Konkai no shōri wa chīmuwāku no seika ni hoka naranai',
            explanation: '今回の勝利は (this victory) + チームワークの成果にほかならない (is nothing other than the fruit of teamwork).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What is the correct form of する before ざるを得ない?',
        audioText: '計画を変更せざるを得ない。',
        options: [
          { label: 'せざるを得ない', isCorrect: true },
          { label: 'しざるを得ない', isCorrect: false },
          { label: 'すざるを得ない', isCorrect: false }
        ],
        gentleTip: 'Always remember: する → せざるを得ない!'
      },
      {
        prompt: 'Which expression best fits: "Due to the pandemic, the shop was forced to close"?',
        audioText: '店は閉店を余儀なくされた。',
        options: [
          { label: '閉店を余儀なくされた', isCorrect: true },
          { label: '閉店にほかならなかった', isCorrect: false },
          { label: '閉店にすぎなかった', isCorrect: false }
        ],
        gentleTip: '〜を余儀なくされる attaches to nouns like 閉店 (closing) or 中止 (cancellation).'
      },
      {
        prompt: 'What does 〜にほかならない mean?',
        audioText: 'それは愛にほかならない。',
        options: [
          { label: 'It is nothing other than / precisely...', isCorrect: true },
          { label: 'It is forced to happen', isCorrect: false },
          { label: 'It is hardly worth mentioning', isCorrect: false }
        ],
        gentleTip: '〜にほかならない emphasizes that X is the one and only true reason or identity.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 269: N1 Mastery: Sweeping Statements
  // =========================================================================
  {
    id: 'ch-269',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 269,
    title: 'N1 Mastery: Sweeping Statements',
    subtitle: 'Set universal rules and brush aside irrelevant details with 〜を問わず, 〜にかかわらず, 〜はともかく, and 〜いかんによらず.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Rules That Apply to Everyone, Everywhere',
        body: [
          'Imagine putting up a sign for a community marathon: "Anyone can join—no matter your age, gender, or experience!" In Japanese, N1 gives you crisp, authoritative ways to say "regardless of X."',
          '〜を問わず means "irrespective of," and it loves big categories like 年齢 (age), 性別 (gender), or 昼夜 (day and night). 〜にかかわらず works similarly ("regardless of") and can even pair with opposites like 好き嫌い (likes and dislikes) or 有無 (presence or absence).',
          'When you want to go even more formal—like in official contracts or laws—〜いかんによらず ("regardless of the nature/outcome of...") steps in. And for everyday conversation when you want to set one topic aside for now ("Setting aside the price, the taste is great!"), 〜はともかく is your trusty shortcut.'
        ],
        comparison: {
          leftLabel: '〜を問わず / 〜にかかわらず (No Exceptions)',
          leftText: '経験の有無を問わず、誰でも応募できる。(Regardless of experience, anyone can apply.)',
          rightLabel: '〜はともかく (Setting Aside for Now)',
          rightText: '結果はともかく、全力を尽くしたことが大切だ。(Setting aside the result, giving your all is what matters.)'
        },
        takeaway: 'Use 〜を問わず and 〜にかかわらず for inclusive rules, 〜いかんによらず for official policies, and 〜はともかく to push one detail aside and focus on what matters.'
      },
      {
        kind: 'builder',
        heading: 'Building Universal & "Setting Aside" Sentences',
        formula: '[Noun] + を問わず / にかかわらず / はともかく / のいかんによらず',
        formulaMeaning: 'Regardless of A / Setting aside A / Irrespective of whatever A may be',
        whyItWorks: 'Notice that 〜にかかわらず can also follow two contrasting verbs or adjectives (e.g., 高い安いにかかわらず "regardless of whether it is expensive or cheap"), while 〜いかんによらず often takes の after a noun (理由のいかんによらず).',
        examples: [
          {
            japanese: 'この公園は季節を問わず、多くの観光客でにぎわっている。',
            romaji: 'Kono kōen wa kisetsu o towazu, ōku no kankōkyaku de nigiwatte iru.',
            english: 'Regardless of the season, this park is bustling with many tourists.',
            breakdown: '季節 (season) + を問わず (regardless of) + にぎわっている'
          },
          {
            japanese: '天候にかかわらず、明日の試合は予定通り行われます。',
            romaji: 'Tenkō ni kakawarazu, ashita no shiai wa yoteidōri okonawaremasu.',
            english: 'Regardless of the weather, tomorrow’s match will be held as scheduled.',
            breakdown: '天候 (weather) + にかかわらず (regardless of) + 予定通り行われます'
          },
          {
            japanese: '値段はともかく、この店は雰囲気が最高だ。',
            romaji: 'Nedan wa tomokaku, kono mise wa fun’iki ga saikō da.',
            english: 'Setting aside the price, the atmosphere of this shop is the best.',
            breakdown: '値段 (price) + はともかく (setting aside) + 雰囲気が最高だ'
          },
          {
            japanese: '理由のいかんによらず、無断欠勤は認められません。',
            romaji: 'Riyū no ikan ni yorazu, mudan kekkin wa mitomeraremasen.',
            english: 'Regardless of the reason, unexcused absence is not permitted.',
            breakdown: '理由 (reason) + のいかんによらず (regardless of what it is) + 認められません'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Job Ads and Event Posters in Japan',
        tipTitle: 'Spot These Phrases Everywhere on Japanese Signs!',
        body: [
          'If you ever read a Japanese job posting or volunteer flyer, you will almost certainly spot 「年齢・性別・経験不問」 or 「経験を問わず歓迎します」 ("Welcoming applicants regardless of age, gender, or experience"). It is the standard, polite way to say everyone is welcome.',
          'Meanwhile, on ticket stubs and museum rules, you will see 「理由のいかんによらず、払い戻しはいたしません」 ("No refunds regardless of the reason"). Knowing these four expressions unlocks real-world Japanese signs immediately!'
        ],
        commonMistake: {
          wrong: '雨が降るを問わず、出発します。',
          right: '天候を問わず、出発します。',
          why: '〜を問わず attaches to nouns (like 天候, 年齢, 国籍), not plain verb clauses like 雨が降る.'
        }
      },
      {
        kind: 'dialogue',
        heading: 'Planning a Company Retreat',
        setting: 'Sato and Tanaka are organizing a team-building event for their office.',
        lines: [
          {
            speaker: 'Sato',
            japanese: '今度の社内イベント、部署を問わず全員に参加してほしいですね。',
            romaji: 'Kondo no shanai ibento, busho o towazu zen’in ni sanka shite hoshii desu ne.',
            english: 'For the upcoming company event, I want everyone to join regardless of department.'
          },
          {
            speaker: 'Tanaka',
            japanese: 'そうですね。役職にかかわらず、気軽に話せる場にしたいです。',
            romaji: 'Sō desu ne. Yakushoku ni kakawarazu, kigaru ni hanaseru ba ni shitai desu.',
            english: 'Yes. Regardless of job title, I want to make it a place where people can chat casually.'
          },
          {
            speaker: 'Sato',
            japanese: '予算はともかく、まずはみんなが楽しめる企画を考えましょう。',
            romaji: 'Yosan wa tomokaku, mazu wa minna ga tanoshimeru kikaku o kangaemashō.',
            english: 'Setting aside the budget for now, let us first think of a plan everyone can enjoy.'
          },
          {
            speaker: 'Tanaka',
            japanese: '賛成です。ただ、参加の有無にかかわらず、金曜日までに返事をもらう必要がありますね。',
            romaji: 'Sansei desu. Tada, sanka no umu ni kakawarazu, kin’yōbi made ni henji o morau hitsuyō ga arimasu ne.',
            english: 'Agreed. Though whether they attend or not, we need their reply by Friday.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Universal Rules & Priorities',
        instructions: 'Choose the best N1 expression for each sentence.',
        exercises: [
          {
            prompt: 'Welcoming everyone regardless of nationality:',
            sentenceWithBlank: 'このボランティアは、国籍（　　　）誰でも参加できます。',
            options: ['を問わず', 'はともかく', 'ばかりに', 'にほかならず'],
            answer: 'を問わず',
            explanation: '国籍を問わず means "regardless of nationality"—a classic noun + を問わず pair.'
          },
          {
            prompt: 'Setting one concern aside to focus on another:',
            sentenceWithBlank: '勝敗（　　　）、最後まで諦めずに戦った選手たちに拍手を送りたい。',
            options: ['はともかく', 'のいかんによらず', 'を余儀なくされ', 'ざるを得ず'],
            answer: 'はともかく',
            explanation: '勝敗はともかく means "setting aside win or loss," shifting focus to their effort.'
          },
          {
            prompt: 'Strict official rule regardless of the reason:',
            sentenceWithBlank: '事情（　　　）、締め切り後の提出は受理できません。',
            options: ['のいかんによらず', 'はともかく', 'のわりに', 'にしては'],
            answer: 'のいかんによらず',
            explanation: '事情のいかんによらず is the formal, legalistic way to say "regardless of the circumstances."'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Sentence Puzzle: Clear Policies',
        instructions: 'Arrange the tiles into a natural sentence.',
        exercises: [
          {
            englishPrompt: 'Regardless of whether you like it or not, you have to do this job.',
            tiles: ['好き嫌いに', 'この仕事は', 'やらなければならない', 'かかわらず'],
            correctSentence: '好き嫌いにかかわらずこの仕事はやらなければならない',
            romaji: 'Sukikirai ni kakawarazu kono shigoto wa yaranakereba naranai',
            explanation: '好き嫌いにかかわらず ("regardless of likes or dislikes") introduces the rule, followed by この仕事はやらなければならない.'
          },
          {
            englishPrompt: 'Setting aside whether it is true, that story is interesting.',
            tiles: ['本当かどうかは', 'その話は', 'ともかく', 'おもしろい'],
            correctSentence: '本当かどうかはともかくその話はおもしろい',
            romaji: 'Hontō ka dō ka wa tomokaku sono hanashi wa omoshiroi',
            explanation: 'Attach はともかく to the question clause 本当かどうか, then state その話はおもしろい.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which expression is most common on job postings for "regardless of age or gender"?',
        audioText: '年齢や性別を問わず応募できます。',
        options: [
          { label: '年齢や性別を問わず', isCorrect: true },
          { label: '年齢や性別はともかく', isCorrect: false },
          { label: '年齢や性別ばかりに', isCorrect: false }
        ],
        gentleTip: '〜を問わず is the standard, crisp way to say "regardless of (category)."'
      },
      {
        prompt: 'What does 値段はともかく mean?',
        audioText: '値段はともかく、品質は最高だ。',
        options: [
          { label: 'Setting aside the price (for now)', isCorrect: true },
          { label: 'Because the price is too high', isCorrect: false },
          { label: 'Compared to the price', isCorrect: false }
        ],
        gentleTip: '〜はともかく pushes one detail aside so you can focus on the main point.'
      },
      {
        prompt: 'Which pattern is the most formal/official for "regardless of the reason"?',
        audioText: '理由のいかんによらず、返品はできません。',
        options: [
          { label: '理由のいかんによらず', isCorrect: true },
          { label: '理由のわりに', isCorrect: false },
          { label: '理由にしては', isCorrect: false }
        ],
        gentleTip: '〜のいかんによらず is the heavyweight formal expression found in rules and contracts.'
      }
    ]
  },
  // =========================================================================
  // CHAPTER 270: N1 Mastery: Literary & Formal Transitions
  // =========================================================================
  {
    id: 'ch-270',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 270,
    title: 'N1 Mastery: Literary & Formal Transitions',
    subtitle: 'Turn the corner gracefully in essays and stories using 〜ながらも, 〜つつも, 〜ものの, and 〜と思いきや.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'The Art of Saying "Although" with Style',
        body: [
          'In beginner Japanese, you learned けれど and が to say "but." At the N1 level, however, writers and speakers use much richer transitions that carry mood, inner conflict, or a sudden plot twist!',
          '〜ながらも and 〜つつも both mean "even though" or "while," and they often show a tug-of-war inside someone’s heart—like knowing you should go to bed early, yet still scrolling on your phone! 〜ながらも can also attach to nouns and adjectives (like 狭いながらも "though small, it is cozy").',
          '〜ものの means "although it is true that..." and admits a fact before adding a "however." And 〜と思いきや is the ultimate plot-twist marker: "Just when everyone thought A was true, surprise—B happened instead!"'
        ],
        comparison: {
          leftLabel: '〜つつも (Inner Conflict)',
          leftText: '体に悪いと知りつつも、夜食をやめられない。(Even while knowing it is bad for my health, I cannot quit late-night snacks.)',
          rightLabel: '〜と思いきや (Unexpected Twist)',
          rightText: 'これで終わったと思いきや、本当の戦いはこれからだった。(Just when we thought it was over, the real battle had just begun.)'
        },
        takeaway: 'Use 〜ながらも for gentle contrasts with nouns/adjectives/verbs, 〜つつも for actions done despite knowing better, 〜ものの for formal concessions, and 〜と思いきや for plot twists.'
      },
      {
        kind: 'builder',
        heading: 'Connecting Literary Transitions',
        formula: '[Verb ます-stem / Adj / Noun] + ながらも  |  [Verb ます-stem] + つつも  |  [Plain Form] + ものの  |  [Plain Form] + と思いきや',
        formulaMeaning: 'Although A, B / Even while doing A, B / Although A is true, B / Just when you thought A, surprisingly B',
        whyItWorks: 'Remember that 〜つつも only attaches to the ます-stem of verbs (e.g., 知りつつも, 思いながらも), whereas 〜ながらも is super flexible and works with adjectives and nouns too (e.g., 残念ながらも, 子どもながらも).',
        examples: [
          {
            japanese: '古いながらも、この家は手入れが行き届いていて心地よい。',
            romaji: 'Furui nagara mo, kono ie wa teire ga ikitodoite ite kokochiyoi.',
            english: 'Although it is old, this house is well maintained and comfortable.',
            breakdown: '古い (old) + ながらも (although) + 心地よい'
          },
          {
            japanese: '早く寝なければならないと思いつつも、つい本を読み続けてしまった。',
            romaji: 'Hayaku nenakereba naranai to omoitsutsu mo, tsui hon o yomitsuzukete shimatta.',
            english: 'Even while thinking I must go to bed early, I ended up keeping on reading.',
            breakdown: '思い (ます-stem of 思う) + つつも (even while) + 読み続けてしまった'
          },
          {
            japanese: '春になったものの、朝晩はまだ冷え込む日が続いている。',
            romaji: 'Haru ni natta mono no, asaban wa mada hiekomu hi ga tsuzuite iru.',
            english: 'Although spring has arrived, mornings and evenings are still chilly.',
            breakdown: '春になった (spring arrived) + ものの (although) + まだ冷え込む'
          },
          {
            japanese: '今日は空いていると思いきや、店の前には長い行列ができていた。',
            romaji: 'Kyō wa suite iru to omoikiya, mise no mae ni wa nagai gyōretsu ga dekite ita.',
            english: 'Just when I thought it would be empty today, there was a long line in front of the shop.',
            breakdown: '空いている (is empty) + と思いきや (contrary to expectation) + 長い行列ができていた'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Humble Pride with 〜ながらも',
        tipTitle: 'A Classic Japanese Expression for Your Own Home or Gift',
        body: [
          'In Japanese culture, people often downplay what belongs to them while still expressing warmth. A famous phrase you will hear in novels and polite conversation is 「狭いながらも楽しい我が家」 ("Though small, it is our happy home").',
          'Using 〜ながらも lets you acknowledge a flaw honestly—small, old, or simple—without sounding negative. It gently turns the spotlight onto the positive part that follows!'
        ],
        commonMistake: {
          wrong: '高いつつも、買ってしまった。',
          right: '高いながらも、買ってしまった。 (or 高いと知りつつも、買ってしまった。)',
          why: '〜つつも can only attach to a verb ます-stem, never directly to an い-adjective like 高い.'
        }
      },
      {
        kind: 'reading',
        heading: 'Short Story: The Mystery Café',
        title: '角の喫茶店 (The Café on the Corner)',
        paragraphs: [
          {
            japanese: '駅前の古い商店街を歩いていると、小さな喫茶店が目に入った。外から見ると暗くて営業しているのか怪しいと思いきや、扉を開けると中は温かい光で満ちていた。',
            romaji: 'Ekimae no furui shōtengai o aruite iru to, chiisana kissaten ga me ni haitta. Soto kara miru to kurakute eigyō shite iru no ka ayashii to omoikiya, tobira o akeru to naka wa atatakai hikari de michite ita.',
            english: 'As I walked through the old shopping street in front of the station, a small café caught my eye. Just when I thought from the outside that it looked dark and maybe not even open, when I opened the door, the inside was filled with warm light.'
          },
          {
            japanese: '小さな店ながらも、棚には世界中から集められたコーヒー豆がずらりと並んでいる。私は「今日はカフェインを控えよう」と思いつつも、香りに誘われて一杯注文してしまった。',
            romaji: 'Chiisana mise nagara mo, tana ni wa sekaijū kara atsumerareta kōhī mame ga zurari to narande iru. Watashi wa "kyō wa kafein o hikaeyō" to omoitsutsu mo, kaori ni sasowarete ippai chūmon shite shimatta.',
            english: 'Although it was a small shop, coffee beans collected from all over the world lined the shelves. Even while thinking "I should cut back on caffeine today," I was drawn in by the aroma and ordered a cup.'
          },
          {
            japanese: '一口飲んだ瞬間、苦味があるものの、後味は驚くほどすっきりしていた。また一つ、お気に入りの場所が増えたようだ。',
            romaji: 'Hitokuchi nonda shunkan, nigami ga aru mono no, atoaji wa odoroku hodo sukkiri shite ita. Mata hitotsu, okiniiri no basho ga fueta yō da.',
            english: 'The moment I took a sip, although there was a hint of bitterness, the aftertaste was surprisingly crisp. It seems I have found one more favorite place.'
          }
        ],
        questions: [
          {
            question: 'What surprised the narrator when opening the café door?',
            options: [
              'Even though it looked dark outside, it was filled with warm light inside.',
              'The café was completely empty and closed.',
              'The shop only sold tea and no coffee.'
            ],
            answer: 'Even though it looked dark outside, it was filled with warm light inside.'
          },
          {
            question: 'Why did the narrator order coffee despite wanting to cut back on caffeine?',
            options: [
              'They were drawn in by the wonderful aroma.',
              'The owner forced them to buy a cup.',
              'It was free for first-time visitors.'
            ],
            answer: 'They were drawn in by the wonderful aroma.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Literary Transitions',
        instructions: 'Choose the transition that best fits each sentence.',
        exercises: [
          {
            prompt: 'Describing a pleasant surprise that overturns your guess:',
            sentenceWithBlank: '難しい試験だから不合格だ（　　　）、見事に合格していた。',
            options: ['と思いきや', 'つつも', 'ものの', 'ながらも'],
            answer: 'と思いきや',
            explanation: 'Expecting failure only to pass with flying colors is a classic plot twist for と思いきや.'
          },
          {
            prompt: 'Attaching "although" directly to an い-adjective:',
            sentenceWithBlank: '少ない（　　　）、毎月少しずつ貯金を続けている。',
            options: ['ながらも', 'つつも', 'と思いきや', 'にほかならず'],
            answer: 'ながらも',
            explanation: '少ないながらも ("though it is a small amount") works smoothly with い-adjectives.'
          },
          {
            prompt: 'Inner conflict while knowing better:',
            sentenceWithBlank: '無駄遣いはやめようと思い（　　　）、セールを見ると買ってしまう。',
            options: ['つつも', 'ものの', 'と思いきや', 'にすぎず'],
            answer: 'つつも',
            explanation: '思いつつも ("even while thinking...") captures the tug-of-war between intention and action.'
          },
          {
            prompt: 'Admitting a fact in a formal sentence before a "however":',
            sentenceWithBlank: '新しいパソコンを買った（　　　）、まだ使い方に慣れていない。',
            options: ['ものの', 'つつも', 'ながらも', 'ばかりに'],
            answer: 'ものの',
            explanation: '買ったものの ("although I bought it...") sets up the contrast that you are not used to it yet.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Sentence Puzzle: Plot Twists & Contrasts',
        instructions: 'Arrange the tiles into a smooth Japanese sentence.',
        exercises: [
          {
            englishPrompt: 'Although he is young, he has a very calm personality.',
            tiles: ['彼は', 'とても', '若いながらも', '落ち着いた性格だ'],
            correctSentence: '彼は若いながらもとても落ち着いた性格だ',
            romaji: 'Kare wa wakai nagara mo totemo ochitsuita seikaku da',
            explanation: '彼は (he) + 若いながらも (although young) + とても落ち着いた性格だ (has a very calm personality).'
          },
          {
            englishPrompt: 'Just when I thought it would rain, the sun came out.',
            tiles: ['雨が降る', '太陽が', 'と思いきや', '顔を出した'],
            correctSentence: '雨が降ると思いきや太陽が顔を出した',
            romaji: 'Ame ga furu to omoikiya taiyō ga kao o dashita',
            explanation: '雨が降ると思いきや ("just when I thought it would rain") is followed by the surprising result.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which pattern is best for a sudden plot twist ("Just when I thought X, surprisingly Y")?',
        audioText: '負けたと思いきや、逆転勝ちした。',
        options: [
          { label: '〜と思いきや', isCorrect: true },
          { label: '〜ものの', isCorrect: false },
          { label: '〜つつも', isCorrect: false }
        ],
        gentleTip: '〜と思いきや literally means "contrary to what one thought!"'
      },
      {
        prompt: 'Which expression can attach directly to an adjective like 小さい or 少ない?',
        audioText: '小さいながらも立派な店だ。',
        options: [
          { label: '〜ながらも', isCorrect: true },
          { label: '〜つつも', isCorrect: false },
          { label: '〜ざるの', isCorrect: false }
        ],
        gentleTip: '〜ながらも works with verbs, adjectives, and nouns; 〜つつも only works with verb ます-stems.'
      },
      {
        prompt: 'What does 謝りつつも mean?',
        audioText: '彼は謝りつつも、納得していない様子だった。',
        options: [
          { label: 'Even while apologizing', isCorrect: true },
          { label: 'Just when he apologized', isCorrect: false },
          { label: 'Because he apologized', isCorrect: false }
        ],
        gentleTip: '〜つつも shows doing action A while simultaneously feeling or doing contrasting B.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 271: N1 Mastery: High-Level Emphasis
  // =========================================================================
  {
    id: 'ch-271',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 271,
    title: 'N1 Mastery: High-Level Emphasis',
    subtitle: 'Add dramatic weight and exclusivity with 〜たりとも, 〜すら, 〜だに, and 〜ならでは.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Zooming In on the Smallest Drop—or the Most Special Spark',
        body: [
          'Imagine wanting to say "Do not waste even a single second!" or "I never even dreamed of winning!" At the N1 level, Japanese gives you laser-focused emphasis words that make listeners stop and pay attention.',
          '〜たりとも pairs with the smallest number—like 一秒 (one second) or 一円 (one yen)—followed by a negative verb to mean "not even one tiny bit!" 〜すら means "even," similar to さえ, and shows that even an extreme example is true (like "He cannot even write his own name, let alone an essay!").',
          '〜だに goes straight to the mind and senses: "even imagining it" (想像だにしない) or "even thinking about it" (考えるだに恐ろしい). Finally, 〜ならでは flips the mood to admiration: "unique to..." or "something only X can offer!"'
        ],
        comparison: {
          leftLabel: '〜たりとも (Not Even One Unit)',
          leftText: '一分一秒たりとも無駄にできない。(We cannot waste even a single minute or second.)',
          rightLabel: '〜ならでは (Uniquely Possible Because of X)',
          rightText: '京都ならではの伝統的なおもてなし。(Traditional hospitality unique to Kyoto.)'
        },
        takeaway: 'Use 〜たりとも for "not even one (unit)," 〜すら for "even (extreme example)," 〜だに for mental verbs ("even imagine"), and 〜ならでは for "unique to."'
      },
      {
        kind: 'builder',
        heading: 'How to Frame N1 Emphasis',
        formula: '[1 + Counter] + たりとも〜ない  |  [Noun] + すら  |  [Verb Dict. / Noun] + だに〜ない  |  [Noun] + ならではの + [Noun]',
        formulaMeaning: 'Not even one A / Even A / Not even (think/dream) of A / Unique to A',
        whyItWorks: 'Notice the fixed partnerships: 〜たりとも almost always teams up with "one" (一〜) + negative, and 〜だに loves mental verbs like 想像する (imagine), 夢見る (dream), or 考える (think).',
        examples: [
          {
            japanese: 'この実験は一瞬たりとも気が抜けない。',
            romaji: 'Kono jikken wa isshun tari tomo ki ga nukenai.',
            english: 'In this experiment, we cannot let our guard down for even a single instant.',
            breakdown: '一瞬 (one instant) + たりとも (not even) + 気が抜けない'
          },
          {
            japanese: '忙しすぎて、昼ご飯を食べる時間すらない。',
            romaji: 'Isogashisugite, hirugohan o taberu jikan sura nai.',
            english: 'I am so busy that I do not even have time to eat lunch.',
            breakdown: '食べる時間 (time to eat) + すら (even) + ない'
          },
          {
            japanese: 'まさか自分が優勝するとは、夢だに思わなかった。',
            romaji: 'Masaka jibun ga yūshō suru to wa, yume dani omowanakatta.',
            english: 'I never even dreamed that I would win the championship.',
            breakdown: '夢 (dream) + だに (even) + 思わなかった'
          },
          {
            japanese: 'これは長年の経験を持つ職人ならではの技だ。',
            romaji: 'Kore wa naganen no keiken o motsu shokunin nara de wa no waza da.',
            english: 'This is a skill unique to a craftsperson with many years of experience.',
            breakdown: '職人 (craftsperson) + ならではの (unique to) + 技 (skill)'
          }
        ]
      },
      {
        kind: 'culture',
        heading: '〜ならでは in Travel Brochures & Menus',
        tipTitle: 'A Positive Phrase You Will Love Seeing Around Japan',
        body: [
          'Whenever you travel in Japan, keep an eye out for 〜ならでは on restaurant menus and travel posters. Phrases like 「秋ならではの味覚」 ("flavors unique to autumn") or 「地元ならではの隠れた名店」 ("a hidden gem known only to locals") are everywhere!',
          'Unlike 〜しか〜ない ("only," which can feel limiting), 〜ならでは is 100% celebratory. It praises the special charm that only that person, season, or place can create.'
        ],
        commonMistake: {
          wrong: '十日たりとも遅れてはいけない。',
          right: '一日たりとも遅れてはいけない。',
          why: '〜たりとも is used with the smallest single unit (like 一日 "one day", 一秒 "one second", 一歩 "one step"), not larger numbers like 十日.'
        }
      },
      {
        kind: 'dialogue',
        heading: 'Behind the Scenes at a Traditional Inn',
        setting: 'A travel writer is interviewing the owner of a historic ryokan in Kanazawa.',
        lines: [
          {
            speaker: 'Writer',
            japanese: 'この旅館は、古い建物ならではの温かみがありますね。',
            romaji: 'Kono ryokan wa, furui tatemono nara de wa no atatakami ga arimasu ne.',
            english: 'This inn has a warmth unique to historic buildings.'
          },
          {
            speaker: 'Owner',
            japanese: 'ありがとうございます。お客様に快適に過ごしていただくため、一瞬たりとも気を抜かずに掃除や手入れをしています。',
            romaji: 'Arigatō gozaimasu. Okyakusama ni kaiteki ni sugoshite itadaku tame, isshun tari tomo ki o nukazu ni sōji ya teire o shite imasu.',
            english: 'Thank you. So our guests can stay comfortably, we clean and maintain it without letting our guard down for even a single moment.'
          },
          {
            speaker: 'Writer',
            japanese: '若い頃は、自分がこの宿を継ぐとは想像だにしなかったとお聞きしました。',
            romaji: 'Wakai koro wa, jibun ga kono yado o tsugu to wa sōzō dani shinakatta to okiki shimashita.',
            english: 'I heard that when you were young, you never even imagined you would inherit this inn.'
          },
          {
            speaker: 'Owner',
            japanese: 'ええ。当時は家業を継ぐことすら考えていませんでしたが、今は誇りに思っています。',
            romaji: 'Ee. Tōji wa kagyō o tsugu koto sura kangaete imasen deshita ga, ima wa hokori ni omotte imasu.',
            english: 'Yes. Back then I did not even consider taking over the family business, but now I am proud of it.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Sharp N1 Emphasis',
        instructions: 'Select the emphasis pattern that completes each sentence naturally.',
        exercises: [
          {
            prompt: 'Emphasizing "not even a single drop":',
            sentenceWithBlank: '砂漠を歩くときは、一滴（　　　）水を無駄にできない。',
            options: ['たりとも', 'ならでは', 'だに', 'すら'],
            answer: 'たりとも',
            explanation: '一滴 (one drop) + たりとも + 無駄にできない means "cannot waste even a single drop."'
          },
          {
            prompt: 'Praising something uniquely possible because of live theater:',
            sentenceWithBlank: '会場が一体となって盛り上がるのは、生演奏（　　　）魅力だ。',
            options: ['ならではの', 'たりともの', 'だにの', 'すらの'],
            answer: 'ならではの',
            explanation: '生演奏ならではの魅力 means "the charm unique to live music."'
          },
          {
            prompt: 'Used with a mental verb ("never even imagined"):',
            sentenceWithBlank: 'こんな大地震が起きるとは、想像（　　　）しなかった。',
            options: ['だに', 'ならでは', 'たりとも', 'ばかりに'],
            answer: 'だに',
            explanation: '想像だにしなかった is a classic set phrase meaning "never even imagined."'
          },
          {
            prompt: 'Highlighting an extreme example ("even a child knows"):',
            sentenceWithBlank: 'そんな簡単なことは、小さな子ども（　　　）知っている。',
            options: ['すら', 'たりとも', 'だに', 'ならでは'],
            answer: 'すら',
            explanation: '小さな子どもすら ("even a small child") emphasizes how obvious the fact is.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Sentence Puzzle: Dramatic Weight',
        instructions: 'Put the tiles in order to form a natural N1 sentence.',
        exercises: [
          {
            englishPrompt: 'We cannot waste even a single yen of the budget.',
            tiles: ['予算は', '無駄に', 'たりとも', 'できない', '一円'],
            correctSentence: '予算は一円たりとも無駄にできない',
            romaji: 'Yosan wa ichien tari tomo muda ni dekinai',
            explanation: '予算は (as for the budget) + 一円たりとも (not even one yen) + 無駄にできない (cannot waste).'
          },
          {
            englishPrompt: 'This is a dish unique to a port town.',
            tiles: ['港町', 'の', 'これは', '料理だ', 'ならでは'],
            correctSentence: 'これは港町ならではの料理だ',
            romaji: 'Kore wa minatomachi nara de wa no ryōri da',
            explanation: '港町ならではの料理 ("a dish unique to a port town") connects smoothly with の.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which expression completes 一秒（　　）遅れてはいけない?',
        audioText: '一秒たりとも遅れてはいけない。',
        options: [
          { label: 'たりとも', isCorrect: true },
          { label: 'ならでは', isCorrect: false },
          { label: 'だに', isCorrect: false }
        ],
        gentleTip: 'One unit (一秒, 一円, 一人) + たりとも + negative verb = "not even one!"'
      },
      {
        prompt: 'What does 春ならではの景色 mean?',
        audioText: '春ならではの景色を楽しもう。',
        options: [
          { label: 'Scenery unique to spring', isCorrect: true },
          { label: 'Even in spring there is no scenery', isCorrect: false },
          { label: 'Scenery that is not spring', isCorrect: false }
        ],
        gentleTip: '〜ならではの celebrates qualities that belong exclusively to X.'
      },
      {
        prompt: 'Which verb pairs most naturally with 〜だに?',
        audioText: '想像だにしなかった。',
        options: [
          { label: '想像する / 考える (mental verbs)', isCorrect: true },
          { label: '走る / 泳ぐ (physical actions)', isCorrect: false },
          { label: '買う / 売る (shopping verbs)', isCorrect: false }
        ],
        gentleTip: '〜だに is used with mental/sensory verbs like 想像だにしない or 考えるだに恐ろしい.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 272: N1 Kanji & Formal Vocabulary 3: Science, Environment & Tech
  // =========================================================================
  {
    id: 'ch-272',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 272,
    title: 'N1 Kanji & Formal Vocabulary 3: Science, Environment & Tech',
    subtitle: 'Read news articles on climate, energy, and innovation with confidence by mastering 温暖化, 資源, 再生, 開発, 革新, 検証, and 分析.',
    tag: 'Kanji',
    pages: [
      {
        kind: 'concept',
        heading: 'The Vocabulary of Tomorrow’s Headlines',
        body: [
          'Open any Japanese newspaper, tech blog, or N1 reading passage today, and you will see two-kanji compounds about the planet and technology right away. At first they can look intimidating, but every single one is built from simple building blocks you already recognize!',
          'Take 温暖化 (おんだんか, global warming): 温 (warm) + 暖 (warm) + 化 (-ization). Or 再生 (さいせい, regeneration/recycling): 再 (again) + 生 (life/birth). When you see 再生可能エネルギー, you can immediately read it as "renewable energy"!',
          'Similarly, tech and research words follow clear logic: 開発 (かいはつ) is opening up and developing something new, 革新 (かくしん) is a sweeping innovation, 検証 (けんしょう) is testing and verifying whether a claim holds up, and 分析 (ぶんせき) is breaking data apart to analyze it.'
        ],
        comparison: {
          leftLabel: '開発 (Development)',
          leftText: '新しいアプリや技術を一から作り上げること。(Building a new app or technology from the ground up.)',
          rightLabel: '革新 (Innovation)',
          rightText: 'これまでの常識を大きく変える新しい仕組み。(A breakthrough that transforms old ways of doing things.)'
        },
        takeaway: 'Break long science and tech compounds into two-kanji pieces—each kanji tells a clear story!'
      },
      {
        kind: 'items',
        heading: '7 Essential Science, Environment & Tech Words',
        intro: 'Study the kanji meanings, readings, and how these words appear in real Japanese articles.',
        itemType: 'kanji',
        items: [
          {
            id: 'n1-sci-1',
            japanese: '温暖化',
            romaji: 'ondanka',
            english: 'global warming',
            whyAndHow: '温 (warm) + 暖 (mild/warm) + 化 (change into). Almost always seen in 地球温暖化 (global warming).',
            audioText: '地球温暖化'
          },
          {
            id: 'n1-sci-2',
            japanese: '資源',
            romaji: 'shigen',
            english: 'resources',
            whyAndHow: '資 (assets/materials) + 源 (source/origin). Think of natural resources (天然資源) or human resources (人的資源).',
            audioText: '資源'
          },
          {
            id: 'n1-sci-3',
            japanese: '再生',
            romaji: 'saisei',
            english: 'regeneration / recycling / playback',
            whyAndHow: '再 (again) + 生 (life). Used for 再生可能エネルギー (renewable energy), 再生紙 (recycled paper), and even video playback!',
            audioText: '再生'
          },
          {
            id: 'n1-sci-4',
            japanese: '開発',
            romaji: 'kaihatsu',
            english: 'development / R&D',
            whyAndHow: '開 (open) + 発 (emit/start). Used for software development (ソフト開発) or urban development (都市開発).',
            audioText: '開発'
          },
          {
            id: 'n1-sci-5',
            japanese: '革新',
            romaji: 'kakushin',
            english: 'innovation / reform',
            whyAndHow: '革 (leather/change) + 新 (new). 技術革新 means technological innovation—a favorite phrase in business news.',
            audioText: '革新'
          },
          {
            id: 'n1-sci-6',
            japanese: '検証',
            romaji: 'kenshō',
            english: 'verification / inspection / testing',
            whyAndHow: '検 (examine) + 証 (proof). Scientists and journalists 検証する to check whether a theory or fact is truly accurate.',
            audioText: '検証'
          },
          {
            id: 'n1-sci-7',
            japanese: '分析',
            romaji: 'bunseki',
            english: 'analysis',
            whyAndHow: '分 (divide) + 析 (split/analyze). To analyze data (データを分析する) by splitting it into clear parts.',
            audioText: '分析'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Seeing Them in Action in News Sentences',
        formula: '[Topic] + の + [Kanji Compound] + を進める / を行う',
        formulaMeaning: 'Advance / conduct (research, analysis, development, verification)',
        whyItWorks: 'In formal writing, these nouns love pairing with verbs like 進める (advance), 行う (conduct), and 目指す (aim for), or simply turning into verbs with する.',
        examples: [
          {
            japanese: '地球温暖化を防ぐため、再生可能エネルギーの開発が進められている。',
            romaji: 'Chikyū ondanka o fusegu tame, saisei kanō enerugī no kaihatsu ga susumerarete iru.',
            english: 'To prevent global warming, the development of renewable energy is being advanced.',
            breakdown: '地球温暖化 (global warming) + 再生可能エネルギー (renewable energy) + 開発 (development)'
          },
          {
            japanese: '限られた資源を大切にし、リサイクルを徹底すべきだ。',
            romaji: 'Kagirareta shigen o taisetsu ni shi, risaikuru o tettei subeki da.',
            english: 'We should value limited resources and carry out recycling thoroughly.',
            breakdown: '限られた資源 (limited resources) + 大切にする'
          },
          {
            japanese: '最新のデータを分析し、仮説が正しいかどうか検証した。',
            romaji: 'Saishin no dēta o bunseki shi, kasetsu ga tadashii ka dō ka kenshō shita.',
            english: 'We analyzed the latest data and verified whether the hypothesis was correct.',
            breakdown: 'データを分析し (analyzed data) + 検証した (verified)'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Tech & Environment Column',
        title: '技術革新と持続可能な社会 (Technological Innovation and a Sustainable Society)',
        paragraphs: [
          {
            japanese: '地球温暖化が深刻化するなか、化石燃料に頼らない社会の実現が急がれている。太陽光や風力などの再生可能エネルギーは、限られた資源を守るための切り札として期待されている。',
            romaji: 'Chikyū ondanka ga shinkokuka suru naka, kasei nenryō ni tayoranai shakai no jitsugen ga isogarete iru. Taiyōkō ya fūryoku nado no saisei kanō enerugī wa, kagirareta shigen o mamoru tame no kirifuda to shite kitai sarete iru.',
            english: 'As global warming grows more serious, creating a society that does not rely on fossil fuels is an urgent priority. Renewable energy such as solar and wind power is expected to be a trump card for protecting limited resources.'
          },
          {
            japanese: '一方で、発電コストや天候による変動など、解決すべき課題も残る。研究者たちは膨大な気象データを分析し、効率を高めるための技術開発と効果の検証を日々続けている。こうした地道な努力こそが、未来を変える技術革新につながるのだ。',
            romaji: 'Ippō de, hatsuden kosuto ya tenkō ni yoru hendō nado, kaiketsu subeki kadai mo nokoru. Kenkyūshatachi wa bōdai na kishō dēta o bunseki shi, kōritsu o takameru tame no gijutsu kaihatsu to kōka no kenshō o hibi tsuzukete iru. Kō shita jimichi na doryoku koso ga, mirai o kaeru gijutsu kakushin ni tsunagaru no da.',
            english: 'On the other hand, issues to solve remain, such as power generation costs and weather-driven fluctuations. Researchers analyze vast weather data and continue technology development and verification of effects every day. These steady efforts are what lead to technological innovation that changes the future.'
          }
        ],
        questions: [
          {
            question: 'What is expected to be a trump card for protecting limited resources?',
            options: [
              'Renewable energy such as solar and wind power.',
              'Increasing the use of fossil fuels.',
              'Stopping all weather research.'
            ],
            answer: 'Renewable energy such as solar and wind power.'
          },
          {
            question: 'What do researchers do every day to improve efficiency?',
            options: [
              'Analyze vast weather data, develop technology, and verify its effects.',
              'Wait for the weather to stop changing.',
              'Avoid using any computers.'
            ],
            answer: 'Analyze vast weather data, develop technology, and verify its effects.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Match the Formal Term',
        instructions: 'Choose the kanji compound that fits the context.',
        exercises: [
          {
            prompt: 'Breaking down survey results to find patterns:',
            sentenceWithBlank: 'アンケートの結果を詳しく（　　　）したところ、意外な傾向が見えてきた。',
            options: ['分析', '温暖化', '資源', '再生'],
            answer: '分析',
            explanation: '分析 (analysis) is used when examining survey or numerical data in detail.'
          },
          {
            prompt: 'Testing whether a new medicine actually works:',
            sentenceWithBlank: '新しい薬の安全性を（　　　）するために、追加の実験が行われた。',
            options: ['検証', '温暖化', '資源', '革新'],
            answer: '検証',
            explanation: '検証 (verification/testing) checks whether safety or a claim is proven.'
          },
          {
            prompt: 'Natural materials like water, oil, and minerals:',
            sentenceWithBlank: '日本はエネルギー（　　　）の多くを海外からの輸入に頼っている。',
            options: ['資源', '分析', '検証', '革新'],
            answer: '資源',
            explanation: 'エネルギー資源 means "energy resources."'
          },
          {
            prompt: 'Breakthroughs in technology:',
            sentenceWithBlank: 'AIの登場は、私たちの働き方に大きな（　　　）をもたらした。',
            options: ['革新', '温暖化', '資源', '検証'],
            answer: '革新',
            explanation: '革新 (innovation) describes a major breakthrough that transforms how we work.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Sentence Puzzle: Science & Tech',
        instructions: 'Arrange the tiles into a natural formal sentence.',
        exercises: [
          {
            englishPrompt: 'We are advancing the development of new technology.',
            tiles: ['新しい技術の', '進めている', '開発を', '私たちは'],
            correctSentence: '私たちは新しい技術の開発を進めている',
            romaji: 'Watashitachi wa atarashii gijutsu no kaihatsu o susumete iru',
            explanation: '私たちは (we) + 新しい技術の開発を (development of new technology) + 進めている (are advancing).'
          },
          {
            englishPrompt: 'To stop global warming, we must save resources.',
            tiles: ['温暖化を', '資源を', '止めるために', '節約しよう'],
            correctSentence: '温暖化を止めるために資源を節約しよう',
            romaji: 'Ondanka o tomeru tame ni shigen o setsuyaku shiyō',
            explanation: '温暖化を止めるために ("to stop global warming") sets the purpose for 資源を節約しよう.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What is the reading of 資源?',
        audioText: '資源を大切にする。',
        options: [
          { label: 'しげん (shigen)', isCorrect: true },
          { label: 'しざい (shizai)', isCorrect: false },
          { label: 'じげん (jigen)', isCorrect: false }
        ],
        gentleTip: '資 (し) + 源 (げん) = しげん (resources).'
      },
      {
        prompt: 'Which word means "to verify / test whether something is true"?',
        audioText: '実験で効果を検証する。',
        options: [
          { label: '検証 (けんしょう)', isCorrect: true },
          { label: '温暖化 (おんだんか)', isCorrect: false },
          { label: '再生 (さいせい)', isCorrect: false }
        ],
        gentleTip: '検証 combines 検 (inspect) and 証 (proof).'
      },
      {
        prompt: 'What does 再生可能エネルギー mean?',
        audioText: '再生可能エネルギーを増やす。',
        options: [
          { label: 'Renewable energy', isCorrect: true },
          { label: 'Nuclear waste', isCorrect: false },
          { label: 'Data analysis', isCorrect: false }
        ],
        gentleTip: '再生 (regenerate) + 可能 (possible) + エネルギー = renewable energy!'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 273: N1 Kanji & Formal Vocabulary 4: History, Culture & Literature
  // =========================================================================
  {
    id: 'ch-273',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 273,
    title: 'N1 Kanji & Formal Vocabulary 4: History, Culture & Literature',
    subtitle: 'Discuss art, heritage, and deep ideas fluently with 歴史, 文化, 遺産, 思想, 表現, 象徴, and 背景.',
    tag: 'Kanji',
    pages: [
      {
        kind: 'concept',
        heading: 'Words That Carry Centuries of Meaning',
        body: [
          'When you visit a museum, read a book review, or watch a documentary in Japanese, a special family of kanji compounds appears again and again. These are the words people use to talk about why a painting matters, what a temple represents, or what ideas shaped an era.',
          'At the foundation are 歴史 (れきし, history), 文化 (ぶんか, culture), and 遺産 (いさん, heritage/legacy)—you will see 世界遺産 (World Heritage) on travel signs all across Japan! Next come the words for ideas: 思想 (しそう, thought/philosophy) and 表現 (ひょうげん, expression).',
          'Finally, two words help you look beneath the surface: 象徴 (しょうちょう, symbol) and 背景 (はいけい, background/context). Knowing how to pair them lets you talk about art, literature, and society like a native reader.'
        ],
        comparison: {
          leftLabel: '象徴 (Symbol)',
          leftText: '平和の象徴である白い鳩。(A white dove, which is a symbol of peace.)',
          rightLabel: '背景 (Background / Context)',
          rightText: 'この小説が書かれた歴史的背景。(The historical background in which this novel was written.)'
        },
        takeaway: 'These seven words are the backbone of essays on art, history, and society—learn their collocations (like 世界遺産 and 歴史的背景) to read effortlessly!'
      },
      {
        kind: 'items',
        heading: '7 Key History, Culture & Literature Words',
        intro: 'Learn the readings, kanji logic, and natural partners for each term.',
        itemType: 'kanji',
        items: [
          {
            id: 'n1-cul-1',
            japanese: '歴史',
            romaji: 'rekishi',
            english: 'history',
            whyAndHow: '歴 (pass through time) + 史 (chronicle/history). Pairs with 長い歴史 (long history) or 歴史的 (historical).',
            audioText: '歴史'
          },
          {
            id: 'n1-cul-2',
            japanese: '文化',
            romaji: 'bunka',
            english: 'culture',
            whyAndHow: '文 (writing/arts) + 化 (transform). Used in 伝統文化 (traditional culture) and 異文化交流 (cross-cultural exchange).',
            audioText: '文化'
          },
          {
            id: 'n1-cul-3',
            japanese: '遺産',
            romaji: 'isan',
            english: 'heritage / inheritance',
            whyAndHow: '遺 (leave behind) + 産 (property/birth). Famous in 世界遺産 (World Heritage) and 文化遺産 (cultural heritage).',
            audioText: '遺産'
          },
          {
            id: 'n1-cul-4',
            japanese: '思想',
            romaji: 'shisō',
            english: 'thought / ideology / philosophy',
            whyAndHow: '思 (think) + 想 (concept/imagine). Refers to deep philosophical, political, or religious ideas.',
            audioText: '思想'
          },
          {
            id: 'n1-cul-5',
            japanese: '表現',
            romaji: 'hyōgen',
            english: 'expression',
            whyAndHow: '表 (surface/show) + 現 (appear). Used for artistic expression (芸術表現), facial expressions, and wording (言葉の表現).',
            audioText: '表現'
          },
          {
            id: 'n1-cul-6',
            japanese: '象徴',
            romaji: 'shōchō',
            english: 'symbol',
            whyAndHow: '象 (shape/image) + 徴 (sign). Fuji-san is often called 日本の象徴 (a symbol of Japan).',
            audioText: '象徴'
          },
          {
            id: 'n1-cul-7',
            japanese: '背景',
            romaji: 'haikei',
            english: 'background / context',
            whyAndHow: '背 (back) + 景 (scenery/view). Means both a physical backdrop in a photo and the social/historical context of an event.',
            audioText: '背景'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'How Kanji Paint a Picture of "Culture"',
        tipTitle: 'Why 文 (Writing) + 化 (Change) Means Culture',
        body: [
          'Notice that 文化 (culture) starts with 文, the kanji for writing, literature, and patterns, paired with 化 (change or cultivate). Historically, it meant cultivating society through learning, art, and manners rather than force!',
          'Similarly, 遺産 uses 遺 ("to leave behind for the next generation"). Whether it is an ancient wooden temple in Nara or a traditional craft passed down by a family, 遺産 reminds us that culture is a gift handed from the past to the future.'
        ],
        commonMistake: {
          wrong: 'この絵の裏には深い後ろ景がある。',
          right: 'この絵の裏には深い背景がある。',
          why: 'The word for background/context is always 背景 (はいけい), using 背 (back/behind) + 景 (scenery).'
        }
      },
      {
        kind: 'reading',
        heading: 'Museum Guidebook Excerpt',
        title: '桜と日本人の美意識 (Cherry Blossoms and Japanese Aesthetics)',
        paragraphs: [
          {
            japanese: '春になると日本中を彩る桜は、単なる美しい花にとどまらず、古くから日本文化の象徴として親しまれてきた。短い期間で鮮やかに咲き、潔く散っていく姿は、多くの文学作品の中で「無常」という思想を表現するモチーフとなってきたのだ。',
            romaji: 'Haru ni naru to Nihonjū o irodoru sakura wa, tannaru utsukushii hana ni todomarazu, furuku kara Nihon bunka no shōchō to shite shitashimarete kita. Mijikai kikan de azayaka ni saki, isagiyoku chitte iku sugata wa, ōku no bungaku sakuhin no naka de "mujō" to iu shisō o hyōgen suru mochīfu to natte kita no da.',
            english: 'Cherry blossoms, which color all of Japan when spring arrives, are not merely pretty flowers—they have long been cherished as a symbol of Japanese culture. The way they bloom vividly for a short time and fall cleanly has served in many literary works as a motif expressing the philosophy of "impermanence."'
          },
          {
            japanese: 'このような歴史的背景を知ると、私たちが何気なく眺めている花見の風景も、先人たちが残してくれた大切な文化遺産のように感じられるのではないだろうか。',
            romaji: 'Kono yō na rekishiteki haikei o shiru to, watashitachi ga nanigenaku nagamete iru hanami no fūkei mo, senjintachi ga nokoshite kureta taisetsu na bunka isan no yō ni kanjirareru no de wa nai darō ka.',
            english: 'When we learn this historical background, even the cherry-blossom viewing scenery we casually gaze at begins to feel like a precious cultural heritage left to us by our predecessors.'
          }
        ],
        questions: [
          {
            question: 'What philosophy have cherry blossoms expressed in Japanese literature?',
            options: [
              'Impermanence (無常).',
              'Technological innovation.',
              'Economic competition.'
            ],
            answer: 'Impermanence (無常).'
          },
          {
            question: 'How does knowing the historical background change how we see hanami?',
            options: [
              'It makes it feel like a precious cultural heritage from our predecessors.',
              'It makes people stop going to parks in spring.',
              'It turns cherry blossoms into a winter flower.'
            ],
            answer: 'It makes it feel like a precious cultural heritage from our predecessors.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Culture & Ideas',
        instructions: 'Pick the word that best completes each sentence.',
        exercises: [
          {
            prompt: 'Referring to UNESCO World Heritage sites:',
            sentenceWithBlank: '京都には多くの寺社が世界（　　　）として登録されている。',
            options: ['遺産', '背景', '表現', '思想'],
            answer: '遺産',
            explanation: '世界遺産 means "World Heritage."'
          },
          {
            prompt: 'Explaining what a landmark represents:',
            sentenceWithBlank: '東京タワーは高度経済成長期の（　　　）として建てられた。',
            options: ['象徴', '歴史', '遺産', '思想'],
            answer: '象徴',
            explanation: '象徴 means "symbol"—Tokyo Tower was built as a symbol of rapid economic growth.'
          },
          {
            prompt: 'Looking at the social context behind a novel:',
            sentenceWithBlank: '作品を理解するには、作者が生きた時代の（　　　）を知る必要がある。',
            options: ['背景', '表現', '象徴', '文化'],
            answer: '背景',
            explanation: '時代の背景 means "the background/context of the era."'
          },
          {
            prompt: 'Describing how a poet puts feelings into words:',
            sentenceWithBlank: '彼女の詩には、繊細で美しい（　　　）がたくさん使われている。',
            options: ['表現', '遺産', '歴史', '背景'],
            answer: '表現',
            explanation: '表現 means "expression"—words or artistic ways of conveying feeling.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Sentence Puzzle: Cultural Essays',
        instructions: 'Arrange the tiles into a natural sentence.',
        exercises: [
          {
            englishPrompt: 'This festival has a long history and culture.',
            tiles: ['この祭りには', '歴史と文化が', '長い', 'ある'],
            correctSentence: 'この祭りには長い歴史と文化がある',
            romaji: 'Kono matsuri ni wa nagai rekishi to bunka ga aru',
            explanation: 'この祭りには (in this festival) + 長い歴史と文化が (long history and culture) + ある.'
          },
          {
            englishPrompt: 'Mount Fuji is a symbol of Japan.',
            tiles: ['富士山は', '象徴', '日本の', 'だ'],
            correctSentence: '富士山は日本の象徴だ',
            romaji: 'Fujisan wa Nihon no shōchō da',
            explanation: '富士山は (Mount Fuji) + 日本の象徴だ (is a symbol of Japan).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What is the reading of 背景?',
        audioText: '事件の背景を調べる。',
        options: [
          { label: 'はいけい (haikei)', isCorrect: true },
          { label: 'せけい (sekei)', isCorrect: false },
          { label: 'うしろけい (ushirokei)', isCorrect: false }
        ],
        gentleTip: '背 (はい) + 景 (けい) = はいけい (background).'
      },
      {
        prompt: 'Which word means "symbol"?',
        audioText: '鳩は平和の象徴だ。',
        options: [
          { label: '象徴 (しょうちょう)', isCorrect: true },
          { label: '思想 (しそう)', isCorrect: false },
          { label: '遺産 (いさん)', isCorrect: false }
        ],
        gentleTip: '象徴 (しょうちょう) means "symbol."'
      },
      {
        prompt: 'What does 世界文化遺産 mean?',
        audioText: '世界文化遺産に登録される。',
        options: [
          { label: 'World Cultural Heritage', isCorrect: true },
          { label: 'World History Exam', isCorrect: false },
          { label: 'International Art Contest', isCorrect: false }
        ],
        gentleTip: '世界 (world) + 文化 (cultural) + 遺産 (heritage)!'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 274: N1 Compound Verbs & Abstract Nouns
  // =========================================================================
  {
    id: 'ch-274',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 274,
    title: 'N1 Compound Verbs & Abstract Nouns',
    subtitle: 'Master expressive two-part verbs that power business and essays: 見直す, 取り組む, 乗り越える, 受け止める, and 引き受ける.',
    tag: 'Verbs',
    pages: [
      {
        kind: 'concept',
        heading: 'Two Verbs Teaming Up to Paint a Clear Action',
        body: [
          'One of the coolest secrets of advanced Japanese is the compound verb: taking two everyday verbs and snapping them together like LEGO bricks! You already know 見る (look) and 直す (fix), so when you snap them together into 見直す (みなおす), it means "to look again and review/rethink"!',
          'In the same way, 取り組む (とりくむ, to tackle/grapple with) comes from 取る (take) + 組む (lock together, like sumo wrestlers!). 乗り越える (のりこえる, to overcome) is literally climbing over a wall or hurdle.',
          'And look at the pair 受け止める (うけとめる, to catch/take something to heart) versus 引き受ける (ひきうける, to take on a job or responsibility). Knowing these five verbs will instantly make your essays, interviews, and daily conversations sound rich and native.'
        ],
        comparison: {
          leftLabel: '受け止める (Accept / Take to Heart)',
          leftText: '批判や現実を真摯に受け止める。(Accept criticism or reality sincerely.)',
          rightLabel: '引き受ける (Take On / Undertake)',
          rightText: '難しい仕事や役割を進んで引き受ける。(Willingly take on a difficult job or role.)'
        },
        takeaway: 'Compound verbs carry physical imagery—see the "wrestling" in 取り組む, the "climbing over" in 乗り越える, and the "catching firmly" in 受け止める!'
      },
      {
        kind: 'items',
        heading: '5 Essential N1 Compound Verbs',
        intro: 'See how each pair of simple verbs combines into an expressive abstract action.',
        itemType: 'vocab',
        items: [
          {
            id: 'n1-cv-1',
            japanese: '見直す',
            romaji: 'minaoshu / minaosu',
            english: 'to review / reconsider / see in a better light',
            whyAndHow: '見 (look) + 直す (redo/fix). Means both "revise a plan (計画を見直す)" and "have a newfound respect for someone (彼を見直した)."',
            audioText: '見直す'
          },
          {
            id: 'n1-cv-2',
            japanese: '取り組む',
            romaji: 'torikumu',
            english: 'to tackle / work hard on / grapple with',
            whyAndHow: '取り (take) + 組む (lock/pair up). Always takes the particle に: 問題に取り組む (tackle a problem).',
            audioText: '取り組む'
          },
          {
            id: 'n1-cv-3',
            japanese: '乗り越える',
            romaji: 'norikoeru',
            english: 'to overcome / get over',
            whyAndHow: '乗り (ride/climb) + 越える (cross over). Used for 困難を乗り越える (overcome hardship) or 悲しみを乗り越える (get over sorrow).',
            audioText: '乗り越える'
          },
          {
            id: 'n1-cv-4',
            japanese: '受け止める',
            romaji: 'uketomeru',
            english: 'to catch / take seriously / accept emotionally',
            whyAndHow: '受け (receive) + 止める (stop/hold). Like catching a fast baseball! Used for accepting facts, advice, or criticism seriously.',
            audioText: '受け止める'
          },
          {
            id: 'n1-cv-5',
            japanese: '引き受ける',
            romaji: 'hikiukeru',
            english: 'to undertake / take on (a task or role)',
            whyAndHow: '引き (pull) + 受ける (receive). Used when you agree to handle a project, request, or leadership role.',
            audioText: '引き受ける'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Particle Partners for Compound Verbs',
        formula: '[Plan/Person] + を + 見直す  |  [Task] + に + 取り組む  |  [Hardship] + を + 乗り越える',
        formulaMeaning: 'Review X / Tackle X / Overcome X',
        whyItWorks: 'Watch the particle for 取り組む! While 見直す, 乗り越える, 受け止める, and 引き受ける all take を, 取り組む takes に (e.g., 課題に取り組む).',
        examples: [
          {
            japanese: '失敗をきっかけに、生活習慣を根本から見直すことにした。',
            romaji: 'Shippai o kikkake ni, seikatsu shūkan o konpon kara minaosu koto ni shita.',
            english: 'Taking that failure as a cue, I decided to review my lifestyle habits from the ground up.',
            breakdown: '生活習慣を (lifestyle habits) + 見直す (review/reconsider)'
          },
          {
            japanese: 'チーム全員で新しい課題に真剣に取り組んでいる。',
            romaji: 'Chīmu zen’in de atarashii kadai ni shinken ni torikunde iru.',
            english: 'The whole team is tackling the new challenge seriously.',
            breakdown: '新しい課題に (new challenge + に) + 取り組んでいる'
          },
          {
            japanese: '家族の支えがあったからこそ、つらい時期を乗り越えられた。',
            romaji: 'Kazoku no sasae ga atta kara koso, tsurai jiki o norikoerareta.',
            english: 'Precisely because I had my family’s support, I was able to overcome the tough period.',
            breakdown: 'つらい時期を (tough period) + 乗り越えられた (could overcome)'
          },
          {
            japanese: 'お客様からの厳しいご意見を真摯に受け止め、改善に努めます。',
            romaji: 'Okyakusama kara no kibishii goiken o shinshi ni uketome, kaizen ni tsutomemasu.',
            english: 'We take the strict feedback from our customers seriously and will strive to improve.',
            breakdown: 'ご意見を (feedback) + 真摯に受け止め (sincerely accept)'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Taking On a Big Project',
        setting: 'A manager asks Haruka to lead a new community project.',
        lines: [
          {
            speaker: 'Manager',
            japanese: '来月の地域活性化プロジェクト、リーダーを引き受けてもらえないかな。',
            romaji: 'Raigetsu no chiiki kasseika purojekuto, rīdā o hikiukete moraenai ka na.',
            english: 'For next month’s local revitalization project, could you take on the leader role?'
          },
          {
            speaker: 'Haruka',
            japanese: '私に務まるか不安もありますが、期待を重く受け止めて、ぜひ引き受けます。',
            romaji: 'Watashi ni tsutomaru ka fuan mo arimasu ga, kitai o omoku uketomete, zehi hikiukemasu.',
            english: 'I am a bit anxious about whether I can handle it, but I take your expectations seriously and gladly accept.'
          },
          {
            speaker: 'Manager',
            japanese: 'ありがとう。まずは去年のやり方を見直すところから始めよう。',
            romaji: 'Arigatō. Mazu wa kyonen no yarikata o minaosu tokoro kara hajimeyō.',
            english: 'Thank you. First, let us start by reviewing last year’s approach.'
          },
          {
            speaker: 'Haruka',
            japanese: 'はい！みんなで力を合わせて、どんな壁も乗り越えてみせます。',
            romaji: 'Hai! Minna de chikara o awasete, donna kabe mo norikoete misemasu.',
            english: 'Yes! By joining forces together, we will overcome any wall!'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Choose the Right Compound Verb',
        instructions: 'Fill in the blank with the verb that fits the meaning and particle.',
        exercises: [
          {
            prompt: 'Takes the particle に ("work hard on environmental issues"):',
            sentenceWithBlank: 'この企業は環境問題に積極的に（　　　）いる。',
            options: ['取り組んで', '乗り越えて', '見直して', '引き受けて'],
            answer: '取り組んで',
            explanation: '環境問題に取り組む ("tackle environmental issues") is the only one here that pairs with に.'
          },
          {
            prompt: 'Agreeing to take on someone’s request:',
            sentenceWithBlank: '急な頼みだったが、彼は快く仕事を（　　　）くれた。',
            options: ['引き受けて', '受け止めて', '見直して', '乗り越えて'],
            answer: '引き受けて',
            explanation: '仕事を引き受ける means "to take on/undertake a job."'
          },
          {
            prompt: 'Overcoming a major obstacle:',
            sentenceWithBlank: '二人は文化の違いという壁を（　　　）、結婚した。',
            options: ['乗り越えて', '引き受けて', '取り組んで', '見直して'],
            answer: '乗り越えて',
            explanation: '壁を乗り越える ("overcome a wall/barrier") is a classic collocation.'
          },
          {
            prompt: 'Gaining newfound respect after seeing someone’s effort:',
            sentenceWithBlank: '普段はおとなしい彼が堂々と発表するのを見て、（　　　）。',
            options: ['見直した', '引き受けた', '取り組んだ', '乗り越えた'],
            answer: '見直した',
            explanation: '見直す also means "to see someone in a new, better light!"'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Sentence Puzzle: Compound Verbs',
        instructions: 'Order the tiles into a natural Japanese sentence.',
        exercises: [
          {
            englishPrompt: 'Let us take the feedback seriously and review the plan.',
            tiles: ['意見を', '計画を', '見直そう', '真摯に受け止めて'],
            correctSentence: '意見を真摯に受け止めて計画を見直そう',
            romaji: 'Iken o shinshi ni uketomete keikaku o minaosō',
            explanation: '意見を真摯に受け止めて ("taking the opinions seriously") + 計画を見直そう ("let us review the plan").'
          },
          {
            englishPrompt: 'She willingly took on the difficult role.',
            tiles: ['難しい役割を', '引き受けた', '彼女は', '進んで'],
            correctSentence: '彼女は進んで難しい役割を引き受けた',
            romaji: 'Kanojo wa susunde muzukashii yakuwari o hikiuketa',
            explanation: '彼女は (she) + 進んで (willingly) + 難しい役割を引き受けた (took on the difficult role).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which compound verb pairs with the particle に (e.g., 課題に〜)?',
        audioText: '新しい課題に取り組む。',
        options: [
          { label: '取り組む', isCorrect: true },
          { label: '乗り越える', isCorrect: false },
          { label: '引き受ける', isCorrect: false }
        ],
        gentleTip: '課題に取り組む ("tackle an issue") always uses に!'
      },
      {
        prompt: 'What is the difference between 受け止める and 引き受ける?',
        audioText: '批判を受け止める。仕事を引き受ける。',
        options: [
          { label: '受け止める = accept/take to heart; 引き受ける = take on a task/role', isCorrect: true },
          { label: '受け止める = refuse; 引き受ける = forget', isCorrect: false },
          { label: 'They are exact synonyms with no difference', isCorrect: false }
        ],
        gentleTip: 'Think of catching a ball (受け止める) vs. taking on a duty (引き受ける).'
      },
      {
        prompt: 'What does 彼を見直した mean?',
        audioText: '彼の活躍を見て、見直したよ。',
        options: [
          { label: 'I gained newfound respect for him / see him in a better light', isCorrect: true },
          { label: 'I stared at him angrily', isCorrect: false },
          { label: 'I forgot his name', isCorrect: false }
        ],
        gentleTip: '見直す means both "review/revise" and "re-evaluate someone positively!"'
      }
    ]
  },
  // =========================================================================
  // CHAPTER 275: Reading Editorials & Opinion Columns
  // =========================================================================
  {
    id: 'ch-275',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 275,
    title: 'Reading Editorials & Opinion Columns',
    subtitle: 'Read Japanese essays and newspaper columns like a pro by spotting the thesis, counterargument, and final conclusion.',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'The Secret Map Inside Every Japanese Editorial',
        body: [
          'When you read a long Japanese opinion column or an N1 reading passage, it is easy to get lost in all the fancy words—unless you know the secret map! Almost every Japanese editorial follows a classic four-step rhythm: hook, counterargument, turn, and conclusion.',
          'First, the author introduces a trend or question. Second, they often nod politely to the opposite side using phrases like 確かに〜 (certainly...) or 〜という意見もある (there is also the opinion that...). Do not be fooled—that is NOT the author’s main point!',
          'Watch closely for the turn! Words like しかし (however), だが (yet), and 一方で (on the other hand) signal that the author’s real voice is about to arrive. Finally, look at the ending: 〜ではないだろうか ("might it not be that...?") or 〜べきだ ("we ought to...") almost always holds the author’s core thesis.'
        ],
        comparison: {
          leftLabel: 'Concession / Counterargument',
          leftText: '確かに便利になったという面はある。しかし… (Certainly there is a convenient side. However...)',
          rightLabel: 'Author’s Real Conclusion',
          rightText: '私たちは今こそ立ち止まって考えるべきではないだろうか。(Should we not stop and think right now?)'
        },
        takeaway: 'Never stop at 確かに! Follow the signpost words (しかし, ところが, つまり) straight to the final 〜ではないだろうか or 〜にほかならない.'
      },
      {
        kind: 'items',
        heading: '6 Editorial Signpost Phrases to Spot Immediately',
        intro: 'Think of these words as glowing road signs telling you where the argument is turning.',
        itemType: 'vocab',
        items: [
          {
            id: 'n1-ed-1',
            japanese: '確かに〜が',
            romaji: 'tashika ni ~ ga',
            english: 'certainly it is true that..., but...',
            whyAndHow: 'A polite concession! Whenever you see 確かに, get ready for a "however" right after it.',
            audioText: '確かに便利だが'
          },
          {
            id: 'n1-ed-2',
            japanese: 'ところが',
            romaji: 'tokoro ga',
            english: 'however / contrary to expectation',
            whyAndHow: 'Signals a sharp, surprising turn away from what was just described.',
            audioText: 'ところが'
          },
          {
            id: 'n1-ed-3',
            japanese: '言い換えれば',
            romaji: 'iikaereba',
            english: 'in other words',
            whyAndHow: 'The author is about to repeat their main idea in simpler, clearer words—gold for test-takers!',
            audioText: '言い換えれば'
          },
          {
            id: 'n1-ed-4',
            japanese: 'にもかかわらず',
            romaji: 'ni mo kakawarazu',
            english: 'despite / in spite of',
            whyAndHow: 'Highlights a contradiction between reality and what ought to happen.',
            audioText: 'にもかかわらず'
          },
          {
            id: 'n1-ed-5',
            japanese: 'つまり',
            romaji: 'tsumari',
            english: 'in short / that is to say',
            whyAndHow: 'Summarizes the core takeaway in one punchy sentence.',
            audioText: 'つまり'
          },
          {
            id: 'n1-ed-6',
            japanese: '〜ではないだろうか',
            romaji: '~ de wa nai darō ka',
            english: 'is it not true that...? / perhaps we should...',
            whyAndHow: 'A gentle rhetorical question that Japanese columnists love to use for their final thesis.',
            audioText: 'ではないだろうか'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Full Editorial Practice: Slowing Down in a Fast World',
        title: '「効率」の先にある豊かさ (Richness Beyond "Efficiency")',
        paragraphs: [
          {
            japanese: '近年、スマートフォンやAIの普及により、私たちの生活は驚くほど便利になった。確かに、調べ物や買い物が数秒で済むようになったことは、時間の節約という点では大きな進歩だと言えるだろう。',
            romaji: 'Kinnen, sumātofon ya AI no fukyū ni yori, watashitachi no seikatsu wa odoroku hodo benri ni natta. Tashika ni, shirabemono ya kaimono ga sūbyō de sumu yō ni natta koto wa, jikan no setsuyaku to iu ten de wa ōkina shinpo da to ieru darō.',
            english: 'In recent years, with the spread of smartphones and AI, our lives have become surprisingly convenient. Certainly, being able to look things up or shop in a few seconds can be called huge progress in terms of saving time.'
          },
          {
            japanese: 'しかし、あらゆる場面で「速さ」や「効率」ばかりを追い求めるあまり、私たちは大切な何かを失いつつあるのではないだろうか。たとえば、道に迷いながら見知らぬ街を歩く時間や、返事を待ちながら相手の気持ちを想像する時間には、数字では測れない価値がある。',
            romaji: 'Shikashi, arayuru bamen de "hayasa" ya "kōritsu" bakari o oimotomeru amari, watashitachi wa taisetsu na nanika o ushinaitsutsu aru no de wa nai darō ka. Tatoeba, michi ni mayoinagara mishiranu machi o aruku jikan ya, henji o machinagara aite no kimochi o sōzō suru jikan ni wa, sūji de wa hakarenai kachi ga aru.',
            english: 'However, in chasing only "speed" and "efficiency" in every situation, might we not be losing something precious? For example, time spent walking an unfamiliar town while lost, or imagining someone’s feelings while waiting for a reply, holds a value that cannot be measured in numbers.'
          },
          {
            japanese: '言い換えれば、一見「無駄」に見える遠回りこそが、人生を豊かにする余白なのである。便利な道具を賢く使いこなしながらも、あえて効率を手放す勇気を持つことが、これからの時代には求められている。',
            romaji: 'Iikaereba, ikken "muda" ni mieru tōmawari koso ga, jinsei o yutaka ni suru yohaku na no de aru. Benri na dōgu o kashikoku tsukaikonashinagara mo, aete kōritsu o tebanasu yūki o motsu koto ga, kore kara no jidai ni wa motomerarete iru.',
            english: 'In other words, the detours that seem "wasteful" at first glance are precisely the breathing room that enriches life. Even while skillfully using convenient tools, having the courage to deliberately let go of efficiency is what is called for in the coming era.'
          }
        ],
        questions: [
          {
            question: 'What is the role of the sentence starting with 確かに in paragraph 1?',
            options: [
              'It acknowledges the benefit of convenience before introducing the author’s concern.',
              'It proves that efficiency is the only thing that matters.',
              'It argues that smartphones should be banned completely.'
            ],
            answer: 'It acknowledges the benefit of convenience before introducing the author’s concern.'
          },
          {
            question: 'What is the author’s main conclusion?',
            options: [
              'While using convenient tools, we also need the courage to embrace unhurried "detours."',
              'We should throw away all technology and stop shopping.',
              'Getting lost is always a waste of time.'
            ],
            answer: 'While using convenient tools, we also need the courage to embrace unhurried "detours."'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Why Japanese Writers Prefer "Isn’t It?" Over "You Must!"',
        tipTitle: 'The Soft Power of 〜ではないだろうか',
        body: [
          'In English essays, writers often end with a bold command: "Therefore, we must change!" In Japanese editorials, however, hammering the reader with a direct order can feel pushy. Instead, authors gently invite you to nod along with 「〜ではないだろうか」 ("Could it not be that...?").',
          'Do not let the question mark fool you! When a Japanese writer ends an essay with 〜ではないだろうか, they are stating their strongest, clearest opinion—just wrapped in polite invitation.'
        ],
        commonMistake: {
          wrong: 'Reading 確かに〜が and thinking that is the author’s final opinion.',
          right: 'Treating 確かに〜が as a stepping stone and reading after しかし / 言い換えれば for the real thesis.',
          why: 'Test questions love to put the 確かに concession as a trap option!'
        }
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Editorial Signposts',
        instructions: 'Choose the signpost word that logically connects the two ideas.',
        exercises: [
          {
            prompt: 'Making a polite concession before turning the argument:',
            sentenceWithBlank: '（　　　）オンライン授業は移動時間が省けて便利だが、対面ならではの交流も大切だ。',
            options: ['確かに', 'つまり', '言い換えれば', 'ところが'],
            answer: '確かに',
            explanation: '確かに〜が concedes a valid point ("Certainly online classes are convenient, but...").'
          },
          {
            prompt: 'Restating the main point in clearer words:',
            sentenceWithBlank: '言葉は時代とともに変化する。（　　　）、辞書に載っている形だけが正解ではないのだ。',
            options: ['言い換えれば', '確かに', 'にもかかわらず', 'しかし'],
            answer: '言い換えれば',
            explanation: '言い換えれば ("in other words") rephrases the idea that language changes with the times.'
          },
          {
            prompt: 'Ending an opinion column with a persuasive rhetorical question:',
            sentenceWithBlank: 'お互いの違いを認め合うことこそ、平和への第一歩（　　　）。',
            options: ['ではないだろうか', 'にすぎない', 'ばかりだ', 'ところだった'],
            answer: 'ではないだろうか',
            explanation: 'ではないだろうか ("is it not...?") is the classic editorial conclusion.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Sentence Puzzle: Building an Editorial Thesis',
        instructions: 'Arrange the tiles to form a clear opinion statement.',
        exercises: [
          {
            englishPrompt: 'In other words, failure is not the end, but the beginning of learning.',
            tiles: ['失敗は終わりではなく', '言い換えれば', '学びの始まりなのだ'],
            correctSentence: '言い換えれば失敗は終わりではなく学びの始まりなのだ',
            romaji: 'Iikaereba shippai wa owari de wa naku manabi no hajimari na no da',
            explanation: 'Start with 言い換えれば ("in other words"), then state 失敗は終わりではなく学びの始まりなのだ.'
          },
          {
            englishPrompt: 'Should we not value communication more?',
            tiles: ['コミュニケーションを', '大切にするべき', 'もっと', 'ではないだろうか'],
            correctSentence: 'もっとコミュニケーションを大切にするべきではないだろうか',
            romaji: 'Motto komyunikēshon o taisetsu ni suru beki de wa nai darō ka',
            explanation: 'もっと (more) + コミュニケーションを大切にするべき (should value communication) + ではないだろうか.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'When an author writes 確かにAだが、しかしB, which part is their main opinion?',
        audioText: '確かにAだが、しかしBが重要だ。',
        options: [
          { label: 'Part B (after しかし)', isCorrect: true },
          { label: 'Part A (after 確かに)', isCorrect: false },
          { label: 'Neither part', isCorrect: false }
        ],
        gentleTip: '確かに acknowledges the other side; the author’s real argument comes after しかし!'
      },
      {
        prompt: 'What does 言い換えれば signal?',
        audioText: '言い換えれば、準備がすべてだ。',
        options: [
          { label: 'Restating the previous idea in clearer words ("In other words")', isCorrect: true },
          { label: 'Changing to a completely unrelated topic', isCorrect: false },
          { label: 'Listing a counterexample', isCorrect: false }
        ],
        gentleTip: '言い換えれば literally means "if we say it differently"—a huge clue for the main idea!'
      },
      {
        prompt: 'Why do Japanese columns often end with 〜ではないだろうか?',
        audioText: '今こそ見直す時ではないだろうか。',
        options: [
          { label: 'To state the author’s thesis politely by inviting agreement', isCorrect: true },
          { label: 'Because the author genuinely does not know', isCorrect: false },
          { label: 'To ask the reader for directions', isCorrect: false }
        ],
        gentleTip: 'It is a soft, persuasive rhetorical question—almost always the author’s core conclusion.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 276: Formal Speeches, Presentations & Toasts in Japan
  // =========================================================================
  {
    id: 'ch-276',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 276,
    title: 'Formal Speeches, Presentations & Toasts in Japan',
    subtitle: 'Step onto any stage in Japan with grace—from business presentations and self-introductions to raising a glass with 乾杯!',
    tag: 'Orientation',
    pages: [
      {
        kind: 'concept',
        heading: 'Speaking with Warmth, Humility, and Structure',
        body: [
          'Imagine you are invited to give a short speech at a Japanese company party, present a project at a university, or raise a glass at a friend’s wedding. Even advanced learners can freeze when the microphone is handed over—not because they lack vocabulary, but because Japanese speeches follow a special social rhythm!',
          'A great Japanese speech or presentation has three warm beats: first, thanking the audience for their time (お忙しい中、お集まりいただきありがとうございます); second, stating your point clearly and humbly; and third, wrapping up with a polite closing wish for everyone’s health or success.',
          'Even better, you do not need to memorize a novel! Mastering a handful of golden set phrases for openings, transitions, and toasts will make you sound poised, respectful, and genuinely likable.'
        ],
        comparison: {
          leftLabel: 'Presentation Tone (Clear & Structured)',
          leftText: '本日は〜についてご説明いたします。まず結論から申し上げますと… (Today I will explain... To state the conclusion first...)',
          rightLabel: 'Toast / Party Tone (Warm & Celebratory)',
          rightText: '皆様のご健康とご多幸を祈念いたしまして、乾杯！(Wishing for everyone’s health and happiness—cheers!)'
        },
        takeaway: 'Every great Japanese speech opens with gratitude, guides listeners with clear signposts, and closes with a warm wish for everyone present.'
      },
      {
        kind: 'items',
        heading: '6 Golden Phrases for Stages, Meetings & Toasts',
        intro: 'Keep these six expressions in your pocket for any formal speaking moment in Japan.',
        itemType: 'vocab',
        items: [
          {
            id: 'n1-sp-1',
            japanese: 'お忙しい中',
            romaji: 'oisogashii naka',
            english: 'amidst your busy schedules',
            whyAndHow: 'The #1 way to open any speech or meeting: 本日はお忙しい中、お集まりいただきありがとうございます.',
            audioText: 'お忙しい中、ありがとうございます'
          },
          {
            id: 'n1-sp-2',
            japanese: 'ただいまご紹介にあずかりました',
            romaji: 'tadaima goshōkai ni azukarimashita',
            english: 'as I was just kindly introduced...',
            whyAndHow: 'A classic, ultra-polite opening when someone introduces you on stage before you give your name.',
            audioText: 'ただいまご紹介にあずかりました'
          },
          {
            id: 'n1-sp-3',
            japanese: '結論から申し上げますと',
            romaji: 'ketsuron kara mōshiagemasu to',
            english: 'to state the conclusion first...',
            whyAndHow: 'Business audiences love this! It tells busy listeners your main point up front.',
            audioText: '結論から申し上げますと'
          },
          {
            id: 'n1-sp-4',
            japanese: 'ご清聴ありがとうございました',
            romaji: 'goseichō arigatō gozaimashita',
            english: 'thank you very much for your kind attention',
            whyAndHow: 'The standard, polished closing line at the end of any presentation or lecture.',
            audioText: 'ご清聴ありがとうございました'
          },
          {
            id: 'n1-sp-5',
            japanese: 'ご挨拶申し上げます',
            romaji: 'goaisatsu mōshiagemasu',
            english: 'I would like to offer a few words of greeting',
            whyAndHow: 'Used when stepping up to give an opening remark or celebratory speech.',
            audioText: 'ご挨拶申し上げます'
          },
          {
            id: 'n1-sp-6',
            japanese: '乾杯',
            romaji: 'kanpai',
            english: 'Cheers! (Toast)',
            whyAndHow: 'Literally "dry the cup!" Always wait until the toast leader finishes their short wish and shouts 乾杯! before taking a sip.',
            audioText: '乾杯'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Toast Etiquette: Keep It Short and Sweet!',
        tipTitle: 'The Golden Rule of 乾杯 (Kanpai) Speeches',
        body: [
          'In Japan, everyone stands with their full glass raised while the person giving the toast speaks. Because nobody can drink until you say 「乾杯！」, keeping a toast speech to 30–60 seconds is considered the ultimate act of kindness!',
          'There is even a lighthearted Japanese joke about 「乾杯の挨拶は短いほど喜ばれる」 ("the shorter the toast speech, the happier the crowd"). Also, when clinking glasses with a boss or senior colleague, hold your glass slightly lower than theirs as a subtle sign of respect.'
        ],
        commonMistake: {
          wrong: 'Saying ご静聴 (silence) instead of ご清聴 (attentive listening), or drinking before 乾杯!',
          right: 'Ending presentations with ご清聴ありがとうございました and waiting for 乾杯 before sipping.',
          why: '清聴 uses 清 (pure/clear) + 聴 (listen), praising the audience for listening attentively.'
        }
      },
      {
        kind: 'dialogue',
        heading: 'Giving a Project Presentation & Evening Toast',
        setting: 'Daniel gives a short presentation at a Tokyo partner company, followed by a celebratory dinner toast.',
        lines: [
          {
            speaker: 'Daniel (Presentation)',
            japanese: '皆様、本日はお忙しい中お集まりいただき、誠にありがとうございます。ただいまご紹介にあずかりました、ダニエルと申します。',
            romaji: 'Minasama, honjitsu wa oisogashii naka oatumari itadaki, makoto ni arigatō gozaimasu. Tadaima goshōkai ni azukarimashita, Danieru to mōshimasu.',
            english: 'Everyone, thank you sincerely for gathering today despite your busy schedules. As I was just kindly introduced, my name is Daniel.'
          },
          {
            speaker: 'Daniel (Presentation)',
            japanese: '結論から申し上げますと、新システムの導入により、作業時間を三割削減できる見込みです。…以上をもちまして、発表を終わります。ご清聴ありがとうございました。',
            romaji: 'Ketsuron kara mōshiagemasu to, shinshisutemu no dōnyū ni yori, sagyō jikan o sanwari sakugen dekiru mikomi desu. ...Ijō o mochimashite, happyō o owarimasu. Goseichō arigatō gozaimashita.',
            english: 'To state the conclusion first, by introducing the new system, we expect to reduce work time by 30 percent. ...With that, I conclude my presentation. Thank you very much for your kind attention.'
          },
          {
            speaker: 'Host (Dinner)',
            japanese: 'ダニエルさん、素晴らしい発表をありがとうございました。それでは、プロジェクトの成功と皆様のご健康を祈念いたしまして、乾杯！',
            romaji: 'Danieru-san, subarashii happyō o arigatō gozaimashita. Sore de wa, purojekuto no seikō to minasama no gokenkō o kinen itashimashite, kanpai!',
            english: 'Daniel, thank you for a wonderful presentation. Now then, wishing for the project’s success and everyone’s good health—cheers!'
          },
          {
            speaker: 'Everyone',
            japanese: '乾杯！',
            romaji: 'Kanpai!',
            english: 'Cheers!'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Stage & Toast Etiquette',
        instructions: 'Select the most natural formal phrase for each situation.',
        exercises: [
          {
            prompt: 'Opening a meeting by thanking everyone for coming:',
            sentenceWithBlank: '本日は（　　　）、お集まりいただきありがとうございます。',
            options: ['お忙しい中', 'ご清聴', '乾杯', '結論から'],
            answer: 'お忙しい中',
            explanation: 'お忙しい中 ("amidst your busy schedules") is the universal warm opening.'
          },
          {
            prompt: 'Ending a business presentation politely:',
            sentenceWithBlank: '以上で私の発表を終わります。（　　　）ありがとうございました。',
            options: ['ご清聴', 'ご紹介', 'お忙しい中', '乾杯'],
            answer: 'ご清聴',
            explanation: 'ご清聴ありがとうございました thanks the audience for listening attentively.'
          },
          {
            prompt: 'Getting straight to your main point in a presentation:',
            sentenceWithBlank: '（　　　）、今回の計画は予定通り進めるべきだと考えます。',
            options: ['結論から申し上げますと', 'ただいまご紹介にあずかりました', '乾杯いたしまして', 'ご清聴'],
            answer: '結論から申し上げますと',
            explanation: '結論から申し上げますと ("to state the conclusion first...") keeps business talks crisp.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Sentence Puzzle: A Polite Toast',
        instructions: 'Arrange the tiles to form a classic Japanese toast.',
        exercises: [
          {
            englishPrompt: 'Wishing for everyone’s health, cheers!',
            tiles: ['皆様の', '祈念いたしまして', 'ご健康を', '乾杯'],
            correctSentence: '皆様のご健康を祈念いたしまして乾杯',
            romaji: 'Minasama no gokenkō o kinen itashimashite kanpai',
            explanation: '皆様のご健康を ("everyone’s good health") + 祈念いたしまして ("wishing/praying for") + 乾杯!'
          },
          {
            englishPrompt: 'Thank you for gathering today amidst your busy schedules.',
            tiles: ['本日は', 'お集まりいただき', 'お忙しい中', 'ありがとうございます'],
            correctSentence: '本日はお忙しい中お集まりいただきありがとうございます',
            romaji: 'Honjitsu wa oisogashii naka oatumari itadaki arigatō gozaimasu',
            explanation: '本日は (today) + お忙しい中 (amidst your busy schedule) + お集まりいただきありがとうございます.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What is the polite closing phrase at the end of a presentation?',
        audioText: 'ご清聴ありがとうございました。',
        options: [
          { label: 'ご清聴ありがとうございました。', isCorrect: true },
          { label: 'ただいまご紹介にあずかりました。', isCorrect: false },
          { label: '乾杯！', isCorrect: false }
        ],
        gentleTip: 'ご清聴ありがとうございました thanks your listeners for their kind attention.'
      },
      {
        prompt: 'When clinking glasses with your boss during 乾杯, what is a nice polite gesture?',
        audioText: '乾杯のときは、少し低めにグラスを合わせる。',
        options: [
          { label: 'Hold your glass slightly lower than your boss’s glass', isCorrect: true },
          { label: 'Drink before anyone says 乾杯', isCorrect: false },
          { label: 'Give a 15-minute speech while everyone holds their drinks', isCorrect: false }
        ],
        gentleTip: 'Holding your glass slightly lower shows quiet respect, and keeping toasts brief makes everyone happy!'
      },
      {
        prompt: 'What does 結論から申し上げますと mean?',
        audioText: '結論から申し上げますと、計画は順調です。',
        options: [
          { label: 'To state the conclusion first...', isCorrect: true },
          { label: 'In memory of the past...', isCorrect: false },
          { label: 'Thank you for the meal...', isCorrect: false }
        ],
        gentleTip: '結論 (conclusion) + 申し上げる (humble "to say") = "To give you the bottom line first..."'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 277: JLPT N1 Final Mock Exam
  // =========================================================================
  {
    id: 'ch-277',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 277,
    title: 'JLPT N1 Final Mock Exam',
    subtitle: 'Put everything you have learned to the test with an N1-style mini exam covering Kanji, Grammar, ★ Ordering, and Reading!',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'Welcome to Your N1 Victory Lap!',
        body: [
          'You have come an incredible distance—from learning your very first hiragana characters to reading editorials, compound verbs, and N1 literary transitions. Now it is time for a fun, confidence-building N1 Final Mock Exam!',
          'This chapter brings together the exact four pillars of the N1 test: Kanji & Vocabulary in context, Grammar selection, ★ Sentence Ordering (where you build a sentence from four scrambled pieces), and Reading Comprehension.',
          'Take a deep breath, read each prompt calmly, and remember the habits you built: break kanji into meanings, check verb stems and particles, and follow the signpost words in reading passages. You have got this!'
        ],
        takeaway: 'Treat each question like a friendly puzzle—use grammar glue, kanji logic, and reading signposts to lock in your answers.'
      },
      {
        kind: 'workbook_fill',
        heading: 'Part 1: N1 Kanji & Vocabulary in Context',
        instructions: 'Choose the best word or reading for each formal sentence.',
        exercises: [
          {
            prompt: 'Choose the correct reading of 検証 in 仮説を検証する:',
            sentenceWithBlank: '実験によって仮説の正しさを（　　　）する。',
            options: ['けんしょう', 'けいしょう', 'けんせつ', 'かんしょう'],
            answer: 'けんしょう',
            explanation: '検証 is read けんしょう (verification/testing).'
          },
          {
            prompt: 'Choose the best word for "historical background":',
            sentenceWithBlank: 'この文学作品が生まれた歴史的（　　　）を調べる。',
            options: ['背景', '象徴', '資源', '革新'],
            answer: '背景',
            explanation: '歴史的背景 means "historical background/context."'
          },
          {
            prompt: 'Choose the compound verb that takes the particle に:',
            sentenceWithBlank: '地域全体で災害対策に（　　　）いる。',
            options: ['取り組んで', '乗り越えて', '引き受けて', '見直して'],
            answer: '取り組んで',
            explanation: '災害対策に取り組む ("tackle disaster preparedness") uses に.'
          },
          {
            prompt: 'Choose the best word for "renewable energy":',
            sentenceWithBlank: '太陽光などの（　　　）可能エネルギーの普及が進んでいる。',
            options: ['再生', '温暖化', '分析', '遺産'],
            answer: '再生',
            explanation: '再生可能エネルギー means "renewable energy."'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Part 2: N1–N2 Grammar Mastery',
        instructions: 'Select the grammar pattern that fits both the structure and the meaning.',
        exercises: [
          {
            prompt: 'Forced by external circumstances (formal):',
            sentenceWithBlank: '記録的な大雪のため、多くの交通機関が運休（　　　）。',
            options: ['を余儀なくされた', 'にすぎなかった', 'のわりにだった', 'にしてはだった'],
            answer: 'を余儀なくされた',
            explanation: '運休を余儀なくされた means "were forced to suspend service."'
          },
          {
            prompt: 'Irregular する form with "no choice but to":',
            sentenceWithBlank: '状況が変わった以上、計画を修正（　　　）。',
            options: ['せざるを得ない', 'しざるを得ない', 'だにしない', 'たりともない'],
            answer: 'せざるを得ない',
            explanation: '修正する → 修正せざるを得ない ("have no choice but to revise").'
          },
          {
            prompt: 'Dramatic plot twist ("Just when I thought A, surprisingly B"):',
            sentenceWithBlank: 'このまま順調に終わる（　　　）、最後に大きなトラブルが起きた。',
            options: ['と思いきや', 'ばかりに', 'て以来', 'つつも'],
            answer: 'と思いきや',
            explanation: 'と思いきや introduces an unexpected twist contrary to what was thought.'
          },
          {
            prompt: 'Not even one single unit:',
            sentenceWithBlank: 'この作業では、一秒（　　　）油断することは許されない。',
            options: ['たりとも', 'ならでは', 'ものの', 'にほかならず'],
            answer: 'たりとも',
            explanation: '一秒たりとも〜許されない means "not even a single second of carelessness is permitted."'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Part 3: ★ Sentence Ordering Challenge',
        instructions: 'Arrange the four scrambled blocks to reconstruct the natural N1 sentence.',
        exercises: [
          {
            englishPrompt: 'Regardless of experience, anyone who has passion can apply.',
            tiles: ['経験の有無を', '情熱があれば', '問わず', '誰でも応募できる'],
            correctSentence: '経験の有無を問わず情熱があれば誰でも応募できる',
            romaji: 'Keiken no umu o towazu jōnetsu ga areba dare demo ōbo dekiru',
            explanation: '経験の有無を問わず ("regardless of experience") + 情熱があれば誰でも応募できる.'
          },
          {
            englishPrompt: 'Her speech was nothing other than the voice of someone who overcame hardship.',
            tiles: ['困難を乗り越えた', '彼女のスピーチは', 'にほかならなかった', '人ならではの言葉'],
            correctSentence: '彼女のスピーチは困難を乗り越えた人ならではの言葉にほかならなかった',
            romaji: 'Kanojo no supīchi wa konnan o norikoeta hito nara de wa no kotoba ni hoka naranakatta',
            explanation: '彼女のスピーチは + 困難を乗り越えた人ならではの言葉 + にほかならなかった.'
          },
          {
            englishPrompt: 'Even while knowing it is difficult, I decided to take on the challenge.',
            tiles: ['難しいと', '引き受ける', '知りつつも', 'ことにした'],
            correctSentence: '難しいと知りつつも引き受けることにした',
            romaji: 'Muzukashii to shiritsutsu mo hikiukeru koto ni shita',
            explanation: '難しいと知りつつも ("even while knowing it is difficult") + 引き受けることにした ("I decided to take it on").'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Part 4: N1 Reading Comprehension',
        title: '学び続ける力 (The Power to Keep Learning)',
        paragraphs: [
          {
            japanese: '技術革新が急速に進む現代社会では、一度身につけた知識やスキルだけで一生を乗り切ることは難しくなっている。確かに、学生時代に専門知識をしっかり学ぶことは重要だ。しかし、社会に出てから直面する課題は多様であり、過去の成功体験に頼り続けるわけにはいかない。',
            romaji: 'Gijutsu kakushin ga kyūsoku ni susumu gendai shakai de wa, ichido mi ni tsuketa chishiki ya sukiru dake de isshō o norikiru koto wa muzukashiku natte iru. Tashika ni, gakusei jidai ni senmon chishiki o shikkari manabu koto wa jūyō da. Shikashi, shakai ni dete kara chokumen suru kadai wa tayō de ari, kako no seikō taiken ni tayoritsuzukeru wake ni wa ikanai.',
            english: 'In modern society where technological innovation advances rapidly, it has become difficult to get through an entire lifetime with only the knowledge and skills learned once. Certainly, studying specialized knowledge thoroughly during school years is important. However, the challenges faced after entering society are diverse, and we cannot keep relying solely on past successes.'
          },
          {
            japanese: '言い換えれば、変化を恐れず、自分のやり方を常に見直し続ける姿勢こそが求められているのである。失敗をマイナスと捉えるのではなく、次の成長へのヒントとして受け止めることができれば、人はいくつになっても成長し続けられるのではないだろうか。',
            romaji: 'Iikaereba, henka o osorezu, jibun no yarikata o tsune ni minaoshitsuzukeru shisei koso ga motomerarete iru no de aru. Shippai o mainasu to toraeru no de wa naku, tsugi no seichō e no hinto to shite uketomeru koto ga dekireba, hito wa ikutsu ni natte mo seichō shitsuzukerareru no de wa nai darō ka.',
            english: 'In other words, an attitude of not fearing change and constantly reviewing one’s own methods is precisely what is needed. Rather than viewing failure as a negative, if we can accept it as a hint for the next growth, can people not continue growing no matter how old they get?'
          }
        ],
        questions: [
          {
            question: 'Why can we no longer rely only on knowledge learned during school years?',
            options: [
              'Because rapid innovation creates diverse challenges that require constant updating.',
              'Because specialized knowledge in school is completely useless.',
              'Because nobody works after graduating anymore.'
            ],
            answer: 'Because rapid innovation creates diverse challenges that require constant updating.'
          },
          {
            question: 'How does the author suggest we view failure?',
            options: [
              'Accept it as a hint for future growth rather than just a negative.',
              'Hide it so nobody notices.',
              'Give up immediately whenever a mistake happens.'
            ],
            answer: 'Accept it as a hint for future growth rather than just a negative.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Exam-Day Calm: You Are Ready!',
        tipTitle: 'Three Smart Habits for Real JLPT Success',
        body: [
          'First, watch your clock gently: do not spend five minutes stuck on one tricky kanji question when reading passages are waiting ahead. Mark your best guess and keep moving!',
          'Second, read the question before the passage in long reading sections so your eyes know what to hunt for. And third, trust all the hours you spent reading, listening, and building sentences—your intuition knows more Japanese than you think!'
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Final Check 1: Which sentence is 100% grammatically natural?',
        audioText: '理由のいかんによらず、規則は守らなければならない。',
        options: [
          { label: '理由のいかんによらず、規則は守らなければならない。', isCorrect: true },
          { label: '理由のいかんによらず、規則は守りざるを得ない。', isCorrect: false },
          { label: '理由のばかりに、規則は守らなければならない。', isCorrect: false }
        ],
        gentleTip: '理由のいかんによらず means "regardless of the reason."'
      },
      {
        prompt: 'Final Check 2: What does 想像だにしなかった mean?',
        audioText: 'こんな結果になるとは想像だにしなかった。',
        options: [
          { label: 'I never even imagined it', isCorrect: true },
          { label: 'I imagined it every day', isCorrect: false },
          { label: 'I was forced to imagine it', isCorrect: false }
        ],
        gentleTip: '〜だに + negative mental verb = "not even (imagine/think)."'
      },
      {
        prompt: 'Final Check 3: Which word means "to review/reconsider"?',
        audioText: '計画を見直す。',
        options: [
          { label: '見直す (みなおす)', isCorrect: true },
          { label: '取り組む (とりくむ)', isCorrect: false },
          { label: '引き受ける (ひきうける)', isCorrect: false }
        ],
        gentleTip: '見 (look) + 直す (fix) = 見直す (review/reconsider)!'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 278: Epilogue: Your Lifelong Journey in Japanese
  // =========================================================================
  {
    id: 'ch-278',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 278,
    title: 'Epilogue: Your Lifelong Journey in Japanese',
    subtitle: 'Celebrate how far you have come—and discover how to make Japanese a joyful, living part of your everyday life forever.',
    tag: 'Orientation',
    pages: [
      {
        kind: 'concept',
        heading: 'From First Sounds to Full Expression',
        body: [
          'Take a moment to look back at where you started. Once upon a time, あ and か looked like mysterious little drawings, and a simple 「ありがとうございます」 felt like a big achievement. Today, you can read newspaper editorials, understand formal speeches, unpack complex kanji compounds, and express subtle shades of emotion.',
          'Reaching N1 mastery is not the finish line of Japanese—it is the moment the doors swing wide open! Now Japanese stops being a "school subject" and becomes a living key to novels, films, podcasts, friendships, travel adventures, and new ways of seeing the world.',
          'Just like a native speaker who keeps learning new proverbs, regional dialects, and technical words throughout their life, your Japanese will keep growing naturally every time you follow your curiosity.'
        ],
        takeaway: 'You are no longer just "studying Japanese"—you are living with Japanese. Follow what you genuinely love, and the language will stay with you for life!'
      },
      {
        kind: 'items',
        heading: '5 Joyful Ways to Keep Your Japanese Alive',
        intro: 'Now that you have the full toolkit, pick habits that feel like play rather than homework.',
        itemType: 'vocab',
        items: [
          {
            id: 'epi-1',
            japanese: '多読',
            romaji: 'tadoku',
            english: 'extensive reading for pleasure',
            whyAndHow: 'Read novels, manga, essays, or recipes you genuinely enjoy without stopping for every single dictionary lookup.',
            audioText: '多読を楽しむ'
          },
          {
            id: 'epi-2',
            japanese: 'シャドーイング',
            romaji: 'shadōingu',
            english: 'shadowing native audio',
            whyAndHow: 'Speak softly right alongside a favorite podcast or drama character to keep your rhythm, pitch, and confidence sharp.',
            audioText: 'シャドーイング'
          },
          {
            id: 'epi-3',
            japanese: '日記',
            romaji: 'nikki',
            english: 'keeping a short Japanese journal',
            whyAndHow: 'Even three sentences a day about your coffee, weather, or thoughts keeps your active grammar muscles warm.',
            audioText: '日本語で日記を書く'
          },
          {
            id: 'epi-4',
            japanese: '一期一会',
            romaji: 'ichigo ichie',
            english: 'treasuring each once-in-a-lifetime encounter',
            whyAndHow: 'A beloved Japanese proverb reminding us to cherish every conversation, trip, and connection we make along the way.',
            audioText: '一期一会'
          },
          {
            id: 'epi-5',
            japanese: '継続は力なり',
            romaji: 'keizoku wa chikara nari',
            english: 'continuing is power / consistency brings strength',
            whyAndHow: 'Ten joyful minutes a day beats five exhausting hours once a month. Little by little, you become unstoppable.',
            audioText: '継続は力なり'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'The Japanese Spirit of Lifelong Learning',
        tipTitle: 'Why There Is No "Too Old" or "Too Late" in Japan',
        body: [
          'In Japan, you will often meet retirees learning watercolor painting, calligraphy, or a new language at community centers, right alongside teenagers studying for exams. The idea of 生涯学習 (shōgai gakushū, lifelong learning) is deeply loved.',
          'Whenever you make a small slip in Japanese—even after passing N1—smile and treat it like discovering a new shell on the beach. Every native speaker still looks up kanji and asks how to read unusual names too!'
        ],
        commonMistake: {
          wrong: 'Thinking "If I stop studying textbooks, I will forget everything."',
          right: 'Replacing textbook drills with real Japanese books, shows, music, and conversations you love.',
          why: 'Joyful daily contact is the strongest memory glue in the world.'
        }
      },
      {
        kind: 'reading',
        heading: 'A Parting Letter to You',
        title: '新しい扉の向こうへ (Beyond the New Door)',
        paragraphs: [
          {
            japanese: 'ここまで長い道のりを歩み続けてきたあなたへ、心から「おめでとうございます」と伝えたい。ひらがな一文字から始まった学びが、今やニュースを読み解き、自分の思いを表現できる力へと成長した。',
            romaji: 'Koko made nagai michinori o ayumitsuzukete kita anata e, kokoro kara "omedetō gozaimasu" to tsutaetai. Hiragana hitomoji kara hajimatta manabi ga, ima ya nyūsu o yomitoki, jibun no omoi o hyōgen dekiru chikara e to seichō shita.',
            english: 'To you, who have kept walking this long road all the way here, I want to say "Congratulations!" from the bottom of my heart. Learning that began from a single hiragana character has now grown into the power to read the news and express your own thoughts.'
          },
          {
            japanese: '言葉の旅に、本当の終わりはない。これからも日本の本や映画、そして人々との出会いを通して、あなたならではの物語を紡いでいってほしい。「継続は力なり」——今日がまた、新しい冒険の始まりである。',
            romaji: 'Kotoba no tabi ni, hontō no owari wa nai. Kore kara mo Nihon no hon ya eiga, soshite hitobito to no deai o tōshite, anata nara de wa no monogatari o tsumuide itte hoshii. "Keizoku wa chikara nari" — kyō ga mata, atarashii bōken no hajimari de aru.',
            english: 'There is no true end to a journey with language. From here on as well, through Japanese books, films, and encounters with people, I hope you will weave a story unique to you. "Consistency is power"—today is once again the beginning of a brand-new adventure.'
          }
        ],
        questions: [
          {
            question: 'What does the letter say about the end of a language journey?',
            options: [
              'There is no true end—today is the beginning of a brand-new adventure.',
              'You should close your books and never read Japanese again.',
              'Only people who live in Tokyo can enjoy Japanese.'
            ],
            answer: 'There is no true end—today is the beginning of a brand-new adventure.'
          },
          {
            question: 'What proverb does the letter share as a parting motto?',
            options: [
              '継続は力なり (Continuity is power).',
              '急がば回れ (Haste makes waste).',
              '猿も木から落ちる (Even monkeys fall from trees).'
            ],
            answer: '継続は力なり (Continuity is power).'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Proverbs for the Road Ahead',
        instructions: 'Choose the expression that completes each inspiring message.',
        exercises: [
          {
            prompt: 'Cherishing every unique meeting with people:',
            sentenceWithBlank: '旅先での出会いを大切にする言葉は（　　　）だ。',
            options: ['一期一会', '温暖化', '検証', '再生'],
            answer: '一期一会',
            explanation: '一期一会 (いちごいちえ) reminds us that each encounter is a once-in-a-lifetime treasure.'
          },
          {
            prompt: 'Small daily steps building real strength:',
            sentenceWithBlank: '毎日十分でも続ければ上達する。まさに（　　　）だ。',
            options: ['継続は力なり', '結論から申し上げます', 'お忙しい中', '乾杯'],
            answer: '継続は力なり',
            explanation: '継続は力なり means "continuing is power."'
          },
          {
            prompt: 'Reading lots of books for pure enjoyment:',
            sentenceWithBlank: '好きな小説をたくさん読む（　　　）は、語彙を増やす楽しい方法だ。',
            options: ['多読', '分析', '開発', '遺産'],
            answer: '多読',
            explanation: '多読 (たどく) means extensive reading for pleasure.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Sentence Puzzle: Your Own New Beginning',
        instructions: 'Arrange the tiles to form a warm parting message.',
        exercises: [
          {
            englishPrompt: 'Today is the beginning of a new adventure.',
            tiles: ['今日が', '始まりだ', '新しい冒険の', 'また'],
            correctSentence: '今日がまた新しい冒険の始まりだ',
            romaji: 'Kyō ga mata atarashii bōken no hajimari da',
            explanation: '今日が (today) + また (once again) + 新しい冒険の始まりだ (is the beginning of a new adventure).'
          },
          {
            englishPrompt: 'Let us keep enjoying Japanese from here on too.',
            tiles: ['これからも', '楽しんでいこう', '日本語を', 'ずっと'],
            correctSentence: 'これからもずっと日本語を楽しんでいこう',
            romaji: 'Kore kara mo zutto Nihongo o tanoshinde ikō',
            explanation: 'これからも (from now on too) + ずっと (always) + 日本語を楽しんでいこう (let us keep enjoying Japanese).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What does 継続は力なり mean?',
        audioText: '継続は力なり。',
        options: [
          { label: 'Consistency / continuing brings strength', isCorrect: true },
          { label: 'Speed is the only thing that matters', isCorrect: false },
          { label: 'Never ask questions', isCorrect: false }
        ],
        gentleTip: '継続 (continuing) + 力 (power) = steady daily effort makes you strong!'
      },
      {
        prompt: 'What is 一期一会?',
        audioText: '一期一会を大切にする。',
        options: [
          { label: 'Treasuring each once-in-a-lifetime encounter', isCorrect: true },
          { label: 'A type of JLPT grammar test', isCorrect: false },
          { label: 'A formal business apology', isCorrect: false }
        ],
        gentleTip: '一期一会 (いちごいちえ) is one of Japan’s most cherished proverbs about human connection.'
      },
      {
        prompt: 'What is the best way to keep your N1 Japanese sharp for life?',
        audioText: '好きな本や映画で日本語を楽しもう。',
        options: [
          { label: 'Make Japanese part of things you genuinely enjoy every day', isCorrect: true },
          { label: 'Lock your books away and never use Japanese again', isCorrect: false },
          { label: 'Only memorize random dictionary pages', isCorrect: false }
        ],
        gentleTip: 'Enjoyment is the secret to lifelong fluency. おめでとうございます！'
      }
    ]
  }
];
