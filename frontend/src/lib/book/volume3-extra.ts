import { BookChapter } from './types';

export const VOLUME_3_EXTRA: BookChapter[] = [
  // =========================================================================
  // CHAPTER 123: Comparisons & Preferences Deep Dive
  // =========================================================================
  {
    id: 'ch123-comparisons-preferences',
    partNumber: 3,
    partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan (Chapters 41–60)',
    chapterNumber: 123,
    title: 'Comparisons & Preferences Deep Dive',
    subtitle: 'Comparing two or more things naturally with より, ほど〜ない, 一番, and どちら',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Two Ways to Say One Thing Beats Another',
        body: [
          'Every day we compare things: Is the train faster than the bus? Is summer hotter than spring? In Japanese, you can compare two things from two different angles. You can point at the winner with より ("than"), or you can gently say the other one does not reach the same level with ほど〜ない ("not as ... as").',
          'Imagine two mountains side by side. If you say "Mount Fuji is higher than Mount Takao," you put Mount Fuji in the spotlight with は and mark Mount Takao as the starting point with より. Think of より as a little measuring stick saying "compared to this."',
          'On the other hand, if you want to be softer—especially when talking about people, prices, or skills—you can say "Mount Takao is not as high as Mount Fuji" using ほど plus a negative adjective. Japanese speakers love ほど〜ない because it sounds gentle and avoids putting anything down too harshly.',
        ],
        comparison: {
          leftLabel: 'Highlighting the Winner (より)',
          leftText: '東京は 大阪より 大きいです。\nTokyo is bigger than Osaka.',
          rightLabel: 'Softening with Not-As-Much (ほど〜ない)',
          rightText: '大阪は 東京ほど 大きくないです。\nOsaka is not as big as Tokyo.',
        },
        takeaway: 'Use より with a positive adjective to highlight what is MORE, and ほど with a negative adjective to say something is NOT AS much.',
      },
      {
        kind: 'builder',
        heading: 'Building Comparisons with より and のほうが',
        formula: 'A は B より [Adjective] です  /  B より A のほうが [Adjective] です',
        formulaMeaning: 'A is more [Adjective] than B.',
        whyItWorks:
          'In Japanese, adjectives never change into "-er" forms like "bigger" or "faster." The word 大きい stays 大きい! The particle より does all the comparing work for you. When you want to emphasize which side you prefer or which one wins, add のほうが ("the side of A") right after A.',
        examples: [
          {
            japanese: '新幹線は 飛行機より 便利です。',
            romaji: 'Shinkansen wa hikōki yori benri desu.',
            english: 'The bullet train is more convenient than an airplane.',
            breakdown: '新幹線 (bullet train) + は + 飛行機 (airplane) + より (than) + 便利です (is convenient)',
          },
          {
            japanese: 'コーヒーより お茶のほうが 好きです。',
            romaji: 'Kōhī yori ocha no hō ga suki desu.',
            english: 'I like tea more than coffee.',
            breakdown: 'コーヒーより (than coffee) + お茶のほうが (tea side) + 好きです (is liked)',
          },
          {
            japanese: '冬より 夏のほうが ずっと あついです。',
            romaji: 'Fuyu yori natsu no hō ga zutto atsui desu.',
            english: 'Summer is much hotter than winter.',
            breakdown: '冬より (than winter) + 夏のほうが (summer side) + ずっと (by far) + あついです (is hot)',
          },
        ],
      },
      {
        kind: 'builder',
        heading: 'Softening with ほど〜ない and Choosing with どちら & 一番',
        formula: 'A は B ほど [Adjective Negative]  /  A と B と どちらが [Adj] ですか',
        formulaMeaning: 'A is not as [Adj] as B. / Between A and B, which is more [Adj]?',
        whyItWorks:
          'When you ask someone to choose between two items, use どちら (or casual どっち). When there are three or more items—like all the seasons, all Japanese foods, or everyone in class—switch to 一番 (いちばん, "number one") and ask with 何 (なに), どこ, いつ, or だれ.',
        examples: [
          {
            japanese: '今年の冬は 去年ほど さむくないです。',
            romaji: 'Kotoshi no fuyu wa kyonen hodo samukunai desu.',
            english: 'This winter is not as cold as last year.',
            breakdown: '今年の冬は + 去年ほど (as last year) + さむくないです (is not cold)',
          },
          {
            japanese: 'うどんと そばと どちらが 好きですか。',
            romaji: 'Udon to soba to dochira ga suki desu ka.',
            english: 'Between udon and soba, which do you like better?',
            breakdown: 'うどんと そばと (udon and soba) + どちらが (which of the two) + 好きですか',
          },
          {
            japanese: '日本の料理の中で、すしが 一番 好きです。',
            romaji: 'Nihon no ryōri no naka de, sushi ga ichiban suki desu.',
            english: 'Among Japanese dishes, I like sushi the best.',
            breakdown: '日本の料理の中で (among Japanese food) + すしが + 一番 (number one) + 好きです',
          },
        ],
      },
      {
        kind: 'dialogue',
        heading: 'Choosing Lunch Together',
        setting: 'Kenji and Maya are walking past a noodle shop and a curry restaurant at noon.',
        lines: [
          {
            speaker: 'Kenji',
            japanese: 'マヤさん、ラーメンと カレーと どちらが 食べたいですか。',
            romaji: 'Maya-san, rāmen to karē to dochira ga tabetai desu ka.',
            english: 'Maya, between ramen and curry, which would you like to eat?',
          },
          {
            speaker: 'Maya',
            japanese: 'そうですね。きのう ラーメンを 食べたので、今日は カレーのほうが いいです。',
            romaji: 'Sō desu ne. Kinō rāmen o tabeta node, kyō wa karē no hō ga ii desu.',
            english: 'Let me see. Since I ate ramen yesterday, curry sounds better today.',
          },
          {
            speaker: 'Kenji',
            japanese: 'あそこの カレー屋さんは 駅前の店ほど 高くないですよ。',
            romaji: 'Asoko no karē-ya-san wa ekimae no mise hodo takakunai desu yo.',
            english: 'That curry place over there is not as expensive as the shop in front of the station.',
          },
          {
            speaker: 'Maya',
            japanese: 'いいですね！辛いカレーが 一番 好きなんです。',
            romaji: 'Ii desu ne! Karai karē ga ichiban suki nan desu.',
            english: 'Nice! Spicy curry is actually my favorite.',
          },
        ],
      },
      {
        kind: 'culture',
        heading: 'Keeping Comparisons Gentle in Japan',
        tipTitle: 'Why ほど〜ない and のほうが Are Social Superpowers',
        body: [
          'In Japanese conversation, directly saying "A is worse than B" or "Your cooking is less tasty than hers" can sound quite sharp. Even when talking about everyday things like cities, restaurants, or weather, speakers often soften the edge.',
          'Using ほど〜ない lets you praise one thing without making the other sound bad. Saying "Today is not as hot as yesterday" feels calmer and friendlier than "Yesterday was way worse than today." And when asked "Which do you like?", answering with "どちらも好きですが、〜のほうが…" ("I like both, but...") is a warm, polite habit you will hear everywhere.',
        ],
        commonMistake: {
          wrong: '私は 日本語が 英語より じょうずじゃありません。',
          right: '私の日本語は 英語ほど じょうずじゃありません。',
          why: 'ほど pairs naturally with negative adjectives like じょうずじゃない to mean "not as good as." Using より with a negative sentence usually sounds awkward.',
        },
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Pick the Right Comparison Word',
        instructions: 'Choose the word or phrase that completes each comparison naturally.',
        exercises: [
          {
            prompt: 'Say that airplanes are faster than trains.',
            sentenceWithBlank: '飛行機は 電車＿＿＿ はやいです。',
            options: ['より', 'ほど', '一番', 'どちら'],
            answer: 'より',
            explanation: 'Use より after the item you are comparing against when the adjective is positive (はやいです).',
          },
          {
            prompt: 'Say that today is not as cold as yesterday.',
            sentenceWithBlank: '今日は きのう＿＿＿ さむくないです。',
            options: ['ほど', 'より', 'のほうが', '一番'],
            answer: 'ほど',
            explanation: 'ほど always teams up with a negative ending (さむくないです) to mean "not as ... as."',
          },
          {
            prompt: 'Ask which of two drinks the listener prefers.',
            sentenceWithBlank: 'コーヒーと こうちゃと、＿＿＿が 好きですか。',
            options: ['どちら', 'どれ', 'なに', '一番'],
            answer: 'どちら',
            explanation: 'For a choice between two items, Japanese uses どちら (or casual どっち).',
          },
          {
            prompt: 'Say that spring is your favorite of all four seasons.',
            sentenceWithBlank: 'きせつの中で、春が ＿＿＿ 好きです。',
            options: ['一番', 'より', 'ほど', 'どちら'],
            answer: '一番',
            explanation: 'Among three or more things (the four seasons), use 一番 ("most / number one").',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'How do you say "This book is not as difficult as that book"?',
        audioText: 'この本は あの本ほど むずかしくないです。',
        options: [
          { label: 'この本は あの本ほど むずかしくないです。', sublabel: 'Uses ほど + negative', isCorrect: true },
          { label: 'この本は あの本より むずかしくないです。', sublabel: 'Uses より + negative', isCorrect: false },
          { label: 'この本は あの本一番 むずかしくないです。', sublabel: 'Uses 一番 + negative', isCorrect: false },
        ],
        gentleTip: 'Remember the golden pair: ほど + negative adjective!',
      },
      {
        prompt: 'Which question word do you use when choosing between TWO items (A と B と)?',
        audioText: 'うどんと そばと どちらが 好きですか。',
        options: [
          { label: 'どちら', sublabel: 'For 2 items', isCorrect: true },
          { label: 'どれ', sublabel: 'For 3+ items', isCorrect: false },
          { label: 'どこ', sublabel: 'For places', isCorrect: false },
        ],
        gentleTip: 'どちら means "which one of the two." For three or more items, switch to どれ.',
      },
      {
        prompt: 'What does のほうが do in 「夏より 冬のほうが 好きです」?',
        audioText: '夏より 冬のほうが 好きです。',
        options: [
          { label: 'Highlights "winter" as the preferred side', isCorrect: true },
          { label: 'Makes the sentence negative', isCorrect: false },
          { label: 'Turns "winter" into a past-tense verb', isCorrect: false },
        ],
        gentleTip: 'ほう literally means "side/direction," so 冬のほうが points at winter as the winner.',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 124: Noun Modification & Storytelling
  // =========================================================================
  {
    id: 'ch124-noun-modification',
    partNumber: 3,
    partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan (Chapters 41–60)',
    chapterNumber: 124,
    title: 'Noun Modification & Storytelling',
    subtitle: 'Describing people and things with full mini-sentences like きのう買った本',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Put the Whole Story Before the Noun',
        body: [
          'In English, we often put a description after a noun using words like "that" or "who": "the book that I bought yesterday," or "the person who is wearing glasses." Japanese does not use "that" or "who" at all! Instead, it takes the entire mini-sentence and places it right in front of the noun, just like a big adjective.',
          'Think of it like wrapping a gift. In Japanese, the description is the wrapping paper, and the noun is the box at the very end. So "the book I bought yesterday" becomes "yesterday-bought book" (きのう買った本). "The person wearing glasses" becomes "glasses-wearing person" (めがねをかけている人).',
          'There is only one rule to remember: the verb inside the wrapping paper must be in its plain form (dictionary form, た-form, ない-form, or ている-form)—never ます or です! Once you finish the noun phrase, you can plug it into any normal sentence with は, が, を, or に.',
        ],
        comparison: {
          leftLabel: 'English Order (Noun First)',
          leftText: 'the book [that I bought yesterday]',
          rightLabel: 'Japanese Order (Story First)',
          rightText: '[きのう買った] 本\n(yesterday-bought) book',
        },
        takeaway: 'In Japanese, everything that describes a noun goes BEFORE the noun, using plain-form verbs—never ます!',
      },
      {
        kind: 'builder',
        heading: 'Attaching Plain Verbs to Nouns',
        formula: '[Plain-Form Mini-Sentence] + Noun + Particle (は / が / を / に)',
        formulaMeaning: 'The [Noun] that [did/is doing/does] ...',
        whyItWorks:
          'When a mini-sentence modifies a noun, any subject inside that mini-sentence uses が (or の) instead of は, because は is saved for the main topic of the whole sentence. For example: 私が 作った ケーキ ("the cake that I made").',
        examples: [
          {
            japanese: 'これは きのう 本屋で 買った 本です。',
            romaji: 'Kore wa kinō honya de katta hon desu.',
            english: 'This is the book I bought at the bookstore yesterday.',
            breakdown: '[きのう 本屋で 買った] (bought at the bookstore yesterday) + 本 (book) + です',
          },
          {
            japanese: 'あそこで コーヒーを 飲んでいる 人は だれですか。',
            romaji: 'Asoko de kōhī o nonde iru hito wa dare desu ka.',
            english: 'Who is that person drinking coffee over there?',
            breakdown: '[あそこで コーヒーを 飲んでいる] (drinking coffee over there) + 人 (person) + は だれですか',
          },
          {
            japanese: '母が 送ってくれた お菓子を みんなで 食べました。',
            romaji: 'Haha ga okutte kureta okashi o minna de tabemashita.',
            english: 'We all ate the sweets that my mom sent me.',
            breakdown: '[母が 送ってくれた] (that mom sent me) + お菓子 (sweets) + を 食べました',
          },
        ],
      },
      {
        kind: 'items',
        heading: 'Describing People: Wearing Verbs by Body Part',
        intro:
          'In English, we use one verb—"wear"—for everything from hats to shoes. In Japanese, the verb changes depending on where on the body the item goes! Pairing these with ている + 人 lets you point out anyone in a crowd.',
        itemType: 'vocab',
        items: [
          {
            id: 'wear-kiru',
            japanese: '着る（きている人）',
            romaji: 'kiru (kite iru hito)',
            english: 'to wear on the upper body (shirt, coat, jacket)',
            whyAndHow: 'Use 着る for anything you slip over your shoulders or torso, like シャツ (shirt) or コート (coat).',
            audioText: '白いシャツを着ている人',
          },
          {
            id: 'wear-haku',
            japanese: 'はく（はいている人）',
            romaji: 'haku (haite iru hito)',
            english: 'to wear on the lower body (pants, skirt, shoes, socks)',
            whyAndHow: 'Use はく for anything you step into from the feet up: ズボン (pants), スカート (skirt), 靴 (shoes).',
            audioText: '黒い靴をはいている人',
          },
          {
            id: 'wear-kaburu',
            japanese: 'かぶる（かぶっている人）',
            romaji: 'kaburu (kabutte iru hito)',
            english: 'to wear on the head (hat, cap, helmet)',
            whyAndHow: 'Use かぶる for anything that sits on top of your head, like 帽子 (hat).',
            audioText: '赤い帽子をかぶっている人',
          },
          {
            id: 'wear-kakeru',
            japanese: 'かける（かけている人）',
            romaji: 'kakeru (kakete iru hito)',
            english: 'to wear glasses',
            whyAndHow: 'Glasses hook over your ears and nose, so Japanese uses かける ("to hang/hook"): めがねをかけている人.',
            audioText: 'めがねをかけている人',
          },
        ],
      },
      {
        kind: 'dialogue',
        heading: 'Meeting a Friend at Shibuya Station',
        setting: 'Yuki is on the phone with Liam, trying to spot him in front of the station.',
        lines: [
          {
            speaker: 'Yuki',
            japanese: 'リアムさん、今 どこに いますか。',
            romaji: 'Riamu-san, ima doko ni imasu ka.',
            english: 'Liam, where are you right now?',
          },
          {
            speaker: 'Liam',
            japanese: '駅の北口に います。青いジャケットを 着ている 人が 僕です。',
            romaji: 'Eki no kitaguchi ni imasu. Aoi jaketto o kite iru hito ga boku desu.',
            english: 'I am at the north exit of the station. The person wearing a blue jacket is me.',
          },
          {
            speaker: 'Yuki',
            japanese: 'あ、帽子を かぶって、大きいカバンを 持っている 人ですか。',
            romaji: 'A, bōshi o kabutte, ōkii kaban o motte iru hito desu ka.',
            english: 'Oh, the person wearing a hat and holding a big bag?',
          },
          {
            speaker: 'Liam',
            japanese: 'そうです！今から 行く 店は、友達が おしえてくれた 店ですよ。',
            romaji: 'Sō desu! Ima kara iku mise wa, tomodachi ga oshiete kureta mise desu yo.',
            english: 'That is right! The shop we are going to now is one a friend told me about.',
          },
        ],
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Noun-Modified Sentences',
        instructions: 'Arrange the tiles into natural Japanese sentences where the story comes before the noun.',
        exercises: [
          {
            englishPrompt: 'The person wearing glasses is Tanaka-sensei.',
            tiles: ['めがねを', '人は', 'かけている', '田中先生です。'],
            correctSentence: 'めがねを かけている 人は 田中先生です。',
            romaji: 'Megane o kakete iru hito wa Tanaka-sensei desu.',
            explanation: 'Put "wearing glasses" (めがねをかけている) directly before 人 (person), then add は 田中先生です.',
          },
          {
            englishPrompt: 'I ate the bread that I bought this morning.',
            tiles: ['パンを', '今朝', '食べました。', '買った'],
            correctSentence: '今朝 買った パンを 食べました。',
            romaji: 'Kesa katta pan o tabemashita.',
            explanation: '"Bought this morning" (今朝 買った) modifies パン (bread), followed by を 食べました.',
          },
          {
            englishPrompt: 'The town where I was born is very quiet.',
            tiles: ['とても', '生まれた', '静かです。', '私が', '町は'],
            correctSentence: '私が 生まれた 町は とても 静かです。',
            romaji: 'Watashi ga umareta machi wa totemo shizuka desu.',
            explanation: 'Inside the modifier clause, "I" takes が: 私が 生まれた 町 (the town where I was born).',
          },
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Choose the Right Form Before the Noun',
        instructions: 'Pick the correct verb or particle to complete each noun-modifying phrase.',
        exercises: [
          {
            prompt: 'Complete "the movie I watched last week."',
            sentenceWithBlank: '先週 ＿＿＿ 映画は おもしろかったです。',
            options: ['見た', '見ました', '見て', '見るの'],
            answer: '見た',
            explanation: 'Verbs before a noun must be in plain form. Past plain form of 見る is 見た.',
          },
          {
            prompt: 'Choose the right verb for wearing a hat.',
            sentenceWithBlank: '赤い帽子を ＿＿＿ 子どもが 走っています。',
            options: ['かぶっている', '着ている', 'はいている', 'かけている'],
            answer: 'かぶっている',
            explanation: 'Hats go on the head, so use かぶる (かぶっている).',
          },
          {
            prompt: 'Choose the right particle for the subject inside the modifier.',
            sentenceWithBlank: '父＿＿＿ 作った 料理は おいしいです。',
            options: ['が', 'は', 'を', 'に'],
            answer: 'が',
            explanation: 'Inside a noun-modifying clause, the doer of the action takes が (or の), never は.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which sentence correctly says "the coffee I drank this morning"?',
        audioText: '今朝 飲んだ コーヒー',
        options: [
          { label: '今朝 飲んだ コーヒー', sublabel: 'Plain past form before noun', isCorrect: true },
          { label: '今朝 飲みました コーヒー', sublabel: 'Polite form before noun', isCorrect: false },
          { label: 'コーヒー 今朝 飲んだ', sublabel: 'Noun before modifier', isCorrect: false },
        ],
        gentleTip: 'Keep the verb in plain form (飲んだ) and place it right in front of the noun!',
      },
      {
        prompt: 'Which verb do you use for wearing shoes or pants?',
        audioText: '新しい靴をはいている人',
        options: [
          { label: 'はく', sublabel: 'Lower body & footwear', isCorrect: true },
          { label: '着る', sublabel: 'Upper body', isCorrect: false },
          { label: 'かぶる', sublabel: 'Headwear', isCorrect: false },
        ],
        gentleTip: 'Anything you step into—pants, skirts, socks, shoes—uses はく.',
      },
      {
        prompt: 'In 「あそこで 本を 読んでいる 人は だれですか」, what is the main topic?',
        audioText: 'あそこで 本を 読んでいる 人は だれですか。',
        options: [
          { label: 'あそこで 本を 読んでいる 人 (the person reading a book over there)', isCorrect: true },
          { label: '本 (the book)', isCorrect: false },
          { label: 'あそこ (over there)', isCorrect: false },
        ],
        gentleTip: 'Everything before は forms one big noun phrase: "the person who is reading a book over there."',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 125: Potential Form & Changes
  // =========================================================================
  {
    id: 'ch125-potential-changes',
    partNumber: 3,
    partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan (Chapters 41–60)',
    chapterNumber: 125,
    title: 'Potential Form & Changes',
    subtitle: 'Saying what you can do with 〜られる, 見える vs 見られる, and 〜ようになる',
    tag: 'Verbs',
    pages: [
      {
        kind: 'concept',
        heading: 'Can Do vs. Naturally Visible',
        body: [
          'In beginner Japanese, you learned "I can do X" using 〜ことができます. Now it is time for the sleek, everyday shortcut that native speakers use constantly: the Potential Form! For Group 1 (u-verbs), shift the final u-sound to an e-sound and add る (書く → 書ける). For Group 2 (ru-verbs), drop る and add られる (食べる → 食べられる). And the two irregulars become できる (する) and こられる (来る).',
          'There is one famous pair that trips up almost every learner: 見える vs. 見られる, and 聞こえる vs. 聞ける. Think of 見える and 聞こえる as your eyes and ears working automatically. If you open your curtains and Mount Fuji is right there, it enters your eyes naturally—that is 見える! If the neighbor’s music drifts through your window, it enters your ears—that is 聞こえる!',
          'On the other hand, 見られる and 聞ける mean you have the chance or ability to watch or listen on purpose—like being able to watch a movie on a plane, or being able to listen to a podcast offline.',
        ],
        comparison: {
          leftLabel: 'Natural / Automatic (見える・聞こえる)',
          leftText: '窓から 富士山が 見えます。\nMt. Fuji is visible from the window.',
          rightLabel: 'Opportunity / Ability (見られる・聞ける)',
          rightText: 'このアプリで 日本の映画が 見られます。\nYou can watch Japanese movies on this app.',
        },
        takeaway: 'Potential verbs usually mark the object with が instead of を. Use 見える/聞こえる for what naturally reaches your senses, and 見られる/聞ける for intentional watching or listening.',
      },
      {
        kind: 'builder',
        heading: 'Making and Using the Potential Form',
        formula: '[Noun] が + [Potential Verb] (〜える / 〜られる / できる / こられる)',
        formulaMeaning: 'Can [verb] / Be able to [verb] [Noun].',
        whyItWorks:
          'Potential verbs describe a state of ability rather than a direct action hitting an object, so Japanese speakers normally switch を to が (e.g., 日本語が 話せます, "I can speak Japanese"). In casual spoken Japanese, people often shorten 〜られる to 〜れる (食べれる, 見れる), though 〜られる is still the standard polite form to know.',
        examples: [
          {
            japanese: '私は ひらがなと カタカナが 読めます。',
            romaji: 'Watashi wa hiragana to katakana ga yomemasu.',
            english: 'I can read hiragana and katakana.',
            breakdown: '読む (to read) → 読める (can read) → polite 読めます',
          },
          {
            japanese: 'からい料理も 食べられますか。',
            romaji: 'Karai ryōri mo taberaremasu ka.',
            english: 'Can you eat spicy food too?',
            breakdown: '食べる (Group 2) → 食べられる (can eat) → polite 食べられますか',
          },
          {
            japanese: '明日は 忙しくて、パーティーに こられません。',
            romaji: 'Ashita wa isogashikute, pātī ni koraremasen.',
            english: 'I am busy tomorrow, so I cannot come to the party.',
            breakdown: '来る (irregular) → こられる (can come) → negative こられません',
          },
        ],
      },
      {
        kind: 'builder',
        heading: 'Describing Growth Over Time with 〜ようになる',
        formula: '[Verb Plain / Potential Form] + ようになる / ようになりました',
        formulaMeaning: 'Reached the point where one can... / Came to...',
        whyItWorks:
          'Life is full of progress! When you want to say "I couldn’t read kanji before, but now I can," Japanese pairs the potential form with ようになる ("to become so that"). It captures the journey from "not able" to "able," or from one habit to a new one.',
        examples: [
          {
            japanese: '毎日 練習して、日本語が 話せるようになりました。',
            romaji: 'Mainichi renshū shite, Nihongo ga hanaseru yō ni narimashita.',
            english: 'By practicing every day, I became able to speak Japanese.',
            breakdown: '話せる (can speak) + ようになりました (came to be)',
          },
          {
            japanese: 'やっと はしが 上手に 使えるようになりました。',
            romaji: 'Yatto hashi ga jōzu ni tsukaeru yō ni narimashita.',
            english: 'I finally became able to use chopsticks well.',
            breakdown: '使える (can use) + ようになりました',
          },
          {
            japanese: '最近、野菜を よく 食べるようになりました。',
            romaji: 'Saikin, yasai o yoku taberu yō ni narimashita.',
            english: 'Recently, I have started eating vegetables often.',
            breakdown: '食べる (plain verb for a new habit) + ようになりました',
          },
        ],
      },
      {
        kind: 'dialogue',
        heading: 'Checking Out the View from a New Apartment',
        setting: 'Sora is visiting her friend Daniel’s new apartment on the 8th floor.',
        lines: [
          {
            speaker: 'Sora',
            japanese: 'わあ、いい部屋ですね！ベランダから 海が 見えますよ。',
            romaji: 'Wā, ii heya desu ne! Beranda kara umi ga miemasu yo.',
            english: 'Wow, what a nice room! You can see the ocean from the balcony.',
          },
          {
            speaker: 'Daniel',
            japanese: '天気が いい日は 富士山も 見えるんです。',
            romaji: 'Tenki ga ii hi wa Fujisan mo mieru n desu.',
            english: 'On clear days, Mt. Fuji is visible too.',
          },
          {
            speaker: 'Sora',
            japanese: 'すごい！あ、お皿が たくさん ありますね。料理も できるようになりましたか。',
            romaji: 'Sugoi! A, osara ga takusan arimasu ne. Ryōri mo dekiru yō ni narimashita ka.',
            english: 'Amazing! Oh, you have lots of plates. Have you become able to cook too?',
          },
          {
            speaker: 'Daniel',
            japanese: 'はい、まだ 少しですが、カレーや みそ汁が 作れるようになりました。',
            romaji: 'Hai, mada sukoshi desu ga, karē ya misoshiru ga tsukureru yō ni narimashita.',
            english: 'Yes, just a little so far, but I have become able to make curry and miso soup.',
          },
        ],
      },
      {
        kind: 'culture',
        heading: 'Talking About Skills Without Bragging',
        tipTitle: 'じょうず vs. とくい vs. うまい, and How to Accept a Compliment',
        body: [
          'When you praise someone’s skill in Japanese, じょうず (skillful) is your go-to polite word—but never use じょうず about yourself! Saying "私は日本語がじょうずです" sounds like boasting. Instead, use とくい ("my strong point / good at") when talking about something you enjoy and do well, or うまい in casual speech.',
          'And what if someone says "日本語が じょうずですね！" ("Your Japanese is so good!")? In Japan, people practice 謙遜 (けんそん, humility). Instead of saying "Yes, I am!", smile and say 「いいえ、まだまだです」 ("No, I still have a long way to go") or 「ありがとうございます。でも、まだまだです。」',
        ],
        commonMistake: {
          wrong: '私は ピアノが じょうずです。',
          right: '私は ピアノが とくいです。（or 少し ひけます。）',
          why: 'じょうず is for praising others. For yourself, use とくいです or a modest potential phrase like 少し〜できます.',
        },
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Potential Verbs & Growth',
        instructions: 'Choose the best option for each sentence.',
        exercises: [
          {
            prompt: 'Say that you can hear the sound of waves from the room.',
            sentenceWithBlank: '部屋から 波の音が ＿＿＿。',
            options: ['聞こえます', '聞けます', '聞きます', '聞こえられます'],
            answer: '聞こえます',
            explanation: 'Sounds reaching your ears naturally without trying use 聞こえる.',
          },
          {
            prompt: 'Say that you can watch anime on this website.',
            sentenceWithBlank: 'このサイトで アニメが ＿＿＿。',
            options: ['見られます', '見えます', '見ます', '見れますか'],
            answer: '見られます',
            explanation: 'Having the opportunity or ability to intentionally watch something uses 見られる.',
          },
          {
            prompt: 'Say that you became able to read kanji.',
            sentenceWithBlank: '漢字が 読める ＿＿＿。',
            options: ['ようになりました', 'ことにしました', 'ことができます', 'と思いました'],
            answer: 'ようになりました',
            explanation: 'Potential verb + ようになりました expresses a change in ability over time.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'What is the potential form of 書く (to write)?',
        audioText: '漢字が書けます',
        options: [
          { label: '書ける', sublabel: 'Shift u → e + る', isCorrect: true },
          { label: '書かれる', sublabel: 'Passive form', isCorrect: false },
          { label: '書かせる', sublabel: 'Causative form', isCorrect: false },
        ],
        gentleTip: 'For Group 1 verbs, shift the final u-sound to an e-sound and add る: 書く → 書ける!',
      },
      {
        prompt: 'Which verb fits: "Because the seat was in the back, I couldn’t see the stage"?',
        audioText: '後ろの席だったので、ステージが見えませんでした。',
        options: [
          { label: '見えませんでした', sublabel: 'Natural visibility', isCorrect: true },
          { label: '見られませんでした', sublabel: 'Opportunity', isCorrect: false },
          { label: '見ませんでした', sublabel: 'Did not watch', isCorrect: false },
        ],
        gentleTip: 'When something is (or isn’t) in your line of sight naturally, use 見える / 見えません.',
      },
      {
        prompt: 'How should you humbly reply when someone praises your Japanese?',
        audioText: 'いいえ、まだまだです。',
        options: [
          { label: 'いいえ、まだまだです。', sublabel: 'No, I still have a long way to go.', isCorrect: true },
          { label: 'はい、じょうずです。', sublabel: 'Yes, I am skillful.', isCorrect: false },
          { label: 'いいえ、下手です。', sublabel: 'Too blunt', isCorrect: false },
        ],
        gentleTip: 'いいえ、まだまだです is the warm, classic humble response in Japan.',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 126: Giving & Receiving in Real Life
  // =========================================================================
  {
    id: 'ch126-giving-receiving',
    partNumber: 3,
    partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan (Chapters 41–60)',
    chapterNumber: 126,
    title: 'Giving & Receiving in Real Life',
    subtitle: 'Mastering the camera angle of あげる, くれる, もらう, and polite favors',
    tag: 'Verbs',
    pages: [
      {
        kind: 'concept',
        heading: 'It Is All About the Camera Angle',
        body: [
          'English has one word for "give" and one word for "receive." Japanese cares deeply about direction—who is the giver, who is the receiver, and where "me" (or my family) stands in the picture!',
          'Imagine holding a camera. If the gift moves AWAY from you (you give to someone, or someone gives to a third person), use あげる. If the gift moves TOWARD you (someone gives to you or your family), you can NEVER use あげる—you MUST use くれる!',
          'And if you want to put the receiver in the spotlight as the subject ("I received X from Y"), use もらう. Once you lock in that camera angle, you can attach those exact same three verbs to any て-form verb to talk about doing favors for each other!',
        ],
        comparison: {
          leftLabel: 'Moving Away (あげる)',
          leftText: '私は 友達に プレゼントを あげました。\nI gave a present to my friend.',
          rightLabel: 'Coming Toward Me (くれる)',
          rightText: '友達が 私に プレゼントを くれました。\nMy friend gave a present to me.',
        },
        takeaway: 'Outward = あげる. Inward (to me/my group) = くれる. Receiving from someone = もらう.',
      },
      {
        kind: 'items',
        heading: 'The Six Giving & Receiving Verbs (Everyday + Polite)',
        intro:
          'Along with the three everyday verbs, Japanese has polite upgrades for bosses, teachers, elders, and even pets or plants. Here is your complete map.',
        itemType: 'vocab',
        items: [
          {
            id: 'give-ageru',
            japanese: 'あげる / さしあげる',
            romaji: 'ageru / sashiageru',
            english: 'to give (away from me)',
            whyAndHow: 'あげます is standard polite. Use さしあげます when giving to a boss or teacher, and やる for pets or plants.',
            audioText: '先生に花をさしあげました',
          },
          {
            id: 'give-kureru',
            japanese: 'くれる / くださる',
            romaji: 'kureru / kudasaru',
            english: 'to give (to me or my family)',
            whyAndHow: 'くれます is standard. When a teacher, boss, or customer gives something to you, upgrade to くださいます!',
            audioText: '先生が本をくださいました',
          },
          {
            id: 'receive-morau',
            japanese: 'もらう / いただく',
            romaji: 'morau / itadaku',
            english: 'to receive (from someone)',
            whyAndHow: 'もらいます is standard. Use いただきます when receiving from someone higher in status—yes, just like いただきます before meals!',
            audioText: '部長からおみやげをいただきました',
          },
        ],
      },
      {
        kind: 'builder',
        heading: 'Doing Favors: 〜てあげる, 〜てくれる, 〜てもらう',
        formula: '[Verb て-form] + あげる / くれる / もらう (or いただく / くださる)',
        formulaMeaning: 'Do [verb] for someone / Someone does [verb] for me / Have someone do [verb].',
        whyItWorks:
          'When you attach あげる, くれる, or もらう to a て-form verb, you turn a plain action into an act of kindness! Notice the particles: with 〜てくれる, the helper takes が or は. With 〜てもらう, the helper takes に or から.',
        examples: [
          {
            japanese: '荷物、持ってあげましょうか。',
            romaji: 'Nimotsu, motte agemashō ka.',
            english: 'Shall I carry your bag for you?',
            breakdown: '持つ (hold) → 持って + あげましょうか (shall I do it for you?)',
          },
          {
            japanese: '先輩が 仕事のやり方を 教えてくれました。',
            romaji: 'Senpai ga shigoto no yarikata o oshiete kuremashita.',
            english: 'My senior coworker kindly taught me how to do the work.',
            breakdown: '教える → 教えて + くれました (did for me)',
          },
          {
            japanese: '先生に レポートを なおしていただきました。',
            romaji: 'Sensei ni repōto o naoshite itadakimashita.',
            english: 'I had my teacher kindly correct my report.',
            breakdown: '先生に (from teacher) + なおして + いただきました (politely received the favor)',
          },
        ],
      },
      {
        kind: 'dialogue',
        heading: 'Help at the Office',
        setting: 'Mina is struggling with a heavy box and a new printer at her part-time office.',
        lines: [
          {
            speaker: 'Sato',
            japanese: 'ミナさん、重そうですね。手伝ってあげましょうか。',
            romaji: 'Mina-san, omo-sō desu ne. Tetsudatte agemashō ka.',
            english: 'Mina, that looks heavy. Shall I help you with it?',
          },
          {
            speaker: 'Mina',
            japanese: 'ありがとうございます！とても 助かります。',
            romaji: 'Arigatō gozaimasu! Totemo tasukarimasu.',
            english: 'Thank you so much! That really helps.',
          },
          {
            speaker: 'Sato',
            japanese: 'さっき、田中さんが コーヒーを いれてくれましたよ。いっしょに 飲みませんか。',
            romaji: 'Sakki, Tanaka-san ga kōhī o irete kuremashita yo. Issho ni nomimasen ka.',
            english: 'Earlier, Tanaka made coffee for us. Would you like to drink some together?',
          },
          {
            speaker: 'Mina',
            japanese: 'わあ、うれしいです。あとで 田中さんに お礼を 言いますね。',
            romaji: 'Wā, ureshii desu. Ato de Tanaka-san ni orei o iimasu ne.',
            english: 'Oh, how nice! I will say thank you to Tanaka later.',
          },
        ],
      },
      {
        kind: 'culture',
        heading: 'Be Careful with 〜てあげる!',
        tipTitle: 'Why Offering Help to a Boss Needs a Different Phrase',
        body: [
          'Here is a secret that will save you from accidental awkwardness: 〜てあげる ("I will do this for you") carries a tiny feeling of "I am doing you a favor from above." Between close friends or toward kids, it sounds warm and helpful. To a stranger, a teacher, or a boss, however, it can sound slightly patronizing!',
          'So how do you offer help politely to a teacher, boss, or customer? Simply use 〜ましょうか ("Shall I...?") or 〜てさしあげましょうか, or even better, the polite humble pattern お〜しましょうか (like お持ちしましょうか, "Shall I carry that for you?").',
        ],
        commonMistake: {
          wrong: '先生、カバンを 持ってあげましょうか。',
          right: '先生、カバンを お持ちしましょうか。（or 持ちましょうか。）',
          why: 'Using 〜てあげる directly to a superior can sound like you are looking down on them. Use 〜ましょうか or お〜しましょうか instead.',
        },
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Choose the Right Direction',
        instructions: 'Select the verb that matches the direction of the gift or favor.',
        exercises: [
          {
            prompt: 'My friend gave me a souvenir from Kyoto.',
            sentenceWithBlank: '友達が 私に 京都のおみやげを ＿＿＿。',
            options: ['くれました', 'あげました', 'もらいました', 'さしあげました'],
            answer: 'くれました',
            explanation: 'The friend is the subject and the gift came TO you, so use くれました.',
          },
          {
            prompt: 'I received a birthday card from my little sister.',
            sentenceWithBlank: '私は 妹に たんじょうびカードを ＿＿＿。',
            options: ['もらいました', 'くれました', 'あげました', 'くださいました'],
            answer: 'もらいました',
            explanation: 'You (私は) are the subject and received from your sister (妹に), so use もらいました.',
          },
          {
            prompt: 'Our manager kindly drove us to the station.',
            sentenceWithBlank: '部長が 駅まで 車で 送って ＿＿＿。',
            options: ['くださいました', 'いただきました', 'あげました', 'さしあげました'],
            answer: 'くださいました',
            explanation: 'A superior (部長が) did a favor FOR you, so upgrade くれました to くださいました.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which verb must you use when someone gives something TO YOU?',
        audioText: '友達が本をくれました。',
        options: [
          { label: 'くれる / くださる', sublabel: 'Inward toward me', isCorrect: true },
          { label: 'あげる / さしあげる', sublabel: 'Outward away from me', isCorrect: false },
          { label: 'やる', sublabel: 'To pets/plants', isCorrect: false },
        ],
        gentleTip: 'Never use あげる when you are the receiver! Always switch to くれる (or polite くださる).',
      },
      {
        prompt: 'How do you say "I had my friend teach me Japanese"?',
        audioText: '友達に日本語を教えてもらいました。',
        options: [
          { label: '友達に 日本語を 教えてもらいました。', isCorrect: true },
          { label: '友達に 日本語を 教えてあげました。', isCorrect: false },
          { label: '友達を 日本語に 教えてくれました。', isCorrect: false },
        ],
        gentleTip: 'When you are the subject receiving a favor from someone, use [Person] に 〜てもらいました.',
      },
      {
        prompt: 'What is the polite version of もらう used with teachers or bosses?',
        audioText: '先生に本をいただきました。',
        options: [
          { label: 'いただく', sublabel: 'Humble receive', isCorrect: true },
          { label: 'くださる', sublabel: 'Respectful give to me', isCorrect: false },
          { label: 'さしあげる', sublabel: 'Humble give away', isCorrect: false },
        ],
        gentleTip: 'いただく is the polite upgrade of もらう.',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 127: Conditionals Masterclass
  // =========================================================================
  {
    id: 'ch127-conditionals-masterclass',
    partNumber: 3,
    partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan (Chapters 41–60)',
    chapterNumber: 127,
    title: 'Conditionals Masterclass',
    subtitle: 'Knowing when to use たら, ば, なら, and と for "if" and "when"',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Four Ways to Say "If" — And How to Pick the Right One',
        body: [
          'English uses one tiny word—"if"—for almost everything. Japanese has four main conditionals: と, ば, たら, and なら. That sounds scary at first, but each one has a very clear personality!',
          'Think of と as a vending machine: press the button, and the drink ALWAYS drops out. It is for automatic results, directions, and laws of nature ("If you turn right, you’ll see the bank"). Think of ば as a general rule or advice ("If you practice, you’ll get better").',
          'Think of たら as your everyday Swiss Army knife: it works for future plans, one-time events, requests, and even "when" ("When I get home, I’ll call you"). Finally, なら is for reacting to what someone just said ("If you’re going to Kyoto, you should visit Kiyomizu Temple!").',
        ],
        comparison: {
          leftLabel: 'と (Automatic Machine) & ば (General Rule)',
          leftText: '春になると、さくらが さきます。\nWhen spring comes, cherry blossoms bloom.',
          rightLabel: 'たら (Everyday/When) & なら (Topic Advice)',
          rightText: '家に 帰ったら、電話します。\nWhen I get home, I will call.',
        },
        takeaway: 'When in doubt for everyday "if/when" sentences—especially with requests or invitations—たら is your safest, most natural choice!',
      },
      {
        kind: 'builder',
        heading: 'と (Automatic Results) & ば (General Conditions)',
        formula: '[Verb Plain] + と、...   /   [Verb e-stem + ば] (書く→書けば, 食べる→食べれば)',
        formulaMeaning: 'Whenever / Automatically ...   /   If (as a general condition) ...',
        whyItWorks:
          'With と, you cannot put a command, request (〜てください), or invitation (〜ましょう) in the second half, because と only describes things that happen automatically. With ば, you shift u-verbs to the e-row + ば, drop る for ru-verbs + れば, and turn い-adjectives into 〜ければ (安ければ, "if it is cheap").',
        examples: [
          {
            japanese: 'このボタンを おすと、おつりが 出ます。',
            romaji: 'Kono botan o osu to, otsuri ga demasu.',
            english: 'When you press this button, change comes out.',
            breakdown: 'おす (press) + と → automatic result おつりが 出ます',
          },
          {
            japanese: 'まっすぐ 行くと、右に 郵便局が あります。',
            romaji: 'Massugu iku to, migi ni yūbinkyoku ga arimasu.',
            english: 'If you go straight, there is a post office on the right.',
            breakdown: '行く + と → always used for giving street directions!',
          },
          {
            japanese: '安ければ、買います。',
            romaji: 'Yasukereba, kaimasu.',
            english: 'If it is cheap, I will buy it.',
            breakdown: '安い → 安ければ (drop い, add ければ)',
          },
        ],
      },
      {
        kind: 'builder',
        heading: 'たら (Everyday If/When) & なら (Contextual Advice)',
        formula: '[Plain Past た-form] + ら   /   [Plain Sentence / Noun] + なら',
        formulaMeaning: 'If / When [A happens], then [B]   /   If it’s the case that [A], then [B]',
        whyItWorks:
          'Making たら is super easy: just take any た-form (食べた, 行った, 安かった, 雨だった) and tack on ら! Because たら imagines the first action is already finished, it naturally means "after/when" as well as "if." Meanwhile, なら latches onto a topic the listener just mentioned and lets you give a tailored recommendation.',
        examples: [
          {
            japanese: '雨が ふったら、家に います。',
            romaji: 'Ame ga futtara, ie ni imasu.',
            english: 'If it rains, I will stay home.',
            breakdown: 'ふった (past of ふる) + ら → ふったら',
          },
          {
            japanese: '駅に 着いたら、メッセージを 送ってください。',
            romaji: 'Eki ni tsuitara, messēji o okutte kudasai.',
            english: 'When you arrive at the station, please send me a message.',
            breakdown: '着いた + ら + request (〜てください is great with たら!)',
          },
          {
            japanese: '日本へ 行くなら、秋が おすすめですよ。',
            romaji: 'Nihon e iku nara, aki ga osusume desu yo.',
            english: 'If you are going to Japan, autumn is my recommendation.',
            breakdown: '行く + なら (picking up the topic of going to Japan)',
          },
        ],
      },
      {
        kind: 'dialogue',
        heading: 'Planning a Weekend Trip to Kyoto',
        setting: 'Ren and Hana are looking at train tickets and weather forecasts.',
        lines: [
          {
            speaker: 'Hana',
            japanese: '土曜日、天気が よかったら、京都へ 行きませんか。',
            romaji: 'Doyōbi, tenki ga yokattara, Kyōto e ikimasen ka.',
            english: 'On Saturday, if the weather is good, shall we go to Kyoto?',
          },
          {
            speaker: 'Ren',
            japanese: 'いいですね！京都へ 行くなら、朝 はやく 出たほうが いいですよ。',
            romaji: 'Ii desu ne! Kyōto e iku nara, asa hayaku deta hō ga ii desu yo.',
            english: 'Sounds great! If we are going to Kyoto, we should leave early in the morning.',
          },
          {
            speaker: 'Hana',
            japanese: 'そうですね。電車に のれば、一時間ぐらいで 着きますね。',
            romaji: 'Sō desu ne. Densha ni noreba, ichi-jikan gurai de tsukimasu ne.',
            english: 'True. If we take the train, we will arrive in about one hour.',
          },
          {
            speaker: 'Ren',
            japanese: 'あ、雨が ふったら、美術館に 行きましょう。',
            romaji: 'A, ame ga futtara, bijutsukan ni ikimashō.',
            english: 'Oh, if it rains, let’s go to an art museum.',
          },
        ],
      },
      {
        kind: 'workbook_order',
        heading: 'Assemble the Conditional Sentences',
        instructions: 'Put the tiles in order to form clear, natural conditional sentences.',
        exercises: [
          {
            englishPrompt: 'If you turn left at the corner, you will see the station.',
            tiles: ['駅が', '曲がると、', '角を', '見えます。', '左へ'],
            correctSentence: '角を 左へ 曲がると、駅が 見えます。',
            romaji: 'Kado o hidari e magaru to, eki ga miemasu.',
            explanation: 'Directions use と for an automatic visual result: 角を 左へ 曲がると (if you turn left at the corner).',
          },
          {
            englishPrompt: 'When you finish your homework, let’s play a game.',
            tiles: ['ゲームを', '終わったら、', '宿題が', 'しましょう。'],
            correctSentence: '宿題が 終わったら、ゲームを しましょう。',
            romaji: 'Shukudai ga owattara, gēmu o shimashō.',
            explanation: 'Invitations like しましょう pair naturally with たら (終わったら).',
          },
          {
            englishPrompt: 'If you want to buy a camera, Akihabara is good.',
            tiles: ['カメラを', '秋葉原が', '買うなら、', 'いいですよ。'],
            correctSentence: 'カメラを 買うなら、秋葉原が いいですよ。',
            romaji: 'Kamera o kau nara, Akihabara ga ii desu yo.',
            explanation: 'Use なら when giving advice based on someone’s goal or topic.',
          },
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Pick the Right Conditional',
        instructions: 'Choose between と, ば, たら, and なら for each situation.',
        exercises: [
          {
            prompt: 'An automatic rule of nature: when winter comes, it snows.',
            sentenceWithBlank: '冬に なる＿＿＿、雪が ふります。',
            options: ['と', 'なら', 'て', 'から'],
            answer: 'と',
            explanation: 'Seasonal and natural laws use と.',
          },
          {
            prompt: 'A polite request when a friend gets home.',
            sentenceWithBlank: '家に 帰っ＿＿＿、電話を くださいね。',
            options: ['たら', 'と', 'なら', 'ば'],
            answer: 'たら',
            explanation: 'You cannot use と before a request (くださいね). Use たら!',
          },
          {
            prompt: 'Giving advice about ramen to someone visiting Fukuoka.',
            sentenceWithBlank: 'ラーメンが 好き＿＿＿、この店が おすすめです。',
            options: ['なら', 'と', 'たら', 'ば'],
            answer: 'なら',
            explanation: 'Nouns and な-adjectives take なら directly (好きなら, "if you like...").',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which conditional CANNOT be followed by a request (〜てください) or invitation (〜ましょう)?',
        audioText: 'このボタンを押すと、ドアが開きます。',
        options: [
          { label: 'と', sublabel: 'Only for automatic results', isCorrect: true },
          { label: 'たら', sublabel: 'Works with requests', isCorrect: false },
          { label: 'なら', sublabel: 'Works with advice', isCorrect: false },
        ],
        gentleTip: 'と is strictly for natural, automatic, or factual results—never commands or invitations.',
      },
      {
        prompt: 'How do you form the たら conditional of 安い (cheap)?',
        audioText: '安かったら、買います。',
        options: [
          { label: '安かったら', sublabel: 'Plain past + ら', isCorrect: true },
          { label: '安いったら', sublabel: 'Dictionary form + ったら', isCorrect: false },
          { label: '安ければら', sublabel: 'Mixed ば + ら', isCorrect: false },
        ],
        gentleTip: 'Take the plain past 安かった and add ら → 安かったら!',
      },
      {
        prompt: 'Which conditional is best when replying to "I am thinking of going to Hokkaido"?',
        audioText: '北海道へ行くなら、スープカレーを食べてみてください。',
        options: [
          { label: 'なら', sublabel: 'Topic-based advice', isCorrect: true },
          { label: 'と', sublabel: 'Automatic machine', isCorrect: false },
          { label: 'ば', sublabel: 'General rule', isCorrect: false },
        ],
        gentleTip: 'なら picks up the listener’s topic ("If you’re going to Hokkaido...") to offer a suggestion.',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 128: Transitivity Pairs Workshop
  // =========================================================================
  {
    id: 'ch128-transitivity-pairs',
    partNumber: 3,
    partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan (Chapters 41–60)',
    chapterNumber: 128,
    title: 'Transitivity Pairs Workshop',
    subtitle: 'Intransitive vs. transitive verbs (開く/開ける, 消える/消す) and 忘れる with に/で',
    tag: 'Verbs',
    pages: [
      {
        kind: 'concept',
        heading: 'Did It Happen by Itself, or Did Someone Do It?',
        body: [
          'In English, we can use the exact same verb "open" for two completely different events: "The door opened" and "I opened the door." Japanese separates those two ideas into two partner verbs!',
          'When something happens on its own—or we just look at the result without blaming anyone—we use an Intransitive verb (自動詞, じどうし) and mark the thing with が: "ドアが 開きました" (The door opened).',
          'When a person actively makes it happen, we use a Transitive verb (他動詞, たどうし) and mark the object with を: "私は ドアを 開けました" (I opened the door). Learning these pairs together makes your Japanese sound ten times more natural!',
        ],
        comparison: {
          leftLabel: 'Intransitive (Happens on Its Own + が)',
          leftText: '電気が 消えました。\nThe light went out.',
          rightLabel: 'Transitive (Someone Does It + を)',
          rightText: '私が 電気を 消しました。\nI turned off the light.',
        },
        takeaway: 'Spot the particle! が usually pairs with intransitive verbs ("it happened"), while を pairs with transitive verbs ("someone did it").',
      },
      {
        kind: 'items',
        heading: 'Five Essential Transitivity Pairs + 忘れる',
        intro:
          'Notice a helpful pattern: verbs ending in 〜ある (閉まる) or 〜える (消える) are often intransitive, while verbs ending in 〜す (落とす, 消す, 壊す) are ALWAYS transitive ("to cause something to happen").',
        itemType: 'vocab',
        items: [
          {
            id: 'pair-aku-akeru',
            japanese: '開く（あく） / 開ける（あける）',
            romaji: 'aku / akeru',
            english: 'to open (by itself) / to open (something)',
            whyAndHow: 'ドアが 開く (the door opens) vs. ドアを 開ける (open the door).',
            audioText: 'ドアが開く。ドアを開ける。',
          },
          {
            id: 'pair-shimaru-shimeru',
            japanese: '閉まる（しまる） / 閉める（しめる）',
            romaji: 'shimaru / shimeru',
            english: 'to close (by itself) / to close (something)',
            whyAndHow: '電車が 閉まる (the train door closes) vs. 窓を 閉める (close the window).',
            audioText: '窓が閉まる。窓を閉める。',
          },
          {
            id: 'pair-ochiru-otosu',
            japanese: '落ちる（おちる） / 落とす（おとす）',
            romaji: 'ochiru / otosu',
            english: 'to fall / to drop (something)',
            whyAndHow: '葉が 落ちる (leaves fall) vs. さいふを 落とす (drop one’s wallet).',
            audioText: 'さいふが落ちる。さいふを落とす。',
          },
          {
            id: 'pair-kieru-kesu',
            japanese: '消える（きえる） / 消す（けす）',
            romaji: 'kieru / kesu',
            english: 'to go out, disappear / to turn off, erase',
            whyAndHow: '火が 消える (the fire goes out) vs. 電気を 消す (turn off the light).',
            audioText: '電気が消える。電気を消す。',
          },
          {
            id: 'pair-kowareru-kowasu',
            japanese: '壊れる（こわれる） / 壊す（こわす）',
            romaji: 'kowareru / kowasu',
            english: 'to break (by itself) / to break (something)',
            whyAndHow: 'スマホが 壊れる (the phone broke) vs. おもちゃを 壊す (break a toy).',
            audioText: 'スマホが壊れる。おもちゃを壊す。',
          },
          {
            id: 'verb-wasureru',
            japanese: '忘れる（わすれる）に vs. で',
            romaji: 'wasureru (ni vs. de)',
            english: 'to leave behind AT a place (に) vs. forget somewhere (で)',
            whyAndHow: 'Use に when you left an item in a specific spot (電車に かさを 忘れた). Use で when an action of forgetting happened at a place.',
            audioText: '電車にかさを忘れました。',
          },
        ],
      },
      {
        kind: 'builder',
        heading: 'Using 〜ている with Intransitive Verbs for States',
        formula: '[Noun] が + [Intransitive Verb て-form] + いる',
        formulaMeaning: 'The [Noun] is currently in an [open / closed / broken / off] state.',
        whyItWorks:
          'When you walk up to a shop and see the door already open, you don’t say "the door is opening right now"—you describe the current state using the intransitive verb + ている: ドアが 開いている ("The door is open"). It works the same for broken phones (壊れている) and lights that are off (消えている)!',
        examples: [
          {
            japanese: 'あ、コンビニの ドアが 開いていますよ。',
            romaji: 'A, konbini no doa ga aite imasu yo.',
            english: 'Oh, the convenience store door is open.',
            breakdown: '開く → 開いている (is in an open state)',
          },
          {
            japanese: 'エアコンが 壊れているので、とても あついです。',
            romaji: 'Eakon ga kowarete iru node, totemo atsui desu.',
            english: 'Because the air conditioner is broken, it is very hot.',
            breakdown: '壊れる → 壊れている (is in a broken state)',
          },
          {
            japanese: 'すみません、電車に カバンを 忘れてしまいました。',
            romaji: 'Sumimasen, densha ni kaban o wasurete shimaimashita.',
            english: 'Excuse me, I accidentally left my bag on the train.',
            breakdown: '電車に (left inside the train) + カバンを + 忘れてしまいました',
          },
        ],
      },
      {
        kind: 'dialogue',
        heading: 'A Chaotic Morning Before Work',
        setting: 'Leo is rushing out the door with his roommate Koji.',
        lines: [
          {
            speaker: 'Koji',
            japanese: 'レオさん、部屋の 電気が まだ ついていますよ。消してください。',
            romaji: 'Reo-san, heya no denki ga mada tsuite imasu yo. Keshite kudasai.',
            english: 'Leo, the room light is still on. Please turn it off.',
          },
          {
            speaker: 'Leo',
            japanese: 'あ、ごめん！今 消します。あれ、窓が 閉まらないなあ。',
            romaji: 'A, gomen! Ima keshimasu. Are, mado ga shimaranai nā.',
            english: 'Oh, sorry! I’ll turn it off now. Huh, the window won’t close.',
          },
          {
            speaker: 'Koji',
            japanese: '先週から 少し 壊れているんです。あ、さいふ、テーブルに 忘れていませんか。',
            romaji: 'Senshū kara sukoshi kowarete iru n desu. A, saifu, tēburu ni wasurete imasen ka.',
            english: 'It has been a little broken since last week. Oh, didn’t you leave your wallet on the table?',
          },
          {
            speaker: 'Leo',
            japanese: 'ほんとうだ！ありがとう、助かった！',
            romaji: 'Hontō da! Arigatō, tasukatta!',
            english: 'You’re right! Thanks, you saved me!',
          },
        ],
      },
      {
        kind: 'culture',
        heading: 'Why Japanese Loves Intransitive Verbs',
        tipTitle: 'Softening Blame in Everyday Life',
        body: [
          'If a cup falls and shatters in a café, in English someone might say "Oh no, I broke the cup!" In Japanese, people very often use the intransitive verb first: 「あ、コップが 割れちゃった！」 ("Oh, the cup broke!").',
          'Using the intransitive verb does not mean you are lying—it simply focuses on the event itself rather than pointing a finger. Even train announcements use intransitive verbs: 「ドアが 閉まります」 ("The doors are closing"), treating it as a smooth, automatic event.',
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Intransitive vs. Transitive',
        instructions: 'Look closely at the particle (が or を) and pick the matching verb.',
        exercises: [
          {
            prompt: 'The train door opened.',
            sentenceWithBlank: '電車の ドアが ＿＿＿。',
            options: ['開きました', '開けました', '閉めました', '落としました'],
            answer: '開きました',
            explanation: 'The door is marked with が (no human subject), so use the intransitive verb 開く (開きました).',
          },
          {
            prompt: 'Please close the window because it is cold.',
            sentenceWithBlank: 'さむいので、窓を ＿＿＿ください。',
            options: ['閉めて', '閉まって', '開いて', '消えて'],
            answer: '閉めて',
            explanation: '窓を takes a transitive verb ("you close the window"), so use 閉める (閉めて).',
          },
          {
            prompt: 'I left my umbrella on the bus.',
            sentenceWithBlank: 'バス＿＿＿ かさを 忘れました。',
            options: ['に', 'を', 'が', 'と'],
            answer: 'に',
            explanation: 'When leaving an item behind at a specific place, 忘れる takes に (バスに).',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which sentence correctly says "I turned off the TV"?',
        audioText: 'テレビを消しました。',
        options: [
          { label: 'テレビを 消しました。', sublabel: 'Transitive + を', isCorrect: true },
          { label: 'テレビが 消しました。', sublabel: 'Wrong particle', isCorrect: false },
          { label: 'テレビを 消えました。', sublabel: 'Intransitive with を', isCorrect: false },
        ],
        gentleTip: '消す is transitive ("someone turns off") and takes を.',
      },
      {
        prompt: 'How do you say "My smartphone is broken" (describing its current state)?',
        audioText: 'スマホが壊れています。',
        options: [
          { label: 'スマホが 壊れています。', sublabel: 'Intransitive + ている', isCorrect: true },
          { label: 'スマホを 壊しています。', sublabel: 'Transitive + ている', isCorrect: false },
          { label: 'スマホが 壊します。', sublabel: 'Transitive', isCorrect: false },
        ],
        gentleTip: 'Intransitive 壊れる + ている describes the resulting state: "is broken."',
      },
      {
        prompt: 'Which verb means "to drop (something)"?',
        audioText: 'かぎを落としました。',
        options: [
          { label: '落とす', sublabel: 'Transitive (-su ending)', isCorrect: true },
          { label: '落ちる', sublabel: 'Intransitive (falls)', isCorrect: false },
          { label: '消える', sublabel: 'Disappears', isCorrect: false },
        ],
        gentleTip: 'Verbs ending in 〜す like 落とす, 消す, and 壊す are always transitive!',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 129: Preparation & Resulting States
  // =========================================================================
  {
    id: 'ch129-preparation-states',
    partNumber: 3,
    partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan (Chapters 41–60)',
    chapterNumber: 129,
    title: 'Preparation & Resulting States',
    subtitle: 'Handy て/た helpers: てみる, ておく (とく), てある, and たまま',
    tag: 'Verbs',
    pages: [
      {
        kind: 'concept',
        heading: 'Four Little Helpers That Make You Sound Fluent',
        body: [
          'Once you know the て-form and た-form, you can snap on tiny helper verbs to express subtle everyday actions that English needs whole phrases for.',
          'Want to say "I’ll try eating it and see"? Snap on みる (てみる). Want to say "I’ll buy the tickets in advance so we’re ready"? Snap on おく (ておく).',
          'And when you walk into a room and notice something was already prepared for you ("The chairs are arranged," "My name is written down"), snap on ある (てある). Finally, if something is left just as it was ("I fell asleep with the light still on"), use たまま!',
        ],
        comparison: {
          leftLabel: 'Action / Preparation (てみる・ておく)',
          leftText: 'ホテルを 予約しておきます。\nI will book the hotel in advance.',
          rightLabel: 'Resulting State (てある・たまま)',
          rightText: 'テーブルに 料理が 並べてあります。\nFood has been laid out on the table.',
        },
        takeaway: 'てみる = try and see. ておく = do in advance. てある = already done and ready. たまま = left as-is.',
      },
      {
        kind: 'builder',
        heading: 'Trying (〜てみる) & Prepping (〜ておく / 〜とく)',
        formula: '[Verb て-form] + みる   /   [Verb て-form] + おく (casual: とく)',
        formulaMeaning: 'Try [verb]ing and see  /  Do [verb] in advance for later',
        whyItWorks:
          'みる literally means "to see," so 食べてみる means "eat and see what happens." おく means "to put in place," so 買っておく means "buy and put it in place for later." In casual speech, 〜ておく squishes into 〜とく (買っとく, 見とく) and 〜でおく squishes into 〜どく (読んどく)!',
        examples: [
          {
            japanese: 'おいしそうだから、この抹茶アイスを 食べてみます。',
            romaji: 'Oishisō dakara, kono matcha aisu o tabete mimasu.',
            english: 'It looks delicious, so I will try eating this matcha ice cream.',
            breakdown: '食べて + みます (try eating)',
          },
          {
            japanese: '旅行の前に、新幹線の きっぷを 買っておきます。',
            romaji: 'Ryokō no mae ni, shinkansen no kippu o katte okimasu.',
            english: 'Before the trip, I will buy the bullet train tickets in advance.',
            breakdown: '買って + おきます (do ahead of time)',
          },
          {
            japanese: 'あしたの会議の資料、もう コピーしといたよ。',
            romaji: 'Ashita no kaigi no shiryō, mō kopī shitoita yo.',
            english: 'I already copied the materials for tomorrow’s meeting in advance.',
            breakdown: 'コピーしておいた → コピーしといた (casual contraction!)',
          },
        ],
      },
      {
        kind: 'builder',
        heading: 'Resulting States (〜てある) & Left As-Is (〜たまま)',
        formula: '[Noun] が + [Transitive Verb て-form] + ある   /   [Verb た-form] + まま',
        formulaMeaning: '[Noun] has been [done] (for a purpose)  /  While leaving [state] unchanged',
        whyItWorks:
          'Compare 〜ている with 〜てある: 窓が 開いている simply says "the window is open." 窓が 開けてある means "someone opened the window on purpose (maybe for fresh air), and it is open now!" Notice that 〜てある uses a transitive verb and switches を to が. Meanwhile, 〜たまま means leaving a state unchanged, often by accident or habit.',
        examples: [
          {
            japanese: '黒板に テストの時間が 書いてあります。',
            romaji: 'Kokuban ni tesuto no jikan ga kaite arimasu.',
            english: 'The test time is written on the blackboard.',
            breakdown: '書く (transitive) → 書いてあります (written and visible now)',
          },
          {
            japanese: 'めがねを かけたまま、ねてしまいました。',
            romaji: 'Megane o kaketa mama, nete shimaimashita.',
            english: 'I accidentally fell asleep with my glasses still on.',
            breakdown: 'かけた (put on) + まま (left in that state)',
          },
          {
            japanese: '靴を はいたまま、部屋に 入らないでください。',
            romaji: 'Kutsu o haita mama, heya ni hairanaide kudasai.',
            english: 'Please do not enter the room with your shoes still on.',
            breakdown: 'はいた (put on) + まま (leaving them on)',
          },
        ],
      },
      {
        kind: 'dialogue',
        heading: 'Getting Ready for a House Party',
        setting: 'Aoi and Tom are setting up the living room before guests arrive.',
        lines: [
          {
            speaker: 'Tom',
            japanese: 'あおいさん、飲み物は もう 冷やしてありますか。',
            romaji: 'Aoi-san, nomimono wa mō hiyashite arimasu ka.',
            english: 'Aoi, are the drinks already chilled?',
          },
          {
            speaker: 'Aoi',
            japanese: 'はい、れいぞうこに 入れておきました。コップも テーブルに 並べてありますよ。',
            romaji: 'Hai, reizōko ni irete okimashita. Koppu mo tēburu ni narabete arimasu yo.',
            english: 'Yes, I put them in the fridge ahead of time. Cups are also arranged on the table.',
          },
          {
            speaker: 'Tom',
            japanese: 'すごい！このチーズケーキ、初めて 作ったんですが、味見を してみませんか。',
            romaji: 'Sugoi! Kono chīzukēki, hajimete tsukutta n desu ga, ajimi o shite mimasen ka.',
            english: 'Awesome! I made this cheesecake for the first time—would you like to try tasting it?',
          },
          {
            speaker: 'Aoi',
            japanese: 'わあ、食べてみます！…わっ、すごく おいしいです！',
            romaji: 'Wā, tabete mimasu! ...Wa, sugoku oishii desu!',
            english: 'Ooh, I’ll try it! ...Whoa, it’s super delicious!',
          },
        ],
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Sentences with て/た Helpers',
        instructions: 'Put the tiles in order to form natural Japanese sentences.',
        exercises: [
          {
            englishPrompt: 'I will try calling the restaurant.',
            tiles: ['電話を', 'かけてみます。', 'レストランに'],
            correctSentence: 'レストランに 電話を かけてみます。',
            romaji: 'Resutoran ni denwa o kakete mimasu.',
            explanation: 'かける (to make a call) + てみます = "try calling."',
          },
          {
            englishPrompt: 'I forgot to lock the door and went out with it left unlocked.',
            tiles: ['出かけました。', '開けたまま', 'ドアを', 'かぎを'],
            correctSentence: 'ドアを 開けたまま 出かけました。',
            romaji: 'Doa o aketa mama dekakemashita.',
            explanation: '開けた (opened) + まま (left in that state) + 出かけました (went out).',
          },
          {
            englishPrompt: 'A map is drawn on this memo.',
            tiles: ['地図が', 'このメモに', 'かいてあります。'],
            correctSentence: 'このメモに 地図が かいてあります。',
            romaji: 'Kono memo ni chizu ga kaite arimasu.',
            explanation: 'かいてあります shows that someone drew the map and it is there now.',
          },
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Pick the Right Helper',
        instructions: 'Choose between てみる, ておく, てある, and たまま.',
        exercises: [
          {
            prompt: 'You want to try on a jacket at a store.',
            sentenceWithBlank: 'このジャケットを 着＿＿＿もいいですか。',
            options: ['てみて', 'ておいて', 'てあって', 'たまま'],
            answer: 'てみて',
            explanation: 'てみる means "try doing something to see how it is."',
          },
          {
            prompt: 'You want to study the kanji before tomorrow’s quiz.',
            sentenceWithBlank: 'テストの前に、漢字を 覚えて ＿＿＿。',
            options: ['おきます', 'あります', 'みます', 'ままです'],
            answer: 'おきます',
            explanation: 'Doing something in advance for a future event uses 〜ておきます.',
          },
          {
            prompt: 'You left the TV on while sleeping.',
            sentenceWithBlank: 'テレビを つけ＿＿＿、ねてしまいました。',
            options: ['たまま', 'てみて', 'ておいて', 'てあって'],
            answer: 'たまま',
            explanation: 'Leaving a state unchanged (TV still on) uses た-form + まま.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'What does 「もう 予約しておきました」 mean?',
        audioText: 'もう予約しておきました。',
        options: [
          { label: 'I already booked it in advance.', isCorrect: true },
          { label: 'I tried booking it.', isCorrect: false },
          { label: 'I left the booking open.', isCorrect: false },
        ],
        gentleTip: 'ておく means doing something ahead of time so you are prepared!',
      },
      {
        prompt: 'What is 「ておく」 shortened to in casual speech (like 買っておく)?',
        audioText: 'パンを買っとくね。',
        options: [
          { label: '〜とく (買っとく)', isCorrect: true },
          { label: '〜てる (買ってる)', isCorrect: false },
          { label: '〜ちゃう (買っちゃう)', isCorrect: false },
        ],
        gentleTip: 'て + おく contracts smoothly to とく (買っとく, 見とく).',
      },
      {
        prompt: 'Which pattern means "left in that state (without changing it)"?',
        audioText: '電気をつけたまま出かけました。',
        options: [
          { label: '〜たまま', isCorrect: true },
          { label: '〜てみる', isCorrect: false },
          { label: '〜てある', isCorrect: false },
        ],
        gentleTip: 'た-form + まま means leaving something as-is, like leaving a light on or wearing shoes indoors.',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 130: Passive & Causative Stories
  // =========================================================================
  {
    id: 'ch130-passive-causative',
    partNumber: 3,
    partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan (Chapters 41–60)',
    chapterNumber: 130,
    title: 'Passive & Causative Stories',
    subtitle: 'The suffering passive (雨に降られる) and polite permission (させてください)',
    tag: 'Verbs',
    pages: [
      {
        kind: 'concept',
        heading: 'When Things Happen TO You vs. Letting Someone Do Something',
        body: [
          'Two of the most expressive verb forms in N4 are the Passive (受け身, うけみ) and the Causative (使役, しえき). They look like opposites, and together they unlock real-life storytelling!',
          'In Japanese, the Passive is famous for the "Suffering Passive" (迷惑の受け身). Even if a verb has no direct object—like "to rain" or "to cry"—you can put it in the passive form to say "It rained ON ME (and I got soaked!)" or "The baby cried on me all night!"',
          'The Causative means "to make someone do" or "to let someone do." On its own it can sound strict ("The boss made me work overtime"), so in polite daily life we pair it with ください or いただけませんか to ask for permission: 「私に やらせてください！」 ("Please let me do it!").',
        ],
        comparison: {
          leftLabel: 'Suffering Passive (〜られる)',
          leftText: 'きのう、雨に 降られました。\nI got rained on yesterday.',
          rightLabel: 'Polite Causative (〜させてください)',
          rightText: '少し 休ませてください。\nPlease let me rest for a bit.',
        },
        takeaway: 'Passive = "done to me" (often inconvenient). Causative + ください = "please let me do it!"',
      },
      {
        kind: 'builder',
        heading: 'How to Build & Use the Suffering Passive',
        formula: 'Group 1: a-row + れる (降る→降られる)  /  Group 2: drop る + られる (食べる→食べられる)',
        formulaMeaning: '[Person/Thing] に + [Passive Verb] → I had [verb] happen to me!',
        whyItWorks:
          'Notice the two irregulars: する → される, and 来る → こられる. The person or thing that caused the trouble is marked with に. When someone steps on your foot or eats your cake, you stay the topic (私は) and mark the culprit with に!',
        examples: [
          {
            japanese: 'かさが ないときに、雨に 降られました。',
            romaji: 'Kasa ga nai toki ni, ame ni furaremashita.',
            english: 'I got caught in the rain when I did not have an umbrella.',
            breakdown: '雨に (by rain) + 降られました (was rained on)',
          },
          {
            japanese: '満員電車で 知らない人に 足を 踏まれました。',
            romaji: 'Man’in densha de shiranai hito ni ashi o fumaremashita.',
            english: 'On the crowded train, a stranger stepped on my foot.',
            breakdown: '知らない人に (by a stranger) + 足を 踏まれました (had my foot stepped on)',
          },
          {
            japanese: '弟に 大切なケーキを 食べられてしまいました。',
            romaji: 'Otōto ni taisetsu na kēki o taberarete shimaimashita.',
            english: 'My little brother ate my precious cake (and I am upset!).',
            breakdown: '弟に + 食べられてしまいました (passive + regretful しまう)',
          },
        ],
      },
      {
        kind: 'builder',
        heading: 'Causative & Polite Requests: 〜させてください',
        formula: 'Group 1: a-row + せる (休む→休ませる)  /  Group 2: drop る + させる (見る→見させる)',
        formulaMeaning: 'Make / Let someone [verb]. With ください: Please let me [verb].',
        whyItWorks:
          'Irregulars become させる (する) and こさせる (来る). By attaching てください to the causative, you ask someone to let you do something. To sound extra polite to a boss or teacher, use 〜させていただけませんか ("Could you kindly let me...?").',
        examples: [
          {
            japanese: 'すみません、ちょっと 考えさせてください。',
            romaji: 'Sumimasen, chotto kangaesasete kudasai.',
            english: 'Excuse me, please let me think about it for a moment.',
            breakdown: '考える (Group 2) → 考えさせる + てください',
          },
          {
            japanese: 'ねつが あるので、今日は はやく 帰らせてください。',
            romaji: 'Netsu ga aru node, kyō wa hayaku kaerasete kudasai.',
            english: 'Since I have a fever, please let me go home early today.',
            breakdown: '帰る (Group 1) → 帰らせる + てください',
          },
          {
            japanese: '明日、病院へ 行かせていただけませんか。',
            romaji: 'Ashita, byōin e ikasete itadakemasen ka.',
            english: 'Would you kindly let me go to the hospital tomorrow?',
            breakdown: '行く → 行かせる + ていただけませんか (super polite permission!)',
          },
        ],
      },
      {
        kind: 'dialogue',
        heading: 'A Rainy Commute and Asking for Leave',
        setting: 'Ken arrives at his part-time job soaking wet and sneezes.',
        lines: [
          {
            speaker: 'Manager',
            japanese: 'ケンさん、どうしたんですか。びしょぬれですね！',
            romaji: 'Ken-san, dō shita n desu ka. Bishonure desu ne!',
            english: 'Ken, what happened? You are soaking wet!',
          },
          {
            speaker: 'Ken',
            japanese: 'すみません、駅から 来る とちゅうで、急に 雨に 降られたんです。',
            romaji: 'Sumimasen, eki kara kuru tochū de, kyū ni ame ni furareta n desu.',
            english: 'Sorry, on the way from the station, I suddenly got caught in the rain.',
          },
          {
            speaker: 'Manager',
            japanese: 'それは 大変でしたね。風邪を ひきそうですか。',
            romaji: 'Sore wa taihen deshita ne. Kaze o hikisō desu ka.',
            english: 'That must have been rough. Do you feel like you might catch a cold?',
          },
          {
            speaker: 'Ken',
            japanese: '少し さむけが するので、今日は 早めに 帰らせていただけませんか。',
            romaji: 'Sukoshi samuke ga suru node, kyō wa hayame ni kaerasete itadakemasen ka.',
            english: 'I feel a bit chilly, so could you please let me head home a little early today?',
          },
        ],
      },
      {
        kind: 'culture',
        heading: 'Why 〜させてください Sounds So Respectful',
        tipTitle: 'Asking Permission the Humble Japanese Way',
        body: [
          'In English, we often say "I am going to take a break" or "Can I go home early?" In a Japanese workplace, saying 「帰ってもいいですか」 ("May I go home?") is fine among peers, but using the causative 「帰らせてください」 or 「帰らせていただけませんか」 goes one step warmer.',
          'Why? Because it literally frames the decision as being in the other person’s hands ("Please grant me permission to go home"). You will also hear it in positive situations, like 「私に やらせてください！」 ("Please let me take charge of this!"), which shows enthusiasm and respect at the same time.',
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Passive & Causative',
        instructions: 'Choose the right passive or causative form for each situation.',
        exercises: [
          {
            prompt: 'Say that a mosquito bit you (stung you) last night.',
            sentenceWithBlank: 'ゆうべ、か（蚊）に ＿＿＿。',
            options: ['さされました', 'させました', 'さしました', 'されられました'],
            answer: 'さされました',
            explanation: 'さす (to sting/bite) → passive さされる → さされました.',
          },
          {
            prompt: 'Politely ask to be allowed to introduce yourself.',
            sentenceWithBlank: '自己紹介を ＿＿＿ください。',
            options: ['させて', 'されて', 'して', 'できて'],
            answer: 'させて',
            explanation: 'する → causative させる → させてください ("Please let me do...").',
          },
          {
            prompt: 'Say that your dog ate your homework.',
            sentenceWithBlank: '犬に 宿題を ＿＿＿しまいました。',
            options: ['食べられて', '食べさせて', '食べて', '食べられる'],
            answer: '食べられて',
            explanation: 'Passive of 食べる is 食べられる → 食べられてしまいました.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'What does 「雨に 降られました」 express?',
        audioText: '雨に降られました。',
        options: [
          { label: 'It rained on me (and it was inconvenient)', isCorrect: true },
          { label: 'I made it rain', isCorrect: false },
          { label: 'I like watching the rain', isCorrect: false },
        ],
        gentleTip: 'Using passive 降られる turns "rain" into something unpleasant that happened to you.',
      },
      {
        prompt: 'What is the causative form of 待つ (to wait)?',
        audioText: 'すみません、お待たせしました。',
        options: [
          { label: '待たせる', sublabel: 'a-row (た) + せる', isCorrect: true },
          { label: '待たれる', sublabel: 'Passive', isCorrect: false },
          { label: '待てる', sublabel: 'Potential', isCorrect: false },
        ],
        gentleTip: '待つ → 待たせる! That is where the famous phrase お待たせしました ("Sorry I made you wait") comes from!',
      },
      {
        prompt: 'Which phrase politely asks "Please let me rest"?',
        audioText: '少し休ませてください。',
        options: [
          { label: '休ませてください', sublabel: 'Causative + てください', isCorrect: true },
          { label: '休まれてください', sublabel: 'Passive + てください', isCorrect: false },
          { label: '休めさせてください', sublabel: 'Double form', isCorrect: false },
        ],
        gentleTip: '休む → 休ませる → 休ませてください.',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 131: N4 Kanji Radicals Deep Dive
  // =========================================================================
  {
    id: 'ch131-kanji-radicals',
    partNumber: 3,
    partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan (Chapters 41–60)',
    chapterNumber: 131,
    title: 'N4 Kanji Radicals Deep Dive',
    subtitle: 'Decoding kanji with 11 core radicals and 形声文字 sound clues',
    tag: 'Kanji',
    pages: [
      {
        kind: 'concept',
        heading: 'Kanji Are LEGO Blocks, Not Random Drawings',
        body: [
          'When you first look at an N4 kanji with 12 or 15 strokes, it can look like a bowl of tangled noodles. Here is the best secret in Japanese reading: almost every kanji is built out of two or three familiar LEGO pieces!',
          'The left or top piece is usually the Radical (部首, ぶしゅ)—it whispers the MEANING category, like "water," "person," "words," or "sickness." Once you spot 氵 (three drops of water) on the left, you instantly know the kanji has something to do with liquid, rivers, or washing.',
          'Even better, over 80% of all kanji are 形声文字 (けいせいもじ, phonetic-semantic compounds): one side gives the meaning, and the other side gives a SOUND CLUE for the on’yomi reading! Once you learn a few sound families, you can guess how a brand-new kanji is pronounced before you ever look it up.',
        ],
        comparison: {
          leftLabel: 'Meaning Side (部首 Radical)',
          leftText: '氵 (water) + 青 → 清 (clean/pure)\n日 (sun) + 青 → 晴 (clear sky)',
          rightLabel: 'Sound Clue (形声文字 Phonetic)',
          rightText: '青 = セイ (sei)\n清 = セイ, 晴 = セイ, 精 = セイ!',
        },
        takeaway: 'Look at the radical for the MEANING, and look at the other half for the SOUND clue!',
      },
      {
        kind: 'items',
        heading: 'The 11 Essential N4 Radicals',
        intro:
          'Memorize these 11 shapes and you will instantly recognize the theme of hundreds of N4 and N3 kanji on street signs and menus.',
        itemType: 'kanji',
        items: [
          {
            id: 'rad-ninben',
            japanese: '亻（にんべん）',
            romaji: 'ninben',
            english: 'Person (休, 体, 作, 住, 使, 働)',
            whyAndHow: 'Looks like the kanji 人 standing tall on the left. Almost always means a person or human action.',
            audioText: '休む、作る、働く',
          },
          {
            id: 'rad-sanzui',
            japanese: '氵（さんずい）',
            romaji: 'sanzui',
            english: 'Water (海, 池, 洗, 泳, 消, 漢)',
            whyAndHow: 'Three little water splashes on the left. Think of oceans, pools, washing, or liquids.',
            audioText: '海、洗う、泳ぐ',
          },
          {
            id: 'rad-kihen',
            japanese: '木（きへん）',
            romaji: 'kihen',
            english: 'Tree / Wood (林, 森, 机, 村, 橋, 校)',
            whyAndHow: 'A tree on the left. Appears in nature words, wooden furniture (机 desk), and bridges (橋).',
            audioText: '森、机、橋',
          },
          {
            id: 'rad-gonben',
            japanese: '言（ごんべん）',
            romaji: 'gonben',
            english: 'Words / Speech (話, 語, 読, 記, 試, 説)',
            whyAndHow: 'Language, speaking, reading, tests (試験), and explanations (説明) all carry 言 on the left.',
            audioText: '話す、読む、説明',
          },
          {
            id: 'rad-shokuhen',
            japanese: '食 / 飠（しょくへん）',
            romaji: 'shokuhen',
            english: 'Food / Eating (飲, 飯, 館, 養)',
            whyAndHow: 'Spot this on the left for drinks (飲む), meals (ご飯), and even buildings like 図書館 (library) or 旅館 (inn).',
            audioText: '飲む、ご飯、旅館',
          },
          {
            id: 'rad-kusakanmuri',
            japanese: '艹（くさかんむり）',
            romaji: 'kusakanmuri',
            english: 'Grass / Plants (花, 茶, 草, 薬, 英, 菜)',
            whyAndHow: 'A little grassy crown on top! Appears in flowers (花), tea (茶), vegetables (野菜), and medicine (薬).',
            audioText: '花、お茶、薬',
          },
          {
            id: 'rad-ukanmuri',
            japanese: '宀（うかんむり）',
            romaji: 'ukanmuri',
            english: 'Roof / House (家, 安, 室, 宿, 寒, 写)',
            whyAndHow: 'Looks like a roof sheltering what is underneath: home (家), room (教室), inn (宿), and safe/cheap (安).',
            audioText: '家、教室、安心',
          },
          {
            id: 'rad-amekanmuri',
            japanese: '雨（あめかんむり）',
            romaji: 'amekanmuri',
            english: 'Rain / Weather (雪, 雲, 電, 震)',
            whyAndHow: 'Sits on top for weather and sky phenomena: snow (雪), clouds (雲), electricity/lightning (電).',
            audioText: '雪、雲、電気',
          },
          {
            id: 'rad-madare',
            japanese: '广（まだれ）',
            romaji: 'madare',
            english: 'Building / Shelter (店, 度, 広, 庭, 庫)',
            whyAndHow: 'A slanted roof covering a wide space: shop (店), garden (庭), wide (広い), warehouse (庫).',
            audioText: '店、広い、庭',
          },
          {
            id: 'rad-yamaidare',
            japanese: '疒（やまいだれ）',
            romaji: 'yamaidare',
            english: 'Sickness / Pain (病, 痛, 疲)',
            whyAndHow: 'Looks like a person lying in bed! Anytime you see 疒, think hospital (病院), pain (痛い), or tired (疲れる).',
            audioText: '病院、痛い、疲れる',
          },
          {
            id: 'rad-shinnyu',
            japanese: '辶（しんにゅう）',
            romaji: 'shinnyū',
            english: 'Road / Movement (道, 近, 遠, 送, 運, 週)',
            whyAndHow: 'A winding road cradling the kanji from below: road (道), near (近い), far (遠い), send (送る), carry (運ぶ).',
            audioText: '道、近い、送る',
          },
        ],
      },
      {
        kind: 'items',
        heading: '形声文字 Sound-Clue Families',
        intro:
          'When you recognize the right-hand piece as a sound clue, your reading speed skyrockets. Check out these three classic N4 sound families!',
        itemType: 'kanji',
        items: [
          {
            id: 'phon-sei',
            japanese: '青（セイ）→ 清・晴・精・静',
            romaji: 'sei (shō)',
            english: 'All share the sound セイ!',
            whyAndHow: '清潔 (せいけつ clean), 晴天 (せいてん clear sky), 精神 (せいしん spirit), 静か (しずか quiet—on’yomi セイ).',
            audioText: 'せいけつ、せいてん、せいしん',
          },
          {
            id: 'phon-haku',
            japanese: '白（ハク）→ 泊・拍・迫',
            romaji: 'haku',
            english: 'All share the sound ハク!',
            whyAndHow: '宿泊 (しゅくはく lodging), 拍手 (はくしゅ applause), 迫力 (はくりょく impact).',
            audioText: 'しゅくはく、はくしゅ',
          },
          {
            id: 'phon-ji',
            japanese: '寺（ジ）→ 時・持・侍',
            romaji: 'ji (shi)',
            english: 'Share the sound ジ!',
            whyAndHow: '時間 (じかん time), 維持 (いじ maintain), お寺 (おてら temple). Even 待 (タイ/ま-つ) is in the family!',
            audioText: 'じかん、いじ、おてら',
          },
        ],
      },
      {
        kind: 'builder',
        heading: 'How to Guess an Unknown Kanji in 3 Seconds',
        formula: 'Step 1: Spot the Radical (Meaning)  +  Step 2: Spot the Partner (Sound)  +  Step 3: Check Context',
        formulaMeaning: 'Decode unfamiliar kanji without panicking!',
        whyItWorks:
          'Suppose you see the word 頭痛 on a clinic sign. You know 頭 (あたま, head), and on 痛 you spot 疒 (sickness/pain). Even if you never studied the kanji 痛, you can guess "head + pain = headache!"',
        examples: [
          {
            japanese: '病気（びょうき）',
            romaji: 'byōki',
            english: 'illness / sickness',
            breakdown: '疒 (sickness radical) on 病 + 気 (spirit/energy) → feeling sick',
          },
          {
            japanese: '薬局（やっきょく）',
            romaji: 'yakkyoku',
            english: 'pharmacy',
            breakdown: '艹 (plant/herb radical) on 薬 (medicine) + 局 (office/shop) → medicine shop',
          },
          {
            japanese: '図書館（としょかん）',
            romaji: 'toshokan',
            english: 'library',
            breakdown: '館 has 食 on the left (building/hall) + 官 (カン sound clue!) → としょかん',
          },
        ],
      },
      {
        kind: 'culture',
        heading: 'Weaning Off Furigana Step by Step',
        tipTitle: 'Reading Real Japanese Without Training Wheels',
        body: [
          'At the beginner level, furigana (the tiny hiragana above kanji) is a lifesaver. As you move through N4, try reading sentences by covering the furigana first—or looking only at the kanji shapes—and using radicals as your compass.',
          'At train stations, pharmacies, and restaurants in Japan, signs rarely have furigana. When you know that 出口 has 出 (exit), 薬局 has 艹 (medicine), and 病院 has 疒 (sickness), the whole city suddenly becomes readable!',
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Radical Detective',
        instructions: 'Use the radical meaning to pick the best match.',
        exercises: [
          {
            prompt: 'Which kanji means "hospital / clinic" because it has the sickness radical 疒?',
            sentenceWithBlank: 'あした ＿＿＿へ 行きます。',
            options: ['病院', '図書館', '郵便局', '銀行'],
            answer: '病院',
            explanation: '病 carries the sickness radical 疒, so 病院 (びょういん) means hospital.',
          },
          {
            prompt: 'Which kanji means "medicine" because it has the plant/herb radical 艹?',
            sentenceWithBlank: 'かぜの ＿＿＿を 飲みました。',
            options: ['薬', '傘', '靴', '鍵'],
            answer: '薬',
            explanation: 'Traditional medicine came from herbs, so 薬 (くすり) wears the grass radical 艹 on top.',
          },
          {
            prompt: 'Which kanji means "to swim" because it has the water radical 氵?',
            sentenceWithBlank: 'プールで ＿＿＿。',
            options: ['泳ぎます', '走ります', '働きます', '話します'],
            answer: '泳ぎます',
            explanation: '泳 (およぐ, to swim) has 氵 (water) on the left!',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'What does the radical 氵 (さんずい) tell you about a kanji?',
        audioText: '海、池、洗う、泳ぐ',
        options: [
          { label: 'It relates to water or liquid', isCorrect: true },
          { label: 'It relates to sickness', isCorrect: false },
          { label: 'It relates to trees', isCorrect: false },
        ],
        gentleTip: '氵 looks like three splashes of water!',
      },
      {
        prompt: 'In 形声文字 (like 清・晴・精), what does 青 provide?',
        audioText: 'せいけつ、せいてん',
        options: [
          { label: 'The sound clue (セイ)', isCorrect: true },
          { label: 'The color blue in every word', isCorrect: false },
          { label: 'The particle', isCorrect: false },
        ],
        gentleTip: 'One side gives the meaning (water/sun), and the other side (青) gives the sound (セイ)!',
      },
      {
        prompt: 'Which radical looks like a person lying in bed and means sickness or pain?',
        audioText: '病院、痛い、疲れる',
        options: [
          { label: '疒（やまいだれ）', isCorrect: true },
          { label: '辶（しんにゅう）', isCorrect: false },
          { label: '艹（くさかんむり）', isCorrect: false },
        ],
        gentleTip: '疒 appears in 病 (illness), 痛 (pain), and 疲 (tired).',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 132: Japan Daily Survival
  // =========================================================================
  {
    id: 'ch132-japan-daily-survival',
    partNumber: 3,
    partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan (Chapters 41–60)',
    chapterNumber: 132,
    title: 'Japan Daily Survival: Trains, Clinics & Emergencies',
    subtitle: 'IC cards, 精算機, clinics, post offices, trash sorting, and 110 / 119',
    tag: 'Orientation',
    pages: [
      {
        kind: 'concept',
        heading: 'Real-Life Japan Made Simple',
        body: [
          'Knowing grammar is wonderful, but what really makes life in Japan feel comfortable is knowing what to do at the train gate when your card beeps red, how to mail a package at the post office, and which number to call if someone gets hurt.',
          'The good news is that Japanese daily systems are super logical and well-labeled. Even if you miss a stop or run low on train fare, there is always a friendly machine—or a helpful station attendant—right next to the gate.',
          'In this chapter, we will walk through the exact vocabulary, signs, and short phrases you need for trains, clinics, post offices, supermarkets, and emergencies.',
        ],
        takeaway: 'Don’t panic at a red ticket gate—look for the yellow 精算機 (fare adjustment machine) or the station staff window!',
      },
      {
        kind: 'items',
        heading: 'Daily Survival Vocabulary',
        intro:
          'Keep these six practical words in your pocket—you will see them on signs all over Japan.',
        itemType: 'vocab',
        items: [
          {
            id: 'surv-seisanki',
            japanese: '精算機（せいさんき）',
            romaji: 'seisanki',
            english: 'fare adjustment machine',
            whyAndHow: 'If your ticket or IC card doesn’t have enough money to exit the gate, tap it at the 精算機 before the exit and pay the difference.',
            audioText: '精算機でチャージします。',
          },
          {
            id: 'surv-norikae',
            japanese: '乗り換え（のりかえ）',
            romaji: 'norikae',
            english: 'train/bus transfer',
            whyAndHow: 'Look for 乗り換え案内 (transfer guide) signs when changing lines inside big stations.',
            audioText: '次の駅で乗り換えます。',
          },
          {
            id: 'surv-hokensho',
            japanese: '保険証（ほけんしょう）',
            romaji: 'hokenshō',
            english: 'health insurance card',
            whyAndHow: 'Always bring your 保険証 and 診察券 (clinic card) when visiting a Japanese doctor or dentist.',
            audioText: '保険証をお願いします。',
          },
          {
            id: 'surv-shohosen',
            japanese: '処方箋（しょほうせん）',
            romaji: 'shohōsen',
            english: 'medical prescription',
            whyAndHow: 'Clinics give you a 処方箋; you take it to a 薬局 (pharmacy) next door to pick up your medicine.',
            audioText: '薬局に処方箋を出します。',
          },
          {
            id: 'surv-kakitome',
            japanese: '書留（かきとめ） / ゆうパック',
            romaji: 'kakitome / yūpakku',
            english: 'registered mail / post office parcel',
            whyAndHow: 'At the post office (郵便局), use 書留 for important documents and ゆうパック for boxes.',
            audioText: '書留でお願いします。',
          },
          {
            id: 'surv-110-119',
            japanese: '110番（ひゃくとおばん） / 119番（ひゃくじゅうきゅうばん）',
            romaji: 'hyaku-tō-ban / hyaku-jūkyū-ban',
            english: '110 = Police / 119 = Fire & Ambulance',
            whyAndHow: 'Crucial difference! 110 is Police. 119 is Fire & Ambulance (and ambulances in Japan are free of charge!).',
            audioText: '火事や救急車は百十九番です。',
          },
        ],
      },
      {
        kind: 'dialogue',
        heading: 'At the Station & At the Clinic',
        setting: 'First at the ticket gate, then at a neighborhood clinic.',
        lines: [
          {
            speaker: 'Traveler',
            japanese: 'すみません、ICカードの お金が たりなくて、出られません。',
            romaji: 'Sumimasen, IC kādo no okane ga tarinakute, deraremasen.',
            english: 'Excuse me, my IC card doesn’t have enough money, so I cannot exit.',
          },
          {
            speaker: 'Station Staff',
            japanese: 'あちらの 黄色い 精算機で チャージしてくださいね。',
            romaji: 'Achira no kiiroi seisanki de chāji shite kudasai ne.',
            english: 'Please charge it at that yellow fare adjustment machine over there.',
          },
          {
            speaker: 'Clinic Reception',
            japanese: 'こんにちは。今日は どうなさいましたか。保険証を お願いします。',
            romaji: 'Konnichiwa. Kyō wa dō nasaimashita ka. Hokenshō o onegai shimasu.',
            english: 'Hello. What brings you in today? May I have your health insurance card, please?',
          },
          {
            speaker: 'Traveler',
            japanese: 'きのうから のどが 痛くて、ねつも あります。はい、どうぞ。',
            romaji: 'Kinō kara nodo ga itakute, netsu mo arimasu. Hai, dōzo.',
            english: 'My throat has hurt since yesterday, and I have a fever too. Here you go.',
          },
        ],
      },
      {
        kind: 'culture',
        heading: 'Smart Living Tips Across Japan',
        tipTitle: 'Trash Sorting, Date Labels & Automatic Taxi Doors',
        body: [
          'Two things surprise newcomers in Japan right away: taxi doors open and close automatically (let the driver open and shut it for you!), and supermarket food has two different date labels. 賞味期限 (しょうみきげん) is "best-before" (still safe after, just tastier before), while 消費期限 (しょうひきげん) is "use-by" (eat it by this date!).',
          'Also, trash separation (ゴミの分別) is taken seriously! Most towns sort into 燃えるゴミ (burnable), 燃えないゴミ (non-burnable), 資源ゴミ (recyclables like PET bottles and cans), and 粗大ゴミ (oversized trash like furniture). Check your neighborhood calendar for pickup days!',
        ],
      },
      {
        kind: 'reading',
        heading: 'Reading a Neighborhood Clinic Notice',
        title: 'さくらクリニックのお知らせ',
        paragraphs: [
          {
            japanese: 'さくらクリニックは 月曜日から 金曜日まで あいています。土曜日は 午前中だけ です。日曜日と 祝日は 休みです。',
            romaji: 'Sakura Kurinikku wa getsuyōbi kara kin’yōbi made aite imasu. Doyōbi wa gozenchū dake desu. Nichiyōbi to shukujitsu wa yasumi desu.',
            english: 'Sakura Clinic is open from Monday to Friday. Saturday is morning only. Sundays and national holidays are closed.',
          },
          {
            japanese: '初めて 来る 人は、保険証を わすれずに 持ってきてください。くすりは となりの 薬局で もらえます。',
            romaji: 'Hajimete kuru hito wa, hokenshō o wasurezu ni motte kite kudasai. Kusuri wa tonari no yakkyoku de moraemasu.',
            english: 'First-time visitors, please bring your health insurance card without forgetting. You can pick up medicine at the pharmacy next door.',
          },
        ],
        questions: [
          {
            question: 'When is Sakura Clinic open on Saturdays?',
            options: ['Morning only', 'All day', 'Closed all day'],
            answer: 'Morning only',
          },
          {
            question: 'Where do patients pick up their medicine?',
            options: ['At the pharmacy next door', 'At the post office', 'At the train station'],
            answer: 'At the pharmacy next door',
          },
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Daily Survival Choices',
        instructions: 'Pick the right word for each real-life situation.',
        exercises: [
          {
            prompt: 'Which number do you dial for an ambulance in Japan?',
            sentenceWithBlank: '救急車を よぶときは ＿＿＿番に 電話します。',
            options: ['119', '110', '911', '100'],
            answer: '119',
            explanation: '119 is for fire and ambulance (free of charge). 110 is for the police.',
          },
          {
            prompt: 'Which machine do you use when your train ticket needs extra fare?',
            sentenceWithBlank: '出口の前にある ＿＿＿で お金を はらいます。',
            options: ['精算機', '自動販売機', '洗濯機', '電子レンジ'],
            answer: '精算機',
            explanation: '精算機 (せいさんき) is the fare adjustment machine near train exits.',
          },
          {
            prompt: 'Which label means "use-by" (for perishable food like bento)?',
            sentenceWithBlank: 'おべんとうの ＿＿＿が 今日までです。',
            options: ['消費期限', '賞味期限', '保険証', '処方箋'],
            answer: '消費期限',
            explanation: '消費期限 (しょうひきげん) is the strict "use-by" date; 賞味期限 is "best-before."',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which emergency number calls the POLICE in Japan?',
        audioText: '警察は百十番です。',
        options: [
          { label: '110', sublabel: 'Police', isCorrect: true },
          { label: '119', sublabel: 'Fire & Ambulance', isCorrect: false },
          { label: '117', sublabel: 'Time signal', isCorrect: false },
        ],
        gentleTip: '110 = Police, 119 = Fire & Ambulance!',
      },
      {
        prompt: 'What should you do if your IC card doesn’t have enough balance at the exit gate?',
        audioText: '精算機でチャージします。',
        options: [
          { label: 'Use the 精算機 (fare adjustment machine)', isCorrect: true },
          { label: 'Climb over the gate', isCorrect: false },
          { label: 'Buy a stamp at the post office', isCorrect: false },
        ],
        gentleTip: 'Every Japanese station has a 精算機 right before the exit gates.',
      },
      {
        prompt: 'What is a 保険証 (ほけんしょう)?',
        audioText: '保険証をお願いします。',
        options: [
          { label: 'Health insurance card', isCorrect: true },
          { label: 'Train pass', isCorrect: false },
          { label: 'Passport', isCorrect: false },
        ],
        gentleTip: 'Bring your 保険証 whenever you visit a clinic in Japan.',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 133: N4 ★ Sentence-Ordering & Nuance Workbook
  // =========================================================================
  {
    id: 'ch133-n4-star-workbook',
    partNumber: 3,
    partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan (Chapters 41–60)',
    chapterNumber: 133,
    title: 'N4 ★ Sentence-Ordering & Nuance Workbook',
    subtitle: 'Crack N4 word-order puzzles and indirect Japanese nuance with confidence',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Why Sentence-Ordering Puzzles Are Actually Easy',
        body: [
          'On the JLPT N4 exam, there is a famous puzzle where four blanks sit in a row with a star (★) on one of them, and you have to put four word tiles in the right order. Many students dread it—until they learn the 3-step anchor trick!',
          'First, look at the end of the sentence: Japanese verbs and adjectives ALWAYS sit at the end, and particles ALWAYS glue onto the word right before them. Second, look for "noun modifiers" (like plain verbs or い-adjectives) that must sit right in front of a noun.',
          'Third, check the grammar pairs! If you see ほど, there must be a negative at the end. If you see なら, look for a recommendation. Let’s practice building smooth N4 sentences step by step!',
        ],
        takeaway: 'Lock in the particles and modifiers first—the rest of the puzzle snaps together like magnets!',
      },
      {
        kind: 'builder',
        heading: 'The 3-Step Star-Puzzle Strategy',
        formula: '1. Pair Particles (を / に / が)  →  2. Put Modifiers Before Nouns  →  3. Check the Verb Ending',
        formulaMeaning: 'Solve any N4 word-order puzzle in under 20 seconds.',
        whyItWorks:
          'Particles never float alone—they always belong to the noun before them. And any plain verb or adjective without です/ます is probably modifying a noun or connecting to a helper like ことにする, ようになる, or と思います.',
        examples: [
          {
            japanese: '日本へ 来てから、毎日 漢字を 勉強するようになりました。',
            romaji: 'Nihon e kite kara, mainichi kanji o benkyō suru yō ni narimashita.',
            english: 'Since coming to Japan, I came to study kanji every day.',
            breakdown: 'てから (since) + 勉強する (plain) + ようになりました (habit change)',
          },
          {
            japanese: '友達に 借りた 本を まだ 読んでいません。',
            romaji: 'Tomodachi ni karita hon o mada yonde imasen.',
            english: 'I still have not read the book I borrowed from my friend.',
            breakdown: '[友達に 借りた] modifies 本, then を + まだ 読んでいません',
          },
        ],
      },
      {
        kind: 'workbook_order',
        heading: 'Round 1: Core N4 Grammar Ordering',
        instructions: 'Put all the tiles in the right order to build natural N4 sentences.',
        exercises: [
          {
            englishPrompt: 'I decided to go to bed early tonight.',
            tiles: ['ねること', '今夜は', 'にしました。', 'はやく'],
            correctSentence: '今夜は はやく ねることにしました。',
            romaji: 'Kon’ya wa hayaku neru koto ni shimashita.',
            explanation: '〜ことにしました means "I decided to..." and attaches to the dictionary form ねる.',
          },
          {
            englishPrompt: 'My father’s hobby is taking photos.',
            tiles: ['こと', '写真を', '父の', 'とる', '趣味は', 'です。'],
            correctSentence: '父の 趣味は 写真を とること です。',
            romaji: 'Chichi no shumi wa shashin o toru koto desu.',
            explanation: 'Verb dictionary form + こと turns "taking photos" into a noun: とること.',
          },
          {
            englishPrompt: 'While drinking coffee, I read the newspaper.',
            tiles: ['コーヒーを', '新聞を', '読みます。', '飲みながら、'],
            correctSentence: 'コーヒーを 飲みながら、新聞を 読みます。',
            romaji: 'Kōhī o nominagara, shinbun o yomimasu.',
            explanation: 'Verb stem + ながら (飲みながら) means doing two actions at the same time.',
          },
          {
            englishPrompt: 'I want to try making Japanese curry someday.',
            tiles: ['作って', '日本の', 'みたいです。', 'いつか', 'カレーを'],
            correctSentence: 'いつか 日本の カレーを 作って みたいです。',
            romaji: 'Itsuka Nihon no karē o tsukutte mitai desu.',
            explanation: 'て-form + みたい ("want to try doing") sits at the end.',
          },
        ],
      },
      {
        kind: 'workbook_order',
        heading: 'Round 2: Conditionals, Passive & Comparisons',
        instructions: 'Arrange the tiles carefully, paying attention to particles.',
        exercises: [
          {
            englishPrompt: 'If it is not raining tomorrow, let’s have a picnic.',
            tiles: ['ピクニックを', 'ふっていなかったら、', 'あした', '雨が', 'しましょう。'],
            correctSentence: 'あした 雨が ふっていなかったら、ピクニックを しましょう。',
            romaji: 'Ashita ame ga futte inakattara, pikunikku o shimashō.',
            explanation: 'Negative conditional: ふっていない → ふっていなかったら.',
          },
          {
            englishPrompt: 'The cake my mother made was delicious.',
            tiles: ['ケーキは', 'おいしかったです。', '母が', '作った'],
            correctSentence: '母が 作った ケーキは おいしかったです。',
            romaji: 'Haha ga tsukutta kēki wa oishikatta desu.',
            explanation: '母が 作った modifies ケーキ.',
          },
          {
            englishPrompt: 'This train is not as crowded as yesterday’s train.',
            tiles: ['こんでいません。', 'この電車は', 'ほど', 'きのうの電車'],
            correctSentence: 'この電車は きのうの電車 ほど こんでいません。',
            romaji: 'Kono densha wa kinō no densha hodo konde imasen.',
            explanation: 'ほど pairs with the negative verb こんでいません.',
          },
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Round 3: N4 Nuance & Indirect Refusals',
        instructions: 'Choose the most natural Japanese expression for each situation.',
        exercises: [
          {
            prompt: 'Politely turn down an invitation without sounding harsh.',
            sentenceWithBlank: 'A: 土曜日、いっしょに 映画を 見ませんか。\nB: すみません、土曜日は ＿＿＿。',
            options: ['ちょっと 用事が あって…', '絶対 いやです。', '行きません。', '見たくないです。'],
            answer: 'ちょっと 用事が あって…',
            explanation: 'In Japanese, trailing off with ちょっと… ("I have a little errand, so...") is the polite, gentle way to decline.',
          },
          {
            prompt: 'Express that a company rule was decided by someone else.',
            sentenceWithBlank: '来月から、朝 九時に 仕事が 始まる ＿＿＿。',
            options: ['ことになりました', 'ことにしました', 'ようにしました', 'と思います'],
            answer: 'ことになりました',
            explanation: 'ことになりました means a rule or schedule was decided (by the company/situation), not just by your personal choice.',
          },
          {
            prompt: 'Say that you tried on the shoes, and they were too small.',
            sentenceWithBlank: 'この靴を ＿＿＿みましたが、小さかったです。',
            options: ['はいて', '着て', 'かぶって', 'かけて'],
            answer: 'はいて',
            explanation: 'Shoes use はく → はいてみました.',
          },
        ],
      },
      {
        kind: 'culture',
        heading: 'Reading Between the Lines: ちょっと…',
        tipTitle: 'The Art of Polite Refusal in Japan',
        body: [
          'If you invite a Japanese friend to dinner and they tilt their head slightly and say 「土曜日は ちょっと…」 ("Saturday is a little..."), that is a polite "no"! You don’t need to ask "A little what?"—leaving the sentence unfinished saves both people from an awkward blunt refusal.',
          'Another gentle classic is mentioning a prior plan (用事がある, "I have something to do") or softening with せっかくですが ("Thank you for the kind offer, but..."). Understanding this nuance will make your friendships and work life in Japan wonderfully smooth.',
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'In an N4 sentence-ordering puzzle, what usually goes right before a noun like 本 or 人?',
        audioText: 'きのう読んだ本',
        options: [
          { label: 'A plain-form verb or adjective (読んだ本)', isCorrect: true },
          { label: 'A polite verb (読みました本)', isCorrect: false },
          { label: 'The particle は', isCorrect: false },
        ],
        gentleTip: 'Modifiers before a noun always use plain form!',
      },
      {
        prompt: 'What is the difference between ことにしました and ことになりました?',
        audioText: '日本へ行くことにしました。',
        options: [
          { label: 'ことにしました = I decided; ことになりました = it was decided', isCorrect: true },
          { label: 'They mean the exact same thing', isCorrect: false },
          { label: 'ことになりました is past tense only', isCorrect: false },
        ],
        gentleTip: 'する = I do/decide. なる = it becomes/is decided!',
      },
      {
        prompt: 'What does 「明日は ちょっと…」 usually mean when responding to an invitation?',
        audioText: 'すみません、明日はちょっと…。',
        options: [
          { label: 'A polite, indirect refusal ("Tomorrow doesn’t work for me")', isCorrect: true },
          { label: 'They want to meet for a short time', isCorrect: false },
          { label: 'They forgot what tomorrow is', isCorrect: false },
        ],
        gentleTip: 'Trailing off with ちょっと… is Japan’s gentlest way to say no.',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 134: Volume 3 Grand Reading: Living & Working Part-Time in Osaka
  // =========================================================================
  {
    id: 'ch134-volume3-grand-reading',
    partNumber: 3,
    partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan (Chapters 41–60)',
    chapterNumber: 134,
    title: 'Volume 3 Grand Reading: Living & Working Part-Time in Osaka',
    subtitle: 'A two-part story bringing together all your N4 grammar, kanji, and culture',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'Welcome to Osaka!',
        body: [
          'You have made it to the final chapter of Volume 3! Across these lessons, you have mastered comparisons, noun modification, potential verbs, giving and receiving, all four conditionals, transitivity pairs, passive and causative stories, kanji radicals, and daily survival.',
          'Now let’s put everything together in a lively two-part story set in Osaka—famous for its warm people, street food, and cheerful dialect. Our hero, Leo, has just started a part-time job (バイト) at a small kushikatsu (skewered cutlet) shop near Namba.',
          'Read each paragraph slowly, enjoy how naturally the grammar flows, and answer the comprehension questions at the end of each part!',
        ],
        takeaway: 'You are reading real, multi-paragraph Japanese stories now—celebrate how far you have come!',
      },
      {
        kind: 'items',
        heading: 'Story Vocabulary: Part-Time Life in Osaka',
        intro:
          'Meet a few fun, real-world words you will see in Leo’s Osaka story.',
        itemType: 'vocab',
        items: [
          {
            id: 'osaka-baito',
            japanese: 'バイト（アルバイト）',
            romaji: 'baito (arubaito)',
            english: 'part-time job',
            whyAndHow: 'A super common 略語 (shortened word) used by students and young workers across Japan.',
            audioText: '居酒屋でバイトをしています。',
          },
          {
            id: 'osaka-makanai',
            japanese: 'まかない',
            romaji: 'makanai',
            english: 'free staff meal at a restaurant',
            whyAndHow: 'One of the best perks of working at a Japanese restaurant! The chef cooks a warm meal for the staff.',
            audioText: '今日のまかないはカレーです。',
          },
          {
            id: 'osaka-nidozuke',
            japanese: '二度づけ禁止（にどづけきんし）',
            romaji: 'nidozuke kinshi',
            english: 'no double-dipping!',
            whyAndHow: 'The famous golden rule at Osaka kushikatsu shops: dip your skewer in the shared sauce once before biting.',
            audioText: 'ソースの二度づけ禁止です。',
          },
          {
            id: 'osaka-ookini',
            japanese: 'おおきに',
            romaji: 'ōkini',
            english: 'thank you (Osaka dialect)',
            whyAndHow: 'In Osaka, shopkeepers and friendly locals often say おおきに alongside ありがとう!',
            audioText: 'いつもおおきに！',
          },
        ],
      },
      {
        kind: 'reading',
        heading: 'Part 1: My First Week at a Kushikatsu Shop',
        title: '大阪の串カツ屋でのバイト（前編）',
        paragraphs: [
          {
            japanese: '私は 先月から 大阪の なんばにある 小さい 串カツ屋で バイトを 始めました。東京より 大阪のほうが にぎやかで、お客さんも よく 話しかけてくれます。',
            romaji: 'Watashi wa sengetsu kara Ōsaka no Nanba ni aru chiisai kushikatsu-ya de baito o hajimemashita. Tōkyō yori Ōsaka no hō ga nigiyaka de, okyaku-san mo yoku hanashikakete kuremasu.',
            english: 'Since last month, I started a part-time job at a small kushikatsu shop in Namba, Osaka. Osaka is livelier than Tokyo, and customers also often strike up conversations with me.',
          },
          {
            japanese: '最初の日は 緊張して、注文を まちがえてしまいました。でも、先輩の 佐藤さんが やさしく 教えてくれたので、すぐ おぼえられるようになりました。',
            romaji: 'Saisho no hi wa kinchō shite, chūmon o machigaete shimaimashita. Demo, senpai no Satō-san ga yasashiku oshiete kureta node, sugu oboerareru yō ni narimashita.',
            english: 'On my first day, I was nervous and accidentally mixed up an order. However, my senior coworker Sato kindly taught me, so I quickly became able to remember them.',
          },
          {
            japanese: 'お店では「ソースの 二度づけ禁止」という ルールが あります。初めて 来た お客さんには、食べ方を 説明しておくようにしています。',
            romaji: 'Omise de wa "sōsu no nidozuke kinshi" to iu rūru ga arimasu. Hajimete kita okyaku-san ni wa, tabekata o setsumei shite oku yō ni shite imasu.',
            english: 'At the shop, there is a rule called "no double-dipping in the sauce." For first-time customers, I make sure to explain how to eat it in advance.',
          },
        ],
        questions: [
          {
            question: 'Why did Leo quickly become able to remember the orders?',
            options: [
              'Because his senior coworker Sato kindly taught him',
              'Because the shop had only two menu items',
              'Because he already worked in Tokyo',
            ],
            answer: 'Because his senior coworker Sato kindly taught him',
          },
          {
            question: 'What does Leo explain in advance to first-time customers?',
            options: [
              'How to eat kushikatsu and the no double-dipping rule',
              'How to use the train fare machine',
              'How to get to Kyoto',
            ],
            answer: 'How to eat kushikatsu and the no double-dipping rule',
          },
        ],
      },
      {
        kind: 'reading',
        heading: 'Part 2: A Busy Friday Night & Warm Makanai',
        title: '大阪の串カツ屋でのバイト（後編）',
        paragraphs: [
          {
            japanese: '金曜日の夜は とても 忙しくて、帰りに 雨に 降られることも あります。先週は 電車に かさを 忘れてしまいました。',
            romaji: 'Kin’yōbi no yoru wa totemo isogashikute, kaeri ni ame ni furareru koto mo arimasu. Senshū wa densha ni kasa o wasurete shimaimashita.',
            english: 'Friday nights are very busy, and sometimes I even get caught in the rain on the way home. Last week, I accidentally left my umbrella on the train.',
          },
          {
            japanese: 'でも、仕事が 終わったら、いつも 店長が おいしい まかないを 作ってくれます。今日は あつあつの カレーが 準備してありました。',
            romaji: 'Demo, shigoto ga owattara, itsumo tenchō ga oishii makanai o tsukutte kuremasu. Kyō wa atsuatsu no karē ga junbi shite arimashita.',
            english: 'However, when work finishes, the manager always makes a delicious staff meal for us. Today, piping-hot curry had been prepared.',
          },
          {
            japanese: '帰るとき、店長が「今日も おおきに！気をつけて 帰ってな」と 言ってくれました。大阪の 生活が もっと 好きになりました。',
            romaji: 'Kaeru toki, tenchō ga "Kyō mo ōkini! Ki o tsukete kaette na" to itte kuremashita. Ōsaka no seikatsu ga motto suki ni narimashita.',
            english: 'When I left, the manager told me, "Thanks again today! Get home safe." I have come to like life in Osaka even more.',
          },
        ],
        questions: [
          {
            question: 'What happened to Leo’s umbrella last week?',
            options: [
              'He accidentally left it on the train',
              'He gave it to Sato',
              'It broke at the shop',
            ],
            answer: 'He accidentally left it on the train',
          },
          {
            question: 'What did the manager prepare for the staff meal today?',
            options: ['Piping-hot curry', 'Ramen', 'Sushi'],
            answer: 'Piping-hot curry',
          },
        ],
      },
      {
        kind: 'culture',
        heading: 'Osaka Warmth, 先輩・後輩, and Splitting Bills',
        tipTitle: 'Life Lessons from Working in Japan',
        body: [
          'In Japanese workplaces and clubs, the 先輩 (せんぱい, senior) and 後輩 (こうはい, junior) bond is warm and supportive: your 先輩 looks out for you and teaches you the ropes, and you show respect in return.',
          'Also, if you go out to eat with coworkers after a shift, you will often hear the word 割り勘 (わりかん, splitting the bill evenly). And remember: in Japan, there is NO tipping at restaurants or taxis—a heartfelt 「ごちそうさまでした！」 or 「おおきに！」 is the best tip of all.',
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Volume 3 Final Review Check',
        instructions: 'Test your Volume 3 mastery with four quick review questions.',
        exercises: [
          {
            prompt: 'Complete Leo’s sentence: "Osaka is livelier than Tokyo."',
            sentenceWithBlank: '東京＿＿＿ 大阪のほうが にぎやかです。',
            options: ['より', 'ほど', '一番', 'なら'],
            answer: 'より',
            explanation: 'Use より after the compared item (東京より) with a positive adjective.',
          },
          {
            prompt: 'Choose the verb for "Sato kindly taught me."',
            sentenceWithBlank: '佐藤さんが 教えて ＿＿＿。',
            options: ['くれました', 'あげました', 'もらいました', 'さしあげました'],
            answer: 'くれました',
            explanation: 'Sato (佐藤さんが) did a kind action FOR you, so use くれました.',
          },
          {
            prompt: 'Say that curry had been prepared on the table.',
            sentenceWithBlank: 'カレーが 準備して ＿＿＿。',
            options: ['ありました', 'おきました', 'みました', 'しまいました'],
            answer: 'ありました',
            explanation: 'てありました describes a resulting state that someone prepared.',
          },
          {
            prompt: 'Say "When work finishes, let’s eat."',
            sentenceWithBlank: '仕事が ＿＿＿、食べましょう。',
            options: ['終わったら', '終わると', '終わるなら', '終われば'],
            answer: '終わったら',
            explanation: 'Invitations (食べましょう) pair naturally with たら (終わったら).',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'What does まかない mean in a Japanese restaurant?',
        audioText: '今日のまかないはカレーです。',
        options: [
          { label: 'A staff meal cooked for workers', isCorrect: true },
          { label: 'A customer receipt', isCorrect: false },
          { label: 'A train transfer', isCorrect: false },
        ],
        gentleTip: 'Many restaurants in Japan serve delicious まかない to their part-time staff!',
      },
      {
        prompt: 'What does 割り勘 (わりかん) mean when dining out with friends?',
        audioText: '今日は割り勘にしましょう。',
        options: [
          { label: 'Splitting the bill evenly', isCorrect: true },
          { label: 'No double-dipping', isCorrect: false },
          { label: 'Leaving a 20% tip', isCorrect: false },
        ],
        gentleTip: '割り勘 is the standard way friends split the check in Japan—and remember, no tipping!',
      },
      {
        prompt: 'What does 「おおきに」 mean in Osaka?',
        audioText: 'いつもおおきに！',
        options: [
          { label: 'Thank you!', isCorrect: true },
          { label: 'Good morning!', isCorrect: false },
          { label: 'Excuse me!', isCorrect: false },
        ],
        gentleTip: 'おおきに is Osaka’s warm, friendly way of saying "Thank you!"',
      },
    ],
  },
];
