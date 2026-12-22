import type { BookChapter } from './types';

export const VOLUME_2_PART3: BookChapter[] = [
  // ============================================================================
  // CHAPTER 229: Katakana Mastery Workshop: Sound Effects (Onomatopoeia)
  // ============================================================================
  {
    id: 'v2-ch29',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 229,
    title: 'Katakana Mastery Workshop: Sound Effects',
    subtitle: 'Bring your Japanese to life with ワクワク, ドキドキ, and ペラペラ',
    tag: 'Katakana',
    pages: [
      {
        kind: 'concept',
        heading: 'Why Japanese Loves Sound Words',
        body: [
          "In English, we have sound words like \"buzz,\" \"boom,\" and \"splash.\" Japanese takes that idea and turns it into an art form! Japanese has hundreds of playful sound words—not only for real noises like rain or footsteps, but also for quiet feelings, sparkling lights, and even how smoothly someone speaks a language.",
          "In manga, menus, and everyday texts, these expressive words are often written in Katakana so they pop right off the page. Notice how many of them repeat the same two-beat rhythm, like waku-waku or doki-doki. That bouncy repetition makes them super fun to say and surprisingly easy to remember."
        ],
        comparison: {
          leftLabel: 'Plain Japanese',
          leftText: 'とても たのしみです。\n(I am very much looking forward to it.)',
          rightLabel: 'With Katakana Sound Effect',
          rightText: 'ワクワクします！\n(I am buzzing with excitement!)'
        },
        takeaway: 'Katakana sound words let you express feelings and textures with vivid, natural energy.'
      },
      {
        kind: 'items',
        heading: 'Eight Everyday Sound Words to Know',
        intro: 'Tap each card to hear the rhythm. Notice how repeating two syllables gives each word its own personality.',
        itemType: 'vocab',
        items: [
          {
            id: 'onom-wakuwaku',
            japanese: 'ワクワク',
            romaji: 'wakuwaku',
            english: 'excited, thrilled (in a happy way)',
            whyAndHow: 'Think of your heart bouncing before a vacation or a birthday party. Pair it with する (wakuwaku suru) to say "I am excited!"',
            audioText: 'わくわく'
          },
          {
            id: 'onom-dokidoki',
            japanese: 'ドキドキ',
            romaji: 'dokidoki',
            english: 'heart pounding (nervous or thrilled)',
            whyAndHow: 'This is the literal sound of a fast heartbeat: doki-doki. Use it before a big test, a speech, or meeting someone special.',
            audioText: 'どきどき'
          },
          {
            id: 'onom-perapera',
            japanese: 'ペラペラ',
            romaji: 'perapera',
            english: 'fluent (speaking smoothly)',
            whyAndHow: 'Originally the sound of flipping thin pages quickly, ペラペラ describes someone speaking a language effortlessly.',
            audioText: 'ぺらぺら'
          },
          {
            id: 'onom-pikapika',
            japanese: 'ピカピカ',
            romaji: 'pikapika',
            english: 'sparkling clean, brand new',
            whyAndHow: 'Clean windows, polished shoes, or a shiny new bicycle are all ピカピカ. You might even hear it for a first-grader with a shiny new backpack!',
            audioText: 'ぴかぴか'
          },
          {
            id: 'onom-nikoniko',
            japanese: 'ニコニコ',
            romaji: 'nikoniko',
            english: 'smiling warmly',
            whyAndHow: 'A gentle, happy smile with no sound at all. Saying someone is ニコニコしている means they are beaming.',
            audioText: 'にこにこ'
          },
          {
            id: 'onom-batabata',
            japanese: 'バタバタ',
            romaji: 'batabata',
            english: 'hectic, rushing around',
            whyAndHow: 'The sound of flapping or hurrying footsteps. When your morning is chaotic and busy, you can say 朝からバタバタしています.',
            audioText: 'ばたばた'
          },
          {
            id: 'onom-kirakira',
            japanese: 'キラキラ',
            romaji: 'kirakira',
            english: 'glittering, twinkling',
            whyAndHow: 'Stars in the night sky, sunlight on water, or city lights at night all shine キラキラ.',
            audioText: 'きらきら'
          },
          {
            id: 'onom-shiin',
            japanese: 'シーン',
            romaji: 'shiin',
            english: 'dead silent',
            whyAndHow: 'Yes, Japanese even has a sound effect for total silence! When a room goes completely quiet, it becomes シーンとしています.',
            audioText: 'しーん'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'How to Plug Sound Words Into Sentences',
        formula: '[Sound Word] + する / している / だ',
        formulaMeaning: 'Turn a sound word into an action, an ongoing state, or a description',
        whyItWorks: 'Most repeating sound words act like friendly adverbs or nouns. Add する for an action or feeling happening now, している for an ongoing mood or appearance, or だ/です when describing a quality like fluency or shininess.',
        examples: [
          {
            japanese: 'あしたの りょこうが ワクワクします。',
            romaji: 'Ashita no ryokou ga wakuwaku shimasu.',
            english: "I'm so excited about tomorrow's trip.",
            breakdown: 'ワクワク + します turns "excited" into a verb: "I feel excited."'
          },
          {
            japanese: 'テストの まえは ドキドキしています。',
            romaji: 'Tesuto no mae wa dokidoki shite imasu.',
            english: 'My heart is pounding before the test.',
            breakdown: 'ドキドキ + しています shows an ongoing feeling right now.'
          },
          {
            japanese: 'せんせいは えいごが ペラペラです。',
            romaji: 'Sensei wa eigo ga perapera desu.',
            english: 'The teacher speaks English fluently.',
            breakdown: 'ペラペラ + です works like a na-adjective here, with が marking the language.'
          },
          {
            japanese: 'くつが ピカピカに なりました。',
            romaji: 'Kutsu ga pikapika ni narimashita.',
            english: 'My shoes became sparkling clean.',
            breakdown: 'ピカピカ + に + なりました means "became shiny."'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Before the Flight to Tokyo',
        setting: 'Mina and Leo are sitting at the airport gate, waiting to board their plane to Japan.',
        lines: [
          {
            speaker: 'Mina',
            japanese: 'いよいよ とうきょうですね！もう ワクワクしています。',
            romaji: 'Iyoiyo Toukyou desu ne! Mou wakuwaku shite imasu.',
            english: "It's finally Tokyo! I'm already buzzing with excitement."
          },
          {
            speaker: 'Leo',
            japanese: 'ぼくは すこし ドキドキしています。にほんご、だいじょうぶかな。',
            romaji: 'Boku wa sukoshi dokidoki shite imasu. Nihongo, daijoubu kana.',
            english: "My heart is pounding a little. I wonder if my Japanese will be okay."
          },
          {
            speaker: 'Mina',
            japanese: 'だいじょうぶですよ。レオさんは にほんごが ペラペラじゃないですか。',
            romaji: 'Daijoubu desu yo. Reo-san wa nihongo ga perapera ja nai desu ka.',
            english: "You'll be fine! You speak Japanese fluently, don't you?"
          },
          {
            speaker: 'Leo',
            japanese: 'いやいや、まだまだです。でも、あたらしい カメラは ピカピカですよ！',
            romaji: 'Iyaiya, madamada desu. Demo, atarashii kamera wa pikapika desu yo!',
            english: 'No, no, I still have a long way to go. Still, my new camera is brand-new and shiny!'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Pick the Right Sound Word',
        instructions: 'Read each situation and choose the Katakana sound word that fits best.',
        exercises: [
          {
            prompt: 'You just cleaned the kitchen floor until it shines.',
            sentenceWithBlank: 'ゆかが ＿＿＿に なりました。',
            options: ['ピカピカ', 'バタバタ', 'シーン'],
            answer: 'ピカピカ',
            explanation: 'ピカピカ describes something sparkling clean or shiny.'
          },
          {
            prompt: 'Your friend is smiling warmly at everyone.',
            sentenceWithBlank: 'ともだちは いつも ＿＿＿しています。',
            options: ['ドキドキ', 'ニコニコ', 'ペラペラ'],
            answer: 'ニコニコ',
            explanation: 'ニコニコ means smiling gently and happily.'
          },
          {
            prompt: 'You are about to give a speech in front of fifty people.',
            sentenceWithBlank: 'いま、とても ＿＿＿しています。',
            options: ['キラキラ', 'ペラペラ', 'ドキドキ'],
            answer: 'ドキドキ',
            explanation: 'ドキドキ is the pounding heartbeat you feel when nervous or thrilled.'
          },
          {
            prompt: 'Your cousin grew up in Osaka and speaks Japanese effortlessly.',
            sentenceWithBlank: 'いとこは にほんごが ＿＿＿です。',
            options: ['ペラペラ', 'ワクワク', 'バタバタ'],
            answer: 'ペラペラ',
            explanation: 'ペラペラ describes speaking a language fluently and smoothly.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build Sentences With Sound Words',
        instructions: 'Arrange the tiles to make a natural Japanese sentence.',
        exercises: [
          {
            englishPrompt: 'I am excited about tomorrow.',
            tiles: ['あしたが', 'ワクワク', 'します。'],
            correctSentence: 'あしたがワクワクします。',
            romaji: 'Ashita ga wakuwaku shimasu.',
            explanation: 'The thing making you excited takes が, followed by ワクワクします.'
          },
          {
            englishPrompt: 'My sister speaks French fluently.',
            tiles: ['あねは', 'フランスごが', 'ペラペラです。'],
            correctSentence: 'あねはフランスごがペラペラです。',
            romaji: 'Ane wa Furansugo ga perapera desu.',
            explanation: 'Topic + は, language + が, then ペラペラです.'
          },
          {
            englishPrompt: 'The stars in the night sky are twinkling.',
            tiles: ['ほしが', 'キラキラ', 'しています。'],
            correctSentence: 'ほしがキラキラしています。',
            romaji: 'Hoshi ga kirakira shite imasu.',
            explanation: 'ほし (stars) + が + キラキラしています (are twinkling).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which Katakana word means "excited and looking forward to something"?',
        audioText: 'わくわく',
        options: [
          { label: 'ワクワク', sublabel: 'wakuwaku', isCorrect: true },
          { label: 'シーン', sublabel: 'shiin', isCorrect: false },
          { label: 'バタバタ', sublabel: 'batabata', isCorrect: false }
        ],
        gentleTip: 'ワクワク is happy anticipation—like waiting for a trip or a fun weekend.'
      },
      {
        prompt: 'What does ドキドキ describe?',
        audioText: 'どきどき',
        options: [
          { label: 'A fast, pounding heartbeat', isCorrect: true },
          { label: 'A sparkling clean room', isCorrect: false },
          { label: 'Speaking a language fluently', isCorrect: false }
        ],
        gentleTip: 'Think of doki-doki as the thump-thump of your heart.'
      },
      {
        prompt: 'Complete the sentence: さくらさんは にほんごが ＿＿＿です。',
        audioText: 'さくらさんは にほんごが ぺらぺらです',
        options: [
          { label: 'ペラペラ', sublabel: 'fluent', isCorrect: true },
          { label: 'ピカピカ', sublabel: 'shiny', isCorrect: false },
          { label: 'ニコニコ', sublabel: 'smiling', isCorrect: false }
        ],
        gentleTip: 'ペラペラ is the classic word for speaking a language smoothly.'
      }
    ]
  },

  // ============================================================================
  // CHAPTER 230: All N5 Question Words Together
  // ============================================================================
  {
    id: 'v2-ch30',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 230,
    title: 'All N5 Question Words Together',
    subtitle: 'Master だれ, なに, どこ, いつ, どれ, どの, どう, どんな, いくら, and いくつ',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'The Golden Rule of Japanese Questions',
        body: [
          "In English, we move question words to the very front of a sentence: \"Where are you going?\" or \"What did you eat?\" Japanese does something much calmer. You simply leave the question word right in the exact spot where the answer would sit, and add か at the end!",
          "That means if you know how to say \"I am going to Kyoto\" (きょうとに いきます), you already know how to ask \"Where are you going?\"—just swap きょうと for どこ and add か: どこに いきますか. Once you see this pattern, all ten N5 question words work like magic."
        ],
        comparison: {
          leftLabel: 'Statement',
          leftText: 'きょうとに いきます。\n(I am going to Kyoto.)',
          rightLabel: 'Question (swap in どこ)',
          rightText: 'どこに いきますか。\n(Where are you going?)'
        },
        takeaway: 'Keep the sentence order the same, drop the question word into the answer slot, and end with か.'
      },
      {
        kind: 'items',
        heading: 'Your Complete N5 Question Toolkit',
        intro: 'Here are all ten essential question words together in one place. Notice how several start with ど—just like the こ・そ・あ・ど family!',
        itemType: 'vocab',
        items: [
          {
            id: 'qw-dare',
            japanese: 'だれ',
            romaji: 'dare',
            english: 'who',
            whyAndHow: 'Ask about people. Polite version: どなた (donata). Example: あの ひとは だれですか。',
            audioText: 'だれ'
          },
          {
            id: 'qw-nani',
            japanese: 'なに / なん',
            romaji: 'nani / nan',
            english: 'what',
            whyAndHow: 'Use なに before を or が (なにを たべますか). Use なん before です, counters, or t/d/n sounds (なんですか, なんじ).',
            audioText: 'なに'
          },
          {
            id: 'qw-doko',
            japanese: 'どこ',
            romaji: 'doko',
            english: 'where',
            whyAndHow: 'Pairs with に, へ, or で depending on the verb: どこに すんでいますか (Where do you live?).',
            audioText: 'どこ'
          },
          {
            id: 'qw-itsu',
            japanese: 'いつ',
            romaji: 'itsu',
            english: 'when',
            whyAndHow: 'Easy bonus rule: いつ NEVER takes the particle に! Just say いつ いきますか。',
            audioText: 'いつ'
          },
          {
            id: 'qw-dore',
            japanese: 'どれ',
            romaji: 'dore',
            english: 'which one (out of 3+)',
            whyAndHow: 'Stands alone like a noun—never put a noun directly after どれ. Example: どれが いいですか。',
            audioText: 'どれ'
          },
          {
            id: 'qw-dono',
            japanese: 'どの + 名詞',
            romaji: 'dono + noun',
            english: 'which [noun]',
            whyAndHow: 'Must always be followed by a noun: どの ペンですか (Which pen is it?).',
            audioText: 'どの'
          },
          {
            id: 'qw-dou',
            japanese: 'どう',
            romaji: 'dou',
            english: 'how / what do you think?',
            whyAndHow: 'Asks for an opinion, condition, or method: にほんごは どうですか (How is Japanese?).',
            audioText: 'どう'
          },
          {
            id: 'qw-donna',
            japanese: 'どんな + 名詞',
            romaji: 'donna + noun',
            english: 'what kind of [noun]',
            whyAndHow: 'Always hugs a noun: どんな おんがくが すきですか (What kind of music do you like?).',
            audioText: 'どんな'
          },
          {
            id: 'qw-ikura',
            japanese: 'いくら',
            romaji: 'ikura',
            english: 'how much (money)',
            whyAndHow: 'Your best friend in shops and cafés: これは いくらですか (How much is this?).',
            audioText: 'いくら'
          },
          {
            id: 'qw-ikutsu',
            japanese: 'いくつ',
            romaji: 'ikutsu',
            english: 'how many (items) / how old',
            whyAndHow: 'Used for general counting (りんごを いくつ かいましたか) and politely asking a child’s age.',
            audioText: 'いくつ'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Two Pairs Learners Mix Up: どれ/どの and どう/どんな',
        formula: 'どれ / どう (standalone)  vs.  どの / どんな + Noun',
        formulaMeaning: 'Know when a question word stands alone vs. when it needs a noun partner',
        whyItWorks: 'Think of どれ and どう as solo performers—they never grab a noun right after them. Meanwhile, どの and どんな are team players that always hold hands with a noun.',
        examples: [
          {
            japanese: 'あなたの かばんは どれですか。',
            romaji: 'Anata no kaban wa dore desu ka.',
            english: 'Which one is your bag?',
            breakdown: 'どれ stands alone right before です.'
          },
          {
            japanese: 'どの かばんが あなたの ですか。',
            romaji: 'Dono kaban ga anata no desu ka.',
            english: 'Which bag is yours?',
            breakdown: 'どの comes directly before the noun かばん.'
          },
          {
            japanese: 'あたらしい まちは どうですか。',
            romaji: 'Atarashii machi wa dou desu ka.',
            english: 'How is the new town?',
            breakdown: 'どう asks for an impression ("How is it?").'
          },
          {
            japanese: 'きょうとは どんな まちですか。',
            romaji: 'Kyouto wa donna machi desu ka.',
            english: 'What kind of town is Kyoto?',
            breakdown: 'どんな describes the noun まち ("What kind of town?").'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'At a Kyoto Souvenir Stall',
        setting: 'Hannah is browsing a small craft shop and asking the shopkeeper about handmade cups.',
        lines: [
          {
            speaker: 'Hannah',
            japanese: 'すみません、この きれいな コップは いくらですか。',
            romaji: 'Sumimasen, kono kirei na koppu wa ikura desu ka.',
            english: 'Excuse me, how much is this pretty cup?'
          },
          {
            speaker: 'Shopkeeper',
            japanese: 'ひとつ 千円です。いくつ いりますか。',
            romaji: 'Hitotsu sen-en desu. Ikutsu irimasu ka.',
            english: 'One is 1,000 yen. How many do you need?'
          },
          {
            speaker: 'Hannah',
            japanese: 'ふたつ おねがいします。あ、どの いろが にんきですか。',
            romaji: 'Futatsu onegaishimasu. A, dono iro ga ninki desu ka.',
            english: 'Two, please. Oh, which color is popular?'
          },
          {
            speaker: 'Shopkeeper',
            japanese: 'あおいのが にんきですよ。だれに あげますか。',
            romaji: 'Aoi no ga ninki desu yo. Dare ni agemasu ka.',
            english: 'The blue one is popular. Who are you giving them to?'
          },
          {
            speaker: 'Hannah',
            japanese: 'ははと いもうとです。いもうとは どんな いろも すきです！',
            romaji: 'Haha to imouto desu. Imouto wa donna iro mo suki desu!',
            english: 'My mom and my younger sister. My sister likes any color!'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Choose the Exact Question Word',
        instructions: 'Look at the clues in each sentence—especially whether a noun follows the blank!',
        exercises: [
          {
            prompt: 'Ask what kind of movies your friend likes.',
            sentenceWithBlank: '＿＿＿ えいがが すきですか。',
            options: ['どう', 'どんな', 'どれ'],
            answer: 'どんな',
            explanation: 'Because えいが (noun) comes right after the blank, you need どんな.'
          },
          {
            prompt: 'Ask how much a sandwich costs.',
            sentenceWithBlank: 'この サンドイッチは ＿＿＿ですか。',
            options: ['いくつ', 'いくら', 'いつ'],
            answer: 'いくら',
            explanation: 'いくら asks for the price of something.'
          },
          {
            prompt: 'Ask which umbrella is yours (pointing at three umbrellas).',
            sentenceWithBlank: 'あなたの かさは ＿＿＿ですか。',
            options: ['どの', 'どれ', 'どこ'],
            answer: 'どれ',
            explanation: 'There is no noun after the blank, so use standalone どれ.'
          },
          {
            prompt: 'Ask when the train arrives (remember: no に!).',
            sentenceWithBlank: 'でんしゃは ＿＿＿ きますか。',
            options: ['いつ', 'どこ', 'だれ'],
            answer: 'いつ',
            explanation: 'いつ means "when" and never needs the particle に.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Assemble Natural Questions',
        instructions: 'Put the tiles in order to form a correct Japanese question.',
        exercises: [
          {
            englishPrompt: 'Where did you buy that bag?',
            tiles: ['その かばんを', 'どこで', 'かいましたか。'],
            correctSentence: 'そのかばんをどこでかいましたか。',
            romaji: 'Sono kaban o doko de kaimashita ka.',
            explanation: 'Object + を, place of action どこで, then the past-tense verb.'
          },
          {
            englishPrompt: 'How many apples did you eat?',
            tiles: ['りんごを', 'いくつ', 'たべましたか。'],
            correctSentence: 'りんごをいくつたべましたか。',
            romaji: 'Ringo o ikutsu tabemashita ka.',
            explanation: 'いくつ sits right before the verb without a particle.'
          },
          {
            englishPrompt: 'Which bus goes to the station?',
            tiles: ['どの バスが', 'えきに', 'いきますか。'],
            correctSentence: 'どのバスがえきにいきますか。',
            romaji: 'Dono basu ga eki ni ikimasu ka.',
            explanation: 'どの attaches to バス, marked by が as the subject.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which question word NEVER takes the particle に?',
        audioText: 'いつ',
        options: [
          { label: 'いつ', sublabel: 'when', isCorrect: true },
          { label: 'どこ', sublabel: 'where', isCorrect: false },
          { label: 'だれ', sublabel: 'who', isCorrect: false }
        ],
        gentleTip: 'You can say どこに and だれに, but いつ stands alone without に.'
      },
      {
        prompt: 'Which one fits before a noun: "＿＿＿ ほんが すきですか" (What kind of books do you like?)',
        audioText: 'どんな ほんが すきですか',
        options: [
          { label: 'どんな', sublabel: 'what kind of', isCorrect: true },
          { label: 'どう', sublabel: 'how', isCorrect: false },
          { label: 'どれ', sublabel: 'which one', isCorrect: false }
        ],
        gentleTip: 'どんな always pairs with a noun right after it.'
      },
      {
        prompt: 'You want to ask how many oranges are on the table. Which word do you use?',
        audioText: 'いくつ',
        options: [
          { label: 'いくつ', sublabel: 'how many', isCorrect: true },
          { label: 'いくら', sublabel: 'how much (money)', isCorrect: false },
          { label: 'どの', sublabel: 'which', isCorrect: false }
        ],
        gentleTip: 'いくら is for money; いくつ is for counting objects.'
      }
    ]
  },

  // ============================================================================
  // CHAPTER 231: Joining Sentences Smoothly
  // ============================================================================
  {
    id: 'v2-ch31',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 231,
    title: 'Joining Sentences Smoothly',
    subtitle: 'Connect your ideas like a storyteller with そして, それから, でも, だから, and それに',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Bridge Words Make Your Japanese Flow',
        body: [
          "When you first start speaking Japanese, it is totally normal to say one short sentence at a time: \"I woke up at seven. I ate bread. I went to school.\" That works, but it can sound a little choppy—like reading a grocery list!",
          "To sound warm and natural, Japanese speakers use short bridge words at the start of the next sentence. These five little connectors tell your listener whether you are adding an event, showing a contrast, giving a reason, or piling on one more good point."
        ],
        comparison: {
          leftLabel: 'Choppy List',
          leftText: 'あめです。いえに います。',
          rightLabel: 'Smooth Connection',
          rightText: 'あめです。だから、いえに います。\n(It is raining. So, I am staying home.)'
        },
        takeaway: 'Put a connector at the start of your second sentence to show how two thoughts relate.'
      },
      {
        kind: 'items',
        heading: 'The Five Essential Connectors',
        intro: 'Learn the job of each bridge word. Notice how each one sets up a different kind of "next" thought.',
        itemType: 'vocab',
        items: [
          {
            id: 'conn-soshite',
            japanese: 'そして',
            romaji: 'soshite',
            english: 'and / and then',
            whyAndHow: 'Connects two equal facts or actions smoothly: "This happened, and this also happened."',
            audioText: 'そして'
          },
          {
            id: 'conn-sorekara',
            japanese: 'それから',
            romaji: 'sorekara',
            english: 'and after that / also',
            whyAndHow: 'Great for step-by-step stories in time order ("First A. After that, B.") or adding another item to a list.',
            audioText: 'それから'
          },
          {
            id: 'conn-demo',
            japanese: 'でも',
            romaji: 'demo',
            english: 'but / however',
            whyAndHow: 'Signals a turn or surprise: "The test was hard. However, I passed!"',
            audioText: 'でも'
          },
          {
            id: 'conn-dakara',
            japanese: 'だから',
            romaji: 'dakara',
            english: 'so / therefore',
            whyAndHow: 'Shows cause and effect. Sentence 1 is the reason; Sentence 2 is the result.',
            audioText: 'だから'
          },
          {
            id: 'conn-soreni',
            japanese: 'それに',
            romaji: 'soreni',
            english: 'moreover / on top of that',
            whyAndHow: 'Adds extra support in the same direction: "This café is cheap. On top of that, the coffee is delicious!"',
            audioText: 'それに'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Choosing Between そして, それから, and それに',
        formula: 'Sentence 1。 + [Connector]、 + Sentence 2。',
        formulaMeaning: 'Keep each sentence tidy and let the bridge word do the linking',
        whyItWorks: 'All five connectors love sitting right at the beginning of Sentence 2, often followed by a small pause (comma). Use それから when time moves forward ("after that"), それに when stacking another reason or compliment, and だから when Sentence 1 causes Sentence 2.',
        examples: [
          {
            japanese: 'きょうは しゅくだいを しました。それから、ゲームを しました。',
            romaji: 'Kyou wa shukudai o shimashita. Sorekara, geemu o shimashita.',
            english: 'Today I did my homework. After that, I played video games.',
            breakdown: 'それから shows that gaming happened next in time.'
          },
          {
            japanese: 'この へやは ひろいです。それに、とても あかるいです。',
            romaji: 'Kono heya wa hiroi desu. Soreni, totemo akarui desu.',
            english: 'This room is spacious. Moreover, it is very bright.',
            breakdown: 'それに stacks a second positive feature onto the first.'
          },
          {
            japanese: 'ねむいです。でも、まだ ねません。',
            romaji: 'Nemui desu. Demo, mada nemasen.',
            english: "I'm sleepy. But I'm not going to sleep yet.",
            breakdown: 'でも flips the expectation.'
          },
          {
            japanese: 'バスが こなかった。だから、あるいて かえりました。',
            romaji: 'Basu ga konakatta. Dakara, aruite kaerimashita.',
            english: "The bus didn't come. So I walked home.",
            breakdown: 'だから connects the problem to the result.'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Weekend Diary: A Rainy Sunday',
        title: 'あめの にちようび',
        paragraphs: [
          {
            japanese: 'きのうは あさから たくさん あめが ふりました。だから、どこにも いきませんでした。',
            romaji: 'Kinou wa asa kara takusan ame ga furimashita. Dakara, doko ni mo ikimasen deshita.',
            english: "Yesterday it rained hard from the morning. So, I didn't go anywhere."
          },
          {
            japanese: 'まず、あたたかい コーヒーを のみました。それから、あたらしい ほんを よみました。',
            romaji: 'Mazu, atatakai koohii o nomimashita. Sorekara, atarashii hon o yomimashita.',
            english: 'First, I drank warm coffee. After that, I read a new book.'
          },
          {
            japanese: 'その ほんは すこし むずかしかったです。でも、とても おもしろかったです。',
            romaji: 'Sono hon wa sukoshi muzukashikatta desu. Demo, totemo omoshirokatta desu.',
            english: 'That book was a little difficult. However, it was very interesting.'
          },
          {
            japanese: 'いえは しずかでした。それに、おんがくも すてきでした。とても いい いちにちでした。',
            romaji: 'Ie wa shizuka deshita. Soreni, ongaku mo suteki deshita. Totemo ii ichinichi deshita.',
            english: 'The house was quiet. On top of that, the music was lovely too. It was a wonderful day.'
          }
        ],
        questions: [
          {
            question: 'Why did the writer stay home yesterday?',
            options: ['Because it rained hard', 'Because they were sick', 'Because the train stopped'],
            answer: 'Because it rained hard'
          },
          {
            question: 'What did the writer do right after drinking coffee?',
            options: ['Read a new book', 'Watched TV', 'Cooked dinner'],
            answer: 'Read a new book'
          },
          {
            question: 'How was the book?',
            options: ['A little difficult, but very interesting', 'Easy and short', 'Boring'],
            answer: 'A little difficult, but very interesting'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Choose the Logical Bridge',
        instructions: 'Read both sentences carefully and pick the connector that makes the logic click.',
        exercises: [
          {
            prompt: 'The movie was long, yet it was fun.',
            sentenceWithBlank: 'えいがは ながかったです。＿＿＿、おもしろかったです。',
            options: ['でも', 'だから', 'それから'],
            answer: 'でも',
            explanation: 'Being long vs. being interesting is a contrast, so でも ("but") fits.'
          },
          {
            prompt: 'I forgot my wallet, so I could not buy lunch.',
            sentenceWithBlank: 'さいふを わすれました。＿＿＿、ひるごはんを かえませんでした。',
            options: ['それに', 'だから', 'でも'],
            answer: 'だから',
            explanation: 'Forgetting the wallet caused the result, so use だから ("so").'
          },
          {
            prompt: 'This restaurant is delicious. On top of that, it is close to the station.',
            sentenceWithBlank: 'この みせは おいしいです。＿＿＿、えきから ちかいです。',
            options: ['それに', 'でも', 'だから'],
            answer: 'それに',
            explanation: 'Adding a second good point takes それに ("moreover").'
          },
          {
            prompt: 'I brushed my teeth. After that, I went to bed.',
            sentenceWithBlank: 'はを みがきました。＿＿＿、ねました。',
            options: ['それから', 'でも', 'だから'],
            answer: 'それから',
            explanation: 'One action happening after another in time uses それから.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Link Two Thoughts Together',
        instructions: 'Arrange the tiles to form a smooth two-sentence response.',
        exercises: [
          {
            englishPrompt: "It's cold today. So I'm wearing a coat.",
            tiles: ['きょうは さむいです。', 'だから、', 'コートを きています。'],
            correctSentence: 'きょうはさむいです。だから、コートをきています。',
            romaji: 'Kyou wa samui desu. Dakara, kooto o kite imasu.',
            explanation: 'Reason first, then だから, then the result.'
          },
          {
            englishPrompt: 'I ate dinner. After that, I took a walk.',
            tiles: ['ばんごはんを たべました。', 'それから、', 'さんぽしました。'],
            correctSentence: 'ばんごはんをたべました。それから、さんぽしました。',
            romaji: 'Bangohan o tabemashita. Sorekara, sanpo shimashita.',
            explanation: 'それから links the first action to the next action in time.'
          },
          {
            englishPrompt: 'Japanese kanji is hard. However, it is fun.',
            tiles: ['かんじは むずかしいです。', 'でも、', 'たのしいです。'],
            correctSentence: 'かんじはむずかしいです。でも、たのしいです。',
            romaji: 'Kanji wa muzukashii desu. Demo, tanoshii desu.',
            explanation: 'でも introduces the positive contrast.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which connector means "so / therefore"?',
        audioText: 'だから',
        options: [
          { label: 'だから', sublabel: 'dakara', isCorrect: true },
          { label: 'でも', sublabel: 'demo', isCorrect: false },
          { label: 'それから', sublabel: 'sorekara', isCorrect: false }
        ],
        gentleTip: 'だから connects a reason to its result.'
      },
      {
        prompt: 'Which word is best for adding a second compliment: "安い (cheap). ＿＿＿、おいしい (delicious)."',
        audioText: 'それに',
        options: [
          { label: 'それに', sublabel: 'moreover / on top of that', isCorrect: true },
          { label: 'でも', sublabel: 'but', isCorrect: false },
          { label: 'だから', sublabel: 'so', isCorrect: false }
        ],
        gentleTip: 'それに piles on another supporting point in the same direction.'
      },
      {
        prompt: 'Which connector shows a sequence of actions in time ("After that...")?',
        audioText: 'それから',
        options: [
          { label: 'それから', sublabel: 'and after that', isCorrect: true },
          { label: 'でも', sublabel: 'however', isCorrect: false },
          { label: 'だから', sublabel: 'therefore', isCorrect: false }
        ],
        gentleTip: 'それから literally means "from that point"—perfect for step-by-step stories.'
      }
    ]
  },

  // ============================================================================
  // CHAPTER 232: Verbs of Giving, Lending, Borrowing & Teaching
  // ============================================================================
  {
    id: 'v2-ch32',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 232,
    title: 'Giving, Lending, Borrowing & Teaching',
    subtitle: 'Keep the direction straight with 貸す/借りる and 教える/習う',
    tag: 'Verbs',
    pages: [
      {
        kind: 'concept',
        heading: 'Think of Exchange Verbs as a Two-Way Street',
        body: [
          "In English, people sometimes say \"Can you borrow me a pen?\" when they mean \"lend.\" In Japanese, the direction is crystal clear because every exchange verb points either OUTWARD (from the giver to someone else) or INWARD (from someone else to the receiver).",
          "Once you picture which way the item or knowledge is moving, choosing the right verb becomes effortless. And here is the best news: the partner in the exchange almost always takes the particle に!"
        ],
        comparison: {
          leftLabel: 'Moving Outward (You -> Partner)',
          leftText: 'かす (lend) / おしえる (teach) / あげる (give)\nともだちに ペンを かします。',
          rightLabel: 'Moving Inward (Partner -> You)',
          rightText: 'かりる (borrow) / ならう (learn) / もらう (receive)\nともだちに ペンを かります。'
        },
        takeaway: 'Always ask yourself: Is the item or skill going OUT (貸す / 教える) or coming IN (借りる / 習う)?'
      },
      {
        kind: 'items',
        heading: 'Six Core Exchange Verbs',
        intro: 'Notice how they come in natural pairs—one for each side of the transaction.',
        itemType: 'vocab',
        items: [
          {
            id: 'ex-kasu',
            japanese: '貸す（かす）',
            romaji: 'kasu',
            english: 'to lend',
            whyAndHow: 'Group 1 (u-verb): かします. You hand something to someone temporarily. Partner takes に: ともだちに かします.',
            audioText: 'かす'
          },
          {
            id: 'ex-kariru',
            japanese: '借りる（かりる）',
            romaji: 'kariru',
            english: 'to borrow / rent',
            whyAndHow: 'Group 2 (ru-verb): かります. You take something temporarily. You can use に or から for the person you borrow from!',
            audioText: 'かりる'
          },
          {
            id: 'ex-oshieru',
            japanese: '教える（おしえる）',
            romaji: 'oshieru',
            english: 'to teach / tell',
            whyAndHow: 'Group 2 (ru-verb): おしえます. Also means "to tell" an address or phone number: でんわばんごうを おしえてください.',
            audioText: 'おしえる'
          },
          {
            id: 'ex-narau',
            japanese: '習う（ならう）',
            romaji: 'narau',
            english: 'to learn (from a teacher/person)',
            whyAndHow: 'Group 1 (u-verb): ならいます. Used when someone teaches you a skill like piano, swimming, or Japanese.',
            audioText: 'ならう'
          },
          {
            id: 'ex-ageru',
            japanese: 'あげる',
            romaji: 'ageru',
            english: 'to give',
            whyAndHow: 'Group 2 (ru-verb): あげます. Giving a gift to someone else (never used when someone gives to YOU!).',
            audioText: 'あげる'
          },
          {
            id: 'ex-morau',
            japanese: 'もらう',
            romaji: 'morau',
            english: 'to receive / get',
            whyAndHow: 'Group 1 (u-verb): もらいます. Receiving from someone: ははに とけいを もらいました.',
            audioText: 'もらう'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Building Exchange Sentences With に and から',
        formula: '[Giver/Receiver] は [Partner] に（から） [Object] を [Verb]',
        formulaMeaning: 'Mark the other person with に (or から when borrowing/receiving)',
        whyItWorks: 'Because the subject (marked by は or が) is the one doing the verb, に always points to the OTHER person in the deal. With inward verbs like 借りる, 習う, and もらう, you can use either に or から ("from")—and から is especially handy when borrowing from a place like a library!',
        examples: [
          {
            japanese: 'わたしは ともだちに かさを かしました。',
            romaji: 'Watashi wa tomodachi ni kasa o kashimashita.',
            english: 'I lent an umbrella to my friend.',
            breakdown: 'ともだちに = to my friend; かしました = lent.'
          },
          {
            japanese: 'としょかんで ほんを かりました。',
            romaji: 'Toshokan de hon o karimashita.',
            english: 'I borrowed a book at the library.',
            breakdown: 'Use で for the place where you borrow, or としょかんから.'
          },
          {
            japanese: 'たなか先生に にほんごを ならっています。',
            romaji: 'Tanaka-sensei ni nihongo o naratte imasu.',
            english: 'I am learning Japanese from Tanaka-sensei.',
            breakdown: 'Teacher + に + subject + を + ならっています.'
          },
          {
            japanese: '妹に ピアノを おしえました。',
            romaji: 'Imouto ni piano o oshiemashita.',
            english: 'I taught my younger sister piano.',
            breakdown: 'Learner + に + skill + を + おしえました.'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'In the Campus Study Lounge',
        setting: 'Ken forgot his pencil case and asks Yuna for help before their kanji quiz.',
        lines: [
          {
            speaker: 'Ken',
            japanese: 'あ、ペンを わすれました！すみません、ペンを かしてください。',
            romaji: 'A, pen o wasuremashita! Sumimasen, pen o kashite kudasai.',
            english: 'Oh, I forgot my pen! Excuse me, please lend me a pen.'
          },
          {
            speaker: 'Yuna',
            japanese: 'いいですよ、どうぞ。あ、この かんじの よみかたを おしえてくれませんか。',
            romaji: 'Ii desu yo, douzo. A, kono kanji no yomikata o oshiete kuremasen ka.',
            english: 'Sure, here you go. Oh, could you tell me how to read this kanji?'
          },
          {
            speaker: 'Ken',
            japanese: 'もちろんです。きのう、先生に ならったばかりですよ。',
            romaji: 'Mochiron desu. Kinou, sensei ni naratta bakari desu yo.',
            english: 'Of course! I just learned it from the teacher yesterday.'
          },
          {
            speaker: 'Yuna',
            japanese: 'わあ、ありがとうございます！テストの あとで ノートも かりますね。',
            romaji: 'Waa, arigatou gozaimasu! Tesuto no ato de nooto mo karimasu ne.',
            english: "Wow, thank you! I'll borrow your notebook after the test too, okay?"
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Check the Direction!',
        instructions: 'Read who is doing the action and choose the verb that matches the direction.',
        exercises: [
          {
            prompt: 'You want to borrow a friend’s eraser.',
            sentenceWithBlank: 'ともだちに けしゴムを ＿＿＿。',
            options: ['かしました', 'かりました', 'おしえました'],
            answer: 'かりました',
            explanation: 'Since the eraser is coming TO you from your friend, use かりました (borrowed).'
          },
          {
            prompt: 'Your older brother teaches you how to cook.',
            sentenceWithBlank: 'あには わたしに りょうりを ＿＿＿。',
            options: ['ならいます', 'おしえます', 'かります'],
            answer: 'おしえます',
            explanation: 'Your brother is the subject (あには), and he sends knowledge out to you: おしえます.'
          },
          {
            prompt: 'You are learning karate from a teacher.',
            sentenceWithBlank: 'わたしは 先生に からてを ＿＿＿。',
            options: ['ならっています', 'おしえています', 'かしています'],
            answer: 'ならっています',
            explanation: 'You are receiving instruction from the teacher, so use ならっています.'
          },
          {
            prompt: 'I lent 500 yen to my younger brother.',
            sentenceWithBlank: 'おとうとに 五百円を ＿＿＿。',
            options: ['かりました', 'かしました', 'もらいました'],
            answer: 'かしました',
            explanation: 'Money went outward from you to your brother: かしました.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build Exchange Sentences',
        instructions: 'Put the tiles in order to form a natural sentence.',
        exercises: [
          {
            englishPrompt: 'I borrowed a dictionary from my teacher.',
            tiles: ['先生に', 'じしょを', 'かりました。'],
            correctSentence: '先生にじしょをかりました。',
            romaji: 'Sensei ni jisho o karimashita.',
            explanation: 'Partner + に, object + を, then かりました.'
          },
          {
            englishPrompt: 'Please tell me your email address.',
            tiles: ['メールアドレスを', 'おしえて', 'ください。'],
            correctSentence: 'メールアドレスをおしえてください。',
            romaji: 'Meeru adoresu o oshiete kudasai.',
            explanation: 'おしえてください is the polite way to ask someone to tell or teach you something.'
          },
          {
            englishPrompt: 'I got flowers from my friend.',
            tiles: ['ともだちから', 'はなを', 'もらいました。'],
            correctSentence: 'ともだちからはなをもらいました。',
            romaji: 'Tomodachi kara hana o moraimashita.',
            explanation: 'With もらいました, either に or から can mark the giver.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which verb means "to borrow"?',
        audioText: 'かりる',
        options: [
          { label: '借りる（かりる）', sublabel: 'borrow', isCorrect: true },
          { label: '貸す（かす）', sublabel: 'lend', isCorrect: false },
          { label: '教える（おしえる）', sublabel: 'teach', isCorrect: false }
        ],
        gentleTip: 'Remember: kaRIru = receive in (borrow); kaSu = send out (lend).'
      },
      {
        prompt: 'Which particle marks the person you learn something from?',
        audioText: 'せんせいに ならいます',
        options: [
          { label: 'に / から', isCorrect: true },
          { label: 'を', isCorrect: false },
          { label: 'へ', isCorrect: false }
        ],
        gentleTip: 'Say 先生に ならいます (or 先生から ならいます).'
      },
      {
        prompt: 'How do you ask "Please lend me your umbrella"?',
        audioText: 'かさを かしてください',
        options: [
          { label: 'かさを かしてください。', isCorrect: true },
          { label: 'かさを かりてください。', isCorrect: false },
          { label: 'かさを あげてください。', isCorrect: false }
        ],
        gentleTip: 'You are asking the OTHER person to lend it to you, so use かしてください.'
      }
    ]
  },

  // ============================================================================
  // CHAPTER 233: Talking About Skills & Languages
  // ============================================================================
  {
    id: 'v2-ch33',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 233,
    title: 'Talking About Skills & Languages',
    subtitle: 'Say what you can do, understand, and excel at with 〜ができます, 〜が上手です, and 〜が分かります',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Why Skills Use が Instead of を',
        body: [
          "In English, we say \"I understand Japanese\" as if \"understand\" is an action you do TO Japanese. In Japanese, understanding and ability work differently: the language or skill is the subject that comes into focus, so it takes the particle が!",
          "Literally, 日本語が 分かります means \"Japanese is clear/understood (to me),\" and ピアノが できます means \"Piano is doable (by me).\" That is why you will always see が—never を—before できます, 分かります, and 上手です."
        ],
        comparison: {
          leftLabel: 'Common Slip (avoid)',
          leftText: 'にほんごを わかります。\nピアノを できます。',
          rightLabel: 'Natural Japanese (use が!)',
          rightText: 'にほんごが わかります。\nピアノが できます。'
        },
        takeaway: 'With できます, 分かります, and 上手です, mark the skill or language with が.'
      },
      {
        kind: 'items',
        heading: 'Core Skill & Ability Expressions',
        intro: 'Use these expressions to talk about languages, hobbies, and everyday talents.',
        itemType: 'vocab',
        items: [
          {
            id: 'sk-dekimasu',
            japanese: '〜ができます',
            romaji: '~ ga dekimasu',
            english: 'can do ~ / is possible',
            whyAndHow: 'Works with nouns (りょうりが できます) and verb phrases (およぐことが できます).',
            audioText: 'できます'
          },
          {
            id: 'sk-wakarimasu',
            japanese: '〜が分かります',
            romaji: '~ ga wakarimasu',
            english: 'understand ~',
            whyAndHow: 'Used for languages, directions, or explanations. Negative: 分かりません (I don’t understand).',
            audioText: 'わかります'
          },
          {
            id: 'sk-jouzu',
            japanese: '〜が上手です（じょうず）',
            romaji: '~ ga jouzu desu',
            english: 'good at ~ / skilled at ~',
            whyAndHow: 'A warm compliment for someone else! Say にほんごが じょうずですね to praise a friend.',
            audioText: 'じょうずです'
          },
          {
            id: 'sk-tokui',
            japanese: '〜が得意です（とくい）',
            romaji: '~ ga tokui desu',
            english: 'strong at ~ / one’s specialty',
            whyAndHow: 'Great for talking about YOUR OWN strong point without sounding boastful: りょうりが とくいです.',
            audioText: 'とくいです'
          },
          {
            id: 'sk-heta',
            japanese: '〜が下手です（へた）',
            romaji: 'ga heta desu',
            english: 'poor at ~ / not skilled at ~',
            whyAndHow: 'Be careful calling other people 下手—it is quite blunt! Use it playfully about yourself, or soften it to あまり じょうずじゃありません.',
            audioText: 'へたです'
          },
          {
            id: 'sk-sukoshi',
            japanese: 'すこし / ぜんぜん〜ません',
            romaji: 'sukoshi / zenzen ~ masen',
            english: 'a little / not at all',
            whyAndHow: 'Degree adverbs add realism: すこし 分かります (I understand a little) or ぜんぜん できません (I can’t do it at all).',
            audioText: 'すこしわかります'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'The Art of Polite Modesty',
        tipTitle: 'Never Call Yourself 上手 (じょうず)!',
        body: [
          "If a Japanese friend tells you にほんごが じょうずですね (\"Your Japanese is really good!\"), your instinct might be to say \"Thank you, yes, I am 上手!\" In Japan, though, calling yourself 上手 sounds like bragging.",
          "Instead, people smile and deflect politely with いいえ、まだまだです (\"No, I still have a long way to go\") or すこしだけです (\"Just a little\"). When talking about your own talents in an interview or introduction, use 得意です (とくいです, \"it's my strong point\") or 〜ができます instead."
        ],
        commonMistake: {
          wrong: 'わたしは りょうりが じょうずです。',
          right: 'わたしは りょうりが すきです。／ とくいです。',
          why: '上手 is a compliment we give to others; for yourself, use 好きです, できます, or 得意です.'
        }
      },
      {
        kind: 'builder',
        heading: 'Saying "I Can [Verb]" With ことができます',
        formula: '[Dictionary-Form Verb] + こと + が できます',
        formulaMeaning: 'Turn any verb into a noun ("doing ~") so it fits before ができます',
        whyItWorks: 'Because が only attaches to nouns, you cannot put a raw verb like およぐ (swim) directly before ができます. Adding こと wraps the verb into a neat noun package: およぐこと ("swimming"). Then add ができます!',
        examples: [
          {
            japanese: 'わたしは かんじを よむことが できます。',
            romaji: 'Watashi wa kanji o yomu koto ga dekimasu.',
            english: 'I can read kanji.',
            breakdown: 'よむ (dictionary form) + こと + が できます.'
          },
          {
            japanese: 'ここで しゃしんを とることが できますか。',
            romaji: 'Koko de shashin o toru koto ga dekimasu ka.',
            english: 'Can I take photos here?',
            breakdown: 'とる + こと + が できますか = "Is taking photos possible?"'
          },
          {
            japanese: 'はやく おきることが できません。',
            romaji: 'Hayaku okiru koto ga dekimasen.',
            english: 'I cannot wake up early.',
            breakdown: 'Change できます to できません for "cannot."'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Getting to Know a New Coworker',
        setting: 'During lunch break, Sara chats with her new teammate, Daiki.',
        lines: [
          {
            speaker: 'Daiki',
            japanese: 'サラさんは えいごの ほかに、なにが できますか。',
            romaji: 'Sara-san wa eigo no hoka ni, nani ga dekimasu ka.',
            english: 'Sara, besides English, what else can you speak or do?'
          },
          {
            speaker: 'Sara',
            japanese: 'スペインごが すこし わかります。あと、りょうりが とくいです。',
            romaji: 'Supeingo ga sukoshi wakarimasu. Ato, ryouri ga tokui desu.',
            english: "I understand a little Spanish. Also, cooking is my strong point."
          },
          {
            speaker: 'Daiki',
            japanese: 'すごいですね！どんな りょうりを つくることが できますか。',
            romaji: 'Sugoi desu ne! Donna ryouri o tsukuru koto ga dekimasu ka.',
            english: 'That’s awesome! What kind of dishes can you make?'
          },
          {
            speaker: 'Sara',
            japanese: 'パスタや カレーが つくれます。ダイキさんは うたが じょうずですね！',
            romaji: 'Pasuta ya karee ga tsukuremasu. Daiki-san wa uta ga jouzu desu ne!',
            english: "I can make pasta and curry. Daiki, you're really good at singing, aren't you!"
          },
          {
            speaker: 'Daiki',
            japanese: 'いいえ、まだまだです。でも、カラオケは だいすきです！',
            romaji: 'Iie, madamada desu. Demo, karaoke wa daisuki desu!',
            english: 'No, I still have a long way to go. But I love karaoke!'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Skills & Particles Check',
        instructions: 'Choose the right particle or expression for each sentence.',
        exercises: [
          {
            prompt: 'Say that you understand Japanese a little.',
            sentenceWithBlank: 'にほんご＿＿＿ すこし わかります。',
            options: ['を', 'が', 'に'],
            answer: 'が',
            explanation: '分かります always takes が for the thing understood.'
          },
          {
            prompt: 'Turn the verb ひく (play an instrument) into "I can play."',
            sentenceWithBlank: 'ギターを ひく＿＿＿が できます。',
            options: ['こと', 'もの', 'の'],
            answer: 'こと',
            explanation: 'Dictionary form + こと + が できます means "can do [verb]."'
          },
          {
            prompt: 'Compliment your friend on their drawing.',
            sentenceWithBlank: 'えが とても ＿＿＿ですね！',
            options: ['じょうず', 'へた', 'ぜんぜん'],
            answer: 'じょうず',
            explanation: 'じょうず (skilled/good at) is the warm compliment to give others.'
          },
          {
            prompt: 'Say you cannot swim at all.',
            sentenceWithBlank: 'ぜんぜん およぐことが ＿＿＿。',
            options: ['できます', 'できません', 'わかります'],
            answer: 'できません',
            explanation: 'ぜんぜん ("not at all") pairs with a negative verb: できません.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which particle goes before できます and 分かります?',
        audioText: 'にほんごが わかります',
        options: [
          { label: 'が', isCorrect: true },
          { label: 'を', isCorrect: false },
          { label: 'で', isCorrect: false }
        ],
        gentleTip: 'Always use が with ability and understanding verbs.'
      },
      {
        prompt: 'How do you say "I can drive a car" using ことができます?',
        audioText: 'くるまを うんてんすることが できます',
        options: [
          { label: 'くるまを うんてんすることが できます。', isCorrect: true },
          { label: 'くるまを うんてん できます。', isCorrect: false },
          { label: 'くるまを うんてんして できます。', isCorrect: false }
        ],
        gentleTip: 'Attach こと directly to the dictionary form うんてんする, then add ができます.'
      },
      {
        prompt: 'If someone says 日本語が 上手ですね, how should you reply modestly?',
        audioText: 'いいえ、まだまだです',
        options: [
          { label: 'いいえ、まだまだです。', sublabel: 'No, I still have a long way to go.', isCorrect: true },
          { label: 'はい、じょうずです。', sublabel: 'Yes, I am skilled.', isCorrect: false },
          { label: 'ぜんぜん じょうずです。', sublabel: 'grammatically incorrect', isCorrect: false }
        ],
        gentleTip: 'いいえ、まだまだです is the classic, friendly modest reply.'
      }
    ]
  },

  // ============================================================================
  // CHAPTER 234: Basic Kanji Deep Dive 7: Numbers, Time & Money Compounds
  // ============================================================================
  {
    id: 'v2-ch34',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 234,
    title: 'Kanji Deep Dive 7: Time & Schedule Compounds',
    subtitle: 'Snap kanji together like building blocks: 午前, 午後, 毎日, 毎週, 今年, 来年',
    tag: 'Kanji',
    pages: [
      {
        kind: 'concept',
        heading: 'How Two Simple Kanji Snap Together',
        body: [
          "You already know single kanji like 日 (day), 週 (week), 年 (year), 前 (before), and 後 (after). Now comes the fun part: when you snap two simple kanji together, they form super-useful everyday words!",
          "In compounds, kanji usually use their crisp \"team-up\" reading (on'yomi), though a few common ones like 今年 (ことし) have special traditional readings. Learning them in matching pairs—like 午前/午後 or 今年/来年—cuts your memory work in half."
        ],
        comparison: {
          leftLabel: 'Single Kanji',
          leftText: '前 (before) + 午 (noon)\n毎 (every) + 日 (day)',
          rightLabel: 'Everyday Compound',
          rightText: '午前 (ごぜん · a.m.)\n毎日 (まいにち · every day)'
        },
        takeaway: 'Time compounds follow neat patterns: 前/後 for a.m./p.m., 毎 for "every," and 先/今/来 for past/present/future.'
      },
      {
        kind: 'items',
        heading: 'Eight Essential Time & Schedule Compounds',
        intro: 'Tap each card to hear the compound reading and see how the two kanji work together.',
        itemType: 'kanji',
        items: [
          {
            id: 'kj-gozen',
            japanese: '午前',
            romaji: 'gozen',
            english: 'morning / a.m.',
            whyAndHow: '午 (noon) + 前 (before) = before noon! Example: 午前九時 (9:00 a.m.).',
            audioText: 'ごぜん'
          },
          {
            id: 'kj-gogo',
            japanese: '午後',
            romaji: 'gogo',
            english: 'afternoon / p.m.',
            whyAndHow: '午 (noon) + 後 (after) = after noon! Example: 午後三時 (3:00 p.m.).',
            audioText: 'ごご'
          },
          {
            id: 'kj-mainichi',
            japanese: '毎日',
            romaji: 'mainichi',
            english: 'every day',
            whyAndHow: '毎 (every) + 日 (day). Notice 日 is read にち here.',
            audioText: 'まいにち'
          },
          {
            id: 'kj-maishuu',
            japanese: '毎週',
            romaji: 'maishuu',
            english: 'every week',
            whyAndHow: '毎 (every) + 週 (week). Great for weekly habits: 毎週土曜日.',
            audioText: 'まいしゅう'
          },
          {
            id: 'kj-maitsuki',
            japanese: '毎月',
            romaji: 'maitsuki',
            english: 'every month',
            whyAndHow: '毎 (every) + 月 (month). Here 月 is read つき (maitsuki).',
            audioText: 'まいつき'
          },
          {
            id: 'kj-kotoshi',
            japanese: '今年',
            romaji: 'kotoshi',
            english: 'this year',
            whyAndHow: '今 (now) + 年 (year). Watch out: this has a special reading, ことし (not konnen)!',
            audioText: 'ことし'
          },
          {
            id: 'kj-rainen',
            japanese: '来年',
            romaji: 'rainen',
            english: 'next year',
            whyAndHow: '来 (coming) + 年 (year) = the year coming up.',
            audioText: 'らいねん'
          },
          {
            id: 'kj-senshuu',
            japanese: '先週',
            romaji: 'senshuu',
            english: 'last week',
            whyAndHow: '先 (previous) + 週 (week). Pairs with 今週 (this week) and 来週 (next week).',
            audioText: 'せんしゅう'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'The 先・今・来 Time Grid',
        formula: '[先 / 今 / 来] + [週 (week) / 月 (month) / 年 (year)]',
        formulaMeaning: 'One three-kanji pattern unlocks nine time words!',
        whyItWorks: 'Picture a timeline: 先 (previous) is behind you, 今 (now) is under your feet, and 来 (coming) is ahead of you. Snap them onto 週, 月, or 年, and you can talk about any week, month, or year.',
        examples: [
          {
            japanese: '先週、友だちと えいがを 見ました。',
            romaji: 'Senshuu, tomodachi to eiga o mimashita.',
            english: 'Last week, I watched a movie with my friend.',
            breakdown: '先週 (last week) pairs naturally with past tense.'
          },
          {
            japanese: '来年の なつに 日本へ 行きます。',
            romaji: 'Rainen no natsu ni Nihon e ikimasu.',
            english: 'I will go to Japan next summer.',
            breakdown: '来年 + の + なつ ("next year’s summer").'
          },
          {
            japanese: '毎日、午前七時に おきます。',
            romaji: 'Mainichi, gozen shichiji ni okimasu.',
            english: 'Every day, I wake up at 7:00 a.m.',
            breakdown: '午前 comes BEFORE the hour in Japanese!'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'A Busy Planner',
        title: 'わたしの よてい',
        paragraphs: [
          {
            japanese: 'わたしは 毎日 午前八時に おきます。そして、あさごはんを たべます。',
            romaji: 'Watashi wa mainichi gozen hachiji ni okimasu. Soshite, asagohan o tabemasu.',
            english: 'I wake up at 8:00 a.m. every day. And then I eat breakfast.'
          },
          {
            japanese: '毎週 水よう日の 午後に にほんごの クラスが あります。',
            romaji: 'Maishuu suiyoubi no gogo ni nihongo no kurasu ga arimasu.',
            english: 'Every Wednesday afternoon, I have Japanese class.'
          },
          {
            japanese: '先週は とても いそがしかったです。でも、今週は すこし ひまです。',
            romaji: 'Senshuu wa totemo isogashikatta desu. Demo, konshuu wa sukoshi hima desu.',
            english: 'Last week was very busy. However, this week I have a little free time.'
          },
          {
            japanese: '今年の ふゆは さむいですが、来年の はるに きょうとへ りょこうします。',
            romaji: 'Kotoshi no fuyu wa samui desu ga, rainen no haru ni Kyouto e ryokou shimasu.',
            english: 'This winter is cold, but next spring I will travel to Kyoto.'
          }
        ],
        questions: [
          {
            question: 'When is the writer’s Japanese class?',
            options: ['Every Wednesday afternoon', 'Every Monday morning', 'Every Friday night'],
            answer: 'Every Wednesday afternoon'
          },
          {
            question: 'How was last week?',
            options: ['Very busy', 'Very relaxing', 'Rainy'],
            answer: 'Very busy'
          },
          {
            question: 'When will the writer travel to Kyoto?',
            options: ['Next spring', 'This winter', 'Last week'],
            answer: 'Next spring'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Match the Kanji Compound',
        instructions: 'Choose the right reading or kanji compound for each sentence.',
        exercises: [
          {
            prompt: 'How do you read 今年?',
            sentenceWithBlank: '＿＿＿の あきに テストが あります。',
            options: ['ことし', 'こんねん', 'らいねん'],
            answer: 'ことし',
            explanation: '今年 has the special reading ことし ("this year").'
          },
          {
            prompt: 'Choose the kanji for "p.m. / afternoon."',
            sentenceWithBlank: '＿＿＿二時に かいぎが あります。',
            options: ['午前', '午後', '毎日'],
            answer: '午後',
            explanation: '午 (noon) + 後 (after) = 午後 (p.m.).'
          },
          {
            prompt: 'Choose the kanji for "every week."',
            sentenceWithBlank: '＿＿＿、テニスを します。',
            options: ['毎日', '毎週', '先週'],
            answer: '毎週',
            explanation: '毎 (every) + 週 (week) = 毎週 (every week).'
          },
          {
            prompt: 'Choose the kanji for "next year."',
            sentenceWithBlank: '＿＿＿、だいがくに はいります。',
            options: ['今年', '来年', '先週'],
            answer: '来年',
            explanation: '来 (coming) + 年 (year) = 来年 (next year).'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Time-Compound Sentences',
        instructions: 'Put the tiles in order to make a natural sentence.',
        exercises: [
          {
            englishPrompt: 'I study Japanese every day at 7:00 p.m.',
            tiles: ['毎日', '午後七時に', 'にほんごを べんきょうします。'],
            correctSentence: '毎日午後七時ににほんごをべんきょうします。',
            romaji: 'Mainichi gogo shichiji ni nihongo o benkyou shimasu.',
            explanation: 'General frequency (毎日) first, then specific time (午後七時に).'
          },
          {
            englishPrompt: 'I went to Osaka last week.',
            tiles: ['先週、', 'おおさかに', '行きました。'],
            correctSentence: '先週、おおさかに行きました。',
            romaji: 'Senshuu, Oosaka ni ikimashita.',
            explanation: '先週 sets the past time frame without needing に.'
          },
          {
            englishPrompt: 'I will buy a new car next year.',
            tiles: ['来年に', 'あたらしい くるまを', 'かいます。'],
            correctSentence: '来年にあたらしいくるまをかいます。',
            romaji: 'Rainen ni atarashii kuruma o kaimasu.',
            explanation: '来年 can stand with or without に, followed by the object and verb.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What does 午前 (ごぜん) mean?',
        audioText: 'ごぜん',
        options: [
          { label: 'a.m. (morning / before noon)', isCorrect: true },
          { label: 'p.m. (afternoon / after noon)', isCorrect: false },
          { label: 'every day', isCorrect: false }
        ],
        gentleTip: '前 means "before," so 午前 is before noon (a.m.).'
      },
      {
        prompt: 'How is 今年 read?',
        audioText: 'ことし',
        options: [
          { label: 'ことし', isCorrect: true },
          { label: 'らいねん', isCorrect: false },
          { label: 'まいつき', isCorrect: false }
        ],
        gentleTip: '今年 = ことし is one of the most common special readings in Japanese.'
      },
      {
        prompt: 'Which compound means "every month"?',
        audioText: 'まいつき',
        options: [
          { label: '毎月（まいつき）', isCorrect: true },
          { label: '毎週（まいしゅう）', isCorrect: false },
          { label: '毎日（まいにち）', isCorrect: false }
        ],
        gentleTip: '月 is month, so 毎月 is every month.'
      }
    ]
  },

  // ============================================================================
  // CHAPTER 235: Basic Kanji Deep Dive 8: Nature & People Compounds
  // ============================================================================
  {
    id: 'v2-ch35',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 235,
    title: 'Kanji Deep Dive 8: Nature & People Compounds',
    subtitle: 'Unlock the magic of 気 and 人/生 in 天気, 元気, 電気, 外国人, 大学生, and 小学生',
    tag: 'Kanji',
    pages: [
      {
        kind: 'concept',
        heading: 'The Secret Power of 気 and 人/生',
        body: [
          "Two of the friendliest kanji in all of Japanese are 気 (き, spirit/energy/air) and 人/生 (person/student). Once you recognize them, suddenly dozens of street signs, weather reports, and school words make total sense.",
          "Think of 気 as an invisible energy floating around us. Combine it with 天 (heaven/sky) and you get 天気 (weather). Combine it with 元 (origin/well) and you get 元気 (healthy/energetic). Combine it with 電 (lightning) and you get 電気 (electricity)!"
        ],
        comparison: {
          leftLabel: '気 = Energy / Air',
          leftText: '天気 (sky energy -> weather)\n元気 (root energy -> healthy)\n電気 (lightning energy -> electricity)',
          rightLabel: '人 / 生 = People / Students',
          rightText: '外国人 (outside-country person)\n小学生 (little-school student)\n大学生 (big-school student)'
        },
        takeaway: 'Look for 気 (energy) and 人/生 (people) at the end of compounds to guess their meaning right away.'
      },
      {
        kind: 'items',
        heading: 'Eight Everyday Nature & People Compounds',
        intro: 'Tap each card to hear the pronunciation and see the story inside the kanji.',
        itemType: 'kanji',
        items: [
          {
            id: 'kj-tenki',
            japanese: '天気',
            romaji: 'tenki',
            english: 'weather',
            whyAndHow: '天 (sky/heaven) + 気 (air/energy). Example: きょうは いい 天気ですね！',
            audioText: 'てんき'
          },
          {
            id: 'kj-genki',
            japanese: '元気',
            romaji: 'genki',
            english: 'healthy, energetic, fine',
            whyAndHow: '元 (origin) + 気 (energy). Works as a na-adjective: お元気ですか (How are you?).',
            audioText: 'げんき'
          },
          {
            id: 'kj-denki',
            japanese: '電気',
            romaji: 'denki',
            english: 'electricity / light',
            whyAndHow: '電 (lightning/electric) + 気 (energy). In a room, 電気を つける means "turn on the light."',
            audioText: 'でんき'
          },
          {
            id: 'kj-gaikokujin',
            japanese: '外国人',
            romaji: 'gaikokujin',
            english: 'foreigner / person from abroad',
            whyAndHow: '外 (outside) + 国 (country) + 人 (person). Literally "outside-country person."',
            audioText: 'がいこくじん'
          },
          {
            id: 'kj-nihonjin',
            japanese: '日本人',
            romaji: 'Nihonjin',
            english: 'Japanese person',
            whyAndHow: '日本 (Japan) + 人 (じん, person). Add じん to any country name for nationality!',
            audioText: 'にほんじん'
          },
          {
            id: 'kj-shougakusei',
            japanese: '小学生',
            romaji: 'shougakusei',
            english: 'elementary school student',
            whyAndHow: '小 (small) + 学 (study) + 生 (student). Simple and logical!',
            audioText: 'しょうがくせい'
          },
          {
            id: 'kj-chuugakusei',
            japanese: '中学生',
            romaji: 'chuugakusei',
            english: 'middle school student',
            whyAndHow: '中 (middle) + 学 (study) + 生 (student).',
            audioText: 'ちゅうがくせい'
          },
          {
            id: 'kj-daigakusei',
            japanese: '大学生',
            romaji: 'daigakusei',
            english: 'university / college student',
            whyAndHow: '大 (big) + 学 (study) + 生 (student).',
            audioText: 'だいがくせい'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'How Japanese Sees 気 and School Life',
        tipTitle: 'From 小・中・大 to "Reading the Air"',
        body: [
          "Japanese school levels are super easy to picture because they literally go by size: 小学校 (small school = elementary), 中学校 (middle school), and 大学 (big school = university). Add 生 to the end, and you get the student!",
          "And as for 気 (き), it shows up in dozens of daily expressions beyond weather and lights. For example, 気をつけて means \"take care\" (attach your energy/attention), and 空気を読む means \"read the air\"—noticing the mood of a room without anyone having to spell it out."
        ],
        commonMistake: {
          wrong: 'でんきを あけます (open the light)',
          right: 'でんきを つけます (turn on the light)',
          why: 'In Japanese, you "attach" (つける) lights and "erase" (けす) them, rather than opening or closing them.'
        }
      },
      {
        kind: 'dialogue',
        heading: 'Chatting With a Neighbor',
        setting: 'Mrs. Sato meets her neighbor Alex near the apartment entrance on a sunny morning.',
        lines: [
          {
            speaker: 'Mrs. Sato',
            japanese: 'おはようございます！きょうは いい 天気ですね。お元気ですか。',
            romaji: 'Ohayou gozaimasu! Kyou wa ii tenki desu ne. Ogenki desu ka.',
            english: 'Good morning! The weather is lovely today, isn’t it? How are you?'
          },
          {
            speaker: 'Alex',
            japanese: 'はい、元気です！さとうさんの おこさんは 小学生ですか。',
            romaji: 'Hai, genki desu! Satou-san no okosan wa shougakusei desu ka.',
            english: 'Yes, I’m great! Is your child an elementary school student, Mrs. Sato?'
          },
          {
            speaker: 'Mrs. Sato',
            japanese: 'いいえ、したの こは 中学生で、うえの こは 大学生ですよ。',
            romaji: 'Iie, shita no ko wa chuugakusei de, ue no ko wa daigakusei desu yo.',
            english: 'No, my younger one is in middle school, and my older one is a university student.'
          },
          {
            speaker: 'Alex',
            japanese: 'そうですか！わたしの 大学にも 外国人の 学生が たくさん いますよ。',
            romaji: 'Sou desu ka! Watashi no daigaku ni mo gaikokujin no gakusei ga takusan imasu yo.',
            english: 'Oh really! At my university too, there are many international students.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Pick the Right 気 or 人/生 Compound',
        instructions: 'Read each sentence and choose the matching kanji compound.',
        exercises: [
          {
            prompt: 'It is dark in the room, so turn on the light.',
            sentenceWithBlank: 'へやが くらいですから、＿＿＿を つけましょう。',
            options: ['電気', '天気', '元気'],
            answer: '電気',
            explanation: '電気 (でんき) means electricity or room light.'
          },
          {
            prompt: 'My younger brother is ten years old and goes to elementary school.',
            sentenceWithBlank: 'おとうとは ＿＿＿です。',
            options: ['大学生', '小学生', '外国人'],
            answer: '小学生',
            explanation: '小 (small) + 学生 = elementary school student.'
          },
          {
            prompt: 'Ask if someone is feeling well.',
            sentenceWithBlank: 'お＿＿＿ですか。',
            options: ['天気', '元気', '電気'],
            answer: '元気',
            explanation: 'お元気ですか is the standard greeting for "How are you?"'
          },
          {
            prompt: 'My older sister is studying at a university in Tokyo.',
            sentenceWithBlank: 'あねは とうきょうの ＿＿＿です。',
            options: ['小学生', '中学生', '大学生'],
            answer: '大学生',
            explanation: '大 (big) + 学生 = university student.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build Sentences With These Compounds',
        instructions: 'Arrange the tiles to form a correct sentence.',
        exercises: [
          {
            englishPrompt: 'Today is nice weather.',
            tiles: ['きょうは', 'いい', '天気ですね。'],
            correctSentence: 'きょうはいい天気ですね。',
            romaji: 'Kyou wa ii tenki desu ne.',
            explanation: 'いい goes right before 天気.'
          },
          {
            englishPrompt: 'My friend is a university student.',
            tiles: ['わたしの ともだちは', '大学生', 'です。'],
            correctSentence: 'わたしのともだちは大学生です。',
            romaji: 'Watashi no tomodachi wa daigakusei desu.',
            explanation: 'Topic + は + 大学生 + です.'
          },
          {
            englishPrompt: 'Please turn off the light.',
            tiles: ['電気を', 'けして', 'ください。'],
            correctSentence: '電気をけしてください。',
            romaji: 'Denki o keshite kudasai.',
            explanation: '電気をけす means to turn off the light.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What does 電気 (でんき) mean?',
        audioText: 'でんき',
        options: [
          { label: 'electricity / light', isCorrect: true },
          { label: 'weather', isCorrect: false },
          { label: 'healthy', isCorrect: false }
        ],
        gentleTip: '電 is lightning/electric, and 気 is energy.'
      },
      {
        prompt: 'Which kanji compound means "university student"?',
        audioText: 'だいがくせい',
        options: [
          { label: '大学生（だいがくせい）', isCorrect: true },
          { label: '小学生（しょうがくせい）', isCorrect: false },
          { label: '中学生（ちゅうがくせい）', isCorrect: false }
        ],
        gentleTip: '大 (big) + 学 + 生 = university student.'
      },
      {
        prompt: 'How do you read 外国人?',
        audioText: 'がいこくじん',
        options: [
          { label: 'がいこくじん', isCorrect: true },
          { label: 'にほんじん', isCorrect: false },
          { label: 'そとくにひと', isCorrect: false }
        ],
        gentleTip: '外 (がい) + 国 (こく) + 人 (じん) = がいこくじん.'
      }
    ]
  },

  // ============================================================================
  // CHAPTER 236: Basic Kanji Deep Dive 9: Everyday Verb & Adjective Compounds
  // ============================================================================
  {
    id: 'v2-ch36',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 236,
    title: 'Kanji Deep Dive 9: Activities & Places',
    subtitle: 'Master 読書, 買い物, 料理, 映画館, and 図書館',
    tag: 'Kanji',
    pages: [
      {
        kind: 'concept',
        heading: 'From Everyday Actions to Public Buildings',
        body: [
          "Some kanji compounds name the things we love doing on weekends—like reading books (読書), shopping (買い物), and cooking (料理). Just add する (or をする), and they turn into full actions!",
          "Other compounds end with the kanji 館 (かん, meaning \"grand hall\" or \"public building\"). Whenever you see 館 at the end of a word—like 図書館 (library) or 映画館 (movie theater)—you know right away it is a building you can walk into."
        ],
        comparison: {
          leftLabel: 'Activity Nouns (+ する)',
          leftText: '読書 (reading books)\n買い物 (shopping)\n料理 (cooking)',
          rightLabel: '館 = Public Building',
          rightText: '図書館 (book-hall -> library)\n映画館 (movie-hall -> cinema)\n体育館 (gymnasium)'
        },
        takeaway: 'Activity compounds pair with する or に行く, while 館 compounds mark buildings with で or へ.'
      },
      {
        kind: 'items',
        heading: 'Eight Weekend Activity & Place Compounds',
        intro: 'Tap each card to hear the word and see how the kanji build the meaning.',
        itemType: 'kanji',
        items: [
          {
            id: 'kj-dokusho',
            japanese: '読書',
            romaji: 'dokusho',
            english: 'reading (as a hobby)',
            whyAndHow: '読 (read) + 書 (book/writing). Sound-alike tip: どくしょ. Say 趣味は読書です (My hobby is reading).',
            audioText: 'どくしょ'
          },
          {
            id: 'kj-kaimono',
            japanese: '買い物',
            romaji: 'kaimono',
            english: 'shopping',
            whyAndHow: '買 (buy) + い + 物 (thing). Example: スーパーへ 買い物に 行きます.',
            audioText: 'かいもの'
          },
          {
            id: 'kj-ryouri',
            japanese: '料理',
            romaji: 'ryouri',
            english: 'cooking / cuisine',
            whyAndHow: '料 (materials/fee) + 理 (arrange). Means both the act of cooking and a type of cuisine (日本料理).',
            audioText: 'りょうり'
          },
          {
            id: 'kj-eigakan',
            japanese: '映画館',
            romaji: 'eigakan',
            english: 'movie theater / cinema',
            whyAndHow: '映 (reflect) + 画 (picture) + 館 (hall). 映画 = movie; add 館 for the theater!',
            audioText: 'えいがかん'
          },
          {
            id: 'kj-toshokan',
            japanese: '図書館',
            romaji: 'toshokan',
            english: 'library',
            whyAndHow: '図 (diagram/map) + 書 (book) + 館 (hall). A hall filled with books and maps.',
            audioText: 'としょかん'
          },
          {
            id: 'kj-taiikukan',
            japanese: '体育館',
            romaji: 'taiikukan',
            english: 'gymnasium',
            whyAndHow: '体 (body) + 育 (raise/train) + 館 (hall). Every Japanese school has one!',
            audioText: 'たいいくかん'
          },
          {
            id: 'kj-sanpo',
            japanese: '散歩',
            romaji: 'sanpo',
            english: 'a walk / stroll',
            whyAndHow: '散 (scatter/leisurely) + 歩 (walk). Say 公園を 散歩します (take a walk in the park).',
            audioText: 'さんぽ'
          },
          {
            id: 'kj-renshuu',
            japanese: '練習',
            romaji: 'renshuu',
            english: 'practice',
            whyAndHow: '練 (knead/train) + 習 (learn). Example: ピアノの 練習を します.',
            audioText: 'れんしゅう'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Using Activity & Place Compounds Naturally',
        formula: '[Place] へ [Activity] に 行きます  /  [館 Place] で [Verb]',
        formulaMeaning: 'Go somewhere to do an activity, or do an action inside a building',
        whyItWorks: 'Notice the super-handy に行く ("go to do ~") pattern with nouns like 買い物, 散歩, and 練習: simply attach に right after the activity noun and follow with 行きます. For buildings like 図書館 and 映画館, use で when an action happens inside them.',
        examples: [
          {
            japanese: 'しゅうまつに デパートへ 買い物に 行きます。',
            romaji: 'Shuumatsu ni depaato e kaimono ni ikimasu.',
            english: 'On the weekend, I go to the department store to shop.',
            breakdown: '買い物 + に + 行きます = "go for shopping."'
          },
          {
            japanese: '図書館で しずかに 読書を しました。',
            romaji: 'Toshokan de shizuka ni dokusho o shimashita.',
            english: 'I quietly read books at the library.',
            breakdown: '図書館で marks the location of the reading.'
          },
          {
            japanese: 'ともだちと 映画館で アニメを 見ました。',
            romaji: 'Tomodachi to eigakan de anime o mimashita.',
            english: 'I watched an anime movie at the cinema with my friend.',
            breakdown: '映画館で = at the movie theater.'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'A Rainy Saturday in Town',
        title: 'どようびの ごご',
        paragraphs: [
          {
            japanese: 'きょうは どようびです。あさ、いえで 料理を つくりました。',
            romaji: 'Kyou wa doyoubi desu. Asa, ie de ryouri o tsukurimashita.',
            english: 'Today is Saturday. In the morning, I cooked a meal at home.'
          },
          {
            japanese: 'ごごから、ちかくの 図書館へ 行きました。そして、一時間 読書を しました。',
            romaji: 'Gogo kara, chikaku no toshokan e ikimashita. Soshite, ichijikan dokusho o shimashita.',
            english: 'In the afternoon, I went to the nearby library. And I read for one hour.'
          },
          {
            japanese: 'そのあと、えきの まえで 買い物を しました。あたらしい かばんを かいました。',
            romaji: 'Sono ato, eki no mae de kaimono o shimashita. Atarashii kaban o kaimashita.',
            english: 'After that, I went shopping in front of the station. I bought a new bag.'
          },
          {
            japanese: 'よるは 映画館へ 行きます。とても たのしみです！',
            romaji: 'Yoru wa eigakan e ikimasu. Totemo tanoshimi desu!',
            english: "Tonight I'm going to the movie theater. I'm really looking forward to it!"
          }
        ],
        questions: [
          {
            question: 'Where did the writer read for one hour?',
            options: ['At the nearby library', 'At a café', 'At the movie theater'],
            answer: 'At the nearby library'
          },
          {
            question: 'What did the writer buy while shopping?',
            options: ['A new bag', 'A cookbook', 'Movie tickets'],
            answer: 'A new bag'
          },
          {
            question: 'Where is the writer going tonight?',
            options: ['To the movie theater', 'To the gymnasium', 'To the supermarket'],
            answer: 'To the movie theater'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Compound Check',
        instructions: 'Choose the kanji compound that completes each sentence.',
        exercises: [
          {
            prompt: 'You want to borrow a novel and study quietly.',
            sentenceWithBlank: 'きょうは ＿＿＿へ 行きます。',
            options: ['図書館', '映画館', '体育館'],
            answer: '図書館',
            explanation: '図書館 (としょかん) is the library.'
          },
          {
            prompt: 'Say that your hobby is reading books.',
            sentenceWithBlank: 'わたしの しゅみは ＿＿＿です。',
            options: ['読書', '買い物', '散歩'],
            answer: '読書',
            explanation: '読書 (どくしょ) means reading books as a pastime.'
          },
          {
            prompt: 'You go to the mall to shop.',
            sentenceWithBlank: 'モールへ ＿＿＿に 行きます。',
            options: ['買い物', '映画館', '図書館'],
            answer: '買い物',
            explanation: '買い物に行く means "to go shopping."'
          },
          {
            prompt: 'Say you like Japanese cuisine.',
            sentenceWithBlank: 'わたしは 日本＿＿＿が すきです。',
            options: ['料理', '練習', '読書'],
            answer: '料理',
            explanation: '日本料理 (にほんりょうり) means Japanese cuisine.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build Activity & Place Sentences',
        instructions: 'Arrange the tiles to form a natural sentence.',
        exercises: [
          {
            englishPrompt: 'I went to the library to read.',
            tiles: ['図書館で', '読書を', 'しました。'],
            correctSentence: '図書館で読書をしました。',
            romaji: 'Toshokan de dokusho o shimashita.',
            explanation: 'Place + で, activity + を, then しました.'
          },
          {
            englishPrompt: 'Let’s go shopping tomorrow.',
            tiles: ['あした、', '買い物に', '行きましょう。'],
            correctSentence: 'あした、買い物に行きましょう。',
            romaji: 'Ashita, kaimono ni ikimashou.',
            explanation: '買い物 + に + 行きましょう ("Let’s go shopping").'
          },
          {
            englishPrompt: 'I saw a movie at the movie theater.',
            tiles: ['映画館で', '映画を', '見ました。'],
            correctSentence: '映画館で映画を見ました。',
            romaji: 'Eigakan de eiga o mimashita.',
            explanation: '映画館で marks the theater; 映画を marks the movie.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What does the kanji 館 (かん) at the end of 図書館 and 映画館 tell you?',
        audioText: 'としょかん',
        options: [
          { label: 'It is a public building or hall', isCorrect: true },
          { label: 'It is a type of food', isCorrect: false },
          { label: 'It is a day of the week', isCorrect: false }
        ],
        gentleTip: '館 means a hall or building—like library, cinema, or museum.'
      },
      {
        prompt: 'How is 買い物 read?',
        audioText: 'かいもの',
        options: [
          { label: 'かいもの', isCorrect: true },
          { label: 'どくしょ', isCorrect: false },
          { label: 'りょうり', isCorrect: false }
        ],
        gentleTip: '買 (かい) + 物 (もの) = かいもの (shopping).'
      },
      {
        prompt: 'Which word means "cooking / cuisine"?',
        audioText: 'りょうり',
        options: [
          { label: '料理（りょうり）', isCorrect: true },
          { label: '散歩（さんぽ）', isCorrect: false },
          { label: '練習（れんしゅう）', isCorrect: false }
        ],
        gentleTip: '料理 is both cooking and cuisine (e.g., イタリア料理).'
      }
    ]
  },

  // ============================================================================
  // CHAPTER 237: Ordering at a Bakery, Izakaya & Ramen Shop
  // ============================================================================
  {
    id: 'v2-ch37',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 237,
    title: 'Ordering at a Bakery, Izakaya & Ramen Shop',
    subtitle: 'Real menu phrases, customizations, takeout, and paying the bill with ease',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'Ordering Like a Local in Japan',
        body: [
          "Once you step into a Japanese bakery, ramen shop, or cozy izakaya, you will notice that every place has its own fun rhythm! At a bakery, you grab a tray and tongs and pick your pastries yourself. At a ramen shop, you might buy a meal ticket from a vending machine (食券) and hand it to the chef, who asks how firm you want your noodles.",
          "The best part is that a handful of short phrases work everywhere—for asking what is recommended, customizing toppings, choosing eat-in or takeout, and asking for the check."
        ],
        comparison: {
          leftLabel: 'Basic Order',
          leftText: 'ラーメンを ください。\n(Ramen, please.)',
          rightLabel: 'Customized Order',
          rightText: 'めんは かためで、ねぎぬきを おねがいします。\n(Firm noodles, no green onions, please.)'
        },
        takeaway: 'Use 抜き (ぬき) to remove an ingredient, 大盛り (おおもり) for a larger portion, and 〜でお願いします for preferences.'
      },
      {
        kind: 'items',
        heading: 'Real-World Menu & Ordering Words',
        intro: 'Keep these eight words in your pocket for your next bakery, ramen, or izakaya visit.',
        itemType: 'vocab',
        items: [
          {
            id: 'ord-osusume',
            japanese: 'おすすめ',
            romaji: 'osusume',
            english: 'recommendation / house special',
            whyAndHow: 'Ask おすすめは どれですか (Which one do you recommend?) when a menu looks overwhelming.',
            audioText: 'おすすめ'
          },
          {
            id: 'ord-mochi',
            japanese: 'お持ち帰り（おもちかえり）',
            romaji: 'omochikaeri',
            english: 'takeout / to go',
            whyAndHow: 'Cashiers will often ask 店内ですか、お持ち帰りですか (Eat in or takeout?). You can also say テイクアウト.',
            audioText: 'おもちかえり'
          },
          {
            id: 'ord-tennai',
            japanese: '店内（てんない）',
            romaji: 'tennai',
            english: 'eat-in (inside the shop)',
            whyAndHow: 'Reply ここで たべます or 店内で おねがいします if you want to sit inside.',
            audioText: 'てんない'
          },
          {
            id: 'ord-katame',
            japanese: 'かため / やわらかめ',
            romaji: 'katame / yawarakame',
            english: 'firm / soft (noodles)',
            whyAndHow: 'At ramen shops, staff ask about noodle firmness. Standard is ふつう (normal), firm is かため.',
            audioText: 'かため'
          },
          {
            id: 'ord-oomori',
            japanese: '大盛り（おおもり）',
            romaji: 'oomori',
            english: 'large portion / extra noodles or rice',
            whyAndHow: 'Hungry? Say 大盛りで おねがいします. Want less rice? Say ごはん すくなめで.',
            audioText: 'おおもり'
          },
          {
            id: 'ord-nuki',
            japanese: '〜抜き（〜ぬき）',
            romaji: '~ nuki',
            english: 'without ~ / hold the ~',
            whyAndHow: 'Super useful for allergies or picky eaters! Example: わさびぬきで おねがいします (no wasabi, please).',
            audioText: 'ねぎぬき'
          },
          {
            id: 'ord-kaikei',
            japanese: 'お会計（おかいけい）',
            romaji: 'okaikei',
            english: 'the bill / check',
            whyAndHow: 'At an izakaya or café, wave gently and say すみません、おかいけい おねがいします.',
            audioText: 'おかいけい'
          },
          {
            id: 'ord-otoshi',
            japanese: 'お通し（おとおし）',
            romaji: 'otooshi',
            english: 'small starter dish (at izakaya)',
            whyAndHow: 'Many izakaya bring a tiny appetizer automatically as a seating cover charge—enjoy it!',
            audioText: 'おとおし'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Three Food Spots, Three Little Etiquettes',
        tipTitle: 'From Bakery Tongs to Calling "Sumimasen!"',
        body: [
          "At a Japanese bakery, you rarely point at bread behind glass; instead, pick up a plastic tray and tongs (トング), place your breads on the tray, and bring the tray to the register. The baker will ask if you want a bag (ふくろは いりますか) and whether you are eating in or taking out.",
          "At an izakaya, servers don't hover around your table like in some Western restaurants. Whenever you are ready to order another drink or ask for the check, it is completely polite to raise a hand and call out すみません！ clearly."
        ],
        commonMistake: {
          wrong: 'Leaving money on the table without paying at the register.',
          right: 'Bring your bill slip (でんぴょう) to the front register, or ask おかいけい おねがいします.',
          why: 'In Japan, tipping does not exist, and most casual restaurants expect you to pay at the register near the exit.'
        }
      },
      {
        kind: 'dialogue',
        heading: 'At a Busy Ramen Counter',
        setting: 'Sam sits at a ramen shop counter and hands his meal ticket to the chef.',
        lines: [
          {
            speaker: 'Chef',
            japanese: 'いらっしゃいませ！めんの かたさは どうしますか。',
            romaji: 'Irasshaimase! Men no katasa wa dou shimasu ka.',
            english: 'Welcome! How would you like your noodle firmness?'
          },
          {
            speaker: 'Sam',
            japanese: 'かためで おねがいします。あと、すみません、ねぎぬきに できますか。',
            romaji: 'Katame de onegaishimasu. Ato, sumimasen, neginuki ni dekimasu ka.',
            english: 'Firm, please. Also, excuse me, can you do no green onions?'
          },
          {
            speaker: 'Chef',
            japanese: 'はい、ねぎぬきですね。おおもりに しますか。',
            romaji: 'Hai, neginuki desu ne. Oomori ni shimasu ka.',
            english: 'Sure, no green onions. Would you like a large portion?'
          },
          {
            speaker: 'Sam',
            japanese: 'いえ、ふつうで だいじょうぶです。それと、ぎょうざも ひとさら ください。',
            romaji: 'Ie, futsuu de daijoubu desu. Soreto, gyouza mo hitosara kudasai.',
            english: 'No, regular size is fine. Also, please give me one plate of gyoza.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Real Menu Scenarios',
        instructions: 'Choose the phrase that fits what you want to say.',
        exercises: [
          {
            prompt: 'The bakery clerk asks: 店内ですか、お持ち帰りですか。 You want to take it home.',
            sentenceWithBlank: '＿＿＿で おねがいします。',
            options: ['お持ち帰り', 'お通し', 'お会計'],
            answer: 'お持ち帰り',
            explanation: 'お持ち帰り (おもちかえり) means takeout.'
          },
          {
            prompt: 'You do not eat pork and want to ask for ramen without chashu pork.',
            sentenceWithBlank: 'すみません、チャーシュー＿＿＿で おねがいします。',
            options: ['ぬき', 'かため', 'おおもり'],
            answer: 'ぬき',
            explanation: '〜ぬき means "without ~."'
          },
          {
            prompt: 'You finished eating at an izakaya and want the bill.',
            sentenceWithBlank: 'すみません、＿＿＿を おねがいします。',
            options: ['おすすめ', 'お会計', '店内'],
            answer: 'お会計',
            explanation: 'お会計 (おかいけい) means the check/bill.'
          },
          {
            prompt: 'Ask the server what the house special is.',
            sentenceWithBlank: 'きょうの ＿＿＿は なんですか。',
            options: ['おすすめ', 'かため', 'ねぎぬき'],
            answer: 'おすすめ',
            explanation: 'おすすめ means recommendation or house special.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Place Your Order Politely',
        instructions: 'Arrange the tiles to make a smooth restaurant request.',
        exercises: [
          {
            englishPrompt: 'Firm noodles, please.',
            tiles: ['めんは', 'かためで', 'おねがいします。'],
            correctSentence: 'めんはかためでおねがいします。',
            romaji: 'Men wa katame de onegaishimasu.',
            explanation: 'Topic + は, preference + で, then おねがいします.'
          },
          {
            englishPrompt: 'Which one is your recommendation?',
            tiles: ['おすすめは', 'どれ', 'ですか。'],
            correctSentence: 'おすすめはどれですか。',
            romaji: 'Osusume wa dore desu ka.',
            explanation: 'Use どれ when asking "which one" among menu items.'
          },
          {
            englishPrompt: 'Two melon breads for takeout, please.',
            tiles: ['メロンパンを ふたつ、', 'お持ち帰りで', 'おねがいします。'],
            correctSentence: 'メロンパンをふたつ、お持ち帰りでおねがいします。',
            romaji: 'Meronpan o futatsu, omochikaeri de onegaishimasu.',
            explanation: 'Item + quantity, then お持ち帰りで おねがいします.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What is the clerk asking when they say 店内ですか、お持ち帰りですか？',
        audioText: 'てんないですか、おもちかえりですか',
        options: [
          { label: 'Eat in or takeout?', isCorrect: true },
          { label: 'Cash or credit card?', isCorrect: false },
          { label: 'Small or large?', isCorrect: false }
        ],
        gentleTip: '店内 = inside the shop; お持ち帰り = carry home (takeout).'
      },
      {
        prompt: 'How do you ask for "no wasabi"?',
        audioText: 'わさびぬきで おねがいします',
        options: [
          { label: 'わさびぬきで おねがいします。', isCorrect: true },
          { label: 'わさびおおもりで おねがいします。', isCorrect: false },
          { label: 'わさびかためで おねがいします。', isCorrect: false }
        ],
        gentleTip: 'Add ぬき right after the ingredient you want removed.'
      },
      {
        prompt: 'What phrase do you use to ask for the check?',
        audioText: 'おかいけい おねがいします',
        options: [
          { label: 'お会計（おかいけい）おねがいします。', isCorrect: true },
          { label: 'おすすめ おねがいします。', isCorrect: false },
          { label: 'お通し（おとおし）おねがいします。', isCorrect: false }
        ],
        gentleTip: 'お会計 (okaikei) is the polite word for the bill.'
      }
    ]
  },

  // ============================================================================
  // CHAPTER 238: Asking for Help & Directions When Lost in a City
  // ============================================================================
  {
    id: 'v2-ch38',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 238,
    title: 'Asking for Help & Directions When Lost',
    subtitle: 'Stay calm, ask politely, and follow streets, corners, and traffic lights',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'Getting Un-Lost With Three Easy Steps',
        body: [
          "Even with a phone map, cities like Tokyo and Kyoto have underground exits, tiny side streets, and look-alike corners. The good news is that people in Japan are famously kind about giving directions—sometimes they will even walk part of the way with you!",
          "To ask for help smoothly, just follow three steps: first, get attention gently with すみませんが (Excuse me, but...). Second, name your destination. Third, listen for landmarks like 信号 (traffic light), 角 (corner), 右 (right), and 左 (left)."
        ],
        comparison: {
          leftLabel: 'Direct Question',
          leftText: 'えきは どこですか。\n(Where is the station?)',
          rightLabel: 'Extra-Polite Soft Opener',
          rightText: 'すみませんが、えきに 行きたいんですが…\n(Excuse me, I’d like to go to the station...)'
        },
        takeaway: 'Start with すみませんが and listen for まっすぐ (straight), 右 (right), and 左 (left).'
      },
      {
        kind: 'items',
        heading: 'City Navigation Essentials',
        intro: 'Tap each card to hear the direction word and picture the street in your mind.',
        itemType: 'vocab',
        items: [
          {
            id: 'dir-mayoimashita',
            japanese: '道に迷いました（みちに まよいました）',
            romaji: 'michi ni mayoimashita',
            english: 'I am lost',
            whyAndHow: 'Literally "I lost my way on the road." Saying this immediately lets people know you need clear help.',
            audioText: 'みちに まよいました'
          },
          {
            id: 'dir-massugu',
            japanese: 'まっすぐ',
            romaji: 'massugu',
            english: 'straight ahead',
            whyAndHow: 'Pair it with 行く: この みちを まっすぐ 行ってください (Go straight down this street).',
            audioText: 'まっすぐ'
          },
          {
            id: 'dir-migi',
            japanese: '右に曲がる（みぎに まがる）',
            romaji: 'migi ni magaru',
            english: 'to turn right',
            whyAndHow: '右 (right) + に + 曲がる (turn). Polite request: 右に 曲がってください.',
            audioText: 'みぎに まがる'
          },
          {
            id: 'dir-hidari',
            japanese: '左に曲がる（ひだりに まがる）',
            romaji: 'hidari ni magaru',
            english: 'to turn left',
            whyAndHow: '左 (left) + に + 曲がる (turn).',
            audioText: 'ひだりに まがる'
          },
          {
            id: 'dir-shingou',
            japanese: '信号（しんごう）',
            romaji: 'shingou',
            english: 'traffic light',
            whyAndHow: 'Count traffic lights like checkpoints: ふたつめの 信号を 右に (Turn right at the second traffic light).',
            audioText: 'しんごう'
          },
          {
            id: 'dir-kado',
            japanese: '角（かど）',
            romaji: 'kado',
            english: 'street corner',
            whyAndHow: 'Example: あの 角を 左に 曲がると、みぎに あります.',
            audioText: 'かど'
          },
          {
            id: 'dir-tsukiatari',
            japanese: '突き当たり（つきあたり）',
            romaji: 'tsukiatari',
            english: 'end of the street / T-junction',
            whyAndHow: 'When a road stops and you must turn left or right, that spot is 突き当たり.',
            audioText: 'つきあたり'
          },
          {
            id: 'dir-chikaku',
            japanese: '近く（ちかく）',
            romaji: 'chikaku',
            english: 'near / nearby',
            whyAndHow: 'Ask この 近くに コンビニは ありますか (Is there a convenience store near here?).',
            audioText: 'ちかく'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Understanding Step-by-Step Directions',
        formula: '[Landmark] を [右/左] に 曲がると、[Side] に あります。',
        formulaMeaning: '"When you turn [right/left] at [landmark], it is on the [right/left]."',
        whyItWorks: 'Notice two helpful particles here: を marks the street, corner, or traffic light you pass or turn at (信号を行く / 角を曲がる), and と after a verb means "when/if you do that, you’ll see it!"',
        examples: [
          {
            japanese: 'この みちを まっすぐ 行ってください。',
            romaji: 'Kono michi o massugu itte kudasai.',
            english: 'Please go straight down this street.',
            breakdown: 'みちを (along the road) + まっすぐ + 行ってください.'
          },
          {
            japanese: 'つぎの 信号を 左に 曲がります。',
            romaji: 'Tsugi no shingou o hidari ni magarimasu.',
            english: 'You turn left at the next traffic light.',
            breakdown: 'つぎの 信号 (next light) + を + 左に 曲がります.'
          },
          {
            japanese: '角を 右に 曲がると、左に ゆうびんきょくが あります。',
            romaji: 'Kado o migi ni magaru to, hidari ni yuubinkyoku ga arimasu.',
            english: 'When you turn right at the corner, the post office is on your left.',
            breakdown: '曲がると = "when you turn..."'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Finding a Quiet Café Near the Station',
        setting: 'Maya stepped out of the wrong station exit and asks a friendly local for help.',
        lines: [
          {
            speaker: 'Maya',
            japanese: 'すみませんが、すこし 道に 迷いました。さくらカフェに 行きたいんですが…',
            romaji: 'Sumimasen ga, sukoshi michi ni mayoimashita. Sakura Kafe ni ikitai n desu ga...',
            english: "Excuse me, I'm a little lost. I'd like to go to Sakura Café..."
          },
          {
            speaker: 'Local',
            japanese: 'ああ、さくらカフェですね。この みちを まっすぐ 行ってください。',
            romaji: 'Aa, Sakura Kafe desu ne. Kono michi o massugu itte kudasai.',
            english: 'Ah, Sakura Café! Please go straight down this street.'
          },
          {
            speaker: 'Maya',
            japanese: 'はい、まっすぐですね。',
            romaji: 'Hai, massugu desu ne.',
            english: 'Okay, straight ahead.'
          },
          {
            speaker: 'Local',
            japanese: 'そして、ふたつめの 信号を 右に 曲がると、みぎに ありますよ。',
            romaji: 'Soshite, futatsume no shingou o migi ni magaru to, migi ni arimasu yo.',
            english: 'And when you turn right at the second traffic light, it is on your right.'
          },
          {
            speaker: 'Maya',
            japanese: 'あるいて 何分ぐらいですか。',
            romaji: 'Aruite nanpun gurai desu ka.',
            english: 'About how many minutes is it on foot?'
          },
          {
            speaker: 'Local',
            japanese: '五分ぐらいです。すぐ わかりますよ！',
            romaji: 'Gofun gurai desu. Sugu wakarimasu yo!',
            english: "About five minutes. You'll spot it right away!"
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Follow the Directions',
        instructions: 'Choose the word or particle that completes each direction sentence.',
        exercises: [
          {
            prompt: 'Tell someone politely that you are lost.',
            sentenceWithBlank: 'すみません、道に ＿＿＿。',
            options: ['迷いました', '曲がりました', '行きました'],
            answer: '迷いました',
            explanation: '道に迷いました (みちに まよいました) means "I got lost."'
          },
          {
            prompt: 'Turn left at the next corner.',
            sentenceWithBlank: 'つぎの 角＿＿＿ 左に 曲がってください。',
            options: ['を', 'で', 'が'],
            answer: 'を',
            explanation: 'Use を before 曲がる for the corner or traffic light where you turn.'
          },
          {
            prompt: 'Ask if there is a bus stop nearby.',
            sentenceWithBlank: 'この ＿＿＿に バスていは ありますか。',
            options: ['近く', '信号', '突き当たり'],
            answer: '近く',
            explanation: 'この 近くに means "near here."'
          },
          {
            prompt: 'Go straight along this road.',
            sentenceWithBlank: 'この みちを ＿＿＿ 行ってください。',
            options: ['まっすぐ', 'みぎに', 'ひだりに'],
            answer: 'まっすぐ',
            explanation: 'まっすぐ means straight ahead.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Put Directions in Order',
        instructions: 'Arrange the tiles to form a clear direction sentence.',
        exercises: [
          {
            englishPrompt: 'Please turn right at the traffic light.',
            tiles: ['信号を', '右に', '曲がってください。'],
            correctSentence: '信号を右に曲がってください。',
            romaji: 'Shingou o migi ni magatte kudasai.',
            explanation: 'Landmark + を, direction + に, then 曲がってください.'
          },
          {
            englishPrompt: 'About how many minutes does it take on foot?',
            tiles: ['あるいて', '何分ぐらい', 'かかりますか。'],
            correctSentence: 'あるいて何分ぐらいかかりますか。',
            romaji: 'Aruite nanpun gurai kakarimasu ka.',
            explanation: 'あるいて (on foot) + 何分ぐらい (about how many minutes) + かかりますか.'
          },
          {
            englishPrompt: 'I would like to go to Kyoto Station.',
            tiles: ['きょうとえきに', '行きたいんですが、', 'どこですか。'],
            correctSentence: 'きょうとえきに行きたいんですが、どこですか。',
            romaji: 'Kyouto-eki ni ikitai n desu ga, doko desu ka.',
            explanation: 'Destination + に + 行きたいんですが makes a polite opener.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What does 道に迷いました mean?',
        audioText: 'みちに まよいました',
        options: [
          { label: 'I am lost.', isCorrect: true },
          { label: 'Turn left here.', isCorrect: false },
          { label: 'It is five minutes away.', isCorrect: false }
        ],
        gentleTip: '道に迷いました is your lifesaver phrase whenever you lose your way.'
      },
      {
        prompt: 'What is a 信号 (しんごう)?',
        audioText: 'しんごう',
        options: [
          { label: 'A traffic light', isCorrect: true },
          { label: 'A train ticket', isCorrect: false },
          { label: 'A bridge', isCorrect: false }
        ],
        gentleTip: '信号 is the traffic light at an intersection.'
      },
      {
        prompt: 'Which phrase means "Turn left"?',
        audioText: 'ひだりに まがってください',
        options: [
          { label: '左に曲がってください。', isCorrect: true },
          { label: '右に曲がってください。', isCorrect: false },
          { label: 'まっすぐ行ってください。', isCorrect: false }
        ],
        gentleTip: '左 (ひだり) is left; 右 (みぎ) is right.'
      }
    ]
  },

  // ============================================================================
  // CHAPTER 239: JLPT N5 Final Mock Exam
  // ============================================================================
  {
    id: 'v2-ch39',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 239,
    title: 'JLPT N5 Final Mock Exam',
    subtitle: 'Test your Kanji, Grammar, ★ Sentence Ordering, and Reading skills together',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'How to Tackle the JLPT N5 With Confidence',
        body: [
          "You have learned so much in Volume 2—Katakana sound words, question words, connectors, exchange verbs, skill expressions, and dozens of kanji compounds. Now let's put everything to work in a friendly JLPT N5-style mini mock exam!",
          "There is one special puzzle type on the real N5 exam called the ★ (star) ordering question: you get four jumbled word tiles and have to figure out which tile lands in the ★ spot. Our secret strategy? Always build the WHOLE sentence first in your head—look for particle pairs like は/が and を/に—and only then check which tile sits on the ★!"
        ],
        comparison: {
          leftLabel: 'Star Puzzle Format',
          leftText: 'きのう ___ ★ ___ ___ かいました。',
          rightLabel: 'Solved First, Then Pick ★',
          rightText: 'きのう [ともだちに] [★ いい] [ほんを] かいました。\n(Answer for ★ = いい)'
        },
        takeaway: 'Never guess the ★ tile in isolation—snap the whole sentence together first, and the ★ pops out!'
      },
      {
        kind: 'workbook_fill',
        heading: 'Section 1: N5 Kanji & Vocabulary Check',
        instructions: 'Choose the best reading or word for each N5-style question.',
        exercises: [
          {
            prompt: 'How do you read 毎週?',
            sentenceWithBlank: '＿＿＿、としょかんへ 行きます。',
            options: ['まいしゅう', 'まいにち', 'まいつき'],
            answer: 'まいしゅう',
            explanation: '毎 (まい) + 週 (しゅう) = まいしゅう (every week).'
          },
          {
            prompt: 'Choose the correct reading for 電気.',
            sentenceWithBlank: 'へやの ＿＿＿を けしました。',
            options: ['てんき', 'でんき', 'げんき'],
            answer: 'でんき',
            explanation: '電気 is read でんき ("electricity / light").'
          },
          {
            prompt: 'Choose the word that fits the blank.',
            sentenceWithBlank: 'あしたの りょこうが とても ＿＿＿です。',
            options: ['ワクワク', 'シーン', 'ペラペラ'],
            answer: 'ワクワク',
            explanation: 'ワクワク means excited and looking forward to something.'
          },
          {
            prompt: 'How do you read 図書館?',
            sentenceWithBlank: '＿＿＿で ほんを かりました。',
            options: ['えいがかん', 'としょかん', 'たいいくかん'],
            answer: 'としょかん',
            explanation: '図 (と) + 書 (しょ) + 館 (かん) = としょかん (library).'
          },
          {
            prompt: 'Choose the right verb for borrowing.',
            sentenceWithBlank: 'ともだちに ペンを ＿＿＿。',
            options: ['かしました', 'かりました', 'おしえました'],
            answer: 'かりました',
            explanation: '借りる (かりる) means to borrow from someone.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Section 2: N5 Grammar & Particle Check',
        instructions: 'Pick the particle, question word, or connector that makes the sentence grammatically accurate.',
        exercises: [
          {
            prompt: 'Mark the language you understand.',
            sentenceWithBlank: 'わたしは かんこくご＿＿＿ すこし わかります。',
            options: ['を', 'が', 'に'],
            answer: 'が',
            explanation: '分かります always takes が, never を.'
          },
          {
            prompt: 'Choose the question word that fits before a noun.',
            sentenceWithBlank: '＿＿＿ スポーツが すきですか。',
            options: ['どう', 'どんな', 'どれ'],
            answer: 'どんな',
            explanation: 'Because スポーツ (noun) follows the blank, use どんな ("what kind of").'
          },
          {
            prompt: 'Connect a reason to its result.',
            sentenceWithBlank: 'あたまが いたいです。＿＿＿、きょうは やすみます。',
            options: ['でも', 'だから', 'それに'],
            answer: 'だから',
            explanation: 'Having a headache is the reason for resting, so use だから ("so").'
          },
          {
            prompt: 'Turn the verb into "can swim."',
            sentenceWithBlank: 'わたしは およぐ＿＿＿が できます。',
            options: ['こと', 'の', 'とき'],
            answer: 'こと',
            explanation: 'Dictionary form + ことができます means "can [verb]."'
          },
          {
            prompt: 'Ask when your friend came to Japan (watch the particle!).',
            sentenceWithBlank: '＿＿＿ にほんへ きましたか。',
            options: ['いつ', 'いつに', 'どこ'],
            answer: 'いつ',
            explanation: 'いつ ("when") never takes に.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Section 3: ★ Sentence Ordering Practice',
        instructions: 'Build the complete Japanese sentence in the right order—just like solving ★ questions!',
        exercises: [
          {
            englishPrompt: 'I can read Japanese newspapers.',
            tiles: ['にほんごの', 'しんぶんを', 'よむことが', 'できます。'],
            correctSentence: 'にほんごのしんぶんをよむことができます。',
            romaji: 'Nihongo no shinbun o yomu koto ga dekimasu.',
            explanation: 'Noun modifier にほんごの + しんぶんを + よむこと + ができます.'
          },
          {
            englishPrompt: 'Which umbrella is yours?',
            tiles: ['あなたの', 'かさは', 'どれ', 'ですか。'],
            correctSentence: 'あなたのかさはどれですか。',
            romaji: 'Anata no kasa wa dore desu ka.',
            explanation: 'Topic あなたのかさは + standalone question word どれ + ですか.'
          },
          {
            englishPrompt: 'I learned cooking from my mother.',
            tiles: ['ははに', 'りょうりを', 'ならい', 'ました。'],
            correctSentence: 'ははにりょうりをならいました。',
            romaji: 'Haha ni ryouri o naraimashita.',
            explanation: 'Teacher + に, skill + を, then ならいました.'
          },
          {
            englishPrompt: 'Turn left at the second traffic light.',
            tiles: ['ふたつめの', '信号を', '左に', '曲がってください。'],
            correctSentence: 'ふたつめの信号を左に曲がってください。',
            romaji: 'Futatsume no shingou o hidari ni magatte kudasai.',
            explanation: 'ふたつめの信号 + を + 左に + 曲がってください.'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Section 4: N5 Reading Comprehension',
        title: 'あたらしい しごと',
        paragraphs: [
          {
            japanese: 'キムさんは 来月から とうきょうの かいしゃで はたらきます。',
            romaji: 'Kimu-san wa raigetsu kara Toukyou no kaisha de hatarakimasu.',
            english: 'Kim will work at a company in Tokyo starting next month.'
          },
          {
            japanese: 'キムさんは えいごと かんこくごが ペラペラです。それに、にほんごも すこし わかります。',
            romaji: 'Kimu-san wa eigo to kankokugo ga perapera desu. Soreni, nihongo mo sukoshi wakarimasu.',
            english: 'Kim speaks English and Korean fluently. Moreover, Kim also understands a little Japanese.'
          },
          {
            japanese: 'きのう、とうきょうに 住んでいる ともだちに でんしゃの のりかたを ならいました。',
            romaji: 'Kinou, Toukyou ni sunde iru tomodachi ni densha no norikata o naraimashita.',
            english: 'Yesterday, Kim learned how to ride the trains from a friend living in Tokyo.'
          },
          {
            japanese: 'あたらしい せいかつは すこし ドキドキしますが、とても たのしみです。',
            romaji: 'Atarashii seikatsu wa sukoshi dokidoki shimasu ga, totemo tanoshimi desu.',
            english: 'Kim is a little nervous about the new life, but very much looking forward to it.'
          }
        ],
        questions: [
          {
            question: 'When does Kim start working at the Tokyo company?',
            options: ['Next month', 'Last week', 'Next year'],
            answer: 'Next month'
          },
          {
            question: 'Which languages does Kim speak fluently?',
            options: ['English and Korean', 'Japanese and English', 'Only Japanese'],
            answer: 'English and Korean'
          },
          {
            question: 'What did Kim learn from a friend yesterday?',
            options: ['How to ride the trains', 'How to cook ramen', 'How to read kanji'],
            answer: 'How to ride the trains'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Exam-Day Strategy & Calm Mind',
        tipTitle: 'Three Tips for Passing N5 With a Smile',
        body: [
          "On exam day, you do not need to understand 100% of every single word to get the right answer. If you spot a word you don't know in a reading passage, skip past it calmly and look at the particles and verbs around it—they usually give away the whole meaning!",
          "Keep an eye on the clock during the reading section, answer the questions you are sure about first, and trust the ear you have built through all these dialogues and stories."
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What is the best strategy for ★ sentence-ordering questions?',
        audioText: 'ぜんぶ つくります',
        options: [
          { label: 'Assemble the entire sentence first, then see which tile lands on ★', isCorrect: true },
          { label: 'Guess the ★ tile without reading the other tiles', isCorrect: false },
          { label: 'Always pick the longest tile', isCorrect: false }
        ],
        gentleTip: 'Building the full sentence with particle clues makes the ★ tile obvious.'
      },
      {
        prompt: 'Pick the correct sentence:',
        audioText: 'にほんごが わかります',
        options: [
          { label: 'にほんごが 分かります。', isCorrect: true },
          { label: 'にほんごを 分かります。', isCorrect: false },
          { label: 'にほんごに 分かります。', isCorrect: false }
        ],
        gentleTip: '分かります always pairs with が.'
      },
      {
        prompt: 'Which connector fits: "雨が ふりました。＿＿＿、いえに いました。"',
        audioText: 'だから',
        options: [
          { label: 'だから', isCorrect: true },
          { label: 'でも', isCorrect: false },
          { label: 'それから', isCorrect: false }
        ],
        gentleTip: 'Rain -> staying home is cause and effect, so use だから.'
      }
    ]
  },

  // ============================================================================
  // CHAPTER 240: Volume 2 Graduation Story: A Day in Kyoto
  // ============================================================================
  {
    id: 'v2-ch40',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji (Chapters 21–40)',
    chapterNumber: 240,
    title: 'Volume 2 Graduation Story: A Day in Kyoto',
    subtitle: 'Celebrate everything you have learned with a full-day adventure in Kyoto',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'Welcome to Kyoto!',
        body: [
          "Congratulations on reaching Chapter 240—the finale of Volume 2! Think back to where you started: learning Katakana shapes, your very first verbs, adjectives, kanji compounds, and polite requests. Today, you are going to put ALL of it together in one joyful story.",
          "In this graduation chapter, you will follow Maya on a sunny day trip to Kyoto—riding the morning train, asking for directions, ordering lunch, visiting a temple, and chatting at a cozy matcha café. Read at your own pace and enjoy how much Japanese you can now understand naturally!"
        ],
        takeaway: 'Every grammar point, kanji compound, and phrase from Volume 2 comes together right here.'
      },
      {
        kind: 'reading',
        heading: 'Part 1: Morning Arrival & Getting Directions',
        title: 'きょうとの あさ',
        paragraphs: [
          {
            japanese: 'きょうは 日ようびです。天気は とても よくて、あさから ワクワクしています。',
            romaji: 'Kyou wa nichiyoubi desu. Tenki wa totemo yokute, asa kara wakuwaku shite imasu.',
            english: 'Today is Sunday. The weather is wonderful, and I have been excited since morning.'
          },
          {
            japanese: '午前九時に きょうとえきに つきました。えきは 外国人や 日本人の りょこうしゃで いっぱいです。',
            romaji: 'Gozen kuji ni Kyouto-eki ni tsukimashita. Eki wa gaikokujin ya Nihonjin no ryokousha de ippai desu.',
            english: 'I arrived at Kyoto Station at 9:00 a.m. The station is full of international and Japanese travelers.'
          },
          {
            japanese: 'まず、おてらへ 行きたいです。でも、バスていが どこに あるか わかりません。',
            romaji: 'Mazu, otera e ikitai desu. Demo, basutei ga doko ni aru ka wakarimasen.',
            english: "First, I want to go to a temple. However, I don't know where the bus stop is."
          },
          {
            japanese: 'だから、えきの ひとに ききました。「この みちを まっすぐ 行って、信号を 右に 曲がると、左に ありますよ。」',
            romaji: 'Dakara, eki no hito ni kikimashita. "Kono michi o massugu itte, shingou o migi ni magaru to, hidari ni arimasu yo."',
            english: 'So I asked a station staff member. "Go straight down this street, and when you turn right at the traffic light, it is on your left."'
          }
        ],
        questions: [
          {
            question: 'What time did Maya arrive at Kyoto Station?',
            options: ['9:00 a.m.', '10:00 a.m.', '3:00 p.m.'],
            answer: '9:00 a.m.'
          },
          {
            question: 'Why did Maya ask a station staff member for help?',
            options: ["She didn't know where the bus stop was", 'She lost her ticket', 'She was looking for a ramen shop'],
            answer: "She didn't know where the bus stop was"
          },
          {
            question: 'Which way should Maya turn at the traffic light?',
            options: ['Right', 'Left', 'Straight'],
            answer: 'Right'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Part 2: Lunch, Shopping & Evening Glow',
        title: 'ひるごはんと 買い物',
        paragraphs: [
          {
            japanese: 'おてらの あと、ちいさな ラーメンやに はいりました。わたしは 「かため、ねぎぬき」を たのみました。',
            romaji: 'Otera no ato, chiisana raamen-ya ni hairimashita. Watashi wa "katame, neginuki" o tanomimashita.',
            english: 'After the temple, I stepped into a small ramen shop. I ordered "firm noodles, no green onions."'
          },
          {
            japanese: 'ラーメンは あつくて、とても おいしかったです。それに、みせの ひとも ニコニコしていました。',
            romaji: 'Raamen wa atsukute, totemo oishikatta desu. Soreni, mise no hito mo nikoniko shite imashita.',
            english: 'The ramen was hot and delicious. On top of that, the shop staff were smiling warmly.'
          },
          {
            japanese: '午後三時ごろ、おみやげやで 買い物を しました。母に きれいな おちゃわんを かいました。',
            romaji: 'Gogo sanji goro, omiyage-ya de kaimono o shimashita. Haha ni kirei na ochawan o kaimashita.',
            english: 'Around 3:00 p.m., I went shopping at a souvenir shop. I bought a pretty teacup for my mother.'
          },
          {
            japanese: 'ゆうがた、かもがわの 近くを 散歩しました。川が キラキラして、とても きれいでした。',
            romaji: 'Yuugata, Kamogawa no chikaku o sanpo shimashita. Kawa ga kirakira shite, totemo kirei deshita.',
            english: 'In the evening, I took a walk near the Kamo River. The river was sparkling and so beautiful.'
          }
        ],
        questions: [
          {
            question: 'How did Maya customize her ramen?',
            options: ['Firm noodles, no green onions', 'Soft noodles, large portion', 'Extra green onions'],
            answer: 'Firm noodles, no green onions'
          },
          {
            question: 'What did Maya buy for her mother?',
            options: ['A pretty teacup', 'A guidebook', 'Matcha cake'],
            answer: 'A pretty teacup'
          },
          {
            question: 'What was sparkling in the evening?',
            options: ['The Kamo River', 'The train station', 'The ramen bowl'],
            answer: 'The Kamo River'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'At a Cozy Matcha Café',
        setting: 'Before heading back, Maya stops at a quiet matcha café and chats with the friendly barista, Ren.',
        lines: [
          {
            speaker: 'Ren',
            japanese: 'いらっしゃいませ！店内ですか、お持ち帰りですか。',
            romaji: 'Irasshaimase! Tennai desu ka, omochikaeri desu ka.',
            english: 'Welcome! For here or to go?'
          },
          {
            speaker: 'Maya',
            japanese: '店内で おねがいします。おすすめは どれですか。',
            romaji: 'Tennai de onegaishimasu. Osusume wa dore desu ka.',
            english: 'For here, please. Which one is your recommendation?'
          },
          {
            speaker: 'Ren',
            japanese: 'まっちゃラテが にんきですよ。日本語が おじょうずですね！どこで ならいましたか。',
            romaji: 'Matcha rate ga ninki desu yo. Nihongo ga ojouzu desu ne! Doko de naraimashita ka.',
            english: 'Our matcha latte is popular. Your Japanese is wonderful! Where did you learn it?'
          },
          {
            speaker: 'Maya',
            japanese: 'いいえ、まだまだです。大学で すこし べんきょうしました。いま、かんじを よむことが できます！',
            romaji: 'Iie, madamada desu. Daigaku de sukoshi benkyou shimashita. Ima, kanji o yomu koto ga dekimasu!',
            english: 'No, I still have a long way to go. I studied a little at university. Now I can read kanji!'
          },
          {
            speaker: 'Ren',
            japanese: 'すごいですね！また 来年も きょうとに あそびに きてくださいね。',
            romaji: 'Sugoi desu ne! Mata rainen mo Kyouto ni asobi ni kite kudasai ne.',
            english: 'That’s amazing! Please come visit Kyoto again next year too!'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Kyoto Story Review',
        instructions: 'Test your memory of the Kyoto adventure by filling in the missing pieces.',
        exercises: [
          {
            prompt: 'Maya arrived at 9:00 a.m.',
            sentenceWithBlank: '＿＿＿九時に きょうとえきに つきました。',
            options: ['午前', '午後', '毎日'],
            answer: '午前',
            explanation: '午前 (ごぜん) means a.m.'
          },
          {
            prompt: 'She did not know where the bus stop was, so she asked.',
            sentenceWithBlank: 'わかりません。＿＿＿、えきの ひとに ききました。',
            options: ['だから', 'でも', 'それに'],
            answer: 'だから',
            explanation: 'だから ("so") connects not knowing to asking for help.'
          },
          {
            prompt: 'She can now read kanji!',
            sentenceWithBlank: 'かんじを よむ＿＿＿が できます。',
            options: ['こと', 'もの', 'ひと'],
            answer: 'こと',
            explanation: 'よむ + こと + ができます = "can read."'
          },
          {
            prompt: 'The river was sparkling beautifully.',
            sentenceWithBlank: '川が ＿＿＿して、とても きれいでした。',
            options: ['キラキラ', 'ペラペラ', 'バタバタ'],
            answer: 'キラキラ',
            explanation: 'キラキラ describes sparkling light on water.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Volume 2 Complete — Next Stop: Volume 3!',
        tipTitle: 'Look How Far You Have Come!',
        body: [
          "Take a deep breath and celebrate! Across Volume 2, you have mastered Katakana and its expressive sound effects, conquered all the N5 question words, learned how to connect your thoughts smoothly, navigated giving and borrowing, talked about your skills, unlocked dozens of visual kanji compounds, and practiced real-world ordering and directions.",
          "With Volume 2 behind you, you now have a solid, joyful JLPT N5 foundation. Whenever you are ready, Volume 3 is waiting to take you into JLPT N4—with plain speech, quoting, giving reasons, conditionals, and richer stories. よく できました！ (Well done!)"
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'In the story, what did Maya say when Ren complimented her Japanese?',
        audioText: 'いいえ、まだまだです',
        options: [
          { label: 'いいえ、まだまだです。', isCorrect: true },
          { label: 'はい、ペラペラです。', isCorrect: false },
          { label: 'ぜんぜん わかりません。', isCorrect: false }
        ],
        gentleTip: 'いいえ、まだまだです is the warm, modest Japanese response to a compliment.'
      },
      {
        prompt: 'What does 来年も (らいねんも) mean in Ren’s goodbye?',
        audioText: 'らいねんも',
        options: [
          { label: 'Next year too', isCorrect: true },
          { label: 'Last week too', isCorrect: false },
          { label: 'Every morning too', isCorrect: false }
        ],
        gentleTip: '来 (coming) + 年 (year) = 来年 (next year).'
      },
      {
        prompt: 'Which phrase means "I took a walk near the river"?',
        audioText: 'かわの ちかくを さんぽしました',
        options: [
          { label: '川の 近くを 散歩しました。', isCorrect: true },
          { label: '川の 近くで 買い物を しました。', isCorrect: false },
          { label: '川の 近くで 読書を しました。', isCorrect: false }
        ],
        gentleTip: '散歩 (さんぽ) means taking a leisurely walk.'
      }
    ]
  }
];
