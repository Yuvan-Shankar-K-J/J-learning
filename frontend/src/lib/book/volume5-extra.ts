import { BookChapter } from './types';

const PART_NUMBER = 5;
const PART_TITLE = 'Volume 5 · Advanced Expression & Full N2–N1 Mastery (Chapters 81–100)';

export const VOLUME_5_EXTRA: BookChapter[] = [
  // =========================================================================
  // CHAPTER 147: Formal Connectors & Noun Links
  // =========================================================================
  {
    id: 'ch-147',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 147,
    title: 'Formal Connectors & Noun Links',
    subtitle: 'Upgrade casual particles into crisp N2–N1 bridges: において, に関して, に対して, をめぐって, and を通じて.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Why Formal Japanese Loves "Super-Particles"',
        body: [
          'When you first learned Japanese, tiny one-syllable particles like で (at/in), に (to/toward), and について (about) did all the heavy lifting. They are warm, fast, and perfect for everyday conversation with friends.',
          'When you step into a business meeting, read a newspaper editorial, or take the JLPT N2 or N1 exam, those tiny particles suddenly put on a tailored suit. Instead of で to mark a location or situation, you see において. Instead of について, you see に関して. Instead of と戦う or に向かって, you see に対して or をめぐって.',
          'Think of these formal connectors as high-precision camera lenses. Casual で just points at a room, while において frames a grand stage, an era, or an abstract field like education or economics. And notice how easily they link directly to nouns when you swap the ending て for る—for example, において becomes における before a noun!'
        ],
        comparison: {
          leftLabel: 'Everyday Conversation',
          leftText: '東京でオリンピックが開かれた。(The Olympics were held in Tokyo.)',
          rightLabel: 'Formal / News Style',
          rightText: '東京においてオリンピックが開催された。(The Olympics were held in Tokyo.)'
        },
        takeaway: 'Formal connectors replace simple particles like で, に, and について to give your Japanese authority, precision, and clear noun-modifying forms (における・に関する・に対する・をめぐる・を通じた).'
      },
      {
        kind: 'items',
        heading: 'The Five Essential Formal Bridges',
        intro: 'Meet the five noun-linking bridges you will see on almost every page of N2 and N1 reading passages.',
        itemType: 'vocab',
        items: [
          {
            id: 'v5e-147-1',
            japanese: 'において / における',
            romaji: 'ni oite / ni okeru',
            english: 'in, at, in the field of (formal で)',
            whyAndHow: 'Use において before a verb or adjective, and における before a noun (e.g., 現代における問題, problems in modern times).',
            audioText: '現代社会において、情報の管理は非常に重要だ。'
          },
          {
            id: 'v5e-147-2',
            japanese: 'に関して / に関する',
            romaji: 'ni kanshite / ni kansuru',
            english: 'regarding, concerning (formal について)',
            whyAndHow: 'Broader and more official than について. Great for reports, announcements, and academic essays.',
            audioText: '環境問題に関する調査が行われた。'
          },
          {
            id: 'v5e-147-3',
            japanese: 'に対して / に対する',
            romaji: 'ni taishite / ni taisuru',
            english: 'toward, against, in contrast to',
            whyAndHow: 'Points an attitude, action, or contrast squarely at a target—like an arrow aimed at a bullseye.',
            audioText: '政府の方針に対して、多くの市民が反対した。'
          },
          {
            id: 'v5e-147-4',
            japanese: 'をめぐって / をめぐる',
            romaji: 'o megutte / o meguru',
            english: 'surrounding, over (a heated debate or issue)',
            whyAndHow: 'Imagine people standing in a circle arguing over one central topic. Almost always paired with words like 議論 (debate), 争い (dispute), or 問題.',
            audioText: '新しい法律をめぐって、激しい議論が続いている。'
          },
          {
            id: 'v5e-147-5',
            japanese: 'を通じて / を通して',
            romaji: 'o tsuujite / o tooshite',
            english: 'through (a medium/person), throughout (a whole period)',
            whyAndHow: 'Has two friendly jobs: either "via a tool/person" (e.g., through the internet) or "all the way through a season/year" (e.g., throughout the year).',
            audioText: '一年を通じて、この地域の気候は温暖だ。'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Switching Between Verb Mode and Noun Mode',
        formula: 'Noun + において / に関して / に対して + Verb  ↔  Noun A + における / に関する / に対する + Noun B',
        formulaMeaning: 'Formal Bridge + Action  vs.  Formal Bridge + Modifying a Noun',
        whyItWorks: 'In Japanese, particles cannot directly modify a noun on their own—you cannot say 東京での問題 in formal prose if you want an elevated tone. Instead, these compound connectors have a built-in dictionary form (における, に関する, に対する, をめぐる) made specifically to hug the noun that follows.',
        examples: [
          {
            japanese: '現代社会における最大の課題は少子高齢化だ。',
            romaji: 'Gendai shakai ni okeru saidai no kadai wa shoushi koureika da.',
            english: 'The biggest challenge in modern society is the declining birthrate and aging population.',
            breakdown: '現代社会 (modern society) + における (in) + 最大の課題 (the biggest challenge)'
          },
          {
            japanese: '新製品に関するお問い合わせは、こちらまでお願いします。',
            romaji: 'Shinseihin ni kansuru otoiawase wa, kochira made onegaishimasu.',
            english: 'For inquiries regarding the new product, please contact us here.',
            breakdown: '新製品 (new product) + に関する (regarding) + お問い合わせ (inquiries)'
          },
          {
            japanese: '環境問題に対する意識が年々高まっている。',
            romaji: 'Kankyou mondai ni taisuru ishiki ga nennen takamatte iru.',
            english: 'Awareness toward environmental issues is rising year by year.',
            breakdown: '環境問題 (environmental issues) + に対する (toward) + 意識 (awareness)'
          },
          {
            japanese: '駅前の再開発をめぐる住民の意見は分かれている。',
            romaji: 'Ekimae no saikaihatsu o meguru juumin no iken wa wakarete iru.',
            english: 'Residents’ opinions surrounding the redevelopment in front of the station are divided.',
            breakdown: '再開発 (redevelopment) + をめぐる (surrounding) + 住民の意見 (residents’ opinions)'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'In the Editorial Meeting',
        setting: 'Two magazine editors, Sato and Tanaka, discuss the next feature article.',
        lines: [
          {
            speaker: 'Sato',
            japanese: '来月号の特集ですが、AI技術に関する記事はどうでしょうか。',
            romaji: 'Raigetsugou no tokushuu desu ga, AI gijutsu ni kansuru kiji wa dou deshou ka.',
            english: 'For next month’s special feature, how about an article regarding AI technology?'
          },
          {
            speaker: 'Tanaka',
            japanese: 'いいですね。特に教育分野におけるAIの活用をめぐっては、さまざまな議論がありますからね。',
            romaji: 'Ii desu ne. Toku ni kyouiku bun’ya ni okeru AI no katsuyou o megutte wa, samazama na giron ga arimasu kara ne.',
            english: 'That’s great. Especially surrounding the use of AI in the field of education, there are all sorts of debates.'
          },
          {
            speaker: 'Sato',
            japanese: 'ええ。現場の先生たちの不安に対して、開発側がどう答えるかも取材したいです。',
            romaji: 'Ee. Genba no senseitachi no fuan ni taishite, kaihatsugawa ga dou kotaeru ka mo shuzai shitai desu.',
            english: 'Yes. I also want to report on how the developers respond to the anxieties of teachers in the field.'
          },
          {
            speaker: 'Tanaka',
            japanese: 'なるほど。この記事を通じて、読者が未来の学びを考えるきっかけになればいいですね。',
            romaji: 'Naruhodo. Kono kiji o tsuujite, dokusha ga mirai no manabi o kangaeru kikkake ni nareba ii desu ne.',
            english: 'I see. Through this article, I hope it becomes a chance for readers to think about future learning.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Choosing the Right Formal Bridge',
        instructions: 'Pick the connector that matches both the meaning and the grammar (verb-link vs. noun-link).',
        exercises: [
          {
            prompt: 'Fill in the noun-modifying form meaning "in (this region)".',
            sentenceWithBlank: 'この地域（　　　）伝統文化を次の世代に伝えたい。',
            options: ['において', 'における', 'に対して', 'をめぐって'],
            answer: 'における',
            explanation: 'Because 伝統文化 (traditional culture) is a noun right after the blank, you must use the noun-linking form における.'
          },
          {
            prompt: 'Fill in the connector for a heated debate surrounding a topic.',
            sentenceWithBlank: '新しい税制（　　　）、国会で激しい議論が行われた。',
            options: ['を通じて', 'をめぐって', 'において', 'に関して'],
            answer: 'をめぐって',
            explanation: '激しい議論 (fierce debate) is a classic clue for をめぐって (surrounding / over an issue).'
          },
          {
            prompt: 'Fill in the connector meaning "toward (customers)".',
            sentenceWithBlank: 'お客様（　　　）丁寧な対応を心がけています。',
            options: ['に対する', 'に関する', 'における', 'を通じた'],
            answer: 'に対する',
            explanation: '丁寧な対応 (polite service/response) is directed toward customers, so に対する (toward) is the exact match.'
          },
          {
            prompt: 'Fill in the connector meaning "throughout (the year)".',
            sentenceWithBlank: 'この美術館は一年（　　　）、多くの観光客で賑わっている。',
            options: ['をめぐって', 'に対して', 'を通じて', 'において'],
            answer: 'を通じて',
            explanation: '一年を通じて means "throughout the entire year."'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Sentence Builder: N2 Formal Links',
        instructions: 'Arrange the tiles into a natural, grammatically accurate formal sentence.',
        exercises: [
          {
            englishPrompt: 'Regarding the safety of the new medicine, further research is needed.',
            tiles: ['さらなる研究が', '新薬の', '必要だ。', '安全性に関して、'],
            correctSentence: '新薬の安全性に関して、さらなる研究が必要だ。',
            romaji: 'Shin’yaku no anzensei ni kanshite, saranaru kenkyuu ga hitsuyou da.',
            explanation: 'Start with the topic 新薬の安全性に関して (regarding the safety of the new medicine), followed by the subject さらなる研究が and predicate 必要だ.'
          },
          {
            englishPrompt: 'Through volunteer activities, I made many friends.',
            tiles: ['多くの友人が', 'ボランティア活動を', 'できた。', '通じて、'],
            correctSentence: 'ボランティア活動を通じて、多くの友人ができた。',
            romaji: 'Borantia katsudou o tsuujite, ooku no yuujin ga dekita.',
            explanation: 'ボランティア活動を通じて (through volunteer activities) sets the means, followed by 多くの友人ができた.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which form correctly modifies the noun 問題 (problem) in: "日本の教育＿＿問題"?',
        audioText: '日本の教育における問題',
        options: [
          { label: 'において', isCorrect: false },
          { label: 'における', isCorrect: true },
          { label: 'をめぐって', isCorrect: false }
        ],
        gentleTip: 'Whenever a noun sits right after the connector, switch the て-ending to the る-ending: において → における.'
      },
      {
        prompt: 'If a sentence ends with 争いが続いている (a dispute continues), which connector fits best before the comma?',
        audioText: '土地をめぐって、争いが続いている。',
        options: [
          { label: 'をめぐって', sublabel: 'surrounding / over', isCorrect: true },
          { label: 'を通じて', sublabel: 'throughout', isCorrect: false },
          { label: 'において', sublabel: 'in / at', isCorrect: false }
        ],
        gentleTip: 'Disputes, debates, and differing opinions circle around a central issue—use をめぐって!'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 148: Reasoning with わけ & こと
  // =========================================================================
  {
    id: 'ch-148',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 148,
    title: 'Reasoning with わけ & こと',
    subtitle: 'Master logical nuance: わけではない, わけがない, わけにはいかない, ことになっている, ことはない, and ことだ.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Two Tiny Nouns That Control Logic and Rules',
        body: [
          'In Japanese, two everyday nouns—わけ (reason/logical conclusion) and こと (fact/thing/rule)—combine with negative and positive endings to express amazingly subtle thoughts. Without them, your Japanese can sound overly blunt; with them, you sound thoughtful, logical, and natural.',
          'Think of わけ as a detective’s magnifying glass. It looks at facts and asks: "Does this logically mean X?" Saying わけではない means "It’s not necessarily that..." (softening a misunderstanding). Saying わけがない means "There is zero logical way that..." And saying わけにはいかない means "Given the situation or social duty, I simply cannot..."',
          'Meanwhile, こと acts like a rulebook or a wise advisor. ことになっている describes a rule or schedule set by someone else ("It is arranged that..."). ことはない reassures someone ("There’s no need to..."). And ことだ gives firm, sensible advice ("The best thing to do is...").'
        ],
        comparison: {
          leftLabel: 'わけ (Logic & Duty)',
          leftText: '高いからといって、おいしいわけではない。(Just because it’s expensive doesn’t mean it’s delicious.)',
          rightLabel: 'こと (Rules & Advice)',
          rightText: 'この部屋では靴を脱ぐことになっている。(The rule is that you take off your shoes in this room.)'
        },
        takeaway: 'わけ handles logical conclusions and social impossibility, while こと handles established rules, lack of necessity, and practical advice.'
      },
      {
        kind: 'builder',
        heading: 'The わけ Family: Three Degrees of "No"',
        formula: 'Plain Form (or な-adj な / N の) + わけではない / わけがない / わけにはいかない',
        formulaMeaning: 'Not necessarily / No way / Cannot bring oneself to',
        whyItWorks: 'Notice how all three look similar because they end in negatives, yet their meanings are completely different! わけではない is a gentle partial denial ("not that..."). わけがない is an absolute impossibility ("no way!"). わけにはいかない means you physically could do it, but your conscience, promise, or situation forbids it.',
        examples: [
          {
            japanese: '日本料理が嫌いなわけではないが、毎日食べるのはちょっと……。',
            romaji: 'Nihon ryouri ga kirai na wake de wa nai ga, mainichi taberu no wa chotto...',
            english: 'It’s not that I dislike Japanese food, but eating it every day is a bit much...',
            breakdown: '嫌いな (dislike) + わけではない (it is not the case that)'
          },
          {
            japanese: '一度も練習していないのに、試合に勝てるわけがない。',
            romaji: 'Ichido mo renshuu shite inai noni, shiai ni kateru wake ga nai.',
            english: 'Even though we haven’t practiced once, there’s no way we can win the match.',
            breakdown: '勝てる (can win) + わけがない (there is no logical way)'
          },
          {
            japanese: '明日は大事な試験があるので、今日は徹夜するわけにはいかない。',
            romaji: 'Ashita wa daiji na shiken ga aru node, kyou wa tetsuya suru wake ni wa ikanai.',
            english: 'I have an important exam tomorrow, so I can’t afford to pull an all-nighter today.',
            breakdown: '徹夜する (pull an all-nighter) + わけにはいかない (cannot do so given the circumstances)'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'The こと Family: Rules, Reassurance, and Advice',
        formula: 'Verb Dictionary Form / ない Form + ことになっている / ことはない / ことだ',
        formulaMeaning: 'It is decided/the rule / There is no need to / You should',
        whyItWorks: 'When こと sits at the end of a sentence, it turns the action before it into a concept. If that concept "has become a thing" (ことになっている), it’s a rule or custom. If "there is no such thing" (ことはない), you don’t need to worry. If "it IS the thing" (ことだ), it’s strong advice.',
        examples: [
          {
            japanese: 'この図書館では、飲食は禁止されていることになっている。',
            romaji: 'Kono toshokan de wa, inshoku wa kinshi sarete iru koto ni natte iru.',
            english: 'In this library, eating and drinking are prohibited by rule.',
            breakdown: '禁止されている (is prohibited) + ことになっている (it is the rule)'
          },
          {
            japanese: 'まだ時間はたっぷりあるから、そんなに急ぐことはないよ。',
            romaji: 'Mada jikan wa tappuri aru kara, sonna ni isogu koto wa nai yo.',
            english: 'We still have plenty of time, so there’s no need to rush like that.',
            breakdown: '急ぐ (to rush) + ことはない (there is no need to)'
          },
          {
            japanese: '漢字を覚えたければ、毎日少しずつ書くことだ。',
            romaji: 'Kanji o oboetakereba, mainichi sukoshi zutsu kaku koto da.',
            english: 'If you want to memorize kanji, the thing to do is write a little bit every day.',
            breakdown: '書く (to write) + ことだ (that’s the best thing to do)'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Don’t Confuse わけがない with わけにはいかない!',
        tipTitle: 'Can’t by Logic vs. Can’t by Duty',
        body: [
          'This is one of the most famous traps on the N2 exam. Both translate roughly into English as "can’t," so learners often mix them up.',
          'Ask yourself one quick question: Is it impossible because of facts and logic (like a penguin flying)? Use わけがない. Or is it physically possible, but you refuse to do it because of a promise, health, or social responsibility (like skipping your best friend’s wedding)? Use わけにはいかない.'
        ],
        commonMistake: {
          wrong: '友達との約束があるから、遅刻するわけがない。',
          right: '友達との約束があるから、遅刻するわけにはいかない。',
          why: 'You physically COULD be late, but because you promised your friend, you cannot allow yourself to be late. That calls for わけにはいかない!'
        }
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Logical Nuance Check',
        instructions: 'Choose the expression that fits the speaker’s exact intention.',
        exercises: [
          {
            prompt: 'Reassure a friend that they don’t need to apologize.',
            sentenceWithBlank: '君のせいじゃないんだから、謝る（　　　）よ。',
            options: ['ことはない', 'わけがない', 'わけにはいかない', 'ことだ'],
            answer: 'ことはない',
            explanation: 'ことはない means "there is no need to," which fits reassuring someone not to apologize.'
          },
          {
            prompt: 'Clarify that you don’t hate exercise, you’re just busy.',
            sentenceWithBlank: '運動が嫌いな（　　　）が、仕事が忙しくて時間がない。',
            options: ['わけがない', 'わけではない', 'ことになっている', 'ことはない'],
            answer: 'わけではない',
            explanation: 'わけではない softens a statement ("it’s not that I dislike it").'
          },
          {
            prompt: 'State that there is no way a rumor like that is true.',
            sentenceWithBlank: '真面目な彼がそんな嘘をつく（　　　）。',
            options: ['わけがない', 'わけにはいかない', 'ことはない', 'ことだ'],
            answer: 'わけがない',
            explanation: 'Judging from his serious character, it is logically impossible for him to tell such a lie → わけがない.'
          },
          {
            prompt: 'Explain a company rule about wearing an ID badge.',
            sentenceWithBlank: '社内では常に社員証を身につける（　　　）。',
            options: ['わけではない', 'ことになっている', 'わけがない', 'ことはない'],
            answer: 'ことになっている',
            explanation: 'ことになっている expresses an established workplace rule.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Sentence Builder: Reasoning & Rules',
        instructions: 'Put the tiles in order to form a smooth N2 sentence.',
        exercises: [
          {
            englishPrompt: 'Because I am driving, I cannot drink alcohol.',
            tiles: ['運転するから、', 'お酒を飲む', 'わけにはいかない。', 'これから'],
            correctSentence: 'これから運転するから、お酒を飲むわけにはいかない。',
            romaji: 'Kore kara unten suru kara, osake o nomu wake ni wa ikanai.',
            explanation: 'これから運転するから (because I am going to drive) explains the reason why you cannot drink (お酒を飲むわけにはいかない).'
          },
          {
            englishPrompt: 'Just because it’s expensive doesn’t mean it’s good.',
            tiles: ['いいものだ', '値段が高い', 'わけではない。', 'からといって、'],
            correctSentence: '値段が高いからといって、いいものだというわけではない。',
            romaji: 'Nedan ga takai kara to itte, ii mono da to iu wake de wa nai.',
            explanation: 'Wait—notice the tiles! Let’s check: 値段が高いからといって、いいものだ + わけではない (or いいものだというわけではない). Using our exact tiles: 値段が高いからといって、いいものだわけではない。'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which expression means "There is no need to worry"?',
        audioText: '心配することはないよ。',
        options: [
          { label: '心配することはない', isCorrect: true },
          { label: '心配するわけにはいかない', isCorrect: false },
          { label: '心配することになっている', isCorrect: false }
        ],
        gentleTip: 'Verb + ことはない is your go-to phrase for "There’s no need to..."'
      },
      {
        prompt: 'You have a secret you promised never to tell. Which ending fits: "誰にも話す＿＿"?',
        audioText: '誰にも話すわけにはいかない。',
        options: [
          { label: 'わけがない', isCorrect: false },
          { label: 'わけではない', isCorrect: false },
          { label: 'わけにはいかない', isCorrect: true }
        ],
        gentleTip: 'When a promise, duty, or social rule stops you from doing something, use わけにはいかない.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 149: Formal Contrast & Trends
  // =========================================================================
  {
    id: 'ch-149',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 149,
    title: 'Formal Contrast & Trends',
    subtitle: 'Describe opposing sides and shifting realities with にもかかわらず, 一方で, 反面, つつある, かねる, and かねない.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Two Sides of the Coin, Plus Things in Motion',
        body: [
          'Advanced Japanese loves balance. Instead of simply saying "but" (でも or が), writers and speakers use specialized connectors to show what kind of contrast they mean. Did something happen *despite* a huge obstacle? That’s にもかかわらず. Are we comparing two different groups or two opposite traits of the same thing? That’s 一方で and 反面.',
          'At the same time, real life is never frozen in place. When a trend is visibly shifting right before our eyes—like summers getting hotter or cashless payments spreading—Japanese uses つつある ("is in the process of...").',
          'Finally, we have a famous pair of twins that differ by just one tiny negative syllable: かねる ("I find it hard/impossible to...") and かねない ("it might very well happen—and that’s bad!"). Mastering these six patterns will immediately make your reading and listening feel effortless.'
        ],
        takeaway: 'Use にもかかわらず for "despite," 一方で/反面 for two-sided contrast, つつある for ongoing trends, かねる for polite refusal, and かねない for risky possibilities.'
      },
      {
        kind: 'items',
        heading: 'Six High-Frequency N2–N1 Connectors & Endings',
        intro: 'Study the nuance of each item—especially the contrast between polite かねる and warning かねない.',
        itemType: 'vocab',
        items: [
          {
            id: 'v5e-149-1',
            japanese: 'にもかかわらず',
            romaji: 'ni mo kakawarazu',
            english: 'despite, in spite of (formal のに)',
            whyAndHow: 'Attaches to nouns, na-adjectives, or plain forms (no だ for nouns/na-adj). Strong contrast against expectations.',
            audioText: '悪天候にもかかわらず、多くの人が集まった。'
          },
          {
            id: 'v5e-149-2',
            japanese: '一方で（は）',
            romaji: 'ippou de (wa)',
            english: 'on the one hand... on the other hand / while',
            whyAndHow: 'Balances two parallel facts, either about two different subjects or two aspects of one situation.',
            audioText: '都市部で人口が増える一方で、地方では過疎化が進んでいる。'
          },
          {
            id: 'v5e-149-3',
            japanese: '反面',
            romaji: 'hanmen',
            english: 'on the other hand, conversely (pros vs. cons)',
            whyAndHow: 'Specifically highlights the flip side of the SAME thing—often a positive side versus a negative side.',
            audioText: 'ネットは便利な反面、個人情報の流出という危険もある。'
          },
          {
            id: 'v5e-149-4',
            japanese: '〜つつある',
            romaji: '...tsutsu aru',
            english: 'is in the process of, is steadily becoming',
            whyAndHow: 'Attaches to the ます-stem of a verb (e.g., 変わりつつある, is changing). Used in news and essays for ongoing trends.',
            audioText: '人々の働き方は大きく変わりつつある。'
          },
          {
            id: 'v5e-149-5',
            japanese: '〜かねる',
            romaji: '...kaneru',
            english: 'find it difficult to, cannot politely bring oneself to',
            whyAndHow: 'Attaches to the ます-stem. A very polite business way to say "I’m sorry, I can’t do that" (e.g., お答えしかねます).',
            audioText: 'その質問にはお答えしかねます。'
          },
          {
            id: 'v5e-149-6',
            japanese: '〜かねない',
            romaji: '...kanenai',
            english: 'might well, runs the risk of (negative outcome)',
            whyAndHow: 'Also attaches to the ます-stem! Literally "cannot say it won’t happen," so it warns about a bad possibility.',
            audioText: '無理をすると、体を壊しかねない。'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'How to Attach Them Cleanly',
        formula: 'Verb ます-stem + つつある / かねる / かねない  |  N / Adj / V + にもかかわらず / 反面',
        formulaMeaning: 'Stem-attached Trends & Warnings  |  Clause-linking Contrasts',
        whyItWorks: 'Notice that つつある, かねる, and かねない all plug straight into the ます-stem (just drop ます!). Meanwhile, にもかかわらず attaches directly to nouns without の or だ (e.g., 雨にもかかわらず, despite the rain).',
        examples: [
          {
            japanese: '環境破壊が深刻化しつつある。',
            romaji: 'Kankyou hakai ga shinkokuka shitsutsu aru.',
            english: 'Environmental destruction is steadily becoming more serious.',
            breakdown: '深刻化する (become serious) → stem 深刻化し + つつある'
          },
          {
            japanese: '個人的な事情については、お話ししかねます。',
            romaji: 'Kojinteki na jijou ni tsuite wa, ohanashi shikanemasu.',
            english: 'Regarding personal circumstances, I am unable to speak about them.',
            breakdown: 'お話しする → stem お話しし + かねます (polite refusal)'
          },
          {
            japanese: 'そんな小さなミスが、大きな事故につながりかねない。',
            romaji: 'Sonna chiisana misu ga, ookina jiko ni tsunagarikanenai.',
            english: 'Such a small mistake could easily lead to a major accident.',
            breakdown: 'つながる (lead to) → stem つながり + かねない (risky possibility)'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Customer Service & Strategy',
        setting: 'A store manager, Hayashi, talks with a staff member, Mori, about a new policy.',
        lines: [
          {
            speaker: 'Mori',
            japanese: '店長、お客様から割引について質問されたのですが、私では判断しかねます。',
            romaji: 'Tenchou, okyakusama kara waribiki ni tsuite shitsumon sareta no desu ga, watashi de wa handan shikanemasu.',
            english: 'Manager, a customer asked about a discount, and I’m not in a position to decide.'
          },
          {
            speaker: 'Hayashi',
            japanese: '分かりました。ただ、規則を無視して特別扱いすると、後でトラブルになりかねないからね。',
            romaji: 'Wakarimashita. Tada, kisoku o mushi shite tokubetsu atsukai suru to, ato de toraburu ni narikanenai kara ne.',
            english: 'Understood. Still, if we ignore the rules and give special treatment, it could easily cause trouble later.'
          },
          {
            speaker: 'Mori',
            japanese: 'そうですよね。マニュアルは厳格な反面、迷わずに済むという良さもあります。',
            romaji: 'Sou desu yo ne. Manyuaru wa genkaku na hanmen, mayowazu ni sumu to iu yosa mo arimasu.',
            english: 'That’s true. On the one hand the manual is strict, but on the other hand it has the benefit of keeping us from hesitating.'
          },
          {
            speaker: 'Hayashi',
            japanese: 'ええ。時代とともにサービスも変化しつつあるけれど、基本は大切にしていこう。',
            romaji: 'Ee. Jidai to tomo ni saabisu mo henka shitsutsu aru keredo, kihon wa taisetsu ni shite ikou.',
            english: 'Yes. Services are changing along with the times, too, but let’s keep valuing the basics.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Contrast, Trends & Warnings',
        instructions: 'Select the best grammar item for each context.',
        exercises: [
          {
            prompt: 'Warn that driving while sleepy could cause an accident.',
            sentenceWithBlank: '眠いまま運転していると、事故を起こし（　　　）。',
            options: ['かねない', 'かねる', 'つつある', '反面'],
            answer: 'かねない',
            explanation: '起こす (cause) + かねない expresses a dangerous possibility.'
          },
          {
            prompt: 'Politely decline to agree with a proposal.',
            sentenceWithBlank: 'そのご提案には、残念ながら賛成し（　　　）。',
            options: ['かねます', 'かねません', 'つつあります', 'にもかかわらず'],
            answer: 'かねます',
            explanation: '賛成しかねます is a polite, formal way to say "I’m afraid I cannot agree."'
          },
          {
            prompt: 'Show that a city is convenient, yet noisy.',
            sentenceWithBlank: '都会は生活に便利な（　　　）、騒音や人混みが多いという欠点もある。',
            options: ['にもかかわらず', '反面', 'つつある', 'かねない'],
            answer: '反面',
            explanation: '反面 contrasts a positive side (convenient) and a negative side (noise/crowds) of the same subject (the city).'
          },
          {
            prompt: 'State that despite being warned, he made the same mistake.',
            sentenceWithBlank: '何度も注意された（　　　）、彼はまた同じミスをした。',
            options: ['一方で', 'にもかかわらず', 'つつある', 'かねない'],
            answer: 'にもかかわらず',
            explanation: 'にもかかわらず means "despite" (despite being warned many times).'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Sentence Builder: Trends & Warnings',
        instructions: 'Arrange the tiles into a natural sentence.',
        exercises: [
          {
            englishPrompt: 'Despite the heavy rain, the outdoor concert was held.',
            tiles: ['激しい雨', 'にもかかわらず、', '開かれた。', '野外コンサートは'],
            correctSentence: '激しい雨にもかかわらず、野外コンサートは開かれた。',
            romaji: 'Hageshii ame ni mo kakawarazu, yagai konsaato wa hirakareta.',
            explanation: '激しい雨 (heavy rain) + にもかかわらず (despite) comes first, setting up the surprising result.'
          },
          {
            englishPrompt: 'Traditional crafts are gradually disappearing.',
            tiles: ['伝統工芸が', '消えつつある。', '少しずつ', '日本の'],
            correctSentence: '日本の伝統工芸が少しずつ消えつつある。',
            romaji: 'Nihon no dentou kougei ga sukoshi zutsu kietsutsu aru.',
            explanation: '日本の伝統工芸が (Japan’s traditional crafts) + 少しずつ (little by little) + 消えつつある (are disappearing).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which sentence means "I’m afraid I cannot accept this request"?',
        audioText: 'このご依頼はお受けしかねます。',
        options: [
          { label: 'お受けしかねます', isCorrect: true },
          { label: 'お受けしかねない', isCorrect: false },
          { label: 'お受けしつつある', isCorrect: false }
        ],
        gentleTip: 'かねる (polite: かねます) means "cannot bring oneself to / politely decline." かねない warns of a bad possibility.'
      },
      {
        prompt: 'Which ending describes a trend that is happening step by step right now?',
        audioText: '経済は回復しつつある。',
        options: [
          { label: '回復しかねない', isCorrect: false },
          { label: '回復しつつある', isCorrect: true },
          { label: '回復した反面', isCorrect: false }
        ],
        gentleTip: 'Verb ます-stem + つつある = "is steadily doing / is in the process of..."'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 150: Exact Timing & Murphy’s Law
  // =========================================================================
  {
    id: 'ch-150',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 150,
    title: 'Exact Timing & Murphy’s Law',
    subtitle: 'Capture split-second moments, turning points, and bad-luck timing with た途端, うちに, て初めて, ばかりに, に限って, and ほど.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'When Timing Is Everything (And When Luck Goes Wrong)',
        body: [
          'Have you ever stepped outside without an umbrella, and the very second you closed your front door, it started pouring? Or studied all night for a test, only to oversleep on the ONE morning you actually had an exam? English speakers joke about "Murphy’s Law"—anything that can go wrong will go wrong at the worst possible moment.',
          'Japanese has wonderfully expressive grammar for exact timing and ironic luck. た途端 (the instant X happened, Y unexpectedly happened) captures a split-second surprise. うちに (while X is still true) urges you to act before a window closes. て初めて (only after doing X did I realize Y) marks a personal turning point.',
          'And for Murphy’s Law? ばかりに expresses deep regret ("just because I did X, this terrible thing happened"), while に限って points at uncanny bad timing ("of all days, on the one day I...").'
        ],
        takeaway: 'Exact timing grammar lets you zoom in on the exact second something happened (た途端), a closing window (うちに), a realization (て初めて), or ironic regret (ばかりに・に限って).'
      },
      {
        kind: 'builder',
        heading: 'Timing & Regret Patterns in Action',
        formula: 'Vた + 途端(に)  |  Vて + 初めて  |  Plain + ばかりに  |  N + に限って',
        formulaMeaning: 'The instant... | Only after... | Just because... | Of all times/people...',
        whyItWorks: 'Notice the restrictions that exam writers love to test: た途端 cannot be used for your own planned action ("the instant I got home, I will study" is unnatural—the second half must be something involuntary or surprising). Similarly, ばかりに almost always ends in a negative, regretful result.',
        examples: [
          {
            japanese: '立ち上がった途端、めまいがして倒れそうになった。',
            romaji: 'Tachiagatta totan, memai ga shite taoresou ni natta.',
            english: 'The instant I stood up, I got dizzy and nearly collapsed.',
            breakdown: '立ち上がった (stood up) + 途端 (the very instant) + dizzy/nearly fell (unplanned!)'
          },
          {
            japanese: '親元を離れて暮らしてみて初めて、親のありがたみが分かった。',
            romaji: 'Oyamoto o hanarete kurashite mite hajimete, oya no arigatami ga wakatta.',
            english: 'Only after living away from home did I understand how grateful I should be to my parents.',
            breakdown: '暮らしてみて (tried living) + 初めて (for the first time / only after) + realized'
          },
          {
            japanese: '安物を買ったばかりに、一週間で壊れてしまった。',
            romaji: 'Yasumono o katta bakari ni, isshuukan de kowarete shimatta.',
            english: 'Just because I bought a cheap item, it ended up breaking in one week.',
            breakdown: '買った (bought) + ばかりに (just because—with regret!) + broke'
          },
          {
            japanese: '傘を持ってこない日に限って、急に雨が降り出す。',
            romaji: 'Kasa o motte konai hi ni kagitte, kyuu ni ame ga furidasu.',
            english: 'Of all days, on the day I don’t bring an umbrella, it suddenly starts raining.',
            breakdown: '傘を持ってこない日 (day I don’t bring an umbrella) + に限って (of all days)'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Two More Gems: うちに and ほど',
        tipTitle: 'Before It’s Too Late & "The More... The More"',
        body: [
          'うちに means "while a state still lasts" (before it changes). You hear it at the dinner table every day: 温かいうちに召し上がってください ("Please eat it while it’s still warm!"). It also means "during the process of doing X, Y naturally happened," like 練習しているうちに上手になった (While practicing, I got better).',
          'Meanwhile, ほど shows degree or proportion. In the pattern 〜ば〜ほど ("the more X, the more Y"), it’s super handy: 考えれば考えるほど分からなくなる (The more I think about it, the less I understand). You can also use ほど after a vivid exaggeration: 涙が出るほど笑った (I laughed so hard that tears came out).'
        ],
        commonMistake: {
          wrong: '家を出た途端、友達に電話しよう。',
          right: '家を出た途端、雨が降ってきた。',
          why: 'た途端 must be followed by an unexpected or uncontrolled event—not your own intention or command (よう / ください).'
        }
      },
      {
        kind: 'dialogue',
        heading: 'A Classic Bad-Luck Morning',
        setting: 'Kenji arrives at the office looking flustered and tells his coworker Yuki what happened.',
        lines: [
          {
            speaker: 'Yuki',
            japanese: '健二さん、どうしたんですか。すごく息が切れていますよ。',
            romaji: 'Kenji-san, dou shita n desu ka. Sugoku iki ga kirete imasu yo.',
            english: 'Kenji, what happened? You’re completely out of breath.'
          },
          {
            speaker: 'Kenji',
            japanese: '大事な会議がある日に限って、目覚ましが鳴らなかったんだよ。',
            romaji: 'Daiji na kaigi ga aru hi ni kagitte, mezamashi ga naranakatta n da yo.',
            english: 'Of all days, on the day we have an important meeting, my alarm didn’t go off!'
          },
          {
            speaker: 'Yuki',
            japanese: 'ええっ、それは大変でしたね。',
            romaji: 'Ee, sore wa taihen deshita ne.',
            english: 'Oh no, that must have been awful.'
          },
          {
            speaker: 'Kenji',
            japanese: 'しかも、駅に着いた途端、電車が止まってしまって。遅れなくてよかったよ。',
            romaji: 'Shikamo, eki ni tsuita totan, densha ga tomatte shimatte. Okurenakute yokatta yo.',
            english: 'On top of that, the instant I got to the station, the train stopped. I’m just glad I wasn’t late.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Timing & Regret',
        instructions: 'Choose the pattern that best matches the timing or emotion.',
        exercises: [
          {
            prompt: 'Express regret: "Just because I told one lie, nobody trusts me anymore."',
            sentenceWithBlank: '一度うそをついた（　　　）、誰にも信じてもらえなくなった。',
            options: ['途端', 'ばかりに', 'うちに', 'て初めて'],
            answer: 'ばかりに',
            explanation: 'ばかりに expresses regret over a single cause leading to a painful result.'
          },
          {
            prompt: 'Express "Only after becoming a parent did I understand my mother’s feelings."',
            sentenceWithBlank: '自分が親になっ（　　　）、母の気持ちが理解できた。',
            options: ['た途端', 'て初めて', 'ばかりに', 'うちに'],
            answer: 'て初めて',
            explanation: 'て初めて means "only after doing X did I finally experience/realize Y."'
          },
          {
            prompt: 'Express "Let’s leave before it gets dark."',
            sentenceWithBlank: '暗くならない（　　　）、帰りましょう。',
            options: ['うちに', '途端に', 'ばかりに', 'ほど'],
            answer: 'うちに',
            explanation: 'Verb ない-form + うちに means "while it is still not (dark) / before it gets (dark)."'
          },
          {
            prompt: 'Express "The more you practice, the better you get."',
            sentenceWithBlank: '練習すればする（　　　）、上手になります。',
            options: ['ばかりに', 'ほど', 'うちに', 'に限って'],
            answer: 'ほど',
            explanation: '〜ば〜ほど is the standard pattern for "the more X, the more Y."'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Sentence Builder: Timing & Murphy’s Law',
        instructions: 'Arrange the tiles into a natural sentence.',
        exercises: [
          {
            englishPrompt: 'The instant I opened the window, a cold wind blew in.',
            tiles: ['冷たい風が', '窓を開けた', '入ってきた。', '途端、'],
            correctSentence: '窓を開けた途端、冷たい風が入ってきた。',
            romaji: 'Mado o aketa totan, tsumetai kaze ga haitte kita.',
            explanation: '窓を開けた途端 (the instant I opened the window) + 冷たい風が入ってきた (a cold wind came in).'
          },
          {
            englishPrompt: 'Of all people, the person who is usually always on time was late today.',
            tiles: ['いつも時間を守る', '今日に限って', 'あの人に限って、', '遅刻した。'],
            correctSentence: 'いつも時間を守るあの人に限って、今日に限って遅刻した。',
            romaji: 'Itsumo jikan o mamoru ano hito ni kagitte, kyou ni kagitte chikoku shita.',
            explanation: 'いつも時間を守るあの人に限って (of all people, that person who always keeps time) + 今日に限って (of all days, today) + 遅刻した.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which sentence uses た途端 correctly?',
        audioText: 'ドアを開けた途端、猫が飛び出してきた。',
        options: [
          { label: 'ドアを開けた途端、猫が飛び出してきた。', isCorrect: true },
          { label: '家に着いた途端、寝てください。', isCorrect: false },
          { label: '卒業した途端、旅行に行くつもりだ。', isCorrect: false }
        ],
        gentleTip: 'た途端 requires an unexpected or involuntary event in the second half—not a request or personal plan.'
      },
      {
        prompt: 'What feeling does ばかりに carry?',
        audioText: 'うそをついたばかりに、信用を失った。',
        options: [
          { label: 'Happy surprise', isCorrect: false },
          { label: 'Deep regret over a bad result', isCorrect: true },
          { label: 'Neutral future schedule', isCorrect: false }
        ],
        gentleTip: 'ばかりに means "just because (I did X), this unfortunate thing happened."'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 151: N1 Inevitability & Root Causes
  // =========================================================================
  {
    id: 'ch-151',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 151,
    title: 'N1 Inevitability & Root Causes',
    subtitle: 'Command N1 formal inevitability and deep emotion: ざるを得ない, 余儀なくされる, ほかない, にほかならない, てやまない, and を禁じ得ない.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'When There Is Only One Choice—Or Only One Truth',
        body: [
          'As you enter N1 territory, Japanese shifts from personal feelings ("I have to...") to weighty, formal statements about necessity, root causes, and deep emotion. These are the phrases you hear in news broadcasts, company press releases, and literary essays.',
          'First, look at inevitability: ざるを得ない ("have no choice but to"), 余儀なくされる ("be forced by circumstances to"), and ほかない ("there is nothing left to do but"). All three say "our hands are tied," but 余儀なくされる sounds like an official report about a company or event being forced to cancel or change plans.',
          'Next, look at deep conviction: にほかならない ("it is nothing other than...") points a spotlight at the single true root cause. Meanwhile, てやまない ("cannot stop feeling/hoping") and を禁じ得ない ("cannot help feeling") express heartfelt, formal emotion—like wishing for peace or feeling shocked by sad news.'
        ],
        comparison: {
          leftLabel: 'Everyday N4–N3',
          leftText: '中止しなければなりません。(We have to cancel it.)',
          rightLabel: 'Formal N1',
          rightText: '中止を余儀なくされた。(We were forced to cancel it.)'
        },
        takeaway: 'N1 inevitability patterns (ざるを得ない・余儀なくされる・ほかない) express unavoidable choices, while にほかならない, てやまない, and を禁じ得ない express root causes and noble, formal emotion.'
      },
      {
        kind: 'items',
        heading: 'Six Core N1 Power Expressions',
        intro: 'Pay close attention to the verb forms each expression attaches to—especially the special ない-stem rule for ざるを得ない!',
        itemType: 'vocab',
        items: [
          {
            id: 'v5e-151-1',
            japanese: '〜ざるを得ない',
            romaji: '...zaru o enai',
            english: 'have no choice but to (reluctantly)',
            whyAndHow: 'Attaches to the ない-stem (e.g., 行く → 行かざるを得ない). Watch out for する: it becomes せざるを得ない!',
            audioText: '計画を見直さざるを得ない。'
          },
          {
            id: 'v5e-151-2',
            japanese: '〜を余儀なくされる',
            romaji: '...o yoginaku sareru',
            english: 'be forced to (by external circumstances)',
            whyAndHow: 'Attaches to a noun (like 中止, 変更, 延期). Very common in newspapers.',
            audioText: '台風のため、イベントは中止を余儀なくされた。'
          },
          {
            id: 'v5e-151-3',
            japanese: '〜ほかない / ほかはない',
            romaji: '...hoka nai / hoka wa nai',
            english: 'there is no other way but to',
            whyAndHow: 'Attaches to the dictionary form of a verb. Feels like shrugging your shoulders and accepting the only option left.',
            audioText: 'こうなったら、諦めるほかない。'
          },
          {
            id: 'v5e-151-4',
            japanese: '〜にほかならない',
            romaji: '...ni hoka naranai',
            english: 'is nothing other than, is precisely because of',
            whyAndHow: 'Attaches to a noun or から. Identifies the one true core reason.',
            audioText: '成功したのは、彼の努力の結果にほかならない。'
          },
          {
            id: 'v5e-151-5',
            japanese: '〜てやまない',
            romaji: '...te yamanai',
            english: 'never cease to (hope, wish, respect)',
            whyAndHow: 'Used with warm, positive verbs like 願う (wish), 祈る (pray), 期待する (hope), 尊敬する (respect).',
            audioText: '世界が平和になることを願ってやまない。'
          },
          {
            id: 'v5e-151-6',
            japanese: '〜を禁じ得ない',
            romaji: '...o kinjienai',
            english: 'cannot help feeling (sympathy, shock, anger)',
            whyAndHow: 'Attaches to emotion nouns like 驚き (surprise), 同情 (sympathy), 怒り (anger), 涙 (tears).',
            audioText: 'その悲しい知らせに、涙を禁じ得なかった。'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Watch the する Exception!',
        formula: 'Vない-stem + ざるを得ない  (BUT する → せざるを得ない)  |  N + を余儀なくされる',
        formulaMeaning: 'Reluctant Necessity  |  Forced by Circumstances',
        whyItWorks: 'ざる is an old classical negative ending. That is why する turns into せざる (not しざる!) before を得ない. Knowing せざるを得ない on sight will save you easy points on every N1 test.',
        examples: [
          {
            japanese: '予算が足りないため、計画を中止せざるを得ない。',
            romaji: 'Yosan ga tarinai tame, keikaku o chuushi sezaru o enai.',
            english: 'Because the budget is insufficient, we have no choice but to cancel the plan.',
            breakdown: '中止する (cancel) → 中止せ + ざるを得ない'
          },
          {
            japanese: '故障した機械は、新しいものに交換するほかない。',
            romaji: 'Koshou shita kikai wa, atarashii mono ni koukan suru hoka nai.',
            english: 'There is nothing left to do but replace the broken machine with a new one.',
            breakdown: '交換する (dictionary form) + ほかない'
          },
          {
            japanese: '今回の失敗は、準備不足の結果にほかならない。',
            romaji: 'Konkai no shippai wa, junbi busoku no kekka ni hoka naranai.',
            english: 'This failure is nothing other than the result of insufficient preparation.',
            breakdown: '準備不足の結果 (noun) + にほかならない'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'News Brief: A Difficult Decision',
        title: '老舗旅館の決断',
        paragraphs: [
          {
            japanese: '百年以上の歴史を持つ山あいの老舗旅館が、来月をもって一時休業を余儀なくされた。建物の老朽化に加え、後継者不足が深刻化したためである。',
            romaji: 'Hyakunen ijou no rekishi o motsu yamaai no shinise ryokan ga, raigetsu o motte ichiji kyuugyou o yoginaku sareta. Tatemono no roukyuuka ni kuwae, koukeisha busoku ga shinkokuka shita tame de aru.',
            english: 'A long-established traditional inn in the mountains with over a hundred years of history has been forced to temporarily close next month. This is due to a worsening shortage of successors in addition to the aging of the building.'
          },
          {
            japanese: '常連客からは惜しむ声が多く寄せられており、社長も「苦渋の決断だが、安全を第一に考えれば休業せざるを得なかった」と語る。地元の人々も、一日も早い再開を願ってやまない。',
            romaji: 'Jourenkyaku kara wa oshimu koe ga ooku yoserarete ori, shachou mo "Kujuu no ketsudan da ga, anzen o daiichi ni kangaereba kyuugyou sezaru o enakatta" to kataru. Jimoto no hitobito mo, ichinichi mo hayai saikai o negatte yamanai.',
            english: 'Many voices of regret have been sent in from regular guests, and the president also says, "It was a painful decision, but putting safety first, we had no choice but to close." The local residents also never cease to hope for the earliest possible reopening.'
          }
        ],
        questions: [
          {
            question: 'Why was the inn forced to close temporarily?',
            options: [
              'Because tourists stopped visiting the mountains.',
              'Because of an aging building and a lack of successors.',
              'Because a typhoon destroyed the road.'
            ],
            answer: 'Because of an aging building and a lack of successors.'
          },
          {
            question: 'What do the local residents feel?',
            options: [
              'They are angry at the president.',
              'They sincerely hope it reopens as soon as possible.',
              'They want to turn the building into a museum.'
            ],
            answer: 'They sincerely hope it reopens as soon as possible.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: N1 Inevitability & Emotion',
        instructions: 'Choose the exact N1 pattern that fits both grammar and tone.',
        exercises: [
          {
            prompt: 'Complete the sentence with the correct form of 諦める (give up).',
            sentenceWithBlank: 'ここまで条件が悪いと、参加を（　　　）。',
            options: ['諦めざるを得ない', '諦め余儀なくされる', '諦めてやまない', '諦めを禁じ得ない'],
            answer: '諦めざるを得ない',
            explanation: '諦める → ない-stem 諦め + ざるを得ない ("have no choice but to give up").'
          },
          {
            prompt: 'Express deep sympathy that you cannot hold back.',
            sentenceWithBlank: '被災地の映像を見て、同情（　　　）。',
            options: ['を禁じ得なかった', 'てやまなかった', 'にほかならなかった', 'ほかはなかった'],
            answer: 'を禁じ得なかった',
            explanation: '同情 (sympathy) is an emotion noun, which pairs naturally with を禁じ得ない.'
          },
          {
            prompt: 'Point to the single root cause of the team’s victory.',
            sentenceWithBlank: 'チームが優勝できたのは、全員の団結力の賜物（　　　）。',
            options: ['にほかならない', 'ざるを得ない', 'を禁じ得ない', 'てやまない'],
            answer: 'にほかならない',
            explanation: 'にほかならない means "is nothing other than" (the fruit of everyone’s unity).'
          },
          {
            prompt: 'Express a heartfelt wish for a friend’s recovery.',
            sentenceWithBlank: '友人の一日も早い回復を（　　　）。',
            options: ['祈ってやまない', '祈るほかない', '祈らざるを得ない', '祈りを禁じ得ない'],
            answer: '祈ってやまない',
            explanation: '祈る (pray/wish) pairs with てやまない to show sincere, ongoing hope.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Sentence Builder: N1 Inevitability',
        instructions: 'Arrange the tiles into a formal N1 sentence.',
        exercises: [
          {
            englishPrompt: 'Because of the heavy snow, the flight was forced to be canceled.',
            tiles: ['欠航を', '大雪のため、', '余儀なくされた。', 'その便は'],
            correctSentence: '大雪のため、その便は欠航を余儀なくされた。',
            romaji: 'Ooyuki no tame, sono bin wa kekkou o yoginaku sareta.',
            explanation: '大雪のため (due to heavy snow) + その便は (that flight) + 欠航を余儀なくされた (was forced into cancellation).'
          },
          {
            englishPrompt: 'Now that it has come to this, there is nothing left to do but wait.',
            tiles: ['こうなったら、', '待つ', '連絡を', 'ほかない。'],
            correctSentence: 'こうなったら、連絡を待つほかない。',
            romaji: 'Kou nattara, renraku o matsu hoka nai.',
            explanation: 'こうなったら (now that it’s like this) + 連絡を待つほかない (there is no choice but to wait for word).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What is the correct ざるを得ない form of 変更する (to change)?',
        audioText: '予定を変更せざるを得ない。',
        options: [
          { label: '変更しざるを得ない', isCorrect: false },
          { label: '変更せざるを得ない', isCorrect: true },
          { label: '変更すざるを得ない', isCorrect: false }
        ],
        gentleTip: 'Remember the golden exception: する always becomes せざるを得ない!'
      },
      {
        prompt: 'Which expression pairs with emotion nouns like 驚き (surprise) or 涙 (tears)?',
        audioText: '驚きを禁じ得ない。',
        options: [
          { label: '〜を禁じ得ない', isCorrect: true },
          { label: '〜てやまない', isCorrect: false },
          { label: '〜にほかならない', isCorrect: false }
        ],
        gentleTip: 'Noun (emotion) + を禁じ得ない = "cannot help feeling..."'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 152: N1 Logic, Concession & Evaluation
  // =========================================================================
  {
    id: 'ch-152',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 152,
    title: 'N1 Logic, Concession & Evaluation',
    subtitle: 'Build persuasive arguments with を踏まえて, ものの, とはいえ, にしては, にしても, and ばこそ.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'How to Argue Like an Editorial Writer',
        body: [
          'Great thinkers don’t just say "I think A." They say: "Taking B into account (を踏まえて), although C is true (ものの / とはいえ), judging from D (にしては), even if we grant E (にしても), it is precisely because of F (ばこそ) that A is true!"',
          'These six N1 connectors give your arguments structure and nuance. を踏まえて shows you are basing your next step on solid data or past lessons. ものの and とはいえ both mean "although," letting you acknowledge a fact before pivoting to a contrasting reality.',
          'Meanwhile, にしては and にしても help you evaluate people and situations fairly, and ばこそ spotlights the ONE true reason behind an action—often out of love, care, or pride.'
        ],
        takeaway: 'Use を踏まえて to ground your decision in facts, ものの/とはいえ for mature concessions, にしては for surprising evaluations, and ばこそ for "precisely because."'
      },
      {
        kind: 'builder',
        heading: 'Six Persuasive Logic Patterns',
        formula: 'N + を踏まえて  |  Plain + ものの / とはいえ  |  N/Plain + にしては / にしても  |  Vば + こそ',
        formulaMeaning: 'Based on... | Although... | For a... / Even if... | Precisely because...',
        whyItWorks: 'Notice how にしては compares reality against a standard ("for a beginner, she’s amazing!"). By contrast, にしても means "even granting that..." ("even if you’re busy, you should call"). And ばこそ is emphatic: 愛していればこそ叱るのだ ("It is precisely because I love you that I scold you").',
        examples: [
          {
            japanese: '今回の調査結果を踏まえて、新しい計画を立てることにした。',
            romaji: 'Konkai no chousa kekka o fumaete, atarashii keikaku o tateru koto ni shita.',
            english: 'Based on the results of this survey, we decided to make a new plan.',
            breakdown: '調査結果 (survey results) + を踏まえて (taking into account)'
          },
          {
            japanese: '春になったとはいえ、朝晩はまだかなり冷え込む。',
            romaji: 'Haru ni natta to wa ie, asaban wa mada kanari hiekomu.',
            english: 'Although it has become spring, mornings and evenings are still quite chilly.',
            breakdown: '春になった (became spring) + とはいえ (even though that is true)'
          },
          {
            japanese: '彼は日本に来てまだ半年にしては、漢字をよく知っている。',
            romaji: 'Kare wa Nihon ni kite mada hantoshi ni shite wa, kanji o yoku shitte iru.',
            english: 'For someone who has only been in Japan for half a year, he knows kanji very well.',
            breakdown: 'まだ半年 (only half a year) + にしては (for that standard, surprisingly...)'
          },
          {
            japanese: 'あなたの将来を思えばこそ、厳しいことも言うのです。',
            romaji: 'Anata no shourai o omoeba koso, kibishii koto mo iu no desu.',
            english: 'It is precisely because I care about your future that I say strict things too.',
            breakdown: '思えば (if/since I think of) + こそ (precisely)'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'ものの vs. とはいえ: Subtle Twin Differences',
        tipTitle: 'Personal Concession vs. Broad Fact',
        body: [
          'Both ものの and とはいえ translate to "although / even though," and both are polite and literary. So how do you tell them apart?',
          'ものの often introduces a personal action or situation that didn’t turn out as smoothly as expected: 買ってはみたものの、一度も使っていない ("Although I went ahead and bought it, I haven’t used it once"). Notice that you cannot attach ものの to a plain noun—you need a verb or adjective.',
          'とはいえ, on the other hand, happily attaches to nouns (子どもとはいえ, "even though he’s a child") and feels like stepping back to acknowledge a general truth before adding a "but": "Yes, X is true, nevertheless Y."'
        ],
        commonMistake: {
          wrong: '日曜日ものの、仕事をしなければならない。',
          right: '日曜日とはいえ、仕事をしなければならない。',
          why: 'ものの cannot follow a bare noun like 日曜日 directly! Use とはいえ (or 日曜日だとはいえ) after nouns.'
        }
      },
      {
        kind: 'dialogue',
        heading: 'Reviewing the Project Proposal',
        setting: 'Two colleagues, Aoki and Watanabe, evaluate a junior teammate’s presentation.',
        lines: [
          {
            speaker: 'Aoki',
            japanese: '高橋くんの企画書、初めて書いたにしてはとてもよくできていましたね。',
            romaji: 'Takahashi-kun no kikakusho, hajimete kaita ni shite wa totemo yoku dekite imashita ne.',
            english: 'Takahashi’s proposal was very well done for his first time writing one, wasn’t it?'
          },
          {
            speaker: 'Watanabe',
            japanese: 'ええ。ただ、よく書けているものの、予算の数字が少し甘いですね。',
            romaji: 'Ee. Tada, yoku kakete iru mono no, yosan no suuji ga sukoshi amai desu ne.',
            english: 'Yes. However, although it is well written, the budget figures are a little optimistic.'
          },
          {
            speaker: 'Aoki',
            japanese: 'そうですね。本人のためを思えばこそ、そこはしっかり指摘しておきましょう。',
            romaji: 'Sou desu ne. Honnin no tame o omoeba koso, soko wa shikkari shiteki shite okimashou.',
            english: 'True. Precisely because we want what’s best for him, let’s point that out clearly.'
          },
          {
            speaker: 'Watanabe',
            japanese: 'はい。今回のフィードバックを踏まえて、きっと次はもっと良くなりますよ。',
            romaji: 'Hai. Konkai no fiidobakku o fumaete, kitto tsugi wa motto yoku narimasu yo.',
            english: 'Yes. Taking this feedback into account, I’m sure his next one will be even better.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Logic & Evaluation',
        instructions: 'Select the N1 connector that fits the meaning and grammar.',
        exercises: [
          {
            prompt: 'Express "Taking past failures into account, we will proceed carefully."',
            sentenceWithBlank: '過去の失敗（　　　）、慎重に進めていきたい。',
            options: ['を踏まえて', 'にしては', 'ばこそ', 'とはいえ'],
            answer: 'を踏まえて',
            explanation: '過去の失敗を踏まえて means "basing our actions on past failures."'
          },
          {
            prompt: 'Express "For someone who says he is on a diet, he eats a lot."',
            sentenceWithBlank: 'ダイエット中だと言う（　　　）、よく食べますね。',
            options: ['にしては', 'ばこそ', 'を踏まえて', 'ものの'],
            answer: 'にしては',
            explanation: 'Comparing his actual eating against the standard of "being on a diet" uses にしては.'
          },
          {
            prompt: 'Express "Even if it was a joke, you shouldn’t say something so cruel."',
            sentenceWithBlank: '冗談だった（　　　）、あんなひどいことを言うべきではない。',
            options: ['にしても', 'にしては', 'ばこそ', 'を踏まえて'],
            answer: 'にしても',
            explanation: 'にしても means "even granting that it was a joke."'
          },
          {
            prompt: 'Express "It is precisely because it’s difficult that it’s worth doing."',
            sentenceWithBlank: '難しけれ（　　　）、やりがいがあるというものだ。',
            options: ['ばこそ', 'ものの', 'とはいえ', 'にしては'],
            answer: 'ばこそ',
            explanation: '難しい → 難しければ + こそ = "precisely because it is difficult."'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Sentence Builder: Persuasive Logic',
        instructions: 'Put the tiles in order to create an N1 sentence.',
        exercises: [
          {
            englishPrompt: 'Although I bought the book, I haven’t had time to read it yet.',
            tiles: ['読む時間が', 'その本を', 'ない。', '買ったものの、'],
            correctSentence: 'その本を買ったものの、読む時間がない。',
            romaji: 'Sono hon o katta mono no, yomu jikan ga nai.',
            explanation: 'その本を買ったものの (although I bought that book) + 読む時間がない (I don’t have time to read it).'
          },
          {
            englishPrompt: 'Even though it is a small company, its technology is world-class.',
            tiles: ['世界トップレベルだ。', '小さい会社', 'その技術力は', 'とはいえ、'],
            correctSentence: '小さい会社とはいえ、その技術力は世界トップレベルだ。',
            romaji: 'Chiisai kaisha to wa ie, sono gijutsuryoku wa sekai toppu reberu da.',
            explanation: '小さい会社とはいえ (although it’s a small company) + その技術力は世界トップレベルだ.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which sentence correctly uses にしては ("for a..., surprisingly...")?',
        audioText: '子供にしては、よく知っている。',
        options: [
          { label: '子供にしては、よく知っている。', isCorrect: true },
          { label: '子供にしては、よく遊ぶ。', isCorrect: false },
          { label: '子供にしても、よく知っている。', isCorrect: false }
        ],
        gentleTip: 'にしては always highlights a gap between the expected standard (a child) and a surprising reality (knows a lot).'
      },
      {
        prompt: 'What does ばこそ emphasize?',
        audioText: '君を信じればこそ、任せたんだ。',
        options: [
          { label: 'A minor regret', isCorrect: false },
          { label: 'The single, heartfelt reason ("precisely because")', isCorrect: true },
          { label: 'A random coincidence', isCorrect: false }
        ],
        gentleTip: 'ばこそ spotlights the exact reason behind an action—often one of deep trust, love, or effort.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 153: N1 Literary Extremes & Special Conditions
  // =========================================================================
  {
    id: 'ch-153',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 153,
    title: 'N1 Literary Extremes & Special Conditions',
    subtitle: 'Master high-level literary precision: 極まりない, に堪えない, に足る, とあって, なくしては, であれ, and に至るまで.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'The Poetry and Precision of N1 Literature',
        body: [
          'At the top of the Japanese pyramid, you meet expressions that carry a unmistakable literary ring. You might not use them when ordering ramen, but you will see them in novels, formal speeches, and N1 reading passages.',
          'Some of these express extreme quality or value: 極まりない ("extremely / beyond words") intensifies an adjective, に堪えない ("unbearable to watch/hear" or "deeply worthy of gratitude"), and に足る ("worthy of trust/respect").',
          'Others set up dramatic conditions or sweeping scope: とあって ("precisely because of this special occasion"), なくしては ("without X, Y cannot exist"), であれ ("no matter who/what it may be"), and に至るまで ("all the way down to the smallest detail").'
        ],
        takeaway: 'These seven N1 patterns add dramatic emphasis, formal evaluation, and sweeping scope to speeches, essays, and literature.'
      },
      {
        kind: 'items',
        heading: 'Seven Classic N1 Literary Patterns',
        intro: 'Notice which words pair naturally with each pattern—for example, 極まりない loves な-adjectives, while に至るまで loves lists from big to small.',
        itemType: 'vocab',
        items: [
          {
            id: 'v5e-153-1',
            japanese: '〜極まりない',
            romaji: '...kiwamarinai',
            english: 'extremely, utterly (mostly negative or formal)',
            whyAndHow: 'Attaches to the stem of な-adjectives (e.g., 失礼極まりない, utterly rude; 危険極まりない, extremely dangerous).',
            audioText: 'そんな態度は失礼極まりない。'
          },
          {
            id: 'v5e-153-2',
            japanese: '〜に堪えない',
            romaji: '...ni taenai',
            english: 'unbearable to (watch/hear) OR deeply worthy of (thanks)',
            whyAndHow: 'With 見る/聞く it means "unbearable to watch/hear." With 感謝/遺憾 it means "deeply grateful / deeply regrettable."',
            audioText: '皆様のご支援に感謝に堪えません。'
          },
          {
            id: 'v5e-153-3',
            japanese: '〜に足る',
            romaji: '...ni taru',
            english: 'worthy of, deserving of',
            whyAndHow: 'Attaches to dictionary-form verbs or nouns like 信頼 (trust) and 尊敬 (respect): 信頼に足る人物 (a person worthy of trust).',
            audioText: '彼は信頼に足る人物だ。'
          },
          {
            id: 'v5e-153-4',
            japanese: '〜とあって',
            romaji: '...to atte',
            english: 'precisely because of this special situation',
            whyAndHow: 'Used when a special event (a sale, a rare holiday, a famous guest) explains why a crowd or special reaction happened.',
            audioText: '人気歌手のコンサートとあって、会場は超満員だった。'
          },
          {
            id: 'v5e-153-5',
            japanese: '〜なくしては',
            romaji: '...naku shite wa',
            english: 'without (X, Y is impossible)',
            whyAndHow: 'Always followed by a negative outcome—emphasizing that X is an absolute prerequisite.',
            audioText: '家族の協力なくしては、この成功はあり得なかった。'
          },
          {
            id: 'v5e-153-6',
            japanese: '〜であれ',
            romaji: '...de are',
            english: 'even if it be, no matter who/what',
            whyAndHow: 'Often paired with 誰/何/どんな〜であれ ("no matter who/what it may be").',
            audioText: '理由が何であれ、暴力は許されない。'
          },
          {
            id: 'v5e-153-7',
            japanese: '〜に至るまで',
            romaji: '...ni itaru made',
            english: 'all the way down to, even including',
            whyAndHow: 'Shows an impressive range, usually going from major things all the way down to tiny details (隅々, 細部).',
            audioText: 'このホテルは部屋の細部に至るまで清掃が行き届いている。'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Putting Literary Patterns Together',
        formula: 'な-adj + 極まりない  |  N + なくしては + Negative  |  A から B + に至るまで',
        formulaMeaning: 'Utterly...  |  Without..., impossible  |  From A all the way to B',
        whyItWorks: 'Notice how predictable their partners are: なくしては almost always ends with できない, あり得ない, or 語れない ("cannot be spoken of"). And に至るまで loves showing thoroughness from top to bottom.',
        examples: [
          {
            japanese: 'この道路は夜になると暗くて危険極まりない。',
            romaji: 'Kono douro wa yoru ni naru to kurakute kiken kiwamarinai.',
            english: 'When night falls, this road is dark and extremely dangerous.',
            breakdown: '危険 (dangerous) + 極まりない (extremely / to the utmost)'
          },
          {
            japanese: '市民の理解なくしては、新しい政策は実現できない。',
            romaji: 'Shimin no rikai naku shite wa, atarashii seisaku wa jitsugen dekinai.',
            english: 'Without the citizens’ understanding, the new policy cannot be realized.',
            breakdown: '市民の理解 (understanding) + なくしては (without) + 実現できない (cannot be realized)'
          },
          {
            japanese: '大統領であっても、誰であれ法の下では平等だ。',
            romaji: 'Daitouryou de atte mo, dare de are hou no moto de wa byoudou da.',
            english: 'Even a president—no matter who one may be—is equal under the law.',
            breakdown: '誰 (who) + であれ (no matter who it may be)'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Speech Excerpt: Opening a Restored Theater',
        title: '伝統劇場の再出発',
        paragraphs: [
          {
            japanese: '十年ぶりの再開とあって、本日の劇場前には早朝から長い列ができました。天井の装飾から客席の細部に至るまで、職人の手で丁寧に修復されています。',
            romaji: 'Juunen-buri no saikai to atte, honjitsu no gekijou-mae ni wa souchou kara nagai retsu ga dekimashita. Tenjou no soushoku kara kyakuseki no saibu ni itaru made, shokunin no te de teinei ni shuufuku sarete imasu.',
            english: 'Because today marks the reopening after ten years, a long line formed in front of the theater from early morning. From the ceiling decorations all the way down to the smallest details of the audience seats, everything has been carefully restored by craftspeople.'
          },
          {
            japanese: 'この日の実現は、地域の皆様の温かいご支援なくしては語れません。心より感謝に堪えません。',
            romaji: 'Kono hi no jitsugen wa, chiiki no minasama no atatakai goshien naku shite wa kataremasen. Kokoro yori kansha ni taemasen.',
            english: 'The realization of this day cannot be spoken of without the warm support of everyone in the community. We cannot thank you enough from the bottom of our hearts.'
          }
        ],
        questions: [
          {
            question: 'Why did a long line form early in the morning?',
            options: [
              'Because tickets were being given away for free.',
              'Because it was the theater’s special reopening after ten years.',
              'Because a famous actor was visiting.'
            ],
            answer: 'Because it was the theater’s special reopening after ten years.'
          },
          {
            question: 'What does 感謝に堪えません mean in the final sentence?',
            options: [
              'We cannot bear to thank you.',
              'We are deeply, overwhelmingly grateful.',
              'We forgot to thank the craftspeople.'
            ],
            answer: 'We are deeply, overwhelmingly grateful.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: N1 Literary Precision',
        instructions: 'Choose the best N1 expression for each sentence.',
        exercises: [
          {
            prompt: 'Complete "He is a person worthy of trust."',
            sentenceWithBlank: '彼は誰からも信頼（　　　）人物だ。',
            options: ['に足る', 'に堪えない', '極まりない', 'に至るまで'],
            answer: 'に足る',
            explanation: '信頼に足る means "worthy of trust."'
          },
          {
            prompt: 'Complete "Because it’s a half-price sale, the store is packed."',
            sentenceWithBlank: '年に一度の半額セール（　　　）、店内は客であふれている。',
            options: ['とあって', 'なくしては', 'であれ', '極まりない'],
            answer: 'とあって',
            explanation: 'とあって explains a lively or unusual situation caused by a special occasion.'
          },
          {
            prompt: 'Complete "No matter what kind of difficulty it is, we will overcome it."',
            sentenceWithBlank: 'どんな困難（　　　）、力を合わせれば乗り越えられる。',
            options: ['であれ', 'とあって', 'に足る', 'に至るまで'],
            answer: 'であれ',
            explanation: 'どんな〜であれ means "no matter what kind of ~ it may be."'
          },
          {
            prompt: 'Complete "His careless remark was utterly irresponsible."',
            sentenceWithBlank: '責任者のその発言は、無責任（　　　）。',
            options: ['極まりない', 'に足る', 'なくしては', 'とあって'],
            answer: '極まりない',
            explanation: '無責任 (irresponsible, な-adj) + 極まりない = "utterly irresponsible."'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Sentence Builder: Sweeping Scope',
        instructions: 'Arrange the tiles into a polished N1 sentence.',
        exercises: [
          {
            englishPrompt: 'Without your help, this project could not have succeeded.',
            tiles: ['このプロジェクトは', '皆さんの協力', '成功しなかっただろう。', 'なくしては、'],
            correctSentence: '皆さんの協力なくしては、このプロジェクトは成功しなかっただろう。',
            romaji: 'Minasan no kyouryoku naku shite wa, kono purojekuto wa seikou shinakatta darou.',
            explanation: '皆さんの協力なくしては (without everyone’s cooperation) + このプロジェクトは成功しなかっただろう.'
          },
          {
            englishPrompt: 'She checked everything from the big picture down to the smallest details.',
            tiles: ['細部に至るまで、', '全体の構成から', 'すべて確認した。', '彼女は'],
            correctSentence: '彼女は全体の構成から細部に至るまで、すべて確認した。',
            romaji: 'Kanojo wa zentai no kousei kara saibu ni itaru made, subete kakunin shita.',
            explanation: '全体の構成から (from the overall structure) + 細部に至るまで (all the way down to the details).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which phrase means "worthy of respect"?',
        audioText: '尊敬に足る人物',
        options: [
          { label: '尊敬に足る', isCorrect: true },
          { label: '尊敬極まりない', isCorrect: false },
          { label: '尊敬とあって', isCorrect: false }
        ],
        gentleTip: 'に足る means "worthy of / deserving of."'
      },
      {
        prompt: 'What kind of verb usually follows なくしては?',
        audioText: '努力なくしては成功できない。',
        options: [
          { label: 'A negative/impossible verb (できない・あり得ない)', isCorrect: true },
          { label: 'A cheerful invitation (ましょう)', isCorrect: false },
          { label: 'A past command', isCorrect: false }
        ],
        gentleTip: 'なくしては ("without X...") always leads to a negative result ("Y is impossible").'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 154: N1 Suffixes, Idioms & 四字熟語
  // =========================================================================
  {
    id: 'ch-154',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 154,
    title: 'N1 Suffixes, Idioms & 四字熟語',
    subtitle: 'Sound truly native with expressive suffixes (っぽい・めく・ぶる), body-part idioms, and classic four-character idioms.',
    tag: 'Kanji',
    pages: [
      {
        kind: 'concept',
        heading: 'The Secret Flavoring of Native Japanese',
        body: [
          'Grammar gives your sentences a skeleton, but suffixes and idioms give them personality. Native speakers use tiny endings like っぽい ("-ish"), めく ("take on the air of"), and ぶる ("act all...") to paint vivid pictures in a single word.',
          'Japanese also loves body-part idioms—phrases using 顔 (face), 手 (hand), 耳 (ear), or 腹 (stomach) to describe human emotions. And when you want to summarize a big life lesson in four crisp kanji, nothing beats 四字熟語 (yojijukugo, four-character idioms) like 一石二鳥 (killing two birds with one stone) or 自業自得 (reaping what you sow).'
        ],
        takeaway: 'Expressive suffixes turn nouns into vivid verbs/adjectives, body-part idioms make feelings tangible, and 四字熟語 pack whole stories into four kanji.'
      },
      {
        kind: 'items',
        heading: 'Expressive Suffixes & Body-Part Idioms',
        intro: 'Learn how っぽい, めく, and ぶる transform nouns, plus three everyday body-part idioms.',
        itemType: 'vocab',
        items: [
          {
            id: 'v5e-154-1',
            japanese: '〜っぽい',
            romaji: '...ppoi',
            english: '-ish, tends to be (turns into い-adj)',
            whyAndHow: '子供っぽい (childish), 忘れっぽい (forgetful), 怒りっぽい (quick to get angry).',
            audioText: '彼は最近、少し忘れっぽくなった。'
          },
          {
            id: 'v5e-154-2',
            japanese: '〜めく',
            romaji: '...meku',
            english: 'take on the air/feel of (turns into う-verb)',
            whyAndHow: 'Poetic and seasonal! 春めく (begin to feel like spring), 謎めく (become mysterious).',
            audioText: '暖かくなって、だんだん春めいてきた。'
          },
          {
            id: 'v5e-154-3',
            japanese: '〜ぶる',
            romaji: '...buru',
            english: 'act like, put on airs of (turns into う-verb)',
            whyAndHow: 'Always slightly critical: 先輩ぶる (act bossy like a senior), 学者ぶる (pretend to be a scholar).',
            audioText: '少し知っているからといって、専門家ぶるのはよくない。'
          },
          {
            id: 'v5e-154-4',
            japanese: '顔が広い',
            romaji: 'kao ga hiroi',
            english: 'well-connected, knows a lot of people',
            whyAndHow: 'Literally "one’s face is wide"—your face is recognized everywhere!',
            audioText: '部長は業界内でとても顔が広い。'
          },
          {
            id: 'v5e-154-5',
            japanese: '耳が痛い',
            romaji: 'mimi ga itai',
            english: 'hard to hear (because it’s true about you)',
            whyAndHow: 'Literally "my ears hurt"—when someone points out your exact flaw.',
            audioText: '「運動不足だ」と言われると、耳が痛い。'
          },
          {
            id: 'v5e-154-6',
            japanese: '腹が立つ',
            romaji: 'hara ga tatsu',
            english: 'to get angry, feel irritated',
            whyAndHow: 'Literally "one’s belly stands up." A super common everyday idiom.',
            audioText: '約束を破られて、本当に腹が立った。'
          }
        ]
      },
      {
        kind: 'items',
        heading: 'Four Classic 四字熟語 (Four-Character Idioms)',
        intro: 'These four-character idioms appear everywhere in newspapers, anime, speeches, and the JLPT.',
        itemType: 'kanji',
        items: [
          {
            id: 'v5e-154-7',
            japanese: '一石二鳥',
            romaji: 'isseki nichou',
            english: 'killing two birds with one stone',
            whyAndHow: '一石 (one stone) + 二鳥 (two birds). Doing one action and getting two benefits.',
            audioText: '自転車で通勤すれば、節約にも運動にもなって一石二鳥だ。'
          },
          {
            id: 'v5e-154-8',
            japanese: '矛盾',
            romaji: 'mujun',
            english: 'contradiction (spear & shield)',
            whyAndHow: 'From an ancient story of a merchant selling a spear that pierces anything and a shield that blocks anything!',
            audioText: '彼の説明は前後で矛盾している。'
          },
          {
            id: 'v5e-154-9',
            japanese: '以心伝心',
            romaji: 'ishin denshin',
            english: 'telepathy, understanding without words',
            whyAndHow: '以心 (with the heart/mind) + 伝心 (transmit to the heart/mind).',
            audioText: '長年一緒にいるので、以心伝心で気持ちが分かる。'
          },
          {
            id: 'v5e-154-10',
            japanese: '自業自得',
            romaji: 'jigou jitoku',
            english: 'reaping what you sow, your own fault',
            whyAndHow: '自業 (one’s own deeds) + 自得 (receiving for oneself). Used when bad choices backfire.',
            audioText: '夜更かしして寝坊したのだから、自業自得だ。'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'The Story Behind 矛盾 (Contradiction)',
        tipTitle: 'The Spear vs. The Shield',
        body: [
          'Even though 矛盾 (mujun) is two kanji instead of four, its story is one of the most famous idioms in East Asia. 矛 means "halberd/spear," and 盾 means "shield."',
          'Long ago, a merchant boasted that his spear could pierce any shield in the world, and moments later boasted that his shield could block any spear. A bystander asked, "What happens if you stab your shield with your spear?" The merchant couldn’t answer—and ever since, 矛盾 has meant "contradiction."'
        ]
      },
      {
        kind: 'dialogue',
        heading: 'A Weekend Chat at the Park',
        setting: 'Mina and Daiki are walking in the park as the weather warms up.',
        lines: [
          {
            speaker: 'Mina',
            japanese: 'わあ、桜のつぼみが膨らんで、すっかり春めいてきたね。',
            romaji: 'Waa, sakura no tsubomi ga fukurande, sukkari harumeite kita ne.',
            english: 'Wow, the cherry blossom buds are swelling—it’s really starting to feel like spring!'
          },
          {
            speaker: 'Daiki',
            japanese: '本当だね。散歩すると気分転換にもなるし、運動不足も解消できて一石二鳥だよ。',
            romaji: 'Hontou da ne. Sanpo suru to kibun tenkan ni mo naru shi, undou busoku mo kaishou dekite isseki nichou da yo.',
            english: 'It really is. Going for a walk refreshes your mood and fixes a lack of exercise—two birds with one stone.'
          },
          {
            speaker: 'Mina',
            japanese: 'うっ、「運動不足」って言葉、私には耳が痛いなあ。',
            romaji: 'U, "undou busoku" tte kotoba, watashi ni wa mimi ga itai naa.',
            english: 'Oof, hearing the words "lack of exercise" hits close to home for me.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Suffixes & Idioms',
        instructions: 'Pick the suffix or idiom that fits the sentence.',
        exercises: [
          {
            prompt: 'Say that someone is acting like a know-it-all senior.',
            sentenceWithBlank: 'まだ一年しか経験がないのに、先輩（　　　）のはやめなさい。',
            options: ['ぶる', 'めく', 'っぽい', 'が広い'],
            answer: 'ぶる',
            explanation: '先輩ぶる means "to act all senior/bossy."'
          },
          {
            prompt: 'Say that getting a cold because you wore thin clothes in winter is your own fault.',
            sentenceWithBlank: '真冬に薄着で出かけて風邪を引いたのだから、（　　　）だ。',
            options: ['自業自得', '以心伝心', '一石二鳥', '顔が広い'],
            answer: '自業自得',
            explanation: '自業自得 means "you reap what you sow / it’s your own doing."'
          },
          {
            prompt: 'Say that your best friend and you understand each other without speaking.',
            sentenceWithBlank: '私たちは言葉がなくても（　　　）で通じ合える。',
            options: ['以心伝心', '矛盾', '自業自得', '一石二鳥'],
            answer: '以心伝心',
            explanation: '以心伝心 means heart-to-heart understanding without words.'
          },
          {
            prompt: 'Say that his statement yesterday and today contradict each other.',
            sentenceWithBlank: '昨日の発言と今日の発言は（　　　）している。',
            options: ['矛盾', '春めく', '耳が痛い', '一石二鳥'],
            answer: '矛盾',
            explanation: '矛盾する means "to contradict."'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What does 耳が痛い mean?',
        audioText: '先生の注意は耳が痛い。',
        options: [
          { label: 'The music is too loud.', isCorrect: false },
          { label: 'It’s uncomfortable to hear because it’s true about you.', isCorrect: true },
          { label: 'You have an ear infection.', isCorrect: false }
        ],
        gentleTip: '耳が痛い literally means "my ears hurt"—used when someone points out a flaw you know you have!'
      },
      {
        prompt: 'Which suffix means "pretend to be / put on airs of"?',
        audioText: '大人ぶる',
        options: [
          { label: '〜めく', isCorrect: false },
          { label: '〜ぶる', isCorrect: true },
          { label: '〜っぽい', isCorrect: false }
        ],
        gentleTip: 'Noun + ぶる = "act like / pretend to be" (e.g., 大人ぶる, act all grown-up).'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 155: Spoken Contractions vs. Academic/Editorial Prose
  // =========================================================================
  {
    id: 'ch-155',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 155,
    title: 'Spoken Contractions vs. Academic/Editorial Prose',
    subtitle: 'Switch effortlessly between fast casual speech (ちゃう・てる・とく・なきゃ) and crisp academic writing (である・べきである・において).',
    tag: 'Verbs',
    pages: [
      {
        kind: 'concept',
        heading: 'Two Worlds of Japanese: The Café vs. The Newspaper',
        body: [
          'If you have ever understood a Japanese essay perfectly, then watched a Japanese drama and thought, "Wait, what did they just say?!"—you have met the gap between written prose and spoken contractions.',
          'In fast everyday speech, Japanese speakers blend sounds together to save breath. てしまう becomes ちゃう, ている drops its い to become てる, ておく becomes とく, and なければならない shrinks all the way down to なきゃ!',
          'In academic papers and newspaper editorials, the exact opposite happens: words stretch out into formal, uncontracted shapes. だ becomes である, した方がいい becomes すべきである, and で becomes において. Knowing how to translate between these two worlds is a true N1 superpower.'
        ],
        comparison: {
          leftLabel: 'Spoken Contraction',
          leftText: '早く宿題やっちゃわなきゃ！(I gotta finish my homework fast!)',
          rightLabel: 'Editorial / Academic Prose',
          rightText: '速やかに課題を完了すべきである。(One ought to complete the task promptly.)'
        },
        takeaway: 'Spoken Japanese shrinks endings like てしまう → ちゃう and なければならない → なきゃ, while academic prose expands だ → である and べきである.'
      },
      {
        kind: 'items',
        heading: 'The Essential Spoken Contraction Decoder',
        intro: 'Keep this cheat sheet handy whenever you watch Japanese shows, listen to podcasts, or tackle N1 listening.',
        itemType: 'vocab',
        items: [
          {
            id: 'v5e-155-1',
            japanese: '〜ちゃう / 〜じゃう',
            romaji: '...chau / ...jau',
            english: 'from 〜てしまう / 〜でしまう (end up doing / finish completely)',
            whyAndHow: '忘れてしまう → 忘れちゃう. 飲んでしまう → 飲んじゃう. Conjugates like a normal う-verb (忘れた → 忘れちゃった)!',
            audioText: 'うっかり財布を忘れちゃった。'
          },
          {
            id: 'v5e-155-2',
            japanese: '〜てる / 〜でる',
            romaji: '...teru / ...deru',
            english: 'from 〜ている / 〜でいる (is doing / state)',
            whyAndHow: '食べている → 食べてる. 知っている → 知ってる. Almost universal in casual speech.',
            audioText: '今、駅に向かって歩いてるよ。'
          },
          {
            id: 'v5e-155-3',
            japanese: '〜とく / 〜どく',
            romaji: '...toku / ...doku',
            english: 'from 〜ておく / 〜でおく (do in advance)',
            whyAndHow: '買っておく → 買っとく. 読んでおく → 読んどく. Super common in requests like 確認しといて!',
            audioText: '明日までに資料を読んどいてね。'
          },
          {
            id: 'v5e-155-4',
            japanese: '〜なきゃ / 〜なくちゃ',
            romaji: '...nakya / ...nakucha',
            english: 'from 〜なければ（ならない）(have to / must)',
            whyAndHow: '行かなければならない → 行かなきゃ. Often the final ならない is dropped completely!',
            audioText: 'もう時間だから、そろそろ行かなきゃ。'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'The Academic & Editorial Register: である & べきである',
        formula: 'Noun + である  |  Verb Dictionary Form + べきである (する → すべきである)',
        formulaMeaning: 'Formal "is"  |  Formal "ought to / should"',
        whyItWorks: 'In essays, textbooks, and newspapers, you never write です・ます and rarely use bare だ at the end of a key claim. Instead, である gives a calm, objective tone, while べきである states what society or individuals ought to do. Watch out for する: it usually contracts to すべきである (not するべきである).',
        examples: [
          {
            japanese: '教育は社会の基盤である。',
            romaji: 'Kyouiku wa shakai no kiban de aru.',
            english: 'Education is the foundation of society.',
            breakdown: '社会の基盤 (foundation of society) + である (formal "is")'
          },
          {
            japanese: '私たちは資源の無駄遣いを減らすべきである。',
            romaji: 'Watashitachi wa shigen no mudazukai o herasu beki de aru.',
            english: 'We ought to reduce the waste of resources.',
            breakdown: '減らす (reduce) + べきである (ought to)'
          },
          {
            japanese: '問題の本質を冷静に議論すべきである。',
            romaji: 'Mondai no honshitsu o reisei ni giron subeki de aru.',
            english: 'We should calmly discuss the essence of the problem.',
            breakdown: '議論する → 議論すべきである'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Same Message, Casual Voice',
        setting: 'Two university students, Riku and Saki, chat before class.',
        lines: [
          {
            speaker: 'Riku',
            japanese: 'やばい、レポートまだ終わってないんだよね。今日中に出さなきゃ。',
            romaji: 'Yabai, repooto mada owattenai n da yo ne. Kyoujuu ni dasanakya.',
            english: 'Oh no, I haven’t finished my paper yet. I have to turn it in today.'
          },
          {
            speaker: 'Saki',
            japanese: 'えっ、まだなの？昨日「もう書いとく」って言ってなかった？',
            romaji: 'E, mada na no? Kinou "mou kaitoku" tte ittenakatta?',
            english: 'Wait, still? Didn’t you say yesterday "I’ll write it ahead of time"?'
          },
          {
            speaker: 'Riku',
            japanese: '言ったんだけど、ついゲーム始めちゃってさ。気づいたら深夜だったんだ。',
            romaji: 'Itta n da kedo, tsui geemu hajimechatte sa. Kizuitara shin’ya datta n da.',
            english: 'I did, but I accidentally started playing a game, and before I knew it, it was midnight.'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Same Topic, Editorial Voice',
        title: 'デジタル時代における時間管理',
        paragraphs: [
          {
            japanese: '現代社会において、スマートフォンやゲームなどの娯楽は身近な存在である。しかし、学生が学業に集中するためには、自ら時間管理を徹底すべきである。',
            romaji: 'Gendai shakai ni oite, sumaatofon ya geemu nado no goraku wa mijika na sonzai de aru. Shikashi, gakusei ga gakugyou ni shuuchuu suru tame ni wa, mizukara jikan kanri o tettei subeki de aru.',
            english: 'In modern society, entertainment such as smartphones and games is a familiar presence. However, in order for students to concentrate on their studies, they ought to thoroughly manage their own time.'
          }
        ],
        questions: [
          {
            question: 'How does the editorial express "is a familiar presence"?',
            options: [
              '身近な存在ちゃう',
              '身近な存在である',
              '身近な存在とく'
            ],
            answer: '身近な存在である'
          },
          {
            question: 'What does the editorial say students ought to do?',
            options: [
              'Stop using smartphones forever.',
              'Thoroughly manage their own time.',
              'Play games only at midnight.'
            ],
            answer: 'Thoroughly manage their own time.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Register Switching',
        instructions: 'Choose the form that matches the register (casual spoken vs. formal editorial).',
        exercises: [
          {
            prompt: 'Casual spoken: "I ended up eating all the cake!"',
            sentenceWithBlank: 'ごめん、ケーキ全部食べ（　　　）！',
            options: ['ちゃった', 'ておいた', 'べきである', 'である'],
            answer: 'ちゃった',
            explanation: '食べてしまった contracts to 食べちゃった in casual speech.'
          },
          {
            prompt: 'Casual spoken: "Please check the schedule in advance."',
            sentenceWithBlank: '明日の予定、今のうちに確認し（　　　）ね。',
            options: ['といて', 'ちゃって', 'てる', 'べきで'],
            answer: 'といて',
            explanation: '確認しておいて contracts to 確認しといて.'
          },
          {
            prompt: 'Formal editorial: "We should protect the local environment."',
            sentenceWithBlank: '地域の自然環境は、私たちが責任を持って守る（　　　）。',
            options: ['べきである', 'なきゃ', 'ちゃう', 'とく'],
            answer: 'べきである',
            explanation: 'Formal essays use べきである to state what ought to be done.'
          },
          {
            prompt: 'Casual spoken: "I have to go home soon."',
            sentenceWithBlank: 'あ、もう五時だ。そろそろ帰ら（　　　）。',
            options: ['なきゃ', 'べきである', 'である', 'といて'],
            answer: 'なきゃ',
            explanation: '帰らなければならない contracts to 帰らなきゃ.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What is the full, uncontracted form of 買っとく?',
        audioText: '牛乳を買っとく。',
        options: [
          { label: '買ってしまう', isCorrect: false },
          { label: '買っておく', isCorrect: true },
          { label: '買っている', isCorrect: false }
        ],
        gentleTip: 'ておく shrinks to とく in casual conversation!'
      },
      {
        prompt: 'Which ending belongs in an academic essay rather than a casual chat?',
        audioText: '早期に対策を講じるべきである。',
        options: [
          { label: '〜なきゃ', isCorrect: false },
          { label: '〜べきである', isCorrect: true },
          { label: '〜ちゃう', isCorrect: false }
        ],
        gentleTip: 'である and べきである are the hallmarks of formal, objective Japanese prose.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 156: N1 Kanji Precision & Newspaper Reading Workshop
  // =========================================================================
  {
    id: 'ch-156',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 156,
    title: 'N1 Kanji Precision & Newspaper Reading Workshop',
    subtitle: 'Master eight heavyweight two-kanji compounds (議論・批判・矛盾・把握・克服・貢献・維持・促進) used in every Japanese newspaper.',
    tag: 'Kanji',
    pages: [
      {
        kind: 'concept',
        heading: 'Decoding Newspaper Headlines Without a Dictionary',
        body: [
          'If you open a Japanese newspaper or click on a news site, you will notice that headlines and lead paragraphs are packed with two-kanji compounds (熟語). They look intimidating at first, yet the same core set of twenty or thirty words appears over and over again.',
          'In this workshop, we focus on eight absolute titans of N1 news Japanese: 議論 (discussion/debate), 批判 (criticism), 矛盾 (contradiction), 把握 (grasping the situation), 克服 (overcoming), 貢献 (contributing), 維持 (maintaining), and 促進 (promoting/accelerating).',
          'Once you know their exact meanings and the verbs they naturally pair with (collocations), long, dense newspaper sentences suddenly click into sharp focus.'
        ],
        takeaway: 'Mastering high-frequency N1 kanji compounds—and the verbs they pair with—is the fastest way to read real Japanese newspapers with confidence.'
      },
      {
        kind: 'items',
        heading: 'Eight Newspaper Titans',
        intro: 'Read each compound aloud, notice its kanji logic, and pay attention to its natural verb partner.',
        itemType: 'kanji',
        items: [
          {
            id: 'v5e-156-1',
            japanese: '議論',
            romaji: 'giron',
            english: 'discussion, debate',
            whyAndHow: '議 (deliberate) + 論 (argument). Pairs with する, を重ねる (hold repeated debates), が深まる (deepen).',
            audioText: 'この問題について、活発な議論が行われた。'
          },
          {
            id: 'v5e-156-2',
            japanese: '批判',
            romaji: 'hihan',
            english: 'criticism, critique',
            whyAndHow: '批 (strike/judge) + 判 (judge). Pairs with する, を受ける (receive criticism), が高まる (criticism mounts).',
            audioText: 'その発言に対して、厳しい批判が集まった。'
          },
          {
            id: 'v5e-156-3',
            japanese: '矛盾',
            romaji: 'mujun',
            english: 'contradiction, inconsistency',
            whyAndHow: '矛 (spear) + 盾 (shield). Pairs with する, を抱える (harbor a contradiction), が生じる (arise).',
            audioText: '理想と現実の矛盾に悩む人は多い。'
          },
          {
            id: 'v5e-156-4',
            japanese: '把握',
            romaji: 'haaku',
            english: 'grasping, full understanding (of facts/situation)',
            whyAndHow: '把 (hold) + 握 (grip). Much stronger than 分かる—it means holding all the facts firmly in your hand.',
            audioText: 'まず、現在の状況を正確に把握する必要がある。'
          },
          {
            id: 'v5e-156-5',
            japanese: '克服',
            romaji: 'kokufuku',
            english: 'overcoming (a weakness, crisis, illness)',
            whyAndHow: '克 (conquer) + 服 (subdue). Pairs with 困難を克服する (overcome hardship) or 弱点を克服する.',
            audioText: '彼女は懸命な努力で、大きな困難を克服した。'
          },
          {
            id: 'v5e-156-6',
            japanese: '貢献',
            romaji: 'kouken',
            english: 'contribution',
            whyAndHow: '貢 (tribute) + 献 (offer). Always uses に before 貢献する (contribute TO society/peace/growth).',
            audioText: 'この研究は医療の発展に大きく貢献した。'
          },
          {
            id: 'v5e-156-7',
            japanese: '維持',
            romaji: 'iji',
            english: 'maintenance, keeping up (health, peace, quality)',
            whyAndHow: '維 (tie/bind) + 持 (hold). Pairs with 健康を維持する (maintain health), 平和を維持する.',
            audioText: '高い品質を維持するために、毎日点検を行っている。'
          },
          {
            id: 'v5e-156-8',
            japanese: '促進',
            romaji: 'sokushin',
            english: 'promotion, acceleration (of growth, exchange, reform)',
            whyAndHow: '促 (urge) + 進 (advance). Means pushing something forward faster: 交流を促進する (promote exchange).',
            audioText: '政府は再生エネルギーの導入を促進している。'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Natural Particle & Verb Pairings',
        formula: 'N + を + 把握する / 克服する / 維持する / 促進する   |   N + に + 貢献する',
        formulaMeaning: 'Direct Object (を)  vs.  Target of Contribution (に)',
        whyItWorks: 'Paying attention to particles prevents small errors: you grasp, overcome, maintain, or promote SOMETHING (を), whereas you contribute TO something (に貢献する).',
        examples: [
          {
            japanese: '被害の規模を把握するのに時間がかかった。',
            romaji: 'Higai no kibo o haaku suru no ni jikan ga kakatta.',
            english: 'It took time to grasp the scale of the damage.',
            breakdown: '被害の規模 (scale of damage) + を + 把握する (grasp)'
          },
          {
            japanese: '地域社会の活性化に貢献したい。',
            romaji: 'Chiiki shakai no kasseika ni kouken shitai.',
            english: 'I want to contribute to the revitalization of the local community.',
            breakdown: '地域社会の活性化 (revitalization) + に + 貢献したい (want to contribute)'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Newspaper Workshop: Reading a Policy Summary',
        title: '都市交通の新たな取り組み',
        paragraphs: [
          {
            japanese: '市は昨日、公共交通の利用を促進するための新計画を発表した。自動車の増加による渋滞を克服し、環境に優しい街を維持することが目的である。',
            romaji: 'Shi wa kinou, koukyou koutsuu no riyou o sokushin suru tame no shinkeikaku o happyou shita. Jidousha no zouka ni yoru juutai o kokufuku shi, kankyou ni yasashii machi o iji suru koto ga mokuteki de aru.',
            english: 'Yesterday, the city announced a new plan to promote the use of public transportation. Its purpose is to overcome traffic congestion caused by the increase in cars and maintain an environmentally friendly city.'
          },
          {
            japanese: '計画をめぐっては、費用の負担について一部から批判の声も上がっている。市は住民の意見を正確に把握した上で、さらなる議論を重ね、地域全体の発展に貢献したいとしている。',
            romaji: 'Keikaku o megutte wa, hiyou no futan ni tsuite ichibu kara hihan no koe mo agatte iru. Shi wa juumin no iken o seikaku ni haaku shita ue de, saranaru giron o kasane, chiiki zentai no hatten ni kouken shitai to shite iru.',
            english: 'Surrounding the plan, voices of criticism have also been raised from some quarters regarding the cost burden. The city states that after accurately grasping residents’ opinions, it will hold further discussions and aims to contribute to the development of the entire region.'
          }
        ],
        questions: [
          {
            question: 'What is the purpose of the city’s new plan?',
            options: [
              'To build more highways for cars.',
              'To overcome traffic congestion and maintain an eco-friendly city.',
              'To raise bus fares.'
            ],
            answer: 'To overcome traffic congestion and maintain an eco-friendly city.'
          },
          {
            question: 'What did some people criticize about the plan?',
            options: [
              'The cost burden.',
              'The color of the buses.',
              'The lack of train stations.'
            ],
            answer: 'The cost burden.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Kanji Precision',
        instructions: 'Choose the exact kanji compound that fits the sentence.',
        exercises: [
          {
            prompt: 'Choose the word meaning "grasp accurately."',
            sentenceWithBlank: '市場のニーズを正確に（　　　）することが成功の鍵だ。',
            options: ['把握', '克服', '維持', '批判'],
            answer: '把握',
            explanation: '把握する means to grasp or understand facts/needs accurately.'
          },
          {
            prompt: 'Choose the word meaning "overcome (a language barrier)."',
            sentenceWithBlank: '言葉の壁を（　　　）して、海外で働きたい。',
            options: ['克服', '貢献', '促進', '矛盾'],
            answer: '克服',
            explanation: '言葉の壁を克服する means "overcome the language barrier."'
          },
          {
            prompt: 'Choose the word meaning "contribute to (world peace)."',
            sentenceWithBlank: '文化交流は、世界の平和に大きく（　　　）する。',
            options: ['貢献', '維持', '把握', '批判'],
            answer: '貢献',
            explanation: 'に + 貢献する means "contribute to."'
          },
          {
            prompt: 'Choose the word meaning "promote/accelerate (digitalization)."',
            sentenceWithBlank: '業務の効率化を図るため、デジタル化を（　　　）している。',
            options: ['促進', '矛盾', '批判', '克服'],
            answer: '促進',
            explanation: '促進する means to promote or speed up a process.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Sentence Builder: News Style',
        instructions: 'Arrange the tiles into a clean newspaper-style sentence.',
        exercises: [
          {
            englishPrompt: 'We must maintain a balance between work and life.',
            tiles: ['仕事と生活の', '維持しなければ', 'バランスを', 'ならない。'],
            correctSentence: '仕事と生活のバランスを維持しなければならない。',
            romaji: 'Shigoto to seikatsu no baransu o iji shinakereba naranai.',
            explanation: '仕事と生活のバランスを (the balance of work and life) + 維持しなければならない (must maintain).'
          },
          {
            englishPrompt: 'After holding repeated discussions, we finally reached a conclusion.',
            tiles: ['議論を重ねた', 'ようやく結論に', '末に、', '達した。'],
            correctSentence: '議論を重ねた末に、ようやく結論に達した。',
            romaji: 'Giron o kasaneta sue ni, youyaku ketsuron ni tasshita.',
            explanation: '議論を重ねた末に (after repeated discussions) + ようやく結論に達した (finally reached a conclusion).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which particle is required before 貢献する ("contribute to")?',
        audioText: '社会に貢献する。',
        options: [
          { label: 'を', isCorrect: false },
          { label: 'に', isCorrect: true },
          { label: 'で', isCorrect: false }
        ],
        gentleTip: 'You always contribute TO something: 社会に貢献する.'
      },
      {
        prompt: 'Which kanji compound means "to grasp/understand a situation"?',
        audioText: '現状を把握する。',
        options: [
          { label: '把握 (はあく)', isCorrect: true },
          { label: '批判 (ひはん)', isCorrect: false },
          { label: '促進 (そくしん)', isCorrect: false }
        ],
        gentleTip: '把握 (はあく) means holding all the facts firmly in your hand.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 157: N2–N1 ★ Sentence-Ordering & Exam Trap Workbook
  // =========================================================================
  {
    id: 'ch-157',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 157,
    title: 'N2–N1 ★ Sentence-Ordering & Exam Trap Workbook',
    subtitle: 'Train your brain for the famous JLPT ★ (star) sentence-ordering puzzle and dodge the trickiest N2–N1 grammar traps.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'How to Crack the ★ Sentence-Ordering Puzzle Every Time',
        body: [
          'If you have ever looked at a JLPT N2 or N1 practice test, you know the ★ (star) question: four scrambled chunks of a sentence, and you have to rebuild the sentence to find which chunk lands on the star.',
          'Many learners try to guess by "feel," which takes forever and leads to traps. Instead, use the 3-Step Anchor Method! First, look at the words right BEFORE and AFTER the blank—they act like magnets. If the word after the blank is a noun (like 問題), the fourth chunk MUST be a noun-modifier (like における or に関する)!',
          'Second, pair up split grammar patterns: 決して...ない, なぜ...だろうか, or 〜からといって...わけではない. Third, lock in particle pairs (N + をめぐって, N + にほかならない) before you even worry about the overall translation.'
        ],
        takeaway: 'Never guess ★ questions randomly: check the word right after the blank first, lock in grammar pairs, and snap particles to their nouns.'
      },
      {
        kind: 'culture',
        heading: 'Top Three N2–N1 Exam Traps to Watch Out For',
        tipTitle: 'How Test Writers Trick Your Instincts',
        body: [
          'Trap 1: The Noun-Link Swap. Test writers love putting において and における side by side. Always look one word to the right: verb = において, noun = における.',
          'Trap 2: The "Can’t" Twins. わけがない (impossible by logic) vs. わけにはいかない (cannot by duty/promise). Always check if the subject physically COULD do it or not.',
          'Trap 3: The する Trap. With ざるを得ない, する becomes せざるを得ない (not しざる!). With べきである, する becomes すべきである.'
        ],
        commonMistake: {
          wrong: '会議を中止しざるを得ない。',
          right: '会議を中止せざるを得ない。',
          why: 'The classical negative ざる attaches to せ (the old stem of する), never し!'
        }
      },
      {
        kind: 'workbook_order',
        heading: '★ Puzzle Set 1: Formal Connectors & Logic',
        instructions: 'Rebuild each scrambled N2–N1 sentence cleanly from left to right.',
        exercises: [
          {
            englishPrompt: 'In modern society, debates surrounding privacy are increasing.',
            tiles: ['プライバシーを', '現代社会において、', '議論が', 'めぐる'],
            correctSentence: '現代社会において、プライバシーをめぐる議論が',
            romaji: 'Gendai shakai ni oite, puraibashii o meguru giron ga',
            explanation: '現代社会において sets the stage; プライバシーをめぐる modifies the noun 議論が (debates surrounding privacy).'
          },
          {
            englishPrompt: 'Just because it is convenient does not necessarily mean it is safe.',
            tiles: ['だからといって、', '安全だ', '便利', 'というわけではない。'],
            correctSentence: '便利だからといって、安全だというわけではない。',
            romaji: 'Benri da kara to itte, anzen da to iu wake de wa nai.',
            explanation: 'Split pair: 〜からといって ... 〜わけではない ("just because..., doesn’t mean...").'
          },
          {
            englishPrompt: 'Based on the survey results, we have no choice but to change the plan.',
            tiles: ['計画を', '調査結果を', '変更せざるを得ない。', '踏まえて、'],
            correctSentence: '調査結果を踏まえて、計画を変更せざるを得ない。',
            romaji: 'Chousa kekka o fumaete, keikaku o henkou sezaru o enai.',
            explanation: '調査結果を踏まえて (based on the survey results) leads into 計画を変更せざるを得ない (we have no choice but to change the plan).'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: '★ Puzzle Set 2: N1 Conditionals & Extremes',
        instructions: 'Use the Anchor Method to snap these N1 chunks together.',
        exercises: [
          {
            englishPrompt: 'Without everyone’s cooperation, this event could not have succeeded.',
            tiles: ['このイベントは', '協力なくしては、', '成功しなかっただろう。', '皆さんの'],
            correctSentence: '皆さんの協力なくしては、このイベントは成功しなかっただろう。',
            romaji: 'Minasan no kyouryoku naku shite wa, kono ibento wa seikou shinakatta darou.',
            explanation: '皆さんの協力なくしては forms a complete prerequisite phrase, followed by the negative result.'
          },
          {
            englishPrompt: 'Although it has gotten warmer, mornings and evenings are still cold.',
            tiles: ['朝晩は', '暖かくなった', '冷え込む。', 'とはいえ、'],
            correctSentence: '暖かくなったとはいえ、朝晩は冷え込む。',
            romaji: 'Atatakaku natta to wa ie, asaban wa hiekomu.',
            explanation: '暖かくなったとはいえ ("although it got warmer") pivots to 朝晩は冷え込む ("mornings and evenings are chilly").'
          },
          {
            englishPrompt: 'From the entrance all the way down to the garden, everything was spotless.',
            tiles: ['庭園の隅々に', '玄関から', '手入れされていた。', '至るまで、'],
            correctSentence: '玄関から庭園の隅々に至るまで、手入れされていた。',
            romaji: 'Genkan kara teien no sumizumi ni itaru made, teire sarete ita.',
            explanation: '玄関から (from the entrance) pairs with 庭園の隅々に至るまで (all the way to the corners of the garden).'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Final Trap Check: Spot the Subtle Difference',
        instructions: 'Don’t fall for the look-alike traps—choose the one exact answer.',
        exercises: [
          {
            prompt: 'Beware the polite refusal vs. bad-possibility trap!',
            sentenceWithBlank: 'このまま赤字が続けば、会社は倒産し（　　　）。',
            options: ['かねない', 'かねる', 'ざるを得ない', 'つつある'],
            answer: 'かねない',
            explanation: 'Bankruptcy is a dangerous future risk if deficits continue → かねない ("could well happen").'
          },
          {
            prompt: 'Beware the ものの vs. とはいえ noun trap!',
            sentenceWithBlank: 'いくら親しい友人（　　　）、礼儀は忘れてはいけない。',
            options: ['とはいえ', 'ものの', 'ばかりに', '途端'],
            answer: 'とはいえ',
            explanation: '友人 is a noun, so ものの cannot attach directly. とはいえ works cleanly after nouns.'
          },
          {
            prompt: 'Beware the において vs. における trap!',
            sentenceWithBlank: '地方（　　　）人口減少は深刻な問題だ。',
            options: ['における', 'において', 'をめぐって', 'に対して'],
            answer: 'における',
            explanation: '人口減少 (population decline) is a noun right after the blank, requiring における.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'In a ★ sentence-ordering puzzle, what is the very first thing you should check?',
        audioText: '空欄の前後を確認する。',
        options: [
          { label: 'The words immediately before and after the blank', isCorrect: true },
          { label: 'The longest tile', isCorrect: false },
          { label: 'The English translation in your head first', isCorrect: false }
        ],
        gentleTip: 'Checking the words right before and after the blank reveals whether you need a noun-modifier, particle, or verb ending.'
      },
      {
        prompt: 'Which option is grammatically impossible?',
        audioText: '日曜日とはいえ、忙しい。',
        options: [
          { label: '日曜日とはいえ', isCorrect: false },
          { label: '日曜日ものの', isCorrect: true },
          { label: '日曜日にもかかわらず', isCorrect: false }
        ],
        gentleTip: 'ものの cannot attach directly to a bare noun—you need a verb, adjective, or である before ものの.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 158: Final Mastery Reading: Society, Technology & Life in Modern Japan
  // =========================================================================
  {
    id: 'ch-158',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 158,
    title: 'Final Mastery Reading: Society, Technology & Life in Modern Japan',
    subtitle: 'Put everything you have learned together in a full four-paragraph N1 essay on modern Japanese society, AI, and community.',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'Welcome to Your Capstone N1 Essay',
        body: [
          'Congratulations on reaching Chapter 158! Across this entire journey—from your very first hiragana character to N1 literary expressions—you have built the tools to read real, unsimplified Japanese.',
          'In this final mastery chapter, you will read a complete four-paragraph editorial essay about how technology and demographic change are reshaping daily life in Japan. Look closely as you read: you will spot において, をめぐって, つつある, 反面, にもかかわらず, なくしては, べきである, and newspaper kanji compounds working together naturally.',
          'Take your time, read the Japanese first without peeking at the English, and see how much of the logic and nuance flows straight into your mind!'
        ],
        takeaway: 'Real N1 reading is not about translating word by word—it is about following the writer’s logical signposts (connectors and endings) from paragraph to paragraph.'
      },
      {
        kind: 'items',
        heading: 'Key Essay Vocabulary',
        intro: 'Preview these four high-value words before diving into the full essay.',
        itemType: 'vocab',
        items: [
          {
            id: 'v5e-158-1',
            japanese: '少子高齢化',
            romaji: 'shoushi koureika',
            english: 'declining birthrate and aging population',
            whyAndHow: 'One of the most common four-to-five kanji phrases in modern Japanese news.',
            audioText: '少子高齢化が急速に進んでいる。'
          },
          {
            id: 'v5e-158-2',
            japanese: '人手不足',
            romaji: 'hitode busoku',
            english: 'labor shortage',
            whyAndHow: 'Literally "shortage of human hands." A major reason automation is spreading.',
            audioText: '多くの業界で人手不足が深刻だ。'
          },
          {
            id: 'v5e-158-3',
            japanese: '絆',
            romaji: 'kizuna',
            english: 'bond, human connection',
            whyAndHow: 'A warm, cherished word representing deep ties between people or communities.',
            audioText: '地域の絆を大切にしたい。'
          },
          {
            id: 'v5e-158-4',
            japanese: '共存',
            romaji: 'kyouzon',
            english: 'coexistence',
            whyAndHow: '共 (together) + 存 (exist). Living and working side by side—whether with nature or technology.',
            audioText: 'AIと人間が共存する社会を目指す。'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Mastery Essay: Technology, Society, and Human Warmth',
        title: '技術革新とこれからの日本社会',
        paragraphs: [
          {
            japanese: '現代の日本社会において、少子高齢化とそれに伴う人手不足は、避けては通れない大きな課題である。この状況を克服するため、医療や介護、さらには農業の分野に至るまで、AIやロボットの導入が急速に進みつつある。',
            romaji: 'Gendai no Nihon shakai ni oite, shoushi koureika to sore ni tomonau hitode busoku wa, sakete wa toorenai ookina kadai de aru. Kono joukyou o kokufuku suru tame, iryou ya kaigo, sara ni wa nougyou no bun’ya ni itaru made, AI ya robotto no dounyuu ga kyuusoku ni susumitsutsu aru.',
            english: 'In modern Japanese society, the declining birthrate, aging population, and the accompanying labor shortage are major challenges that cannot be avoided. To overcome this situation, the introduction of AI and robots is rapidly advancing across fields ranging from medicine and nursing care all the way to agriculture.'
          },
          {
            japanese: 'こうした技術革新は、私たちの生活に大きな便利さをもたらす反面、人と人とのつながりが薄れるのではないかという不安も生んでいる。効率を追い求めるばかりに、地域の絆や思いやりが失われてしまっては、本末転倒になりかねない。',
            romaji: 'Kou shita gijutsu kakushin wa, watashitachi no seikatsu ni ookina benrisa o motarasu hanmen, hito to hito to no tsunagari ga usureru no de wa nai ka to iu fuan mo unde iru. Kouritsu o oimotomeru bakari ni, chiiki no kizuna ya omoiyari ga ushinawarete shimatte wa, honmatsu tentou ni narikanenai.',
            english: 'While such technological innovation brings great convenience to our lives, on the other hand it also creates anxiety that connections between people may fade. If we pursue efficiency so much that community bonds and consideration are lost, we could well end up putting the cart before the horse.'
          },
          {
            japanese: '実際、ある地方都市では、自動運転バスが導入されたにもかかわらず、住民からは「運転手との何気ない会話がなくなって寂しい」という声が上がったという。どれほど技術が進歩したとはいえ、人が求める温かさまでは機械で代用できないのであろう。',
            romaji: 'Jissai, aru chihou toshi de wa, jidou unten basu ga dounyuu sareta ni mo kakawarazu, juumin kara wa "untenshu to no nanigenai kaiwa ga nakunatte sabishii" to iu koe ga agatta to iu. Dorehodo gijutsu ga shinpo shita to wa ie, hito ga motomeru atatakasa made wa kikai de daiyou dekinai no de arou.',
            english: 'In fact, in a certain regional city, despite the introduction of self-driving buses, residents reportedly voiced that they felt lonely without casual conversations with the driver. No matter how much technology advances, the warmth that people seek probably cannot be replaced by machines.'
          },
          {
            japanese: 'したがって、今後の社会においては、技術を単なる道具として活用しつつも、人間らしい交流を維持していく視点が不可欠だ。技術と人の心が互いに支え合う共存の形なくしては、真に豊かな未来は築けない。私たちは今、何を残し何を変えるべきかを真剣に議論すべきである。',
            romaji: 'Shitagatte, kongo no shakai ni oite wa, gijutsu o tannaru dougu to shite katsuyou shitsutsu mo, ningen-rashii kouryuu o iji shite iku shiten ga fukaketsu da. Gijutsu to hito no kokoro ga tagai ni sasaeau kyouzon no katachi naku shite wa, shin ni yutaka na mirai wa kizukenai. Watashitachi wa ima, nani o nokoshi nani o kaeru beki ka o shinken ni giron subeki de aru.',
            english: 'Therefore, in future society, while utilizing technology simply as a tool, a perspective that maintains human interaction is indispensable. Without a form of coexistence where technology and the human heart support each other, a truly rich future cannot be built. We ought to seriously discuss now what we should preserve and what we should change.'
          }
        ],
        questions: [
          {
            question: 'According to Paragraph 1, why are AI and robots being introduced across many fields?',
            options: [
              'Because people no longer want to work in cities.',
              'To overcome the labor shortage caused by the declining birthrate and aging population.',
              'Because robots are cheaper than buses.'
            ],
            answer: 'To overcome the labor shortage caused by the declining birthrate and aging population.'
          },
          {
            question: 'What concern does the author raise in Paragraph 2?',
            options: [
              'That AI will stop working in rural areas.',
              'That chasing efficiency could weaken community bonds and consideration.',
              'That agriculture will disappear completely.'
            ],
            answer: 'That chasing efficiency could weaken community bonds and consideration.'
          },
          {
            question: 'How did residents react to the self-driving bus in Paragraph 3?',
            options: [
              'They missed casual conversations with the human driver.',
              'They thought the bus drove too fast.',
              'They refused to ride the bus.'
            ],
            answer: 'They missed casual conversations with the human driver.'
          },
          {
            question: 'What is the author’s main conclusion in Paragraph 4?',
            options: [
              'Society should ban self-driving technology.',
              'We should use technology as a tool while preserving human connection and discussing what to keep or change.',
              'Machines will eventually replace all human warmth.'
            ],
            answer: 'We should use technology as a tool while preserving human connection and discussing what to keep or change.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'How Far You Have Come',
        tipTitle: 'From Your First Kana to Full N1 Fluency',
        body: [
          'Pause for a moment and look at what you just read: a four-paragraph editorial filled with N1 grammar, formal kanji compounds, and nuanced reasoning—and you understood how every piece fit together.',
          'Japanese is a lifelong adventure, and every conversation, novel, news article, and movie you enjoy from here on out will keep sharpening your instincts. Keep reading, keep speaking, and enjoy every moment of your fluency!'
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Final Mastery Review',
        instructions: 'Test your recall of the key connectors from the essay.',
        exercises: [
          {
            prompt: 'From Paragraph 1: "advancing rapidly"',
            sentenceWithBlank: 'AIの導入が急速に進み（　　　）。',
            options: ['つつある', 'かねない', 'ざるを得ない', '極まりない'],
            answer: 'つつある',
            explanation: 'Verb ます-stem + つつある expresses an ongoing trend.'
          },
          {
            prompt: 'From Paragraph 2: "on the other hand (flip side)"',
            sentenceWithBlank: '技術は便利な（　　　）、人とのつながりが薄れる不安もある。',
            options: ['反面', 'にもかかわらず', 'とあって', '途端'],
            answer: '反面',
            explanation: '反面 contrasts the positive and negative sides of the same thing.'
          },
          {
            prompt: 'From Paragraph 4: "Without coexistence, a rich future cannot be built."',
            sentenceWithBlank: '共存の形（　　　）、豊かな未来は築けない。',
            options: ['なくしては', 'とはいえ', 'ばかりに', 'にしては'],
            answer: 'なくしては',
            explanation: 'なくしては ("without X") pairs with the negative possibility 築けない ("cannot be built").'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What is the main theme of the final essay?',
        audioText: '技術と人間の絆の共存。',
        options: [
          { label: 'Balancing technological efficiency with human warmth and connection', isCorrect: true },
          { label: 'Why Japan should stop using robots', isCorrect: false },
          { label: 'How to become a bus driver', isCorrect: false }
        ],
        gentleTip: 'The essay concludes that technology and human connection must coexist and support each other.'
      },
      {
        prompt: 'Which phrase from the essay means "we ought to seriously discuss"?',
        audioText: '真剣に議論すべきである。',
        options: [
          { label: '議論しかねない', isCorrect: false },
          { label: '議論すべきである', isCorrect: true },
          { label: '議論するばかりに', isCorrect: false }
        ],
        gentleTip: 'する + べきである contracts to すべきである ("ought to").'
      }
    ]
  }
];
