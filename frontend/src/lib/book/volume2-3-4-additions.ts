import { BookChapter } from './types';

/**
 * Missing essential chapters for Volumes 2 (N5), 3 (N4), and 4 (N3).
 * Every chapter follows the full Explain -> How to Use (progressive examples)
 * -> Real-Life Dialogue -> Watch Out -> Practice arc.
 */

export const VOLUME_2_NEW_CHAPTERS: BookChapter[] = [
  {
    id: 'v2_add_frequency_connectors',
    partNumber: 2,
    partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji',
    chapterNumber: 80,
    title: 'Habits & Flow: Frequency Adverbs (いつも〜ぜんぜん) & Sentence Connectors',
    subtitle: 'Stop speaking in choppy one-liners: express how often you do things and link sentences naturally.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'How to Sound Like a Real Person (Not a Robot)',
        body: [
          'Two things immediately make beginner Japanese sound natural: frequency words (how often) and connectors (how one sentence flows into the next).',
          '1) Frequency Adverbs have a strict positive/negative rule: いつも (always), よく (often), and ときどき (sometimes) pair with POSITIVE verbs. あまり (not much) and ぜんぜん (not at all) MUST pair with NEGATIVE verbs (〜ません / 〜ない)!',
          '2) Sentence Connectors link your thoughts: そして ("and then / moreover"), それから ("after that"), でも ("but" — casual/spoken), しかし ("however" — slightly formal), and だから ("so / therefore").',
        ],
        comparison: {
          leftLabel: 'Positive Team (〜ます)',
          leftText: 'いつも (100%) → よく (75%) → ときどき (40%)',
          rightLabel: 'Negative Team (〜ません)',
          rightText: 'あまり (15%, not really) → ぜんぜん (0%, never)',
        },
        takeaway: 'Never say ぜんぜん たべます ❌. Always pair あまり and ぜんぜん with a negative verb: ぜんぜん たべません ⭕.',
      },
      {
        kind: 'builder',
        heading: 'How to Use Frequency & Connectors (Simple → Connected)',
        formula: '[Frequency Adverb] + [Verb]  |  [Sentence 1]。それから / でも / だから、[Sentence 2]。',
        formulaMeaning: 'Place frequency adverbs before the verb, and connectors at the start of the next sentence.',
        whyItWorks: 'Linking two short N5 sentences with それから or でも doubles your fluency overnight.',
        examples: [
          {
            japanese: 'わたしは いつも あさ コーヒーを のみます。',
            romaji: 'watashi wa itsumo asa koohii wo nomimasu.',
            english: 'I always drink coffee in the morning.',
            breakdown: 'いつも (always) + positive verb のみます.',
          },
          {
            japanese: 'きのうは あまり ねませんでした。',
            romaji: 'kinou wa amari nemasen deshita.',
            english: 'I didn’t sleep much yesterday.',
            breakdown: 'あまり MUST pair with negative past ねませんでした.',
          },
          {
            japanese: 'にほんごが ぜんぜん わかりません。',
            romaji: 'nihongo ga zenzen wakarimasen.',
            english: 'I don’t understand Japanese at all.',
            breakdown: 'ぜんぜん + negative verb わかりません.',
          },
          {
            japanese: 'あさごはんを たべます。それから、がっこうへ いきます。',
            romaji: 'asagohan wo tabemasu. Sorekara, gakkou e ikimasu.',
            english: 'I eat breakfast. After that, I go to school.',
            breakdown: 'それから ("after that") shows chronological order.',
          },
          {
            japanese: 'きょうは あめです。だから、いえで ほんを よみます。',
            romaji: 'kyou wa ame desu. Dakara, ie de hon wo yomimasu.',
            english: 'It’s raining today. So, I will read a book at home.',
            breakdown: 'だから ("so / therefore") connects cause to result.',
          },
          {
            japanese: 'このレストランは たかいです。でも、とても おいしいです。',
            romaji: 'kono resutoran wa takai desu. Demo, totemo oishii desu.',
            english: 'This restaurant is expensive. But it’s very delicious.',
            breakdown: 'でも ("but") flips the expectation.',
          },
        ],
      },
      {
        kind: 'dialogue',
        heading: 'Real-Life Scene · Weekend Habits',
        setting: 'Ken and Yui chat about their Sunday routines.',
        lines: [
          {
            speaker: 'ユイ',
            japanese: 'ケンさんは にちようび、いつも なにを しますか。',
            romaji: 'Ken-san wa nichiyoubi, itsumo nani wo shimasu ka.',
            english: 'Ken, what do you always do on Sundays?',
          },
          {
            speaker: 'ケン',
            japanese: 'よく カフェで べんきょうします。それから、ともだちと ランチを たべます。',
            romaji: 'Yoku kafe de benkyou shimasu. Sorekara, tomodachi to ranchi wo tabemasu.',
            english: 'I often study at a café. After that, I eat lunch with friends.',
          },
          {
            speaker: 'ユイ',
            japanese: 'いいですね！わたしは あまり そとに でません。',
            romaji: 'Ii desu ne! Watashi wa amari soto ni demasen.',
            english: 'Nice! I don’t go out much.',
          },
          {
            speaker: 'ケン',
            japanese: 'そうですか。でも、いえで ゆっくり やすむのも いいですよ。',
            romaji: 'Sou desu ka. Demo, ie de yukkuri yasumu no mo ii desu yo.',
            english: 'Really? Still, relaxing at home is nice too!',
          },
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · Pair the Adverb & Connector',
        instructions: 'Choose the word that fits both the grammar and the meaning.',
        exercises: [
          {
            prompt: 'Complete with "not at all" (+ negative verb):',
            sentenceWithBlank: 'わたしは おさけを [ _ ] のみません。',
            options: ['ぜんぜん', 'いつも', 'よく', 'ときどき'],
            answer: 'ぜんぜん',
            explanation: 'のみません is negative, so it pairs with ぜんぜん (not at all) or あまり.',
          },
          {
            prompt: 'Link two events in time ("After that, I went home"):',
            sentenceWithBlank: 'えいがを みました。[ _ ]、うちへ かえりました。',
            options: ['それから', 'でも', 'ぜんぜん', 'あまり'],
            answer: 'それから',
            explanation: 'それから means "after that / and then".',
          },
          {
            prompt: 'Connect cause and result ("It’s cold, so I’ll wear a coat"):',
            sentenceWithBlank: 'きょうは さむいです。[ _ ]、コートを きます。',
            options: ['だから', 'でも', 'ときどき', 'しかし'],
            answer: 'だから',
            explanation: 'だから means "so / therefore".',
          },
          {
            prompt: 'Complete with "not very often" (+ negative verb):',
            sentenceWithBlank: 'いそがしいですから、テレビを [ _ ] みません。',
            options: ['あまり', 'いつも', 'よく', 'とても'],
            answer: 'あまり',
            explanation: 'あまり + negative verb = "not very often / not much".',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which adverb MUST be followed by a negative verb (〜ません / 〜ない)?',
        audioText: 'あまり',
        options: [
          { label: 'あまり (not very / not much)', isCorrect: true },
          { label: 'よく (often)', isCorrect: false },
          { label: 'ときどき (sometimes)', isCorrect: false },
          { label: 'いつも (always)', isCorrect: false },
        ],
        gentleTip: 'あまり and ぜんぜん always need a negative verb at the end!',
      },
    ],
  },
];

export const VOLUME_3_NEW_CHAPTERS: BookChapter[] = [
  {
    id: 'v3_add_permission_prohibition',
    partNumber: 3,
    partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan',
    chapterNumber: 175,
    title: 'Permission, Rules & No-Need: 〜てもいい・〜てはいけない・〜なくてもいい',
    subtitle: 'Ask politely if something is okay, state clear rules, and reassure someone they don’t have to do something.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'The 3-Way て-Form Ruleset',
        body: [
          'In daily life in Japan, you constantly need to ask "May I...?", understand "You must not...", and know "You don’t have to...". All three are built cleanly from the て-form or ない-form.',
          '1) [Verb て] + も いい です (か) = "You may..." / "Is it okay if I...?" Literally: "Even if I do X, it is good."',
          '2) [Verb て] + は いけません = "You must not..." (used for signs, rules, and warnings; casual spoken form: 〜ちゃだめ).',
          '3) [Verb ない-stem] + なくても いい です = "You don’t have to..." (removes obligation—very useful when reassuring guests or friends!).',
        ],
        comparison: {
          leftLabel: 'Prohibition: 〜てはいけません',
          leftText: 'You MUST NOT do it: ここで たばこを すっては いけません。',
          rightLabel: 'No Obligation: 〜なくてもいいです',
          rightText: 'You DON’T HAVE TO do it: あしたは こなくても いいです。',
        },
        takeaway: 'Remember: 〜なくてもいい means "you don’t have to" (optional), NOT "you must not" (〜てはいけません)!',
      },
      {
        kind: 'builder',
        heading: 'How to Build & Use All 3 Patterns',
        formula: 'V-て + もいいです(か)  |  V-て + はいけません  |  V-ない(drop い) + くてもいいです',
        formulaMeaning: 'May I do X? / Must not do X / Don’t have to do X.',
        whyItWorks: 'Once you know the て-form and ない-form, these three patterns plug right in with zero irregular exceptions.',
        examples: [
          {
            japanese: 'ここで しゃしんを とっても いいですか。',
            romaji: 'koko de shashin wo totte mo ii desu ka.',
            english: 'May I take photos here?',
            breakdown: 'とる → とって + もいいですか.',
          },
          {
            japanese: 'びじゅつかんで しゃしんを とっては いけません。',
            romaji: 'bijutsukan de shashin wo totte wa ikemasen.',
            english: 'You must not take photos in the museum.',
            breakdown: 'とって + は いけません (strict rule).',
          },
          {
            japanese: 'くつを ぬがなくても いいですよ。',
            romaji: 'kutsu wo nuganakute mo ii desu yo.',
            english: 'You don’t have to take off your shoes.',
            breakdown: 'ぬがない → ぬがなくて + もいいですよ.',
          },
          {
            japanese: 'あしたは やすみですから、はやく おきなくても いいです。',
            romaji: 'ashita wa yasumi desu kara, hayaku okinakute mo ii desu.',
            english: 'Since tomorrow is a holiday, you don’t have to wake up early.',
            breakdown: 'おきる → おきない → おきなくて + もいいです.',
          },
          {
            japanese: 'すみません、この ペンを すこし かりても いいですか。',
            romaji: 'sumimasen, kono pen wo sukoshi karite mo ii desu ka.',
            english: 'Excuse me, may I borrow this pen for a moment?',
            breakdown: 'かりる → かりて + もいいですか.',
          },
        ],
      },
      {
        kind: 'dialogue',
        heading: 'Real-Life Scene · Visiting a Japanese Temple & Host Home',
        setting: 'A guide explains the rules at a historic temple.',
        lines: [
          {
            speaker: 'ガイド',
            japanese: 'みなさん、おてらの なかでは くつを ぬいで ください。',
            romaji: 'Minasan, otera no naka de wa kutsu wo nuide kudasai.',
            english: 'Everyone, please take off your shoes inside the temple.',
          },
          {
            speaker: 'ケン',
            japanese: 'すみません、にわで しゃしんを とっても いいですか。',
            romaji: 'Sumimasen, niwa de shashin wo totte mo ii desu ka.',
            english: 'Excuse me, may we take photos in the garden?',
          },
          {
            speaker: 'ガイド',
            japanese: 'はい、にわでは とっても いいです。でも、ほんどうの なかでは とっては いけません。',
            romaji: 'Hai, niwa de wa totte mo ii desu. Demo, hondou no naka de wa totte wa ikemasen.',
            english: 'Yes, you may in the garden. However, you must not take photos inside the main hall.',
          },
          {
            speaker: 'ケン',
            japanese: 'わかりました。にもつは ここに おいても いいですか。',
            romaji: 'Wakarimashita. Nimotsu wa koko ni oite mo ii desu ka.',
            english: 'Understood. May I leave my bag here?',
          },
          {
            speaker: 'ガイド',
            japanese: 'ええ、だいじょうぶですよ。ロッカーは つかわなくても いいです。',
            romaji: 'Ee, daijoubu desu yo. Rokkaa wa tsukawanakute mo ii desu.',
            english: 'Yes, that’s fine. You don’t need to use a locker.',
          },
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · Rules vs. Reassurance',
        instructions: 'Select the pattern that matches the intended meaning.',
        exercises: [
          {
            prompt: 'Reassure a friend: "You don’t have to bring anything."',
            sentenceWithBlank: 'なにも [ _ ] いいですよ。',
            options: ['もってこなくても', 'もってきても', 'もってきては', 'もってこないで'],
            answer: 'もってこなくても',
            explanation: 'もってくる → もってこない → もってこなくてもいい = "you don’t have to bring".',
          },
          {
            prompt: 'State a rule: "You must not enter this room."',
            sentenceWithBlank: 'この へやに [ _ ] いけません。',
            options: ['はいっては', 'はいっても', 'はいらなくても', 'はいると'],
            answer: 'はいっては',
            explanation: '〜てはいけません = "must not".',
          },
          {
            prompt: 'Ask permission: "May I sit here?"',
            sentenceWithBlank: 'ここに [ _ ] いいですか。',
            options: ['すわっても', 'すわっては', 'すわらなくても', 'すわらないで'],
            answer: 'すわっても',
            explanation: '〜てもいいですか = "May I...?"',
          },
          {
            prompt: 'Reassure a coworker: "You don’t have to reply today."',
            sentenceWithBlank: 'きょうは へんじを [ _ ] いいです。',
            options: ['しなくても', 'しても', 'しては', 'しなければ'],
            answer: 'しなくても',
            explanation: 'する → しない → しなくてもいい = "don’t have to do".',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'What does あしたは こなくても いいです mean?',
        audioText: 'あしたはこなくてもいいです',
        options: [
          { label: 'You don’t have to come tomorrow.', isCorrect: true },
          { label: 'You must not come tomorrow.', isCorrect: false },
          { label: 'You must come tomorrow.', isCorrect: false },
          { label: 'May I come tomorrow?', isCorrect: false },
        ],
        gentleTip: '〜なくてもいい = no obligation ("don’t have to").',
      },
    ],
  },
  {
    id: 'v3_add_polite_bridge',
    partNumber: 3,
    partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan',
    chapterNumber: 189,
    title: 'Polite Bridge to Keigo: 〜ていただけますか・お〜になる・〜てくださる',
    subtitle: 'Upgrade N4 favors into warm, respectful Japanese before tackling full N3 Keigo.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Why You Need a Bridge Before N3 Keigo',
        body: [
          'Jumping straight from casual 〜てくれる into full business Keigo can feel overwhelming. Fortunately, Japanese has a gentle "Polite Everyday" layer you already hear in shops, clinics, and offices.',
          '1) 〜ていただけますか ("Could you kindly...?") is the polite upgrade to 〜てもらえますか. Use it with teachers, bosses, hotel staff, or strangers.',
          '2) お + [Verb ます-stem] + になる is the clean, regular way to show respect to someone else’s action (e.g., 先生はもうお帰りになりました = "The teacher has already gone home").',
          '3) 〜てくださる is the respectful upgrade to 〜てくれる ("Someone kindly did X for me").',
        ],
        comparison: {
          leftLabel: 'Standard Polite (N5–N4)',
          leftText: 'すみません、おしえて もらえますか。',
          rightLabel: 'Respectful Bridge (N4→N3)',
          rightText: 'すみません、おしえて いただけますか。',
        },
        takeaway: 'Swapping もらえますか → いただけますか instantly makes your requests sound mature and respectful.',
      },
      {
        kind: 'builder',
        heading: 'How to Upgrade Your Requests & Descriptions',
        formula: 'V-て + いただけますか  |  お + V-ますstem + になります  |  V-て + くださいます',
        formulaMeaning: 'Could you kindly...? / Someone respected did... / Someone kindly did for me.',
        whyItWorks: 'These three formulas cover 80% of polite interactions without memorizing irregular Keigo verbs yet.',
        examples: [
          {
            japanese: 'もう少し ゆっくり 話して いただけますか。',
            romaji: 'mou sukoshi yukkuri hanashite itadakemasu ka.',
            english: 'Could you please speak a little more slowly?',
            breakdown: '話して + いただけますか (much softer than 話してください).',
          },
          {
            japanese: 'こちらに お名前を 書いて いただけますか。',
            romaji: 'kochira ni onamae wo kaite itadakemasu ka.',
            english: 'Could you please write your name here?',
            breakdown: 'お名前 (polite "your name") + 書いていただけますか.',
          },
          {
            japanese: '先生は もう お帰りに なりました。',
            romaji: 'sensei wa mou okaeri ni narimashita.',
            english: 'The teacher has already gone home.',
            breakdown: '帰ります → お帰り + になりました.',
          },
          {
            japanese: '社長は 今、新聞を お読みに なっています。',
            romaji: 'shachou wa ima, shinbun wo oyomi ni natte imasu.',
            english: 'The company president is reading the newspaper now.',
            breakdown: '読みます → お読み + になっています.',
          },
          {
            japanese: '部長が 駅まで 送って くださいました。',
            romaji: 'buchou ga eki made okutte kudasaimashita.',
            english: 'The department manager kindly drove/saw me to the station.',
            breakdown: '送って + くださいました (respectful past of てくれる).',
          },
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · Stepping Up Your Politeness',
        instructions: 'Choose the respectful bridge form.',
        exercises: [
          {
            prompt: 'Ask a hotel receptionist politely to check your reservation:',
            sentenceWithBlank: '予約を 確認して [ _ ] か。',
            options: ['いただけます', 'くれます', 'あげます', 'なります'],
            answer: 'いただけます',
            explanation: '〜ていただけますか is the polite way to ask someone to do something for you.',
          },
          {
            prompt: 'Say respectfully that the professor has arrived:',
            sentenceWithBlank: '先生が [ _ ] に なりました。',
            options: ['お着き', '着く', '着いて', '着きます'],
            answer: 'お着き',
            explanation: 'お + ます-stem (着き) + になる.',
          },
          {
            prompt: 'Say that your teacher kindly checked your essay:',
            sentenceWithBlank: '先生が 作文を 直して [ _ ]。',
            options: ['くださいました', 'あげました', 'もらいました', 'なりました'],
            answer: 'くださいました',
            explanation: 'When a superior does something for you, use 〜てくださる (くださいました).',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which is the politest way to ask a stranger to take your photo?',
        audioText: 'しゃしんをとっていただけますか',
        options: [
          { label: '写真を 撮って いただけますか。', isCorrect: true },
          { label: '写真を 撮って あげますか。', isCorrect: false },
          { label: '写真を 撮りに なりますか。', isCorrect: false },
          { label: '写真を 撮れ。', isCorrect: false },
        ],
        gentleTip: '〜ていただけますか = "Could you kindly do X for me?"',
      },
    ],
  },
];

export const VOLUME_4_NEW_CHAPTERS: BookChapter[] = [
  {
    id: 'v4_add_conversational_flow',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace',
    chapterNumber: 263,
    title: 'Real Spoken Japanese: Natural Fillers & Topic Pivots (実は・というか・やっぱり・ちなみに)',
    subtitle: 'Sound genuinely fluent in conversation by mastering the glue words natives use in every chat.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Why Textbook Japanese Sounds Stiff (And How to Fix It)',
        body: [
          'Even after learning N4/N3 grammar, learners often sound stiff because they jump straight from sentence to sentence without conversational cushions. Native speakers constantly use short discourse markers to signal *how* their next sentence connects.',
          '• 実は (じつは): "Actually / To be honest..." — softens a confession, surprise, or correction.',
          '• というか: "Or rather / I mean..." — lets you rephrase mid-thought naturally.',
          '• やっぱり / やはり: "As expected / After all / On second thought..." — expresses a hunch confirmed or changing your mind.',
          '• ちなみに: "By the way / Incidentally..." — adds a helpful side note without derailing the topic.',
          '• そういえば: "Speaking of which / That reminds me..." — pivots smoothly from something just mentioned.',
        ],
        comparison: {
          leftLabel: 'ちなみに (By the way - Side Note)',
          leftText: 'Adds extra info on the SAME topic: ちなみに、明日は休みです。',
          rightLabel: 'そういえば (That reminds me - Pivot)',
          rightText: 'Jumps to a NEW related memory: そういえば、田中さん元気かな。',
        },
        takeaway: 'Using 実は or ちなみに at the start of a sentence buys you thinking time AND makes your Japanese sound effortless.',
      },
      {
        kind: 'builder',
        heading: 'How to Use Conversational Glue Words',
        formula: '[Filler / Pivot] 、[Main Sentence]',
        formulaMeaning: 'Drop these at the start of your sentence to set the tone before you speak.',
        whyItWorks: 'Listeners immediately know whether you are adding a side note, correcting yourself, or sharing a secret.',
        examples: [
          {
            japanese: '実は、来月から東京に引っ越すことになったんです。',
            romaji: 'jitsu wa, raigetsu kara Tokyo ni hikkosu koto ni natta n desu.',
            english: 'Actually, it’s been decided that I’m moving to Tokyo next month.',
            breakdown: '実は signals surprising or personal news.',
          },
          {
            japanese: '忙しかったというか、全然寝る時間がありませんでした。',
            romaji: 'isogashikatta to iu ka, zenzen neru jikan ga arimasen deshita.',
            english: 'I was busy—or rather, I had no time to sleep at all.',
            breakdown: 'というか lets you refine or upgrade your first description.',
          },
          {
            japanese: 'いろいろ考えたけど、やっぱり日本へ行くことにしました。',
            romaji: 'iroiro kangaeta kedo, yappari Nihon e iku koto ni shimashita.',
            english: 'I thought about various options, and after all, I decided to go to Japan.',
            breakdown: 'やっぱり shows you came back to your true/expected choice.',
          },
          {
            japanese: 'このカフェ、コーヒーがおいしいですよ。ちなみに、ケーキもおすすめです。',
            romaji: 'kono kafe, koohii ga oishii desu yo. Chinami ni, keeki mo osusume desu.',
            english: 'The coffee at this café is delicious. By the way, I recommend the cake too.',
            breakdown: 'ちなみに adds a bonus detail on the same topic.',
          },
          {
            japanese: 'そういえば、先週貸した本、もう読み終わりましたか。',
            romaji: 'sou ieba, senshuu kashita hon, mou yomiowarimashita ka.',
            english: 'Speaking of which, have you finished reading the book I lent you last week?',
            breakdown: 'そういえば brings up something you just remembered.',
          },
        ],
      },
      {
        kind: 'dialogue',
        heading: 'Real-Life Scene · Catching Up Over Lunch',
        setting: 'Two coworkers catch up in the breakroom.',
        lines: [
          {
            speaker: 'アヤ',
            japanese: '最近、週末は何をしてるんですか。',
            romaji: 'Saikin, shuumatsu wa nani wo shiteru n desu ka.',
            english: 'What have you been doing on weekends lately?',
          },
          {
            speaker: 'レン',
            japanese: '実は、先月からギターを習い始めたんです。難しいというか、指が痛くて…。',
            romaji: 'Jitsu wa, sengetsu kara gitaa wo naraihajimeta n desu. Muzukashii to iu ka, yubi ga itakute...',
            english: 'Actually, I started taking guitar lessons last month. It’s hard—or rather, my fingers hurt...',
          },
          {
            speaker: 'アヤ',
            japanese: 'へえ、すごい！そういえば、私も昔ピアノを習っていましたよ。',
            romaji: 'Hee, sugoi! Sou ieba, watashi mo mukashi piano wo naratte imashita yo.',
            english: 'Whoa, nice! That reminds me, I used to take piano lessons too.',
          },
          {
            speaker: 'レン',
            japanese: '本当ですか？ちなみに、来週の金曜日に小さなライブを見に行くんですけど、一緒に行きませんか。',
            romaji: 'Hontou desu ka? Chinami ni, raishuu no kinyoubi ni chiisana raibu wo mi ni iku n desu kedo, issho ni ikimasen ka.',
            english: 'Really? By the way, I’m going to see a small live show next Friday—would you like to come?',
          },
          {
            speaker: 'アヤ',
            japanese: 'わあ、行きたいです！やっぱり音楽っていいですよね。',
            romaji: 'Waa, ikitai desu! Yappari ongaku tte ii desu yo ne.',
            english: 'Ooh, I’d love to! Music really is the best, isn’t it.',
          },
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · Pick the Natural Conversational Marker',
        instructions: 'Choose the marker that fits the speaker’s flow.',
        exercises: [
          {
            prompt: 'You want to add a helpful side note about parking:',
            sentenceWithBlank: '駅前のレストランにしました。[ _ ]、駐車場もありますよ。',
            options: ['ちなみに', '実は', 'というか', 'だから'],
            answer: 'ちなみに',
            explanation: 'ちなみに introduces a useful bonus detail on the current topic.',
          },
          {
            prompt: 'You want to softly reveal a truth ("Actually, I’ve never been to Kyoto"):',
            sentenceWithBlank: '[ _ ]、京都にはまだ行ったことがないんです。',
            options: ['実は', 'ちなみに', 'そういえば', 'それでは'],
            answer: '実は',
            explanation: '実は = "Actually / To tell the truth...".',
          },
          {
            prompt: 'You just remembered to ask about tomorrow’s meeting:',
            sentenceWithBlank: '[ _ ]、明日の会議は何時からでしたっけ。',
            options: ['そういえば', 'ちなみに', 'やっぱり', 'なぜか'],
            answer: 'そういえば',
            explanation: 'そういえば = "Speaking of which / That reminds me...".',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which phrase means "Actually / To be honest..." when sharing surprising or personal info?',
        audioText: 'じつは',
        options: [
          { label: '実は (jitsu wa)', isCorrect: true },
          { label: 'ちなみに (chinami ni)', isCorrect: false },
          { label: 'そういえば (sou ieba)', isCorrect: false },
          { label: 'やっぱり (yappari)', isCorrect: false },
        ],
        gentleTip: '実は = "Actually"; ちなみに = "By the way"; そういえば = "That reminds me".',
      },
    ],
  },
];
