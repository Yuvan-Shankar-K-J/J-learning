import { BookChapter, BookPage } from './types';

function makeN4Lesson(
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
    partNumber: 3,
    partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan (Chapters 41–60)',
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
        instructions: 'Select the accurate Japanese form.',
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

export const VOLUME_3_N4: BookChapter[] = [
  makeN4Lesson(
    41, 'v3_l41_comparisons', 'Comparisons: 〜より・〜のなかでいちばん・どちら',
    'Compare two items or pick the #1 favorite in a group.', 'Grammar',
    [
      'English uses "-er" and "-est" ("faster / fastest"). Japanese keeps the adjective completely unchanged and simply places a tag after the thing you are comparing against.',
      'Put より ("more than") after the benchmark (e.g., バスより = "than a bus"), and use 一番 (いちばん = "number one") to crown the winner in a group!',
    ],
    'より attaches after the item you compare against; 一番 marks #1.',
    '[A] は [B] より [Adj] です · [A] と [B] とどちらが [Adj] ですか',
    'A is more [Adj] than B · Which of the two is more [Adj]?',
    'When asking between two things, use どちらが (or casual どっちが). For three or more, use なにが / だれが / どれが + 一番.',
    [
      { japanese: '電車はバスより速いです。', romaji: 'Densha wa basu yori hayai desu.', english: 'Trains are faster than buses.', breakdown: 'バス + より (than buses).' },
      { japanese: '日本料理の中で、すしが一番好きです。', romaji: 'Nihon ryouri no naka de, sushi ga ichiban suki desu.', english: 'Among Japanese foods, I like sushi best.', breakdown: 'の中で + 一番.' },
    ],
    [
      {
        prompt: '"Summer is hotter than spring."',
        sentenceWithBlank: '夏は春 [ _ ] あついです。',
        options: ['より', 'から', 'まで'],
        answer: 'より',
        explanation: 'より means "more than".',
      },
      {
        prompt: '"Between tea and coffee, which do you like better?"',
        sentenceWithBlank: 'お茶とコーヒーと [ _ ] が好きですか。',
        options: ['どちら', 'どれ'],
        answer: 'どちら',
        explanation: 'Choosing between TWO items uses どちら (or どっち).',
      },
    ]
  ),
  makeN4Lesson(
    42, 'v3_l42_quotes_and_yes_no', 'Thoughts & Quotes (〜と思います) + Yes/No Logic',
    'Share your opinions using plain speech and avoid the English "Yes/No" trap.', 'Grammar',
    [
      'When you wrap someone’s words or your own thoughts inside "I think that ~" or "Tanaka said that ~", Japanese switches to casual plain form inside the thought bubble, and saves polite です/ます for the very end.',
      'And when answering negative questions ("Aren’t you going?"), remember: Japanese はい agrees with the question’s statement ("Right, I’m not going"), while いいえ flips it ("No, I AM going")!',
    ],
    'Use plain form before と思います / と言っていました, and let はい agree with the question’s premise.',
    '[Plain Sentence] と思います / と言っていました',
    'I think that ~ / They said that ~',
    'Before と, verbs and adjectives always use their short plain form (いく, たべた, おいしい, すきだ).',
    [
      { japanese: 'あしたは雨が降ると思います。', romaji: 'Ashita wa ame ga furu to omoimasu.', english: 'I think it will rain tomorrow.', breakdown: '降る (plain) + と思います.' },
      { japanese: '田中さんは東京へ行くと言っていました。', romaji: 'Tanaka-san wa Toukyou e iku to itte imashita.', english: 'Tanaka said he is going to Tokyo.', breakdown: '行く + と言っていました.' },
    ],
    [
      {
        prompt: 'Which form goes before と思います?',
        sentenceWithBlank: 'あしたは [ _ ] と思います。',
        options: ['いく', 'いきます'],
        answer: 'いく',
        explanation: 'Always use plain form before と思います.',
      },
      {
        prompt: 'Friend asks: "Aren’t you coming?" (来ないの？) — You ARE NOT coming. What do you say?',
        sentenceWithBlank: '[ _ ]、行きません。',
        options: ['はい', 'いいえ'],
        answer: 'はい',
        explanation: 'はい agrees with the negative question ("Right, I’m not going").',
      },
    ],
    [
      {
        kind: 'culture',
        heading: 'Softening Refusals in Daily Life',
        tipTitle: 'Why a direct "いいえ" often feels too sharp',
        body: [
          'In Japanese, saying a flat "いいえ" to an invitation can feel abrupt. Instead, gently trail off with ～はちょっと… ("Saturday is a bit [difficult]...") or 苦手（にがて）です ("I’m not great with ~").',
        ],
      },
    ]
  ),
  makeN4Lesson(
    43, 'v3_l43_noun_modification', 'Describing Nouns with Whole Sentences',
    'Say "the book I bought yesterday" or "the person wearing glasses" without needing "who/which/that".', 'Grammar',
    [
      'In English, we attach descriptions AFTER a noun using "who/which/that": "the book THAT I bought yesterday".',
      'In Japanese, EVERY description goes BEFORE the noun—just like an adjective! Take a whole plain-form phrase ("きのう買った" = bought yesterday) and park it right in front of the noun ("本" = book) → きのう買った本!',
    ],
    'Put any plain-form clause directly before the noun it describes—no "who/which/that" word needed.',
    '[Plain Clause] + [Noun]',
    '[Noun] that [Clause]',
    'Inside the describing phrase, replace は with が or の (わたしがあげた本 = the book I gave).',
    [
      { japanese: 'きのう買った本はおもしろいです。', romaji: 'Kinou katta hon wa omoshiroi desu.', english: 'The book I bought yesterday is interesting.', breakdown: 'きのう買った + 本.' },
      { japanese: 'めがねをかけている人が先生です。', romaji: 'Megane o kakete iru hito ga sensei desu.', english: 'The person wearing glasses is the teacher.', breakdown: 'かけている + 人.' },
    ],
    [
      {
        prompt: '"The coffee I drink every morning":',
        sentenceWithBlank: '毎朝 [ _ ] コーヒー',
        options: ['飲む', '飲みます'],
        answer: '飲む',
        explanation: 'Always use plain form directly before a noun.',
      },
    ]
  ),
  makeN4Lesson(
    44, 'v3_l44_potential', 'Saying "Can Do" (Potential Form: 〜られる / 〜える)',
    'Express abilities and switch the object particle from を to が.', 'Verbs',
    [
      'Want to say "I can read kanji" or "I can speak Japanese"? Instead of adding a separate word like "can", Japanese transforms the verb itself.',
      'For Group 1 verbs, slide the final "u" sound to "e" + る (読む yomu → 読める yomeru). For Group 2 verbs, drop る and add られる (食べる → 食べられる, often shortened to 食べれる in casual speech!).',
    ],
    'Potential verbs conjugate like Group 2 verbs and usually mark what you can do with が (not を).',
    'G1: -u→-eru · G2: -る→-られる · する→できる · くる→こられる',
    'can [Verb] / be able to [Verb]',
    'Watch the difference between 見える ("naturally visible to my eyes") vs. 見られる ("able to watch/view, e.g. a movie").',
    [
      { japanese: '日本語が少し話せます。', romaji: 'Nihongo ga sukoshi hanasemasu.', english: 'I can speak a little Japanese.', breakdown: '話す → 話せる → 話せます (with が).' },
      { japanese: '漢字が読めるようになりました。', romaji: 'Kanji ga yomeru you ni narimashita.', english: 'I became able to read kanji.', breakdown: '読む → 読める.' },
    ],
    [
      {
        prompt: 'Potential form of 読む ("can read"):',
        sentenceWithBlank: '読む → [ _ ]',
        options: ['読める', '読まれる'],
        answer: '読める',
        explanation: 'Group 1 shifts u → e + る: 読める.',
      },
    ]
  ),
  makeN4Lesson(
    45, 'v3_l45_experience_and_time', 'Life Experience (〜たことがある), Before/After & While',
    'Talk about things you have done—and sequence events cleanly with まえに, あとで, and ながら.', 'Grammar',
    [
      'To say "I have [experienced] ~ before", pair the casual past た-form with ことがある ("there is the fact of having done it").',
      'Watch two classic timing rules: まえに ("before") ALWAYS uses the dictionary form even when talking about yesterday (寝るまえに = before sleeping), while あとで ("after") ALWAYS uses the past た-form (食べたあとで = after eating). And ながら ("while doing two things at once") requires the SAME person doing both!',
    ],
    'まえに = dictionary form; あとで = past た-form; ながら = same person for both actions.',
    '[Verb た] + ことがある · [Dict] + まえに · [Past た] + あとで · [Stem] + ながら',
    'have done ~ · before ~ · after ~ · while ~ing',
    'Change ことがあります to ことがありません to say "I have never ~".',
    [
      { japanese: '日本へ行ったことがあります。', romaji: 'Nihon e itta koto ga arimasu.', english: 'I have been to Japan.', breakdown: '行った + ことがあります.' },
      { japanese: '寝るまえに歯をみがきました。', romaji: 'Neru mae ni ha o migakimashita.', english: 'I brushed my teeth before sleeping.', breakdown: '寝る (always dict!) + まえに.' },
      { japanese: '音楽を聞きながら勉強します。', romaji: 'Ongaku o kikinagara benkyou shimasu.', english: 'I study while listening to music.', breakdown: '聞き + ながら (same person!).' },
    ],
    [
      {
        prompt: '"Before eating, I wash my hands."',
        sentenceWithBlank: 'ごはんを [ _ ] まえに、手を洗います。',
        options: ['食べる', '食べた'],
        answer: '食べる',
        explanation: 'まえに always takes the dictionary form (食べる).',
      },
      {
        prompt: '"After eating, I drank coffee."',
        sentenceWithBlank: 'ごはんを [ _ ] あとで、コーヒーを飲みました。',
        options: ['食べた', '食べる'],
        answer: '食べた',
        explanation: 'あとで always takes the past た-form (食べた).',
      },
    ]
  ),
  makeN4Lesson(
    46, 'v3_l46_giving_receiving', 'Giving & Receiving Gifts (あげる・くれる・もらう)',
    'Match the verb to who is giving to whom—one of Japanese’s most important social habits.', 'Verbs',
    [
      'English uses "give" whether I give to you or you give to me. Japanese cares deeply about direction—imagine a circle drawn around YOU and your family:',
      '• あげる = giving OUTWARD (from me to someone else, or between two outsiders).',
      '• くれる = giving INWARD (someone gives TO me or my family—never use あげる when someone gives to you!).',
      '• もらう = RECEIVING from someone (marked with に or から).',
    ],
    'Outward = あげる; Inward to me/us = くれる; Receiving = もらう.',
    'あげる (give out) · くれる (give TO me/us) · もらう (receive from に/から)',
    'direction of giving and receiving',
    'You can also use いただく (humble receive) and くださる (respectful give to me) when speaking politely.',
    [
      { japanese: '友だちにプレゼントをあげました。', romaji: 'Tomodachi ni purezento o agemashita.', english: 'I gave a present to my friend.', breakdown: 'あげる = outward.' },
      { japanese: '友だちが私に本をくれました。', romaji: 'Tomodachi ga watashi ni hon o kuremashita.', english: 'My friend gave me a book.', breakdown: 'くれる = inward to me.' },
    ],
    [
      {
        prompt: '"My teacher gave ME a dictionary."',
        sentenceWithBlank: '先生が私に辞書を [ _ ]。',
        options: ['くれました', 'あげました'],
        answer: 'くれました',
        explanation: 'Giving TO the speaker is always くれる.',
      },
    ]
  ),
  makeN4Lesson(
    47, 'v3_l47_te_giving_receiving', 'Doing Favors (〜てあげる・〜てくれる・〜てもらう)',
    'Express kindness, gratitude, and helpful actions naturally.', 'Grammar',
    [
      'Take the exact same three verbs from Chapter 46 (あげる, くれる, もらう) and glue them onto a verb’s て-form—now you aren’t just giving objects, you are giving FAVORS!',
      '• 〜てくれる = someone kindly did something FOR me ("My mom made breakfast for me!").',
      '• 〜てもらう = I had someone do something for me ("My friend taught me Japanese").',
    ],
    'To thank someone warmly for helping you, use 〜てくれてありがとう.',
    '〜てあげる (do for someone) · 〜てくれる (do for me) · 〜てもらう (have someone do)',
    'favors and helpful actions',
    'Be careful with 〜てあげます to superiors—offering help directly with 〜てあげます can sound patronizing; use 〜ましょうか ("Shall I ~?") instead!',
    [
      { japanese: '母が朝ごはんを作ってくれました。', romaji: 'Haha ga asagohan o tsukutte kuremashita.', english: 'My mom made breakfast for me.', breakdown: '作って + くれました.' },
      { japanese: '友だちに日本語を教えてもらいました。', romaji: 'Tomodachi ni Nihongo o oshiete moraimashita.', english: 'I had my friend teach me Japanese.', breakdown: '教えて + もらいました.' },
    ],
    [
      {
        prompt: '"My friend helped me (did me a favor)."',
        sentenceWithBlank: '友だちが手伝って [ _ ]。',
        options: ['くれました', 'あげました'],
        answer: 'くれました',
        explanation: 'Someone doing a favor FOR you = 〜てくれる.',
      },
    ]
  ),
  makeN4Lesson(
    48, 'v3_l48_conditionals_tara', 'Conditionals 1: 〜たら ("If / When")',
    'Master the easiest, most versatile "if / when" pattern in spoken Japanese.', 'Grammar',
    [
      'If you only remember ONE word for "if" in everyday Japanese, make it 〜たら! It works for both imaginary "ifs" ("If it rains...") and definite future "whens" ("When I get home...").',
      'How do you make it? Just take the casual past た-form of ANY verb, adjective, or noun (だった) and stick ら on the end!',
    ],
    'Casual past た-form + ら = 〜たら ("if / when").',
    '[Plain Past た] + ら',
    'if ~ / when ~ happens',
    'Works with commands and requests too: "When you get to the station, call me."',
    [
      { japanese: '雨が降ったら、家にいます。', romaji: 'Ame ga futtara, ie ni imasu.', english: 'If it rains, I’ll stay home.', breakdown: '降った + ら.' },
      { japanese: '駅に着いたら、電話してください。', romaji: 'Eki ni tsuitara, denwa shite kudasai.', english: 'When you arrive at the station, please call me.', breakdown: '着いた + ら.' },
    ],
    [
      {
        prompt: '〜たら form of 安い ("if it is cheap"):',
        sentenceWithBlank: '安い → [ _ ]',
        options: ['安かったら', '安いったら'],
        answer: '安かったら',
        explanation: 'Past form 安かった + ら = 安かったら.',
      },
    ]
  ),
  makeN4Lesson(
    49, 'v3_l49_conditionals_ba_nara_to', 'Conditionals 2: 〜ば・〜なら・〜と',
    'Choose the right "if" for general rules, topic advice, and automatic results.', 'Grammar',
    [
      'Japanese has three more specialized "ifs", each with a clear job:',
      '• 〜と = Automatic, guaranteed results (press this button → change comes out; spring arrives → flowers bloom). Never use 〜と for requests!',
      '• 〜なら = Responding to what someone just said ("Oh, if you’re going to Kyoto, you should visit Kinkaku-ji!").',
      '• 〜ば = General conditions ("If you study, you’ll understand").',
    ],
    '〜と = automatic result; 〜なら = context/advice; 〜ば = general rule.',
    '〜ば (general condition) · 〜なら (context/advice) · 〜と (inevitable result)',
    'if ~ / if it’s ~ / whenever ~',
    'Notice 〜と connects directly to the plain present verb.',
    [
      { japanese: 'このボタンを押すと、おつりが出ます。', romaji: 'Kono botan o osu to, otsuri ga demasu.', english: 'When you press this button, change comes out.', breakdown: '押す + と (automatic).' },
      { japanese: '日本へ行くなら、京都がおすすめですよ。', romaji: 'Nihon e iku nara, Kyouto ga osusume desu yo.', english: 'If you’re going to Japan, Kyoto is recommended.', breakdown: '行く + なら (topic advice).' },
    ],
    [
      {
        prompt: 'Natural/automatic result: "When spring comes, cherry blossoms bloom."',
        sentenceWithBlank: '春になる [ _ ]、桜が咲きます。',
        options: ['と', 'なら'],
        answer: 'と',
        explanation: 'Natural/inevitable consequence = 〜と.',
      },
    ]
  ),
  makeN4Lesson(
    50, 'v3_l50_trying_te_miru', 'Trying Something Out: 〜てみる',
    'Say "try doing ~ to see what happens" (like tasting a new food or trying on shoes).', 'Grammar',
    [
      'In Japanese, "to try doing something" literally means "do it AND SEE": attach みる ("see") to a verb’s て-form!',
      'Because みる is a Group 2 verb, it conjugates smoothly: 〜てみます, 〜てみました ("I tried it!"), 〜てみてください ("Please try it!").',
    ],
    '[Verb て] + みる = try doing ~ and see how it goes.',
    '[Verb て] + みる',
    'try ~ing (and see)',
    'Use 〜てみてもいいですか to ask "May I try [wearing/eating] this?".',
    [
      { japanese: 'このくつをはいてみてもいいですか。', romaji: 'Kono kutsu o haite mite mo ii desu ka?', english: 'May I try on these shoes?', breakdown: 'はいて + みて + もいいですか.' },
      { japanese: '納豆を食べてみました。', romaji: 'Nattou o tabete mimashita.', english: 'I tried eating natto.', breakdown: '食べて + みました.' },
    ],
    [
      {
        prompt: '"Please try drinking this."',
        sentenceWithBlank: 'これを飲んで [ _ ] ください。',
        options: ['みて', 'おいて'],
        answer: 'みて',
        explanation: '〜てみてください = Please try ~ing.',
      },
    ]
  ),
  makeN4Lesson(
    51, 'v3_l51_te_oku_and_te_aru', 'Preparation (〜ておく / 〜とく), 〜てある & 〜たまま',
    'Prepare ahead of time, describe things set ready on purpose, and warn about things left as-is.', 'Grammar',
    [
      '• 〜ておく (shortened to 〜とく in casual speech!) means doing something IN ADVANCE so you are ready later ("I’ll book the hotel ahead of time").',
      '• 〜てある means something was done ON PURPOSE and is sitting there ready for you ("The window has been left open", marked with が!).',
      '• 〜たまま means something was left unchanged—often by accident ("I fell asleep with the lights left on!").',
    ],
    '〜ておく = prepare in advance; 〜てある = left ready on purpose; 〜たまま = left as-is.',
    '〜ておく (in advance; casual: 〜とく) · 〜てある (prepared state) · 〜たまま (left as-is)',
    'prepare ahead · is left ready · left unchanged',
    'With 〜てある, the object changes from を to が because you are describing the resulting state.',
    [
      { japanese: '旅行の前にホテルを予約しておきます。', romaji: 'Ryokou no mae ni hoteru o yoyaku shite okimasu.', english: 'I’ll book the hotel in advance.', breakdown: '予約して + おきます.' },
      { japanese: 'まどが開けてあります。', romaji: 'Mado ga akete arimasu.', english: 'The window has been left open (on purpose).', breakdown: '開けて + あります (with が!).' },
      { japanese: '電気をつけたまま寝てしまいました。', romaji: 'Denki o tsuketa mama nete shimaimashita.', english: 'I fell asleep with the lights left on.', breakdown: 'つけた + まま.' },
    ],
    [
      {
        prompt: '"I’ll buy tickets in advance."',
        sentenceWithBlank: 'きっぷを買って [ _ ]。',
        options: ['おきます', 'あります'],
        answer: 'おきます',
        explanation: 'Preparing ahead of time = 〜ておきます.',
      },
    ]
  ),
  makeN4Lesson(
    52, 'v3_l52_volitional_and_intention', 'Intentions & "Let’s": Volitional Form & 〜つもり',
    'Say "Let’s ~", "I’m thinking of ~ing", and "I intend to ~".', 'Verbs',
    [
      'Want a casual, energetic "Let’s go!" or "I’m thinking of going"? Use the volitional form: Group 1 shifts "-u" to "-ou" (行く → 行こう); Group 2 drops る and adds よう (食べる → 食べよう); する → しよう; くる → こよう.',
      'Pair the volitional form with と思っています ("I’m thinking of ~ing"), or attach つもりです to a plain verb for a firm plan ("I intend to ~").',
    ],
    'Volitional + と思っています = thinking of ~ing; Plain verb + つもりです = intend to ~.',
    'G1: -u→-ou · G2: -る→-よう · する→しよう · くる→こよう',
    'Let’s ~ / thinking of ~ing',
    'Use 〜つもりはありません to say "I have no intention of ~ing".',
    [
      { japanese: '来年、日本へ行こうと思っています。', romaji: 'Rainen, Nihon e ikou to omotte imasu.', english: 'I’m thinking of going to Japan next year.', breakdown: '行く → 行こう + と思っています.' },
      { japanese: '大学で経済を勉強するつもりです。', romaji: 'Daigaku de keizai o benkyou suru tsumori desu.', english: 'I intend to study economics at university.', breakdown: 'Plain verb + つもりです.' },
    ],
    [
      {
        prompt: 'Volitional form of 食べる:',
        sentenceWithBlank: '食べる → [ _ ]',
        options: ['食べよう', '食べろう'],
        answer: '食べよう',
        explanation: 'Group 2 drops る and adds よう: 食べよう.',
      },
    ]
  ),
  makeN4Lesson(
    53, 'v3_l53_transitive_intransitive', 'Action vs. Self-Happening Pairs + 開く/開ける & 忘れる',
    'Know when the door opens by itself (が) vs. when YOU open it (を)—plus two tricky verb pairs.', 'Verbs',
    [
      'In English, "open" works both ways: "The door opened" AND "I opened the door". Japanese uses TWO different partner verbs for this:',
      '• Self-happening verbs (intransitive) take が: ドアが開きました ("The door opened on its own").',
      '• Someone-does-it verbs (transitive) take を: 私がドアを開けました ("I opened the door").',
    ],
    'Self-happening = が + verb; Someone does it = を + verb.',
    'Intransitive (が + Verb) · Transitive (を + Verb)',
    'ドアが開く (door opens) vs. ドアを開ける (I open the door)',
    'Never confuse transitivity pairs (起きる wake up ↔ 起こす wake someone up) with opposites (寝る sleep).',
    [
      { japanese: 'ドアが開きました。 / 私がドアを開けました。', romaji: 'Doa ga akimashita. / Watashi ga doa o akemashita.', english: 'The door opened. / I opened the door.', breakdown: '開く (self) vs. 開ける (action).' },
      { japanese: '電車に傘を忘れました。', romaji: 'Densha ni kasa o wasuremashita.', english: 'I left my umbrella on the train.', breakdown: '忘れる: に = where item was left; で = where you were when you forgot.' },
    ],
    [
      {
        prompt: 'Which verb means "to wake someone else up"?',
        sentenceWithBlank: '起きる → [ _ ]',
        options: ['起こす', '寝る'],
        answer: '起こす',
        explanation: '起きる (wake up) ↔ 起こす (wake someone up).',
      },
    ],
    [
      {
        kind: 'culture',
        heading: '開ける vs. 開く & 忘れる Particle Rules',
        tipTitle: 'Doors take 開ける・閉める; books and umbrellas take 開く・閉じる',
        body: [
          '1. Use 開ける / 閉める for doors, windows, rooms, and boxes. Use 開く（ひらく） / 閉じる（とじる） for books, umbrellas, and eyes.',
          '2. 忘れる ("forget") changes meaning by particle: に marks WHERE the item was left behind (電車に傘を忘れた); で marks WHERE you were when you forgot (学校で宿題を忘れた).',
        ],
      },
    ]
  ),
  makeN4Lesson(
    54, 'v3_l54_passive', 'Passive Voice: 〜られる ("Was Done" & Getting Rained On)',
    'Describe things done to you—including Japanese’s famous "inconvenience passive".', 'Verbs',
    [
      'When someone else’s action happens TO you ("I was praised by the teacher"), Japanese uses the passive ending 〜られる (Group 1: shift u → a + れる; Group 2: drop る + られる; する → される; くる → こられる).',
      'Even cooler: Japanese uses this same form when nature or someone else causes you mild trouble, like getting rained on (雨に降られた) or having your cake eaten!',
    ],
    'Mark the doer with に: 先生にほめられました ("I was praised by the teacher").',
    'G1: -u→-areru · G2: -る→-られる · する→される · くる→こられる',
    'be [Verb]-ed (by に)',
    'Notice that passive verbs conjugate just like Group 2 verbs.',
    [
      { japanese: '先生にほめられました。', romaji: 'Sensei ni homeraremashita.', english: 'I was praised by the teacher.', breakdown: 'ほめる → ほめられる.' },
      { japanese: '雨に降られて、ぬれました。', romaji: 'Ame ni furarete, nuremashita.', english: 'I got rained on and got wet.', breakdown: '降る → 降られる.' },
    ],
    [
      {
        prompt: '"I was invited by a friend."',
        sentenceWithBlank: '友だちに [ _ ]。',
        options: ['誘われました', '誘いました'],
        answer: '誘われました',
        explanation: '誘う → 誘われる → 誘われました.',
      },
    ]
  ),
  makeN4Lesson(
    55, 'v3_l55_causative', 'Causative: 〜させる ("Make / Let" & Polite "Please Let Me")',
    'Ask politely for permission to do something ("Please let me rest") or say "make/let someone ~".', 'Verbs',
    [
      'The causative form (〜させる / 〜あせる) means "make someone do ~" or "let someone do ~".',
      'In daily life, its most useful phrase is 〜させてください ("Please let me ~"), which is the polite, natural way to ask permission to rest, think, or confirm something.',
    ],
    'Causative + てください = polite "Please let me ~".',
    'G1: -u→-aseru · G2: -る→-させる · する→させる · くる→こさせる',
    'make/let someone ~ · 〜させてください (Please let me ~)',
    'Who you make/let do something is marked with に (for transitive verbs) or を/に (for intransitive verbs).',
    [
      { japanese: '少し休ませてください。', romaji: 'Sukoshi yasumasete kudasai.', english: 'Please let me rest a little.', breakdown: '休む → 休ませる + てください.' },
      { japanese: '子どもに部屋をそうじさせました。', romaji: 'Kodomo ni heya o souji sasemashita.', english: 'I made my child clean the room.', breakdown: 'そうじする → そうじさせる.' },
    ],
    [
      {
        prompt: '"Please let me think."',
        sentenceWithBlank: '少し [ _ ] ください。',
        options: ['考えさせて', '考えて'],
        answer: '考えさせて',
        explanation: '考える → 考えさせてください.',
      },
    ]
  ),
  makeN4Lesson(
    56, 'v3_l56_obligation_and_ease', 'Must Do (〜なければならない) & Easy/Hard To Do (〜やすい・〜にくい)',
    'Express rules and usability—plus essential Japan emergency & transit tips.', 'Grammar',
    [
      '• To say "I must ~", take the negative ない-form, swap い for ければなりません (literally "if I don’t do it, it won’t do!"). In casual speech, this shrinks to 〜なきゃ!',
      '• To say something is "easy to use" or "hard to read", attach やすい (easy) or にくい (hard) straight onto a verb’s ます-stem.',
    ],
    '〜やすい / 〜にくい attach to the ます-stem and conjugate like い-adjectives.',
    '〜なければなりません · [Stem] + やすい / にくい',
    'must ~ · easy to ~ / hard to ~',
    'Example: 書きます → 書き + やすい = 書きやすい ("easy to write with").',
    [
      { japanese: '毎日薬を飲まなければなりません。', romaji: 'Mainichi kusuri o nomanakereba narimasen.', english: 'I must take medicine every day.', breakdown: '飲まない → 飲まなければなりません.' },
      { japanese: 'このペンはとても書きやすいです。', romaji: 'Kono pen wa totemo kakiyasui desu.', english: 'This pen is very easy to write with.', breakdown: '書きます → 書き + やすい.' },
    ],
    [
      {
        prompt: '"This kanji is hard to read."',
        sentenceWithBlank: 'この漢字は [ _ ] です。',
        options: ['読みにくい', '読むにくい'],
        answer: '読みにくい',
        explanation: 'Attach にくい to the ます-stem: 読み + にくい.',
      },
    ],
    [
      {
        kind: 'culture',
        heading: 'Everyday Japan Survival: 110/119, IC Cards & Taxi Doors',
        tipTitle: 'Never pull a Japanese taxi door open yourself!',
        body: [
          '1. Emergencies: Dial 110 for Police, and 119 for Fire or Ambulance (ambulances are FREE in Japan).',
          '2. Trains & Taxis: Tap IC cards (Suica, PASMO, ICOCA) at ticket gates—if your balance runs short, use the yellow Fare Adjustment Machine (精算機 / せいさんき) before exiting. And stand back at taxis: rear doors open and close AUTOMATICALLY from the driver’s seat.',
        ],
      },
    ]
  ),
  makeN4Lesson(
    57, 'v3_l57_kanji_radicals', 'N4 Kanji 1: The 7 Radical Positions',
    'Decode unfamiliar kanji at a glance by spotting their meaning clue (radical).', 'Kanji',
    [
      'Most kanji aren’t random squiggles—they are built from smaller puzzle pieces called radicals! One piece sits in a predictable spot (left, top, bottom, or wrapping around) and tells you the topic.',
      'Spot 氵 (3 drops of water) on the left? It’s about water (泳 swim, 海 sea, 酒 sake). Spot 言 (words) on the left? It’s about speech (計 measure, 語 language). Spot 疒? It’s about sickness (病, 痛). Spot 辶? It’s about roads and movement (近, 遠, 道).',
    ],
    'Spotting the radical gives you the kanji’s meaning neighborhood even before you learn its reading.',
    'Left (亻・氵・木・言) · Top (艹・宀・雨) · Upper-Left (广・疒) · Wrap (囗・門) · Bottom-Left (辶)',
    'radical position = meaning clue',
    'Once you know the 7 radical positions, new kanji become easy to recognize and remember.',
    [
      { japanese: '泳・海・酒 (氵water) / 語・計 (言 speech)', romaji: 'oyogu · umi · sake / go · kei', english: 'swim · sea · sake / language · measure', breakdown: 'Left-side radical gives the core category.' },
    ],
    [
      {
        prompt: 'Which radical means "water" in 海 (sea) and 泳 (swim)?',
        sentenceWithBlank: '海・泳 → [ _ ]',
        options: ['氵(さんずい)', '言 (ごんべん)'],
        answer: '氵(さんずい)',
        explanation: '氵 (3-drop water) sits on the left of water-related kanji.',
      },
    ]
  ),
  makeN4Lesson(
    58, 'v3_l58_kanji_keisei_compounds', 'N4 Kanji 2: Sound Clues & 2-Kanji Word Math',
    'Predict how a kanji sounds from its shared piece, and decode 2-kanji words logically.', 'Kanji',
    [
      'About 80% of all kanji are "meaning + sound" teams: one piece hints the meaning, and the other piece hints the On-yomi sound! For example, 青 (sei) gives the sound "sei" to 晴 (clear weather), 清 (pure), and 精 (spirit).',
      'And when two kanji team up into a word, they almost always follow one of 4 patterns: Opposites (大小 big-small), Similar pairs (森林 forest), Modifier+Noun (電車 electric-train), or Action+Object (帰国 return-home).',
    ],
    'One part hints meaning; the other hints sound—and 2-kanji words combine like simple word math.',
    '青 (せい): 晴・清・精 · 寺 (じ/し): 時・持・寺 · 4 Compound Patterns',
    'sound-clue kanji & 2-kanji word math',
    'Spotting these 4 patterns lets you guess the meaning of hundreds of new compound words.',
    [
      { japanese: '晴 (clear sky)・清 (pure)・精 (spirit) → all read セイ', romaji: 'sei', english: 'shared sound piece 青', breakdown: 'Sun 日 + 青 = 晴 (clear weather).' },
      { japanese: '左右 (opposite) · 森林 (similar) · 電車 (mod+head) · 帰国 (verb+obj)', romaji: 'compound math', english: '4 ways kanji pair up', breakdown: '帰 (return) + 国 (country) = return home.' },
    ],
    [
      {
        prompt: 'Which 2-kanji word pairs two opposite meanings?',
        sentenceWithBlank: '[ _ ]',
        options: ['大小 (big-small)', '電車 (electric-car)'],
        answer: '大小 (big-small)',
        explanation: '大 (big) + 小 (small) pairs two opposite meanings.',
      },
    ]
  ),
  makeN4Lesson(
    59, 'v3_l59_n4_dialogue', 'N4 Dialogue: Planning a Weekend Trip to Kyoto',
    'See how 〜てみる, 〜ておく, and 〜たら flow naturally in real conversation.', 'Reading',
    [
      'Let’s put Volume 3 into action! Listen to how two friends use 〜てみませんか ("Won’t you try ~?"), 〜たら ("If we ~"), and 〜ておきます ("I’ll do it in advance") while planning a weekend trip.',
    ],
    'Combine 〜てみる, 〜たら, and 〜ておく to plan trips smoothly.',
    '新幹線で行ったら、二時間ぐらいで着きますよ。',
    'If we go by Shinkansen, we’ll arrive in about 2 hours.',
    'Notice how natural Japanese skips pronouns and connects ideas with て-forms.',
    [
      { japanese: '今度の週末、京都へ行ってみませんか。', romaji: 'Kondo no shuumatsu, Kyouto e itte mimasen ka?', english: 'Won’t you try going to Kyoto this weekend?', breakdown: '行って + みませんか.' },
      { japanese: 'いいですね！ホテルを予約しておきますね。', romaji: 'Ii desu ne! Hoteru o yoyaku shite okimasu ne.', english: 'Sounds great! I’ll book the hotel in advance.', breakdown: '予約して + おきます.' },
    ],
    [
      {
        prompt: 'How do you say "I’ll book it in advance"?',
        sentenceWithBlank: 'ホテルを予約して [ _ ]。',
        options: ['おきます', 'みます'],
        answer: 'おきます',
        explanation: '〜ておく = do in advance.',
      },
    ]
  ),
  makeN4Lesson(
    60, 'v3_l60_volume3_reading', 'Volume 3 Capstone Reading: 日本のアルバイト',
    'Read an authentic N4 passage combining noun modification, 〜やすい/にくい, and 〜てもらう.', 'Reading',
    [
      'You have reached the end of Volume 3! Read this short passage about part-time jobs in Japan without rushing, then answer the check question.',
    ],
    'Reading short real-world stories cements everything you learned in Chapters 41–59.',
    '日本で働く外国人留学生',
    'International students working part-time in Japan',
    'Notice how アルバイトをしている modifies 留学生 ("students who are working part-time").',
    [
      { japanese: '日本でアルバイトをしている留学生がたくさんいます。', romaji: 'Nihon de arubaito o shite iru ryuugakusei ga takusan imasu.', english: 'There are many international students working part-time in Japan.', breakdown: 'アルバイトをしている + 留学生.' },
      { japanese: '最初は敬語が使いにくかったですが、店長にやさしく教えてもらいました。', romaji: 'Saisho wa keigo ga tsukainikukatta desu ga, tenchou ni yasashiku oshiete moraimashita.', english: 'At first Keigo was hard to use, but the store manager kindly taught me.', breakdown: '使いにくい + て + もらいました.' },
    ],
    [
      {
        prompt: 'What was hard for the writer at first?',
        sentenceWithBlank: '最初は [ _ ] が使いにくかったです。',
        options: ['敬語 (Keigo)', '電車 (Trains)'],
        answer: '敬語 (Keigo)',
        explanation: 'The passage says 最初は敬語が使いにくかったです.',
      },
    ]
  ),
];
