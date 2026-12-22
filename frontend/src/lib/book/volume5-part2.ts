import { BookChapter } from './types';

const PART_NUMBER = 5;
const PART_TITLE = 'Volume 5 · Advanced Expression & Full N2–N1 Mastery (Chapters 81–100)';

export const VOLUME_5_PART2: BookChapter[] = [
  // =========================================================================
  // CHAPTER 205: N2 Mastery: Scope & Limits
  // =========================================================================
  {
    id: 'ch-205',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 205,
    title: 'N2 Mastery: Scope & Limits',
    subtitle: 'Stretch your sentences beyond "just this" using 〜に限らず, 〜はもちろん, 〜ばかりか, and 〜どころか.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Zooming the Camera Out: "Not Only A, But Also B"',
        body: [
          'Imagine you are telling a friend about a new ramen shop. Saying "Students like it" is fine, but what if everyone from kids to grandparents lines up outside? In Japanese, N2 grammar gives you a whole set of zoom lenses to widen the spotlight from one small group to something much bigger.',
          'Expressions like 〜に限らず (not limited to), 〜はもちろん (needless to say A, and also B), and 〜ばかりか (not only A, but even B) all help you build momentum. You start with an obvious example that your listener already nods at, and then you surprise them with how far the truth actually reaches.',
          'Meanwhile, 〜どころか takes a sharp turn in the opposite direction! Instead of just adding more, 〜どころか says "forget A—the reality is way beyond A, or even the complete opposite!" Mastering how these four patterns scale up or flip expectations will make your Japanese sound natural, persuasive, and crystal clear.'
        ],
        comparison: {
          leftLabel: 'Adding & Expanding (〜ばかりか)',
          leftText: '彼は英語ばかりか、中国語も話せる。(Not only English, he can even speak Chinese!)',
          rightLabel: 'Flipping Expectations (〜どころか)',
          rightText: '彼は英語どころか、日本語もあまり上手じゃない。(Forget English—he isn’t even very good at Japanese!)'
        },
        takeaway: 'Use 〜に限らず and 〜はもちろん to widen a category smoothly, 〜ばかりか to pile on an impressive extra, and 〜どころか to show that reality is far worse or completely different from A.'
      },
      {
        kind: 'items',
        heading: 'Four Ways to Stretch the Scope',
        intro: 'Meet the four scope-and-limit connectors. Pay close attention to whether the second half of the sentence agrees with the first half or surprises you by going the other way.',
        itemType: 'vocab',
        items: [
          {
            id: 'v5p2-205-1',
            japanese: '〜に限らず',
            romaji: '~ ni kagirazu',
            english: 'not limited to ~; not just ~ (also many others)',
            whyAndHow: 'Attaches directly to a noun. Use it when something is true for a wide range of people, places, or things beyond the obvious example.'
          },
          {
            id: 'v5p2-205-2',
            japanese: '〜はもちろん',
            romaji: '~ wa mochiron',
            english: 'not to mention ~; of course ~ (and B too)',
            whyAndHow: 'Attaches to a noun. You mention something totally obvious first ("needless to say"), then follow with も or まで to show the rest.'
          },
          {
            id: 'v5p2-205-3',
            japanese: '〜ばかりか',
            romaji: '~ bakari ka',
            english: 'not only ~, but also (surprisingly) ~',
            whyAndHow: 'Attaches to plain verbs, adjectives, or nouns (with な/である optional). Often pairs with さえ or まで in the second half to add punch.'
          },
          {
            id: 'v5p2-205-4',
            japanese: '〜どころか',
            romaji: '~ dokoro ka',
            english: 'far from ~; forget ~, in fact the opposite!',
            whyAndHow: 'Attaches to nouns, plain verbs, or adjectives. It rejects the first idea completely and replaces it with a much stronger or opposite reality.'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Building Scope & Contrast Sentences',
        formula: '[Noun / Plain Form] + に限らず / はもちろん / ばかりか / どころか + [Expanded Result]',
        formulaMeaning: 'Start with a baseline idea, then widen the circle or flip the expectation.',
        whyItWorks: 'Japanese places the spotlight word right before the connector so the listener knows what baseline is being stretched. Look at how the second clause always carries も, さえ, or a sharp contrast.',
        examples: [
          {
            japanese: 'このアニメは日本に限らず、世界中で愛されている。',
            romaji: 'Kono anime wa Nihon ni kagirazu, sekaijū de aisarete iru.',
            english: 'This anime is loved not only in Japan, but all around the world.',
            breakdown: '日本 (noun) + に限らず → expands the geographic scope to 世界中で.'
          },
          {
            japanese: '彼女はピアノはもちろん、バイオリンも弾ける。',
            romaji: 'Kanojo wa piano wa mochiron, baiorin mo hikeru.',
            english: 'Needless to say she plays the piano, and she can play the violin too.',
            breakdown: 'ピアノ (obvious skill) + はもちろん → バイオリンも adds the second skill.'
          },
          {
            japanese: '昨日は雪が降ったばかりか、風も強かった。',
            romaji: 'Kinō wa yuki ga futta bakari ka, kaze mo tsuyokatta.',
            english: 'Yesterday it not only snowed, the wind was fierce too.',
            breakdown: '降った (plain past verb) + ばかりか → piles on extra bad weather.'
          },
          {
            japanese: '忙しくて、旅行どころか買い物に行く時間もない。',
            romaji: 'Isogashikute, ryokō dokoro ka kaimono ni iku jikan mo nai.',
            english: 'I am so busy that, forget traveling, I don’t even have time to go shopping.',
            breakdown: '旅行 (high bar) + どころか → drops down to a basic everyday task.'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Talking About a Viral Neighborhood Bakery',
        setting: 'Mina and Kenji are walking past a bakery with a long line out front.',
        lines: [
          {
            speaker: 'Mina',
            japanese: '見て、あのパン屋さん。若者に限らず、お年寄りまで並んでいるよ。',
            romaji: 'Mite, ano pan-ya-san. Wakamono ni kagirazu, o-toshiyori made narande iru yo.',
            english: 'Look at that bakery. Not just young people—even elderly folks are lining up!'
          },
          {
            speaker: 'Kenji',
            japanese: 'あそこは味がいいのはもちろん、値段も手頃だからね。',
            romaji: 'Asoko wa aji ga ii no wa mochiron, nedan mo tegoro da kara ne.',
            english: 'Well, needless to say the taste is great, and the prices are reasonable too.'
          },
          {
            speaker: 'Mina',
            japanese: '先週テレビで紹介されたばかりか、雑誌にも載ったらしいよ。',
            romaji: 'Senshū terebi de shōkai sareta bakari ka, zasshi ni mo notta rashii yo.',
            english: 'Not only was it featured on TV last week, I heard it was in a magazine too.'
          },
          {
            speaker: 'Kenji',
            japanese: 'じゃあ、今から並んでも買えるどころか、すぐ売り切れそうだね。',
            romaji: 'Jā, ima kara narande mo kaeru dokoro ka, sugu urikiresō da ne.',
            english: 'Then if we line up now, forget being able to buy anything—it looks like it’ll sell out right away!'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Pick the Right Scope Lens',
        instructions: 'Read each sentence carefully to see whether it is widening a group, stating the obvious, piling on a surprise, or flipping the expectation.',
        exercises: [
          {
            prompt: 'Choose the connector that means "not limited to".',
            sentenceWithBlank: 'このイベントは子ども＿＿＿＿、大人も楽しめます。',
            options: ['に限らず', 'どころか', 'ばかりか', 'といっても'],
            answer: 'に限らず',
            explanation: '子どもに限らず means "not limited to children," which naturally pairs with 大人も (adults too).'
          },
          {
            prompt: 'Choose the connector that flips the expectation ("far from getting better...").',
            sentenceWithBlank: '薬を飲んだのに、熱が下がる＿＿＿＿、ますます上がってしまった。',
            options: ['どころか', 'はもちろん', 'に限らず', 'ばかりに'],
            answer: 'どころか',
            explanation: 'The fever went up instead of down, so どころか ("far from going down") fits the sharp reversal.'
          },
          {
            prompt: 'Choose the connector that means "not only ~, but even ~".',
            sentenceWithBlank: '彼は締め切りに遅れた＿＿＿＿、謝りもしなかった。',
            options: ['ばかりか', 'はもちろん', 'どころか', 'に限らず'],
            answer: 'ばかりか',
            explanation: 'He missed the deadline AND didn’t even apologize. ばかりか smoothly piles on the second shock.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Sentence: Scope & Limits',
        instructions: 'Arrange the tiles to form a natural N2 sentence.',
        exercises: [
          {
            englishPrompt: 'Forget a bonus, our salaries were cut this year.',
            tiles: ['今年は', '給料まで', 'ボーナス', 'どころか', '下がった。'],
            correctSentence: '今年は ボーナス どころか 給料まで 下がった。',
            romaji: 'Kotoshi wa bōnasu dokoro ka kyūryō made sagatta.',
            explanation: 'Place ボーナス right before どころか ("forget a bonus"), then follow with 給料まで下がった ("even our salaries dropped").'
          },
          {
            englishPrompt: 'Not only in Tokyo, this café has branches across the country.',
            tiles: ['このカフェは', '全国に', '東京に', '限らず', '支店がある。'],
            correctSentence: 'このカフェは 東京に 限らず 全国に 支店がある。',
            romaji: 'Kono kafe wa Tōkyō ni kagirazu zenkoku ni shiten ga aru.',
            explanation: '東京に限らず ("not limited to Tokyo") leads directly into 全国に支店がある ("has branches nationwide").'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which expression is best when reality turns out to be the exact opposite of what was hoped?',
        audioText: 'どころか',
        options: [
          { label: '〜どころか', sublabel: 'far from ~', isCorrect: true },
          { label: '〜はもちろん', sublabel: 'needless to say ~', isCorrect: false },
          { label: '〜に限らず', sublabel: 'not limited to ~', isCorrect: false }
        ],
        gentleTip: 'Remember: どころか rejects the first idea and swings to a much worse or opposite reality.'
      },
      {
        prompt: 'Complete the sentence: 「漢字＿＿＿＿、ひらがなもまだ読めません。」(Forget kanji—I can’t even read hiragana yet!)',
        audioText: '漢字どころか、ひらがなもまだ読めません。',
        options: [
          { label: 'どころか', isCorrect: true },
          { label: 'ばかりか', isCorrect: false },
          { label: 'に限らず', isCorrect: false }
        ],
        gentleTip: 'Since hiragana is much easier than kanji, saying you can’t even read hiragana calls for どころか!'
      },
      {
        prompt: 'Which pattern only attaches to nouns and means "needless to say A, and B too"?',
        audioText: 'はもちろん',
        options: [
          { label: '〜はもちろん', isCorrect: true },
          { label: '〜ばかりか', isCorrect: false },
          { label: '〜てからというもの', isCorrect: false }
        ],
        gentleTip: '〜はもちろん treats the first noun as completely obvious before introducing the second.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 206: N2 Mastery: Cause, Result & Means
  // =========================================================================
  {
    id: 'ch-206',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 206,
    title: 'N2 Mastery: Cause, Result & Means',
    subtitle: 'Describe gradual change and how things are made or achieved with 〜にしたがって, 〜につれて, 〜をもとに, and 〜を通じて.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'How Things Change Together—and How Things Get Done',
        body: [
          'Life is full of domino effects. As autumn arrives, the leaves turn red. As you practice Japanese, your confidence grows. In Japanese, 〜につれて and 〜にしたがって are your go-to bridges for showing two changes happening side by side.',
          'They look very similar, and in many everyday sentences you can swap them! Both mean "as A changes, B changes too." The tiny difference is tone: 〜につれて feels natural and spontaneous (like growing older or seasons shifting), while 〜にしたがって sounds slightly more formal and structured (like following a trend, rule, or upward curve in a report).',
          'Next, let’s look at how things are built or connected. 〜をもとに means "using A as the raw material or inspiration" (like a movie based on a novel). 〜を通じて means "through a medium, person, or entire period of time" (like learning about Japan through anime, or staying warm throughout the year).'
        ],
        comparison: {
          leftLabel: 'Natural Gradual Change (〜につれて)',
          leftText: '年をとるにつれて、朝早く起きるようになった。(As I got older, I started waking up early.)',
          rightLabel: 'Formal / Proportional Change (〜にしたがって)',
          rightText: '北へ行くにしたがって、気温が下がる。(As one goes north, the temperature drops.)'
        },
        takeaway: 'Use 〜につれて and 〜にしたがって for "as A progresses, B changes too." Use 〜をもとに for "based on A," and 〜を通じて for "through/throughout A."'
      },
      {
        kind: 'items',
        heading: 'Four Essential Process & Means Connectors',
        intro: 'Notice how two of these track change over time, while the other two show your foundation or pathway.',
        itemType: 'vocab',
        items: [
          {
            id: 'v5p2-206-1',
            japanese: '〜につれて',
            romaji: '~ ni tsurete',
            english: 'as ~; in proportion to ~ (gradual, natural change)',
            whyAndHow: 'Attaches to dictionary-form verbs or action nouns. Both halves must describe a continuous change, never a one-time sudden action.'
          },
          {
            id: 'v5p2-206-2',
            japanese: '〜にしたがって',
            romaji: '~ ni shitagatte',
            english: 'as ~; in accordance with ~',
            whyAndHow: 'Attaches to dictionary-form verbs or nouns. Great for steady changes, data trends, or following instructions.'
          },
          {
            id: 'v5p2-206-3',
            japanese: '〜をもとに（して）',
            romaji: '~ o moto ni (shite)',
            english: 'based on ~; using ~ as raw material',
            whyAndHow: 'Attaches to a noun. Used for stories based on true events, recipes based on a guide, or decisions based on survey data.'
          },
          {
            id: 'v5p2-206-4',
            japanese: '〜を通じて / 〜を通して',
            romaji: '~ o tsūjite / ~ o tōshite',
            english: 'through ~; via ~; throughout (a season/year)',
            whyAndHow: 'Attaches to a noun. 〜を通じて often emphasizes a whole time span ("throughout the year") or a broad medium, while 〜を通して highlights a direct go-between.'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Connecting Change, Foundation, and Medium',
        formula: '[Verb Dict / Noun] + につれて・にしたがって  |  [Noun] + をもとに・を通じて',
        formulaMeaning: 'Link a driving force to its unfolding result, or a starting material to its final creation.',
        whyItWorks: 'With 〜につれて and 〜にしたがって, check that the second half uses change verbs like なる, 増える, 減る, or 〜ていく / 〜てくる. With 〜をもとに and 〜を通じて, you can also modify nouns using 〜をもとにした and 〜を通じた.',
        examples: [
          {
            japanese: '駅に近づくにつれて、人が多くなってきた。',
            romaji: 'Eki ni chikazuku ni tsurete, hito ga ōku natte kita.',
            english: 'As I got closer to the station, the crowd grew larger.',
            breakdown: '近づく (dictionary verb) + につれて → paired with 多くなってきた (gradual change).'
          },
          {
            japanese: '技術の進歩にしたがって、働き方も変わってきた。',
            romaji: 'Gijutsu no shinpo ni shitagatte, hatarakikata mo kawatte kita.',
            english: 'As technology has advanced, ways of working have changed too.',
            breakdown: '進歩 (change noun) + にしたがって → formal, analytical tone.'
          },
          {
            japanese: 'この映画は実際の事件をもとに作られている。',
            romaji: 'Kono eiga wa jissai no jiken o moto ni tsukurarete iru.',
            english: 'This movie is made based on a real incident.',
            breakdown: '実際の事件 (source material) + をもとに → 作られている (creation).'
          },
          {
            japanese: 'ボランティア活動を通じて、多くの友達ができた。',
            romaji: 'Borantia katsudō o tsūjite, ōku no tomodachi ga dekita.',
            english: 'Through volunteer activities, I made many friends.',
            breakdown: 'ボランティア活動 (medium/channel) + を通じて → 友達ができた.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Using 〜を通じて for Seasons & Time',
        tipTitle: 'Why "Through" Also Means "All Year Long"',
        body: [
          'Have you ever seen the phrase 一年を通じて (ichinen o tsūjite) on a travel brochure? In English we say "throughout the year," and Japanese uses the exact same image of passing cleanly from one end of the year to the other!',
          'When you use a time word like 一年 (one year) or 四季 (the four seasons) with 〜を通じて, it means something stays true from start to finish—like an island that is warm all year round, or a shrine that welcomes visitors in every season.'
        ],
        commonMistake: {
          wrong: '夏休みにつれて、旅行に行きました。',
          right: '夏休みを通じて、いろいろな場所を旅行しました。',
          why: '〜につれて requires a gradual, ongoing change—you cannot pair it with a single one-time event like "went on a trip."'
        }
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Change, Source, or Channel?',
        instructions: 'Select the pattern that matches the relationship between the two parts of the sentence.',
        exercises: [
          {
            prompt: 'Two gradual changes happening together (getting older → forgetting names).',
            sentenceWithBlank: '年をとる＿＿＿＿、人の名前を忘れやすくなる。',
            options: ['につれて', 'をもとに', 'を通じて', 'ばかりに'],
            answer: 'につれて',
            explanation: 'Aging and becoming more forgetful happen side by side gradually, so につれて is the best fit.'
          },
          {
            prompt: 'Creating a novel based on interviews.',
            sentenceWithBlank: 'この小説は、多くの人へのインタビュー＿＿＿＿書かれた。',
            options: ['をもとに', 'にしたがって', 'につれて', 'どころか'],
            answer: 'をもとに',
            explanation: 'Interviews are the raw material/source for the novel, so をもとに ("based on") is required.'
          },
          {
            prompt: 'Something that stays pleasant all year round.',
            sentenceWithBlank: 'この島は一年＿＿＿＿気候が穏やかだ。',
            options: ['を通じて', 'をもとに', 'につれて', 'にしたがって'],
            answer: 'を通じて',
            explanation: '一年を通じて means "throughout the entire year."'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Sentence: Cause & Means',
        instructions: 'Put the tiles in the right order to express gradual change or foundation.',
        exercises: [
          {
            englishPrompt: 'As autumn deepens, the mornings and evenings become colder.',
            tiles: ['秋が', '朝晩が', '深まる', 'につれて、', '涼しくなる。'],
            correctSentence: '秋が 深まる につれて、 朝晩が 涼しくなる。',
            romaji: 'Aki ga fukamaru ni tsurete, asaban ga suzushiku naru.',
            explanation: '秋が深まるにつれて ("as autumn deepens") sets up the gradual result 朝晩が涼しくなる.'
          },
          {
            englishPrompt: 'This drama was made based on a popular manga.',
            tiles: ['このドラマは', '漫画を', 'もとに', '人気の', '作られた。'],
            correctSentence: 'このドラマは 人気の 漫画を もとに 作られた。',
            romaji: 'Kono dorama wa ninki no manga o moto ni tsukurareta.',
            explanation: '人気の漫画 ("popular manga") is followed by をもとに ("based on") and 作られた ("was made").'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which sentence uses 〜につれて correctly?',
        audioText: '日本語が上手になるにつれて、会話が楽しくなった。',
        options: [
          { label: '日本語が上手になるにつれて、会話が楽しくなった。', sublabel: 'Gradual skill → gradual enjoyment', isCorrect: true },
          { label: '雨が降るにつれて、傘を買った。', sublabel: 'One-time action', isCorrect: false },
          { label: '先生につれて、レポートを書いた。', sublabel: 'Wrong meaning', isCorrect: false }
        ],
        gentleTip: 'Both sides of 〜につれて must show a continuous, unfolding change!'
      },
      {
        prompt: 'If a game is "based on a famous novel," which connector do you use?',
        audioText: '有名な小説をもとに',
        options: [
          { label: '〜をもとに', isCorrect: true },
          { label: '〜にしたがって', isCorrect: false },
          { label: '〜につれて', isCorrect: false }
        ],
        gentleTip: '〜をもとに points to the original material or inspiration.'
      },
      {
        prompt: 'What does 「インターネットを通じて知り合った」 mean?',
        audioText: 'インターネットを通じて知り合った',
        options: [
          { label: 'We got to know each other through the internet.', isCorrect: true },
          { label: 'As the internet grew, we met.', isCorrect: false },
          { label: 'We met based on an internet rule.', isCorrect: false }
        ],
        gentleTip: '〜を通じて marks the medium or channel through which something happens.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 207: N2 Mastery: Hypothetical & Unavoidable
  // =========================================================================
  {
    id: 'ch-207',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 207,
    title: 'N2 Mastery: Hypothetical & Unavoidable',
    subtitle: 'Express strict conditions and "I have no choice!" moments with 〜ないことには, 〜ざるを得ない, and 〜しかない.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'No Way Around It: Conditions & Unavoidable Choices',
        body: [
          'Sometimes life gives you a locked door and only one key. Maybe your friend asks, "Do you think this restaurant is good?" and you reply, "Unless we actually try eating there, we won’t know!" In Japanese, 〜ないことには captures that exact "until/unless A happens, B simply cannot happen" logic.',
          'Other times, you don’t want to do something, but circumstances corner you so tightly that you have no other option. Maybe your train stopped, so you have no choice but to walk home. Or maybe a project has a serious flaw, so you are forced to cancel it.',
          'For everyday "I guess I just have to..." moments, 〜しかない is warm and natural. When the situation is serious, formal, or reluctant—like a company issuing an apology or a doctor recommending surgery—Japanese steps up to 〜ざるを得ない. Learning both lets you match the exact emotional weight of the moment!'
        ],
        comparison: {
          leftLabel: 'Everyday "No Choice" (〜しかない)',
          leftText: '終電を逃したから、歩いて帰るしかない。(I missed the last train, so I just have to walk home.)',
          rightLabel: 'Formal / Reluctant Obligation (〜ざるを得ない)',
          rightText: '安全のため、イベントを中止せざるを得ない。(For safety’s sake, we have no choice but to cancel the event.)'
        },
        takeaway: 'Use 〜ないことには for "unless A happens, B is impossible." Use 〜しかない for everyday "have no choice," and 〜ざるを得ない for serious, reluctant obligations.'
      },
      {
        kind: 'items',
        heading: 'The Three "No Way Out" Patterns',
        intro: 'Pay special attention to the verb forms here—especially the irregular する form in 〜ざるを得ない!',
        itemType: 'vocab',
        items: [
          {
            id: 'v5p2-207-1',
            japanese: '〜ないことには',
            romaji: '~ nai koto ni wa',
            english: 'unless ~; if ~ doesn’t happen (then B can’t either)',
            whyAndHow: 'Attaches to the ない-stem of verbs/adjectives. The second half of the sentence is almost always negative or expresses impossibility (〜ない, 〜られない, わからない).'
          },
          {
            id: 'v5p2-207-2',
            japanese: '〜ざるを得ない',
            romaji: '~ zaru o enai',
            english: 'cannot help but ~; have no choice but to ~ (formal/reluctant)',
            whyAndHow: 'Attaches to the ない-stem of verbs (drop ない, add ざるを得ない). Watch out: する becomes せざるを得ない!'
          },
          {
            id: 'v5p2-207-3',
            japanese: '〜しかない / 〜ほかない',
            romaji: '~ shika nai / ~ hoka nai',
            english: 'have no other option than to ~; can only ~',
            whyAndHow: 'Attaches to the dictionary form of a verb. 〜しかない is common in speech; 〜ほかない sounds slightly more written or dramatic.'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Conjugation Watch: Building 〜ざるを得ない & 〜ないことには',
        formula: '[Verb ない-stem] + ないことには / ざるを得ない  |  [Verb Dict] + しかない',
        formulaMeaning: 'State the missing condition or the single unavoidable action.',
        whyItWorks: 'Because ざる is a classical negative ending, it attaches to the exact same stem as 〜ない—except する, which borrows its classical stem せ to become せざるを得ない.',
        examples: [
          {
            japanese: '実際に使ってみないことには、使いやすさはわからない。',
            romaji: 'Jissai ni tsukatte minai koto ni wa, tsukaiyasusa wa wakaranai.',
            english: 'Unless you actually try using it, you won’t know how easy it is to use.',
            breakdown: '使ってみない + ことには → paired with negative わからない.'
          },
          {
            japanese: 'これだけ反対が多いと、計画を見直さざるを得ない。',
            romaji: 'Kore dake hantai ga ōi to, keikaku o minaosazaru o enai.',
            english: 'With this much opposition, we have no choice but to revise the plan.',
            breakdown: '見直さない → drop ない → 見直さ + ざるを得ない.'
          },
          {
            japanese: '予算が足りないので、規模を縮小せざるを得ない。',
            romaji: 'Yosan ga tarinai node, kibo o shukushō sezaru o enai.',
            english: 'Since the budget is insufficient, we are forced to scale down the project.',
            breakdown: '縮小する → irregular 縮小せ + ざるを得ない.'
          },
          {
            japanese: '誰も手伝ってくれないなら、一人でやるしかない。',
            romaji: 'Dare mo tetsudatte kurenai nara, hitori de yaru shika nai.',
            english: 'If nobody will help, I just have to do it alone.',
            breakdown: 'やる (dictionary form) + しかない (natural spoken determination).'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'A Tough Decision at the Office',
        setting: 'Sato and Takahashi are reviewing bad weather forecasts before an outdoor festival.',
        lines: [
          {
            speaker: 'Sato',
            japanese: '台風が近づいていますね。明日の朝にならないことには、正確な進路はわかりませんか。',
            romaji: 'Taifū ga chikazuite imasu ne. Ashita no asa ni naranai koto ni wa, seikaku na shinro wa wakarimasen ka.',
            english: 'A typhoon is approaching. Unless tomorrow morning comes, won’t we know its exact path?'
          },
          {
            speaker: 'Takahashi',
            japanese: 'ええ。でも、設営の準備を考えると、今日中に判断せざるを得ません。',
            romaji: 'Ee. Demo, setsuei no junbi o kangaeru to, kyōjū ni handan sezaru o emasen.',
            english: 'Right. But considering the setup preparations, we have no choice but to decide today.'
          },
          {
            speaker: 'Sato',
            japanese: 'お客さんの安全が第一ですからね。残念ですが、延期するしかないですね。',
            romaji: 'O-kyakusan no anzen ga daiichi desu kara ne. Zannen desu ga, enki suru shika nai desu ne.',
            english: 'Visitors’ safety comes first, after all. It’s a shame, but we have no choice but to postpone it.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Locking in the Right Form',
        instructions: 'Choose the grammatically and tonally accurate completion for each sentence.',
        exercises: [
          {
            prompt: 'Complete the formal "have no choice but to cancel" with する.',
            sentenceWithBlank: '設備の故障により、本日の公演は中止＿＿＿＿。',
            options: ['せざるを得ない', 'しないことには', 'するざるを得ない', 'しかざるを得ない'],
            answer: 'せざるを得ない',
            explanation: 'する becomes せざるを得ない—never するざるを得ない!'
          },
          {
            prompt: 'Complete the strict condition ("unless we hear his explanation...").',
            sentenceWithBlank: '本人の話を聞か＿＿＿＿、本当の理由はわからない。',
            options: ['ないことには', 'ざるを得ない', 'しかない', 'ばかりか'],
            answer: 'ないことには',
            explanation: '聞かないことには means "unless we listen," matching the negative result わからない.'
          },
          {
            prompt: 'Pick the natural everyday "I just have to try again."',
            sentenceWithBlank: '失敗してしまったけれど、もう一度やり直す＿＿＿＿。',
            options: ['しかない', 'ないことには', 'ざるを得ない', 'どころではない'],
            answer: 'しかない',
            explanation: 'やり直すしかない uses the dictionary form + しかない for a determined everyday choice.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Sentence: Conditions & Obligations',
        instructions: 'Arrange the tiles to form an accurate N2 sentence.',
        exercises: [
          {
            englishPrompt: 'Unless you actually try it, you won’t know if it’s difficult.',
            tiles: ['実際に', '難しさは', 'やってみない', 'ことには、', 'わからない。'],
            correctSentence: '実際に やってみない ことには、 難しさは わからない。',
            romaji: 'Jissai ni yatte minai koto ni wa, muzukashisa wa wakaranai.',
            explanation: 'やってみないことには ("unless you try doing it") sets up the negative conclusion 難しさはわからない.'
          },
          {
            englishPrompt: 'Because the data was incomplete, we had no choice but to redo the survey.',
            tiles: ['データが', '不十分だったため、', '調査を', 'やり直さざるを', '得なかった。'],
            correctSentence: 'データが 不十分だったため、 調査を やり直さざるを 得なかった。',
            romaji: 'Dēta ga fujūbun datta tame, chōsa o yarinaosazaru o enakatta.',
            explanation: 'やり直す → やり直さざるを得なかった ("had no choice but to redo").'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'How do you attach 〜ざるを得ない to the verb する (to do)?',
        audioText: 'せざるを得ない',
        options: [
          { label: 'せざるを得ない', isCorrect: true },
          { label: 'しざるを得ない', isCorrect: false },
          { label: 'するざるを得ない', isCorrect: false }
        ],
        gentleTip: 'する is irregular here: always remember せざるを得ない!'
      },
      {
        prompt: 'What kind of ending usually follows 〜ないことには?',
        audioText: 'わからない',
        options: [
          { label: 'A negative or impossible result (〜ない / わからない)', isCorrect: true },
          { label: 'A command (〜なさい)', isCorrect: false },
          { label: 'A past surprise (〜たばかりか)', isCorrect: false }
        ],
        gentleTip: '〜ないことには means "unless A happens, B cannot happen," so B is almost always negative.'
      },
      {
        prompt: 'Which expression sounds most natural in casual conversation when you just have to wait?',
        audioText: '待つしかない',
        options: [
          { label: '待つしかない', isCorrect: true },
          { label: '待たざるを得ない', isCorrect: false },
          { label: '待たないことには', isCorrect: false }
        ],
        gentleTip: '〜しかない is your friendly everyday choice for "I guess we just have to..."'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 208: N1 Mastery: Classical Echoes in Modern Prose
  // =========================================================================
  {
    id: 'ch-208',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 208,
    title: 'N1 Mastery: Classical Echoes in Modern Prose',
    subtitle: 'Unlock the emotional power of classical negative stems in 〜ずにはいられない, 〜てやまない, and 〜ざるを得ない.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Why Old Japanese Still Beats Inside Modern Books',
        body: [
          'Even if you never plan to read thousand-year-old poetry, classical Japanese lives right inside modern newspapers, novels, and speeches! Just like English speakers still say "be that as it may" or "lest we forget," Japanese writers use classical verb endings when they want deep emotion or dignified weight.',
          'At the N1 level, three classical-flavored patterns appear everywhere. First is 〜ずにはいられない, which means "I simply cannot stop myself from..."—like bursting out laughing or feeling deeply worried. Here, ず is the old-fashioned twin of ない.',
          'Second is 〜てやまない, built from the literary verb 止む (to stop). Saying 願ってやまない literally means "I wish and it never stops"—in other words, "I sincerely hope from the bottom of my heart." And third, we revisit 〜ざるを得ない in its full N1 glory, contrasting unstoppable inner feelings (〜ずにはいられない) with unstoppable outside pressure (〜ざるを得ない).'
        ],
        comparison: {
          leftLabel: 'Unstoppable Inner Feeling (〜ずにはいられない)',
          leftText: 'その話を聞いて、笑わずにはいられなかった。(Hearing that story, I couldn’t help laughing.)',
          rightLabel: 'Unavoidable External Duty (〜ざるを得ない)',
          rightText: 'ルール違反なので、注意せざるを得なかった。(Since it broke the rules, I had no choice but to warn them.)'
        },
        takeaway: 'Use 〜ずにはいられない for emotions or reactions you cannot hold back, 〜てやまない for deep, endless wishes or respect, and 〜ざるを得ない when outside circumstances force your hand.'
      },
      {
        kind: 'items',
        heading: 'Three Classical Echoes to Know by Heart',
        intro: 'Notice how ず and ざる both attach to the ない-stem, with する turning into せ!',
        itemType: 'vocab',
        items: [
          {
            id: 'v5p2-208-1',
            japanese: '〜ずにはいられない',
            romaji: '~ zu ni wa irarenai',
            english: 'cannot help ~ing; cannot stop oneself from ~ing',
            whyAndHow: 'Attaches to the ない-stem (する → せずにはいられない). Describes an uncontrollable emotional or physical reaction like crying, laughing, or doubting.'
          },
          {
            id: 'v5p2-208-2',
            japanese: '〜てやまない',
            romaji: '~ te yamanai',
            english: 'never stop ~ing; deeply / sincerely ~',
            whyAndHow: 'Attaches to the て-form of emotional or wish verbs: 願ってやまない (sincerely wish), 尊敬してやまない (deeply admire), 愛してやまない (love dearly).'
          },
          {
            id: 'v5p2-208-3',
            japanese: '〜ざるを得ない',
            romaji: '~ zaru o enai',
            english: 'cannot avoid ~ing; forced by circumstances to ~',
            whyAndHow: 'Unlike 〜ずにはいられない (which comes from your heart), 〜ざるを得ない comes from logic, rules, or outside pressure.'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Mastering the ず / ざる / てやまない Patterns',
        formula: '[ない-stem] + ずにはいられない / ざるを得ない  |  [て-form] + やまない',
        formulaMeaning: 'Express unstoppable emotion, heartfelt devotion, or unavoidable duty.',
        whyItWorks: 'In spoken Japanese, 〜ずにはいられない sometimes softens to 〜ないではいられない, which means the exact same thing. Meanwhile, 〜てやまない is reserved for elevated speeches, letters, and essays.',
        examples: [
          {
            japanese: '被災地の映像を見て、胸が痛まずにはいられない。',
            romaji: 'Hisaichi no eizō o mite, mune ga itamazu ni wa irarenai.',
            english: 'Seeing footage of the disaster area, my heart cannot help aching.',
            breakdown: '痛む → 痛ま + ずにはいられない (spontaneous emotional ache).'
          },
          {
            japanese: '皆様のご健康とご多幸を心より願ってやみません。',
            romaji: 'Minasama no gokenkō to gotakō o kokoro yori negatte yamimasen.',
            english: 'I sincerely wish for everyone’s health and happiness from the bottom of my heart.',
            breakdown: '願って + やみません (polite formal closing in speeches and letters).'
          },
          {
            japanese: '彼は世界中のファンが愛してやまない作家だ。',
            romaji: 'Kare wa sekaijū no fan ga aishite yamanai sakka da.',
            english: 'He is an author whom fans around the world dearly love.',
            breakdown: '愛して + やまない modifies the noun 作家 directly.'
          },
          {
            japanese: 'これだけの証拠があれば、彼の主張を認めざるを得ない。',
            romaji: 'Kore dake no shōko ga areba, kare no shuchō o mitomezaru o enai.',
            english: 'With this much evidence, one cannot help but accept his claim.',
            breakdown: '認める → 認め + ざるを得ない (logical necessity, not emotional impulse).'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'The Secret Test: Heart vs. Head',
        tipTitle: 'How N1 Exams Test 〜ずにはいられない vs. 〜ざるを得ない',
        body: [
          'On the JLPT N1 exam, 〜ずにはいられない and 〜ざるを得ない often sit side by side in the same multiple-choice list! How do you pick the right one in three seconds?',
          'Ask yourself: is the action coming from the speaker’s heart or from outside pressure? If someone sees a cute puppy and smiles, or hears a sad song and cries, that’s the heart—pick 〜ずにはいられない. If a company raises prices because costs went up, or a judge accepts evidence, that’s outside pressure or logic—pick 〜ざるを得ない!'
        ],
        commonMistake: {
          wrong: '赤字が続いているので、店を閉めずにはいられない。',
          right: '赤字が続いているので、店を閉めざるを得ない。',
          why: 'Closing a store due to financial losses is a reluctant business necessity, not an unstoppable emotional urge!'
        }
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Heart, Devotion, or Necessity?',
        instructions: 'Choose the classical-echo expression that matches the feeling of each sentence.',
        exercises: [
          {
            prompt: 'Unstoppable emotion upon seeing a child’s innocent smile.',
            sentenceWithBlank: '子どもの無邪気な笑顔を見ると、微笑ま＿＿＿＿。',
            options: ['ずにはいられない', 'ざるを得ない', 'てやまない', 'てならない'],
            answer: 'ずにはいられない',
            explanation: 'Smiling at a cute child is a warm, involuntary reaction—perfect for 〜ずにはいられない.'
          },
          {
            prompt: 'Sincere, endless hope for world peace in a formal speech.',
            sentenceWithBlank: '世界の平和が一日も早く訪れることを＿＿＿＿。',
            options: ['願ってやみません', '願わずにはいられません', '願わざるを得ません', '願うしかありません'],
            answer: '願ってやみません',
            explanation: '〜てやまない expresses a deep, enduring wish in formal speeches and essays.'
          },
          {
            prompt: 'Logical necessity forced by undeniable proof.',
            sentenceWithBlank: '計算ミスが見つかった以上、結論を修正＿＿＿＿。',
            options: ['せざるを得ない', 'せずにはいられない', 'してやまない', 'しないことには'],
            answer: 'せざるを得ない',
            explanation: 'Correcting a conclusion after finding a math error is logical necessity: 修正せざるを得ない.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Sentence: Classical Echoes',
        instructions: 'Arrange the tiles to create a polished N1 sentence.',
        exercises: [
          {
            englishPrompt: 'I cannot help but admire his courage.',
            tiles: ['彼の', 'その勇気には', '感心', 'せずには', 'いられない。'],
            correctSentence: '彼の その勇気には 感心 せずには いられない。',
            romaji: 'Kare no sono yūki ni wa kanshin sezu ni wa irarenai.',
            explanation: '感心する becomes 感心せずにはいられない ("cannot help admiring").'
          },
          {
            englishPrompt: 'He is a teacher whom I deeply respect.',
            tiles: ['先生は', '尊敬', '私が', 'してやまない', '恩師だ。'],
            correctSentence: '先生は 私が 尊敬 してやまない 恩師だ。',
            romaji: 'Sensei wa watashi ga sonkei shite yamanai onshi da.',
            explanation: '私が尊敬してやまない ("whom I deeply respect") modifies 恩師 ("mentor/teacher").'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which verb group pairs naturally with 〜てやまない?',
        audioText: '願ってやまない',
        options: [
          { label: 'Wish, respect, and love verbs (願う, 尊敬する, 愛する)', isCorrect: true },
          { label: 'Daily chores (掃除する, 洗濯する)', isCorrect: false },
          { label: 'Sudden accidents (壊れる, 落ちる)', isCorrect: false }
        ],
        gentleTip: '〜てやまない expresses deep, lasting positive feelings like wishing, admiring, or loving.'
      },
      {
        prompt: 'What is the irregular 〜ずにはいられない form of する?',
        audioText: 'せずにはいられない',
        options: [
          { label: 'せずにはいられない', isCorrect: true },
          { label: 'しずにはいられない', isCorrect: false },
          { label: 'するずにはいられない', isCorrect: false }
        ],
        gentleTip: 'Just like せざるを得ない, する becomes せ before ずにはいられない!'
      },
      {
        prompt: 'If a company must raise prices due to rising material costs, which pattern fits best?',
        audioText: '値上げせざるを得ない',
        options: [
          { label: '〜ざるを得ない', isCorrect: true },
          { label: '〜ずにはいられない', isCorrect: false },
          { label: '〜てやまない', isCorrect: false }
        ],
        gentleTip: 'External economic pressure calls for 〜ざるを得ない.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 209: N1 Mastery: Subtle Concessions
  // =========================================================================
  {
    id: 'ch-209',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 209,
    title: 'N1 Mastery: Subtle Concessions',
    subtitle: 'Master dignified "even if / no matter who" nuances with 〜であれ, 〜にせよ, 〜とはいえ, and 〜といえども.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Saying "Even So" Like a Diplomat',
        body: [
          'In beginner Japanese, 〜ても ("even if") does almost everything. At the N1 level, you gain four refined ways to say "even if" or "although," each with its own special flavor.',
          'First, 〜であれ and 〜にせよ both mean "whether A or B" or "no matter what A may be." They are fantastic for setting universal rules—like "No matter what the reason may be, lying is wrong." You will often see them doubled up: AであれBであれ or AにせよBにせよ ("whether A or B").',
          'Second, 〜とはいえ and 〜といえども both say "even though A is true, still B." 〜とはいえ feels like a thoughtful concession in essays ("Although it’s spring, it’s still chilly"). 〜といえども is even more dramatic and literary, often translating as "even someone as great as A..." (for instance, "Even a master can make a mistake").'
        ],
        comparison: {
          leftLabel: 'Universal Rule (〜であれ / 〜にせよ)',
          leftText: 'どんな理由であれ、暴力は許されない。(Whatever the reason may be, violence is unacceptable.)',
          rightLabel: 'Thoughtful Concession (〜とはいえ / 〜といえども)',
          rightText: '春とはいえ、朝晩はまだ冷え込む。(Although it is spring, mornings and evenings are still chilly.)'
        },
        takeaway: 'Use 〜であれ and 〜にせよ for "no matter who/what" or "whether A or B." Use 〜とはいえ for gentle "even though" contrasts, and 〜といえども for dramatic "even an expert/king" concessions.'
      },
      {
        kind: 'items',
        heading: 'The Four N1 Concession Patterns',
        intro: 'Look closely at what part of speech each pattern prefers—nouns vs. full clauses.',
        itemType: 'vocab',
        items: [
          {
            id: 'v5p2-209-1',
            japanese: '〜であれ（〜であれ〜であれ）',
            romaji: '~ de are',
            english: 'whoever/whatever ~ may be; whether A or B',
            whyAndHow: 'Attaches to nouns (especially question words like 誰であれ, 何であれ, どんな理由であれ). Very crisp and formal.'
          },
          {
            id: 'v5p2-209-2',
            japanese: '〜にせよ（〜にせよ〜にせよ）',
            romaji: '~ ni seyo',
            english: 'even if ~; whether A or B',
            whyAndHow: 'Attaches to plain verbs/adjectives or nouns. Often paired with a second 〜にせよ to cover both possibilities ("whether you go or stay...").'
          },
          {
            id: 'v5p2-209-3',
            japanese: '〜とはいえ',
            romaji: '~ to wa ie',
            english: 'although ~; even though it is ~',
            whyAndHow: 'Attaches to nouns and plain clauses. Acknowledges that A is technically true, then points out an unexpected reality B.'
          },
          {
            id: 'v5p2-209-4',
            japanese: '〜といえども',
            romaji: '~ to iedomo',
            english: 'even ~; although ~ (literary/emphatic)',
            whyAndHow: 'Attaches to nouns and plain clauses. Highlights a high status or extreme case ("even the president," "even a child") before stating a rule or limit.'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'How to Frame N1 Concessions',
        formula: '[Question Word + Noun] + であれ  |  [Clause A] にせよ [Clause B] にせよ  |  [Fact] + とはいえ・といえども',
        formulaMeaning: 'Acknowledge a condition or status, then assert a rule or unexpected truth.',
        whyItWorks: 'Notice that であれ comes from the classical command form of である ("let it be A"), and せよし/せよ comes from する ("suppose we do A"). That is why they pair so naturally with universal rules!',
        examples: [
          {
            japanese: '誰であれ、この規則を守らなければならない。',
            romaji: 'Dare de are, kono kisoku o mamoranakereba naranai.',
            english: 'Whoever it may be, everyone must follow this rule.',
            breakdown: '誰 (question word) + であれ → universal rule.'
          },
          {
            japanese: '賛成にせよ反対にせよ、早いうちに意見をまとめておこう。',
            romaji: 'Sansei ni seyo hantai ni seyo, hayai uchi ni iken o matomete okō.',
            english: 'Whether you are for or against it, let’s gather our opinions soon.',
            breakdown: '賛成にせよ + 反対にせよ covers both sides cleanly.'
          },
          {
            japanese: '中古とはいえ、まだ新品同様にきれいだ。',
            romaji: 'Chūko to wa ie, mada shinpin dōyō ni kirei da.',
            english: 'Although it is secondhand, it is still as clean as brand-new.',
            breakdown: '中古 (fact) + とはいえ → contrasts with 新品同様.'
          },
          {
            japanese: 'たとえ社長といえども、会社のルールを破ることは許されない。',
            romaji: 'Tatoe shachō to iedomo, kaisha no rūru o yaburu koto wa yurusarenai.',
            english: 'Even the company president is not permitted to break company rules.',
            breakdown: 'たとえ + 社長 (high status) + といえども → dramatic emphasis.'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Mini Essay: The Paradox of Modern Convenience',
        title: '便利さの中の小さな不便 (Small Inconveniences Amid Convenience)',
        paragraphs: [
          {
            japanese: 'スマートフォンが普及し、どんな情報であれ一瞬で調べられる時代になった。',
            romaji: 'Sumātofon ga fukyū shi, donna jōhō de are isshun de shiraberareru jidai ni natta.',
            english: 'With the spread of smartphones, we have entered an era where whatever information it may be, you can look it up in an instant.'
          },
          {
            japanese: '便利な世の中になったとはいえ、自分の頭でじっくり考える時間は減っているのかもしれない。',
            romaji: 'Benri na yo no naka ni natta to wa ie, jibun no atama de jikkuri kangaeru jikan wa hette iru no kamo shirenai.',
            english: 'Although the world has become convenient, the time we spend thinking deeply with our own minds may be shrinking.'
          },
          {
            japanese: 'AIがどれほど進化したといえども、迷いながら答えを探す人間の営みそのものは代えられないだろう。',
            romaji: 'AI ga dorehodo shinka shita to iedomo, mayoinagara kotae o sagasu ningen no itonami sono mono wa kaerarenai darō.',
            english: 'No matter how much AI may have evolved, the very human act of searching for answers while hesitating probably cannot be replaced.'
          }
        ],
        questions: [
          {
            question: 'What does the author say is shrinking despite convenience?',
            options: [
              'Time spent thinking deeply on our own',
              'The number of smartphones',
              'The speed of searching information'
            ],
            answer: 'Time spent thinking deeply on our own'
          },
          {
            question: 'Which pattern does the author use to say "no matter how much AI has evolved"?',
            options: [
              '〜といえども',
              '〜であれ',
              '〜ばかりか'
            ],
            answer: '〜といえども'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Choosing the Right Concession',
        instructions: 'Select the pattern that best matches the grammar and tone of each sentence.',
        exercises: [
          {
            prompt: 'Use a question word + noun ("whatever the reason may be").',
            sentenceWithBlank: 'いかなる理由＿＿＿＿、約束を破るのはよくない。',
            options: ['であれ', 'とはいえ', 'といえども', 'ばかりか'],
            answer: 'であれ',
            explanation: 'いかなる理由であれ ("whatever the reason") is a classic formal pairing with であれ.'
          },
          {
            prompt: 'Cover two opposite possibilities ("whether you succeed or fail...").',
            sentenceWithBlank: '成功する＿＿＿＿失敗する＿＿＿＿、挑戦することに意味がある。',
            options: ['にせよ / にせよ', 'とはいえ / とはいえ', 'であれ / とはいえ', 'といえども / にせよ'],
            answer: 'にせよ / にせよ',
            explanation: '〜にせよ〜にせよ attaches smoothly to plain verbs like 成功する and 失敗する.'
          },
          {
            prompt: 'Acknowledge a fact ("Although it’s a small town, it has a rich history").',
            sentenceWithBlank: '小さな町＿＿＿＿、豊かな歴史を持っている。',
            options: ['とはいえ', 'であれ', 'にせよ', 'ばかりに'],
            answer: 'とはいえ',
            explanation: '小さな町とはいえ gently concedes "although it is a small town" before praising its history.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Sentence: N1 Concessions',
        instructions: 'Arrange the tiles into a natural N1 sentence.',
        exercises: [
          {
            englishPrompt: 'Even a professional can make mistakes sometimes.',
            tiles: ['プロ', '間違える', 'といえども、', 'こともある。', '時には'],
            correctSentence: 'プロ といえども、 時には 間違える こともある。',
            romaji: 'Puro to iedomo, toki ni wa machigaeru koto mo aru.',
            explanation: 'プロといえども ("even a professional") sets up the humble truth 時には間違えることもある.'
          },
          {
            englishPrompt: 'Whether it is expensive or cheap, I will buy it if I like it.',
            tiles: ['高価', '気に入れば', 'にせよ、', '安価にせよ', '買うつもりだ。'],
            correctSentence: '高価 にせよ、 安価にせよ 気に入れば 買うつもりだ。',
            romaji: 'Kōka ni seyo, anka ni seyo kiniireba kau tsumori da.',
            explanation: '高価にせよ、安価にせよ ("whether expensive or cheap") precedes 気に入れば買うつもりだ.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which pattern pairs best with question words like 誰, 何, and どんな to mean "whoever / whatever"?',
        audioText: '誰であれ',
        options: [
          { label: '〜であれ', isCorrect: true },
          { label: '〜とはいえ', isCorrect: false },
          { label: '〜てやまない', isCorrect: false }
        ],
        gentleTip: '誰であれ, 何であれ, どんな理由であれ are all super common N1 combinations!'
      },
      {
        prompt: 'How do you say "whether we go or stay" using 〜にせよ?',
        audioText: '行くにせよ行かないにせよ',
        options: [
          { label: '行くにせよ行かないにせよ', isCorrect: true },
          { label: '行くとはいえ行かないとはいえ', isCorrect: false },
          { label: '行くであれ行かないであれ', isCorrect: false }
        ],
        gentleTip: '〜にせよ〜にせよ attaches directly to plain-form verbs.'
      },
      {
        prompt: 'Which phrase sounds most dramatic and literary when referring to a king, master, or expert?',
        audioText: '〜といえども',
        options: [
          { label: '〜といえども', isCorrect: true },
          { label: '〜ばかりか', isCorrect: false },
          { label: '〜しかない', isCorrect: false }
        ],
        gentleTip: '〜といえども emphasizes "even someone as great as..."'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 210: N1 Mastery: High-Level Reasoning
  // =========================================================================
  {
    id: 'ch-210',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 210,
    title: 'N1 Mastery: High-Level Reasoning',
    subtitle: 'Elevate your "because" beyond から and ので with 〜ゆえに, 〜からには, 〜ともなると, and 〜とあって.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Four Sophisticated Ways to Say "Because"',
        body: [
          'In everyday Japanese, から and ので handle almost every "because." But when you read N1 essays, news reports, or speeches, you will notice four specialized reasoning bridges that do much more than just link cause and effect.',
          'First, 〜ゆえに is the poetic, formal cousin of "because" or "therefore." You often see it in sentences like "Precisely because I love you..." or "Due to its rarity, this gem is priceless."',
          'Second, 〜からには says "now that you have decided/started A, you obviously MUST do B!"—carrying strong determination or responsibility. Third, 〜ともなると means "once someone reaches a high level or special stage like A, naturally B happens" (for example, "Once you become a captain..."). And fourth, 〜とあって is a journalist’s favorite: "because of the special/exciting situation A, naturally B happened" (like a store opening with a huge line!).'
        ],
        comparison: {
          leftLabel: 'Literary Cause (〜ゆえに)',
          leftText: '若さゆえに、無謀な挑戦をしてしまった。(Precisely because of youth, I took a reckless challenge.)',
          rightLabel: 'Special Situation (〜とあって)',
          rightText: '人気歌手の最後の公演とあって、会場は満員だった。(Because it was the popular singer’s final concert, the venue was packed.)'
        },
        takeaway: 'Use 〜ゆえに for formal/literary "because of," 〜からには for "now that A, you must B," 〜ともなると for "once you reach level A," and 〜とあって for "because of the special occasion A."'
      },
      {
        kind: 'items',
        heading: 'The Four N1 Reasoning Connectors',
        intro: 'Notice the special flavor each connector adds to the second half of the sentence!',
        itemType: 'vocab',
        items: [
          {
            id: 'v5p2-210-1',
            japanese: '〜ゆえ（に）',
            romaji: '~ yue (ni)',
            english: 'because of ~; due to ~ (formal/literary)',
            whyAndHow: 'Attaches to nouns (often without の, e.g., 若さゆえに) or plain verbs/adjectives. Sounds dignified, philosophical, or emotional.'
          },
          {
            id: 'v5p2-210-2',
            japanese: '〜からには',
            romaji: '~ kara ni wa',
            english: 'now that ~; since ~ (so I must/should)',
            whyAndHow: 'Attaches to plain verbs (often past 〜たからには) or nouns (であるからには). The second half always shows strong will, duty, or advice (〜つもりだ, 〜べきだ, 〜なければならない).'
          },
          {
            id: 'v5p2-210-3',
            japanese: '〜ともなると / 〜ともなれば',
            romaji: '~ to mo naru to / ~ to mo nareba',
            english: 'once it becomes ~; at the level of ~',
            whyAndHow: 'Attaches to nouns (like 三月ともなると, 社長ともなると). Highlights how things change noticeably once a high rank, age, or season arrives.'
          },
          {
            id: 'v5p2-210-4',
            japanese: '〜とあって',
            romaji: '~ to atte',
            english: 'because of the special fact/event that ~',
            whyAndHow: 'Attaches to plain clauses or nouns. Explains why a crowd gathered, why people got excited, or why something unusual happened—never used for personal excuses!'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Matching Cause to the Right Ending',
        formula: '[Cause] + ゆえに / からには / ともなると / とあって + [Fitting Result]',
        formulaMeaning: 'Each reasoning connector predicts a specific kind of ending.',
        whyItWorks: 'Check the ending of the sentence! 〜からには demands determination or duty (〜べきだ, 〜よう), 〜ともなると describes an expected change at a high stage, and 〜とあって describes an objective, observable scene.',
        examples: [
          {
            japanese: '経験が浅いゆえに、判断を誤ることがある。',
            romaji: 'Keiken ga asai yue ni, handan o ayamaru koto ga aru.',
            english: 'Due to shallow experience, one sometimes misjudges.',
            breakdown: '浅い (plain adjective) + ゆえに → formal, reflective cause.'
          },
          {
            japanese: '引き受けたからには、最後まで責任を持ってやり遂げたい。',
            romaji: 'Hikiuketa kara ni wa, saigo made sekinin o motte yaritogetai.',
            english: 'Now that I have taken it on, I want to see it through responsibly to the end.',
            breakdown: '引き受けた + からには → pairs with やり遂げたい (strong resolve).'
          },
          {
            japanese: 'オリンピックの決勝ともなると、緊張感も並大抵ではない。',
            romaji: 'Orinpikku no kesshō to mo naru to, kinchōkan mo namitaitei de wa nai.',
            english: 'Once it’s the Olympic finals, the tension is no ordinary thing.',
            breakdown: '決勝 (high-stakes stage) + ともなると → natural consequence.'
          },
          {
            japanese: '半額セールとあって、朝から大勢の客が詰めかけた。',
            romaji: 'Hangaku sēru to atte, asa kara ōzei no kyaku ga tsumekaketa.',
            english: 'Because it was a half-price sale, huge crowds packed in from the morning.',
            breakdown: '半額セール (special event) + とあって → observable crowd reaction.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Why 〜とあって Sounds Like a News Anchor',
        tipTitle: 'Spot the Objective Reporter Rule',
        body: [
          'If you turn on NHK evening news, you will hear 〜とあって almost every week! "Because it’s the first sunny weekend in a month, parks were crowded..." or "Because it’s a limited-edition sweet, fans lined up..."',
          'Why? Because 〜とあって reports a special circumstance from an objective, camera-lens perspective. That is also why you should NOT use 〜とあって for your own personal excuse, like "Because I had a stomachache, I stayed home." Keep 〜とあって for special events, rare moments, and public excitement!'
        ],
        commonMistake: {
          wrong: '昨日、寝坊したとあって、学校に遅刻しました。',
          right: '昨日、寝坊したせいで、学校に遅刻しました。',
          why: 'Oversleeping is a personal mistake, not a special public event! Use 〜せいで or 〜ので for personal excuses.'
        }
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Pick the Exact Reasoning Bridge',
        instructions: 'Look at the ending of each sentence to find the connector that fits.',
        exercises: [
          {
            prompt: 'Strong personal resolve after starting something.',
            sentenceWithBlank: '日本へ留学に来た＿＿＿＿、日本語を完璧にマスターしたい。',
            options: ['からには', 'とあって', 'ともなると', 'ゆえに'],
            answer: 'からには',
            explanation: 'マスターしたい shows strong personal resolve, which pairs naturally with 〜からには ("now that I came to study abroad...").'
          },
          {
            prompt: 'A special one-day event drawing a big crowd.',
            sentenceWithBlank: '入場無料＿＿＿＿、美術館の前には長い列ができていた。',
            options: ['とあって', 'からには', 'ともなると', 'ばかりに'],
            answer: 'とあって',
            explanation: 'Free admission is a special public draw, so 〜とあって explains the long line.'
          },
          {
            prompt: 'Reaching a major milestone or age.',
            sentenceWithBlank: 'ゴールデンウィーク＿＿＿＿、どこの観光地も混み合う。',
            options: ['ともなると', 'からには', 'ゆえに', 'とあって'],
            answer: 'ともなると',
            explanation: 'Once Golden Week arrives (a major holiday season), tourist spots naturally get crowded: 〜ともなると.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Sentence: N1 Reasoning',
        instructions: 'Arrange the tiles to form an accurate N1 sentence.',
        exercises: [
          {
            englishPrompt: 'Now that I promised, I must keep it.',
            tiles: ['約束', 'からには、', '守らなければ', 'した', 'ならない。'],
            correctSentence: '約束 した からには、 守らなければ ならない。',
            romaji: 'Yakusoku shita kara ni wa, mamoranakereba naranai.',
            explanation: '約束したからには ("now that I made a promise") leads into 守らなければならない ("I must keep it").'
          },
          {
            englishPrompt: 'Once you become a manager, your responsibilities increase.',
            tiles: ['部長', '責任も', 'ともなると、', '重くなる。', 'やはり'],
            correctSentence: '部長 ともなると、 やはり 責任も 重くなる。',
            romaji: 'Buchō to mo naru to, yahari sekinin mo omoku naru.',
            explanation: '部長ともなると ("once you become a department head") pairs with やはり責任も重くなる.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which ending CANNOT follow 〜からには?',
        audioText: 'からには',
        options: [
          { label: '〜てしまった (an accidental regret in the past)', isCorrect: true },
          { label: '〜べきだ (should do)', isCorrect: false },
          { label: '〜つもりだ (intend to do)', isCorrect: false }
        ],
        gentleTip: '〜からには expresses determination, duty, or advice looking forward—never an accidental past event!'
      },
      {
        prompt: 'Which connector is best for reporting why a crowd gathered at a rare fireworks festival?',
        audioText: 'とあって',
        options: [
          { label: '〜とあって', isCorrect: true },
          { label: '〜からには', isCorrect: false },
          { label: '〜ゆえに', isCorrect: false }
        ],
        gentleTip: '〜とあって is the classic news-report connector for special events and public reactions.'
      },
      {
        prompt: 'What does 「美しさゆえに」 mean?',
        audioText: '美しさゆえに',
        options: [
          { label: 'because of its beauty', isCorrect: true },
          { label: 'even though it is beautiful', isCorrect: false },
          { label: 'once it becomes beautiful', isCorrect: false }
        ],
        gentleTip: '〜ゆえに is a formal, poetic way to say "because of ~."'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 211: N1 Mastery: Boundaries & Extremes
  // =========================================================================
  {
    id: 'ch-211',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 211,
    title: 'N1 Mastery: Boundaries & Extremes',
    subtitle: 'Express the peak of emotion, endurance, and final limits with 〜極まる, 〜の至り, 〜に耐える, and 〜を限りに.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Reaching the Edge of the Map',
        body: [
          'How do you say in Japanese that something is not just rude, but "utterly rude"? Or not just an honor, but "the greatest honor of my life"? At the N1 level, Japanese uses crisp boundary-and-extreme expressions that take an idea all the way to 100%.',
          '〜極まる (and 〜極まりない) means "extremely ~" or "utterly ~," usually for strong judgments like 失礼極まる (utterly rude) or 危険極まりない (extremely dangerous). Meanwhile, 〜の至り is the warm, dignified cousin used in formal greetings: 光栄の至りです ("It is the height of honor") or 感謝の至りです ("I am deeply grateful").',
          'We also have two boundary markers: 〜に耐える means "worthy of ~ / able to withstand ~" (like a performance worth watching, or a building that can withstand earthquakes), while 〜を限りに marks a crisp final deadline—saying "starting/ending with today as the absolute last day!"'
        ],
        comparison: {
          leftLabel: 'Peak Emotion / Judgment (〜極まる / 〜の至り)',
          leftText: 'このたびの受賞は光栄の至りです。(Receiving this award is the height of honor.)',
          rightLabel: 'Final Boundary (〜を限りに)',
          rightText: '本日を限りに、この店は閉店いたします。(As of today [the final day], this store will close.)'
        },
        takeaway: 'Use 〜極まる/極まりない for "utterly ~," 〜の至り for formal "height of honor/gratitude," 〜に耐える for "worth ~ing / able to endure ~," and 〜を限りに for "with [date] as the final limit."'
      },
      {
        kind: 'items',
        heading: 'Four High-Impact Extreme & Limit Expressions',
        intro: 'Notice which nouns each pattern loves to pair with—learning them as set phrases makes N1 reading effortless.',
        itemType: 'vocab',
        items: [
          {
            id: 'v5p2-211-1',
            japanese: '〜極まる / 〜極まりない',
            romaji: '~ kiwamaru / ~ kiwamarinai',
            english: 'extremely ~; utterly ~ (to the extreme)',
            whyAndHow: 'Attaches to な-adjective stems (失礼極まる, 危険極まりない, 退屈極まりない). Very dramatic and strong.'
          },
          {
            id: 'v5p2-211-2',
            japanese: '〜の至り',
            romaji: '~ no itari',
            english: 'the height of ~; utmost ~',
            whyAndHow: 'Attaches to nouns of emotion or honor: 光栄の至り (utmost honor), 恐縮の至り (deeply humbled/sorry), 赤面の至り (deeply embarrassed).'
          },
          {
            id: 'v5p2-211-3',
            japanese: '〜に耐える / 〜に堪えない',
            romaji: '~ ni taeru / ~ ni taenai',
            english: 'worthy of ~; able to withstand ~ / unbearable ~',
            whyAndHow: 'With 鑑賞に耐える (worth appreciating) or 地震に耐える (withstand earthquakes). In negative 〜に堪えない, it means "unbearably ~" (同情に堪えない = deeply pitiful).'
          },
          {
            id: 'v5p2-211-4',
            japanese: '〜を限りに',
            romaji: '~ o kagiri ni',
            english: 'with ~ as the last; ending on ~',
            whyAndHow: 'Attaches to time nouns like 今日を限りに, 今月を限りに, or 力 (力を限りに = with all one’s might!).'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Using Extremes & Boundaries Naturally',
        formula: '[な-adj stem] + 極まる  |  [Emotion Noun] + の至り  |  [Time/Force] + を限りに',
        formulaMeaning: 'Push an adjective, formal feeling, or deadline to its absolute limit.',
        whyItWorks: 'Notice the two meanings of 〜を限りに! With a time word (今日を限りに), it means "today is the very last day." With a power word (声を限りに, 力を限りに), it means "using all the voice/strength one has!"',
        examples: [
          {
            japanese: '許可なく他人の写真を撮るのは失礼極まりない行為だ。',
            romaji: 'Kyoka naku tanin no shashin o toru no wa shitsurei kiwamarinai kōi da.',
            english: 'Taking photos of others without permission is an utterly rude act.',
            breakdown: '失礼 (な-adj stem) + 極まりない → modifies 行為.'
          },
          {
            japanese: 'このような素晴らしい賞をいただき、光栄の至りです。',
            romaji: 'Kono yō na subarashii shō o itadaki, kōei no itari desu.',
            english: 'Receiving such a wonderful award is the greatest honor.',
            breakdown: '光栄 (honor) + の至りです → classic formal speech phrase.'
          },
          {
            japanese: '彼女の演奏は、プロの鑑賞に十分耐えるレベルだ。',
            romaji: 'Kanojo no ensō wa, puro no kanshō ni jūbun taeru reberu da.',
            english: 'Her performance is at a level well worthy of professional appreciation.',
            breakdown: '鑑賞 (appreciation) + に耐える → high praise.'
          },
          {
            japanese: '今月末を限りに、長年勤めた会社を退職することになった。',
            romaji: 'Kongetsumatsu o kagiri ni, naganen tsutometa kaisha o taishoku suru koto ni natta.',
            english: 'As of the end of this month, I will retire from the company I worked at for many years.',
            breakdown: '今月末 (time limit) + を限りに → final day.'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'At an Awards Ceremony',
        setting: 'A veteran craftsman, Mr. Mori, gives a brief speech after receiving a lifetime achievement award.',
        lines: [
          {
            speaker: 'MC',
            japanese: '森様、長年のご功績、誠に敬服の至りでございます。',
            romaji: 'Mori-sama, naganen no gokōseki, makoto ni keifuku no itari de gozaimasu.',
            english: 'Mr. Mori, we have the utmost admiration for your many years of achievement.'
          },
          {
            speaker: 'Mori',
            japanese: 'ありがとうございます。このような場に招かれ、光栄の至りです。',
            romaji: 'Arigatō gozaimasu. Kono yō na ba ni manekare, kōei no itari desu.',
            english: 'Thank you. Being invited to an occasion like this is the height of honor.'
          },
          {
            speaker: 'Mori',
            japanese: '実は今年を限りに工房を若い世代に譲りますが、力を限りに応援していくつもりです。',
            romaji: 'Jitsu wa kotoshi o kagiri ni kōbō o wakai sedai ni yuzurimasu ga, chikara o kagiri ni ōen shite iku tsumori desu.',
            english: 'Actually, with this year as my last, I am handing the workshop over to the younger generation, though I intend to support them with all my might.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Peaks, Worth, and Final Limits',
        instructions: 'Choose the expression that best completes each N1 sentence.',
        exercises: [
          {
            prompt: 'Express deep embarrassment ("the height of embarrassment").',
            sentenceWithBlank: '人前で名前を間違えるとは、赤面＿＿＿＿だ。',
            options: ['の至り', '極まる', 'を限りに', 'に耐える'],
            answer: 'の至り',
            explanation: '赤面の至り ("the height of blushing/embarrassment") is a classic set phrase with 〜の至り.'
          },
          {
            prompt: 'Describe something extremely dangerous.',
            sentenceWithBlank: '夜間の無灯火運転は、危険＿＿＿＿行為である。',
            options: ['極まりない', 'の至り', 'を限りに', 'に耐えない'],
            answer: '極まりない',
            explanation: '危険 (な-adj stem) + 極まりない means "utterly dangerous."'
          },
          {
            prompt: 'Shout with all one’s voice ("using all the voice one has").',
            sentenceWithBlank: '迷子になった子どもが、声＿＿＿＿母の名前を叫んだ。',
            options: ['を限りに', 'の至りに', '極まりなく', 'に耐えて'],
            answer: 'を限りに',
            explanation: '声を限りに means "at the top of one’s lungs / with all one’s voice."'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Sentence: Boundaries & Extremes',
        instructions: 'Arrange the tiles to form a polished N1 sentence.',
        exercises: [
          {
            englishPrompt: 'As of today, this historic bridge will be closed.',
            tiles: ['本日', '歴史ある', 'を限りに、', '橋は', '閉鎖される。'],
            correctSentence: '本日 を限りに、 歴史ある 橋は 閉鎖される。',
            romaji: 'Honjitsu o kagiri ni, rekishi aru hashi wa heisa sareru.',
            explanation: '本日を限りに ("with today as the last day") sets the deadline for 歴史ある橋は閉鎖される.'
          },
          {
            englishPrompt: 'Being praised by everyone like this is the greatest honor.',
            tiles: ['皆様に', 'いただき、', 'お褒め', '光栄の', '至りです。'],
            correctSentence: '皆様に お褒め いただき、 光栄の 至りです。',
            romaji: 'Minasama ni o-home itadaki, kōei no itari desu.',
            explanation: '皆様にお褒めいただき ("receiving your kind praise") leads into 光栄の至りです.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What does 「今日を限りに」 mean?',
        audioText: '今日を限りに',
        options: [
          { label: 'With today as the very last day', isCorrect: true },
          { label: 'Only today is free', isCorrect: false },
          { label: 'Every single day from today', isCorrect: false }
        ],
        gentleTip: '〜を限りに marks the final boundary of a time period (or the maximum limit of effort like 声を限りに).'
      },
      {
        prompt: 'Which expression is polite and humble in an acceptance speech?',
        audioText: '光栄の至りです',
        options: [
          { label: '光栄の至りです', sublabel: 'It is the utmost honor', isCorrect: true },
          { label: '光栄極まりないです', sublabel: 'Too dramatic/unnatural for praise', isCorrect: false },
          { label: '光栄に耐えません', sublabel: 'Wrong meaning', isCorrect: false }
        ],
        gentleTip: '光栄の至りです is the gold-standard formal phrase for expressing honor.'
      },
      {
        prompt: 'What does 「批判に耐える研究」 mean?',
        audioText: '批判に耐える研究',
        options: [
          { label: 'Research that can withstand criticism', isCorrect: true },
          { label: 'Research that hates criticism', isCorrect: false },
          { label: 'Research that ended due to criticism', isCorrect: false }
        ],
        gentleTip: '〜に耐える means "able to withstand ~" or "worthy of ~."'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 212: N1 Kanji & Formal Vocabulary 1: Law, Policy & Economics
  // =========================================================================
  {
    id: 'ch-212',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 212,
    title: 'N1 Kanji & Formal Vocabulary 1: Law, Policy & Economics',
    subtitle: 'Read Japanese newspapers with confidence by mastering 法律, 憲法, 条約, 政策, 財政, 景気, 雇用, and 格差.',
    tag: 'Kanji',
    pages: [
      {
        kind: 'concept',
        heading: 'Cracking Open the Newspaper Front Page',
        body: [
          'Have you ever glanced at a Japanese newspaper or NHK news headline and felt like every word was a wall of two-kanji blocks? Those blocks are actually your best friends! Once you know just eight core N1 words from law, policy, and economics, entire editorials suddenly open up like a clear window.',
          'Notice how Japanese builds these formal words out of meaningful pairs. For example, 法律 (law) combines 法 (law/rule) + 律 (regulation), while 憲法 (constitution) uses 憲 (highest fundamental rule) + 法. And in economics, 財政 (public finance) pairs 財 (wealth/money) + 政 (government), showing right in the kanji that it means "government money!"',
          'In this chapter, we will unpack eight powerhouse kanji compounds, see how they appear in real headlines, and practice using them smoothly in context.'
        ],
        comparison: {
          leftLabel: 'Everyday Words',
          leftText: '国のルール・お金の調子・仕事・ちがい (Rules of the country, money mood, jobs, difference)',
          rightLabel: 'Newspaper / N1 Kanji',
          rightText: '憲法・景気・雇用・格差 (Constitution, economic climate, employment, disparity)'
        },
        takeaway: 'Two-kanji compounds pack big civic and economic ideas into compact bricks—reading each kanji’s core meaning helps you decode new headlines on sight.'
      },
      {
        kind: 'items',
        heading: 'Eight Essential Law, Policy & Economics Words',
        intro: 'Study the reading, meaning, and kanji logic behind each of these eight front-page words.',
        itemType: 'kanji',
        items: [
          {
            id: 'v5p2-212-1',
            japanese: '法律 (ほうりつ)',
            romaji: 'hōritsu',
            english: 'law; statute',
            whyAndHow: '法 (law) + 律 (rule). Common collocations: 法律を守る (obey the law), 法律を改正する (revise a law).'
          },
          {
            id: 'v5p2-212-2',
            japanese: '憲法 (けんぽう)',
            romaji: 'kenpō',
            english: 'constitution (supreme law of a nation)',
            whyAndHow: '憲 (fundamental law) + 法 (law). Higher than ordinary 法律—it sets the basic rights and structure of the country.'
          },
          {
            id: 'v5p2-212-3',
            japanese: '条約 (じょうやく)',
            romaji: 'jōyaku',
            english: 'treaty; international pact',
            whyAndHow: '条 (clause/article) + 約 (promise/agreement). Used for agreements between countries: 条約を結ぶ (conclude a treaty).'
          },
          {
            id: 'v5p2-212-4',
            japanese: '政策 (せいさく)',
            romaji: 'seisaku',
            english: 'policy; political measure',
            whyAndHow: '政 (politics/governance) + 策 (plan/measure). E.g., 少子化対策の政策 (policies to address the declining birthrate).'
          },
          {
            id: 'v5p2-212-5',
            japanese: '財政 (ざいせい)',
            romaji: 'zaisei',
            english: 'public finance; government budget',
            whyAndHow: '財 (wealth/assets) + 政 (governance). Refers to how a government collects taxes and spends money.'
          },
          {
            id: 'v5p2-212-6',
            japanese: '景気 (けいき)',
            romaji: 'keiki',
            english: 'economic conditions; business climate',
            whyAndHow: '景 (scene/outlook) + 気 (mood/energy). Literally the "mood of the economy": 景気がいい (economy is booming), 不景気 (recession).'
          },
          {
            id: 'v5p2-212-7',
            japanese: '雇用 (こよう)',
            romaji: 'koyō',
            english: 'employment; hiring',
            whyAndHow: '雇 (hire) + 用 (use). Formal word for jobs and hiring: 雇用を生み出す (create jobs), 終身雇用 (lifetime employment).'
          },
          {
            id: 'v5p2-212-8',
            japanese: '格差 (かくさ)',
            romaji: 'kakusa',
            english: 'gap; disparity; inequality',
            whyAndHow: '格 (rank/status) + 差 (difference). Very common in N1 essays: 所得格差 (income gap), 地域格差 (regional gap).'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Natural Collocations in News & Essays',
        formula: '[N1 Noun] + を守る / を結ぶ / が回復する / が広がる',
        formulaMeaning: 'Pair each formal noun with its natural partner verb.',
        whyItWorks: 'Japanese tests love checking whether you know which verb naturally goes with which noun—for example, treaties are "tied" (結ぶ), while economic disparities "widen" (広がる).',
        examples: [
          {
            japanese: '両国は環境保護に関する新たな条約を結んだ。',
            romaji: 'Ryōkoku wa kankyō hogo ni kansuru arata na jōyaku o musunda.',
            english: 'The two countries concluded a new treaty regarding environmental protection.',
            breakdown: '条約 + を結ぶ (to tie/conclude a treaty).'
          },
          {
            japanese: '景気が回復するにつれて、企業の雇用も増え始めた。',
            romaji: 'Keiki ga kaifuku suru ni tsurete, kigyō no koyō mo fuehajimeta.',
            english: 'As the economy recovered, corporate hiring also began to increase.',
            breakdown: '景気が回復する (economy recovers) + 雇用が増える (employment grows).'
          },
          {
            japanese: '都市部と地方の経済格差を縮める政策が求められている。',
            romaji: 'Toshibu to chihō no keizai kakusa o chijimeru seisaku ga motomerarete iru.',
            english: 'Policies to narrow the economic gap between urban and rural areas are needed.',
            breakdown: '格差を縮める (narrow the gap) + 政策 (policy).'
          },
          {
            japanese: '少子高齢化により、国の財政は厳しい状況にある。',
            romaji: 'Shōshi kōreika ni yori, kuni no zaisei wa kibishii jōkyō ni aru.',
            english: 'Due to the declining birthrate and aging population, the nation’s finances are in a tough situation.',
            breakdown: '国の財政 (national finances) + 厳しい状況 (severe situation).'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'News Brief: Balancing Growth and Fairness',
        title: '新しい時代の雇用と政策 (Employment and Policy in a New Era)',
        paragraphs: [
          {
            japanese: '近年、景気の変動が激しくなる中で、安定した雇用をどう守るかが大きな課題となっている。',
            romaji: 'Kinnen, keiki no hendō ga hageshiku naru naka de, antei shita koyō o dō mamoru ka ga ōkina kadai to natte iru.',
            english: 'In recent years, amid fierce fluctuations in economic conditions, how to protect stable employment has become a major issue.'
          },
          {
            japanese: '政府は財政の健全化を進めつつも、所得格差を是正するための新しい政策を打ち出した。',
            romaji: 'Seifu wa zaisei no kenzenka o susumetsutsu mo, shotoku kakusa o zesei suru tame no atarashii seisaku o uchidashita.',
            english: 'While advancing the health of public finances, the government rolled out new policies to correct income inequality.'
          },
          {
            japanese: '憲法が保障する基本的人権を尊重しながら、誰もが安心して働ける社会を目指すことが重要である。',
            romaji: 'Kenpō ga hoshō suru kihonteki jinken o sonchō shinagara, dare mo ga anshin shite hatarakeru shakai o mezasu koto ga jūyō de aru.',
            english: 'While respecting the fundamental human rights guaranteed by the constitution, aiming for a society where anyone can work with peace of mind is essential.'
          }
        ],
        questions: [
          {
            question: 'What is the government trying to correct with its new policies?',
            options: [
              'Income inequality (所得格差)',
              'International treaties (条約)',
              'Constitutional amendments'
            ],
            answer: 'Income inequality (所得格差)'
          },
          {
            question: 'What guarantees fundamental human rights according to the passage?',
            options: [
              'The constitution (憲法)',
              'Economic conditions (景気)',
              'Corporate hiring (雇用)'
            ],
            answer: 'The constitution (憲法)'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Headline Vocabulary',
        instructions: 'Choose the exact kanji compound that fits the meaning and collocation.',
        exercises: [
          {
            prompt: 'Select the word for "treaty" (paired with を結ぶ).',
            sentenceWithBlank: '平和を維持するために、隣国と＿＿＿＿を結んだ。',
            options: ['条約', '憲法', '景気', '格差'],
            answer: '条約',
            explanation: 'Countries conclude a 条約 (treaty) with each other using the verb 結ぶ.'
          },
          {
            prompt: 'Select the word for "economic gap / disparity".',
            sentenceWithBlank: '教育の機会における地域＿＿＿＿をなくすべきだ。',
            options: ['格差', '財政', '雇用', '法律'],
            answer: '格差',
            explanation: '地域格差 means "regional disparity/gap."'
          },
          {
            prompt: 'Select the word for "public finance / government budget".',
            sentenceWithBlank: '税収が減り、自治体の＿＿＿＿が圧迫されている。',
            options: ['財政', '景気', '条約', '憲法'],
            answer: '財政',
            explanation: 'Lower tax revenue puts pressure on local government finances (財政).'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Sentence: Civic & Economic Japanese',
        instructions: 'Arrange the tiles to form a natural news-style sentence.',
        exercises: [
          {
            englishPrompt: 'New policies are needed to improve the economy.',
            tiles: ['景気を', '新たな', '政策が', '回復させるための', '必要だ。'],
            correctSentence: '景気を 回復させるための 新たな 政策が 必要だ。',
            romaji: 'Keiki o kaifuku saseru tame no arata na seisaku ga hitsuyō da.',
            explanation: '景気を回復させるための ("in order to revive the economy") modifies 新たな政策 ("new policies").'
          },
          {
            englishPrompt: 'A new law was enacted to protect employment.',
            tiles: ['雇用を', '新しい', '法律が', '守るために、', '作られた。'],
            correctSentence: '雇用を 守るために、 新しい 法律が 作られた。',
            romaji: 'Koyō o mamoru tame ni, atarashii hōritsu ga tsukurareta.',
            explanation: '雇用を守るために ("to protect employment") explains why 新しい法律が作られた.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What is the reading of 「憲法」 (constitution)?',
        audioText: '憲法',
        options: [
          { label: 'けんぽう (kenpō)', isCorrect: true },
          { label: 'けんほう (kenhō)', isCorrect: false },
          { label: 'かんぽう (kanpō)', isCorrect: false }
        ],
        gentleTip: 'Watch the sound change: 憲 + 法 becomes けんぽう!'
      },
      {
        prompt: 'Which word means "economic climate / business conditions"?',
        audioText: '景気',
        options: [
          { label: '景気 (けいき)', isCorrect: true },
          { label: '財政 (ざいせい)', isCorrect: false },
          { label: '格差 (かくさ)', isCorrect: false }
        ],
        gentleTip: '景気 literally means the "mood/outlook" of the economy.'
      },
      {
        prompt: 'Which verb naturally pairs with 条約 (treaty)?',
        audioText: '条約を結ぶ',
        options: [
          { label: '結ぶ (むすぶ)', isCorrect: true },
          { label: '回復する (かいふくする)', isCorrect: false },
          { label: '縮める (ちぢめる)', isCorrect: false }
        ],
        gentleTip: 'Think of tying two countries together with a promise: 条約を結ぶ.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 213: N1 Kanji & Formal Vocabulary 2: Psychology, Philosophy & Art
  // =========================================================================
  {
    id: 'ch-213',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 213,
    title: 'N1 Kanji & Formal Vocabulary 2: Psychology, Philosophy & Art',
    subtitle: 'Decode N1 essays on human thought and culture with 意識, 価値観, 倫理, 本質, 伝統, 革新, and 象徴.',
    tag: 'Kanji',
    pages: [
      {
        kind: 'concept',
        heading: 'The Language of Ideas, Values, and Beauty',
        body: [
          'If Chapter 212 gave you the keys to the newspaper front page, this chapter hands you the keys to the essay and culture section! JLPT N1 reading passages love exploring big human questions: What is the true essence of art? How do our values change over time? How do we balance tradition with innovation?',
          'To read those essays smoothly, you need seven abstract nouns that appear over and over again: 意識 (consciousness/awareness), 価値観 (sense of values), 倫理 (ethics), 本質 (true essence), 伝統 (tradition), 革新 (innovation), and 象徴 (symbol).',
          'Notice how concrete kanji build these invisible ideas! For instance, 象徴 (symbol) combines 象 (shape/elephant) + 徴 (sign), and 本質 (essence) combines 本 (root) + 質 (quality)—literally the "root quality" of something!'
        ],
        comparison: {
          leftLabel: 'Everyday Description',
          leftText: '大事にしている考え・昔からのやり方・一番大事な中身',
          rightLabel: 'Essay / N1 Kanji',
          rightText: '価値観・伝統・本質 (Values, Tradition, Essence)'
        },
        takeaway: 'These seven abstract nouns let you discuss human psychology, ethics, and culture at a true N1 level.'
      },
      {
        kind: 'items',
        heading: 'Seven Core Abstract & Cultural Words',
        intro: 'Pay attention to the readings (especially 価値観 かちかん and 象徴 しょうちょう) and how each word is used in essays.',
        itemType: 'kanji',
        items: [
          {
            id: 'v5p2-213-1',
            japanese: '意識 (いしき)',
            romaji: 'ishiki',
            english: 'consciousness; awareness',
            whyAndHow: '意 (mind/thought) + 識 (know). Can be a する-verb: 環境問題を意識する (be aware of environmental issues), 意識が高い (highly conscious).'
          },
          {
            id: 'v5p2-213-2',
            japanese: '価値観 (かちかん)',
            romaji: 'kachikan',
            english: 'sense of values; worldview',
            whyAndHow: '価値 (value) + 観 (view). Refers to what a person or culture considers important: 多様な価値観を認める (accept diverse values).'
          },
          {
            id: 'v5p2-213-3',
            japanese: '倫理 (りんり)',
            romaji: 'rinri',
            english: 'ethics; morality',
            whyAndHow: '倫 (human relationships/order) + 理 (reason/principle). Seen in 倫理観 (sense of ethics) and 医療倫理 (medical ethics).'
          },
          {
            id: 'v5p2-213-4',
            japanese: '本質 (ほんしつ)',
            romaji: 'honshitsu',
            english: 'essence; true nature',
            whyAndHow: '本 (root/origin) + 質 (substance/quality). Common phrase: 物事の本質を見抜く (see through to the essence of things).'
          },
          {
            id: 'v5p2-213-5',
            japanese: '伝統 (でんとう)',
            romaji: 'dentō',
            english: 'tradition',
            whyAndHow: '伝 (pass down) + 統 (unite/lineage). Pairs with 守る (preserve) or 受け継ぐ (inherit): 伝統を受け継ぐ.'
          },
          {
            id: 'v5p2-213-6',
            japanese: '革新 (かくしん)',
            romaji: 'kakushin',
            english: 'innovation; reform',
            whyAndHow: '革 (change/renew) + 新 (new). Often contrasted with 伝統: 伝統と革新の調和 (harmony of tradition and innovation).'
          },
          {
            id: 'v5p2-213-7',
            japanese: '象徴 (しょうちょう)',
            romaji: 'shōchō',
            english: 'symbol; emblem',
            whyAndHow: '象 (form) + 徴 (sign). Used for cultural or artistic symbols: 平和の象徴 (symbol of peace), 象徴する (to symbolize).'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'How N1 Writers Pair These Concepts',
        formula: '[Abstract Noun] + を意識する / を見抜く / を受け継ぐ / を象徴する',
        formulaMeaning: 'Link abstract ideas to sharp, idiomatic verbs.',
        whyItWorks: 'Japanese essays rarely use these nouns alone—they almost always appear in pairs like 伝統と革新 or 価値観の多様化 (diversification of values). Recognizing these pairs speeds up your reading dramatically.',
        examples: [
          {
            japanese: '表面だけでなく、問題の本質を見抜くことが大切だ。',
            romaji: 'Hyōmen dake de naku, mondai no honshitsu o minuku koto ga taisetsu da.',
            english: 'It is important to see through to the essence of a problem, not just its surface.',
            breakdown: '本質を見抜く (see through to the essence) contrasts with 表面 (surface).'
          },
          {
            japanese: '古い伝統を守りながらも、新しい革新を取り入れている。',
            romaji: 'Furui dentō o mamorinagara mo, atarashii kakushin o toriirete iru.',
            english: 'While preserving old traditions, they are also incorporating new innovations.',
            breakdown: '伝統を守る (preserve tradition) + 革新を取り入れる (adopt innovation).'
          },
          {
            japanese: '白い鳩は古くから平和の象徴とされてきた。',
            romaji: 'Shiroi hato wa furuku kara heiwa no shōchō to sarete kita.',
            english: 'The white dove has long been regarded as a symbol of peace.',
            breakdown: '平和の象徴 (symbol of peace) + とされてきた (has been regarded as).'
          },
          {
            japanese: '国や世代によって、仕事に対する価値観は大きく異なる。',
            romaji: 'Kuni ya sedai ni yotte, shigoto ni taisuru kachikan wa ōkiku kotonaru.',
            english: 'Depending on the country or generation, values toward work differ greatly.',
            breakdown: '価値観が異なる (values differ).'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Tradition and Innovation in Japanese Craft',
        tipTitle: 'Why 伝統と革新 Appears Everywhere in Japan',
        body: [
          'If you visit a Kyoto pottery studio or a modern Japanese architecture museum, you are almost guaranteed to hear the phrase 伝統と革新 (tradition and innovation).',
          'In Japanese aesthetics, tradition is not a dusty museum piece locked behind glass—it is a living root. Craftspeople honor centuries-old techniques (伝統を受け継ぐ) while boldly experimenting with modern materials and designs (革新に挑む). Understanding this pair helps you immediately grasp the main theme of countless Japanese cultural essays!'
        ],
        commonMistake: {
          wrong: 'このお寺は日本の象徴的な価値観です。',
          right: 'このお寺は日本の伝統を象徴する建物です。',
          why: 'A temple can symbolize (象徴する) tradition, rather than being a "symbolic value."'
        }
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Abstract Ideas in Context',
        instructions: 'Choose the noun that best fits each philosophical or cultural sentence.',
        exercises: [
          {
            prompt: 'Seeing past appearances to the true core ("essence").',
            sentenceWithBlank: '芸術家の仕事は、目に見えない世界の＿＿＿＿を描くことだ。',
            options: ['本質', '倫理', '価値観', '革新'],
            answer: '本質',
            explanation: '本質 means the true essence or core nature of something.'
          },
          {
            prompt: 'Accepting that different people have different priorities ("values").',
            sentenceWithBlank: 'お互いの＿＿＿＿の違いを尊重することが、対話の第一歩だ。',
            options: ['価値観', '象徴', '伝統', '意識'],
            answer: '価値観',
            explanation: '価値観の違い means "differences in values/worldview."'
          },
          {
            prompt: 'Moral principles in scientific research ("ethics").',
            sentenceWithBlank: 'AI技術の発展に伴い、新しい＿＿＿＿のルールが議論されている。',
            options: ['倫理', '伝統', '象徴', '本質'],
            answer: '倫理',
            explanation: '倫理 means ethics—crucial in discussions about AI and technology.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Sentence: Philosophy & Art',
        instructions: 'Arrange the tiles to form a thoughtful N1 sentence.',
        exercises: [
          {
            englishPrompt: 'Cherry blossoms are loved as a symbol of spring.',
            tiles: ['桜は', '愛されて', '春の', '象徴として', 'いる。'],
            correctSentence: '桜は 春の 象徴として 愛されて いる。',
            romaji: 'Sakura wa haru no shōchō to shite aisarete iru.',
            explanation: '春の象徴として ("as a symbol of spring") connects 桜は to 愛されている.'
          },
          {
            englishPrompt: 'Environmental awareness is rising year by year.',
            tiles: ['環境問題への', '年々', '意識が', '高まって', 'いる。'],
            correctSentence: '環境問題への 意識が 年々 高まって いる。',
            romaji: 'Kankyō mondai e no ishiki ga nen-nen takamatte iru.',
            explanation: '環境問題への意識 ("awareness of environmental issues") + 年々高まっている ("is rising year by year").'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What is the correct reading of 「象徴」 (symbol)?',
        audioText: '象徴',
        options: [
          { label: 'しょうちょう (shōchō)', isCorrect: true },
          { label: 'そうちょう (sōchō)', isCorrect: false },
          { label: 'しょうぞう (shōzō)', isCorrect: false }
        ],
        gentleTip: 'Both kanji use ちょう / しょう sounds: しょうちょう!'
      },
      {
        prompt: 'Which word means "true essence / core nature"?',
        audioText: '本質',
        options: [
          { label: '本質 (ほんしつ)', isCorrect: true },
          { label: '伝統 (でんとう)', isCorrect: false },
          { label: '意識 (いしき)', isCorrect: false }
        ],
        gentleTip: '本 (root) + 質 (quality) = 本質 (essence).'
      },
      {
        prompt: 'Which pair is most often contrasted in essays about culture and technology?',
        audioText: '伝統と革新',
        options: [
          { label: '伝統と革新 (tradition and innovation)', isCorrect: true },
          { label: '意識と象徴 (awareness and symbol)', isCorrect: false },
          { label: '倫理と本質 (ethics and essence)', isCorrect: false }
        ],
        gentleTip: '伝統 (passing down the old) and 革新 (making the new) form a classic cultural pair.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 214: N1 Four-Character Idioms (四字熟語) & Classical Proverbs Workshop
  // =========================================================================
  {
    id: 'ch-214',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 214,
    title: 'N1 Four-Character Idioms (四字熟語) & Classical Proverbs Workshop',
    subtitle: 'Unlock compact wisdom in Japanese essays and speech: 一石二鳥, 以心伝心, 温故知新, 自業自得, and classic proverbs.',
    tag: 'Kanji',
    pages: [
      {
        kind: 'concept',
        heading: 'Tiny Four-Kanji Treasure Chests',
        body: [
          'Have you ever wished you could pack a whole story or life lesson into just four kanji? That is exactly what 四字熟語 (yojijukugo)—four-character idioms—do! Instead of explaining "I solved two problems with a single action," you can simply smile and say 一石二鳥 (one stone, two birds).',
          'Japanese speakers use 四字熟語 and short classical proverbs (ことわざ) all the time in speeches, newspaper columns, and even casual jokes. They work like cultural shortcuts: everyone instantly pictures the image and feels the wisdom behind it.',
          'In this workshop, we will unpack the most useful N1 four-character idioms and proverbs, look at how each kanji character contributes to the picture, and practice dropping them into natural sentences.'
        ],
        comparison: {
          leftLabel: 'Long Explanation',
          leftText: '古いことから学んで、新しい知識やアイデアを見つけること。',
          rightLabel: 'Four-Character Idiom (四字熟語)',
          rightText: '温故知新 (おんこちしん — Learning from the past to understand the new)'
        },
        takeaway: 'Four-character idioms (四字熟語) and proverbs compress rich stories into vivid, memorable phrases that add sparkle and depth to your Japanese.'
      },
      {
        kind: 'items',
        heading: 'Six Essential Idioms & Proverbs for N1',
        intro: 'Picture the literal story inside each idiom—it makes remembering both the kanji and the meaning a breeze!',
        itemType: 'kanji',
        items: [
          {
            id: 'v5p2-214-1',
            japanese: '一石二鳥 (いっせきにちょう)',
            romaji: 'isseki nichō',
            english: 'killing two birds with one stone',
            whyAndHow: '一 (one) 石 (stone) 二 (two) 鳥 (birds). Just like English! Used when one effort brings two benefits.'
          },
          {
            id: 'v5p2-214-2',
            japanese: '以心伝心 (いしんでんしん)',
            romaji: 'ishin denshin',
            english: 'heart-to-heart unspoken understanding',
            whyAndHow: '以 (by) 心 (heart) 伝 (transmit) 心 (heart). Communicating deeply without needing to spell everything out in words.'
          },
          {
            id: 'v5p2-214-3',
            japanese: '温故知新 (おんこちしん)',
            romaji: 'onko chishin',
            english: 'learning from the past to gain new wisdom',
            whyAndHow: '温 (warm up/revisit) 故 (old) 知 (know) 新 (new). Studying history or tradition to create fresh ideas today.'
          },
          {
            id: 'v5p2-214-4',
            japanese: '自業自得 (じごうじとく)',
            romaji: 'jigō jitoku',
            english: 'you reap what you sow (usually negative)',
            whyAndHow: '自 (own) 業 (deed) 自 (own) 得 (receive). Used when someone faces the consequences of their own careless actions.'
          },
          {
            id: 'v5p2-214-5',
            japanese: '十人十色 (じゅうにんといろ)',
            romaji: 'jūnin toiro',
            english: 'to each their own (ten people, ten colors)',
            whyAndHow: '十人 (ten people) 十色 (ten colors). Everyone has their own tastes, opinions, and personality.'
          },
          {
            id: 'v5p2-214-6',
            japanese: '猿も木から落ちる (さるもきからおちる)',
            romaji: 'saru mo ki kara ochiru',
            english: 'even monkeys fall from trees (experts make mistakes)',
            whyAndHow: 'A beloved classical proverb reminding us that even the most skilled person slips up sometimes.'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Using Idioms Naturally in Sentences',
        formula: '[Idiom] + だ / な / ということだ / と言う',
        formulaMeaning: 'Drop idioms in as predicates, noun modifiers (with の), or punchy conclusions.',
        whyItWorks: 'Most 四字熟語 act like nouns! You can say 一石二鳥だ ("It’s two birds with one stone"), 十人十色ですね ("Everyone’s different, aren’t they?"), or 自業自得だよ ("You brought it on yourself").',
        examples: [
          {
            japanese: '自転車で通勤すれば、節約にも運動にもなって一石二鳥だ。',
            romaji: 'Jitensha de tsūkin sureba, setsuyaku ni mo undō ni mo natte isseki nichō da.',
            english: 'If you commute by bike, you save money and get exercise—two birds with one stone.',
            breakdown: '一石二鳥だ sums up the double benefit cleanly.'
          },
          {
            japanese: '長年一緒にいる夫婦は、言葉がなくても以心伝心で通じ合う。',
            romaji: 'Naganen issho ni iru fūfu wa, kotoba ga nakute mo ishin denshin de tsūjiau.',
            english: 'Couples who have been together for years understand each other heart-to-heart even without words.',
            breakdown: '以心伝心で ("through unspoken understanding").'
          },
          {
            japanese: '古い建築からヒントを得て新しいデザインを作るのは、まさに温故知新だ。',
            romaji: 'Furui kenchiku kara hinto o ete atarashii dezain o tsukuru no wa, masa ni onko chishin da.',
            english: 'Getting hints from old architecture to create new designs is truly learning from the past to discover the new.',
            breakdown: 'まさに + 温故知新だ ("truly a case of...").'
          },
          {
            japanese: 'いつも寝坊してテストに落ちたのは、自業自得としか言いようがない。',
            romaji: 'Itsumo nebō shite tesuto ni ochita no wa, jigō jitoku to shika iiyō ga nai.',
            english: 'Failing the test after always oversleeping can only be called reaping what you sowed.',
            breakdown: '自業自得 + としか言いようがない.'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Coffee Break Wisdom',
        setting: 'Yuki and Ren are chatting after a cooking class.',
        lines: [
          {
            speaker: 'Yuki',
            japanese: '料理教室、楽しかったね！美味しいものが作れて、友達もできて一石二鳥だったよ。',
            romaji: 'Ryōri kyōshitsu, tanoshikatta ne! Oishii mono ga tsukurete, tomodachi mo dekite isseki nichō datta yo.',
            english: 'Cooking class was fun! We made delicious food and made friends—two birds with one stone!'
          },
          {
            speaker: 'Ren',
            japanese: '本当だね。でも、先生まで塩と砂糖を間違えたのにはびっくりしたよ。',
            romaji: 'Hontō da ne. Demo, sensei made shio to satō o machigaeta no ni wa bikkuri shita yo.',
            english: 'True! Though I was surprised when even the teacher mixed up salt and sugar.'
          },
          {
            speaker: 'Yuki',
            japanese: 'あはは、「猿も木から落ちる」って言うからね。人間らしくて親しみが湧いたよ。',
            romaji: 'Ahaha, "saru mo ki kara ochiru" tte iu kara ne. Ningenrashikute shitashimi ga waita yo.',
            english: 'Haha, well, they say "even monkeys fall from trees." It felt human and made me like her even more.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Match the Idiom to the Situation',
        instructions: 'Select the idiom or proverb that fits the story.',
        exercises: [
          {
            prompt: 'Everyone has different preferences for music and food.',
            sentenceWithBlank: '好きな音楽や食べ物は人それぞれ、まさに＿＿＿＿だ。',
            options: ['十人十色', '一石二鳥', '自業自得', '以心伝心'],
            answer: '十人十色',
            explanation: '十人十色 ("ten people, ten colors") celebrates how everyone has different tastes.'
          },
          {
            prompt: 'Understanding a close friend’s feelings without a single word.',
            sentenceWithBlank: '長い付き合いの親友とは、＿＿＿＿で気持ちが伝わる。',
            options: ['以心伝心', '温故知新', '十人十色', '自業自得'],
            answer: '以心伝心',
            explanation: '以心伝心 means unspoken, heart-to-heart understanding.'
          },
          {
            prompt: 'Facing the consequence of spending all your money carelessly.',
            sentenceWithBlank: '計画を立てずにお金を使って困るのは、＿＿＿＿だ。',
            options: ['自業自得', '温故知新', '一石二鳥', '以心伝心'],
            answer: '自業自得',
            explanation: '自業自得 means you brought the trouble on yourself.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Sentence: Idioms in Action',
        instructions: 'Arrange the tiles to form a natural sentence using an idiom or proverb.',
        exercises: [
          {
            englishPrompt: 'Even a great chef can burn a dish—even monkeys fall from trees.',
            tiles: ['一流の', '失敗する—', '料理人でも', 'まさに', '猿も木から落ちるだ。'],
            correctSentence: '一流の 料理人でも 失敗する— まさに 猿も木から落ちるだ。',
            romaji: 'Ichiryū no ryōrinin de mo shippai suru— masa ni saru mo ki kara ochiru da.',
            explanation: '一流の料理人でも失敗する ("even a top chef fails") sets up まさに猿も木から落ちるだ.'
          },
          {
            englishPrompt: 'Walking to work is healthy and saves train fare—two birds with one stone.',
            tiles: ['徒歩通勤は', '交通費も', '健康にも', '浮いて', '一石二鳥だ。'],
            correctSentence: '徒歩通勤は 健康にも 交通費も 浮いて 一石二鳥だ。',
            romaji: 'Toho tsūkin wa kenkō ni mo kōtsūhi mo uite isseki nichō da.',
            explanation: '健康にも交通費も浮いて ("good for health and saves fare too") leads directly to 一石二鳥だ.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which four-character idiom means "learning from the past to create new wisdom"?',
        audioText: '温故知新',
        options: [
          { label: '温故知新 (おんこちしん)', isCorrect: true },
          { label: '以心伝心 (いしんでんしん)', isCorrect: false },
          { label: '十人十色 (じゅうにんといろ)', isCorrect: false }
        ],
        gentleTip: '温 (revisit) + 故 (old) + 知 (know) + 新 (new) = 温故知新!'
      },
      {
        prompt: 'When someone says 「猿も木から落ちる」, what do they mean?',
        audioText: '猿も木から落ちる',
        options: [
          { label: 'Even experts make mistakes sometimes.', isCorrect: true },
          { label: 'Animals are clumsy in winter.', isCorrect: false },
          { label: 'Never climb trees without help.', isCorrect: false }
        ],
        gentleTip: 'Monkeys are tree-climbing experts, so if even they fall, anyone can slip up!'
      },
      {
        prompt: 'Which idiom is used when someone suffers from their own careless mistake?',
        audioText: '自業自得',
        options: [
          { label: '自業自得 (じごうじとく)', isCorrect: true },
          { label: '一石二鳥 (いっせきにちょう)', isCorrect: false },
          { label: '以心伝心 (いしんでんしん)', isCorrect: false }
        ],
        gentleTip: '自業自得 literally means "own deed, own consequence."'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 215: Reading Japanese Literature & Essays
  // =========================================================================
  {
    id: 'ch-215',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 215,
    title: 'Reading Japanese Literature & Essays',
    subtitle: 'Spot an author’s true stance behind polite hedges, 〜のである, 〜ではないだろうか, and subtle contrast markers.',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'Reading Between the Lines in Japanese Essays',
        body: [
          'When English essays state an opinion, they often plant a flag right at the start: "I strongly believe X is wrong!" Japanese essays and literary pieces work more like a gentle river. An author will often present a common idea first, nod politely to it, and only reveal their true stance in the final sentences!',
          'How do you catch that hidden turn? Watch the sentence endings! When an author uses 〜のである (the formal cousin of 〜んです), they are leaning in to say, "Here is the real reason or deeper truth." When they end with 〜ではないだろうか ("Isn’t it perhaps the case that...?"), they are gently but firmly stating their own thesis!',
          'Also watch for pivot words like しかし (however), ところが (yet unexpectedly), and むしろ (rather). Everything BEFORE しかし is often the setup—the popular opinion the author is about to challenge. Everything AFTER しかし is the author’s actual heart!'
        ],
        comparison: {
          leftLabel: 'Common Opinion (Setup)',
          leftText: '速く歩くことが効率的だと思われがちだ。(People tend to think walking fast is efficient.)',
          rightLabel: 'Author’s True Stance (〜のではないか)',
          rightText: 'しかし、立ち止まる時間こそが必要なのではないだろうか。(However, isn’t it time spent pausing that we truly need?)'
        },
        takeaway: 'In Japanese essays, look past the polite setup: pivot words like しかし・むしろ and endings like 〜のである and 〜ではないだろうか point straight to the author’s core message.'
      },
      {
        kind: 'items',
        heading: 'Five Signal Endings Every N1 Reader Must Spot',
        intro: 'These five sentence endings act like highlighter pens in Japanese essays and literary criticism.',
        itemType: 'vocab',
        items: [
          {
            id: 'v5p2-215-1',
            japanese: '〜のである / 〜のだ',
            romaji: '~ no de aru / ~ no da',
            english: 'the truth is that ~; it is because ~ (author’s explanation)',
            whyAndHow: 'Signals that the writer is explaining the deeper meaning or real cause behind what was just described.'
          },
          {
            id: 'v5p2-215-2',
            japanese: '〜ではないだろうか / 〜のではないか',
            romaji: '~ de wa nai darō ka / ~ no de wa nai ka',
            english: 'isn’t it perhaps that ~? (author’s main opinion!)',
            whyAndHow: 'Looks like a question, but it is actually the most common way Japanese writers state their thesis politely and persuasively.'
          },
          {
            id: 'v5p2-215-3',
            japanese: '〜にほかならない',
            romaji: '~ ni hoka naranai',
            english: 'it is nothing other than ~',
            whyAndHow: 'Strong, confident assertion! Used when the author strips away excuses to name the exact core truth.'
          },
          {
            id: 'v5p2-215-4',
            japanese: '〜とは言い難い',
            romaji: '~ to wa iigatai',
            english: 'it is hard to say that ~ (polite disagreement)',
            whyAndHow: 'A diplomatic way of saying "I don’t think that’s true" without sounding harsh or rude.'
          },
          {
            id: 'v5p2-215-5',
            japanese: 'むしろ〜',
            romaji: 'mushiro ~',
            english: 'rather ~; on the contrary ~',
            whyAndHow: 'Usually appears after rejecting A, pointing directly to what the author prefers or believes instead.'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Close Reading: A Literary Essay on Silence',
        title: '沈黙の豊かさ (The Richness of Silence)',
        paragraphs: [
          {
            japanese: '現代社会では、言葉で素早く自分の意見を伝える能力が高く評価されがちである。',
            romaji: 'Gendai shakai de wa, kotoba de subayaku jibun no iken o tsutaeru nōryoku ga takaku hyōka saregachi de aru.',
            english: 'In modern society, the ability to convey one’s opinions quickly with words tends to be highly valued.'
          },
          {
            japanese: 'しかし、すぐに言葉にできない迷いや沈黙が、無意味だとは言い難い。',
            romaji: 'Shikashi, sugu ni kotoba ni dekinai mayoi ya chinmoku ga, muimi da to wa iigatai.',
            english: 'However, it is hard to say that hesitation or silence that cannot immediately be put into words is meaningless.'
          },
          {
            japanese: 'むしろ、言葉にならない時間を抱えながら相手の話に耳を傾けることこそ、深い理解への第一歩なのである。',
            romaji: 'Mushiro, kotoba ni naranai jikan o kakaenagara aite no hanashi ni mimi o katamukeru koto koso, fukai rikai e no daiippo na no de aru.',
            english: 'Rather, listening attentively to the other person while holding onto moments that have not yet become words is the very first step toward deep understanding.'
          },
          {
            japanese: '私たちが本当に失いつつあるのは、この「待つ力」なのではないだろうか。',
            romaji: 'Watashitachi ga hontō ni ushinaitsutsu aru no wa, kono "matsu chikara" na no de wa nai darō ka.',
            english: 'Isn’t what we are truly losing this very "power to wait"?'
          }
        ],
        questions: [
          {
            question: 'What is the author’s true view of silence and hesitation?',
            options: [
              'They are valuable and part of deep understanding.',
              'They are a sign of weak communication skills.',
              'They should be avoided in modern society.'
            ],
            answer: 'They are valuable and part of deep understanding.'
          },
          {
            question: 'Which sentence contains the author’s final thesis question?',
            options: [
              'The final sentence ending in 〜なのではないだろうか',
              'The first sentence ending in 〜されがちである',
              'The second sentence ending in 〜とは言い難い'
            ],
            answer: 'The final sentence ending in 〜なのではないだろうか'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'The "Soft Landing" of Japanese Persuasion',
        tipTitle: 'Why 〜ではないだろうか Means "I Strongly Believe"',
        body: [
          'New N1 readers sometimes get tricked by 〜ではないだろうか! Because it ends with か and includes だろう ("probably"), it looks like the author is unsure or just guessing.',
          'In Japanese academic and literary writing, the exact opposite is true. Ending with 〜ではないだろうか invites the reader to nod along ("Don’t you agree?"). Whenever an N1 exam asks "What is the author’s main claim?", scan the final paragraph for 〜ではないだろうか, 〜のである, or 〜べきだ!'
        ],
        commonMistake: {
          wrong: '筆者は「待つ力」について自信がないと言っている。',
          right: '筆者は「待つ力」が大切だと主張している。',
          why: '〜ではないだろうか is a polite rhetorical assertion, not a lack of confidence!'
        }
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Decoding Essay Endings',
        instructions: 'Choose the signal expression that matches the author’s intended tone.',
        exercises: [
          {
            prompt: 'Polite disagreement ("it is hard to say it’s a complete success").',
            sentenceWithBlank: '利用者が減っている現状を見ると、この計画が成功した＿＿＿＿。',
            options: ['とは言い難い', 'にほかならない', 'のではないだろうか', 'のである'],
            answer: 'とは言い難い',
            explanation: 'Since users are decreasing, the author politely disagrees that the plan succeeded: 成功したとは言い難い.'
          },
          {
            prompt: 'Strong assertion ("it is nothing other than effort").',
            sentenceWithBlank: '彼が優勝できたのは、毎日の地道な努力の結果＿＿＿＿。',
            options: ['にほかならない', 'とは言い難い', 'がちである', 'かもしれない'],
            answer: 'にほかならない',
            explanation: '〜にほかならない strongly identifies daily effort as the exact reason for victory.'
          },
          {
            prompt: 'Author’s thesis posed as a gentle rhetorical question.',
            sentenceWithBlank: '便利さよりも、心のゆとりを大切にすべき＿＿＿＿。',
            options: ['のではないだろうか', 'とは言い難い', 'にすぎない', 'わけがない'],
            answer: 'のではないだろうか',
            explanation: '〜のではないだろうか invites the reader to agree with the author’s main recommendation.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Sentence: Essay Tone',
        instructions: 'Arrange the tiles to form a polished literary thesis sentence.',
        exercises: [
          {
            englishPrompt: 'Rather, it is small daily discoveries that enrich our lives.',
            tiles: ['むしろ、', '生活を', '日々の小さな発見こそが', '豊かにする', 'のである。'],
            correctSentence: 'むしろ、 日々の小さな発見こそが 生活を 豊かにする のである。',
            romaji: 'Mushiro, hibi no chiisana hakken koso ga seikatsu o yutaka ni suru no de aru.',
            explanation: 'むしろ ("rather") opens the author’s true point, reinforced by こそが and のである.'
          },
          {
            englishPrompt: 'Isn’t true freedom built upon responsibility?',
            tiles: ['本当の自由とは、', '成り立つ', '責任の上に', 'ものでは', 'ないだろうか。'],
            correctSentence: '本当の自由とは、 責任の上に 成り立つ ものでは ないだろうか。',
            romaji: 'Hontō no jiyū to wa, sekinin no ue ni naritatsu mono de wa nai darō ka.',
            explanation: '本当の自由とは ("true freedom") is defined by 責任の上に成り立つものではないだろうか.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'In a Japanese essay, what does 「〜ではないだろうか」 usually signal?',
        audioText: '〜ではないだろうか',
        options: [
          { label: 'The author’s main opinion or thesis stated politely', isCorrect: true },
          { label: 'A total guess that the author doesn’t care about', isCorrect: false },
          { label: 'A direct quote from someone else', isCorrect: false }
        ],
        gentleTip: 'Treat 〜ではないだろうか as a polite, persuasive way of saying "I believe..."'
      },
      {
        prompt: 'What does 「〜にほかならない」 mean?',
        audioText: '〜にほかならない',
        options: [
          { label: 'It is nothing other than ~', isCorrect: true },
          { label: 'It is hard to say that ~', isCorrect: false },
          { label: 'It is slightly different from ~', isCorrect: false }
        ],
        gentleTip: '〜にほかならない is a strong, confident way to pinpoint the exact truth.'
      },
      {
        prompt: 'Where does the author’s real opinion usually appear relative to 「しかし」?',
        audioText: 'しかし',
        options: [
          { label: 'After しかし', isCorrect: true },
          { label: 'Only in the title', isCorrect: false },
          { label: 'Always before しかし', isCorrect: false }
        ],
        gentleTip: 'Everything before しかし is often the common view; the author’s own argument follows しかし!'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 216: N1 Listening & Nuance Distinctions
  // =========================================================================
  {
    id: 'ch-216',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 216,
    title: 'N1 Listening & Nuance Distinctions',
    subtitle: 'Hear what is really being said in subtle refusals, indirect praise, and polite business negotiations.',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'Hearing the Meaning Behind Polite Words',
        body: [
          'In Japanese, what someone leaves unsaid is often just as important as what they say out loud! Imagine you invite a colleague to dinner and they tilt their head, pause, and say, 「その日はちょっと…」(That day is a little...). They never used the word "no," yet every Japanese speaker hears a clear, gentle refusal.',
          'At the N1 level—both in real-life workplaces and on listening exams—you will encounter three tricky nuance areas: subtle refusals (断り), indirect praise or modesty (謙遜・間接的な褒め), and careful business negotiations (交渉).',
          'The secret to catching the true meaning is listening for hesitation cushions like せっかくですが ("Even though you kindly offered..."), 検討させていただきます ("Let us consider it" — often a polite pause or soft no!), and positive-sounding hedges like 悪くはないんですが ("It’s not bad, buuut...").'
        ],
        comparison: {
          leftLabel: 'Literal Words',
          leftText: '「前向きに検討させていただきます。」(We will consider it positively.)',
          rightLabel: 'Real Business Nuance',
          rightText: 'Not a "yes" yet! Usually means "We can’t agree right now—let’s revisit later or decline gently."'
        },
        takeaway: 'Listen for cushions like せっかくですが, ちょっと…, and 検討します—in Japanese conversation, trailing off or promising to "consider" often signals a polite refusal or hesitation.'
      },
      {
        kind: 'items',
        heading: 'Six Real-World Nuance Phrases to Recognize Instantly',
        intro: 'Knowing the hidden social code behind these phrases saves you from awkward misunderstandings in Japan.',
        itemType: 'vocab',
        items: [
          {
            id: 'v5p2-216-1',
            japanese: 'せっかくですが…',
            romaji: 'sekkaku desu ga...',
            english: 'That’s very kind of you, but... (polite refusal)',
            whyAndHow: 'Always honors the other person’s kindness first with せっかく, then gently turns down the invitation or offer.'
          },
          {
            id: 'v5p2-216-2',
            japanese: 'あいにくですが…',
            romaji: 'ainiku desu ga...',
            english: 'Unfortunately... (regrettable schedule/stock refusal)',
            whyAndHow: 'Very polite business phrase when a room is full, a person is away, or an item is sold out.'
          },
          {
            id: 'v5p2-216-3',
            japanese: '検討させていただきます',
            romaji: 'kentō sasete itadakimasu',
            english: 'Allow us to consider it (often a soft no or delay)',
            whyAndHow: 'Unless followed by a concrete date ("we will reply by Friday"), this usually means the answer is leaning toward no.'
          },
          {
            id: 'v5p2-216-4',
            japanese: '恐れ入りますが…',
            romaji: 'osoreirimasu ga...',
            english: 'I’m terribly sorry to trouble you, but... (polite request)',
            whyAndHow: 'Softens a request or correction in customer service and business emails.'
          },
          {
            id: 'v5p2-216-5',
            japanese: 'とんでもないです / まだまだです',
            romaji: 'tondemonai desu / madamada desu',
            english: 'Not at all! / I still have a long way to go (humble reply to praise)',
            whyAndHow: 'Accepting a compliment directly can feel boastful; deflecting warmly with まだまだです shows grace.'
          },
          {
            id: 'v5p2-216-6',
            japanese: '〜と言いますと？',
            romaji: '~ to iimasu to?',
            english: 'What do you mean by ~? (polite clarification)',
            whyAndHow: 'A respectful way to ask a client or boss to explain something more specifically.'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'A Subtle Business Negotiation',
        setting: 'A supplier (Tanaka) and a buyer (Kobayashi) are discussing a rush order deadline.',
        lines: [
          {
            speaker: 'Kobayashi',
            japanese: '田中さん、無理を承知でお願いしたいのですが、来週の月曜日までに納品していただけませんか。',
            romaji: 'Tanaka-san, muri o shōchi de onegai shitai no desu ga, raishū no getsuyōbi made ni nōhin shite itadakemasen ka.',
            english: 'Tanaka-san, I know I’m asking the impossible, but could you deliver by next Monday?'
          },
          {
            speaker: 'Tanaka',
            japanese: '来週の月曜日ですか…。せっかくのご依頼なのですが、工場のラインが埋まっておりまして。',
            romaji: 'Raishū no getsuyōbi desu ka... Sekkaku no go-irai na no desu ga, kōjō no rain ga umatte orimashite.',
            english: 'Next Monday, you say... It’s a very kind request, but our factory line is completely booked, so...'
          },
          {
            speaker: 'Kobayashi',
            japanese: 'そうですか。では、水曜日あたりではいかがでしょうか。',
            romaji: 'Sō desu ka. Dewa, suiyōbi atari de wa ikaga deshō ka.',
            english: 'I see. Then how about around Wednesday?'
          },
          {
            speaker: 'Tanaka',
            japanese: '水曜日でしたら、何とか調整できるかと思います。社内で確認して、本日中にご連絡いたします。',
            romaji: 'Suiyōbi deshitara, nantoka chōsei dekiru ka to omoimasu. Shanai de kakunin shite, honjitsujū ni go-renraku itashimasu.',
            english: 'If it’s Wednesday, I think we can somehow adjust our schedule. I’ll check internally and contact you today.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Why Trailing Off with 〜て / 〜ので Is Politer Than "No"',
        tipTitle: 'The Art of Leaving the Door Gently Closed',
        body: [
          'Notice how Tanaka-san ended his refusal with 埋まっておりまして... ("is booked, and so..."). He didn’t say できません ("We cannot do it")!',
          'In Japanese business culture, stating a blunt negative like 無理です or できません feels like slamming a door. By stating the reason and trailing off with 〜まして or 〜ので, you let the listener connect the dots themselves—preserving harmony while still making the boundary 100% clear!'
        ],
        commonMistake: {
          wrong: 'それは無理です。工場が忙しいですから。',
          right: 'せっかくですが、工場が混み合っておりまして…。',
          why: 'Softening with せっかくですが and trailing off with 〜て preserves goodwill during negotiations.'
        }
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Catching the Real Nuance',
        instructions: 'Read each situation and choose the most natural, culturally fluent Japanese response.',
        exercises: [
          {
            prompt: 'A friend invites you to a party, but you already have plans. Decline warmly.',
            sentenceWithBlank: 'お誘いありがとうございます。＿＿＿＿、その日は先約がありまして…。',
            options: ['せっかくですが', 'とんでもないですが', '恐れ入りますが', 'お先に失礼しますが'],
            answer: 'せっかくですが',
            explanation: 'せっかくですが ("It’s so kind of you, but...") is the warm, classic cushion for declining an invitation.'
          },
          {
            prompt: 'A client praises your presentation skills. Respond humbly.',
            sentenceWithBlank: '「素晴らしい発表でしたよ。」「いえ、＿＿＿＿。まだまだ勉強中です。」',
            options: ['とんでもないです', 'あいにくですが', '検討いたします', '恐れ入ります'],
            answer: 'とんでもないです',
            explanation: 'とんでもないです ("Not at all!") + まだまだ勉強中です is the textbook humble response to praise.'
          },
          {
            prompt: 'Politely ask a customer to wait a moment while you check.',
            sentenceWithBlank: '＿＿＿＿、少々お待ちいただけますでしょうか。',
            options: ['恐れ入りますが', 'せっかくですが', 'とんでもないですが', 'あいにくですが'],
            answer: '恐れ入りますが',
            explanation: '恐れ入りますが ("I’m sorry to trouble you, but...") is used before polite requests.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Sentence: Polite Negotiations',
        instructions: 'Arrange the tiles to form a smooth, tactful business sentence.',
        exercises: [
          {
            englishPrompt: 'I’m terribly sorry to trouble you, but could you confirm the date?',
            tiles: ['恐れ入りますが、', 'ご確認', '日程を', 'いただけます', 'でしょうか。'],
            correctSentence: '恐れ入りますが、 日程を ご確認 いただけます でしょうか。',
            romaji: 'Osoreirimasu ga, nittei o go-kakunin itadakemasu deshō ka.',
            explanation: '恐れ入りますが opens the polite request 日程をご確認いただけますでしょうか.'
          },
          {
            englishPrompt: 'Unfortunately, the person in charge is out at the moment.',
            tiles: ['あいにくですが、', '担当者は', 'ただいま', '席を', '外しております。'],
            correctSentence: 'あいにくですが、 担当者は ただいま 席を 外しております。',
            romaji: 'Ainiku desu ga, tantōsha wa tadaima seki o hazushite orimasu.',
            explanation: 'あいにくですが ("unfortunately") softens the news that the person is away from their desk.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'In Japanese business, what does 「検討させていただきます」 without a specific date often mean?',
        audioText: '検討させていただきます',
        options: [
          { label: 'A polite pause or soft refusal', isCorrect: true },
          { label: 'An immediate, enthusiastic "yes!"', isCorrect: false },
          { label: 'A request for a bigger discount', isCorrect: false }
        ],
        gentleTip: 'Unless paired with a concrete next step or date, "we will consider it" usually means "probably no."'
      },
      {
        prompt: 'Which phrase is best for politely declining an invitation while thanking the host?',
        audioText: 'せっかくですが',
        options: [
          { label: 'せっかくですが…', isCorrect: true },
          { label: 'とんでもないです', isCorrect: false },
          { label: 'まだまだです', isCorrect: false }
        ],
        gentleTip: 'せっかくですが acknowledges the host’s kind effort before giving your reason.'
      },
      {
        prompt: 'Why do Japanese speakers often trail off with 「〜て…」 or 「〜ので…」 when saying no?',
        audioText: '忙しくて…',
        options: [
          { label: 'To soften the refusal and avoid a blunt "cannot"', isCorrect: true },
          { label: 'Because they forgot the rest of the sentence', isCorrect: false },
          { label: 'To show they are angry', isCorrect: false }
        ],
        gentleTip: 'Leaving the negative unspoken lets both sides save face and keep a warm relationship.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 217: JLPT N1 Full Exam Strategy, Traps & ★ Ordering Workbook
  // =========================================================================
  {
    id: 'ch-217',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 217,
    title: 'JLPT N1 Full Exam Strategy, Traps & ★ Ordering Workbook',
    subtitle: 'Beat the toughest N1 exam questions with 3-second grammar checks, trap-spotting, and ★ sentence-ordering mastery.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'How the N1 Exam Thinks—and How to Outsmart It',
        body: [
          'The JLPT N1 exam isn’t just testing how many words you memorized—it tests how sharply you notice grammar connections, tone, and logic under time pressure! Many learners lose points not because they don’t know the grammar, but because they fall into three classic exam traps.',
          'Trap #1 is the Connection Trap: two choices mean almost the same thing (like 〜とはいえ and 〜にもかかわらず), but one attaches to a verb dictionary form while the other needs a noun! Checking the word right before the blank eliminates half the wrong answers in two seconds.',
          'Trap #2 is the ★ Ordering Puzzle (文の組み立て). Instead of guessing blindly, build "grammar sandwiches" first! Look for pairs that MUST lock together—like particle + verb, adverb + negative ending, or a noun modifier + noun—and snap those bricks together before placing them into the 4 slots.'
        ],
        comparison: {
          leftLabel: 'Slow Guessing',
          leftText: 'Trying all 24 permutations of 4 tiles in your head.',
          rightLabel: 'Sandwich Method (Fast!)',
          rightText: 'Lock forced pairs first (e.g., どんなに + 〜ても), then snap the remaining piece in!'
        },
        takeaway: 'Check word connections right before the blank, match positive/negative endings, and use the Sandwich Method to solve ★ ordering puzzles in seconds.'
      },
      {
        kind: 'items',
        heading: 'Four High-Yield N1 Grammar Traps to Watch For',
        intro: 'Keep these four quick-check rules in your pocket on exam day.',
        itemType: 'vocab',
        items: [
          {
            id: 'v5p2-217-1',
            japanese: 'どんなに〜ても / いくら〜ても',
            romaji: 'donna ni ~ te mo / ikura ~ te mo',
            english: 'no matter how much ~ (forced pair!)',
            whyAndHow: 'When you see どんなに or いくら in a ★ puzzle, scan immediately for 〜ても or 〜たところで at the end.'
          },
          {
            id: 'v5p2-217-2',
            japanese: '〜ないことには 〜ない',
            romaji: '~ nai koto ni wa ~ nai',
            english: 'unless ~, cannot ~ (double negative pair)',
            whyAndHow: '〜ないことには almost always demands a negative or impossible ending at the end of the sentence.'
          },
          {
            id: 'v5p2-217-3',
            japanese: '〜てからというもの',
            romaji: '~ te kara to iu mono',
            english: 'ever since ~ (continuous change)',
            whyAndHow: 'Trap: the second half must describe an ongoing state or repeated habit, NEVER a single one-time past event!'
          },
          {
            id: 'v5p2-217-4',
            japanese: '〜をめぐって vs. 〜をめぐる',
            romaji: '~ o megutte vs. ~ o meguru',
            english: 'over / surrounding ~ (verb-link vs. noun-link)',
            whyAndHow: '〜をめぐって modifies a verb (議論する); 〜をめぐる modifies a noun directly (問題・議論).'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Step-by-Step ★ Ordering Walkthrough',
        formula: '1. Find the Anchor  →  2. Lock Forced Pairs  →  3. Check the ★ Slot',
        formulaMeaning: 'Solve 4-tile ordering puzzles reliably without second-guessing.',
        whyItWorks: 'Every N1 ★ puzzle has at least one unbreakable grammatical link (like に + 対する + 名詞, or せざる + を + 得ない). Once you glue two tiles together, there are only a couple of places they can sit!',
        examples: [
          {
            japanese: '新しい法律の 導入 ★ めぐって 激しい議論が 続いている。',
            romaji: 'Atarashii hōritsu no dōnyū o megutte hageshii giron ga tsuzuite iru.',
            english: 'Fierce debate continues over the introduction of the new law.',
            breakdown: 'Tiles: [1. 導入] [2. を] [3. めぐって] [4. 激しい議論が]. 導入 + を + めぐって locks together → ★ is slot 3 (めぐって)!'
          },
          {
            japanese: 'どんなに 忙しくても 朝ごはん ★ 食べる ようにしている。',
            romaji: 'Donna ni isogashikutemo asagohan dake wa taberu yō ni shite iru.',
            english: 'No matter how busy I am, I make sure to at least eat breakfast.',
            breakdown: 'どんなに locks with 忙しくても, and 朝ごはん + だけは + 食べる locks together.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Pacing Your Brain on Exam Day',
        tipTitle: 'The 60-Second Rule for Reading Passages',
        body: [
          'On the N1 reading section, time disappears fast! A great habit is to read the questions BEFORE reading a long passage, underlining any specific names or paragraphs they ask about.',
          'And when you hit a tough grammar question, don’t stare at it for three minutes. Eliminate the choices that break the connection rule, pick your strongest instinct, mark it, and keep moving so you have plenty of calm energy for the long essays at the end!'
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Beat the N1 Connection Traps',
        instructions: 'Check the grammar right before and after the blank to dodge the trap!',
        exercises: [
          {
            prompt: 'Notice the noun 議論 (debate) right after the blank!',
            sentenceWithBlank: '環境問題を＿＿＿＿議論が、何時間も続いた。',
            options: ['めぐる', 'めぐって', '対して', 'おいて'],
            answer: 'めぐる',
            explanation: 'Because 議論 is a noun directly after the blank, you must use the noun-modifying form めぐる (not めぐって!).'
          },
          {
            prompt: 'Notice the ongoing habit ("every day since then") after the blank.',
            sentenceWithBlank: '犬を飼い始めて＿＿＿＿、毎朝早く起きるようになった。',
            options: ['からというもの', 'どころか', 'ざるを得ない', 'つつも'],
            answer: 'からというもの',
            explanation: '〜てからというもの ("ever since...") pairs with an ongoing new habit: 毎朝早く起きるようになった.'
          },
          {
            prompt: 'Notice the negative ending at the end of the sentence.',
            sentenceWithBlank: '実際に読んでみない＿＿＿＿、この本の面白さは語れない。',
            options: ['ことには', 'ばかりか', 'からには', 'とはいえ'],
            answer: 'ことには',
            explanation: '〜ないことには ("unless...") locks with the negative potential 語れない.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: '★ Ordering Drill: Lock the Grammar Sandwich',
        instructions: 'Arrange the tiles into the exact natural N1 sentence.',
        exercises: [
          {
            englishPrompt: 'No matter how difficult the problem may be, there is always a solution.',
            tiles: ['どんなに', '解決策は', '難しい', '問題であれ、', '必ずある。'],
            correctSentence: 'どんなに 難しい 問題であれ、 解決策は 必ずある。',
            romaji: 'Donna ni muzukashii mondai de are, kaiketsusaku wa kanarazu aru.',
            explanation: 'どんなに + 難しい + 問題であれ ("no matter how difficult a problem it may be") locks together before 解決策は必ずある.'
          },
          {
            englishPrompt: 'Because the deadline was tomorrow, we had no choice but to work late.',
            tiles: ['締め切りが', '残業せざるを', '明日とあって、', '今夜は', '得なかった。'],
            correctSentence: '締め切りが 明日とあって、 今夜は 残業せざるを 得なかった。',
            romaji: 'Shimekiri ga ashita to atte, konya wa zangyō sezaru o enakatta.',
            explanation: '締め切りが明日とあって ("because the deadline was tomorrow") sets up 今夜は残業せざるを得なかった.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which form can directly modify a noun like 「問題」 (problem)?',
        audioText: 'めぐる問題',
        options: [
          { label: '〜をめぐる (問題)', isCorrect: true },
          { label: '〜をめぐって (問題)', isCorrect: false },
          { label: '〜において (問題)', isCorrect: false }
        ],
        gentleTip: 'Remember the rule: て-forms connect to verbs/clauses; る-forms (めぐる, における, に関する) connect to nouns!'
      },
      {
        prompt: 'What is the fastest first step in a ★ sentence-ordering puzzle?',
        audioText: '文法ペア',
        options: [
          { label: 'Lock forced grammar pairs together (e.g., どんなに + 〜ても)', isCorrect: true },
          { label: 'Guess the ★ slot randomly', isCorrect: false },
          { label: 'Read the tiles backwards', isCorrect: false }
        ],
        gentleTip: 'Finding one forced 2-tile or 3-tile pair cuts the puzzle down immediately!'
      },
      {
        prompt: 'What must follow 「〜てからというもの」?',
        audioText: '〜てからというもの',
        options: [
          { label: 'An ongoing change or new habit that continues', isCorrect: true },
          { label: 'A single one-time action in the future', isCorrect: false },
          { label: 'A polite refusal', isCorrect: false }
        ],
        gentleTip: '〜てからというもの means "ever since A, life has been different in an ongoing way."'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 218: Final Graduation Essay: Mastering Japanese for Life
  // =========================================================================
  {
    id: 'ch-218',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 218,
    title: 'Final Graduation Essay: Mastering Japanese for Life',
    subtitle: 'Celebrate your journey from hiragana to N1 fluency with a full multi-paragraph essay and lifelong reflection.',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'From Your Very First Kana to Reading the World',
        body: [
          'Take a quiet moment to look back at how far you have come! Not so long ago, あ, い, う, え, お were mysterious curves on a page. Today, you are reading formal essays, decoding classical echoes like 〜ずにはいられない, spotting subtle concessions like 〜といえども, and catching unspoken nuances in Japanese conversation.',
          'Reaching the N1 level is not a finish line where you put your books away—it is a passport! From here on, Japanese stops being "a subject you study" and becomes a living window into novels, films, friendships, careers, and ideas that you could never have met in translation alone.',
          'In this final graduation chapter, we will read a complete multi-paragraph N1 essay together, celebrate the habits that keep Japanese alive for life, and put your full mastery to work one last time.'
        ],
        comparison: {
          leftLabel: 'Where You Started',
          leftText: '「これはペンです。」— Learning one word and one particle at a time.',
          rightLabel: 'Where You Stand Today',
          rightText: '言葉を通じて、新しい世界と価値観に出会うことができる。(Through language, you can encounter new worlds and values.)'
        },
        takeaway: 'N1 mastery is not the end of learning—it is the beginning of living, reading, and connecting in Japanese for life.'
      },
      {
        kind: 'reading',
        heading: 'Graduation Essay: Language as a Lifelong Journey',
        title: '言葉を学ぶということ (What It Means to Learn a Language)',
        paragraphs: [
          {
            japanese: '外国語を学ぶ旅は、決して短いものではなく、時には自分の限界にぶつかって立ち止まらざるを得ないこともある。',
            romaji: 'Gaikokugo o manabu tabi wa, kesshite mijikai mono de wa naku, toki ni wa jibun no genkai ni butsukatte tachidomazaru o enai koto mo aru.',
            english: 'The journey of learning a foreign language is by no means a short one, and at times you have no choice but to pause when running into your own limits.'
          },
          {
            japanese: 'しかし、毎日少しずつ言葉を積み重ねていくにつれて、昨日まで見えなかった世界の輪郭が次第に浮かび上がってくる。',
            romaji: 'Shikashi, mainichi sukoshi zutsu kotoba o tsumikasanete iku ni tsurete, kinō made mienakatta sekai no rinkaku ga shidai ni ukabiagatte kuru.',
            english: 'However, as you stack up words little by little each day, the outline of a world you could not see until yesterday gradually emerges.'
          },
          {
            japanese: '語学の習得は、単に試験に合格するためだけのものではなく、異なる文化や価値観を持つ人々と心を通わせるための架け橋にほかならない。',
            romaji: 'Gogaku no shūtoku wa, tan ni shiken ni gōkaku suru tame dake no mono de wa naku, kotonaru bunka ya kachikan o motsu hitobito to kokoro o kayowaseru tame no kakehashi ni hoka naranai.',
            english: 'Mastering a language is not merely for passing exams; it is nothing other than a bridge for connecting hearts with people who hold different cultures and values.'
          },
          {
            japanese: 'どれほど上達したといえども、学ぶべき新しい表現は尽きることがない。だからこそ、これからも好奇心を失わず、言葉との出会いを楽しみ続けていきたいものである。',
            romaji: 'Dorehodo jōtatsu shita to iedomo, manabubeki atarashii hyōgen wa tsukiru koto ga nai. Da kara koso, kore kara mo kōkishin o ushinawazu, kotoba to no deai o tanoshimi tsuzukete ikitai mono de aru.',
            english: 'No matter how much one may improve, there is no end to the new expressions worth learning. Precisely for that reason, I hope to keep my curiosity alive and continue enjoying every encounter with words from here on.'
          }
        ],
        questions: [
          {
            question: 'According to the essay, what is language mastery truly a bridge for?',
            options: [
              'Connecting hearts with people of different cultures and values',
              'Memorizing dictionaries without speaking to anyone',
              'Only passing difficult written exams'
            ],
            answer: 'Connecting hearts with people of different cultures and values'
          },
          {
            question: 'Why does the author want to keep learning even after improving greatly?',
            options: [
              'Because new expressions worth learning never run out',
              'Because they forgot all their beginner grammar',
              'Because exams never end'
            ],
            answer: 'Because new expressions worth learning never run out'
          }
        ]
      },
      {
        kind: 'items',
        heading: 'Five Habits to Keep Your Japanese Alive Forever',
        intro: 'Now that you have the full toolkit, here are five joyful ways to make Japanese part of your everyday life.',
        itemType: 'vocab',
        items: [
          {
            id: 'v5p2-218-1',
            japanese: '多読 (たどく)',
            romaji: 'tadoku',
            english: 'extensive reading for pleasure',
            whyAndHow: 'Read novels, manga, or essays you genuinely love without looking up every single word—let context carry you!'
          },
          {
            id: 'v5p2-218-2',
            japanese: 'シャドーイング',
            romaji: 'shadōingu',
            english: 'shadowing native audio',
            whyAndHow: 'Speak softly along with podcasts, audiobooks, or dramas to keep your rhythm and pitch natural.'
          },
          {
            id: 'v5p2-218-3',
            japanese: '日記を書く (にっきをかく)',
            romaji: 'nikki o kaku',
            english: 'keeping a short Japanese journal',
            whyAndHow: 'Three sentences a day about what you felt or noticed turns passive N1 grammar into active expression.'
          },
          {
            id: 'v5p2-218-4',
            japanese: '好奇心 (こうきしん)',
            romaji: 'kōkishin',
            english: 'curiosity',
            whyAndHow: 'Follow your real hobbies in Japanese—cooking, history, gaming, travel, or art!'
          },
          {
            id: 'v5p2-218-5',
            japanese: '継続は力なり (けいぞくはちからなり)',
            romaji: 'keizoku wa chikara nari',
            english: 'perseverance is power',
            whyAndHow: 'A classic Japanese proverb: ten calm minutes every day beats ten exhausting hours once a month.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'A Heartfelt Send-Off: 継続は力なり',
        tipTitle: 'Why Small Daily Steps Beat Perfection',
        body: [
          'In Japan, teachers and athletes alike love the proverb 継続は力なり ("Continuity is strength"). Nobody speaks a language perfectly on every single day—even native speakers slip up sometimes (猿も木から落ちる!).',
          'What matters is staying kind to yourself, staying curious, and letting Japanese bring new friends, stories, and perspectives into your life. Congratulations on completing Volume 5—ご卒業、本当におめでとうございます!'
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Final Review: Pulling All N2–N1 Nuances Together',
        instructions: 'Put your mastery from Chapters 205–217 to work in one final polish check.',
        exercises: [
          {
            prompt: 'Choose the literary "because of" connector.',
            sentenceWithBlank: '言葉の壁がある＿＿＿＿、伝えたい気持ちを諦めたくない。',
            options: ['とはいえ', 'どころか', 'ばかりか', 'を限りに'],
            answer: 'とはいえ',
            explanation: '言葉の壁があるとはいえ means "even though there is a language barrier," setting up a determined contrast.'
          },
          {
            prompt: 'Choose the formal "sincerely wish" ending.',
            sentenceWithBlank: '皆様のこれからのご活躍を心より＿＿＿＿。',
            options: ['願ってやみません', '願わざるを得ません', '願うどころではありません', '願わないことには'],
            answer: '願ってやみません',
            explanation: '心より願ってやみません ("I sincerely wish from the bottom of my heart") is a warm, elevated farewell!'
          },
          {
            prompt: 'Choose the "nothing other than" assertion.',
            sentenceWithBlank: 'ここまで成長できたのは、毎日の積み重ねの結果＿＿＿＿。',
            options: ['にほかならない', 'とは言い難い', '極まりない', 'に耐えない'],
            answer: 'にほかならない',
            explanation: '〜にほかならない ("is nothing other than") credits daily effort for your growth.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Final Sentence Build: Your Graduation Promise',
        instructions: 'Arrange the tiles to form a memorable final N1 sentence.',
        exercises: [
          {
            englishPrompt: 'Now that I have come this far, I want to keep enjoying Japanese for life.',
            tiles: ['ここまで', '日本語を', '来たからには、', 'これからも', '楽しみ続けたい。'],
            correctSentence: 'ここまで 来たからには、 これからも 日本語を 楽しみ続けたい。',
            romaji: 'Koko made kita kara ni wa, kore kara mo Nihongo o tanoshimi tsuzuketai.',
            explanation: 'ここまで来たからには ("now that I have come this far") leads into これからも日本語を楽しみ続けたい!'
          },
          {
            englishPrompt: 'Through language, I want to connect with people around the world.',
            tiles: ['言葉を', '世界中の', '通じて、', '人々と', 'つながりたい。'],
            correctSentence: '言葉を 通じて、 世界中の 人々と つながりたい。',
            romaji: 'Kotoba o tsūjite, sekaijū no hitobito to tsunagaritai.',
            explanation: '言葉を通じて ("through language") connects naturally to 世界中の人々とつながりたい.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What does the proverb 「継続は力なり」 mean?',
        audioText: '継続は力なり',
        options: [
          { label: 'Continuity / perseverance is power', isCorrect: true },
          { label: 'Speed is everything', isCorrect: false },
          { label: 'Never make a mistake', isCorrect: false }
        ],
        gentleTip: 'Small, steady steps every day build unstoppable strength over time!'
      },
      {
        prompt: 'Which expression means "Now that I have come this far, I want to keep going"?',
        audioText: 'ここまで来たからには',
        options: [
          { label: 'ここまで来たからには', isCorrect: true },
          { label: 'ここまで来たどころか', isCorrect: false },
          { label: 'ここまで来たを限りに', isCorrect: false }
        ],
        gentleTip: '〜からには expresses strong resolve after reaching a milestone.'
      },
      {
        prompt: 'In the graduation essay, how does the author view language learning?',
        audioText: '心を通わせるための架け橋',
        options: [
          { label: 'As a bridge to connect hearts across cultures and values', isCorrect: true },
          { label: 'As a short race that ends with one test', isCorrect: false },
          { label: 'As something only experts can enjoy', isCorrect: false }
        ],
        gentleTip: 'Language is a lifelong bridge—congratulations on crossing it with such care and dedication!'
      }
    ]
  }
];
