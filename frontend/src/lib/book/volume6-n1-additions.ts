import { BookChapter } from './types';

/**
 * Volume 6 (JLPT N1) Additions:
 * Adds N1 Discourse & Essay Cohesion (how long N1 editorials and essays link arguments).
 */

export const VOLUME_6_NEW_CHAPTERS: BookChapter[] = [
  {
    id: 'v6_add_n1_discourse_cohesion',
    partNumber: 6,
    partTitle: 'Volume 6 · Advanced N1 Mastery: Classical Stems, Reading & Exam Synthesis',
    chapterNumber: 340,
    title: 'N1 Discourse & Essay Cohesion: すなわち・ひいては・かたや・翻って・さりとて',
    subtitle: 'Follow the logical spine of long N1 editorials, academic essays, and policy debates effortlessly.',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'The Logical Signposts of Long N1 Essays',
        body: [
          'At N1, individual sentences are only half the battle—you need to track how a writer pivots between paragraphs. These five formal connectors act as GPS signals in editorials and critical essays:',
          '• すなわち ("namely / in other words"): restates the preceding claim in sharper, more exact terms.',
          '• ひいては ("and by extension / ultimately"): escalates a local effect into a broader societal or long-term consequence.',
          '• かたや ("on the other hand / meanwhile"): sets up a stark contrast between two groups, regions, or approaches.',
          '• 翻って（ひるがえって）("turning to look at / conversely"): pivots from an external case back to the writer’s own society or core question.',
          '• さりとて ("even so / be that as it may"): concedes a limitation while refusing to accept an easy alternative.',
        ],
        comparison: {
          leftLabel: 'すなわち (Reframing / Defining)',
          leftText: 'Narrows or clarifies: 自由とは、すなわち自己責任を引き受けることだ。',
          rightLabel: 'ひいては (Escalating Impact)',
          rightText: 'Widens the consequence: 教育の充実は、ひいては国全体の活力につながる。',
        },
        takeaway: 'When reading long N1 passages, circle these discourse markers first—they reveal the author’s exact thesis!',
      },
      {
        kind: 'builder',
        heading: 'How N1 Essayists Connect Multi-Clause Arguments',
        formula: '[Claim A]。すなわち / ひいては / かたや / 翻って / さりとて、[Claim B]。',
        formulaMeaning: 'Clarify / Escalate / Contrast / Pivot / Concede across formal sentences.',
        whyItWorks: 'Mastering these 5 markers turns dense N1 reading passages from a wall of kanji into a clear, predictable argument.',
        examples: [
          {
            japanese: '対話の欠如は相互不信を招き、ひいては組織全体の停滞につながりかねない。',
            romaji: 'Taiwa no ketsujo wa sougo fushin wo maneki, hiite wa soshiki zentai no teitai ni tsunagarikanenai.',
            english: 'A lack of dialogue invites mutual distrust, and by extension could lead to stagnation across the entire organization.',
            breakdown: 'ひいては escalates from interpersonal distrust to organizational stagnation.',
          },
          {
            japanese: '真の効率化とは、すなわち人間の創造性を発揮する余白を生み出すことである。',
            romaji: 'Shin no kouritsuka to wa, sunawachi ningen no souzousei wo hakki suru yohaku wo umidasu koto de aru.',
            english: 'True efficiency, in other words, means creating room for human creativity to flourish.',
            breakdown: 'すなわち defines 効率化 cleanly.',
          },
          {
            japanese: '都市部では人手不足が深刻化する一方、かたや地方では雇用の場そのものが失われつつある。',
            romaji: 'Toshibu de wa hitode-busoku ga shinkokuka suruippou, kataya chihou de wa koyou no ba sono mono ga ushinawaretsutsu aru.',
            english: 'While labor shortages deepen in urban areas, meanwhile in rural regions jobs themselves are disappearing.',
            breakdown: 'かたや contrasts urban vs. rural reality.',
          },
          {
            japanese: '欧州の再生可能エネルギー政策は注目に値する。翻って、日本の現状はどうだろうか。',
            romaji: 'Oushuu no saisei kanou enerugii seisaku wa chuumoku ni atai suru. Hirugaette, Nihon no genjou wa dou darou ka.',
            english: 'Europe’s renewable energy policy is noteworthy. Turning to look at our own country, what is Japan’s current state?',
            breakdown: '翻って pivots the lens from Europe back to Japan.',
          },
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · N1 Essay Cohesion',
        instructions: 'Choose the discourse marker that best connects the author’s argument.',
        exercises: [
          {
            prompt: 'Escalate an effect ("individual health habits, and by extension, national medical costs"):',
            sentenceWithBlank: '日々の生活習慣の改善は、個人の健康のみならず、[ _ ] 医療費の抑制にも寄与する。',
            options: ['ひいては', 'さりとて', 'かたや', 'すなわち'],
            answer: 'ひいては',
            explanation: 'ひいては = "and by extension / ultimately leading to".',
          },
          {
            prompt: 'Restate/define ("to read deeply, in other words, to question one’s own assumptions"):',
            sentenceWithBlank: '深く読むとは、[ _ ] 自らの前提を問い直す営みにほかならない。',
            options: ['すなわち', '翻って', 'かたや', 'ひいては'],
            answer: 'すなわち',
            explanation: 'すなわち = "namely / in other words".',
          },
          {
            prompt: 'Pivot from another country back to Japan:',
            sentenceWithBlank: '海外の成功事例は多い。[ _ ]、我が国の制度設計にはまだ課題が山積している。',
            options: ['翻って', 'すなわち', 'ひいては', 'おまけに'],
            answer: '翻って',
            explanation: '翻って = "turning back to look at / conversely".',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which N1 marker means "and by extension / ultimately affecting a wider sphere"?',
        audioText: 'ひいては',
        options: [
          { label: 'ひいては', isCorrect: true },
          { label: 'すなわち', isCorrect: false },
          { label: 'かたや', isCorrect: false },
          { label: 'さりとて', isCorrect: false },
        ],
        gentleTip: 'ひいては escalates a smaller point to a broader consequence.',
      },
    ],
  },
];
