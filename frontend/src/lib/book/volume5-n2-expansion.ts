import { BookChapter } from './types';

/**
 * Volume 5 (JLPT N2) Major Expansion:
 * Fills the core N2 grammar, reading, listening, and mock exam gaps
 * with authentic multi-clause N2 Japanese.
 */

export const VOLUME_5_N2_EXPANSION: BookChapter[] = [
  {
    id: 'v5_add_n2_cause_emotion',
    partNumber: 5,
    partTitle: 'Volume 5 · Upper-Intermediate N2: Formal Structures & Nuance',
    chapterNumber: 290,
    title: 'N2 Cause & Overwhelming Feeling: 〜あまり・〜ことから・〜てたまらない・〜てならない',
    subtitle: 'Express extreme causes ("so much X that...") and emotions you simply cannot hold back.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'When Feelings or Causes Spill Over',
        body: [
          'At N2, "because" (から/ので) is no longer enough—you need to express *excessive* causes and *uncontrollable* feelings.',
          '• [Plain / Nの] + あまり: "Out of excessive X..." / "So X that..." (often leads to an unintended mistake or extreme reaction, e.g., 緊張のあまり = out of sheer nervousness).',
          '• [Plain] + ことから: "From the fact that..." (used in explanations and origins, e.g., why a place got its name or how a trend started).',
          '• [V-て / Adj-て] + たまらない / しかたがない: "Unbearably X / Can’t help feeling X" (strong personal desire or physical sensation).',
          '• [V-て / Adj-て] + ならない: "Cannot help feeling X" (more formal/reflective; often used for deep worry, gratitude, or wonder).',
        ],
        comparison: {
          leftLabel: '〜てたまらない (Personal / Visceral)',
          leftText: 'お腹がすいてたまらない (I’m starving!), 日本へ行きたくてたまらない (dying to go).',
          rightLabel: '〜てならない (Reflective / Formal)',
          rightText: '将来のことが心配でならない (I can’t help worrying deeply about the future).',
        },
        takeaway: 'Use あまり when an emotion/state goes overboard; use ことから for logical origins; use てたまらない / てならない for overwhelming feelings.',
      },
      {
        kind: 'builder',
        heading: 'How to Build & Use N2 Cause & Emotion Patterns',
        formula: 'V-dict / Nの + あまり  |  Plain + ことから  |  V-て/Adj-て + たまらない・ならない',
        formulaMeaning: 'Out of excessive X... / Judging from the fact that... / Unbearably...',
        whyItWorks: 'Notice how 〜てたまらない pairs naturally with 〜たい (wanting) and physical feelings, while 〜てならない fits serious thoughts and observations.',
        examples: [
          {
            japanese: '彼は成功を喜ぶあまり、大事な注意点を見落としてしまった。',
            romaji: 'Kare wa seikou wo yorokobu amari, daiji na chuuiten wo miotoshite shimatta.',
            english: 'So overjoyed at his success, he ended up overlooking an important precaution.',
            breakdown: '喜ぶ (plain) + あまり → led to an unintended slip.',
          },
          {
            japanese: 'この橋は形が眼鏡に似ていることから、「眼鏡橋」と呼ばれている。',
            romaji: 'Kono hashi wa katachi ga megane ni nite iru koto kara, "Meganebashi" to yobarete iru.',
            english: 'From the fact that its shape resembles glasses, this bridge is called "Meganebashi."',
            breakdown: '似ている + ことから explains the origin of the name.',
          },
          {
            japanese: '来週の発表の結果が気になって、夜も眠れないほど心配でならない。',
            romaji: 'Raishuu no happyou no kekka ga ki ni natte, yoru mo nemurenai hodo shinpai de naranai.',
            english: 'So concerned about next week’s presentation results, I cannot help worrying to the point of losing sleep.',
            breakdown: '心配だ (な-adj て-form: 心配で) + ならない.',
          },
          {
            japanese: '真夏の外回りのあとで、冷たいビールが飲みたくてたまらない。',
            romaji: 'Manatsu no sotomawari no ato de, tsumetai biiru ga nomitakute tamaranai.',
            english: 'After making rounds outside in midsummer, I’m dying for a cold beer.',
            breakdown: '飲みたい → 飲みたくて + たまらない.',
          },
        ],
      },
      {
        kind: 'dialogue',
        heading: 'Real-Life Scene · Before a Major Client Pitch',
        setting: 'Two colleagues talk in the hallway right before presenting to a major client.',
        lines: [
          {
            speaker: '佐藤',
            japanese: '林さん、顔色が少し悪いですね。大丈夫ですか。',
            romaji: 'Hayashi-san, kaoiro ga sukoshi warui desu ne. Daijoubu desu ka.',
            english: 'Hayashi, you look a little pale. Are you okay?',
          },
          {
            speaker: '林',
            japanese: '実は、初めての大型案件なので、緊張のあまり昨日の夜はほとんど眠れなかったんです。',
            romaji: 'Jitsu wa, hajimete no oogata anken na no de, kinchou no amari kinou no yoru wa hotondo nemurenakatta n desu.',
            english: 'To be honest, since it’s my first big project, out of sheer nervousness I could barely sleep last night.',
          },
          {
            speaker: '佐藤',
            japanese: '分かりますよ。でも、林さんがこの数週間、誰よりも準備してきたことから、きっとうまくいきます。',
            romaji: 'Wakarimasu yo. Demo, Hayashi-san ga kono suushuukan, dare yori mo junbi shite kita koto kara, kitto umaku ikimasu.',
            english: 'I understand. Still, judging from how hard you’ve prepared these past weeks, it’s sure to go well.',
          },
          {
            speaker: '林',
            japanese: 'ありがとうございます。今は早く終わってほしくてたまりません。',
            romaji: 'Arigatou gozaimasu. Ima wa hayaku owatte hoshikute tamarimasen.',
            english: 'Thank you. Right now I just can’t wait for it to be over.',
          },
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · N2 Cause & Emotion Precision',
        instructions: 'Choose the most accurate N2 structure for each context.',
        exercises: [
          {
            prompt: 'Origin of a nickname ("Because it blooms in winter, it is called winter cherry"):',
            sentenceWithBlank: '冬に咲く [ _ ]、冬桜と名付けられた。',
            options: ['ことから', 'あまり', 'てたまらない', 'ばかりに'],
            answer: 'ことから',
            explanation: '〜ことから explains the reason/origin behind a name or conclusion.',
          },
          {
            prompt: 'Excessive emotion causing a mistake ("Out of excessive panic, I got on the wrong train"):',
            sentenceWithBlank: '慌てた [ _ ]、反対方向の電車に乗ってしまった。',
            options: ['あまり', 'ことから', 'てならない', 'おかげで'],
            answer: 'あまり',
            explanation: 'Verb-た + あまり = "out of excessive panicking...".',
          },
          {
            prompt: 'Deep reflective worry ("I can’t help feeling uneasy about the aging population"):',
            sentenceWithBlank: '地域の人口減少が、今後どうなるのか気がかりで [ _ ]。',
            options: ['ならない', 'ことから', 'あまり', 'わけがない'],
            answer: 'ならない',
            explanation: '気がかりで + ならない = "cannot help feeling concerned".',
          },
          {
            prompt: 'Strong personal desire ("I’m dying to see my family back home"):',
            sentenceWithBlank: '久しぶりに実家の家族に会いたくて [ _ ]。',
            options: ['たまらない', 'ならない', 'ことだ', 'ばかりだ'],
            answer: 'たまらない',
            explanation: '〜たくてたまらない = "dying to / can’t wait to".',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which sentence correctly uses 〜あまり?',
        audioText: 'きんちょうのあまりことばがでなかった',
        options: [
          { label: '緊張のあまり、言葉が出なかった。', isCorrect: true },
          { label: '緊張のあまり、試験に合格してよかった。', isCorrect: false },
          { label: '緊張することから、言葉が出なかった。', isCorrect: false },
          { label: '緊張してたまらない、言葉が出た。', isCorrect: false },
        ],
        gentleTip: '〜あまり expresses an extreme state that leads to an unintended reaction or mistake.',
      },
    ],
  },
  {
    id: 'v5_add_n2_conditions_scope',
    partNumber: 5,
    partTitle: 'Volume 5 · Upper-Intermediate N2: Formal Structures & Nuance',
    chapterNumber: 291,
    title: 'N2 Conditions, Scope & Exceptions: 〜としたら・〜ないことには・〜を問わず・〜に限らず',
    subtitle: 'Set hypotheticals, strict prerequisites, and universal rules ("regardless of X", "not limited to X").',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Setting Precise Rules & Hypotheticals at N2',
        body: [
          'Business policies, contracts, and N2 reading passages rely heavily on specifying *who* a rule applies to and *what* condition must be met first.',
          '• [Plain] + としたら / とすれば: "Supposing that / If we assume X..." (hypothetical premise for discussion).',
          '• [V-ない] + ことには: "Unless X happens, [Y cannot happen]" (strict prerequisite; always ends in a negative/impossible result).',
          '• [Noun] + を問わず: "Regardless of X" (formal notices: 年齢を問わず = regardless of age, 昼夜を問わず = day or night).',
          '• [Noun] + に限らず: "Not limited to X, [also Y]" (expands a statement beyond the obvious group).',
        ],
        comparison: {
          leftLabel: '〜を問わず (Regardless of X)',
          leftText: '性別・国籍を問わず応募できます (Anyone can apply regardless of gender or nationality).',
          rightLabel: '〜に限らず (Not limited to X)',
          rightText: '若者に限らず、高齢者にも人気だ (Popular not only with youth, but also seniors).',
        },
        takeaway: '〜ないことには MUST end negatively ("unless X, you can’t Y"). 〜を問わず ignores distinctions; 〜に限らず expands beyond X.',
      },
      {
        kind: 'builder',
        heading: 'How to Build & Use N2 Scope & Condition Patterns',
        formula: 'Plain + としたら  |  V-ない + ことには 〜ない  |  N + を問わず / に限らず',
        formulaMeaning: 'Supposing X... / Unless X, not Y / Regardless of X / Not limited to X.',
        whyItWorks: 'These four patterns appear constantly in JLPT N2 Info Retrieval notices and editorial arguments.',
        examples: [
          {
            japanese: 'もし一か月間休みが取れるとしたら、どこの国へ行ってみたいですか。',
            romaji: 'Moshi ikkagetsukan yasumi ga toreru to shitara, doko no kuni e itte mitai desu ka.',
            english: 'Supposing you could take a whole month off, which country would you want to visit?',
            breakdown: '取れる (plain) + としたら sets a hypothetical scenario.',
          },
          {
            japanese: '実際に現場を見てみないことには、正確な見積もりは出せません。',
            romaji: 'Jissai ni genba wo mite minai koto ni wa, seikaku na mitsumori wa dasemasen.',
            english: 'Unless we actually inspect the site, we cannot give an accurate estimate.',
            breakdown: '見てみない + ことには + 出せません (negative potential).',
          },
          {
            japanese: 'このボランティアは経験の有無を問わず、誰でも参加できます。',
            romaji: 'Kono borantia wa keiken no umu wo towazu, dare demo sanka dekimasu.',
            english: 'Anyone can join this volunteer program regardless of whether they have experience.',
            breakdown: '有無 (presence or absence) + を問わず.',
          },
          {
            japanese: 'リモートワークはIT業界に限らず、製造業や教育分野にも広がっている。',
            romaji: 'Rimooto waaku wa IT gyoukai ni kagirazu, seizougyou ya kyouiku bun’ya ni mo hirogatte iru.',
            english: 'Remote work is spreading not only to the IT industry, but also to manufacturing and education.',
            breakdown: 'IT業界 + に限らず + 〜にも.',
          },
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · N2 Rules & Prerequisites',
        instructions: 'Select the accurate N2 structure.',
        exercises: [
          {
            prompt: 'Prerequisite ("Unless we hear from the client, we can’t proceed"):',
            sentenceWithBlank: '先方からの返事が [ _ ]、次の工程に進めない。',
            options: ['来ないことには', '来たとしたら', '来るを問わず', '来るに限らず'],
            answer: '来ないことには',
            explanation: '〜ないことには pairs with a negative outcome (進めない).',
          },
          {
            prompt: 'Job posting ("Regardless of age or nationality"):',
            sentenceWithBlank: '年齢や国籍 [ _ ]、やる気のある方を歓迎します。',
            options: ['を問わず', 'に限らず', 'ないことには', 'としたら'],
            answer: 'を問わず',
            explanation: '〜を問わず = "regardless of".',
          },
          {
            prompt: 'Broad trend ("Not just in Japan, but worldwide"):',
            sentenceWithBlank: 'この問題は日本 [ _ ]、世界中で議論されている。',
            options: ['に限らず', 'を問わず', 'ないことには', 'ばかりに'],
            answer: 'に限らず',
            explanation: '〜に限らず = "not limited to X (also Y)".',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which ending is required after 〜ないことには?',
        audioText: 'やってみないことにはわからない',
        options: [
          { label: 'A negative/impossible outcome (e.g., わからない / できない)', isCorrect: true },
          { label: 'A past completed event (e.g., しまった)', isCorrect: false },
          { label: 'A polite invitation (e.g., ましょう)', isCorrect: false },
          { label: 'A command (e.g., しろ)', isCorrect: false },
        ],
        gentleTip: '〜ないことには means "unless X, Y cannot happen," so the second half must be negative.',
      },
    ],
  },
  {
    id: 'v5_add_n2_tendency_affixes',
    partNumber: 5,
    partTitle: 'Volume 5 · Upper-Intermediate N2: Formal Structures & Nuance',
    chapterNumber: 292,
    title: 'N2 Tendencies & Word Power: 〜がち・〜気味・〜っこない・〜まい & N2 Affixes',
    subtitle: 'Describe subtle tendencies ("prone to", "a touch of") and decode N2 Sino-Japanese prefixes & suffixes.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Subtle Tendencies & Decoding Long N2 Words',
        body: [
          'N2 loves nuance: instead of saying "I am sick," you say "I feel a *touch* of a cold" (風邪気味), or "I *tend* to forget" (忘れがち).',
          '• [V-ますstem / N] + がち: "Tend to / Prone to" (usually negative/undesirable habits: 遅れがち, 曇りがち).',
          '• [V-ますstem / N] + 気味 (ぎみ): "A touch of / Slightly" (physical or observable state: 風邪気味, 疲れ気味, 増え気味).',
          '• [V-ますstem] + っこない: "No way X will happen!" (strong, emphatic spoken denial).',
          '• [V-dict] + まい (or G2/G3 stem + まい): "Will probably not / Determined not to" (formal written/internal resolve).',
          '• N2 Affixes: Prefixes 非〜 (non-), 不〜 (un-), 無〜 (without-) and Suffixes 〜的 (-ic/-al), 〜化 (-ization), 〜性 (-ity/-ness), 〜上 (from the standpoint of).',
        ],
        comparison: {
          leftLabel: '〜がち (Repeated Habit / Tendency)',
          leftText: '一人暮らしは野菜が不足しがちだ (Living alone, one tends to lack vegetables).',
          rightLabel: '〜気味 (Slight Current State)',
          rightText: '最近ちょっと太り気味だ (I’ve been putting on a bit of weight lately).',
        },
        takeaway: 'がち = frequent (often negative) tendency; 気味 = a slight touch of something right now.',
      },
      {
        kind: 'builder',
        heading: 'How to Use N2 Tendency & Affix Patterns',
        formula: 'V-ます / N + がち・気味  |  V-ます + っこない  |  非・不・無 + N  |  N + 的・化・性',
        formulaMeaning: 'Prone to / Slightly / Definitely won’t / Formal abstract modifiers.',
        whyItWorks: 'Mastering N2 affixes lets you guess the meaning of hundreds of unfamiliar newspaper and business words instantly.',
        examples: [
          {
            japanese: '忙しい時期ほど、睡眠や食事をおろそかにしがちだ。',
            romaji: 'Isogashii jiki hodo, suimin ya shokuji wo orosoka ni shigachi da.',
            english: 'The busier the period, the more we tend to neglect sleep and meals.',
            breakdown: 'する → し + がちだ.',
          },
          {
            japanese: '朝から喉が痛くて、少し風邪気味かもしれません。',
            romaji: 'Asa kara nodo ga itakute, sukoshi kaze-gimi kamo shiremasen.',
            english: 'My throat has hurt since morning; I might have a slight cold.',
            breakdown: '風邪 + 気味 (a touch of a cold).',
          },
          {
            japanese: 'そんな複雑なマニュアル、一日で全部覚えられっこないよ。',
            romaji: 'Sonna fukuzatsu na manyuaru, ichinichi de zenbu oboerarekkonai yo.',
            english: 'There’s no way you can memorize such a complex manual in one day!',
            breakdown: '覚えられる → 覚えられ + っこない.',
          },
          {
            japanese: '業務のデジタル化を進める一方で、セキュリティ上の課題も残っている。',
            romaji: 'Gyoumu no dejitaru-ka wo susumeru ippou de, sekyuriti-jou no kadai mo nokotte iru.',
            english: 'While advancing the digitalization of operations, security-related issues also remain.',
            breakdown: 'デジタル + 化 (-ization); セキュリティ + 上 (in terms of).',
          },
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · Tendency & Affix Precision',
        instructions: 'Choose the best fit for the sentence.',
        exercises: [
          {
            prompt: '"Winter days tend to be cloudy":',
            sentenceWithBlank: 'この地域は冬になると、[ _ ] な天気が続く。',
            options: ['曇りがち', '曇りっこない', '曇るまい', '曇り化'],
            answer: '曇りがち',
            explanation: '曇り + がち = "prone to being cloudy".',
          },
          {
            prompt: '"I’m a bit tired lately":',
            sentenceWithBlank: '残業が続いて、少し [ _ ] です。',
            options: ['疲れ気味', '疲れっこない', '疲れるまい', '疲れ性'],
            answer: '疲れ気味',
            explanation: '疲れ + 気味 = "feeling a bit fatigued".',
          },
          {
            prompt: '"From a legal standpoint, there is no problem":',
            sentenceWithBlank: 'この契約は、法律 [ _ ] まったく問題ありません。',
            options: ['上', '化', '的', '気味'],
            answer: '上',
            explanation: '法律上 (houritsu-jou) = "legally / from a legal standpoint".',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'What is the difference between 風邪気味 and 忘れがち?',
        audioText: 'かぜぎみとわすれがち',
        options: [
          { label: '気味 = a slight current state; がち = a frequent tendency', isCorrect: true },
          { label: '気味 = impossible; がち = polite request', isCorrect: false },
          { label: 'Both mean "definitely not"', isCorrect: false },
          { label: '気味 is formal writing only; がち is slang', isCorrect: false },
        ],
        gentleTip: '気味 = "a touch of"; がち = "prone to / tends to happen repeatedly".',
      },
    ],
  },
  {
    id: 'v5_add_n2_listening',
    partNumber: 5,
    partTitle: 'Volume 5 · Upper-Intermediate N2: Formal Structures & Nuance',
    chapterNumber: 302,
    title: 'JLPT N2 Listening Lab (聴解): Workplace Decisions, Trends & Quick Responses',
    subtitle: 'Train N2 Task-Based (課題理解) and Point Comprehension (ポイント理解) at natural workplace speed.',
    tag: 'Listening',
    pages: [
      {
        kind: 'listening',
        heading: 'N2 Listening 1 · Rescheduling a Client Visit (課題理解)',
        jlptLevel: 'N2',
        taskType: '課題理解 (Task-Based)',
        scenario: 'A manager and an assistant discuss what to do first after a client’s flight is delayed.',
        script: [
          {
            speaker: '部下',
            japanese: '課長、先ほどABC商事の山本様から連絡がありまして、台風の影響で東京着の便が2時間ほど遅れるそうです。',
            english: 'Section Chief, Mr. Yamamoto from ABC Trading just called; due to the typhoon, his flight to Tokyo will be delayed by about 2 hours.',
          },
          {
            speaker: '課長',
            japanese: 'そうか。そうなると、午後2時の打ち合わせには間に合わないね。会議室は4時からに変更できるかな。',
            english: 'I see. In that case, he won’t make the 2 PM meeting. Can we move the conference room to 4 PM?',
          },
          {
            speaker: '部下',
            japanese: '確認しましたが、4時は別の部署が予約していて空いていませんでした。5時なら大丈夫ですが。',
            english: 'I checked, and 4 PM is booked by another department. 5 PM is available, though.',
          },
          {
            speaker: '課長',
            japanese: 'じゃあ、まず山本さんに5時でも構わないか確認のメールを送って。会議室の予約はその後でいいから。資料の印刷は私がやっておくよ。',
            english: 'Then first send Mr. Yamamoto an email confirming whether 5 PM works. You can book the room after that. I’ll print the handouts.',
          },
        ],
        questions: [
          {
            question: 'What will the assistant do FIRST?',
            options: [
              'Send a confirmation email to Mr. Yamamoto about 5 PM',
              'Reserve the conference room for 4 PM',
              'Print the meeting handouts',
              'Cancel the meeting completely',
            ],
            answer: 'Send a confirmation email to Mr. Yamamoto about 5 PM',
            explanation: 'The manager says: まず山本さんに5時でも構わないか確認のメールを送って ("First send Mr. Yamamoto an email...").',
          },
        ],
      },
      {
        kind: 'listening',
        heading: 'N2 Listening 2 · Quick Response & Nuance (即時応答)',
        jlptLevel: 'N2',
        taskType: '即時応答 (Quick Response)',
        scenario: 'Choose the most natural reply to an N2-level workplace remark.',
        script: [
          {
            speaker: '同僚',
            japanese: 'この企画、予算さえ確保できれば、すぐにでも始められるんですけどねえ。',
            english: 'If only we could secure the budget for this project, we could start right away, though...',
          },
        ],
        questions: [
          {
            question: 'What is the most natural response?',
            options: [
              'そうですね、そこが一番の課題ですよね。',
              '予算は昨日もう食べましたよ。',
              '始めなくてもいいことにしましょう。',
              'お名前を問わず、お帰りください。',
            ],
            answer: 'そうですね、そこが一番の課題ですよね。',
            explanation: 'The speaker is expressing a bottleneck ("if only..."). Agreeing that "that’s the biggest hurdle" is natural.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'In JLPT N2 課題理解, when a speaker says まず〜て、その後で〜, which action comes first?',
        audioText: 'まずかくにんのめーるをおくって',
        options: [
          { label: 'The action right after まず', isCorrect: true },
          { label: 'The action after その後で', isCorrect: false },
          { label: 'Whatever the other person did', isCorrect: false },
          { label: 'Neither action', isCorrect: false },
        ],
        gentleTip: 'Listen for sequencing markers like まず (first), その前に (before that), and その後で (after that).',
      },
    ],
  },
  {
    id: 'v5_add_n2_reading_pack',
    partNumber: 5,
    partTitle: 'Volume 5 · Upper-Intermediate N2: Formal Structures & Nuance',
    chapterNumber: 303,
    title: 'JLPT N2 Reading Mastery: Comparative Passages & Info Retrieval',
    subtitle: 'Practice the exact two high-value N2 reading formats: comparing two viewpoints and scanning a formal notice.',
    tag: 'Reading',
    pages: [
      {
        kind: 'comparative_reading',
        heading: 'N2 Comparative Reading · Remote Work vs. Office Collaboration',
        titleA: 'Passage A: The Case for Full Remote Flexibility',
        textA: '通勤時間の削減は、単なる時間節約にとどまらず、社員の精神的な余裕を生む。自宅という落ち着いた環境で集中できる業務に関しては、出社を義務付ける必然性は薄いと言えるだろう。',
        titleB: 'Passage B: Why Casual Office Moments Matter',
        textB: '確かに個人作業は在宅でも進む。しかし、新しいアイデアの多くは、会議の場ではなく、給湯室や廊下での何気ない雑談から生まれるものだ。画面越しのやり取りだけでは、この偶発的な協力関係は築きにくい。',
        questions: [
          {
            question: 'On what point do Passage A and Passage B AGREE?',
            options: [
              'Individual/focused tasks can be handled effectively from home',
              'Everyone should commute to the office five days a week',
              'Online meetings produce more accidental ideas than hallways',
              'Commuting time has no effect on employee stress',
            ],
            answer: 'Individual/focused tasks can be handled effectively from home',
            explanation: 'Passage A says focused tasks don’t require commuting, and Passage B concedes 確かに個人作業は在宅でも進む.',
          },
        ],
      },
      {
        kind: 'info_retrieval',
        heading: 'N2 Info Retrieval · Municipal Library Digital Archive Pass',
        noticeTitle: '市立図書館 デジタル資料利用登録のご案内',
        noticeIntro: '市内在住・在勤・在学の方は、自宅から電子書籍や新聞アーカイブを閲覧できる「デジタル利用券」を申請できます。',
        tableRows: [
          { label: '一般（市内在住）', details: '無料・年間貸出上限なし', note: '本人確認書類が必要' },
          { label: '在勤・在学者（市外在住）', details: '無料・同時貸出3点まで', note: '社員証または学生証が必要' },
          { label: '登録有効期間', details: '発行日から2年間', note: 'オンラインで更新可能' },
        ],
        conditions: [
          '未成年の方は保護者の同意書が必要です。',
          '延滞中の資料がある場合は、返却完了までデジタル貸出を利用できません。',
        ],
        questions: [
          {
            question: 'Kenji lives outside the city, works at a company inside the city, and has no overdue books. What can he do?',
            options: [
              'Apply for free with his company ID and borrow up to 3 digital items at a time',
              'Borrow unlimited digital items using only his driver’s license',
              'Cannot apply because he lives outside the city',
              'Must pay an annual fee to renew after 1 year',
            ],
            answer: 'Apply for free with his company ID and borrow up to 3 digital items at a time',
            explanation: 'As an 在勤者 (works in the city), it is free, up to 3 items at once, with a company ID (社員証).',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'In JLPT N2 Info Retrieval, what should you check FIRST?',
        audioText: 'じょうけんとちゅういがきをかくにんする',
        options: [
          { label: 'The conditions/exceptions (注意・条件) that match the person in the question', isCorrect: true },
          { label: 'Every single word from top to bottom slowly', isCorrect: false },
          { label: 'Only the title of the notice', isCorrect: false },
          { label: 'The last line of the page only', isCorrect: false },
        ],
        gentleTip: 'Always scan the target person’s profile first, then check the table row AND the conditions/exceptions!',
      },
    ],
  },
];
