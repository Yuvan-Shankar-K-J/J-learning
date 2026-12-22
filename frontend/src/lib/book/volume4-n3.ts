import { BookChapter, BookPage } from './types';

function makeN3Lesson(
  chapterNumber: number,
  id: string,
  title: string,
  subtitle: string,
  tag: BookChapter['tag'],
  conceptBody: string[],
  takeaway: string,
  formula: string,
  formulaMeaning: string,
  whyItWorks: string,
  examples: Array<{ japanese: string; romaji: string; english: string; breakdown: string }>,
  exercises: Array<{ prompt: string; sentenceWithBlank: string; options: string[]; answer: string; explanation: string }>,
  extraPages: BookPage[] = []
): BookChapter {
  const firstDrill = exercises[0];
  return {
    id,
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber,
    title,
    subtitle,
    tag,
    pages: [
      {
        kind: 'concept',
        heading: `The Simple Idea: ${title.split(':')[0]}`,
        body: conceptBody,
        takeaway,
      },
      { kind: 'builder', heading: title, formula, formulaMeaning, whyItWorks, examples },
      ...extraPages,
      {
        kind: 'workbook_fill',
        heading: 'Chapter Workbook · Practice Drills',
        instructions: 'Choose the natural N3 expression.',
        exercises,
      },
    ],
    quickCheck: [
      {
        prompt: firstDrill.prompt,
        audioText: examples[0]?.japanese || firstDrill.answer,
        options: firstDrill.options.map((o) => ({ label: o, isCorrect: o === firstDrill.answer })),
        gentleTip: firstDrill.explanation,
      },
    ],
  };
}

export const VOLUME_4_N3: BookChapter[] = [
  makeN3Lesson(61, 'v4_l61_keigo_sonkeigo', 'Keigo 1: Respectful Language (尊敬語 Sonkeigo)',
    'Elevate the other person’s actions politely in shops, offices, and formal situations.', 'Verbs',
    [
      'Keigo sounds intimidating until you see its simple golden rule: it is just a polite spotlight.',
      'Respectful Language (Sonkeigo) lifts the OTHER person’s actions up—like rolling out a red carpet for a customer, teacher, or boss. You NEVER use these special elevated verbs for yourself!',
    ],
    'Never use Sonkeigo for your own actions—only for customers, elders, or superiors.',
    'いらっしゃる (be/go/come) · おっしゃる (say) · めしあがる (eat/drink) · お[Stem]になる',
    'Respectful equivalents for another person’s actions',
    'For regular verbs, wrap お + ます-stem + になる (帰る → お帰りになる) to make any action respectful.',
    [
      { japanese: '社長はもうお帰りになりました。', romaji: 'Shachou wa mou okaeri ni narimashita.', english: 'The company president has already gone home.', breakdown: 'お + 帰り + になる.' },
      { japanese: 'どうぞ、めしあがってください。', romaji: 'Douzo, meshiagatte kudasai.', english: 'Please go ahead and eat/drink.', breakdown: 'めしあがる = respectful 食べる/飲む.' },
    ],
    [
      {
        prompt: 'Respectful verb for "what someone says":',
        sentenceWithBlank: '先生はそう [ _ ]。',
        options: ['おっしゃいました', 'もうしました'],
        answer: 'おっしゃいました',
        explanation: 'おっしゃる = respectful (for others); もうす = humble (for yourself).',
      },
    ]
  ),
  makeN3Lesson(62, 'v4_l62_keigo_kenjougo', 'Keigo 2: Humble Language (謙譲語 Kenjougo)',
    'Lower your own actions politely in business, phone calls, and customer service.', 'Verbs',
    [
      'If Sonkeigo lifts the other person UP, Humble Language (Kenjougo) gently bows YOUR OWN actions DOWN out of respect.',
      'Use humble verbs (まいる go/come, いたす do, もうす say/be named) ONLY when talking about what YOU (or your own company/family) are doing toward someone respected.',
    ],
    'Kenjougo is ONLY used for your own actions toward someone respected.',
    'まいる (go/come) · いたす (do) · もうす (say/be named) · お[Stem]する',
    'Humble equivalents for your own actions',
    'Wrap お + ます-stem + する when offering help: お持ちしましょうか ("Shall I carry that for you?").',
    [
      { japanese: '田中と申します。よろしくお願いいたします。', romaji: 'Tanaka to moushimasu. Yoroshiku onegai itashimasu.', english: 'My name is Tanaka. Pleased to meet you.', breakdown: '申す (humble 言う) · いたす (humble する).' },
      { japanese: 'お荷物をお持ちしましょうか。', romaji: 'Onimotsu o omochi shimashou ka?', english: 'Shall I carry your luggage?', breakdown: 'お + 持ち + する = humble offer.' },
    ],
    [
      {
        prompt: 'Humble way to say "I will go / come right away":',
        sentenceWithBlank: 'すぐ [ _ ]。',
        options: ['まいります', 'いらっしゃいます'],
        answer: 'まいります',
        explanation: 'まいる = humble (yourself); いらっしゃる = respectful (others).',
      },
    ]
  ),
  makeN3Lesson(63, 'v4_l63_keigo_requests', 'Keigo 3: Ultra-Polite Requests & Cushion Phrases',
    'Soften requests naturally using お手数ですが and 恐れ入りますが.', 'Grammar',
    [
      'In Japanese, asking someone to do work directly—even with ください—can feel sudden. Imagine putting a soft pillow in front of your request so it lands gently!',
      'Those "cushion phrases" (クッション言葉) apologize briefly for the trouble ("I’m terribly sorry for the bother, but...") right before you ask.',
    ],
    'Cushion phrases prepare the listener kindly before you ask for a favor.',
    '恐れ入りますが〜 · お手数ですが〜 · 〜ていただけますか',
    'Excuse me, but ~ · Could you kindly ~?',
    'Pair a cushion phrase with 〜ていただけますか ("Could you kindly ~?") for polished business Japanese.',
    [
      { japanese: '恐れ入りますが、もう一度おっしゃっていただけますか。', romaji: 'Osoreirimasu ga, mou ichido osshatte itadakemasu ka?', english: 'I’m terribly sorry, could you say that once more?', breakdown: '恐れ入りますが + ていただけますか.' },
      { japanese: 'お手数ですが、こちらにご記入ください。', romaji: 'Otesuu desu ga, kochira ni gokinyuu kudasai.', english: 'Sorry for the trouble, please fill this out here.', breakdown: 'お手数ですが = sorry to trouble you.' },
    ],
    [
      {
        prompt: 'Polite cushion before asking someone to fill out a form:',
        sentenceWithBlank: '[ _ ]、こちらにご記入ください。',
        options: ['お手数ですが', 'お元気ですが'],
        answer: 'お手数ですが',
        explanation: 'お手数ですが = "Sorry for the trouble, but...".',
      },
    ]
  ),
  makeN3Lesson(64, 'v4_l64_souda_appearance', 'Visual Impressions: 〜そうだ ("Looks Like")',
    'Describe how something looks at first glance—before you even touch or taste it.', 'Grammar',
    [
      'You walk past a bakery window and see a shiny strawberry cake. You haven’t eaten it yet, so you say "That looks delicious!" In Japanese, just drop い/な/ます and attach そうだ.',
      'Watch the two famous irregulars: いい ("good") becomes よさそう (NOT いそう!), and ない ("none") becomes なさそう.',
    ],
    'Drop い / な / ます + そうだ = "looks like ~ / seems about to ~".',
    '[Verb ます-stem / Adj (drop い/な)] + そうだ (いい → よさそうだ)',
    'looks like ~ / seems about to ~',
    'With verbs, stem + そうだ means "looks like it is ABOUT TO happen right now" (今にも雨が降りそうです = looks about to rain any second!).',
    [
      { japanese: 'このケーキはとてもおいしそうですね。', romaji: 'Kono keeki wa totemo oishisou desu ne.', english: 'This cake looks delicious!', breakdown: 'おいしい (drop い) + そう.' },
      { japanese: '今にも雨が降りそうです。', romaji: 'Ima ni mo ame ga furisou desu.', english: 'It looks like it’s about to rain any moment.', breakdown: '降る (stem: 降り) + そう.' },
    ],
    [
      {
        prompt: '"Looks good" (from いい):',
        sentenceWithBlank: '[ _ ] ですね。',
        options: ['よさそう', 'いそう'],
        answer: 'よさそう',
        explanation: 'いい + そうだ = よさそうだ.',
      },
    ]
  ),
  makeN3Lesson(65, 'v4_l65_souda_hearsay', 'Hearsay & Rumors: 〜そうだ ("I Heard") & 〜らしい',
    'Report news you heard on TV, read online, or heard from a friend.', 'Grammar',
    [
      'Careful! The exact same word そうだ changes meaning completely depending on WHAT you attach it to:',
      '• Attach そうだ to a stem (おいしそう) = "It LOOKS delicious" (your own eyes).',
      '• Attach そうだ to a full plain sentence (おいしいそうだ) = "I HEARD it is delicious" (someone told you!).',
    ],
    'Stem + そうだ = looks like (eyes); Plain sentence + そうだ = I heard (ears).',
    '[Plain Sentence] + そうだ (I heard) · [Plain] + らしい (seems/heard)',
    'I heard that ~ · It seems that ~',
    '〜らしい also expresses rumors or things typical of someone (子どもらしい = childlike).',
    [
      { japanese: '天気予報によると、あしたは寒いそうです。', romaji: 'Tenki yohou ni yoru to, ashita wa samui sou desu.', english: 'According to the forecast, it will be cold tomorrow.', breakdown: '寒い (plain) + そうです.' },
      { japanese: '新しいカフェができるらしいですよ。', romaji: 'Atarashii kafe ga dekiru rashii desu yo.', english: 'I hear a new cafe is opening.', breakdown: 'できる + らしい.' },
    ],
    [
      {
        prompt: 'How do you say "I heard this ramen is delicious"?',
        sentenceWithBlank: 'このラーメンはおいしい [ _ ]。',
        options: ['そうです', 'そうですか'],
        answer: 'そうです',
        explanation: 'Plain form + そうです = hearsay ("I heard").',
      },
    ]
  ),
  makeN3Lesson(66, 'v4_l66_youda_mitaida', 'Deduction & Metaphor: 〜ようだ・〜みたいだ',
    'Say "it seems like ~" from clues around you, or "just like a dream!"', 'Grammar',
    [
      'When you put on your detective hat—you see people walking in with wet umbrellas and deduce "It seems like it’s raining outside"—use 〜ようだ (formal/written) or 〜みたいだ (everyday spoken).',
      'Both also work as fun comparisons: 夢みたい! ("It’s just like a dream!").',
    ],
    '〜みたいだ is the natural everyday spoken cousin of 〜ようだ.',
    '[Plain] + ようだ (formal) · [Plain] + みたいだ (spoken)',
    'seems like ~ / just like ~',
    'Before a noun, みたい attaches without の (夢みたい); ようだ requires の after nouns (夢のようだ).',
    [
      { japanese: '外は暗いから、雨が降っているようです。', romaji: 'Soto wa kurai kara, ame ga futte iru you desu.', english: 'Since it’s dark outside, it seems to be raining.', breakdown: '降っている + ようです.' },
      { japanese: 'まるで夢みたいです！', romaji: 'Marude yume mitai desu!', english: 'It’s just like a dream!', breakdown: '夢 + みたい.' },
    ],
    [
      {
        prompt: 'Natural spoken equivalent of 〜ようです:',
        sentenceWithBlank: 'だれもいない [ _ ] です。',
        options: ['みたい', 'そう'],
        answer: 'みたい',
        explanation: '〜みたいだ is the spoken form of 〜ようだ.',
      },
    ]
  ),
  makeN3Lesson(67, 'v4_l67_kamoshirenai_hazu', 'Possibility & Expectation: 〜かもしれない・〜はずだ',
    'Express "maybe" (~50% sure) vs. "supposed to / bound to" (~90% sure).', 'Grammar',
    [
      '• 〜かもしれない (often shortened to 〜かも in casual chat) means "maybe / might"—there’s a 50/50 chance.',
      '• 〜はずだ means "is supposed to / should be"—you have solid logic or a schedule backing you up ("Her flight landed an hour ago, so she should be at the hotel by now").',
    ],
    'Drop だ before かもしれない (雨かもしれない), but use の/な before はずだ (雨のはずだ).',
    '[Plain] + かもしれない (maybe) · [Plain] + はずだ (supposed to)',
    'might ~ · supposed to ~',
    'Never use 〜はずだ for wild guesses with no evidence.',
    [
      { japanese: '電車が遅れるかもしれません。', romaji: 'Densha ga okureru kamoshiremasen.', english: 'The train might be delayed.', breakdown: '遅れる + かもしれません.' },
      { japanese: '彼はもう着いているはずです。', romaji: 'Kare wa mou tsuite iru hazu desu.', english: 'He should have arrived by now.', breakdown: '着いている + はずです.' },
    ],
    [
      {
        prompt: '"She is supposed to be at the office today."',
        sentenceWithBlank: '彼女は今日、会社にいる [ _ ] です。',
        options: ['はず', 'かも'],
        answer: 'はず',
        explanation: '〜はずです = expected / supposed to.',
      },
    ]
  ),
  makeN3Lesson(68, 'v4_l68_noni_vs_temo', 'Unexpected Contrast: 〜のに (Facts) vs. 〜ても (Even If)',
    'Express surprise or frustration ("Even though I took medicine...") without mixing up real facts vs. "even ifs".', 'Grammar',
    [
      '• 〜のに ("even though") is ONLY used for REAL FACTS that already happened, usually carrying a sigh of surprise or frustration ("Even though I studied all night, I failed!").',
      '• 〜ても ("even if") works for BOTH imaginary "even ifs" ("Even if it rains tomorrow, I’ll go") and real facts.',
    ],
    'Use 〜のに for surprising real facts; use 〜ても for "even if" hypotheticals.',
    '[Plain (Noun/な-Adj + な)] + のに (fact) · [て] + も (even if / even though)',
    'even though (fact) · even if / even though',
    'Never end a 〜のに sentence with a command or request—use 〜ても or 〜けれど instead!',
    [
      { japanese: '薬を飲んだのに、まだ頭が痛いです。', romaji: 'Kusuri o nonda noni, mada atama ga itai desu.', english: 'Even though I took medicine, my head still hurts.', breakdown: '飲んだ (fact) + のに.' },
      { japanese: '雨が降っても、行きます。', romaji: 'Ame ga futte mo, ikimasu.', english: 'Even if it rains, I will go.', breakdown: '降って + も (hypothetical).' },
    ],
    [
      {
        prompt: 'Connect a な-adjective (ひま) to 〜のに:',
        sentenceWithBlank: 'ひま [ _ ]、遊びに行きません。',
        options: ['なのに', 'だのに'],
        answer: 'なのに',
        explanation: 'Nouns and な-adjectives always take な before のに.',
      },
    ]
  ),
  makeN3Lesson(69, 'v4_l69_tame_youni_sei_okage', 'Goals & Causes: 〜ために・〜ように・〜せいで・〜おかげで',
    'Explain your goals, give credit for good luck (おかげ), and blame bad luck (せい).', 'Grammar',
    [
      '• For goals you control directly (saving money to go to Japan), use 〜ために. For goals you hope for or abilities (practicing so you CAN speak), use 〜ように.',
      '• For causes, Japanese splits credit and blame neatly: 〜おかげで ("thanks to ~") is ONLY for good results, while 〜せいで ("because of / fault of ~") is ONLY for bad results!',
    ],
    'Never say おかげで for a bad result or せいで for a good one!',
    '〜ために (volitional) · 〜ように (potential/neg) · 〜せいで (fault) · 〜おかげで (thanks to)',
    'in order to · so that · fault of · thanks to',
    'Example: "Thanks to my teacher, I passed" (先生のおかげで) vs. "Because of the rain, the game was canceled" (雨のせいで).',
    [
      { japanese: '健康のために、毎日歩いています。', romaji: 'Kenkou no tame ni, mainichi aruite imasu.', english: 'For my health, I walk every day.', breakdown: '健康 + のために.' },
      { japanese: '雨のせいで、試合が中止になりました。', romaji: 'Ame no sei de, shiai ga chuushi ni narimashita.', english: 'Because of the rain, the match was canceled.', breakdown: '雨のせいで (negative result).' },
      { japanese: '先生のおかげで、合格しました。', romaji: 'Sensei no okage de, goukaku shimashita.', english: 'Thanks to my teacher, I passed.', breakdown: '先生のおかげで (positive result).' },
    ],
    [
      {
        prompt: '"Thanks to everyone, I got better."',
        sentenceWithBlank: 'みなさんの [ _ ]、元気になりました。',
        options: ['おかげで', 'せいで'],
        answer: 'おかげで',
        explanation: 'Positive credit = 〜おかげで; negative blame = 〜せいで.',
      },
    ]
  ),
  makeN3Lesson(70, 'v4_l70_teshimau', 'Completion & "Oops!": 〜てしまう (Casual: 〜ちゃう)',
    'Sound genuinely natural when you finish something completely or make an accident.', 'Grammar',
    [
      'Attach しまう to a verb’s て-form for two everyday feelings: (1) finishing something 100% ("I finished reading the whole book!"), or (2) an accidental "Oops!" ("I forgot my keys!").',
      'In casual conversation, 〜てしまう almost always shrinks to 〜ちゃう (and 〜でしまう shrinks to 〜じゃう): 忘れてしまった → 忘れちゃった!',
    ],
    '〜てしまう → casual 〜ちゃう (and 〜でしまう → 〜じゃう).',
    '[Verb て] + しまう (spoken: 〜ちゃう / 〜じゃう)',
    'finish ~ing completely · accidentally end up ~ing',
    'This is one of the highest-frequency contractions in spoken Japanese.',
    [
      { japanese: 'かぎをなくしてしまいました。', romaji: 'Kagi o nakushite shimaimashita.', english: 'I accidentally lost my keys.', breakdown: 'なくして + しまいました.' },
      { japanese: '全部食べちゃった！', romaji: 'Zenbu tabechatta!', english: 'I ate it all!', breakdown: '食べてしまった → 食べちゃった.' },
    ],
    [
      {
        prompt: 'Casual contraction of 飲んでしまった ("drank it all"):',
        sentenceWithBlank: '飲んでしまった → [ _ ]',
        options: ['飲んじゃった', '飲んちゃった'],
        answer: '飲んじゃった',
        explanation: 'で + しまった → じゃった.',
      },
    ]
  ),
  makeN3Lesson(71, 'v4_l71_bakari_tokoro_chuu', 'Timing Precision: ばかり, 〜ところ & 〜中 (ちゅう vs. じゅう)',
    'Tell "just finished seconds ago" apart from "just moved here last month"—and read 中 accurately.', 'Grammar',
    [
      '• 〜たばかり means "just did ~" in your FEELING (even if you arrived in Japan last month, it still feels fresh!). 〜たところ means literally seconds or minutes ago.',
      '• ばかり also works like "only" (甘いものばかり食べる = eating only sweets) and "constantly" (遊んでばかり = always playing).',
      '• One kanji, two readings for 〜中: Noun + 中 (ちゅう) = currently in progress (営業中 open for business, 電話中 on a call). Time + 中 (じゅう) = all [day/year] long without に (一日中), OR "by the end of [today]" WITH に (今日中に)!',
    ],
    '中 = ちゅう (in progress) vs. じゅう (whole time span / deadline with に).',
    '〜たばかり (feels recent) · 〜ているところ (right in the middle) · 〜中 (ちゅう / じゅう)',
    'timing precision & duration',
    'Notice 世界中 (せかいじゅう = all around the world) also uses じゅう.',
    [
      { japanese: '今、家を出たところです。', romaji: 'Ima, ie o deta tokoro desu.', english: 'I just left the house right now.', breakdown: '出た + ところ = moments ago.' },
      { japanese: '先月日本に来たばかりです。', romaji: 'Sengetsu Nihon ni kita bakari desu.', english: 'I just came to Japan last month.', breakdown: '来た + ばかり = feels recent.' },
      { japanese: '今日中にレポートを出します。', romaji: 'Kyoujuu ni repooto o dashimasu.', english: 'I will submit the report by the end of today.', breakdown: '今日 + 中(じゅう) + に = deadline.' },
    ],
    [
      {
        prompt: '"I am right in the middle of eating."',
        sentenceWithBlank: '今、昼ごはんを [ _ ] ところです。',
        options: ['食べている', '食べた'],
        answer: '食べている',
        explanation: '〜ているところ = right in the middle of ~ing.',
      },
    ]
  ),
  makeN3Lesson(72, 'v4_l72_nara_niyotte', 'Sources & Variation: 〜によると・〜によって',
    'Cite news sources ("According to...") and explain differences ("Depending on...").', 'Grammar',
    [
      '• Put によると after any source (news, weather forecast, teacher) and end with 〜そうです ("I heard") to report information accurately.',
      '• Put によって after a category to say "depending on ~, things differ" ("Culture differs depending on the country").',
    ],
    'によると pairs with hearsay (〜そうだ); によって means "depending on ~".',
    '[Source] によると〜そうだ · [Noun] によって [varies]',
    'according to ~ · depending on ~ / by means of ~',
    'によって can also mark the creator of a passive work (この本は有名な作家によって書かれた).',
    [
      { japanese: 'ニュースによると、台風が来るそうです。', romaji: 'Nyuusu ni yoru to, taifuu ga kuru sou desu.', english: 'According to the news, a typhoon is coming.', breakdown: 'によると + そうです.' },
      { japanese: '国によって文化が違います。', romaji: 'Kuni ni yotte bunka ga chigaimasu.', english: 'Culture differs depending on the country.', breakdown: '国 + によって.' },
    ],
    [
      {
        prompt: '"Depending on the person, opinions differ."',
        sentenceWithBlank: '人 [ _ ]、意見が違います。',
        options: ['によって', 'によると'],
        answer: 'によって',
        explanation: '〜によって = depending on ~.',
      },
    ]
  ),
  makeN3Lesson(73, 'v4_l73_youni_naru_koto_ni', 'Gradual Change (〜ようになる) & Decisions (〜ことにする)',
    'Talk about skills you gradually gained and personal decisions you made.', 'Grammar',
    [
      '• 〜ようになる describes a gradual shift into a new ability or habit ("By practicing daily, I became able to speak Japanese").',
      '• 〜ことにする describes YOUR personal choice ("I decided to run every day"), while 〜ことになる describes an external rule or group decision ("It has been decided that...").',
    ],
    'ことにする = your decision; ことになる = outside rule or group decision.',
    '〜ようになる (gradual change) · 〜ことにする (decide) · 〜ことになる (been decided)',
    'come to ~ / become able to ~ · decide to ~',
    'Pair 〜ことにしています to describe an ongoing personal routine ("I make it a rule to...").',
    [
      { japanese: '毎日練習して、日本語が話せるようになりました。', romaji: 'Mainichi renshuu shite, Nihongo ga hanaseru you ni narimashita.', english: 'By practicing daily, I became able to speak Japanese.', breakdown: '話せる + ようになりました.' },
      { japanese: '健康のために、毎日走ることにしました。', romaji: 'Kenkou no tame ni, mainichi hashiru koto ni shimashita.', english: 'For my health, I decided to run every day.', breakdown: '走る + ことにしました.' },
    ],
    [
      {
        prompt: '"I decided to study abroad next year."',
        sentenceWithBlank: '来年留学する [ _ ]。',
        options: ['ことにしました', 'ようになりました'],
        answer: 'ことにしました',
        explanation: 'Personal decision = 〜ことにしました.',
      },
    ]
  ),
  makeN3Lesson(74, 'v4_l74_n3_kanji_work', 'N3 Kanji 1: Work, Messages & Apartment Listings',
    'Read office emails, phone confirmations, and real Japanese apartment listings.', 'Kanji',
    [
      'When you look for an apartment in Japan, two traditional Kanji words show up on almost every listing: 敷金 (しききん = refundable security deposit) and 礼金 (れいきん = non-refundable "thank-you" key money to the landlord).',
      'Also watch the building type: マンション (concrete apartment building) vs. アパート (smaller wooden apartment building).',
    ],
    '連絡 (contact) and 確認 (confirm) appear in almost every workplace message.',
    '会・社・仕・事・電・話・連絡・確認・敷金・礼金',
    'company · work · contact · confirm · deposit · key money',
    'Combine with humble ご〜いたします in business emails: ご連絡いたします.',
    [
      { japanese: '確認したら、すぐご連絡いたします。', romaji: 'Kakunin shitara, sugu gorenraku itashimasu.', english: 'Once I confirm, I will contact you right away.', breakdown: '確認 + ご連絡 (humble).' },
      { japanese: 'このマンションは敷金と礼金が一か月分です。', romaji: 'Kono manshon wa shikikin to reikin ga ikkagetsubun desu.', english: 'This condo requires 1 month’s deposit and 1 month’s key money.', breakdown: '敷金 + 礼金.' },
    ],
    [
      {
        prompt: 'Which kanji pair means "confirm"?',
        sentenceWithBlank: 'ご [ _ ] ください。',
        options: ['確認', '連絡'],
        answer: '確認',
        explanation: '確 (certain) + 認 (recognize) = 確認 (confirm).',
      },
    ]
  ),
  makeN3Lesson(75, 'v4_l75_n3_kanji_life', 'N3 Kanji 2: Japan’s 47 Prefectures, Clinics & Weather',
    'Read weather warnings, hospital signs, and the 都・道・府・県 map of Japan.', 'Kanji',
    [
      'Japan is divided into 47 prefectures using four special endings: 1 都 (東京都 Tokyo Metropolis), 1 道 (北海道 Hokkaido), 2 府 (大阪府 Osaka & 京都府 Kyoto), and 43 県 (all other prefectures)!',
    ],
    'Look at the final kanji of a Japanese place name to see whether it is 都, 道, 府, or 県.',
    '都・道・府・県・病院・薬局・天気予報・注意',
    'metropolis · Hokkaido · urban pref. · prefecture · hospital · pharmacy',
    'Hospital (病院) and pharmacy (薬局) often sit side by side in Japan.',
    [
      { japanese: '台風が近づいていますので、ご注意ください。', romaji: 'Taifuu ga chikazuite imasu node, gochuui kudasai.', english: 'A typhoon is approaching, so please be careful.', breakdown: 'ご注意 (attention/caution).' },
      { japanese: '京都府と大阪府は関西にあります。', romaji: 'Kyouto-fu to Oosaka-fu wa Kansai ni arimasu.', english: 'Kyoto and Osaka Prefectures are in Kansai.', breakdown: '府 = urban prefecture.' },
    ],
    [
      {
        prompt: 'Which suffix is used ONLY for Tokyo?',
        sentenceWithBlank: '東京 [ _ ]',
        options: ['都', '県'],
        answer: '都',
        explanation: '東京都 = Tokyo Metropolis.',
      },
    ]
  ),
  makeN3Lesson(76, 'v4_l76_passive_causative_n3', 'Causative-Passive: 〜させられる ("Was Made To")',
    'Talk about things you were forced or obligated to do—like waiting an hour in line.', 'Verbs',
    [
      'Combine "make someone do" (causative) + "was done to me" (passive) and you get "I was MADE to do ~"!',
      'In everyday speech, Group 1 verbs (except す-verbs) almost always use the short form 〜される instead of the tongue-twister 〜させられる: 待つ → 待たされる ("was kept waiting!").',
    ],
    'Group 1 verbs usually shorten 〜させられる to 〜される (待たされました).',
    'G1: -u→-asareru (short form) · G2: -る→-させられる · する→させられる',
    'was made to [Verb]',
    'Use this whenever someone else’s rule or delay forced you to do something.',
    [
      { japanese: '一時間も待たされました。', romaji: 'Ichijikan mo matasaremashita.', english: 'I was made to wait for a whole hour.', breakdown: '待つ → 待たされる.' },
      { japanese: '子どもの時、野菜を食べさせられました。', romaji: 'Kodomo no toki, yasai o tabesaseraremashita.', english: 'When I was a child, I was made to eat vegetables.', breakdown: '食べる → 食べさせられる.' },
    ],
    [
      {
        prompt: 'Short causative-passive of 読む ("was made to read"):',
        sentenceWithBlank: '読む → [ _ ]',
        options: ['読まされる', '読ませる'],
        answer: '読まされる',
        explanation: '読む → 読まされる.',
      },
    ]
  ),
  makeN3Lesson(77, 'v4_l77_advice_regret_traps', 'Advice (〜たほうがいい), Regret (〜ばよかった) & 〜がる',
    'Give advice without the tense trap, express hindsight, and describe someone else’s wishes.', 'Grammar',
    [
      '• Advice Tense Trap: When advising someone TO do something, Japanese uses the PAST た-form (休んだほうがいい = "You should rest"). When advising someone NOT to do something, it uses the PRESENT negative (行かないほうがいい = "You shouldn’t go")—never mix them up!',
      '• Avoid using 〜すぎる ("too much") as a compliment: やさしすぎる can sound like "too soft/naïve".',
      '• When talking about what a THIRD person wants with 〜たがる / 〜がる (e.g., "My child wants a new game"), mark the object with を instead of が!',
    ],
    'Positive advice = PAST た + ほうがいい; Negative advice = PRESENT ない + ほうがいい.',
    '〜たほうがいい (should) · 〜ないほうがいい (shouldn’t) · 〜ばよかった (wish I had) · 〜たがる (を)',
    'advice · hindsight · 3rd-person desire',
    'Soften 〜たほうがいい toward superiors with 〜と思います or 〜たらどうですか.',
    [
      { japanese: '熱があるなら、今日は休んだほうがいいですよ。', romaji: 'Netsu ga aru nara, kyou wa yasunda hou ga ii desu yo.', english: 'If you have a fever, you should rest today.', breakdown: '休んだ (past!) + ほうがいい.' },
      { japanese: '子どもが新しいゲームを欲しがっています。', romaji: 'Kodomo ga atarashii geemu o hoshigatte imasu.', english: 'My child wants a new game.', breakdown: 'ゲーム + を (not が!) + 欲しがる.' },
    ],
    [
      {
        prompt: '"You shouldn’t stay up too late."',
        sentenceWithBlank: 'あまり遅くまで起きない [ _ ] です。',
        options: ['ほうがいい', 'ばよかった'],
        answer: 'ほうがいい',
        explanation: '〜ないほうがいい = better not to ~.',
      },
    ]
  ),
  makeN3Lesson(78, 'v4_l78_respectful_dialogue', 'N3 Dialogue: Calling a Restaurant to Reserve a Table',
    'Hear how 〜のですが and Keigo work smoothly in a real phone reservation.', 'Reading',
    [
      'On the phone in Japan, people rarely blurt out a command. They state what they want and trail off softly with 〜のですが ("I’d like to reserve for four people, so...") to invite a polite reply.',
    ],
    'Ending a request with 〜のですが sounds warm, natural, and polite on the phone.',
    '今度の土曜日、四人で予約したいのですが。',
    'I’d like to make a reservation for 4 people this coming Saturday.',
    'Notice でございます—the ultra-polite shop/restaurant version of です.',
    [
      { japanese: 'お電話ありがとうございます。さくら食堂でございます。', romaji: 'Odenwa arigatou gozaimasu. Sakura Shokudou de gozaimasu.', english: 'Thank you for calling. This is Sakura Restaurant.', breakdown: 'でございます = ultra-polite です.' },
      { japanese: '土曜日の七時に四人で予約をお願いしたいのですが。', romaji: 'Doyoubi no shichiji ni yonin de yoyaku o onegai shitai no desu ga.', english: 'I’d like to reserve for 4 at 7:00 on Saturday...', breakdown: '〜のですが softens the request.' },
    ],
    [
      {
        prompt: 'What softens the end of a phone request?',
        sentenceWithBlank: '予約したい [ _ ]。',
        options: ['のですが', 'から'],
        answer: 'のですが',
        explanation: '〜のですが trails off softly so the listener can respond.',
      },
    ]
  ),
  makeN3Lesson(79, 'v4_l79_workplace_dialogue', 'N3 Dialogue: Reporting a Train Delay at Work',
    'Handle a late commute professionally with 申し訳ございません and 〜てしまう.', 'Reading',
    [
      'If your train is delayed in Japan, call ahead right away: apologize first (申し訳ございません), explain briefly with 〜てしまって ("unfortunately ~"), and give your estimated arrival time.',
    ],
    'Apologize first → explain briefly → give an arrival time.',
    '電車が遅れてしまって、十分ほど遅刻しそうです。',
    'The train got delayed, so it looks like I’ll be about 10 minutes late.',
    'Remember: Japanese workplaces value quick, polite heads-up calls.',
    [
      { japanese: 'おはようございます。田中です。申し訳ございません、電車が止まってしまいまして…', romaji: 'Ohayou gozaimasu. Tanaka desu. Moushiwake gozaimasen, densha ga tomatte shimaimashite...', english: 'Good morning, this is Tanaka. I’m terribly sorry, the train stopped...', breakdown: '申し訳ございません + 〜てしまいまして.' },
      { japanese: 'わかりました。気をつけて来てくださいね。', romaji: 'Wakarimashita. Ki o tsukete kite kudasai ne.', english: 'Understood. Please come carefully.', breakdown: '気をつけて = be careful.' },
    ],
    [
      {
        prompt: 'How do you apologize formally on a work call?',
        sentenceWithBlank: '[ _ ]、遅れてしまいます。',
        options: ['申し訳ございません', 'ごめんね'],
        answer: '申し訳ございません',
        explanation: '申し訳ございません is the standard business apology.',
      },
    ]
  ),
  makeN3Lesson(80, 'v4_l80_volume4_reading', 'Volume 4 Capstone Reading: 日本のゴミ分別とマナー',
    'Read a real-world cultural passage about sorting trash and moving into a Japanese neighborhood.', 'Reading',
    [
      'When you move to a new town in Japan, one of the first things city hall gives you is a colorful calendar showing which day to put out burnable trash, non-burnables, and recyclables!',
    ],
    'Check city hall (市役所) trash rules right after moving into a new home.',
    '燃えるゴミ・燃えないゴミ・資源ゴミ',
    'Burnable · Non-burnable · Recyclables',
    'Notice how this passage combines 〜なければならない ("must") and 〜ておいたほうがいい ("best to do in advance").',
    [
      { japanese: '日本では、ゴミを「燃えるゴミ」「燃えないゴミ」「資源ゴミ」などに分けなければなりません。', romaji: 'Nihon de wa, gomi o "moeru gomi", "moenai gomi", "shigen gomi" nado ni wakenakereba narimasen.', english: 'In Japan, you must separate trash into burnable, non-burnable, and recyclables.', breakdown: '分けなければなりません = must separate.' },
      { japanese: '引っ越したら、まず市役所でゴミの出し方を確認しておいたほうがいいですよ。', romaji: 'Hikkoshitara, mazu shiyakusho de gomi no dashikata o kakunin shite oita hou ga ii desu yo.', english: 'Once you move, it’s best to check the trash rules at city hall first.', breakdown: '確認しておく + たほうがいい.' },
    ],
    [
      {
        prompt: 'Where should you check local trash rules after moving?',
        sentenceWithBlank: '[ _ ] で確認しておいたほうがいいです。',
        options: ['市役所 (City Hall)', '銀行 (Bank)'],
        answer: '市役所 (City Hall)',
        explanation: 'The passage advises checking at 市役所 (city hall).',
      },
    ]
  ),
];
