import { BookChapter } from './types';

const PART_NUMBER = 6;
const PART_TITLE = 'Volume 6 · Advanced N1 Mastery: Classical Stems, Reading & Exam Synthesis';

export const VOLUME_6_N1_GRAMMAR: BookChapter[] = [
  {
    id: 'v6-n1-instant-sequence',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 360,
    title: 'N1 Instant Sequence: 〜が早いか・〜や否や・〜そばから・〜なり',
    subtitle: 'Distinguish split-second triggers, immediate reactions, and futile repetition.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Four Ways to Say "The Instant A Happened, B Happened"',
        body: [
          'At N1, simple 〜た途端 is no longer enough. Written narratives and news reports use four specialized structures to express immediate succession—each with strict subject and tense constraints.',
          '〜が早いか ([Verb dict. / た-form] + が早いか) emphasizes dramatic speed: "no sooner had A happened than B." The second clause is almost always an observed past action.',
          '〜や否や ([Verb dict.] + や否や) is formal and literary ("as soon as A, or even before A finished, B"). It never takes past tense before や否や.',
          '〜なり ([Verb dict.] + なり) requires the SAME subject in both clauses and describes an unexpected or abrupt reaction right after A: 部屋に入るなり倒れ込んだ.',
          '〜そばから ([Verb dict. / た-form] + そばから) breaks the pattern: it means "as soon as I do A, B undoes it"—expressing frustration at repeated futility (e.g., memorizing words only to forget them immediately).',
        ],
        comparison: {
          leftLabel: '〜なり (same subject, abrupt action)',
          leftText: '彼は帰宅するなり、服も着替えずに眠ってしまった。\n(The moment he got home, he fell asleep without even changing.)',
          rightLabel: '〜そばから (repeated undoing / frustration)',
          rightText: '新しい漢字を覚えるそばから忘れてしまう。\n(No sooner do I memorize new kanji than I forget them.)',
        },
        takeaway: '〜が早いか / 〜や否や = dramatic instant succession; 〜なり = same-subject abrupt reaction; 〜そばから = repeated futility.',
      },
      {
        kind: 'builder',
        heading: 'Connection Rules & Nuance',
        formula: '[V dict.] + が早いか / や否や / なり ｜ [V dict. / た] + そばから',
        formulaMeaning: 'No sooner than · Immediately upon · As fast as one does, it undoes',
        whyItWorks: 'Notice that 〜が早いか, 〜や否や, and 〜なり attach strictly to the dictionary form (never the た-form), whereas 〜そばから accepts both dictionary and た-forms.',
        examples: [
          {
            japanese: '開始のベルが鳴るが早いか、受験生たちは一斉に問題用紙を開いた。',
            romaji: '',
            english: 'No sooner had the starting bell rung than the examinees opened their test booklets all at once.',
            breakdown: '鳴る + が早いか (different subjects allowed: bell vs. examinees).',
          },
          {
            japanese: '外に出るや否や、激しい雷雨に見舞われた。',
            romaji: '',
            english: 'The very instant I stepped outside, I was caught in a violent thunderstorm.',
            breakdown: '出る + や否や (literary immediacy).',
          },
          {
            japanese: '母は私の顔を見るなり、ため息をついた。',
            romaji: '',
            english: 'The moment my mother saw my face, she let out a sigh.',
            breakdown: '見る + なり (same subject: 母).',
          },
          {
            japanese: '落ち葉を掃くそばから、風がまた吹き散らしていく。',
            romaji: '',
            english: 'As fast as I sweep the fallen leaves, the wind scatters them again.',
            breakdown: '掃く + そばから (repeated frustration).',
          },
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · N1 Instant Sequence',
        instructions: 'Choose the pattern that matches both grammar connection and nuance.',
        exercises: [
          {
            prompt: 'Frustrating repetition ("forgetting as fast as I hear it"):',
            sentenceWithBlank: '注意を聞く [ _ ]、同じミスを繰り返してしまう。',
            options: ['そばから', 'や否や', 'が早いか', 'なり'],
            answer: 'そばから',
            explanation: '〜そばから expresses that the effect of A is immediately undone repeatedly.',
          },
          {
            prompt: 'Same subject, abrupt reaction ("hung up the moment he heard my voice"):',
            sentenceWithBlank: '彼は私の声を聞く [ _ ]、電話を切ってしまった。',
            options: ['なり', 'そばから', 'かたわら', 'ままに'],
            answer: 'なり',
            explanation: 'Same subject (彼) performing an abrupt second action immediately after hearing the voice.',
          },
          {
            prompt: 'Formal literary immediacy (dictionary form + や否や):',
            sentenceWithBlank: '緊急速報が流れる [ _ ]、株価は急落した。',
            options: ['や否や', 'たや否や', 'そばから', 'なり'],
            answer: 'や否や',
            explanation: '〜や否や attaches strictly to dictionary form (流れる) and fits news/formal prose.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which pattern specifically expresses repeated futility ("no sooner do I clean up than it gets messy again")?',
        audioText: 'そばから',
        options: [
          { label: '〜そばから', isCorrect: true },
          { label: '〜や否や', isCorrect: false },
          { label: '〜が早いか', isCorrect: false },
          { label: '〜なり', isCorrect: false },
        ],
        gentleTip: '〜そばから = repeated undoing; 〜なり / 〜や否や / 〜が早いか = single-event immediacy.',
      },
    ],
  },
  {
    id: 'v6-n1-literary-classical-2',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 361,
    title: 'N1 Literary & Classical III: 〜べからず・〜ごとき・〜ともなく・〜だに',
    subtitle: 'Decode formal prohibitions, literary similes, unconscious actions, and minimum extremes.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Classical Forms Still Alive in Signs, Essays, and Speeches',
        body: [
          '〜べからず (and noun-modifying 〜べからざる) comes from classical べし + negative. On signs and rules it means "must not / forbidden": 芝生に入るべからず (Keep off the grass). Before a noun, 許すべからざる行為 means "an unforgivable act." Watch out for する: it becomes すべからず / すべからざる.',
          '〜ごとき / 〜ごとく / 〜ごとし comes from classical ごとし ("like / as if"). Used in formal rhetoric or self-deprecation: 私ごときが申し上げるのも恐縮ですが ("Someone as insignificant as myself..."). Note the noun link: [Noun] + の + ごとき, or [Plain Verb] + が + ごとく.',
          '〜ともなく / 〜ともなしに attaches to interrogatives or verbs (何となく, 見るともなく, 誰に言うともなく) to mean "without any particular intention / absentmindedly."',
          '〜だに ("even just ~") pairs with mental/perception verbs (想像だにしない, 夢にだに見なかった, 思い出すだに恐ろしい) to emphasize that even the smallest mental act is impossible or overwhelming.',
        ],
        takeaway: 'べからず = formal prohibition; ごとき = like / someone of the likes of; ともなく = unintentionally; だに = even (with mental verbs).',
      },
      {
        kind: 'builder',
        heading: 'Classical Connections',
        formula: '[V dict.] + べからず ｜ [N の / V が] + ごとき ｜ [V dict.] + ともなく ｜ [N / V dict.] + だに',
        formulaMeaning: 'Must not · Like / the likes of · Without intending · Even',
        whyItWorks: 'する contracts to す before べからず (油断すべからず = never let your guard down).',
        examples: [
          {
            japanese: 'この区域には関係者以外立ち入るべからず。',
            romaji: '',
            english: 'Unauthorized personnel must not enter this area.',
            breakdown: '立ち入る + べからず (formal prohibition).',
          },
          {
            japanese: '環境破壊は人類にとって看過すべからざる問題だ。',
            romaji: '',
            english: 'Environmental destruction is an issue that humanity cannot afford to overlook.',
            breakdown: '看過する → 看過す + べからざる + 問題.',
          },
          {
            japanese: 'そんな結末になろうとは、当時は想像だにしなかった。',
            romaji: '',
            english: 'At the time, I did not even imagine it would end like that.',
            breakdown: '想像 + だにしなかった (not even imagine).',
          },
          {
            japanese: '電車の窓から外を見るともなく眺めていた。',
            romaji: '',
            english: 'I was gazing out the train window without really looking at anything in particular.',
            breakdown: '見る + ともなく (absentmindedly).',
          },
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · Classical Rhetoric & Signs',
        instructions: 'Select the accurate N1 form.',
        exercises: [
          {
            prompt: 'Formal noun modifier ("an unforgivable betrayal"):',
            sentenceWithBlank: '信頼を裏切るなど、決して許す [ _ ] 行為である。',
            options: ['べからざる', 'べからず', 'ごとき', 'だに'],
            answer: 'べからざる',
            explanation: 'Before a noun (行為), 〜べからず conjugates to 〜べからざる.',
          },
          {
            prompt: 'Even thinking about it ("cannot even imagine"):',
            sentenceWithBlank: '10年後にこのような技術が普及するとは、想像 [ _ ] しなかった。',
            options: ['だに', 'すらも', 'ともなく', 'ごとく'],
            answer: 'だに',
            explanation: '想像だにしない is a fixed high-level N1 collocation meaning "not even imagine."',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which form correctly modifies a noun in formal prose ("unforgivable mistake")?',
        audioText: '許すべからざる過ち',
        options: [
          { label: '許すべからざる過ち', isCorrect: true },
          { label: '許すべからず過ち', isCorrect: false },
          { label: '許すともなく過ち', isCorrect: false },
          { label: '許すだに過ち', isCorrect: false },
        ],
        gentleTip: '〜べからず ends a sentence; 〜べからざる modifies a noun.',
      },
    ],
  },
  {
    id: 'v6-n1-stance-concession',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 362,
    title: 'N1 Critical Stance: 〜きらいがある・〜に越したことはない・〜に引き換え・〜はおろか',
    subtitle: 'Express critical tendencies, pragmatic advice, sharp contrasts, and extreme escalation.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Nuanced Argumentation in N1 Editorials',
        body: [
          '〜きらいがある ([Verb dict. / Noun の] + きらいがある) points out an undesirable tendency politely but firmly: 日本の会議は結論を先送りにするきらいがある ("tend to postpone conclusions"). Never use it for positive habits.',
          '〜に越したことはない means "nothing is better than ~ / it is certainly best to ~" (健康であるに越したことはない). It concedes a practical truth.',
          '〜に引き換え ([Noun / Plain + の] + に引き換え) sets up a sharp, often resentful or striking contrast between A and B: 兄が真面目なのに引き換え、弟は遊び歩いてばかりいる.',
          '〜はおろか ("let alone / not even") starts with something extreme/obvious (A) and says even the basic (B) doesn\'t happen: 漢字はおろか、ひらがなさえ満足に書けない ("let alone kanji, he can\'t even write hiragana properly"). Compare with 〜ならまだしも ("if it were A, that would be one thing, but B is unacceptable!").',
        ],
        takeaway: 'きらいがある = negative tendency; に越したことはない = best to; に引き換え = in stark contrast to; はおろか = let alone.',
      },
      {
        kind: 'builder',
        heading: 'Editorial Stance Patterns',
        formula: '[V dict.] + きらいがある ｜ [Plain] + に越したことはない ｜ [N] + はおろか [N2] さえ〜ない',
        formulaMeaning: 'Tendency to (negative) · Best to · Let alone',
        whyItWorks: 'Notice 〜はおろか always puts the HARDER/MORE EXTREME item first, followed by the easier item negated with さえ / も〜ない.',
        examples: [
          {
            japanese: '最近の報道は、表面的な数字だけを追うきらいがある。',
            romaji: '',
            english: 'Recent media coverage has a tendency to chase only superficial numbers.',
            breakdown: '追う + きらいがある (critical observation).',
          },
          {
            japanese: '海外旅行では、現金を少し多めに持っていくに越したことはない。',
            romaji: '',
            english: 'When traveling abroad, it is always best to bring a little extra cash.',
            breakdown: '持っていく + に越したことはない.',
          },
          {
            japanese: '去年は赤字だったのに引き換え、今年は過去最高の黒字を記録した。',
            romaji: '',
            english: 'In stark contrast to last year’s deficit, this year recorded a record surplus.',
            breakdown: '赤字だったの + に引き換え.',
          },
          {
            japanese: '風邪がひどくて、食事はおろか水さえ喉を通らない。',
            romaji: '',
            english: 'My cold is so bad that I cannot even get water down, let alone a meal.',
            breakdown: '食事 (harder) はおろか 水 (easier) さえ通らない.',
          },
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · Stance & Contrast',
        instructions: 'Select the accurate N1 structure.',
        exercises: [
          {
            prompt: 'Critical observation of a negative habit ("tend to rely too much on manuals"):',
            sentenceWithBlank: '新入社員はマニュアルに頼りすぎる [ _ ]。',
            options: ['きらいがある', 'に越したことはない', 'はおろか', 'に引き換え'],
            answer: 'きらいがある',
            explanation: '〜きらいがある specifically critiques an undesirable tendency.',
          },
          {
            prompt: 'Escalation ("not even a bicycle, let alone a car"):',
            sentenceWithBlank: '今の給料では、車 [ _ ] 自転車すら買えない。',
            options: ['はおろか', 'ならまだしも', 'に引き換え', 'に越したことはない'],
            answer: 'はおろか',
            explanation: 'A (車) はおろか B (自転車) すら〜ない = let alone A, not even B.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which pattern is ONLY used for negative or undesirable tendencies?',
        audioText: 'きらいがある',
        options: [
          { label: '〜きらいがある', isCorrect: true },
          { label: '〜に越したことはない', isCorrect: false },
          { label: '〜に引き換え', isCorrect: false },
          { label: '〜ならまだしも', isCorrect: false },
        ],
        gentleTip: '〜きらいがある critiques a bad habit or bias; never use it for praise.',
      },
    ],
  },
  {
    id: 'v6-n1-means-simultaneous',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 363,
    title: 'N1 Formal Means & Dual Roles: 〜かたわら・〜がてら・〜をもって・〜に即して・〜にかこつけて',
    subtitle: 'Master formal announcements, dual-activity phrasing, and pretext/alignment expressions.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Precision Connectors for Work, Law, and Essays',
        body: [
          '〜かたわら ([Verb dict. / Noun の] + かたわら) describes doing a major secondary activity alongside one\'s main occupation over a long period: 会社に勤めるかたわら、小説を書いている. By contrast, 〜がてら ([Verb ます-stem / Noun] + がてら) is casual/daily and means "while doing A, also conveniently do B on the same trip": 散歩がてら買い物をする.',
          '〜をもって ([Noun] + をもって) has two key formal uses: (1) formal means ("by means of"): 書面をもって通知する ("notify in writing"), and (2) formal endpoint/closing: 本日をもって閉店いたします ("closing as of today").',
          '〜に即して ([Noun] + に即して) means "in accordance with / grounded in (reality, rules, facts)": 現実に即した政策 ("policies grounded in reality").',
          '〜にかこつけて ([Noun] + にかこつけて) means "using A as a pretext/excuse to do B": 視察にかこつけて観光を楽しむ ("enjoying sightseeing under the pretext of an inspection").',
        ],
        takeaway: 'かたわら = long-term side pursuit; がてら = convenient side errand; をもって = by means of / as of; に即して = aligned with reality; にかこつけて = under the pretext of.',
      },
      {
        kind: 'builder',
        heading: 'Pattern Contrasts',
        formula: '[V dict. / N の] + かたわら ｜ [N] + をもって ｜ [N] + に即して ｜ [N] + にかこつけて',
        formulaMeaning: 'Alongside · By means of / As of · Grounded in · Under the pretext of',
        whyItWorks: 'Notice that かたわら is for long-term life roles (work + study), whereas がてら is for single errands (walk + mail a letter).',
        examples: [
          {
            japanese: '彼は大学で教鞭をとるかたわら、市民講座でも講演を行っている。',
            romaji: '',
            english: 'Alongside teaching at a university, he also gives lectures at community classes.',
            breakdown: '教鞭をとる + かたわら (long-term dual role).',
          },
          {
            japanese: '誠に勝手ながら、今月末をもって当サービスを終了いたします。',
            romaji: '',
            english: 'We regret to inform you that we will terminate this service as of the end of this month.',
            breakdown: '今月末 + をもって (formal cutoff date).',
          },
          {
            japanese: '机上の空論ではなく、現場の実態に即した議論が必要だ。',
            romaji: '',
            english: 'Rather than armchair theory, we need discussions grounded in the realities on the ground.',
            breakdown: '実態 + に即した + 議論.',
          },
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · Formal Means & Pretext',
        instructions: 'Choose the accurate N1 connector.',
        exercises: [
          {
            prompt: 'Official announcement cutoff ("effective as of March 31"):',
            sentenceWithBlank: '本年3月31日 [ _ ]、現店舗での営業を終了いたします。',
            options: ['をもって', 'にかこつけて', 'に即して', 'がてら'],
            answer: 'をもって',
            explanation: '〜をもって marks an official cutoff date or formal means.',
          },
          {
            prompt: 'Using an excuse ("went drinking under the pretext of a farewell party"):',
            sentenceWithBlank: '送別会 [ _ ]、朝まで飲み歩いた。',
            options: ['にかこつけて', 'に即して', 'かたわら', 'をもって'],
            answer: 'にかこつけて',
            explanation: '〜にかこつけて = using A as a convenient pretext for B.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which expression means "under the pretext of / using A as an excuse"?',
        audioText: 'にかこつけて',
        options: [
          { label: '〜にかこつけて', isCorrect: true },
          { label: '〜に即して', isCorrect: false },
          { label: '〜かたわら', isCorrect: false },
          { label: '〜をもって', isCorrect: false },
        ],
        gentleTip: '〜にかこつけて = pretext/excuse; 〜に即して = aligned with facts/rules.',
      },
    ],
  },
  {
    id: 'v6-n1-emphasis-regret',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 364,
    title: 'N1 Emphasis & Regret: 〜ないまでも・〜といったらない・〜ときたら・〜ものを・〜にまつわる',
    subtitle: 'Express partial concessions, indescribable intensity, exasperation, and lingering regret.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Expressive Nuance Beyond Textbook Politeness',
        body: [
          '〜ないまでも ("even if not to the extent of A, at least B"): 毎日とは言わないまでも、週に3回は運動すべきだ. It softens an ideal standard to a realistic minimum.',
          '〜といったらない ([Adj / Noun] + といったらない) expresses extreme emotion ("indescribably / beyond words"): 合格を知ったときの嬉しさといったらなかった.',
          '〜ときたら ([Noun] + ときたら) singles out someone or something with exasperation: うちの弟ときたら、部屋を全く片付けない ("speaking of my brother, honestly...").',
          '〜ものを ([Plain] + ものを) at the end of a sentence or clause expresses bitter regret or reproach ("even though / if only ~, things wouldn\'t have turned out this way"): 一言謝れば済んだものを、意地を張るからこじれたのだ.',
          '〜にまつわる ([Noun] + にまつわる) means "associated with / surrounding (legends, memories, rumors)": この寺にまつわる伝説 ("legends surrounding this temple").',
        ],
        takeaway: 'ないまでも = even if not A, at least B; といったらない = indescribably; ときたら = exasperation; ものを = regretful "if only"; にまつわる = surrounding/associated with.',
      },
      {
        kind: 'workbook_order',
        heading: 'Practice · N1 ★ Sentence Ordering (並び替え)',
        instructions: 'Assemble the tiles into natural N1 Japanese sentences.',
        exercises: [
          {
            englishPrompt: 'Even if you don’t memorize it perfectly, you should at least grasp the gist.',
            tiles: ['大意だけは', '完璧に', '把握しておきたい。', '覚えないまでも、'],
            correctSentence: '完璧に覚えないまでも、大意だけは把握しておきたい。',
            romaji: '',
            explanation: '完璧に覚えないまでも ("even if not memorizing perfectly") + 大意だけは把握しておきたい.',
          },
          {
            englishPrompt: 'If only he had consulted me earlier, we could have prevented the loss.',
            tiles: ['防げた', '相談してくれていれば', 'ものを。', '事前に'],
            correctSentence: '事前に相談してくれていれば防げたものを。',
            romaji: '',
            explanation: 'Conditional (相談してくれていれば) + 防げた + ものを (regretful counterfactual).',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which ending expresses regret over a missed counterfactual ("if only ~, it would have been fine")?',
        audioText: 'ものを',
        options: [
          { label: '〜ものを', isCorrect: true },
          { label: '〜ないまでも', isCorrect: false },
          { label: '〜にまつわる', isCorrect: false },
          { label: '〜といったらない', isCorrect: false },
        ],
        gentleTip: '〜ものを carries the speaker’s regret or criticism that things did not go as they easily could have.',
      },
    ],
  },
];
