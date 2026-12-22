import { BookChapter, BookPage } from './types';

function makeAdvLesson(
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
  cultureNote?: {
    heading: string;
    tipTitle: string;
    body: string[];
    commonMistake?: { wrong: string; right: string; why: string };
  },
  extraPages: BookPage[] = []
): BookChapter {
  const pages: BookPage[] = [
    {
      kind: 'concept',
      heading: `The Simple Idea Behind ${title.split(':')[0]}`,
      body: conceptBody,
      takeaway,
    },
    { kind: 'builder', heading: title, formula, formulaMeaning, whyItWorks, examples },
  ];

  if (cultureNote) {
    pages.push({
      kind: 'culture',
      heading: cultureNote.heading,
      tipTitle: cultureNote.tipTitle,
      body: cultureNote.body,
      commonMistake: cultureNote.commonMistake,
    });
  }

  pages.push(...extraPages);

  pages.push({
    kind: 'workbook_fill',
    heading: 'Chapter Workbook · Practice Drills',
    instructions: 'Pick the natural N2/N1 expression that fits best.',
    exercises,
  });

  return {
    id,
    partNumber: 5,
    partTitle: 'Volume 5 · Advanced Expression & Full N2–N1 Mastery (Chapters 81–100)',
    chapterNumber,
    title,
    subtitle,
    tag,
    pages,
    quickCheck: exercises.map((drill, idx) => ({
      prompt: drill.prompt,
      audioText: examples[idx]?.japanese || examples[0]?.japanese || drill.answer,
      options: drill.options.map((o) => ({ label: o, isCorrect: o === drill.answer })),
      gentleTip: drill.explanation,
    })),
  };
}

export const VOLUME_5_N2_N1: BookChapter[] = [
  makeAdvLesson(
    81,
    'v5_l81_nioite_nikanshite',
    'Formal Connectors: 〜において・〜に関して・〜に対して',
    'Upgrade everyday で, に, and について into crisp, grown-up news & business Japanese.',
    'Grammar',
    [
      'Imagine putting on a suit for an important speech. Everyday particles like で ("at"), に ("to"), and について ("about") have formal "suit-and-tie" versions.',
      '• 〜において = formal "in / at" (a place, time, or situation).',
      '• 〜に関して = formal "regarding / about" a topic.',
      '• 〜に対して = "toward" a person/group, OR "in contrast to" (comparing two opposite things).',
    ],
    'Think of において = "in/at", に関して = "about", and に対して = "toward / compared to".',
    '[Noun] + において / に関して / に対して',
    'in/at ~ · regarding ~ · toward / in contrast to ~',
    'Add の before a noun: 東京においての会議 → 東京における会議 (における is the noun-linking form of において!).',
    [
      { japanese: '会議は東京において行われます。', romaji: '', english: 'The conference will be held in Tokyo.', breakdown: '東京 + において (formal で).' },
      { japanese: 'この問題に関して、ご意見をお聞かせください。', romaji: '', english: 'Please share your opinion regarding this issue.', breakdown: '問題 + に関して (formal について).' },
      { japanese: '兄が静かなのに対して、弟はとてもにぎやかだ。', romaji: '', english: 'In contrast to my quiet older brother, my younger brother is very lively.', breakdown: 'の + に対して (contrast).' },
    ],
    [
      {
        prompt: 'Formal version of について ("regarding"):',
        sentenceWithBlank: '新しい計画 [ _ ] 説明します。',
        options: ['に関して', 'において', 'に対して', 'にわたって'],
        answer: 'に関して',
        explanation: 'に関して = regarding/about; において = in/at (place or time); に対して = toward / in contrast to; にわたって = spanning over.',
      },
      {
        prompt: 'Link において directly before a noun ("life in Japan"):',
        sentenceWithBlank: '日本 [ _ ] 生活',
        options: ['における', 'においての', 'に関する', 'に対する'],
        answer: 'における',
        explanation: 'Before a noun, において becomes における in standard written Japanese.',
      },
    ],
    {
      heading: 'Watch Out: において vs. における',
      tipTitle: 'Why standard prose uses における + Noun instead of においての',
      body: [
        'When において sits before a verb ("held in Tokyo"), use において. When it modifies a noun directly ("problems in modern society"), standard written Japanese uses における (現代社会における問題) rather than the clunky においての.',
      ],
    }
  ),

  makeAdvLesson(
    82,
    'v5_l82_wakedehanai',
    'Nuanced Logic with わけ: 〜わけではない・〜わけがない・〜わけにはいかない',
    'Say "it’s not that...", "no way!", and "I can’t bring myself to..." like a native.',
    'Grammar',
    [
      'わけ literally means "a logical reason". Think of it like a puzzle piece that explains WHY.',
      '• 〜わけではない = "It’s NOT that ~" (softly clearing up a misunderstanding: "I’m busy, not that I hate you").',
      '• 〜わけがない = "There is NO reason/way that ~" (100% impossible!).',
      '• 〜わけにはいかない = "Because of rules/social duty, I can’t ~" (even if I want to!).',
    ],
    'わけではない = "not necessarily"; わけがない = "impossible!"; わけにはいかない = "can’t (duty/reason)".',
    '[Plain (な-Adj + な / Noun + の)] + わけではない / わけがない / わけにはいかない',
    'not necessarily ~ · impossible that ~ · cannot afford to ~',
    'Attach な after な-adjectives (ひまなわけではない) and の/という after nouns.',
    [
      { japanese: '甘いものが嫌いなわけではありません。', romaji: '', english: 'It’s not that I dislike sweets (I’m just on a diet).', breakdown: '嫌いな + わけではありません.' },
      { japanese: 'こんな難しい漢字、小学生に読めるわけがない。', romaji: '', english: 'There’s no way an elementary schooler can read such hard kanji.', breakdown: '読める + わけがない.' },
      { japanese: '大事な会議があるから、休むわけにはいかない。', romaji: '', english: 'Because there is an important meeting, I can’t just take the day off.', breakdown: '休む + わけにはいかない.' },
    ],
    [
      {
        prompt: '"It’s not that I don’t want to go (I just have no money)."',
        sentenceWithBlank: '行きたくない [ _ ]。',
        options: ['わけではありません', 'わけがありません', 'わけにはいきません', 'わけではありませんか'],
        answer: 'わけではありません',
        explanation: 'Clearing up a misunderstanding ("not that...") = わけではありません. わけがありません = impossible; わけにはいきません = cannot due to duty/rules.',
      },
      {
        prompt: '"Since I promised, I cannot break it."',
        sentenceWithBlank: '約束したから、やぶる [ _ ]。',
        options: ['わけにはいかない', 'わけがない', 'わけではない', 'わけだ'],
        answer: 'わけにはいかない',
        explanation: 'Social/moral duty preventing an action = わけにはいかない.',
      },
    ]
  ),

  makeAdvLesson(
    83,
    'v5_l83_nimokakawarazu',
    'Strong Contrast: 〜にもかかわらず・〜一方で・〜反面',
    'Say "even though / despite" and "on the other hand" clearly in essays and talks.',
    'Grammar',
    [
      'When two facts bump into each other like opposites, Japanese uses grown-up contrast connectors:',
      '• 〜にもかかわらず = "Despite ~ / In spite of ~" (stronger and more formal than のに).',
      '• 〜一方で = "On the one hand ~, while on the other hand ~" (comparing two sides fairly).',
      '• 〜反面（はんめん）= "On the flip side" (showing the good AND bad side of the same thing).',
    ],
    'にもかかわらず = "despite"; 一方で = "on the other hand"; 反面 = "on the flip side".',
    '[Plain (Noun/な-Adj drop だ!)] + にもかかわらず · [Plain] + 一方で / 反面',
    'despite ~ · while on the other hand ~',
    'Watch out: Nouns and な-adjectives go DIRECTLY before にもかかわらず with NO だ or な (病気にもかかわらず)!',
    [
      { japanese: '大雨にもかかわらず、多くの人が集まった。', romaji: '', english: 'Despite the heavy rain, many people gathered.', breakdown: '大雨 (no だ!) + にもかかわらず.' },
      { japanese: '便利な一方で、問題点もある。', romaji: '', english: 'While it is convenient, there are also drawbacks.', breakdown: '便利な + 一方で.' },
      { japanese: '一人暮らしは自由な反面、さびしいこともある。', romaji: '', english: 'Living alone is free, yet on the flip side it can be lonely.', breakdown: '自由な + 反面.' },
    ],
    [
      {
        prompt: '"Despite being busy, she helped me."',
        sentenceWithBlank: '忙しい [ _ ]、手伝ってくれた。',
        options: ['にもかかわらず', 'によって', 'に基づいて', 'に関して'],
        answer: 'にもかかわらず',
        explanation: 'にもかかわらず = in spite of / despite.',
      },
      {
        prompt: 'Connect a noun (休み) to にもかかわらず:',
        sentenceWithBlank: '休み [ _ ]、彼は働いている。',
        options: ['にもかかわらず', 'だにもかかわらず', 'なにもかかわらず', 'のにもかかわらず'],
        answer: 'にもかかわらず',
        explanation: 'Nouns attach directly before にもかかわらず with no だ, な, or の.',
      },
    ]
  ),

  makeAdvLesson(
    84,
    'v5_l84_tsutsuaru_kaneru',
    'Ongoing Shifts (〜つつある) & Polite Refusals (〜かねる)',
    'Describe slow changes happening right now, and say "I’m afraid I can’t" politely.',
    'Grammar',
    [
      '• 〜つつある is like watching a flower slowly open in time-lapse: it means "gradually changing / steadily ~ing" (always used with verbs of change like 変わる, 増える, 減る).',
      '• 〜かねる is the polite cushion Japanese customer service uses when saying "I’m sorry, I cannot do that" (literally "hard to do").',
    ],
    '〜つつある = "steadily ~ing"; 〜かねます = polite "unable to ~".',
    '[Verb ます-stem] + つつある / かねる (polite: かねます)',
    'is steadily ~ing · unable / hesitant to ~',
    'Both attach directly to the ます-stem (drop ます): 変わります → 変わり + つつある.',
    [
      { japanese: '働き方は大きく変わりつつある。', romaji: '', english: 'Ways of working are steadily changing.', breakdown: '変わり + つつある.' },
      { japanese: 'そのご質問にはお答えしかねます。', romaji: '', english: 'We are unable to answer that question.', breakdown: 'お答えし + かねます.' },
      { japanese: '少し考えさせてください。今すぐは決めかねます。', romaji: '', english: 'Please let me think. I cannot decide right now.', breakdown: '決め + かねます.' },
    ],
    [
      {
        prompt: 'Polite refusal: "I’m afraid I cannot decide right now."',
        sentenceWithBlank: '今すぐは決め [ _ ]。',
        options: ['かねます', 'つつあります', 'ざるを得ません', 'にほかなりません'],
        answer: 'かねます',
        explanation: '〜かねます = politely unable to.',
      },
      {
        prompt: '"The city’s population is gradually increasing."',
        sentenceWithBlank: '人口が増え [ _ ]。',
        options: ['つつある', 'かねる', 'てやまない', 'ばかりだ'],
        answer: 'つつある',
        explanation: 'Ongoing gradual change = 〜つつある.',
      },
    ]
  ),

  makeAdvLesson(
    85,
    'v5_l85_koto_patterns',
    'Rule & Reassurance: 〜ことになっている・〜ことはない・〜ことだ',
    'Talk about official rules, reassure someone ("no need to!"), and give advice.',
    'Grammar',
    [
      'Turning a verb into a "thing" with こと lets you express big life rules easily:',
      '• 〜ことになっている = "It’s the rule / schedule that ~" (something already decided by school, work, or society).',
      '• 〜ことはない = "There is NO need to ~" (friendly reassurance: "Don’t worry!").',
      '• 〜ことだ = "The best thing to do is ~" (giving strong, caring advice).',
    ],
    'ことになっている = rule/schedule; ことはない = no need to; ことだ = should/best to.',
    '[Dictionary / ない Verb] + ことになっている / ことはない / ことだ',
    'is scheduled/required · no need to · should ~',
    'Compare: ことにしている (MY personal habit) vs. ことになっている (an official rule/schedule).',
    [
      { japanese: 'このビルの中は禁煙ということになっている。', romaji: '', english: 'The rule is that this building is non-smoking.', breakdown: 'ことになっている = established rule.' },
      { japanese: 'そんなに心配することはありませんよ。', romaji: '', english: 'There is no need to worry so much.', breakdown: '心配する + ことはありません.' },
      { japanese: '早く治したければ、ゆっくり休むことだ。', romaji: '', english: 'If you want to recover fast, the thing to do is rest well.', breakdown: '休む + ことだ (advice).' },
    ],
    [
      {
        prompt: '"There is no need to hurry."',
        sentenceWithBlank: 'そんなに急ぐ [ _ ]。',
        options: ['ことはありません', 'ことになっています', 'ことにしています', 'ことではありません'],
        answer: 'ことはありません',
        explanation: '〜ことはない = there is no need to.',
      },
      {
        prompt: '"It’s the company rule that we wear uniforms."',
        sentenceWithBlank: '会社で制服を着る [ _ ]。',
        options: ['ことになっている', 'ことはない', 'ことにしている', 'ことだ'],
        answer: 'ことになっている',
        explanation: 'Established rule = 〜ことになっている (vs. ことにしている = personal habit).',
      },
    ]
  ),

  makeAdvLesson(
    86,
    'v5_l86_n2_time_order',
    'Exact Timing: 〜た途端・〜うちに・〜て初めて',
    'Say "the exact instant ~", "while it’s still ~", and "only after ~ did I realize".',
    'Grammar',
    [
      '• 〜た途端（に） = "The split-second I did A, B suddenly happened!" (like flipping a light switch).',
      '• 〜うちに = "While this temporary window is still open, do B!" ("Eat it while it’s hot!").',
      '• 〜て初めて = "Only AFTER doing A did I finally realize/feel B."',
    ],
    'た途端 = the instant; うちに = while it lasts; て初めて = only after ~.',
    '[Verb た] + 途端 · [Plain/ない] + うちに · [Verb て] + 初めて',
    'the instant ~ · while ~ · only after ~',
    'Remember: 〜た途端 ALWAYS describes an unexpected, sudden event right after A (never a planned action like "the instant I got home, I will eat").',
    [
      { japanese: '窓を開けた途端、冷たい風が入ってきた。', romaji: '', english: 'The instant I opened the window, cold wind rushed in.', breakdown: '開けた + 途端.' },
      { japanese: '忘れないうちに、メモしよう。', romaji: '', english: 'Let’s take a note before I forget.', breakdown: '忘れない + うちに.' },
      { japanese: '日本に来て初めて、地震を経験した。', romaji: '', english: 'Only after coming to Japan did I experience an earthquake for the first time.', breakdown: '来て + 初めて.' },
    ],
    [
      {
        prompt: '"Drink the coffee while it’s hot."',
        sentenceWithBlank: 'コーヒーが [ _ ] 飲んでください。',
        options: ['熱いうちに', '熱い途端に', '熱いて初めて', '熱いばかりに'],
        answer: '熱いうちに',
        explanation: '〜うちに = while a temporary state lasts.',
      },
      {
        prompt: '"The instant I stood up, I felt dizzy."',
        sentenceWithBlank: '立ち上がった [ _ ]、めまいがした。',
        options: ['途端', 'うちに', '初めて', 'ばかりに'],
        answer: '途端',
        explanation: 'Sudden event right after an action = 〜た途端.',
      },
    ]
  ),

  makeAdvLesson(
    87,
    'v5_l87_n2_degree_limit',
    'Degree & Blame: 〜ほど・〜ばかりに・〜に限って',
    'Say "so much that...", "just because (unfortunately)", and "of all times/people!".',
    'Grammar',
    [
      '• 〜ほど = "To the extent that..." ("I laughed so hard that tears came out!").',
      '• 〜ばかりに = "Just because of one little thing, something BAD happened!"',
      '• 〜に限って = "Of all days / of all people, why THIS one?!" (Murphy’s Law in Japanese!).',
    ],
    'ほど = so ~ that...; ばかりに = just because (bad result); に限って = of all things!',
    '[Plain] + ほど / ばかりに · [Noun] + に限って',
    'to the extent ~ · simply because ~ · of all ~',
    '〜ばかりに ALWAYS ends in a regrettable or negative outcome.',
    [
      { japanese: '涙が出るほど笑った。', romaji: '', english: 'I laughed so hard that tears came out.', breakdown: '出る + ほど.' },
      { japanese: '急いでいたばかりに、財布を忘れてしまった。', romaji: '', english: 'Just because I was rushing, I ended up forgetting my wallet.', breakdown: '急いでいた + ばかりに.' },
      { japanese: '傘を持っていない日に限って、雨が降る。', romaji: '', english: 'Of all days, it rains on the day I don’t have an umbrella!', breakdown: '日 + に限って.' },
    ],
    [
      {
        prompt: '"It was so delicious I couldn’t stop eating."',
        sentenceWithBlank: 'おどろく [ _ ] おいしかった。',
        options: ['ほど', 'ばかりに', 'に限って', 'ものの'],
        answer: 'ほど',
        explanation: '〜ほど = to the extent that.',
      },
      {
        prompt: '"Just because I spoke honestly, he got angry."',
        sentenceWithBlank: '正直に話した [ _ ]、怒られてしまった。',
        options: ['ばかりに', 'ほど', 'だけに', 'せいか'],
        answer: 'ばかりに',
        explanation: 'Unintended negative result from one cause = 〜ばかりに.',
      },
    ]
  ),

  makeAdvLesson(
    88,
    'v5_l88_n2_stance',
    'Viewpoint & Basis: 〜に基づいて・〜にとって・〜として',
    'Explain what your idea is based on, who it matters to, and what role someone has.',
    'Grammar',
    [
      '• 〜に基づいて = "Based on ~" (building your idea on solid facts or survey results).',
      '• 〜にとって = "For ~ / From ~’s point of view" (expressing an opinion or value judgment).',
      '• 〜として = "As ~ / In the role of ~" ("I came to Japan as a student").',
    ],
    'に基づいて = based on; にとって = for (perspective); として = as (role).',
    '[Noun] + に基づいて / にとって / として',
    'based on ~ · for ~ · as ~',
    'Never confuse にとって (opinion/feeling: 私にとって大切) with に対して (action toward someone: 客に対して丁寧).',
    [
      { japanese: '調査の結果に基づいて、計画を立てます。', romaji: '', english: 'We will make a plan based on the survey results.', breakdown: '結果 + に基づいて.' },
      { japanese: '私にとって、家族が一番大切です。', romaji: '', english: 'To me, family is the most important thing.', breakdown: '私 + にとって.' },
      { japanese: '彼は留学生として日本へ来た。', romaji: '', english: 'He came to Japan as an exchange student.', breakdown: '留学生 + として.' },
    ],
    [
      {
        prompt: '"He works as an engineer."',
        sentenceWithBlank: '彼はエンジニア [ _ ] 働いている。',
        options: ['として', 'にとって', 'に対して', 'に基づいて'],
        answer: 'として',
        explanation: 'Role or capacity = として.',
      },
      {
        prompt: '"For beginners, this book is very easy to read."',
        sentenceWithBlank: '初心者 [ _ ]、この本はとても読みやすい。',
        options: ['にとって', 'に基づいて', 'として', 'に対して'],
        answer: 'にとって',
        explanation: 'From someone’s standpoint = にとって.',
      },
    ]
  ),

  makeAdvLesson(
    89,
    'v5_l89_n2_kanji_abstract',
    'N2 Kanji: Society, Economy, Environment & Logic',
    'Read newspapers, essays, and work emails by mastering core 2-kanji words.',
    'Kanji',
    [
      'Big N2 words look scary until you break each 2-kanji word into two tiny pictures you already know!',
      '• 経済 (pass + save = economy) · 政治 (govern + rule = politics) · 環境 (ring + border = environment).',
      '• 影響 (shadow + echo = influence/impact) · 解決 (untie + decide = solution) · 発展 (emit + unfold = development).',
    ],
    'Break every 2-kanji compound into its two root meanings—your brain already knows the pieces.',
    '経済・政治・環境・影響・技術・情報・解決・発展',
    'economy · politics · environment · impact · technology · info · solution · development',
    'Almost all abstract N2 compounds read with On-yomi + On-yomi and turn into verbs with する (解決する, 発展する).',
    [
      { japanese: '新しい技術が社会に大きな影響を与えている。', romaji: '', english: 'New technology is having a major impact on society.', breakdown: '技術 (ぎじゅつ), 影響 (えいきょう).' },
      { japanese: '環境問題を解決するために努力している。', romaji: '', english: 'We are working hard to solve environmental problems.', breakdown: '環境 (かんきょう), 解決 (かいけつ).' },
    ],
    [
      {
        prompt: 'How do you read 影響 ("impact / influence")?',
        sentenceWithBlank: '影響 = [ _ ]',
        options: ['えいきょう', 'かんきょう', 'えいぎょう', 'きょうえい'],
        answer: 'えいきょう',
        explanation: '影響 = eikyou (influence/impact); 環境 = kankyou (environment); 営業 = eigyou (sales/business).',
      },
      {
        prompt: 'Which word means "to solve"?',
        sentenceWithBlank: '問題を [ _ ] する。',
        options: ['解決 (かいけつ)', '発展 (はってん)', '影響 (えいきょう)', '政治 (せいじ)'],
        answer: '解決 (かいけつ)',
        explanation: '解 (untie) + 決 (decide) = 解決 (solve).',
      },
    ]
  ),

  makeAdvLesson(
    90,
    'v5_l90_n2_dialogue',
    'N2 Business Dialogue: Reviewing a Project at a Meeting',
    'Hear how native speakers blend に関して, わけではない, つつある, and ことにする.',
    'Reading',
    [
      'In real meetings, Japanese speakers never sound robotic—they soften bad news with 〜わけではありません and show progress with 〜つつあります.',
      'Listen to how polite business Japanese flows smoothly without sounding stiff.',
    ],
    'Combine に関して ("regarding") + つつある ("steadily improving") + わけではない ("not that...") in meetings.',
    'スケジュールに関して、一点確認させてください。',
    'Regarding the schedule, please let me confirm one point.',
    'Notice the polite causative 確認させてください ("please let me confirm").',
    [
      { japanese: '新しいシステムに関して、少しずつ改善されつつあります。', romaji: '', english: 'Regarding the new system, it is steadily being improved.', breakdown: 'に関して + つつあります.' },
      { japanese: 'ただ、問題がゼロになったわけではありません。', romaji: '', english: 'However, it’s not that the problems have dropped to zero.', breakdown: 'わけではありません.' },
      { japanese: '調査の結果に基づいて、来週もう一度話し合うことにしましょう。', romaji: '', english: 'Based on the survey results, let’s decide to discuss it again next week.', breakdown: 'に基づいて + ことにしましょう.' },
    ],
    [
      {
        prompt: 'What does 改善されつつあります mean?',
        sentenceWithBlank: 'システムが改善され [ _ ]。',
        options: [
          'つつあります (steadily being improved)',
          'かねます (cannot be improved)',
          'ざるを得ません (must be improved)',
          'てやみません (sincerely wish to improve)',
        ],
        answer: 'つつあります (steadily being improved)',
        explanation: '〜つつある = steadily progressing.',
      },
    ]
  ),

  makeAdvLesson(
    91,
    'v5_l91_zaru_o_enai',
    'N1 Inevitability: 〜ざるを得ない・〜余儀なくされる・〜ほかない',
    'Say "I have no choice left but to do this" in formal speeches and essays.',
    'Grammar',
    [
      'Sometimes life backs you into a corner and there is only ONE door out!',
      '• 〜ざるを得ない = "I have no choice but to ~" (even if I really don’t want to!).',
      '• 〜余儀なくされる = "To be forced by circumstances to ~" (used in news reports about companies, typhoons, or budgets).',
      '• 〜ほか（は）ない = "There is nothing else to do but ~".',
    ],
    'ざるを得ない = "have no choice but to"; する becomes せざるを得ない (NOT しざる!).',
    '[Verb ない-stem] + ざるを得ない (する → せざるを得ない) · [Noun] + を余儀なくされる',
    'cannot help but ~ · be forced to ~',
    'Old Japanese negative ざる + 得ない ("cannot get out of"). Only する is irregular: せざるを得ない.',
    [
      { japanese: '台風のため、イベントを中止せざるを得ません。', romaji: '', english: 'Due to the typhoon, we have no choice but to cancel the event.', breakdown: 'する → せざるを得ません.' },
      { japanese: '予算不足で計画の変更を余儀なくされた。', romaji: '', english: 'Due to lack of budget, we were forced to change the plan.', breakdown: 'を余儀なくされる = be forced to.' },
      { japanese: '電車が止まったので、歩いて帰るほかない。', romaji: '', english: 'Since the trains stopped, there’s nothing to do but walk home.', breakdown: '辞書形 + ほかない.' },
    ],
    [
      {
        prompt: 'N1 Exam Trap · Correct form with する:',
        sentenceWithBlank: 'イベントを中止 [ _ ]。',
        options: ['せざるを得ない', 'しざるを得ない', 'すざるを得ない', 'するざるを得ない'],
        answer: 'せざるを得ない',
        explanation: 'する ALWAYS becomes せざるを得ない (never しざる).',
      },
      {
        prompt: '"Due to snow, the flight was forced to cancel."',
        sentenceWithBlank: '大雪のため、欠航を [ _ ]。',
        options: ['余儀なくされた', 'ほかない', 'せざるを得ない', 'かねない'],
        answer: '余儀なくされた',
        explanation: 'Noun + を余儀なくされる = be forced by circumstances.',
      },
    ]
  ),

  makeAdvLesson(
    92,
    'v5_l92_nihokanaranai',
    'N1 Strong Feelings & Root Causes: 〜にほかならない・〜てやまない・〜を禁じ得ない',
    'Point directly to the ONE true reason, or share a deep heartfelt feeling.',
    'Grammar',
    [
      '• 〜にほかならない = "It is NOTHING OTHER THAN ~!" (pointing a giant spotlight at the one true cause).',
      '• 〜てやまない = "I never stop ~ing" (a warm, heartfelt wish or deep admiration, like wishing for someone’s happiness).',
      '• 〜を禁じ得ない = "I cannot hold back [tears / surprise / anger]" (an emotion bubbling up that you can’t stop!).',
    ],
    'にほかならない = nothing other than; てやまない = sincerely wish; を禁じ得ない = can’t help feeling.',
    '[Noun/から] + にほかならない · [て] + やまない · [Emotion Noun] + を禁じ得ない',
    'is nothing other than ~ · endlessly wish ~ · cannot help feeling ~',
    'These three patterns appear constantly in N1 reading passages, speeches, and editorials.',
    [
      { japanese: '成功したのは、毎日の努力の結果にほかならない。', romaji: '', english: 'Succeeding is nothing other than the result of daily effort.', breakdown: '結果 + にほかならない.' },
      { japanese: '皆様のご健康を願ってやみません。', romaji: '', english: 'I sincerely wish for everyone’s good health.', breakdown: '願って + やみません.' },
      { japanese: 'そのニュースを聞いて、驚きを禁じ得なかった。', romaji: '', english: 'Hearing that news, I could not help feeling shocked.', breakdown: '驚き + を禁じ得なかった.' },
    ],
    [
      {
        prompt: '"This is nothing other than a miracle."',
        sentenceWithBlank: 'これは奇跡 [ _ ]。',
        options: ['にほかならない', 'てやまない', 'を禁じ得ない', 'にすぎない'],
        answer: 'にほかならない',
        explanation: '〜にほかならない = is nothing other than ~ (vs. にすぎない = is merely ~).',
      },
      {
        prompt: '"I cannot hold back my sympathy."',
        sentenceWithBlank: '同情 [ _ ]。',
        options: ['を禁じ得ない', 'にほかならない', 'てやまない', 'を余儀なくされる'],
        answer: 'を禁じ得ない',
        explanation: 'Emotion noun + を禁じ得ない = cannot suppress the feeling.',
      },
    ]
  ),

  makeAdvLesson(
    93,
    'v5_l93_fumaete_monono',
    'N1 Logic & Concession: 〜を踏まえて・〜ものの・〜とはいえ',
    'Build arguments on solid facts and say "although / even though" like a pro.',
    'Grammar',
    [
      '• 〜を踏まえて literally means "stepping firmly on top of ~" — it means "taking [facts/feedback] into account, we do B".',
      '• 〜ものの = "Although A is true, B..." (the formal cousin of けど/のに).',
      '• 〜とはいえ = "Even though it’s called A / Granted that A, still B..." ("Even though it’s spring, it’s still cold!").',
    ],
    'を踏まえて = taking into account; ものの = although; とはいえ = even though/granted.',
    '[Noun] + を踏まえて · [Plain] + ものの · [Plain / Noun] + とはいえ',
    'based on ~ · although ~ · even though ~',
    'Remember: ものの connects after verbs/adjectives in plain form (なったものの); とはいえ works directly after nouns too (春とはいえ).',
    [
      { japanese: '前回の反省を踏まえて、新しい案を作りました。', romaji: '', english: 'Taking our past reflection into account, we made a new proposal.', breakdown: '反省 + を踏まえて.' },
      { japanese: '春になったものの、まだ寒い日が続いている。', romaji: '', english: 'Although spring has arrived, cold days still continue.', breakdown: 'なった + ものの.' },
      { japanese: '簡単だとはいえ、油断してはいけない。', romaji: '', english: 'Even though it’s easy, we must not get careless.', breakdown: '簡単だ + とはいえ.' },
    ],
    [
      {
        prompt: '"Although I bought the book, I haven’t read it."',
        sentenceWithBlank: '本を買った [ _ ]、まだ読んでいない。',
        options: ['ものの', 'を踏まえて', 'ばかりに', 'とはいえ'],
        answer: 'ものの',
        explanation: '〜ものの = although (written/formal).',
      },
      {
        prompt: '"Even though it’s already April, snow fell."',
        sentenceWithBlank: '四月 [ _ ]、雪が降った。',
        options: ['とはいえ', 'を踏まえて', 'ものの', 'ばかりに'],
        answer: 'とはいえ',
        explanation: 'Noun + とはいえ = even though it is ~ (ものの cannot attach directly to a bare noun without だ/である).',
      },
    ]
  ),

  makeAdvLesson(
    94,
    'v5_l94_nishitewa_nishitemo',
    'N1 Evaluation: 〜にしては・〜にしても・〜ばこそ',
    'Express surprise ("for a beginner!"), grant a point ("even if"), and highlight the ONE reason ("precisely because!").',
    'Grammar',
    [
      '• 〜にしては = "For a ~, that’s surprising!" ("For someone who started 3 months ago, your Japanese is amazing!").',
      '• 〜にしても = "Even granting that ~, still..." ("Even if you were busy, you could have texted!").',
      '• 〜ばこそ = "Precisely BECAUSE A is true, B!" (strong emotional emphasis: "Precisely because I care about you, I’m telling you this!").',
    ],
    'にしては = surprisingly for ~; にしても = even if ~; ばこそ = precisely because ~.',
    '[Plain/Noun] + にしては / にしても · [Conditional ば] + こそ',
    'for a ~ · even if ~ · precisely because ~',
    'Watch the difference: にしては compares reality against a standard; にしても concedes a point and still criticizes/adds something.',
    [
      { japanese: '日本に来て半年にしては、日本語がとても上手ですね。', romaji: '', english: 'For only half a year in Japan, your Japanese is very good!', breakdown: '半年 + にしては.' },
      { japanese: '忙しいにしても、連絡くらいはできたはずだ。', romaji: '', english: 'Even if you were busy, you could have at least contacted me.', breakdown: '忙しい + にしても.' },
      { japanese: 'あなたのことを思えばこそ、厳しく言うのです。', romaji: '', english: 'It is precisely because I care about you that I speak strictly.', breakdown: '思えば + こそ.' },
    ],
    [
      {
        prompt: '"For a beginner, he reads fast."',
        sentenceWithBlank: '初心者 [ _ ]、読むのが速い。',
        options: ['にしては', 'にしても', 'にとって', 'として'],
        answer: 'にしては',
        explanation: 'Surprising compared to a standard = にしては.',
      },
      {
        prompt: '"Precisely because it’s difficult, it’s worth trying."',
        sentenceWithBlank: '難しければ [ _ ]、やる価値がある。',
        options: ['こそ', 'にしては', 'にしても', 'ほど'],
        answer: 'こそ',
        explanation: 'Conditional ば + こそ = precisely because!',
      },
    ]
  ),

  makeAdvLesson(
    95,
    'v5_l95_n1_limits_extremes',
    'N1 Extremes: 〜極まりない・〜に堪えない・〜に足る・〜てからというもの',
    'Read formal literary, editorial, and news expressions with zero confusion.',
    'Grammar',
    [
      '• 〜極まりない（きわまりない） = "Extremely / Utterly ~!" (at the very edge—usually negative like "utterly rude" or "extremely dangerous").',
      '• 〜に堪えない（にたえない） = "Unbearable to watch/hear" OR "Deeply grateful/regretful".',
      '• 〜に足る（にたる） = "Worthy of ~" ("a person worthy of trust").',
      '• 〜てからというもの = "Ever since A happened, everything changed!"',
    ],
    '極まりない = utterly; に足る = worthy of; てからというもの = ever since ~.',
    '[な-Adj stem] + 極まりない · [Dict/Noun] + に足る · [て] + からというもの',
    'extremely ~ · worthy of ~ · ever since ~',
    'Notice that 極まりない takes the stem of a な-adjective WITHOUT な or だ (失礼極まりない, 危険極まりない).',
    [
      { japanese: 'そのような行為は失礼極まりない。', romaji: '', english: 'Such behavior is utterly rude.', breakdown: '失礼 + 極まりない.' },
      { japanese: '彼は信頼するに足る人物だ。', romaji: '', english: 'He is a person worthy of trust.', breakdown: '信頼する + に足る.' },
      { japanese: '子どもが生まれてからというもの、生活が一変した。', romaji: '', english: 'Ever since our child was born, life completely changed.', breakdown: '生まれて + からというもの.' },
    ],
    [
      {
        prompt: '"Worthy of reading" (from 読む):',
        sentenceWithBlank: '読む [ _ ] 本だ。',
        options: ['に足る', '極まりない', 'に堪えない', 'てやまない'],
        answer: 'に足る',
        explanation: '〜に足る = worthy of ~.',
      },
      {
        prompt: '"Ever since moving here, I’ve been sleeping well."',
        sentenceWithBlank: 'ここに引っ越して [ _ ]、よく眠れる。',
        options: ['からというもの', 'に足る', 'ばかりに', 'とはいえ'],
        answer: 'からというもの',
        explanation: '〜てからというもの = ever since ~ (major shift).',
      },
    ]
  ),

  makeAdvLesson(
    96,
    'v5_l96_n1_conditional_formal',
    'N1 Special Conditions: 〜とあって・〜なくしては・〜であれ・〜に至るまで',
    'Master high-level newspaper leads, speeches, and sweeping statements.',
    'Grammar',
    [
      '• 〜とあって = "Because it’s a special occasion/reason..." (explaining why crowds gathered or prices spiked).',
      '• 〜なくしては = "Without ~, it would be impossible!"',
      '• 〜であれ = "Whoever / Whatever / No matter who ~" ("Even if it’s the president...").',
      '• 〜に至るまで = "All the way down to even tiny details!"',
    ],
    'とあって = due to special occasion; なくしては = without; であれ = no matter who/what.',
    '[Plain] + とあって · [Noun] + なくしては / であれ / に至るまで',
    'because of ~ · without ~ · no matter ~ · even down to ~',
    'In JLPT N1, 〜なくしては almost always ends in a negative potential verb (あり得ない, 語れない, できない).',
    [
      { japanese: '連休初日とあって、空港は大勢の人でにぎわっていた。', romaji: '', english: 'Being the first day of the long holiday, the airport was bustling with crowds.', breakdown: '連休初日 + とあって.' },
      { japanese: 'チームワークなくしては、この成功はあり得なかった。', romaji: '', english: 'Without teamwork, this success would not have been possible.', breakdown: 'なくしては + あり得なかった.' },
      { japanese: '理由が何であれ、遅刻は許されない。', romaji: '', english: 'Whatever the reason may be, being late is not forgiven.', breakdown: '何 + であれ.' },
    ],
    [
      {
        prompt: '"Without your help, I couldn’t have done it."',
        sentenceWithBlank: 'あなたの協力 [ _ ]、できなかった。',
        options: ['なくしては', 'とあって', 'であれ', 'に至るまで'],
        answer: 'なくしては',
        explanation: '〜なくしては = without ~ (typically paired with a negative potential).',
      },
      {
        prompt: '"No matter who it is, everyone must follow the rules."',
        sentenceWithBlank: '誰 [ _ ]、ルールを守らなければならない。',
        options: ['であれ', 'とあって', 'なくしては', 'にしては'],
        answer: 'であれ',
        explanation: 'Question word + であれ = whoever / whatever.',
      },
    ]
  ),

  makeAdvLesson(
    97,
    'v5_l97_n1_kanji_precision',
    'N1 Kanji & 四字熟語 (4-Character Idioms)',
    'Read academic essays, policy news, and classic 4-character idioms effortlessly.',
    'Kanji',
    [
      'N1 reading passages love crisp 2-kanji policy words and 4-kanji idioms (四字熟語 / よじじゅくご) that pack a whole story into 4 characters!',
      '• 議論 (debate) · 批判 (critique) · 矛盾 (spear + shield = contradiction) · 把握 (grasp) · 克服 (overcome) · 貢献 (contribute).',
      '• 四字熟語: 一石二鳥 (two birds with one stone), 以心伝心 (mind-to-mind understanding), 自業自得 (you reap what you sow).',
    ],
    'Even 4-character idioms make instant sense when you read them as two 2-kanji halves (一石 + 二鳥 = 1 stone, 2 birds!).',
    '議論・批判・矛盾・把握・克服・貢献 / 一石二鳥・以心伝心',
    'debate · critique · contradiction · grasp · overcome · contribute / 4-kanji idioms',
    'Fun origin: 矛盾 (mujun, contradiction) comes from an ancient merchant who claimed his spear could pierce anything AND his shield could block anything!',
    [
      { japanese: '現状を正確に把握した上で、課題を克服する必要がある。', romaji: '', english: 'After accurately grasping the current situation, we need to overcome the challenges.', breakdown: '把握 (はあく), 克服 (こくふく).' },
      { japanese: '散歩しながら買い物もできて、まさに一石二鳥だ。', romaji: '', english: 'Getting exercise while shopping is truly two birds with one stone.', breakdown: '一石二鳥 (いっせきにちょう).' },
    ],
    [
      {
        prompt: 'How do you read 把握 ("grasp / understand")?',
        sentenceWithBlank: '把握 = [ _ ]',
        options: ['はあく', 'こくふく', 'ひはん', 'こうけん'],
        answer: 'はあく',
        explanation: '把握 = haaku; 克服 = kokufuku; 批判 = hihan; 貢献 = kouken.',
      },
      {
        prompt: 'Which 4-kanji idiom means "contradiction" (spear vs. shield)?',
        sentenceWithBlank: '話に [ _ ] がある。',
        options: ['矛盾 (むじゅん)', '一石二鳥', '以心伝心', '自業自得'],
        answer: '矛盾 (むじゅん)',
        explanation: '矛 (spear) + 盾 (shield) = 矛盾 (contradiction).',
      },
    ]
  ),

  makeAdvLesson(
    98,
    'v5_l98_idioms_and_suffixes',
    'Everyday Idioms (慣用句) & Nuance Suffixes (〜めく・〜ぶる・〜っぽい)',
    'Understand the subtle feelings native speakers add to words every day.',
    'Reading',
    [
      'Japanese speakers love body-part idioms (using 気, 手, 口) and tiny word-endings that change the "flavor" of a word:',
      '• 〜っぽい = "-ish / tends to" (子どもっぽい = childish, 忘れっぽい = forgetful).',
      '• 〜めく = "starting to feel like [season/mood]" (春めく = starting to feel like spring).',
      '• 〜ぶる = "acting like ~ / putting on airs" (大人ぶる = acting all grown-up).',
    ],
    'Body-part idioms + suffixes like 〜っぽい (-ish) and 〜めく (feeling like) make your Japanese come alive.',
    '気が合う · 口が堅い · 七転び八起き / 〜っぽい · 〜めく · 〜ぶる',
    'click together · keep secrets · resilience / nuance suffixes',
    'Watch: 〜っぽい attaches directly to nouns and verb ます-stems (怒りっぽい = quick to get angry).',
    [
      { japanese: 'あの二人はとても気が合うみたいですね。', romaji: '', english: 'Those two really seem to hit it off.', breakdown: '気が合う = spirits match.' },
      { japanese: '最近、だんだん春めいてきましたね。', romaji: '', english: 'Recently, it has gradually started feeling like spring.', breakdown: '春 + めいてきた.' },
      { japanese: '七転び八起きで、あきらめずに頑張ろう。', romaji: '', english: 'Fall seven times, get up eight—keep going without giving up.', breakdown: 'Classic proverb.' },
    ],
    [
      {
        prompt: 'What does 気が合う mean?',
        sentenceWithBlank: '二人は [ _ ]',
        options: [
          'They get along / click well',
          'They are angry at each other',
          'They are worried about something',
          'They are quick to lose interest',
        ],
        answer: 'They get along / click well',
        explanation: '気が合う = click / get along well.',
      },
      {
        prompt: 'Which suffix means "childish" when added to 子ども?',
        sentenceWithBlank: '子ども [ _ ]',
        options: ['っぽい', 'めく', 'ぶる', 'らしい'],
        answer: 'っぽい',
        explanation: '子どもっぽい = childish (-ish). Note: 子どもらしい = innocently childlike (positive); 子どもぶる = pretending to be a child.',
      },
    ]
  ),

  makeAdvLesson(
    99,
    'v5_l99_spoken_vs_written_style',
    'Spoken Japanese vs. Written/News Style (口語 vs. 文語)',
    'Switch smoothly between casual street contractions and formal editorial prose.',
    'Grammar',
    [
      'Fluent Japanese means matching your clothes to the occasion: you wouldn’t wear pajamas to a job interview, or a tuxedo to the beach!',
      '• Casual Spoken Contractions: 〜ている → 〜てる, 〜てしまう → 〜ちゃう, 〜ておく → 〜とく, 〜なければならない → 〜なきゃ.',
      '• Written / Editorial Style: uses 〜である (instead of だ), 〜なければならない, 〜において, and drops casual particles like よ/ね.',
    ],
    'Match your style to the room: casual contractions with friends; 〜である / 〜なければならない in essays.',
    'Spoken: 〜ちゃう・〜てる・〜とく・〜なきゃ  vs.  Written: 〜てしまう・〜ている・〜ておく・〜なければならない',
    'complete register mastery',
    'In JLPT N1 reading passages, recognizing 〜である and 〜のだ / 〜のである helps you spot the author’s main claim immediately!',
    [
      { japanese: 'もう行かなきゃ！（カジュアル）', romaji: '', english: 'I gotta go now! (casual)', breakdown: '行かなければならない → 行かなきゃ.' },
      { japanese: '直ちに出発しなければならない。（書き言葉）', romaji: '', english: 'We must depart immediately. (written)', breakdown: 'Formal written style.' },
      { japanese: 'この問題は早急に解決すべきである。（論文）', romaji: '', english: 'This issue ought to be resolved urgently. (essay)', breakdown: 'べき + である.' },
    ],
    [
      {
        prompt: 'Casual spoken contraction of 食べている ("eating"):',
        sentenceWithBlank: '食べている → [ _ ]',
        options: ['食べてる', '食べちゃう', '食べとく', '食べなきゃ'],
        answer: '食べてる',
        explanation: '〜ている drops い in casual speech → 〜てる (〜ちゃう = てしまう, 〜とく = ておく, 〜なきゃ = なければ).',
      },
      {
        prompt: 'Which ending belongs in a formal academic essay?',
        sentenceWithBlank: '環境を守るべき [ _ ]。',
        options: ['である', 'だよ', 'だよね', 'じゃん'],
        answer: 'である',
        explanation: 'である is the standard formal written copula.',
      },
    ]
  ),
];

export const VOLUME_5_CAPSTONE: BookChapter[] = [
  {
    id: 'v5_l100_final_capstone',
    partNumber: 5,
    partTitle: 'Volume 5 · Advanced Expression & N2–N1 Grammar/Reading Mastery',
    chapterNumber: 100,
    title: 'Final Capstone: 言語の壁を越えて — 真の「習得」とは何か',
    subtitle: 'Read an unsimplified N1-level editorial essay synthesizing classical, formal, and nuanced grammar.',
    tag: 'Reading',
    pages: [
      {
        kind: 'reading',
        heading: 'Final Book Capstone · N1 Editorial Essay',
        title: '言語の壁を越えて — 真の「習得」とは何か',
        paragraphs: [
          {
            japanese: '外国語の学習において、初級から上級へと至る道のりは決して平坦ではない。文字すら読めなかった段階を踏まえ、文法や語彙を体系的に積み上げてきた学習者であっても、実際の運用場面においては、思いがけない壁に直面せざるを得ないことがある。とりわけ日本語の場合、文脈や相手との関係性に応じて敬語や文体を柔軟に使い分ける力が求められるため、知識の暗記のみをもって「習得した」とみなすわけにはいかないのである。',
            romaji: '',
            english: 'In foreign-language study, the path from beginner to advanced is by no means flat. Even learners who have built upon the stage where they could not even read characters—systematically accumulating grammar and vocabulary—cannot help but confront unexpected walls in real-world use. Particularly in the case of Japanese, because the ability to flexibly switch honorifics and register according to context and interpersonal relationships is demanded, one cannot regard memorization of knowledge alone as having "mastered" the language.',
          },
          {
            japanese: 'もっとも、流暢さの獲得は一朝一夕に成し遂げられるものではない。日々の地道な反復に加え、誤りを恐れず実践の場に身を投じたからこそ、言葉が血肉となっていくのであろう。文法書や辞書に書かれた規範を把握するだけでは不十分とはいえ、基礎となる枠組みなくしては、微細なニュアンスの違いを味わうこともまたあり得ない。',
            romaji: '',
            english: 'Of course, attaining fluency is not something accomplished overnight. Alongside steady daily repetition, it is precisely because one throws oneself into real practice without fearing mistakes that words become part of one’s flesh and blood. Even though grasping the norms written in grammar books and dictionaries alone is insufficient, without that foundational framework, savoring subtle differences in nuance is likewise impossible.',
          },
          {
            japanese: '異文化の思考法に触れ、自らの表現の幅を広げていく営みは、単なる伝達手段の獲得にとどまらず、世界の見え方そのものを刷新する体験にほかならない。これまで培ってきた知識を糧とし、さらなる高みを目指して学び続ける姿勢こそが、真の習得へと導く鍵となるに違いない。',
            romaji: '',
            english: 'The endeavor of encountering another culture’s way of thinking and broadening one’s own range of expression does not stop at acquiring a mere tool of communication; it is nothing other than an experience that renews how one sees the world itself. Using the knowledge cultivated thus far as nourishment, an attitude of continuing to learn toward even greater heights is surely the key that leads to true mastery.',
          },
        ],
        questions: [
          {
            question: '第1段落で、筆者が「知識の暗記のみをもって『習得した』とみなすわけにはいかない」と述べる理由は何か。',
            options: [
              '文脈や相手との関係性に応じて敬語や文体を柔軟に使い分ける力が必要だから',
              '初級の段階で文字や語彙を暗記すること自体に意味がないから',
              '日本語の文法や語彙は体系的に整理することが不可能だから',
              '実際の会話では敬語や文体の違いがまったく問題にならないから',
            ],
            answer: '文脈や相手との関係性に応じて敬語や文体を柔軟に使い分ける力が必要だから',
          },
          {
            question: '第2段落における筆者の「基礎となる枠組み」と「実践」に対する考え方に最も近いものはどれか。',
            options: [
              '基礎的な規範の理解が不可欠である一方、実践を重ねてこそ言葉が身につく',
              '辞書や文法書の知識さえ完璧であれば、実践の場に出る必要はない',
              '基礎の学習は後回しにして、最初から誤りを気にせず会話だけすべきだ',
              '微細なニュアンスの違いは、基礎的な枠組みがなくても自然に習得できる',
            ],
            answer: '基礎的な規範の理解が不可欠である一方、実践を重ねてこそ言葉が身につく',
          },
          {
            question: '最終段落で、筆者が言語学習の意義として述べていることは何か。',
            options: [
              '単なる伝達手段の獲得にとどまらず、世界の見え方そのものを新しくする体験になる',
              '母語を完全に忘れて、異文化の思考法だけを身につけることである',
              '一度上級に到達すれば、それ以上学び続ける必要がなくなることである',
              '効率的な伝達手段だけを手に入れ、文化的な背景には触れないことである',
            ],
            answer: '単なる伝達手段の獲得にとどまらず、世界の見え方そのものを新しくする体験になる',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'In paragraph 1, what does 〜に直面せざるを得ない mean?',
        audioText: '直面せざるを得ない',
        options: [
          { label: 'Cannot help but confront / have no choice but to face', isCorrect: true },
          { label: 'Can easily avoid confronting', isCorrect: false },
          { label: 'Must never confront under any circumstances', isCorrect: false },
          { label: 'Pretends to confront', isCorrect: false },
        ],
        gentleTip: 'する → せざるを得ない = have no choice but to (N1).',
      },
      {
        prompt: 'In paragraph 2, what does 一朝一夕に (いっちょういっせきに) mean?',
        audioText: '一朝一夕に',
        options: [
          { label: 'Overnight / in a single day', isCorrect: true },
          { label: 'Once every morning and evening', isCorrect: false },
          { label: 'Without any effort at all', isCorrect: false },
          { label: 'Forever and ever', isCorrect: false },
        ],
        gentleTip: '一朝一夕に〜ない = not something achieved overnight (N1四字熟語).',
      },
      {
        prompt: 'In paragraph 3, what does 〜にほかならない mean?',
        audioText: 'にほかならない',
        options: [
          { label: 'Is nothing other than ~', isCorrect: true },
          { label: 'Is merely / nothing more than ~', isCorrect: false },
          { label: 'Is impossible to be ~', isCorrect: false },
          { label: 'Is regardless of ~', isCorrect: false },
        ],
        gentleTip: '〜にほかならない = is nothing other than ~ (strong identification, unlike 〜にすぎない "is merely").',
      },
    ],
  },
];
