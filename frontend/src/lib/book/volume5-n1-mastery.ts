import { BookChapter } from './types';

const PART_NUMBER = 5;
const PART_TITLE = 'Volume 5 · Advanced Expression & N2–N1 Grammar/Reading Mastery';

export const VOLUME_5_N1_MASTERY: BookChapter[] = [
  // =========================================================================
  // 1. N1 Classical & Literary Grammar I
  // =========================================================================
  {
    id: 'v5-n1-classical-grammar-1',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 338,
    title: 'N1 Classical & Literary Grammar I: 〜んばかり・〜べく・〜ずにはおかない・〜まじき',
    subtitle: 'Master fossilized classical auxiliaries (助動詞) that appear constantly in N1 novels, editorials, and formal speeches.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Why N1 Uses Classical Verb Endings (and How to Decode Them Instantly)',
        body: [
          'When you reach JLPT N1, modern conversational grammar suddenly gives way to fossilized classical Japanese auxiliaries (文語助動詞). Even native speakers do not conjugate classical Japanese from scratch in daily conversation, yet newspapers, novels, legal notices, and formal speeches rely on these endings because they pack a strong emotional or logical punch into two or three syllables.',
          'Think of these four endings as high-precision shortcuts for ideas that would sound wordy in casual Japanese. Instead of saying 「今にも泣き出しそうな顔をしている」, a writer uses 〜んばかり: 泣き出さんばかりの顔. The classical ending 〜ん (from older む) carries the feeling of "on the very brink of bursting out." Remember the one irregular verb rule: する becomes せんばかり (for example, 言わんばかりの目つき = eyes looking as if about to say something).',
          'Second, 〜べく and 〜べくして both come from the classical auxiliary べし (should / ought to / bound to), but their meanings split sharply depending on whether the verb repeats. [Verb] + べく expresses formal purpose ("in order to ~"), as in 成功すべく努力する. By contrast, [Verb A] + べくして + [Verb A] means "bound to happen as a natural consequence," as in 起こるべくして起きた事故 (an accident that was inevitable given the circumstances).',
          'Third, 〜ずにはおかない (and its variant 〜ないではおかない) combines the classical negative 〜ず with おく (to leave/let be): literally "will not leave the situation without making ~ happen." It describes an irresistible force—a film that moves every viewer to tears, or a scandal that inevitably provokes public outrage. Unlike 〜ざるを得ない (which expresses external obligation, "I have no choice but to ~"), 〜ずにはおかない describes an automatic causal or emotional impact.',
          'Fourth, 〜まじき comes from the classical negative-obligation auxiliary まじ ("must not / should never") and always modifies a noun: 教師としてあるまじき行為 (conduct utterly unbecoming of a teacher). It carries moral outrage—not just "mistaken," but "unforgivable for someone in that role."'
        ],
        comparison: {
          leftLabel: '〜ざるを得ない (external necessity)',
          leftText: '予算不足のため、計画を中止せざるを得ない。\n(Due to budget shortages, we have no choice but to cancel the plan.)',
          rightLabel: '〜ずにはおかない (inevitable emotional/causal impact)',
          rightText: 'その真摯な態度は、見る者の心を動かさずにはおかない。\n(That sincere attitude cannot fail to move the hearts of those who see it.)'
        },
        takeaway: 'Spot the classical stem: 〜んばかり (on the verge of), 〜べく (in order to / bound to), 〜ずにはおかない (inevitably provokes), 〜まじき (unforgivable for).'
      },
      {
        kind: 'builder',
        heading: 'Classical Stem Conjugation & Usage',
        formula: '[Verb ない-stem] + んばかり / ずにはおかない ｜ [Verb dict.] + べく / まじき',
        formulaMeaning: 'Vivid imminence · Formal purpose · Irresistible effect · Moral prohibition',
        whyItWorks: 'Watch the irregular verb する: it becomes せんばかり, すべく, せずにはおかない, and すまじき (or あるまじき for ある).',
        examples: [
          {
            japanese: '彼は今にも飛び出さんばかりの勢いで立ち上がった。',
            romaji: '',
            english: 'He stood up with such momentum that he looked ready to bolt out at any moment.',
            breakdown: '飛び出す → 飛び出さ + んばかりの + 勢い (noun modification).'
          },
          {
            japanese: '長年のデータに基づき、新制度を導入すべく準備を進めている。',
            romaji: '',
            english: 'Based on years of data, we are advancing preparations in order to introduce the new system.',
            breakdown: '導入する → 導入すべく (formal "in order to").'
          },
          {
            japanese: 'その不正は、国民の信頼を根底から揺るがさずにはおかない。',
            romaji: '',
            english: 'That misconduct cannot fail to shake the public’s trust from its very foundation.',
            breakdown: '揺るがす → 揺るがさ + ずにはおかない.'
          },
          {
            japanese: '個人情報の漏洩は、医療従事者としてあるまじき失態だ。',
            romaji: '',
            english: 'Leaking personal data is an inexcusable blunder for a medical professional.',
            breakdown: 'ある + まじき + 失態 (conduct utterly unbecoming).'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'N1 Classical Grammar Drill',
        instructions: 'Select the classical pattern that matches both grammar connection and register.',
        exercises: [
          {
            prompt: 'Choose the expression meaning "as if about to burst":',
            sentenceWithBlank: '会場は割れん [ _ ] の拍手に包まれた。',
            options: ['ばかり', 'べく', 'まじき', 'ずにはおかない'],
            answer: 'ばかり',
            explanation: '割れんばかりの拍手 = thunderous applause (as if about to split the hall). Notice 〜べく means "in order to", 〜まじき means "unforgivable", and 〜ずにはおかない cannot modify 拍手 like this.'
          },
          {
            prompt: 'Choose the expression meaning "happened as was bound to happen":',
            sentenceWithBlank: '安全管理を怠った以上、この事故は起きる [ _ ] 起きたと言える。',
            options: ['べくして', 'んばかりに', 'まじき', 'ずにはおかず'],
            answer: 'べくして',
            explanation: '起きるべくして起きた = happened inevitably / as was bound to happen. Repeating the same verb before and after べくして is the signature pattern.'
          },
          {
            prompt: 'Choose the expression meaning "unbecoming of a journalist":',
            sentenceWithBlank: '事実確認をせず記事を出すのは、報道機関としてある [ _ ] 行為だ。',
            options: ['まじき', 'べく', 'んばかり', 'ざる'],
            answer: 'まじき',
            explanation: 'あるまじき行為 = inexcusable conduct unbecoming of one’s role. 〜べく expresses purpose, 〜んばかり expresses imminence, and 〜ざる belongs to 〜ざるを得ない.'
          },
          {
            prompt: 'Choose the expression meaning "will inevitably provoke criticism":',
            sentenceWithBlank: '説明責任を果たさない姿勢は、市民の反発を招か [ _ ]。',
            options: ['ずにはおかない', 'んばかりだ', 'べくして起きる', 'まじきことだ'],
            answer: 'ずにはおかない',
            explanation: '招かずにはおかない = will inevitably invite/provoke (backlash). Note how 招く takes the ない-stem 招か before ずにはおかない.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Common Exam Trap: する Conjugation Before Classical Endings',
        tipTitle: 'Why *するべく and *するんばかり are always wrong',
        body: [
          'In modern Japanese, する is irregular, and in classical endings it reverts to its older literary stem す or せ. That is why JLPT N1 examiners love testing する verbs in multiple-choice questions.',
          'Memorize these four fixed forms as single chunks: すべく (in order to do), せんばかり (as if about to do), せずにはおかない (will inevitably do/cause), and すまじき / あるまじき (unbecoming).'
        ],
        commonMistake: {
          wrong: '新制度を導入するべく準備を進めている。',
          right: '新制度を導入すべく準備を進めている。',
          why: 'する contracts to す before べく (導入すべく). Only regular verbs keep their full dictionary form before べく.'
        }
      }
    ],
    quickCheck: [
      {
        prompt: 'What is the irregular する form before 〜べく ("in order to")?',
        audioText: '導入すべく',
        options: [
          { label: 'すべく (e.g. 導入すべく)', isCorrect: true },
          { label: 'するべく', isCorrect: false },
          { label: 'しべく', isCorrect: false }
        ],
        gentleTip: 'する contracts to す before べく → すべく.'
      },
      {
        prompt: 'Which sentence correctly uses 〜んばかり?',
        audioText: '今にも泣き出さんばかりの顔をしていた。',
        options: [
          { label: '今にも泣き出さんばかりの顔をしていた。', isCorrect: true },
          { label: '今にも泣き出さんべく顔をしていた。', isCorrect: false }
        ],
        gentleTip: '〜んばかりの [Noun] = looking as if about to ~.'
      },
      {
        prompt: 'What nuance does 起こるべくして起きた carry?',
        audioText: '起こるべくして起きた',
        options: [
          { label: 'It was bound to happen given the circumstances', isCorrect: true },
          { label: 'It happened completely by pure luck', isCorrect: false }
        ],
        gentleTip: '〜べくして + [same verb] = inevitably happened as expected.'
      }
    ]
  },

  // =========================================================================
  // 2. N1 Classical & Literary Grammar II
  // =========================================================================
  {
    id: 'v5-n1-classical-grammar-2',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 339,
    title: 'N1 Classical & Literary Grammar II: 〜ようものなら・〜たりとも・〜とあれば・〜ともあろうものが',
    subtitle: 'Master high-stakes conditionals, absolute minimums, and literary irony for N1.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'High-Stakes Conditionals & Absolute Thresholds Explained',
        body: [
          'At N1, conditional grammar does far more than state a neutral "if." Each pattern encodes the speaker’s emotional stance—alarm at a catastrophic mistake, zero-tolerance discipline, fierce resolve, or bitter disappointment.',
          '• 〜ようものなら ("If someone were ever to ~"): Built from the volitional form (遅れよう, 言おう) + ものなら. It warns of a severe or disastrous consequence. Because it expresses dread, you never pair it with a happy outcome like winning a prize.',
          '• 〜たりとも〜ない ("Not even a single ~"): Built from a minimal 1-unit noun (一秒, 一滴, 一文字, 一人) + たりとも + negative predicate. It emphasizes absolute zero tolerance: 一秒たりとも無駄にしない means "not waste even a single second."',
          '• 〜とあれば ("If it is the case that ~"): Expresses strong willingness or special action when a worthy or unusual condition holds—especially for someone you care about or a critical goal: 友のためとあれば、どんな苦労もいとわない.',
          '• 〜ともあろうものが / 〜ともあろう人が ("Someone of [high status], of all people!"): Marks shock when a respected expert, leader, or institution commits an elementary blunder. The sentence almost always ends in criticism or disbelief (〜とは情けない / 〜とは信じられない).'
        ],
        comparison: {
          leftLabel: '〜ようものなら (warning of disaster)',
          leftText: '機密を漏らそうものなら、即刻解雇される。\n(If you ever leak confidential info, you’ll be fired on the spot.)',
          rightLabel: '〜とあれば (willing resolve for a cause)',
          rightText: '会社の信用を守るためとあれば、全力を尽くす。\n(If it is to protect the company’s trust, I will give it my all.)'
        },
        takeaway: 'ようものなら = catastrophic "if"; たりとも〜ない = "not even one"; とあれば = "if it’s for ~"; ともあろうものが = "someone of that stature, of all people!"'
      },
      {
        kind: 'builder',
        heading: 'N1 Conditionals & Irony in Action',
        formula: '[Volitional] + ようものなら ｜ [1-unit Noun] + たりとも〜ない ｜ [Status] + ともあろうものが',
        formulaMeaning: 'Dire "if" · Absolute zero exception · High-status disappointment',
        whyItWorks: 'Notice the pairing: ようものなら demands a negative outcome; たりとも demands a negative predicate; ともあろうものが ends in surprise/criticism (〜とは / 〜のに).',
        examples: [
          {
            japanese: '会議に一分でも遅れようものなら、部長に厳しく叱責される。',
            romaji: '',
            english: 'If you are even one minute late to the meeting, the department head will scold you severely.',
            breakdown: '遅れる → 遅れよう + ものなら + severe consequence.'
          },
          {
            japanese: '災害現場では、一秒たりとも判断を誤ることは許されない。',
            romaji: '',
            english: 'At a disaster site, misjudging by even a single second is unforgivable.',
            breakdown: '一秒 + たりとも + negative (許されない).'
          },
          {
            japanese: '地域の文化を守るためとあれば、喜んで協力しよう。',
            romaji: '',
            english: 'If it is for the sake of protecting local culture, I will gladly cooperate.',
            breakdown: 'ため + とあれば + resolute action.'
          },
          {
            japanese: 'ベテランの編集者ともあろう人が、こんな誤字を見逃すとは情けない。',
            romaji: '',
            english: 'How pathetic that someone of a veteran editor’s caliber would overlook a typo like this.',
            breakdown: '編集者 + ともあろう人 + exclamation of disappointment.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'N1 High-Stakes Conditional Practice',
        instructions: 'Choose the pattern that matches the emotional and logical frame of each sentence.',
        exercises: [
          {
            prompt: 'Complete the "catastrophic if" sentence:',
            sentenceWithBlank: 'こんな機密情報を外部に漏らそう [ _ ]、即刻解雇されてしまう。',
            options: ['ものなら', 'とあれば', 'たりとも', 'ともあろうものが'],
            answer: 'ものなら',
            explanation: 'Volitional 漏らそう + ものなら = if one were ever to leak this (disaster follows).'
          },
          {
            prompt: 'Complete the "not even a drop" sentence:',
            sentenceWithBlank: '水不足の地域では、水は一滴 [ _ ] 無駄にはできない。',
            options: ['たりとも', 'とあれば', 'ばかりに', 'ものなら'],
            answer: 'たりとも',
            explanation: '一滴たりとも〜ない = not even a single drop.'
          },
          {
            prompt: 'Complete the "someone of that stature" sentence:',
            sentenceWithBlank: '一流のピアニスト [ _ ]、本番で楽譜を忘れるとは信じられない。',
            options: ['ともあろうものが', 'たりとも', 'とあれば', 'ようものなら'],
            answer: 'ともあろうものが',
            explanation: '〜ともあろうものが expresses disbelief at a distinguished person’s blunder.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which verb form precedes 〜ようものなら?',
        audioText: '遅れようものなら',
        options: [
          { label: 'Volitional form (e.g. 遅れよう, 言おう)', isCorrect: true },
          { label: 'ない-form (e.g. 遅れない)', isCorrect: false }
        ],
        gentleTip: 'Always [Volitional] + ものなら (e.g. 失敗しようものなら).'
      },
      {
        prompt: 'What must follow 〜たりとも?',
        audioText: '一秒たりとも無駄にしない',
        options: [
          { label: 'A negative predicate (〜ない / 〜許されない)', isCorrect: true },
          { label: 'A positive desire (〜たい)', isCorrect: false }
        ],
        gentleTip: '〜たりとも is a negative polarity item: "not even one ~."'
      },
      {
        prompt: 'Which sentence expresses willing resolve for a worthy cause?',
        audioText: '子どものためとあれば、何でもする。',
        options: [
          { label: '子どものためとあれば、何でもする。', isCorrect: true },
          { label: '子どものためともあろうものが、何でもする。', isCorrect: false }
        ],
        gentleTip: '〜とあれば = "if it is for [that purpose], I’ll gladly..."'
      }
    ]
  },

  // =========================================================================
  // 3. N1 High-Register Evaluation & Boundaries
  // =========================================================================
  {
    id: 'v5-n1-evaluation-boundaries',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 340,
    title: 'N1 Evaluation & Boundaries: 〜極まりない・〜に堪えない・〜てしかるべき・〜を皮切りに',
    subtitle: 'Distinguish formal praise, severe criticism, moral obligation, and sequential catalysts.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Precision in Praise, Criticism, Polarity & Sequence',
        body: [
          'Formal essays, press releases, and speeches require exact register—knowing how to condemn a reckless act, express overwhelming gratitude, or mark the start of a chain reaction without sounding casual.',
          '• 〜極まりない / 〜極まる ("Utterly ~ / the height of ~"): Attaches to な-adjective stems (失礼極まりない = utterly rude, 無謀極まりない = utterly reckless, 危険極まりない = extremely dangerous). Most commonly used for strong negative judgment, though 感動極まる appears in literary praise.',
          '• 〜に堪えない vs. 〜に堪える (The Polarity Trap!): This is one of the most tested N1 distinctions. With perception verbs (見るに堪えない / 聞くに堪えない), に堪えない means "too awful/painful to watch or hear." However, with emotion nouns (感謝に堪えない / 遺憾に堪えない / 同情に堪えない), it means "cannot contain one’s emotion" = deeply grateful / deeply regrettable. Meanwhile, positive 鑑賞に堪える means "worth appreciating / holds up to scrutiny."',
          '• 〜てしかるべきだ ("Ought to ~ / it is only proper that ~"): Stronger and more formal than 〜べきだ, expressing what society or ethics rightly expects: 謝罪してしかるべきだ.',
          '• 〜を皮切りに(して) ("Starting with ~") vs. 〜あっての [Noun] ("Only possible thanks to ~"): 〜を皮切りに marks the first event that triggers a series of similar events (e.g. a nationwide tour). 〜あっての credits the indispensable foundation behind a success (お客様あっての商売).'
        ],
        comparison: {
          leftLabel: '見るに堪えない (negative: unbearable)',
          leftText: '準備不足の演技は、正直なところ見るに堪えない。\n(The underprepared performance is honestly painful to watch.)',
          rightLabel: '感謝に堪えない (positive: overwhelming gratitude)',
          rightText: '皆様の温かいご支援に、感謝に堪えません。\n(I am overwhelmed with gratitude for your warm support.)'
        },
        takeaway: 'Be careful with 〜に堪えない: with 見る/聞く it means "unbearable to watch/hear"; with 感謝/遺憾 it means "deeply grateful / deeply regrettable."'
      },
      {
        kind: 'workbook_fill',
        heading: 'N1 Register & Polarity Trap Drill',
        instructions: 'Watch for subtle positive vs. negative traps in each sentence.',
        exercises: [
          {
            prompt: 'Express "utterly reckless" in formal prose:',
            sentenceWithBlank: '装備なしで冬山に登るのは、無謀 [ _ ] 行為だ。',
            options: ['極まりない', 'てしかるべき', 'を皮切りに', 'あっての'],
            answer: '極まりない',
            explanation: '無謀極まりない = utterly reckless / the height of recklessness.'
          },
          {
            prompt: 'Express "deeply grateful" in a formal speech:',
            sentenceWithBlank: '長年のご厚情に対し、感謝 [ _ ] 次第でございます。',
            options: ['に堪えない', 'に堪える', 'を皮切りに', '極まる'],
            answer: 'に堪えない',
            explanation: '感謝に堪えない = cannot contain one’s gratitude (deeply grateful).'
          },
          {
            prompt: 'Express "starting with Tokyo, branches opened nationwide":',
            sentenceWithBlank: '東京店 [ _ ]、全国に支店が次々とオープンした。',
            options: ['を皮切りに', 'あっての', 'に即して', '極まりなく'],
            answer: 'を皮切りに',
            explanation: '〜を皮切りに = starting with X, a series of similar events followed.'
          },
          {
            prompt: 'Express "it is only right that the company compensates customers":',
            sentenceWithBlank: '製品の欠陥が認められた以上、企業は速やかに補償し [ _ ] だ。',
            options: ['てしかるべき', 'に堪えない', '極まりない', 'を皮切りに'],
            answer: 'てしかるべき',
            explanation: '〜てしかるべきだ = ought to / it is only proper to.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What does 見るに堪えない mean?',
        audioText: '見るに堪えない',
        options: [
          { label: 'Painful / unbearable to watch', isCorrect: true },
          { label: 'Worth watching repeatedly', isCorrect: false }
        ],
        gentleTip: '見るに堪えない = so pathetic/awful you cannot bear to watch.'
      },
      {
        prompt: 'What does 感謝に堪えない mean?',
        audioText: '感謝に堪えない',
        options: [
          { label: 'Deeply / overwhelmingly grateful', isCorrect: true },
          { label: 'Unable to feel grateful', isCorrect: false }
        ],
        gentleTip: 'With emotion nouns (感謝・遺憾・同情), に堪えない means "overwhelmed by ~."'
      },
      {
        prompt: 'Which expression means "only possible thanks to X"?',
        audioText: 'お客様あっての商売です。',
        options: [
          { label: 'お客様あっての商売です。', isCorrect: true },
          { label: 'お客様を皮切りの商売です。', isCorrect: false }
        ],
        gentleTip: 'X あっての Y = Y exists only thanks to X.'
      }
    ]
  },

  // =========================================================================
  // 4. N1 Kanji Precision I: Abstract Compounds & 漢語
  // =========================================================================
  {
    id: 'v5-n1-kanji-abstract-compounds',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 341,
    title: 'N1 Kanji Precision I: High-Frequency Abstract Compounds (抽象漢語)',
    subtitle: 'Master 16 core N1 2-kanji compounds that anchor editorials, academic texts, and JLPT N1 vocabulary.',
    tag: 'Kanji',
    pages: [
      {
        kind: 'concept',
        heading: 'Reading N1 Compounds by Root Morpheme & Collocation',
        body: [
          'At JLPT N1, memorizing isolated kanji characters one by one is inefficient. Real N1 reading speed comes from recognizing 2-kanji 漢語 (Sino-Japanese compounds) as semantic pairs where both characters reinforce a single abstract image—such as 齟齬 (mismatching teeth → discrepancy), 頓挫 (stumble and break → stall/collapse), 払拭 (sweep and wipe → dispel), and 抜本的 (pull out by the root → fundamental).',
          'Notice that most N1 compounds fall into three structural patterns: (1) Synonym pairs where both kanji mean almost the same thing (妥協, 刷新, 曖昧, 緻密), (2) Action-object or cause-result pairs (是正 = make right, 凌駕 = rise above and press down → surpass), and (3) Metaphorical pairs drawn from nature or daily craft (葛藤 = tangled kudzu and wisteria vines → inner conflict; 網羅 = fishing net and bird net → cover exhaustively).',
          'Finally, always learn the compound together with its natural verb or noun collocation (e.g. 不信感を払拭する, 認識に齟齬が生じる, 前例を踏襲する). On the N1 Vocabulary Usage section (用法), you are often tested on whether a word pairs naturally with people, systems, or abstract ideas.'
        ],
        takeaway: 'Read every N1 compound with its kana reading first—never fall back on romaji.'
      },
      {
        kind: 'concept',
        heading: 'Decoding Academic, Legal & Psychological Prose at N1',
        body: [
          'JLPT N1 reading passages rarely talk about daily errands. They are drawn from sociology, economics, cognitive psychology, law, and philosophy. If you do not know core terms like 乖離 (divergence), 脆弱 (fragile), 裁量 (discretion), or 錯覚 (illusion), even simple grammar becomes unreadable.',
          'Pay close attention to antonym pairs that authors use to structure arguments: 脆弱 (fragile) vs. 堅牢 (robust), 普遍 (universal) vs. 固有 (unique/inherent), and 均衡 (equilibrium) vs. 乖離 (divergence). Spotting these pairs lets you track the author’s contrast immediately.'
        ],
        takeaway: 'Learn academic N1 vocabulary in antonym pairs (脆弱 ↔ 堅牢, 普遍 ↔ 固有) to map essay arguments faster.'
      },
      {
        kind: 'items',
        heading: 'Core N1 Abstract Compounds (with Kana Readings)',
        intro: 'Study the kanji, exact kana reading, and typical collocation (which verbs/nouns pair naturally with each word).',
        itemType: 'kanji',
        items: [
          {
            id: 'n1k-1',
            japanese: '網羅（もうら）',
            romaji: '',
            english: 'comprehensive coverage; encompassing all',
            whyAndHow: '網 (net) + 羅 (bird net). Collocation: 基礎から応用まで網羅する (cover everything from basics to applications).',
            audioText: 'この一冊で試験範囲を網羅している。'
          },
          {
            id: 'n1k-2',
            japanese: '齟齬（そご）',
            romaji: '',
            english: 'discrepancy; mismatch; friction',
            whyAndHow: 'Literally uneven teeth failing to interlock. Collocation: 認識に齟齬が生じる (a discrepancy arises in understanding).',
            audioText: '双方の認識に齟齬が生じている。'
          },
          {
            id: 'n1k-3',
            japanese: '頓挫（とんざ）',
            romaji: '',
            english: 'setback; stall; deadlock',
            whyAndHow: 'Collocation: 計画が頓挫する (a plan stalls/collapses mid-way).',
            audioText: '資金難により計画が頓挫した。'
          },
          {
            id: 'n1k-4',
            japanese: '払拭（ふっしょく）',
            romaji: '',
            english: 'wiping away; dispelling (doubts, stigma)',
            whyAndHow: '払 (sweep) + 拭 (wipe). Collocation: 不安を払拭する, 固定観念を払拭する.',
            audioText: '過去のイメージを払拭する。'
          },
          {
            id: 'n1k-5',
            japanese: '示唆（しさ）',
            romaji: '',
            english: 'suggestion; implication; hint',
            whyAndHow: 'Reading trap: しさ (not しじ!). Collocation: 重要な事実を示唆する (suggest an important fact).',
            audioText: '調査結果は新たな課題を示唆している。'
          },
          {
            id: 'n1k-6',
            japanese: '抜本的（ばっぽんてき）',
            romaji: '',
            english: 'drastic; fundamental; root-and-branch',
            whyAndHow: '抜 (pull out) + 本 (root). Collocation: 抜本的な改革 (fundamental reform).',
            audioText: '抜本的な見直しが求められている。'
          },
          {
            id: 'n1k-7',
            japanese: '顕著（けんちょ）',
            romaji: '',
            english: 'remarkable; conspicuous; pronounced',
            whyAndHow: 'な-adjective. Collocation: 顕著な増加 (a marked increase), 効果が顕著に表れる.',
            audioText: '都市部で人口減少が顕著だ。'
          },
          {
            id: 'n1k-8',
            japanese: '緻密（ちみつ）',
            romaji: '',
            english: 'minute; intricate; meticulous',
            whyAndHow: 'な-adjective. Collocation: 緻密な計算 (meticulous calculation), 緻密な構成.',
            audioText: '緻密な取材に基づく記事だ。'
          },
          {
            id: 'n1k-9',
            japanese: '凌駕（りょうが）',
            romaji: '',
            english: 'surpassing; outstripping; excelling',
            whyAndHow: 'Collocation: 前作を凌駕する (surpass the previous work).',
            audioText: '新技術が従来品を大きく凌駕した。'
          },
          {
            id: 'n1k-10',
            japanese: '淘汰（とうた）',
            romaji: '',
            english: 'weeding out; natural selection',
            whyAndHow: 'Collocation: 市場から淘汰される (be weeded out of the market), 自然淘汰.',
            audioText: '競争力のない企業は淘汰される。'
          },
          {
            id: 'n1k-11',
            japanese: '踏襲（とうしゅう）',
            romaji: '',
            english: 'following (a precedent/tradition)',
            whyAndHow: 'Collocation: 前例を踏襲する (follow precedent). Often contrasted with 刷新 (overhaul).',
            audioText: '従来の方針を踏襲するだけでは不十分だ。'
          },
          {
            id: 'n1k-12',
            japanese: '刷新（さっしん）',
            romaji: '',
            english: 'complete renewal; overhaul; reform',
            whyAndHow: '刷 (sweep/print) + 新 (new). Collocation: 体制を刷新する (overhaul the system).',
            audioText: '経営陣を一新し、組織を刷新した。'
          },
          {
            id: 'n1k-13',
            japanese: '是正（ぜせい）',
            romaji: '',
            english: 'rectification; correction (of inequality/flaws)',
            whyAndHow: '是 (right) + 正 (correct). Collocation: 格差を是正する (rectify disparities).',
            audioText: '地域間の格差を是正する必要がある。'
          },
          {
            id: 'n1k-14',
            japanese: '葛藤（かっとう）',
            romaji: '',
            english: 'inner conflict; dilemma; discord',
            whyAndHow: 'Literally tangled vines (葛 + 藤). Collocation: 理想と現実の葛藤.',
            audioText: '彼は理想と現実の葛藤に苦しんだ。'
          },
          {
            id: 'n1k-15',
            japanese: '妥協（だきょう）',
            romaji: '',
            english: 'compromise',
            whyAndHow: 'Collocation: 妥協点を見いだす (find common ground), 妥協を許さない (uncompromising).',
            audioText: '品質に関しては一切妥協しない。'
          },
          {
            id: 'n1k-16',
            japanese: '曖昧（あいまい）',
            romaji: '',
            english: 'vague; ambiguous',
            whyAndHow: 'な-adjective. Collocation: 曖昧な返事 (vague reply), 表現を曖昧にする.',
            audioText: '曖昧な表現は誤解を招く。'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'N1 Compound Context Drill',
        instructions: 'Choose the exact N1 compound that fits each formal sentence.',
        exercises: [
          {
            prompt: 'Select the compound meaning "a discrepancy in understanding":',
            sentenceWithBlank: '部署間の連絡不足から、認識に [ _ ] が生じた。',
            options: ['齟齬', '網羅', '刷新', '妥協'],
            answer: '齟齬',
            explanation: '認識に齟齬が生じる = a discrepancy/mismatch arises in understanding.'
          },
          {
            prompt: 'Select the compound meaning "following precedent" (contrasted with reform):',
            sentenceWithBlank: '前例を [ _ ] するばかりでは、時代の変化に対応できない。',
            options: ['踏襲', '払拭', '凌駕', '是正'],
            answer: '踏襲',
            explanation: '前例を踏襲する = blindly follow precedent.'
          },
          {
            prompt: 'Select the compound meaning "dispel / wipe away doubts":',
            sentenceWithBlank: '丁寧なデータ開示によって、利用者の不信感を [ _ ] した。',
            options: ['払拭', '頓挫', '淘汰', '示唆'],
            answer: '払拭',
            explanation: '不信感を払拭する = wipe away distrust.'
          },
          {
            prompt: 'Select the compound meaning "rectify (disparities)":',
            sentenceWithBlank: '男女間の賃金格差を [ _ ] するための法整備が進んでいる。',
            options: ['是正', '葛藤', '曖昧', '踏襲'],
            answer: '是正',
            explanation: '格差を是正する = rectify disparities.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What is the correct reading of 示唆?',
        audioText: 'しさ',
        options: [
          { label: 'しさ', isCorrect: true },
          { label: 'しじ', isCorrect: false },
          { label: 'ししゃ', isCorrect: false }
        ],
        gentleTip: '示唆 is read しさ (meaning "suggestion/implication"). 指示 is しじ ("instruction").'
      },
      {
        prompt: 'Which word means "a plan stalls/collapses mid-way"?',
        audioText: '計画が頓挫する',
        options: [
          { label: '頓挫（とんざ）', isCorrect: true },
          { label: '網羅（もうら）', isCorrect: false }
        ],
        gentleTip: '計画が頓挫する = the project hits a deadlock/stalls.'
      },
      {
        prompt: 'Which pair are near-opposites?',
        audioText: '踏襲と刷新',
        options: [
          { label: '踏襲（follow precedent）vs. 刷新（overhaul/renew）', isCorrect: true },
          { label: '緻密 vs. 抜本的', isCorrect: false }
        ],
        gentleTip: '踏襲 preserves the old way; 刷新 overhauls it.'
      }
    ]
  },

  // =========================================================================
  // 5. N1 Kanji Precision II: Homophones (同音異義語) & Special Readings (熟字訓)
  // =========================================================================
  {
    id: 'v5-n1-kanji-homophones-jukujikun',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 342,
    title: 'N1 Kanji Precision II: Homophones (同音異義語) & Special Readings (熟字訓)',
    subtitle: 'Eliminate the classic JLPT N1 traps: same pronunciation, completely different kanji and meaning.',
    tag: 'Kanji',
    pages: [
      {
        kind: 'concept',
        heading: 'Why Homophones & 熟字訓 Decide N1 Kanji Scores',
        body: [
          'Two things trip up even advanced learners on JLPT N1: (1) 同音異義語 (homophones pronounced identically, like ほしょう = 保証 / 保障 / 補償), and (2) 熟字訓 (multi-kanji words whose reading belongs to the whole word rather than individual characters, like 為替 かわせ or 老舗 しにせ).',
          'To master homophones without guessing, look at the **single distinguishing kanji** in each pair. For example, in 追及・追求・追究 (all read ついきゅう): 求 means "seek/desire" (利益を追求する = pursue profit), 究 means "research deeply" (真理を追究する = investigate truth), and 及 means "catch up to / press" (責任を追及する = press someone on responsibility).',
          'Similarly, for 保証・保障・補償 (all read ほしょう): 証 (proof/certificate) guarantees quality or identity (保証書), 障 (barrier/shield) safeguards rights or security (社会保障), and 償 (repay/indemnify) compensates financial loss or damage (損害補償).'
        ],
        comparison: {
          leftLabel: '保証・保障・補償 (all ほしょう)',
          leftText: '保証＝品質の約束 ／ 保障＝権利や安全の保護 ／ 補償＝損害の穴埋め',
          rightLabel: '追求・追究・追及 (all ついきゅう)',
          rightText: '追求＝利益や理想を求める ／ 追究＝真理を深く調べる ／ 追及＝責任を問いただす'
        },
        takeaway: 'Never guess a homophone by sound alone—check what kind of object or abstract concept it governs.'
      },
      {
        kind: 'concept',
        heading: 'Decoding Academic, Legal & Psychological Prose at N1',
        body: [
          'JLPT N1 reading passages rarely talk about daily errands. They are drawn from sociology, economics, cognitive psychology, law, and philosophy. If you do not know core terms like 乖離 (divergence), 脆弱 (fragile), 裁量 (discretion), or 錯覚 (illusion), even simple grammar becomes unreadable.',
          'Pay close attention to antonym pairs that authors use to structure arguments: 脆弱 (fragile) vs. 堅牢 (robust), 普遍 (universal) vs. 固有 (unique/inherent), and 均衡 (equilibrium) vs. 乖離 (divergence). Spotting these pairs lets you track the author’s contrast immediately.'
        ],
        takeaway: 'Learn academic N1 vocabulary in antonym pairs (脆弱 ↔ 堅牢, 普遍 ↔ 固有) to map essay arguments faster.'
      },
      {
        kind: 'items',
        heading: 'High-Yield N1 Homophones & 熟字訓',
        intro: 'Master the exact kanji distinctions and irregular traditional readings.',
        itemType: 'kanji',
        items: [
          {
            id: 'n1h-1',
            japanese: '保証・保障・補償（ほしょう）',
            romaji: '',
            english: 'guarantee (quality) · security/safeguard (rights) · compensation (damages)',
            whyAndHow: '保証書 (warranty), 社会保障 / 安全保障 (social/national security), 損害補償 (compensation for loss).',
            audioText: '安全保障と損害補償は別の概念だ。'
          },
          {
            id: 'n1h-2',
            japanese: '追求・追究・追及（ついきゅう）',
            romaji: '',
            english: 'pursue (ideal/profit) · investigate deeply (truth) · press hard (responsibility)',
            whyAndHow: '利益を追求する (pursue profit), 真理を追究する (investigate truth), 責任を追及する (press for accountability).',
            audioText: '原因を徹底的に追究し、責任を追及する。'
          },
          {
            id: 'n1h-3',
            japanese: '体制・態勢・体勢（たいせい）',
            romaji: '',
            english: 'system/regime · readiness/posture · physical stance',
            whyAndHow: '政治体制 (political system), 受け入れ態勢 (readiness to receive), 体勢を立て直す (regain balance/posture).',
            audioText: '万全の受け入れ態勢を整える。'
          },
          {
            id: 'n1h-4',
            japanese: '異議・意義（いぎ）',
            romaji: '',
            english: 'objection · significance/meaning',
            whyAndHow: '異議を唱える (voice an objection) vs. 歴史的意義 (historical significance).',
            audioText: 'その提案には異議がない。'
          },
          {
            id: 'n1h-5',
            japanese: '干渉・鑑賞・感傷（かんしょう）',
            romaji: '',
            english: 'interference · appreciation (art/music) · sentimentality',
            whyAndHow: '内政干渉 (meddling in internal affairs), 音楽鑑賞 (music appreciation), 感傷に浸る (indulge in sentimentality).',
            audioText: '過度な干渉は避けるべきだ。'
          },
          {
            id: 'n1h-6',
            japanese: '為替（かわせ）',
            romaji: '',
            english: 'foreign exchange; money order',
            whyAndHow: '熟字訓! Appears constantly in economics/news: 外国為替市場 (foreign exchange market), 為替レート.',
            audioText: '為替レートの変動に注意する。'
          },
          {
            id: 'n1h-7',
            japanese: '老舗（しにせ）',
            romaji: '',
            english: 'long-established shop/business',
            whyAndHow: '熟字訓! Literally "old shop." 京都の老舗旅館 (a long-established ryokan in Kyoto).',
            audioText: '創業二百年の老舗だ。'
          },
          {
            id: 'n1h-8',
            japanese: '玄人・素人（くろうと・しろうと）',
            romaji: '',
            english: 'expert/professional · amateur/novice',
            whyAndHow: '熟字訓! 玄人 (くろうと) = seasoned pro; 素人 (しろうと) = layperson/amateur.',
            audioText: '素人目にも明らかな違いだ。'
          },
          {
            id: 'n1h-9',
            japanese: '凸凹（でこぼこ）',
            romaji: '',
            english: 'unevenness; bumpy',
            whyAndHow: '熟字訓! Visual kanji: convex (凸) + concave (凹). On-yomi compound is おうとつ.',
            audioText: '凸凹のある道を進む。'
          },
          {
            id: 'n1h-10',
            japanese: '行方（ゆくえ）',
            romaji: '',
            english: 'whereabouts; direction/outcome',
            whyAndHow: '熟字訓! 行方不明 (missing person), 議論の行方 (where the debate is headed).',
            audioText: '交渉の行方を見守る。'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Homophone & 熟字訓 Precision Check',
        instructions: 'Pick the exact kanji or reading for each context.',
        exercises: [
          {
            prompt: 'Which ついきゅう means "press for accountability / responsibility"?',
            sentenceWithBlank: '議会は首相の政治責任を厳しく [ _ ] した。',
            options: ['追及', '追求', '追究', '追級'],
            answer: '追及',
            explanation: '責任を追及する = press hard on someone’s accountability (及 = reach/catch up to).'
          },
          {
            prompt: 'Which ほしょう means "social security"?',
            sentenceWithBlank: '少子高齢化に伴い、社会 [ _ ] 制度の持続可能性が問われている。',
            options: ['保障', '保証', '補償', '保償'],
            answer: '保障',
            explanation: '社会保障 = social security; 安全保障 = national security.'
          },
          {
            prompt: 'How is 為替 read in 為替レート?',
            sentenceWithBlank: '為替 [ _ ] 相場の急変が輸出企業に影響を与えた。',
            options: ['かわせ', 'いえがえ', 'ためかえ', 'いかえ'],
            answer: 'かわせ',
            explanation: '為替 (かわせ) is a classic 熟字訓 meaning currency exchange.'
          },
          {
            prompt: 'Which いぎ means "voice an objection"?',
            sentenceWithBlank: '委員会の決定に対して、複数の委員から [ _ ] が唱えられた。',
            options: ['異議', '意義', '威儀', '意気'],
            answer: '異議',
            explanation: '異議を唱える = raise an objection; 意義 = significance.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which kanji pair means "compensation for damages"?',
        audioText: '損害補償',
        options: [
          { label: '損害補償', isCorrect: true },
          { label: '損害保証', isCorrect: false },
          { label: '損害保障', isCorrect: false }
        ],
        gentleTip: '補償 (償 = repay/indemnify) is used for compensating losses or damages.'
      },
      {
        prompt: 'How is 老舗 read?',
        audioText: 'しにせ',
        options: [
          { label: 'しにせ', isCorrect: true },
          { label: 'ろうほ', isCorrect: false }
        ],
        gentleTip: '老舗 is a 熟字訓 read しにせ (long-established shop).'
      },
      {
        prompt: 'Which ついきゅう pairs with 真理 (truth) for academic inquiry?',
        audioText: '真理を追究する',
        options: [
          { label: '追究', isCorrect: true },
          { label: '追及', isCorrect: false }
        ],
        gentleTip: '究 (research) → 真理を追究する; 求 (seek) → 利益を追求する; 及 (press) → 責任を追及する.'
      }
    ]
  },

  // =========================================================================
  // 6. N1 Kanji Precision III: Law, Economics & Cognition
  // =========================================================================
  {
    id: 'v5-n1-kanji-law-econ-psych',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 343,
    title: 'N1 Kanji Precision III: Law, Economics & Cognitive Science',
    subtitle: 'Build the specialized abstract vocabulary required to read N1 critical essays without a dictionary.',
    tag: 'Kanji',
    pages: [
      {
        kind: 'concept',
        heading: 'Decoding Academic, Legal & Psychological Prose at N1',
        body: [
          'JLPT N1 reading passages rarely talk about daily errands. They are drawn from sociology, economics, cognitive psychology, law, and philosophy. If you do not know core terms like 乖離 (divergence), 脆弱 (fragile), 裁量 (discretion), or 錯覚 (illusion), even simple grammar becomes unreadable.',
          'Pay close attention to antonym pairs that authors use to structure arguments: 脆弱 (fragile) vs. 堅牢 (robust), 普遍 (universal) vs. 固有 (unique/inherent), and 均衡 (equilibrium) vs. 乖離 (divergence). Spotting these pairs lets you track the author’s contrast immediately.'
        ],
        takeaway: 'Learn academic N1 vocabulary in antonym pairs (脆弱 ↔ 堅牢, 普遍 ↔ 固有) to map essay arguments faster.'
      },
      {
        kind: 'items',
        heading: 'Specialized N1 Academic & Policy Vocabulary',
        intro: 'These 14 compounds appear repeatedly in JLPT N1 reading passages on society, economics, and human psychology.',
        itemType: 'kanji',
        items: [
          {
            id: 'n1a-1',
            japanese: '乖離（かいり）',
            romaji: '',
            english: 'divergence; estrangement; gap (between theory and reality)',
            whyAndHow: 'Collocation: 理想と現実の乖離 (the gap between ideal and reality).',
            audioText: '現場の実態と方針が大きく乖離している。'
          },
          {
            id: 'n1a-2',
            japanese: '収束（しゅうそく）',
            romaji: '',
            english: 'convergence; winding down; coming under control',
            whyAndHow: 'Contrast with 終息 (complete end). 収束 = converge/settle down.',
            audioText: '議論がようやく収束に向かった。'
          },
          {
            id: 'n1a-3',
            japanese: '脆弱（ぜいじゃく）',
            romaji: '',
            english: 'fragile; vulnerable',
            whyAndHow: 'な-adjective. Collocation: 脆弱な基盤 (fragile foundation), 脆弱性 (vulnerability).',
            audioText: 'システムの脆弱性を早急に修復する。'
          },
          {
            id: 'n1a-4',
            japanese: '堅牢（けんろう）',
            romaji: '',
            english: 'sturdy; robust; solid',
            whyAndHow: 'Antonym of 脆弱. Collocation: 堅牢なセキュリティ.',
            audioText: '堅牢な構造が建物を守っている。'
          },
          {
            id: 'n1a-5',
            japanese: '普遍（ふへん）',
            romaji: '',
            english: 'universal; omnipresent',
            whyAndHow: 'Collocation: 普遍的な価値観 (universal values). Antonym: 固有 (inherent/unique).',
            audioText: '時代を超えた普遍的なテーマだ。'
          },
          {
            id: 'n1a-6',
            japanese: '倫理（りんり）',
            romaji: '',
            english: 'ethics; morals',
            whyAndHow: 'Collocation: 生命倫理 (bioethics), 職業倫理 (professional ethics).',
            audioText: 'AI開発における倫理的課題を検討する。'
          },
          {
            id: 'n1a-7',
            japanese: '規範（きはん）',
            romaji: '',
            english: 'norm; standard; criterion',
            whyAndHow: 'Collocation: 社会規範 (social norms), 行動規範 (code of conduct).',
            audioText: '社会の規範に従って行動する。'
          },
          {
            id: 'n1a-8',
            japanese: '裁量（さいりょう）',
            romaji: '',
            english: 'discretion; judgment',
            whyAndHow: 'Collocation: 現場の裁量に任せる (leave to the discretion of the people on site).',
            audioText: '担当者の裁量で決定できる範囲を広げる。'
          },
          {
            id: 'n1a-9',
            japanese: '還元（かんげん）',
            romaji: '',
            english: 'return/give back (profits to society); reduction',
            whyAndHow: 'Collocation: 利益を社会に還元する (return profits to society).',
            audioText: '研究成果を地域社会に還元する。'
          },
          {
            id: 'n1a-10',
            japanese: '認知（にんち）',
            romaji: '',
            english: 'cognition; recognition; acknowledgment',
            whyAndHow: 'Collocation: 認知バイアス (cognitive bias), 広く認知される.',
            audioText: '人間の認知には一定の偏りがある。'
          },
          {
            id: 'n1a-11',
            japanese: '錯覚（さっかく）',
            romaji: '',
            english: 'optical/mental illusion; delusion',
            whyAndHow: 'Collocation: 錯覚に陥る (fall into an illusion).',
            audioText: 'すべてを理解したという錯覚に陥りやすい。'
          },
          {
            id: 'n1a-12',
            japanese: '偏見（へんけん）',
            romaji: '',
            english: 'prejudice; bias',
            whyAndHow: 'Collocation: 偏見をなくす, 偏見にとらわれる (be bound by prejudice).',
            audioText: '先入観や偏見を捨てて事実を見る。'
          },
          {
            id: 'n1a-13',
            japanese: '懐疑（かいぎ）',
            romaji: '',
            english: 'skepticism; doubt',
            whyAndHow: 'Collocation: 懐疑的な見方 (a skeptical view).',
            audioText: 'その楽観論には懐疑的な声も多い。'
          },
          {
            id: 'n1a-14',
            japanese: '均衡（きんこう）',
            romaji: '',
            english: 'equilibrium; balance',
            whyAndHow: 'Collocation: 均衡を保つ (maintain balance), 均衡が崩れる (balance collapses).',
            audioText: '需要と供給の均衡が保たれている。'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Academic & Policy Context Drill',
        instructions: 'Choose the exact N1 term for each sentence.',
        exercises: [
          {
            prompt: 'Select the term for "gap/divergence between theory and practice":',
            sentenceWithBlank: '机上の理論と現場の実態との [ _ ] を埋める必要がある。',
            options: ['乖離', '均衡', '還元', '認知'],
            answer: '乖離',
            explanation: '理論と実態の乖離 = the gap between theory and reality.'
          },
          {
            prompt: 'Select the term for "vulnerable/fragile":',
            sentenceWithBlank: '単一の供給網に依存する構造は、危機に対して極めて [ _ ] だ。',
            options: ['脆弱', '堅牢', '普遍', '懐疑'],
            answer: '脆弱',
            explanation: '脆弱 (ぜいじゃく) = fragile/vulnerable.'
          },
          {
            prompt: 'Select the term for "discretion":',
            sentenceWithBlank: '細かな手順を定めすぎず、現場の [ _ ] に委ねるべきだ。',
            options: ['裁量', '規範', '倫理', '錯覚'],
            answer: '裁量',
            explanation: '現場の裁量に委ねる = leave to the discretion of staff on the ground.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What is the reading of 脆弱?',
        audioText: 'ぜいじゃく',
        options: [
          { label: 'ぜいじゃく', isCorrect: true },
          { label: 'きじゃく', isCorrect: false },
          { label: 'せいじゃく', isCorrect: false }
        ],
        gentleTip: '脆弱 is read ぜいじゃく (fragile/vulnerable).'
      },
      {
        prompt: 'Which word means "illusion / mistaken impression"?',
        audioText: '錯覚に陥る',
        options: [
          { label: '錯覚（さっかく）', isCorrect: true },
          { label: '懐疑（かいぎ）', isCorrect: false }
        ],
        gentleTip: '錯覚 = illusion; 懐疑 = skepticism.'
      },
      {
        prompt: 'What does 利益を社会に還元する mean?',
        audioText: '利益を社会に還元する',
        options: [
          { label: 'Return profits back to society', isCorrect: true },
          { label: 'Hide profits from society', isCorrect: false }
        ],
        gentleTip: '還元 (かんげん) = return/give back to society.'
      }
    ]
  },

  // =========================================================================
  // 7. JLPT N1 Long-Form Critical Essay (読解 · 1,000+ Characters)
  // =========================================================================
  {
    id: 'v5-n1-long-reading-essay',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 344,
    title: 'JLPT N1 Long-Form Reading (長文読解): 「効率」と「余白」',
    subtitle: 'Tackle an authentic 1,000+ character N1 critical essay with inference, underlined-phrase, and thesis questions.',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'How to Read 1,000-Character N1 Essays Under Time Pressure',
        body: [
          'In JLPT N1 長文読解 (Long Reading), you cannot read word-by-word and translate into English—you will run out of time. Instead, read like a detective tracking the author’s structural pivots:',
          '1. Concession & Contrast Pivots (確かに〜。しかし〜 / とはいえ / だが): Authors routinely acknowledge a popular opinion ("Certainly, efficiency is indispensable") before overturning it ("However, we strip margin from thought itself"). The real thesis always lives *after* しかし or だが.',
          '2. Definition Markers (ここで言う「X」とは〜を指す): When an author puts a word in 「」 brackets (like 「余白」), they are redefining an everyday word for their argument. Always underline that definition—there is almost always a test question on it.',
          '3. Conclusion & Rhetoric Markers (〜にほかならない / 〜ではないだろうか / 〜べきである): In the final paragraph, look for balanced qualifications ("I am not saying we should go back to manual labor; rather, ...")—N1 wrong answers love extreme overstatements like "abolish efficiency completely."'
        ],
        takeaway: 'Read the first and last sentences of each paragraph to map the argument before answering inference questions.'
      },
      {
        kind: 'reading',
        heading: 'N1 Critical Essay (1,000+ Characters)',
        title: '「効率」と「余白」— 思考の深さを取り戻すために',
        paragraphs: [
          {
            japanese: '現代社会において、「効率」という言葉ほど無条件に称賛されるものはないだろう。業務の自動化や情報共有の即時化により、かつて数日を要した作業がわずか数分で完了するようになった。確かに、無駄を省き生産性を高めること自体は、限られた資源を有効に活用するうえで不可欠な進歩にほかならない。しかし、あらゆる領域が「いかに速く、いかに少なく済ませるか」という尺度で測られるようになると、私たちは知らず知らずのうちに、思考そのものから「余白」を奪ってしまうのではないか。',
            romaji: '',
            english: 'In modern society, perhaps no word is praised as unconditionally as "efficiency." Through task automation and instant information sharing, work that once took days now finishes in mere minutes. Certainly, eliminating waste and raising productivity is an indispensable step forward in using limited resources effectively. However, when every domain comes to be measured by "how fast and with how little," do we not unwittingly strip "margin/space" away from thought itself?'
          },
          {
            japanese: 'ここで言う「余白」とは、単なる怠惰や休息の時間ではない。結論を急がず、一見すると遠回りに見える試行錯誤や、他者の言葉の背後にある曖昧なニュアンスを立ち止まって吟味する心の余裕を指す。効率至上主義の環境では、すぐに数値化できる成果ばかりが重視され、結果が読めない探究や、答えの出ない問いを抱え続ける態度は「非効率」として淘汰されがちである。だが、既存の枠組みを刷新するような発想は、往々にしてこうした「無駄」とみなされた時間の中から生まれてきた。',
            romaji: '',
            english: 'The "margin" meant here is not mere idleness or rest. It refers to the mental latitude to avoid rushing to conclusions, to engage in trial-and-error that looks like a detour at first glance, and to pause and examine ambiguous nuances behind others’ words. In an efficiency-first environment, only immediately quantifiable results are valued, and open-ended inquiry or holding onto unanswerable questions tends to be weeded out as "inefficient." Yet ideas that overhaul existing frameworks have often emerged precisely from time once deemed "wasteful."'
          },
          {
            japanese: 'さらに見過ごせないのは、効率化の波が人間関係や対話の質にも及んでいる点である。要点だけを箇条書きで伝え合い、誤解の余地を排除することは、実務上の齟齬を防ぐうえでは有効だ。とはいえ、人は論理的な情報伝達だけで心を通わせるわけではない。言葉に詰まる沈黙や、意図せず脱線した雑談の中にこそ、相手の本音や新たな視点が潜んでいることも少なくない。効率を追求するあまり、そうした偶発的な出会いの場をすべて削ぎ落としてしまえば、組織も社会もかえって脆弱になりかねない。',
            romaji: '',
            english: 'What also cannot be overlooked is that the wave of efficiency extends to human relationships and the quality of dialogue. Exchanging only bullet points and eliminating room for misunderstanding is effective for preventing operational discrepancies. Even so, people do not connect hearts through logical data transfer alone. Precisely in moments of hesitant silence or unintended digressions in small talk, a partner’s true feelings or a fresh perspective often lie hidden. If, in excessive pursuit of efficiency, we pare away all such spaces for serendipitous encounters, both organizations and society risk becoming fragile instead.'
          },
          {
            japanese: 'むろん、時代を逆行させて手作業に戻るべきだと主張したいのではない。重要なのは、効率を「目的」ではなく「手段」として位置づけ直すことである。機械に委ねられる定型業務は徹底して効率化し、それによって生み出された時間を、人間ならではの深い思索や対話という「余白」に還元する。その均衡を保つことこそが、変化の激しい時代において私たちが思考の自律性を失わないための、唯一の処方箋なのではないだろうか。',
            romaji: '',
            english: 'Of course, I do not mean to argue that we should turn back the clock to manual labor. What matters is repositioning efficiency not as an "end," but as a "means." Routine tasks that can be entrusted to machines should be thoroughly streamlined, and the time thereby generated should be returned to the "margin" of deep human contemplation and dialogue. Maintaining that balance may well be the only prescription for preserving autonomy of thought in an era of rapid change.'
          }
        ],
        questions: [
          {
            question: '第2段落で筆者が述べる「余白」の説明として、最も適切なものはどれか。',
            options: [
              '結果を急がず、試行錯誤や言葉の機微を丁寧に考える心の余裕',
              '仕事の合間にスマートフォンを見て完全に頭を休める休息時間',
              'すべての業務を非効率な手作業に戻して時間をかけること',
              '数値化できる成果だけを集中的に追い求める姿勢'
            ],
            answer: '結果を急がず、試行錯誤や言葉の機微を丁寧に考える心の余裕'
          },
          {
            question: '第3段落で「組織も社会もかえって脆弱になりかねない」と筆者が危惧する理由は何か。',
            options: [
              '効率を優先しすぎて、本音や新視点が生まれる偶発的な対話の場が失われるから',
              '箇条書きの連絡が難しすぎて、実務上の齟齬が増えるから',
              '雑談が増えすぎて、業務の自動化が進まなくなるから',
              '論理的な情報伝達がまったく役に立たないから'
            ],
            answer: '効率を優先しすぎて、本音や新視点が生まれる偶発的な対話の場が失われるから'
          },
          {
            question: '最終段落における筆者の主張（結論）に最も近いものはどれか。',
            options: [
              '定型業務の効率化で得た時間を、人間的な思索や対話の「余白」に還元すべきだ',
              '効率化は思考の自律性を奪うため、全面的に廃止すべきだ',
              '効率こそが現代社会における唯一の目的であり、対話よりも優先されるべきだ',
              '機械に任せられる仕事はないので、人間がすべて時間をかけて行うべきだ'
            ],
            answer: '定型業務の効率化で得た時間を、人間的な思索や対話の「余白」に還元すべきだ'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'In paragraph 2, what does 〜往々にして mean?',
        audioText: '往々にして',
        options: [
          { label: 'Often / frequently (as is often the case)', isCorrect: true },
          { label: 'Never under any circumstances', isCorrect: false }
        ],
        gentleTip: '往々にして (おうおうにして) = often / frequently (N1 adverb).'
      },
      {
        prompt: 'In paragraph 3, what does 脆弱になりかねない mean?',
        audioText: '脆弱になりかねない',
        options: [
          { label: 'Risks becoming fragile', isCorrect: true },
          { label: 'Cannot possibly become fragile', isCorrect: false }
        ],
        gentleTip: '〜かねない = "might well / risks (something undesirable happening)."'
      },
      {
        prompt: 'In paragraph 4, what does むろん mean?',
        audioText: 'むろん',
        options: [
          { label: 'Of course / needless to say (used before a nuance clarification)', isCorrect: true },
          { label: 'On the contrary / never', isCorrect: false }
        ],
        gentleTip: 'むろん (無論) = of course / admittedly.'
      }
    ]
  },

  // =========================================================================
  // 8. JLPT N1 Comparative Dual-Passage Reading (統合理解 · Text A vs. Text B)
  // =========================================================================
  {
    id: 'v5-n1-dual-passage-reading',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 345,
    title: 'JLPT N1 Comparative Reading (統合理解): AとBの視点を比較する',
    subtitle: 'Master the hardest JLPT N1 reading section: synthesizing two authors’ overlapping and conflicting arguments.',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'Strategy for JLPT N1 統合理解 (Comparative Reading)',
        body: [
          'In JLPT N1, 統合理解 gives you two short texts (A and B) on the same topic and asks you to compare them. Do not mix up who said what!',
          'Build a quick mental 2-column table while reading: (1) What is A’s premise and conclusion? (2) Does B agree with A’s premise, disagree with A’s solution, or focus on a completely different angle?'
        ],
        takeaway: 'Always verify whether a question asks what BOTH A and B agree on, or where A and B diverge.'
      },
      {
        kind: 'reading',
        heading: 'Comparative Passages: Remote Work & Organizational Culture',
        title: 'テレワーク時代における「場」の意味（文章A・文章B）',
        paragraphs: [
          {
            japanese: '【文章A】在宅勤務の定着により、通勤時間の削減や育児・介護との両立が進んだ点は高く評価できる。しかし、画面越しの会議だけでは、新人が先輩の仕事の進め方を肌で学ぶ機会が失われやすい。オフィスという物理的な「場」を共有してこそ、些細な疑問をその場で解消でき、組織としての一体感も育まれる。したがって、生産性や人材育成の観点からは、原則として出社を基本とすべきである。',
            romaji: '',
            english: '[Text A] With the establishment of remote work, reductions in commute time and better balance with childcare/nursing care deserve high praise. However, through screen-only meetings, new hires easily lose chances to learn firsthand how seniors approach work. Precisely by sharing a physical "space" called an office can minor questions be resolved on the spot and a sense of organizational unity be nurtured. Therefore, from the standpoint of productivity and talent development, in-office attendance should in principle be the baseline.'
          },
          {
            japanese: '【文章B】近年、人材育成のために出社を義務化する企業が増えているが、それは「場」を共有すれば自然に人が育つという思い込みに過ぎない。出社していても、上司が多忙で対話の時間がなければ新人は孤立する。逆に、オンラインであっても、業務の意図を言語化し、定期的に振り返りの場を設ける仕組みを整えれば、十分な育成は可能だ。問われるべきは出社の有無ではなく、指導の設計そのものである。',
            romaji: '',
            english: '[Text B] Recently, more companies are mandating office attendance for talent development, yet that is nothing more than the assumption that people grow naturally just by sharing a physical space. Even in the office, if a manager is too busy for dialogue, a new hire becomes isolated. Conversely, even online, sufficient development is possible if we verbalize the intent of tasks and build a system for regular reflection. What should be questioned is not whether people commute, but the design of mentoring itself.'
          }
        ],
        questions: [
          {
            question: '新人の育成について、文章Aと文章Bの考え方の違いとして最も適切なものはどれか。',
            options: [
              'Aは物理的な場の共有を重視するが、Bは場所よりも指導や仕組みの設計が重要だと考える',
              'Aはオンラインでの育成が最も効率的だとするが、Bは原則出社すべきだとする',
              'AもBも、上司が多忙なら新人はオンラインの方が育ちやすいと述べている',
              'AもBも、在宅勤務は育児との両立にまったく役立たないと批判している'
            ],
            answer: 'Aは物理的な場の共有を重視するが、Bは場所よりも指導や仕組みの設計が重要だと考える'
          },
          {
            question: '文章Bの筆者は、文章Aの「オフィスを共有してこそ人材育成ができる」という主張をどう評価するか。',
            options: [
              '場所を共有するだけで自然に人が育つという思い込みに過ぎないと批判する',
              '通勤時間を削減できるため、全面的に賛成する',
              '新人の些細な疑問を解消する唯一の方法だと支持する',
              '上司が多忙な職場ほど効果を発揮すると認める'
            ],
            answer: '場所を共有するだけで自然に人が育つという思い込みに過ぎないと批判する'
          },
          {
            question: '文章Aが在宅勤務の利点として認めている点はどれか。',
            options: [
              '通勤時間の削減や、育児・介護との両立が進んだ点',
              '新人が先輩の仕事を肌で学びやすくなった点',
              '業務の意図を言語化する仕組みが整った点',
              '組織としての一体感が自動的に高まった点'
            ],
            answer: '通勤時間の削減や、育児・介護との両立が進んだ点'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'In Text A, what does 〜てこそ mean in 場を共有してこそ?',
        audioText: '場を共有してこそ',
        options: [
          { label: 'Precisely by sharing a space (and only then)', isCorrect: true },
          { label: 'Even without sharing a space', isCorrect: false }
        ],
        gentleTip: '〜てこそ = precisely because / only by doing ~.'
      },
      {
        prompt: 'In Text B, what does 〜に過ぎない mean in 思い込みに過ぎない?',
        audioText: '思い込みに過ぎない',
        options: [
          { label: 'Is nothing more than an assumption', isCorrect: true },
          { label: 'Is far greater than an assumption', isCorrect: false }
        ],
        gentleTip: '〜に過ぎない = is nothing more than / merely ~.'
      },
      {
        prompt: 'In Text B, what is the core issue according to 問われるべきは〜ではなく〜だ?',
        audioText: '指導の設計そのものである',
        options: [
          { label: 'The design of mentoring itself (not physical attendance)', isCorrect: true },
          { label: 'Mandating daily commutes for all staff', isCorrect: false }
        ],
        gentleTip: 'Text B contrasts 出社の有無 (whether you attend) with 指導の設計 (mentoring design).'
      }
    ]
  },

  // =========================================================================
  // 9. JLPT N1 Information Retrieval (情報検索) & Formal Policy Notice
  // =========================================================================
  {
    id: 'v5-n1-information-retrieval',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 346,
    title: 'JLPT N1 Information Retrieval (情報検索): Formal Notices & Legal Exceptions',
    subtitle: 'Practice reading real-world notices packed with ただし, に限り, を問わず, and deadline traps.',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'Spotting Condition & Exception Traps in Formal Notices',
        body: [
          'The final question of JLPT N1 Reading is 情報検索 (Information Retrieval). It looks easy, but test makers hide disqualifiers inside fine-print markers:',
          '• ただし〜 (However, provided that...): Introduces an exception that overrides the general rule.',
          '• 〜に限り (Limited only to...) vs. 〜を問わず (Regardless of...): Always check whether a condition is inclusive or exclusive.',
          '• 〜必着 (Must arrive by) vs. 〜消印有効 (Postmarked by): Crucial deadline distinction.'
        ],
        takeaway: 'Read the question’s persona first (age, status, date), then eliminate options against every ただし and に限り.'
      },
      {
        kind: 'reading',
        heading: 'Research Grant Application Guidelines (公募要領)',
        title: '若手研究者海外派遣助成プログラム 募集要項',
        paragraphs: [
          {
            japanese: '【応募資格】日本国内の大学または研究機関に所属する35歳未満の研究者（国籍を問わず）。ただし、過去に本プログラムの助成を受けたことがある者は対象外とする。また、渡航期間が3か月未満の短期研修は原則として認めないが、国際学会での基調講演に伴う渡航に限り、1か月以上から申請を認める。',
            romaji: '',
            english: '[Eligibility] Researchers under 35 affiliated with a university or research institute in Japan (regardless of nationality). However, those who have previously received funding from this program are ineligible. In addition, short-term stays under 3 months are in principle not permitted, except strictly for travel accompanying a keynote lecture at an international conference, for which stays of 1 month or more may apply.'
          },
          {
            japanese: '【提出方法・締切】申請書一式をPDF形式で専用ポータルより提出すること。郵送による提出は不可。締切は2026年10月15日（木）17時厳守とする。なお、推薦書のみ指導教員から直接アップロードするものとし、締切日の翌日12時まで提出を猶予する。',
            romaji: '',
            english: '[Submission & Deadline] Submit the full application set in PDF format via the dedicated portal. Postal submission is not accepted. The deadline is strictly 17:00 on Thursday, October 15, 2026. Note that only the letter of recommendation is to be uploaded directly by the academic advisor, with a grace period until 12:00 the day after the deadline.'
          }
        ],
        questions: [
          {
            question: '次のうち、このプログラムに応募できるのは誰か。',
            options: [
              '日本の大学に所属する32歳の外国人研究者で、国際学会の基調講演のため2か月間渡航する予定の人（初応募）',
              '日本の研究機関に所属する34歳の人で、3年前にこのプログラムの助成を受けたことがある人',
              '海外の大学にのみ所属する29歳の日本人研究者で、6か月間渡航する予定の人',
              '日本の大学に所属する30歳の人で、1か月半の語学研修のみを目的として渡航する人'
            ],
            answer: '日本の大学に所属する32歳の外国人研究者で、国際学会の基調講演のため2か月間渡航する予定の人（初応募）'
          },
          {
            question: '提出方法と締切について正しいものはどれか。',
            options: [
              '申請書は10月15日17時までにPDFでポータル提出し、推薦書は指導教員が翌日の12時までに提出する',
              '申請書と推薦書の両方を、10月15日17時までに郵送で提出しなければならない',
              '申請書も推薦書も、10月16日12時までポータルから提出できる',
              '郵送とPDFの両方で提出すれば、17時を過ぎても受理される'
            ],
            answer: '申請書は10月15日17時までにPDFでポータル提出し、推薦書は指導教員が翌日の12時までに提出する'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What does 国籍を問わず mean?',
        audioText: '国籍を問わず',
        options: [
          { label: 'Regardless of nationality', isCorrect: true },
          { label: 'Japanese nationality only', isCorrect: false }
        ],
        gentleTip: '〜を問わず = regardless of ~.'
      },
      {
        prompt: 'What does 35歳未満 mean?',
        audioText: '35歳未満',
        options: [
          { label: 'Strictly under 35 (35 is excluded)', isCorrect: true },
          { label: '35 or younger (35 is included)', isCorrect: false }
        ],
        gentleTip: '未満 (みまん) = strictly less than; 以下 (いか) = X or less (inclusive).'
      },
      {
        prompt: 'What does 厳守 (げんしゅ) mean?',
        audioText: '17時厳守',
        options: [
          { label: 'Strictly observed (no late submissions)', isCorrect: true },
          { label: 'Roughly around 17:00', isCorrect: false }
        ],
        gentleTip: '厳守 = strict observance.'
      }
    ]
  },

  // =========================================================================
  // 10. JLPT N1 ★ Sentence-Ordering & Trap Clinic (文の組み立て)
  // =========================================================================
  {
    id: 'v5-n1-sentence-ordering-clinic',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 347,
    title: 'JLPT N1 ★ Sentence-Ordering & Register Trap Clinic',
    subtitle: 'Sharpen your structural parsing with N1-level scrambled sentence drills and near-synonym exam traps.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'How to Solve N1 ★ Ordering Questions in 20 Seconds',
        body: [
          'Every JLPT N1 sentence-ordering question (文の組み立て) tests two skills simultaneously: (1) exact grammatical attachment (which verb stem precedes 〜ざるを得ない, 〜べく, or 〜ようものなら), and (2) long-distance modifier-noun pairing.',
          'Follow this 3-step method instead of guessing by feel: First, inspect the ending of the sentence and any fixed trailing words to lock the final predicate. Second, pair any noun-modifying phrase (like あるまじき + 行為, 〜における + 問題) into a single unbreakable chunk. Third, check particle compatibility (e.g. 〜なくしては must connect to a negative possibility like あり得ない).'
        ],
        takeaway: 'Lock the verb stem + classical auxiliary first, then link noun modifiers.'
      },
      {
        kind: 'workbook_order',
        heading: 'N1 Sentence-Ordering Drills (文の組み立て)',
        instructions: 'Arrange the tiles into a grammatically natural N1 sentence.',
        exercises: [
          {
            englishPrompt: 'Due to the sudden storm, we have no choice but to postpone the outdoor event.',
            tiles: ['急な悪天候のため、', '屋外イベントを', '延期せざるを', '得なくなった。'],
            correctSentence: '急な悪天候のため、屋外イベントを延期せざるを得なくなった。',
            romaji: '',
            explanation: 'する → せざるを得ない (no choice but to postpone).'
          },
          {
            englishPrompt: 'That behavior is an unforgivable blunder for a leader.',
            tiles: ['あの発言は、', '指導者として', 'あるまじき', '軽率な行為だ。'],
            correctSentence: 'あの発言は、指導者としてあるまじき軽率な行為だ。',
            romaji: '',
            explanation: '指導者として + あるまじき + [Noun] (unbecoming of a leader).'
          },
          {
            englishPrompt: 'Without the cooperation of local residents, this project could not succeed.',
            tiles: ['地域住民の', '協力なくしては、', 'この計画の成功は', 'あり得ない。'],
            correctSentence: '地域住民の協力なくしては、この計画の成功はあり得ない。',
            romaji: '',
            explanation: '[Noun] + なくしては + negative possibility (あり得ない).'
          },
          {
            englishPrompt: 'In order to resolve the discrepancy, we must verify the data thoroughly.',
            tiles: ['双方の齟齬を', '解消すべく、', 'データを徹底的に', '検証している。'],
            correctSentence: '双方の齟齬を解消すべく、データを徹底的に検証している。',
            romaji: '',
            explanation: '解消する → 解消すべく (formal "in order to resolve").'
          },
          {
            englishPrompt: 'If you were ever to leak confidential data, you would lose all trust.',
            tiles: ['機密情報を', '漏らそうものなら、', 'すべての信用を', '失うことになる。'],
            correctSentence: '機密情報を漏らそうものなら、すべての信用を失うことになる。',
            romaji: '',
            explanation: 'Volitional 漏らそう + ものなら + severe consequence.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which tile pair forms a valid N1 grammatical link?',
        audioText: '協力なくしては、成功はあり得ない。',
        options: [
          { label: '協力なくしては → 成功はあり得ない', isCorrect: true },
          { label: '協力なくしては → 成功は必ずある', isCorrect: false }
        ],
        gentleTip: '〜なくしては requires a negative or impossible outcome.'
      },
      {
        prompt: 'What is the correct order for "unbecoming of a doctor"?',
        audioText: '医師としてあるまじき行為',
        options: [
          { label: '医師としてあるまじき行為', isCorrect: true },
          { label: '医師としてまじきある行為', isCorrect: false }
        ],
        gentleTip: 'ある + まじき + [Noun].'
      },
      {
        prompt: 'Which ending naturally follows 〜ようものなら?',
        audioText: '遅刻しようものなら、厳しく叱られる。',
        options: [
          { label: '厳しく叱られる (negative consequence)', isCorrect: true },
          { label: 'とても嬉しい (positive surprise)', isCorrect: false }
        ],
        gentleTip: '〜ようものなら always introduces a dire consequence.'
      }
    ]
  },

  // =========================================================================
  // 11. JLPT N1 Listening (聴解) I: Mid-Conversation Corrections & Diplomatic Refusals
  // =========================================================================
  {
    id: 'v5-n1-listening-task-point',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 348,
    title: 'JLPT N1 Listening (聴解) I: 課題理解・ポイント理解 (Twists & Soft Refusals)',
    subtitle: 'Train your ear for N1 listening traps: mid-dialogue pivots, unspoken constraints, and polite refusals.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Why Learners Miss N1 Listening Questions (Even When They Know Every Word)',
        body: [
          'In JLPT N1 聴解 (Listening Comprehension), speakers almost never state their final decision on the first try. Instead, they propose a plan, test it against a hidden constraint, and pivot mid-conversation using soft connectors like 「もっとも」「ただ」「あいにく」「むしろ」「せっかくですが」.',
          'Three classic N1 listening traps appear in almost every dialogue: (1) **The First-Mention Distractor**—Option 1 is mentioned early as a good idea, then quietly ruled out by a scheduling or budget problem; (2) **The Diplomatic Refusal**—a speaker says 「検討させていただきます」 or 「前向きに考えたいところですが…」 to mean "No"; (3) **Role Reversal**—Speaker A asks Speaker B what *B* should do first, so you must track *who* is responsible for which action.',
          'Listen closely for **もっとも** ("mind you / although"), **というか** ("or rather"), and **〜ないことには** ("unless we do ~ first")—these mark the exact moment the real answer appears.'
        ],
        comparison: {
          leftLabel: 'Trap: First-Mention Distractor',
          leftText: 'A: 明日の会議室、第1会議室にしましょうか。\nB: そこは広いし設備もいいですね。ただ、先ほど予約表を見たら、午前中は別件で埋まっていて…。',
          rightLabel: 'Real Answer: Pivot After ただ / あいにく',
          rightText: 'A: じゃあ、第2会議室に変更するしかないですね。\n→ 第1会議室 is ruled out; 第2会議室 is the final choice.'
        },
        takeaway: 'Never lock in your answer on the first option mentioned—wait for ただ, もっとも, あいにく, or 〜ないことには.'
      },
      {
        kind: 'dialogue',
        heading: 'N1 Listening Simulation 1 · 課題理解 (Project Deadline Pivot)',
        setting: 'An office meeting between a project manager (部長) and a team lead (高橋). Track what Takahashi must do FIRST.',
        lines: [
          {
            speaker: '高橋',
            japanese: '部長、来週のクライアント向け提案書なんですが、デザイン案の修正も終わったので、今日中に先方へ送ってしまおうかと考えています。',
            romaji: '',
            english: 'Manager, regarding next week’s client proposal, since the design revisions are also done, I’m thinking of sending it to them today.'
          },
          {
            speaker: '部長',
            japanese: '仕事が早くて助かるよ。ただね、今朝、経理から予算の見直しが入って、見積金額の欄を差し替える必要が出てきたんだ。',
            romaji: '',
            english: 'Your speed is a big help. However, this morning accounting sent a budget revision, so we need to swap out the quote amount column.'
          },
          {
            speaker: '高橋',
            japanese: 'そうでしたか。では、経理に最新の数字を確認してから修正します。デザインはもう確定でよろしいでしょうか。',
            romaji: '',
            english: 'Is that so? Then I will confirm the latest figures with accounting before revising. Is the design already finalized?'
          },
          {
            speaker: '部長',
            japanese: 'デザインはそれで問題ない。もっとも、見積もりを直す前に、まず営業担当の佐藤君に、先方の希望条件が変わっていないか聞いておいてくれないか。数字が二度手間になると困るからね。',
            romaji: '',
            english: 'The design is fine as is. Mind you, before fixing the quote, could you first ask Sato in sales whether the client’s requested conditions have changed? It would be a hassle to redo the numbers twice.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'N1 Listening Trap Check',
        instructions: 'Answer based on the twists in the dialogue above.',
        exercises: [
          {
            prompt: 'What must Takahashi do FIRST?',
            sentenceWithBlank: '高橋さんはまず [ _ ] なければならない。',
            options: [
              '営業担当の佐藤さんに先方の希望条件を確認し',
              '経理から最新の予算数字をもらって見積書を直し',
              'デザイン案をもう一度修正し',
              '今日中に提案書をクライアントへ送ら'
            ],
            answer: '営業担当の佐藤さんに先方の希望条件を確認し',
            explanation: 'Notice the double pivot! First ただ ruled out sending today; then もっとも + まず (before fixing the quote with accounting) redirected Takahashi to check with Sato in sales first.'
          },
          {
            prompt: 'Which expression signals a polite refusal in N1 business Japanese?',
            sentenceWithBlank: '「ご提案は大変魅力的なのですが、予算の都合上、今回は [ _ ]。」',
            options: [
              '見送らせていただければと存じます',
              'ぜひ即決させていただきたく存じます',
              'おっしゃる通りに進めてまいります',
              'すぐにお引き受けいたします'
            ],
            answer: '見送らせていただければと存じます',
            explanation: '見送る (to pass on / postpone indefinitely) + 〜させていただく is the classic polite N1 refusal.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'In N1 listening, what does もっとも〜 usually signal?',
        audioText: 'もっとも、その前に確認が必要です。',
        options: [
          { label: 'A caveat or additional condition ("mind you / though") that changes the next step', isCorrect: true },
          { label: 'Unconditional agreement with zero changes', isCorrect: false }
        ],
        gentleTip: 'もっとも at the start of a sentence introduces an important qualification or exception.'
      },
      {
        prompt: 'What does 二度手間 (にどてま) mean?',
        audioText: '二度手間になる',
        options: [
          { label: 'Doing the same work twice unnecessarily', isCorrect: true },
          { label: 'Finishing twice as fast', isCorrect: false }
        ],
        gentleTip: '二度手間 = wasted double effort.'
      },
      {
        prompt: 'When a Japanese manager says 今回は見送らせていただきます, what do they mean?',
        audioText: '今回は見送らせていただきます。',
        options: [
          { label: 'We are declining / passing on it this time', isCorrect: true },
          { label: 'We will see you off at the station', isCorrect: false }
        ],
        gentleTip: '見送る in business means "pass on / decline a proposal."'
      }
    ]
  },

  // =========================================================================
  // 12. JLPT N1 Listening (聴解) II: 即時応答 (Quick Response & Keigo Traps)
  // =========================================================================
  {
    id: 'v5-n1-listening-quick-response',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 349,
    title: 'JLPT N1 Listening (聴解) II: 即時応答 (Quick Response & Keigo Traps)',
    subtitle: 'Master instant, natural N1 replies—avoiding honorific subject swaps and literal-meaning traps.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Decoding 即時応答 (Quick Response) in 3 Seconds',
        body: [
          'In the JLPT N1 即時応答 section, you hear one short sentence and must pick the single natural reply out of three choices. You have zero time to overthink, so you must train instant recognition of three patterns:',
          '1. **Keigo Subject-Switching:** Never reply with 尊敬語 (respectful language like おっしゃる, いらっしゃる) for your own actions, and never use 謙譲語 (humble language like 申し上げる, 伺う) for the listener’s actions.',
          '2. **Rhetorical & Idiomatic Prompts:** If someone says 「言われてみれば確かにそうだね」 ("Now that you mention it, that’s true") or 「そんなこと、言われなくてもわかってるよ」 ("I know that without being told"), pick the reply that matches the emotional temperature—not a dictionary definition of the words.',
          '3. **Spoken Ellipsis (言いさし):** Sentences ending in 〜んですけれど… or 〜かと思いまして… are indirect requests or offers. The natural reply responds to the *implied* request.'
        ],
        takeaway: 'Check two things in 1 second: (1) who is the subject of the keigo verb, and (2) what is the speaker’s implied emotion or request?'
      },
      {
        kind: 'workbook_fill',
        heading: 'N1 Quick Response Simulation (即時応答)',
        instructions: 'Choose the most natural reply to each spoken N1 prompt.',
        exercises: [
          {
            prompt: 'A colleague says: 「申し訳ないんだけど、この資料、今日中に目を通しておいてもらえる？」',
            sentenceWithBlank: 'Reply: [ _ ]',
            options: [
              'あ、わかりました。夕方までに拝見します。',
              'はい、夕方までにご覧になります。',
              'ええ、夕方までにお目にかかります。',
              'すみません、夕方までに拝見なさいます。'
            ],
            answer: 'あ、わかりました。夕方までに拝見します。',
            explanation: '拝見する is humble (謙譲語) for "I will look at it." ご覧になる is respectful (for the other person), and お目にかかる means "meet someone."'
          },
          {
            prompt: 'A senior says: 「山田さんって、細かいことにはこだわらないというか、おおらかだよね。」',
            sentenceWithBlank: 'Reply: [ _ ]',
            options: [
              'ええ、少々のことでは動じないところがありますよね。',
              'はい、いつも細かいことばかり気にして大変ですよね。',
              'いいえ、こだわりが強すぎて困りますよね。',
              'そうですね、すぐに怒り出すので怖いですよね。'
            ],
            answer: 'ええ、少々のことでは動じないところがありますよね。',
            explanation: 'おおらか (easygoing/big-hearted) matches 少々のことでは動じない (unfazed by minor things).'
          },
          {
            prompt: 'A friend says: 「せっかく並んだのに、お目当ての店、臨時休業だって。」',
            sentenceWithBlank: 'Reply: [ _ ]',
            options: [
              'うそ、それはついてないね。別の店探そうか。',
              'よかったね、ちょうど開いていて安心したよ。',
              'すごい、並んだ甲斐があったじゃない。',
              'なるほど、毎日営業しているんだね。'
            ],
            answer: 'うそ、それはついてないね。別の店探そうか。',
            explanation: 'せっかく〜のに + 臨時休業 (closed unexpectedly) = bad luck! ついてない (unlucky) is the natural empathetic response.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which humble verb means "I will read/look at (your document)"?',
        audioText: '資料を拝見します。',
        options: [
          { label: '拝見します (はいけんします)', isCorrect: true },
          { label: 'ご覧になります (ごらんになります)', isCorrect: false }
        ],
        gentleTip: '拝見する = humble (my action); ご覧になる = respectful (your/their action).'
      },
      {
        prompt: 'What does 少々のことでは動じない mean?',
        audioText: '少々のことでは動じない',
        options: [
          { label: 'Not easily rattled / unfazed by minor issues', isCorrect: true },
          { label: 'Unable to move at all', isCorrect: false }
        ],
        gentleTip: '動じる (どうじる) = be shaken/agitated.'
      },
      {
        prompt: 'What does ついてない mean in casual speech?',
        audioText: '今日はついてないな。',
        options: [
          { label: 'Unlucky / out of luck', isCorrect: true },
          { label: 'Not attached properly', isCorrect: false }
        ],
        gentleTip: 'ついている = lucky; ついてない = unlucky.'
      }
    ]
  },

  // =========================================================================
  // 13. N1 Adverbs & Discourse Connectors (副詞・接続詞)
  // =========================================================================
  {
    id: 'v5-n1-adverbs-connectors',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 350,
    title: 'N1 Adverbs & Discourse Connectors (副詞・接続詞)',
    subtitle: 'Master 16 essential N1 adverbs and logical pivots that control essay tone and reading comprehension.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Why N1 Adverbs Are the "Secret Keys" to Reading & Listening',
        body: [
          'In Japanese, adverbs (副詞) and discourse connectors (接続詞) telegraph the ending of a sentence before you even reach the verb. At N1, words like 一概に (sweeping generalization → always followed by 〜とは言えない), まんざら (not altogether → always negative でもない), and むやみに (recklessly → negative warning) act as predictive signposts.',
          'Similarly, formal connectors like ひいては ("and by extension / ultimately"), ましてや ("still less / let alone"), and 翻って ("turning to look at / by contrast") show how an author scales an argument from a small example to a society-wide conclusion.'
        ],
        takeaway: 'Never memorize an N1 adverb without its partner ending (e.g. 一概に〜とは言えない, まんざら〜でもない).'
      },
      {
        kind: 'items',
        heading: '16 High-Yield N1 Adverbs & Discourse Pivots',
        intro: 'Study the kana reading, exact nuance, and required sentence pairing for each word.',
        itemType: 'vocab',
        items: [
          {
            id: 'n1adv-1',
            japanese: 'いささか',
            romaji: '',
            english: 'a little; somewhat; slightly (formal/literary)',
            whyAndHow: 'Often expresses mild reservation or criticism: いささか疑問が残る (some doubts remain), いささか早計だ (a bit premature).',
            audioText: 'その結論はいささか早計ではないか。'
          },
          {
            id: 'n1adv-2',
            japanese: 'おのずと',
            romaji: '',
            english: 'naturally; of its own accord; inevitably',
            whyAndHow: 'Formal equivalent of 自然に: 経験を重ねれば、おのずと答えが見えてくる.',
            audioText: '練習を続ければ、おのずと道は開ける。'
          },
          {
            id: 'n1adv-3',
            japanese: 'あえて（敢えて）',
            romaji: '',
            english: 'deliberately; daringly (despite difficulty/risk)',
            whyAndHow: 'Shows conscious choice against the easier path: あえて厳しい道を選ぶ (deliberately choose the hard path).',
            audioText: 'あえて反対の立場から意見を述べたい。'
          },
          {
            id: 'n1adv-4',
            japanese: '一概に（いちがいに）〜ない',
            romaji: '',
            english: 'cannot say unconditionally / as a blanket rule',
            whyAndHow: 'Negative polarity! Almost always pairs with 〜とは言えない / 〜とは限らない.',
            audioText: '高価なものが良いとは一概には言えない。'
          },
          {
            id: 'n1adv-5',
            japanese: '辛うじて（かろうじて）',
            romaji: '',
            english: 'barely; narrowly; just managed to',
            whyAndHow: 'Reading trap: かろうじて (not しんうじて!). Used for narrow escapes or passing by 1 point.',
            audioText: '最終電車に辛うじて間に合った。'
          },
          {
            id: 'n1adv-6',
            japanese: 'むやみに（無闇に）',
            romaji: '',
            english: 'recklessly; indiscriminately; without thinking',
            whyAndHow: 'Usually negative warning: むやみに個人情報を入力しない (don’t recklessly enter personal info).',
            audioText: 'むやみに薬を飲むべきではない。'
          },
          {
            id: 'n1adv-7',
            japanese: 'まんざら〜でもない',
            romaji: '',
            english: 'not altogether (bad/unhappy)',
            whyAndHow: 'Colloquial N1 nuance: まんざらでもない顔をする (look secretly pleased despite acting modest).',
            audioText: '褒められて、まんざらでもなさそうだ。'
          },
          {
            id: 'n1adv-8',
            japanese: '今更（いまさら）',
            romaji: '',
            english: 'at this late stage; now (when it is too late)',
            whyAndHow: 'Often conveys regret or futility: 今更後悔しても遅い.',
            audioText: '今更言い訳をしても始まらない。'
          },
          {
            id: 'n1adv-9',
            japanese: '強いて言えば（しいていえば）',
            romaji: '',
            english: 'if I had to say / if pressed to choose',
            whyAndHow: 'Useful in interviews & essays to give a careful preference without overcommitting.',
            audioText: '強いて言えば、もう少し時間が欲しい。'
          },
          {
            id: 'n1adv-10',
            japanese: 'そもそも',
            romaji: '',
            english: 'in the first place; to begin with',
            whyAndHow: 'Resets a debate back to first principles: そもそも目的は何だったのか.',
            audioText: 'そもそもこの計画の前提が間違っている。'
          },
          {
            id: 'n1adv-11',
            japanese: 'ひいては',
            romaji: '',
            english: 'and by extension; consequently; ultimately',
            whyAndHow: 'Scales a local benefit/harm to a broader one: 個人の健康、ひいては医療費の削減につながる.',
            audioText: '教育の充実は、ひいては国力の発展につながる。'
          },
          {
            id: 'n1adv-12',
            japanese: 'ましてや',
            romaji: '',
            english: 'much more; still less; let alone',
            whyAndHow: 'If A is hard, B is *even more* impossible: 歩くのも難しいのに、ましてや走るなど無理だ.',
            audioText: 'プロでも難しいのに、ましてや初心者には無理だ。'
          },
          {
            id: 'n1adv-13',
            japanese: '翻って（ひるがえって）',
            romaji: '',
            english: 'turning to look at; by contrast (perspective shift)',
            whyAndHow: 'Formal editorial pivot: 海外の事例を見た後、翻って日本の現状を考える.',
            audioText: '翻って、我が国の現状はどうだろうか。'
          },
          {
            id: 'n1adv-14',
            japanese: 'それゆえ（それ故）',
            romaji: '',
            english: 'therefore; for that very reason',
            whyAndHow: 'Formal written equivalent of だから / そのため.',
            audioText: '自由には責任が伴う。それゆえ慎重さが求められる。'
          },
          {
            id: 'n1adv-15',
            japanese: '要するに（ようするに）',
            romaji: '',
            english: 'in short; to sum up',
            whyAndHow: 'Signals a concise summary of the main point in essays and speeches.',
            audioText: '要するに、準備不足が原因だったのだ。'
          },
          {
            id: 'n1adv-16',
            japanese: 'ひとまず',
            romaji: '',
            english: 'for the time being; for now',
            whyAndHow: 'Marks a temporary pause or interim checkpoint before the next phase.',
            audioText: 'ひとまず今日の作業はここまでとしよう。'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'N1 Adverb & Connector Drill',
        instructions: 'Select the adverb or connector that matches the logical polarity of each sentence.',
        exercises: [
          {
            prompt: 'Which adverb pairs with 〜とは言えない ("cannot make a blanket statement")?',
            sentenceWithBlank: '都市部の方が暮らしやすいとは [ _ ] 言えない。',
            options: ['一概に', '辛うじて', 'おのずと', 'ひいては'],
            answer: '一概に',
            explanation: '一概に〜とは言えない = cannot say unconditionally as a blanket rule.'
          },
          {
            prompt: 'Which connector means "and by extension / ultimately"?',
            sentenceWithBlank: '地域の防災意識を高めることは、[ _ ] 国全体の安全につながる。',
            options: ['ひいては', 'ましてや', '今更', 'まんざら'],
            answer: 'ひいては',
            explanation: 'ひいては scales a local action up to a broader, long-term consequence.'
          },
          {
            prompt: 'Which adverb means "deliberately (despite the harder path)"?',
            sentenceWithBlank: '反発が予想されたが、彼は [ _ ] 厳しい改革案を提出した。',
            options: ['あえて', 'おのずと', '辛うじて', 'ひとまず'],
            answer: 'あえて',
            explanation: 'あえて = deliberately / daringly despite expected pushback.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What is the reading of 辛うじて ("barely")?',
        audioText: 'かろうじて',
        options: [
          { label: 'かろうじて', isCorrect: true },
          { label: 'つらうじて', isCorrect: false },
          { label: 'しんうじて', isCorrect: false }
        ],
        gentleTip: '辛うじて (かろうじて) = barely / narrowly.'
      },
      {
        prompt: 'What does まんざらでもない mean?',
        audioText: 'まんざらでもない顔',
        options: [
          { label: 'Not altogether displeased (secretly quite happy)', isCorrect: true },
          { label: 'Completely furious', isCorrect: false }
        ],
        gentleTip: 'まんざら〜でもない = not half bad / secretly pleased.'
      },
      {
        prompt: 'Which connector means "still less / let alone"?',
        audioText: 'ましてや',
        options: [
          { label: 'ましてや', isCorrect: true },
          { label: 'ひいては', isCorrect: false }
        ],
        gentleTip: 'ましてや = much more / let alone.'
      }
    ]
  },

  // =========================================================================
  // 14. N1 Mimetics (擬態語) & Compound Verbs (複合動詞)
  // =========================================================================
  {
    id: 'v5-n1-mimetics-compound-verbs',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 351,
    title: 'N1 Mimetics (擬態語) & Compound Verbs (複合動詞)',
    subtitle: 'Master formal news mimetics (粛々と, 淡々と) and precision compound verbs (見極める, 踏み切る, 先送りする).',
    tag: 'Verbs',
    pages: [
      {
        kind: 'concept',
        heading: 'How N1 Uses Mimetics & Compound Verbs in Serious Prose',
        body: [
          'Beginners think onomatopoeia/mimetics (擬態語) are only for manga and children’s stories, like ニコニコ or ワクワク. In reality, Japanese newspapers, court rulings, and business news use formal kanji-based mimetics such as 粛々と (solemnly/quietly), 淡々と (matter-of-factly), 延々と (endlessly), and 躍起になって (desperately/frantically).',
          'Likewise, N1 verbs are heavily dominated by 2-verb compounds (複合動詞) where the second verb adds exact aspect or intent: 〜切る (do decisively/completely: 踏み切る, 割り切る, 打ち切る), 〜極める (reach the extreme: 見極める), and 〜止める (stop mid-way: 食い止める).'
        ],
        takeaway: 'In compound verbs, the second verb tells you the decisive action (〜切る = decisively, 〜止める = halt, 〜出す = bring out).'
      },
      {
        kind: 'items',
        heading: '16 Essential N1 Mimetics & Compound Verbs',
        intro: 'Learn both the formal adverbial mimetics and the decisive compound verbs used in news and novels.',
        itemType: 'vocab',
        items: [
          {
            id: 'n1mc-1',
            japanese: '粛々と（しゅくしゅくと）',
            romaji: '',
            english: 'solemnly; quietly and steadily (without fuss)',
            whyAndHow: 'Often used for ceremonies, legal procedures, or steady execution: 式典が粛々と執り行われた.',
            audioText: '準備は粛々と進められている。'
          },
          {
            id: 'n1mc-2',
            japanese: '淡々と（たんたんと）',
            romaji: '',
            english: 'matter-of-factly; unemotionally; calmly',
            whyAndHow: 'Describes speaking or working without getting flustered: 事実を淡々と語る.',
            audioText: '彼は厳しい現実を淡々と語った。'
          },
          {
            id: 'n1mc-3',
            japanese: '延々と（えんえんと）',
            romaji: '',
            english: 'endlessly; on and on',
            whyAndHow: 'Used for long speeches, queues, or stretches of road: 会議が延々と続く.',
            audioText: '議論が延々と続いて結論が出ない。'
          },
          {
            id: 'n1mc-4',
            japanese: '漠然と（ばくぜんと）',
            romaji: '',
            english: 'vaguely; dimly; without clear shape',
            whyAndHow: 'Collocation: 漠然とした不安 (vague anxiety), 漠然と考える.',
            audioText: '将来に対して漠然とした不安を抱えている。'
          },
          {
            id: 'n1mc-5',
            japanese: '綿密に（めんみつに）',
            romaji: '',
            english: 'meticulously; thoroughly; in fine detail',
            whyAndHow: 'Collocation: 綿密な計画を立てる (make a meticulous plan).',
            audioText: '事前に綿密な打ち合わせを行った。'
          },
          {
            id: 'n1mc-6',
            japanese: '躍起になって（やっきになって）',
            romaji: '',
            english: 'frantically; desperately; worked up',
            whyAndHow: 'Slightly critical nuance of trying too hard or panicking: 否定しようと躍起になる.',
            audioText: '批判を打ち消そうと躍起になっている。'
          },
          {
            id: 'n1mc-7',
            japanese: '見極める（みきわめる）',
            romaji: '',
            english: 'ascertain; discern; judge accurately to the core',
            whyAndHow: '見 (look) + 極める (to the limit). Collocation: 本質を見極める, タイミングを見極める.',
            audioText: '物事の本質を見極める力が大切だ。'
          },
          {
            id: 'n1mc-8',
            japanese: '踏み切る（ふみきる）',
            romaji: '',
            english: 'take the plunge; decisively embark on (a bold step)',
            whyAndHow: 'Collocation: 改革に踏み切る, 値上げに踏み切る.',
            audioText: '企業はついに組織改革に踏み切った。'
          },
          {
            id: 'n1mc-9',
            japanese: '打ち切る（うちきる）',
            romaji: '',
            english: 'terminate; discontinue; cut off',
            whyAndHow: 'Collocation: 支援を打ち切る, 連載を打ち切る.',
            audioText: '採算が合わず、事業を打ち切ることにした。'
          },
          {
            id: 'n1mc-10',
            japanese: '割り切る（わりきる）',
            romaji: '',
            english: 'accept pragmatically; draw a clean mental line',
            whyAndHow: 'Collocation: 仕事は仕事と割り切る (separate work cleanly from emotion).',
            audioText: '過去の失敗は仕方ないと割り切って前に進む。'
          },
          {
            id: 'n1mc-11',
            japanese: '取り沙汰される（とりざたされる）',
            romaji: '',
            english: 'be widely talked/rumored about',
            whyAndHow: 'Passive news phrase: 後任の人事が取り沙汰されている.',
            audioText: '新製品の発売時期が取り沙汰されている。'
          },
          {
            id: 'n1mc-12',
            japanese: '裏付ける（うらづける）',
            romaji: '',
            english: 'substantiate; back up with evidence',
            whyAndHow: 'Literally "attach a backing/lining." Collocation: データで仮説を裏付ける.',
            audioText: '調査結果がその仮説を裏付けている。'
          },
          {
            id: 'n1mc-13',
            japanese: '先送りする（さきおくりする）',
            romaji: '',
            english: 'postpone; kick the can down the road',
            whyAndHow: 'Collocation: 課題を先送りする (put off an issue).',
            audioText: '重要な決定を先送りしてはならない。'
          },
          {
            id: 'n1mc-14',
            japanese: '食い止める（くいとめる）',
            romaji: '',
            english: 'stem; check; hold back (a decline/spread)',
            whyAndHow: 'Collocation: 人口減少を食い止める, 感染拡大を食い止める.',
            audioText: 'これ以上の被害拡大を食い止める。'
          },
          {
            id: 'n1mc-15',
            japanese: '乗り越える（のりこえる）',
            romaji: '',
            english: 'overcome; surmount (a crisis/obstacle)',
            whyAndHow: 'Collocation: 困難を乗り越える.',
            audioText: 'チームで協力して危機を乗り越えた。'
          },
          {
            id: 'n1mc-16',
            japanese: '引き出す（ひきだす）',
            romaji: '',
            english: 'draw out (potential, concessions, funds)',
            whyAndHow: 'Collocation: 潜在能力を引き出す, 譲歩を引き出す.',
            audioText: '選手の能力を最大限に引き出す。'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'N1 Mimetics & Compound Verb Drill',
        instructions: 'Choose the exact mimetic or compound verb for each context.',
        exercises: [
          {
            prompt: 'Select the verb meaning "take the plunge / decisively carry out":',
            sentenceWithBlank: '長年の議論の末、市はついに料金改定に [ _ ]。',
            options: ['踏み切った', '打ち切った', '割り切った', '先送りした'],
            answer: '踏み切った',
            explanation: '〜に踏み切る = take a decisive bold step (like price revision or reform).'
          },
          {
            prompt: 'Select the mimetic meaning "calmly and matter-of-factly":',
            sentenceWithBlank: '記者会見で、代表は厳しい質問にも [ _ ] 答えた。',
            options: ['淡々と', '延々と', '漠然と', '躍起になって'],
            answer: '淡々と',
            explanation: '淡々と答える = answer calmly and matter-of-factly without getting emotional.'
          },
          {
            prompt: 'Select the verb meaning "substantiate / back up with data":',
            sentenceWithBlank: '長期間の臨床データが、その治療法の有効性を [ _ ] いる。',
            options: ['裏付けて', '見極めて', '食い止めて', '取り沙汰されて'],
            answer: '裏付けて',
            explanation: 'データを裏付ける / データが仮説を裏付ける = substantiate with evidence.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What does 粛々と（しゅくしゅくと） mean?',
        audioText: '粛々と進める',
        options: [
          { label: 'Solemnly, quietly, and steadily', isCorrect: true },
          { label: 'Noisily and chaotically', isCorrect: false }
        ],
        gentleTip: '粛々と = solemnly / without fanfare.'
      },
      {
        prompt: 'What does 問題を先送りする mean?',
        audioText: '問題を先送りする',
        options: [
          { label: 'Postpone / put off dealing with a problem', isCorrect: true },
          { label: 'Solve a problem ahead of schedule', isCorrect: false }
        ],
        gentleTip: '先送り = push forward into the future (delay).'
      },
      {
        prompt: 'Which compound verb means "hold back / stem (a decline)"?',
        audioText: '減少を食い止める',
        options: [
          { label: '食い止める', isCorrect: true },
          { label: '打ち切る', isCorrect: false }
        ],
        gentleTip: '食い止める = halt/stem; 打ち切る = discontinue/terminate.'
      }
    ]
  },

  // =========================================================================
  // 15. N1 Kanji Precision IV: Tricky Readings & Formal Verbs (難読・読み分け)
  // =========================================================================
  {
    id: 'v5-n1-kanji-tricky-readings',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 352,
    title: 'N1 Kanji Precision IV: Tricky Readings (難読・慣用読み)',
    subtitle: 'Defeat JLPT N1’s most notorious reading traps where standard on-yomi guesses fail.',
    tag: 'Kanji',
    pages: [
      {
        kind: 'concept',
        heading: 'Why Standard Kanji Guesses Fail on N1 Section 1',
        body: [
          'The very first section of JLPT N1 tests 漢字読み (Kanji Reading). Examiners deliberately pick compounds where a logical guess produces a plausible-sounding but **wrong** reading—such as reading 重複 as *じゅうふく* (now accepted colloquially, but ちょうふく is the standard reading), reading 相殺 as *そうさつ* (wrong—it is そうさい!), or reading 進捗 as *しんぽ* (wrong—that is 進歩; 進捗 is しんちょく!).',
          'Mastering these 16 high-frequency reading traps immediately protects easy points in both Kanji Reading and Vocabulary Context.'
        ],
        takeaway: 'Watch out for 慣用読み (traditional irregular readings) like 相殺 (そうさい), 貼付 (ちょうふ / てんぷ), and 重複 (ちょうふく).'
      },
      {
        kind: 'items',
        heading: '16 Notorious N1 Kanji Reading Traps',
        intro: 'Focus on the exact kana reading and why the common guess is wrong.',
        itemType: 'kanji',
        items: [
          {
            id: 'n1tr-1',
            japanese: '進捗（しんちょく）',
            romaji: '',
            english: 'progress (of a project/work)',
            whyAndHow: 'Trap: 捗 is read ちょく (not ぽ!). Collocation: 進捗状況を確認する.',
            audioText: 'プロジェクトの進捗状況を確認する。'
          },
          {
            id: 'n1tr-2',
            japanese: '相殺（そうさい）',
            romaji: '',
            english: 'offsetting; canceling each other out',
            whyAndHow: 'Trap: 殺 is read さい here (not さつ!). Collocation: プラスとマイナスを相殺する.',
            audioText: '利益と損失が相殺された。'
          },
          {
            id: 'n1tr-3',
            japanese: '重複（ちょうふく）',
            romaji: '',
            english: 'duplication; overlap',
            whyAndHow: 'Standard N1 reading is ちょうふく (重 = ちょう, like 貴重). Collocation: 内容が重複する.',
            audioText: 'データが重複していないか確認する。'
          },
          {
            id: 'n1tr-4',
            japanese: '貼付（ちょうふ・てんぷ）',
            romaji: '',
            english: 'affixing; pasting (a stamp/photo)',
            whyAndHow: 'Official documents say 写真を貼付すること (ちょうふ or てんぷ, not はりつけ!).',
            audioText: '申請書に顔写真を貼付してください。'
          },
          {
            id: 'n1tr-5',
            japanese: '代替（だいたい）',
            romaji: '',
            english: 'substitution; alternative',
            whyAndHow: 'Trap: 替 is read たい (not かえ!). Collocation: 代替案 (alternative plan), 代替エネルギー.',
            audioText: '現実的な代替案を提示する。'
          },
          {
            id: 'n1tr-6',
            japanese: '暫定（ざんてい）',
            romaji: '',
            english: 'provisional; tentative; interim',
            whyAndHow: 'Collocation: 暫定措置 (provisional measure), 暫定予算.',
            audioText: 'これはあくまで暫定的な措置だ。'
          },
          {
            id: 'n1tr-7',
            japanese: '頒布（はんぷ）',
            romaji: '',
            english: 'distribution; circulation (of books/materials)',
            whyAndHow: 'Trap: 頒 is read はん. Collocation: 有料で頒布する.',
            audioText: '記念誌を希望者に頒布する。'
          },
          {
            id: 'n1tr-8',
            japanese: '捏造（ねつぞう）',
            romaji: '',
            english: 'fabrication; forgery (of data/news)',
            whyAndHow: 'Collocation: データを捏造する, 捏造記事.',
            audioText: '実験データの捏造が発覚した。'
          },
          {
            id: 'n1tr-9',
            japanese: '杜撰（ずさん）',
            romaji: '',
            english: 'sloppy; careless; slipshod',
            whyAndHow: 'な-adjective. Collocation: 杜撰な管理 (sloppy management).',
            audioText: '杜撰な管理体制が批判された。'
          },
          {
            id: 'n1tr-10',
            japanese: '軋轢（あつれき）',
            romaji: '',
            english: 'friction; discord (between people/groups)',
            whyAndHow: 'Literally creaking wheels. Collocation: 世代間の軋轢.',
            audioText: '組織内に深刻な軋轢が生じた。'
          },
          {
            id: 'n1tr-11',
            japanese: '遵守（じゅんしゅ）',
            romaji: '',
            english: 'compliance; observance (of laws/rules)',
            whyAndHow: 'Collocation: 法令遵守 (legal compliance), コンプライアンス.',
            audioText: '社内規定を厳格に遵守する。'
          },
          {
            id: 'n1tr-12',
            japanese: '遂行（すいこう）',
            romaji: '',
            english: 'execution; carrying out (a duty/mission)',
            whyAndHow: 'Collocation: 任務を遂行する.',
            audioText: '与えられた任務を最後まで遂行する。'
          },
          {
            id: 'n1tr-13',
            japanese: '汎用（はんよう）',
            romaji: '',
            english: 'general-purpose; versatile',
            whyAndHow: 'Trap: 凡 is read はん (not ぼん!). Collocation: 汎用性が高い.',
            audioText: 'この部品は汎用性が高い。'
          },
          {
            id: 'n1tr-14',
            japanese: '既成（きせい）',
            romaji: '',
            english: 'established; existing (pre-made)',
            whyAndHow: 'Collocation: 既成概念 (preconceived notion / established idea).',
            audioText: '既成概念にとらわれない発想が必要だ。'
          },
          {
            id: 'n1tr-15',
            japanese: '恣意（しい）',
            romaji: '',
            english: 'arbitrariness; whim',
            whyAndHow: 'Collocation: 恣意的な解釈 (arbitrary interpretation).',
            audioText: 'ルールを恣意的に運用してはならない。'
          },
          {
            id: 'n1tr-16',
            japanese: '抜粋（ばっすい）',
            romaji: '',
            english: 'excerpt; extract; selection',
            whyAndHow: 'Collocation: 本文からの抜粋.',
            audioText: '重要な箇所を抜粋して紹介する。'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'N1 Tricky Reading & Context Check',
        instructions: 'Choose the exact reading or kanji for each N1 trap.',
        exercises: [
          {
            prompt: 'How is 相殺 read in 「利益と損失を相殺する」?',
            sentenceWithBlank: '相殺 [ _ ]',
            options: ['そうさい', 'そうさつ', 'あいさつ', 'しょうさい'],
            answer: 'そうさい',
            explanation: '相殺 is always read そうさい (canceling out / offsetting).'
          },
          {
            prompt: 'How is 汎用性 read?',
            sentenceWithBlank: '汎用性 [ _ ] が高い。',
            options: ['はんようせい', 'ぼんようせい', 'ふようせい', 'ぱんようせい'],
            answer: 'はんようせい',
            explanation: '汎用 (general-purpose) is read はんよう.'
          },
          {
            prompt: 'Which word means "sloppy / slipshod (management)"?',
            sentenceWithBlank: '個人情報の [ _ ] な管理が問題視されている。',
            options: ['杜撰', '暫定', '遵守', '遂行'],
            answer: '杜撰',
            explanation: '杜撰 (ずさん) = sloppy / slipshod.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What is the reading of 進捗 ("progress")?',
        audioText: 'しんちょく',
        options: [
          { label: 'しんちょく', isCorrect: true },
          { label: 'しんぽ', isCorrect: false },
          { label: 'しんほ', isCorrect: false }
        ],
        gentleTip: '進捗 = しんちょく (project progress).'
      },
      {
        prompt: 'What is the reading of 代替案 ("alternative plan")?',
        audioText: 'だいたいあん',
        options: [
          { label: 'だいたいあん', isCorrect: true },
          { label: 'だいかえあん', isCorrect: false }
        ],
        gentleTip: '代替 = だいたい.'
      },
      {
        prompt: 'What does 恣意的な解釈 mean?',
        audioText: '恣意的な解釈',
        options: [
          { label: 'An arbitrary / self-serving interpretation', isCorrect: true },
          { label: 'A strictly objective interpretation', isCorrect: false }
        ],
        gentleTip: '恣意的 (しいてき) = arbitrary.'
      }
    ]
  }
];
