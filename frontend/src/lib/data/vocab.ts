import { VocabularyEntry } from '@/types';

export const VOCABULARY_CATALOG: VocabularyEntry[] = [
  {
    id: 'v_taberu',
    word: '食べる',
    reading: 'たべる',
    romaji: 'taberu',
    meanings: ['to eat', 'to consume food'],
    partOfSpeech: 'Ichidan Verb (一段動詞)',
    jlpt: 'N5',
    commonRank: 85,
    pitchAccent: 'たべる [2] (Heiban)',
    nuanceNotes: 'The foundational verb for eating. Used casually as 食べる, politely as 食べます (tabemasu), and in humble/honorific registers as 召し上がる (meshiauru) or いただく (itadaku).',
    kanjiUsed: ['食'],
    exampleSentences: [
      {
        japanese: '朝ご飯にパンと卵を食べます。',
        furigana: 'あさごはん に パン と たまご を たべます。',
        romaji: 'Asagohan ni pan to tamago o tabemasu.',
        english: 'I eat bread and eggs for breakfast.',
        literalBreakdown: 'Breakfast [as/for] bread and egg [direct object marker: を] eat (polite).',
        contextNote: 'Standard Polite (Daily routine)',
        tokens: [
          { surface: '朝ご飯', reading: 'あさごはん', romaji: 'asagohan', partOfSpeech: 'noun', definition: 'breakfast' },
          { surface: 'に', reading: 'に', romaji: 'ni', partOfSpeech: 'particle', definition: 'for/as', isParticle: true },
          { surface: 'パン', reading: 'パン', romaji: 'pan', partOfSpeech: 'noun', definition: 'bread' },
          { surface: 'と', reading: 'と', romaji: 'to', partOfSpeech: 'particle', definition: 'and', isParticle: true },
          { surface: '卵', reading: 'たまご', romaji: 'tamago', partOfSpeech: 'noun', definition: 'egg' },
          { surface: 'を', reading: 'を', romaji: 'o', partOfSpeech: 'particle', definition: 'object marker', isParticle: true },
          { surface: '食べます', reading: 'たべます', romaji: 'tabemasu', partOfSpeech: 'verb', definition: 'eat (polite present)' }
        ]
      },
      {
        japanese: '今日のお昼は何食べる？',
        furigana: 'きょう の おひる は なに たべる？',
        romaji: 'Kyou no ohiru wa nani taberu?',
        english: 'What are you eating for lunch today?',
        literalBreakdown: 'Today [possessive: の] lunch [topic: は] what eat (casual question)?',
        contextNote: 'Casual Friendly (talking with friends)',
        tokens: [
          { surface: '今日', reading: 'きょう', romaji: 'kyou', partOfSpeech: 'noun', definition: 'today' },
          { surface: 'の', reading: 'の', romaji: 'no', partOfSpeech: 'particle', definition: 'possessive/link', isParticle: true },
          { surface: 'お昼', reading: 'おひる', romaji: 'ohiru', partOfSpeech: 'noun', definition: 'lunch' },
          { surface: 'は', reading: 'は', romaji: 'wa', partOfSpeech: 'particle', definition: 'topic marker', isParticle: true },
          { surface: '何', reading: 'なに', romaji: 'nani', partOfSpeech: 'pronoun', definition: 'what' },
          { surface: '食べる', reading: 'たべる', romaji: 'taberu', partOfSpeech: 'verb', definition: 'eat (plain form)' }
        ]
      },
      {
        japanese: '日本に来てから、寿司をよく食べるようになりました。',
        furigana: 'にほん に きて から、すし を よく たべる ように なりました。',
        romaji: 'Nihon ni kite kara, sushi o yoku taberu you ni narimashita.',
        english: 'Since coming to Japan, I have come to eat sushi frequently.',
        literalBreakdown: 'Japan [to] come after, sushi [object] often eat state-of became.',
        contextNote: 'Complex grammar pattern (〜ようになる: to reach the state of doing)',
        tokens: [
          { surface: '日本', reading: 'にほん', romaji: 'nihon', partOfSpeech: 'noun', definition: 'Japan' },
          { surface: 'に', reading: 'に', romaji: 'ni', partOfSpeech: 'particle', definition: 'to/direction', isParticle: true },
          { surface: '来てから', reading: 'きてから', romaji: 'kite kara', partOfSpeech: 'verb phrase', definition: 'since coming' },
          { surface: '寿司', reading: 'すし', romaji: 'sushi', partOfSpeech: 'noun', definition: 'sushi' },
          { surface: 'を', reading: 'を', romaji: 'o', partOfSpeech: 'particle', definition: 'object marker', isParticle: true },
          { surface: 'よく', reading: 'よく', romaji: 'yoku', partOfSpeech: 'adverb', definition: 'often / well' },
          { surface: '食べる', reading: 'たべる', romaji: 'taberu', partOfSpeech: 'verb', definition: 'eat' },
          { surface: 'ようになりました', reading: 'ように なりました', romaji: 'you ni narimashita', partOfSpeech: 'expression', definition: 'reached the state of' }
        ]
      }
    ]
  },
  {
    id: 'v_benkyou',
    word: '勉強',
    reading: 'べんきょう',
    romaji: 'benkyou',
    meanings: ['study', 'diligence', 'discount / price concession (merchant jargon)'],
    partOfSpeech: 'Suru Noun (サ変名詞)',
    jlpt: 'N5',
    commonRank: 120,
    pitchAccent: 'べんきょう [0] (Heiban)',
    nuanceNotes: 'Combines 勉 (exertion / effort) and 強 (strong / forcing oneself). In Kansai merchant culture, "勉強する" can also colloquially mean giving a discount or cutting the price!',
    kanjiUsed: ['勉', '強'],
    exampleSentences: [
      {
        japanese: '毎日二時間日本語を勉強しています。',
        furigana: 'まいにち にじかん にほんご を べんきょう して います。',
        romaji: 'Mainichi nijikan nihongo o benkyou shite imasu.',
        english: 'I study Japanese for two hours every day.',
        literalBreakdown: 'Every-day two-hours Japanese [object] study doing am.',
        contextNote: 'Continuous aspect (〜ている)'
      },
      {
        japanese: '図書館は静かなので、勉強がとてもはかどります。',
        furigana: 'としょかん は しずか なので、べんきょう が とても はかどります。',
        romaji: 'Toshokan wa shizuka nanode, benkyou ga totemo hakadorimasu.',
        english: 'Because the library is quiet, my studies make great progress.',
        literalBreakdown: 'Library [topic] quiet because, study [subject] very makes-headway.'
      },
      {
        japanese: '店員さん、もう少し勉強してもらえませんか？',
        furigana: 'てんいんさん、もう すこし べんきょう して もらえません か？',
        romaji: 'Ten\'in-san, mou sukoshi benkyou shite moraemasen ka?',
        english: 'Excuse me shopkeeper, could you give me a little bit of a discount?',
        literalBreakdown: 'Shopkeeper, more a-little discount doing cannot-receive [question]?',
        contextNote: 'Shopping Nuance (Haggling politely)'
      }
    ]
  },
  {
    id: 'v_omoshiroi',
    word: '面白い',
    reading: 'おもしろい',
    romaji: 'omoshiroi',
    meanings: ['interesting', 'fascinating', 'amusing / funny'],
    partOfSpeech: 'I-Adjective (い形容詞)',
    jlpt: 'N5',
    commonRank: 98,
    pitchAccent: 'おもしろい [4] (Nakadaka)',
    nuanceNotes: 'Originally meant "white face" (面 = face, 白 = white), describing the visual delight and bright facial expression when seeing something wondrous around an ancient fire. Means both "intellectually intriguing" and "humorous/funny".',
    kanjiUsed: ['面', '白'],
    exampleSentences: [
      {
        japanese: 'この小説の結末はとても面白いです。',
        furigana: 'この しょうせつ の けつまつ は とても おもしろい です。',
        romaji: 'Kono shousetsu no ketsumatsu wa totemo omoshiroi desu.',
        english: 'The ending of this novel is very interesting.',
        literalBreakdown: 'This novel [of] ending [topic] very interesting is.'
      },
      {
        japanese: '田中さんの話はいつもユーモアがあって面白い。',
        furigana: 'たなかさん の はなし は いつも ユーモア が あって おもしろい。',
        romaji: 'Tanaka-san no hanashi wa itsumo yuumoa ga atte omoshiroi.',
        english: 'Mr. Tanaka\'s stories are always humorous and funny.',
        literalBreakdown: 'Tanaka-san [of] story [topic] always humor [subject] having funny.'
      }
    ]
  },
  {
    id: 'v_ichijirushii',
    word: '著しい',
    reading: 'いちじるしい',
    romaji: 'ichijirushii',
    meanings: ['remarkable', 'striking', 'conspicuous', 'considerable'],
    partOfSpeech: 'I-Adjective (い形容詞)',
    jlpt: 'N1',
    commonRank: 620,
    pitchAccent: 'いちじるしい [5]',
    nuanceNotes: 'Essential for JLPT N1 reading sections and news articles. Derived from "市印 (ichi-shirushi)", a clear public marker in a marketplace. Used to describe significant, clearly noticeable changes, growth, or declines.',
    kanjiUsed: ['著'],
    exampleSentences: [
      {
        japanese: '近年、人工知能技術の進歩は著しいものがある。',
        furigana: 'きんねん、じんこうちのう ぎじゅつ の しんぽ は いちじるしい もの が ある。',
        romaji: 'Kinnen, jinkouchinou gijutsu no shinpo wa ichijirushii mono ga aru.',
        english: 'In recent years, the advancement of artificial intelligence technology has been truly remarkable.',
        literalBreakdown: 'Recent-years, AI technology [of] progress [topic] remarkable thing [subject] exists.',
        contextNote: 'Formal / Academic / N1 Exam Essay'
      },
      {
        japanese: '患者の病状には著しい回復が見られます。',
        furigana: 'かんじゃ の びょうじょう に は いちじるしい かいふく が みられます。',
        romaji: 'Kanja no byoujou ni wa ichijirushii kaifuku ga miraremasu.',
        english: 'A striking recovery can be seen in the patient\'s condition.',
        literalBreakdown: 'Patient [of] medical-condition [in/topic] remarkable recovery [subject] is-observed.',
        contextNote: 'Medical / Professional Report'
      }
    ]
  }
];
