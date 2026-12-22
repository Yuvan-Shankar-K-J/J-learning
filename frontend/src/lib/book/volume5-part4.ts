import { BookChapter } from './types';

const PART_NUMBER = 5;
const PART_TITLE = 'Volume 5 · Advanced Expression & Full N2–N1 Mastery (Chapters 81–100)';

export const VOLUME_5_PART4: BookChapter[] = [
  // =========================================================================
  // CHAPTER 325: Deep Dive: Formal Relational Connectors
  // =========================================================================
  {
    id: 'ch-325',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 325,
    title: 'Deep Dive: Formal Relational Connectors',
    subtitle: 'Mastering the backbone of formal Japanese: 〜において, 〜に関して, 〜に対して, 〜をめぐって, and 〜に基づいて.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Why Formal Japanese Replaces Simple Particles with Whole Bridges',
        body: [
          'When you first started learning Japanese, tiny one-syllable particles like で, に, and を carried almost the entire weight of your sentences. They are nimble, quick, and wonderful for everyday conversation. Yet the moment you open a Japanese newspaper, read a company policy, or listen to a university lecture, those tiny particles suddenly seem to stretch out into multi-word phrases like 〜において, 〜に関して, and 〜に基づいて. Why does formal Japanese do this? Because in complex writing, a single で or に can be ambiguous—it might mean location, time, means, or reason all at once. Formal relational connectors act like precision-engineered bridges that tell your reader the exact logical relationship between a noun and the rest of the sentence.',
          'Think of these connectors through their classical verb roots. Every single one of them is actually a fossilized verb phrase built around a noun + particle + verb in the て-form (or ず-form). For example, 〜において comes from the classical verb おく (to place or put), literally meaning "having placed it at [this stage or time]." That is why 〜において feels like setting a spotlight on a grand stage—an international conference, a historical era, or a broad field of study—rather than a casual street corner. You would not say "I bought milk at the convenience store" with において; you use it when the setting itself is formal, abstract, or socially significant.',
          'Similarly, 〜に関して comes from 関する (to relate to or concern), 〜に対して comes from 対する (to face or stand opposite to), 〜をめぐって comes from めぐる (to circle around), and 〜に基づいて comes from 基づく (to be rooted in a foundation). Visualizing the physical image behind each verb makes choosing the right one effortless. If two sides are facing each other—whether in contrast, toward an audience, or in response to a question—you want 〜に対して. If multiple people are debating, arguing, or competing around a single central issue like pieces circling a bonfire, you want 〜をめぐって.',
          'On the JLPT N1 and N2 exams, test makers love to put these five connectors side by side in the same multiple-choice question because they all attach directly to nouns and all translate loosely into English as "regarding," "at," or "about." Your secret weapon is to check the verb at the very end of the sentence! Does the final verb describe a debate, conflict, or competition (対立する, 議論する, 争う)? Then 〜をめぐって is calling your name. Does it describe a rule, plan, or judgment built on data or law (判断する, 作成する, 処罰する)? Then 〜に基づいて is the exact match.',
          'Finally, remember the golden rule of noun modification: when any of these connectors links directly to another noun instead of a verb, it switches from its て-form to its dictionary form or た-form (or takes の). Thus 〜において becomes 〜における (as in 現代における問題, "problems in the modern era"), 〜に関して becomes 〜に関する, 〜に対して becomes 〜に対する, 〜をめぐって becomes 〜をめぐる, and 〜に基づいて becomes 〜に基づく. Mastering both the adverbial て-form and the noun-modifying form instantly elevates your reading and writing to an executive level.'
        ],
        comparison: {
          leftLabel: '〜をめぐって (circling a hot topic)',
          leftText: '新空港の建設をめぐって、市民の間で激しい議論が続いている。\n(Surrounding the construction of the new airport, fierce debate continues among citizens.)',
          rightLabel: '〜に関して (neutral "regarding")',
          rightText: '新空港の建設に関して、市役所から公式の説明があった。\n(Regarding the construction of the new airport, there was an official explanation from city hall.)'
        },
        takeaway: 'Every formal connector is a fossilized verb with a clear physical image: において sets the stage, に関して touches a topic, に対して faces a target, をめぐって circles a debate, and に基づいて builds on a foundation.'
      },
      {
        kind: 'items',
        heading: 'The Five Core Connectors & Their Noun-Modifying Twins',
        intro: 'Study both the adverbial form (which modifies a verb) and the adnominal form (which modifies a noun) for each connector.',
        itemType: 'vocab',
        items: [
          {
            id: 'c325-1',
            japanese: '〜において ／ 〜における',
            romaji: '~ ni oite / ~ ni okeru',
            english: 'in; at; regarding (formal stage, era, or field)',
            whyAndHow: 'Rooted in おく (to place). Used for formal venues, eras, fields, and abstract spheres: 現代社会において (in modern society), 会議における発言 (remarks at the meeting).',
            audioText: '現代社会において、情報リテラシーは不可欠です。'
          },
          {
            id: 'c325-2',
            japanese: '〜に関して ／ 〜に関する',
            romaji: '~ ni kanshite / ~ ni kansuru',
            english: 'regarding; concerning; about (broad, neutral)',
            whyAndHow: 'Rooted in 関する (to relate to). Broader and more formal than について; covers everything connected to a theme, such as inquiries, reports, or research.',
            audioText: 'この件に関して、何かご質問はありますか。'
          },
          {
            id: 'c325-3',
            japanese: '〜に対して ／ 〜に対する',
            romaji: '~ ni taishite / ~ ni taisuru',
            english: 'toward; against; in contrast to; per',
            whyAndHow: 'Rooted in 対する (to face). Expresses attitude toward someone, contrast between two things, or a ratio (e.g., 100人に対して3人).',
            audioText: 'お客様の要望に対して、迅速に対応いたします。'
          },
          {
            id: 'c325-4',
            japanese: '〜をめぐって ／ 〜をめぐる',
            romaji: '~ o megutte / ~ o meguru',
            english: 'concerning; surrounding (a disputed or central issue)',
            whyAndHow: 'Rooted in 巡る (to circle around). Almost always paired with debate, conflict, rumors, or competition among multiple parties.',
            audioText: '遺産をめぐって、兄弟の間で争いが起きた。'
          },
          {
            id: 'c325-5',
            japanese: '〜に基づいて ／ 〜に基づく',
            romaji: '~ ni motozuite / ~ ni motozuku',
            english: 'based on; grounded in (data, rules, facts)',
            whyAndHow: 'Rooted in 基づく (to rest on a base). Shows that a decision, plan, or judgment stands firmly on evidence, law, or experience.',
            audioText: '調査結果に基づいて、新しい方針を決定した。'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Switching Smoothly Between Adverbial and Noun-Modifying Forms',
        formula: '[Noun A] + において／に関して／に対して／をめぐって／に基づいて + [Verb]  ⇄  [Noun A] + における／に関する／に対する／をめぐる／に基づく + [Noun B]',
        formulaMeaning: 'Formal link to an action vs. formal link to another noun',
        whyItWorks: 'Notice that において is the only one whose noun-modifying form is 〜における rather than 〜におく. All the others simply return to their dictionary stem (-る or -く) before Noun B!',
        examples: [
          {
            japanese: '日本の教育における課題について議論した。',
            romaji: 'Nihon no kyouiku ni okeru kadai ni tsuite giron shita.',
            english: 'We discussed the challenges in Japanese education.',
            breakdown: '日本の教育 (Japanese education) + における (in) + 課題 (challenges)'
          },
          {
            japanese: '環境問題に関する報告書を提出した。',
            romaji: 'Kankyou mondai ni kansuru houkokusho o teishutsu shita.',
            english: 'I submitted a report concerning environmental issues.',
            breakdown: '環境問題 (environmental issues) + に関する (concerning) + 報告書 (report)'
          },
          {
            japanese: '彼の提案に対する批判は少なくなかった。',
            romaji: 'Kare no teian ni taisuru hihan wa sukunakunakatta.',
            english: 'Criticism toward his proposal was by no means small.',
            breakdown: '彼の提案 (his proposal) + に対する (toward) + 批判 (criticism)'
          },
          {
            japanese: '事実に基づく判断が求められている。',
            romaji: 'Jijitsu ni motozuku handan ga motomerarete iru.',
            english: 'A judgment based on facts is being called for.',
            breakdown: '事実 (facts) + に基づく (based on) + 判断 (judgment)'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Tone Check: Don\'t Use a Sledgehammer to Crack a Nut',
        tipTitle: 'Matching Register to Daily Life vs. Formal Contexts',
        body: [
          'Because these formal connectors sound so impressive and scholarly, learners often feel tempted to sprinkle them into casual chats with friends. Imagine saying to your roommate in English, "With respect to the refrigerator, I have purchased milk grounded in my hunger." Your roommate would laugh! The exact same thing happens in Japanese if you say 冷蔵庫に関して牛乳を買いました.',
          'In everyday conversation, stick to simple particles like で, に, and について. Save 〜において, 〜に関して, 〜をめぐって, and 〜に基づいて for news reports, business emails, presentations, academic essays, and formal speeches. Knowing when NOT to use N1 grammar is just as important a sign of fluency as knowing how to use it.'
        ],
        commonMistake: {
          wrong: '昨日のカフェにおいて、友達とコーヒーを飲みました。',
          right: '昨日のカフェで、友達とコーヒーを飲みました。',
          why: 'A casual trip to a café with a friend is an everyday personal event, not a formal conference or historical stage. Use simple で here, and save において for settings like 国際会議において (at the international conference).'
        }
      },
      {
        kind: 'dialogue',
        heading: 'At a Company Strategy Meeting',
        setting: 'Department head Sato and team lead Takahashi review a new remote-work proposal.',
        lines: [
          {
            speaker: 'Sato',
            japanese: '新しい在宅勤務制度に関して、社員からのアンケート結果が出ました。',
            romaji: 'Atarashii zaitaku kinmu seido ni kanshite, shain kara no ankeeto kekka ga demashita.',
            english: 'Regarding the new remote-work system, the survey results from employees have come out.'
          },
          {
            speaker: 'Takahashi',
            japanese: 'はい。このデータに基づいて、来月からの運用ルールを決めたいと思います。',
            romaji: 'Hai. Kono deeta ni motozuite, raigetsu kara no un\'you ruuru o kimetai to omoimasu.',
            english: 'Yes. Based on this data, I would like to decide the operating rules starting next month.'
          },
          {
            speaker: 'Sato',
            japanese: 'ただ、出社日数と評価基準をめぐって、管理職の間でも意見が分かれていますね。',
            romaji: 'Tada, shussha nissuu to hyouka kijun o megutte, kanrishoku no aida demo iken ga wakarete imasu ne.',
            english: 'However, surrounding the number of office days and evaluation standards, opinions are divided even among managers, aren\'t they?'
          },
          {
            speaker: 'Takahashi',
            japanese: 'ええ。その点に対する不安を解消するため、説明会を開く予定です。',
            romaji: 'Ee. Sono ten ni taisuru fuan o kaishou suru tame, setsumeikai o hiraku yotei desu.',
            english: 'Yes. To ease anxiety toward that point, we plan to hold an explanatory meeting.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Choose the Exact Connector',
        instructions: 'Read the end of each sentence carefully, then pick the connector that fits the verb and logic.',
        exercises: [
          {
            prompt: 'Select the connector that fits a heated debate among residents.',
            sentenceWithBlank: 'ゴミ処理場の建設（　　）、住民の間で反対運動が起きている。',
            options: ['をめぐって', 'に基づいて', 'において', 'にしては'],
            answer: 'をめぐって',
            explanation: '反対運動 (a protest movement) involves conflict and debate around a central issue, which is the exact territory of 〜をめぐって.'
          },
          {
            prompt: 'Select the connector that modifies a noun meaning "in the 21st century."',
            sentenceWithBlank: '21世紀（　　）科学技術の発展には目覚ましいものがある。',
            answer: 'における',
            options: ['において', 'における', 'に関する', 'をめぐる'],
            explanation: 'Because 科学技術の発展 is a noun phrase, we need the noun-modifying form 〜における rather than the adverbial 〜において.'
          },
          {
            prompt: 'Select the connector meaning "based on actual experience."',
            sentenceWithBlank: 'これは私自身の経験（　　）書いた本です。',
            options: ['に基づいて', 'をめぐって', 'に対して', 'において'],
            answer: 'に基づいて',
            explanation: 'Writing a book grounded in personal experience uses 〜に基づいて (based on).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which noun-modifying form is correct for "attitudes toward foreigners"?',
        audioText: '外国人に対する態度',
        options: [
          { label: '外国人に対する態度', sublabel: '〜に対する (toward)', isCorrect: true },
          { label: '外国人における態度', sublabel: '〜における (in/at)', isCorrect: false },
          { label: '外国人をめぐる態度', sublabel: '〜をめぐる (surrounding debate)', isCorrect: false }
        ],
        gentleTip: 'Attitudes, feelings, and responses are directed toward someone, so 〜に対して / 〜に対する is the natural choice.'
      },
      {
        prompt: 'What kind of verb most often follows 〜をめぐって?',
        audioText: '議論する、対立する、争う',
        options: [
          { label: 'Verbs of debate, conflict, or competition', sublabel: '議論する, 争う, 意見が分かれる', isCorrect: true },
          { label: 'Verbs of eating and sleeping', sublabel: '食べる, 寝る', isCorrect: false },
          { label: 'Verbs of physical location', sublabel: '置かれている, 住んでいる', isCorrect: false }
        ],
        gentleTip: 'Think of 〜をめぐって as people circling around a contested issue like moths around a campfire.'
      },
      {
        prompt: 'What is the noun-modifying form of 〜において?',
        audioText: '現代における課題',
        options: [
          { label: '〜における', sublabel: 'Used before a noun', isCorrect: true },
          { label: '〜におく', sublabel: 'Dictionary form (not used as connector)', isCorrect: false },
          { label: '〜においた', sublabel: 'Incorrect form', isCorrect: false }
        ],
        gentleTip: '〜において is the one exception in this group—its noun-modifying form is 〜における.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 326: Deep Dive: All わけ & こと Patterns Compared
  // =========================================================================
  {
    id: 'ch-326',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 326,
    title: 'Deep Dive: All わけ & こと Patterns Compared',
    subtitle: 'Untangling わけではない, わけがない, わけにはいかない, and ことにする / ことになる with crystal clarity.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'The Secret Logic Inside わけ (Reason) and こと (Fact/Decision)',
        body: [
          'If there is one grammar family that makes intermediate and advanced learners pause mid-sentence, it is the わけ (訳) family. On paper, わけではない, わけがない, わけにはいかない, and ないわけにはいかない look almost identical—they all share the word わけ and a negative ending! Yet in real life, mixing them up can turn "I am not saying I dislike sushi" into "There is no way I dislike sushi" or "I cannot afford to dislike sushi." The good news is that once you understand what the single noun わけ actually means, every pattern unlocks automatically.',
          'At its heart, わけ means "logical reason," "natural conclusion," or "the way things add up." Imagine a detective looking at clues on a whiteboard. When you say 〜わけではない ("it is not the case that..."), you are saying that the logical conclusion someone might jump to is NOT true—in other words, "not necessarily" or "it\'s not that..." You are softening a statement to avoid an all-or-nothing misunderstanding: "I\'m busy, though it\'s not like I have zero free time (暇がまったくないわけではない)."',
          'Now compare that to 〜わけがない ("there is no way that..."). Here, the particle が is doing heavy lifting: it denies the very existence of any logical reason! "There is zero reason for that to be true—it\'s impossible!" Meanwhile, 〜わけにはいかない uses は and いかない ("cannot go along that path"). Even if you physically CAN do something, social rules, promises, or moral responsibility block that path: "Because I promised, I cannot break my word (約束したから、破るわけにはいかない)." Flip it to a double negative—〜ないわけにはいかない—and you get "I have no choice but to..." because not doing it is socially or morally impossible.',
          'Now let\'s place わけ side by side with こと (事), which means a concrete "thing," "fact," or "decision." While わけ deals with logical reasoning and justification, こと deals with decisions, habits, and external outcomes. 〜ことにする means "I decide to..." (your own personal choice), whereas 〜ことになる means "it turns out that..." or "it has been decided that..." (an external decision, company rule, or natural result). You will also meet 〜ことはない ("there is no need to..."), which gently reassures someone that an action isn\'t necessary, unlike 〜わけがない (impossible).',
          'On the JLPT N2 and N1, the favorite trick is pairing a reason clause with the wrong わけ ending. If the first half says "Everyone is going, so..." and the speaker feels obligated, the ending must be 行かないわけにはいかない ("I can\'t very well not go"), NOT 行くわけがない ("there\'s no way I\'m going"). Always ask yourself three questions: Is it a partial denial (わけではない)? Is it logical impossibility (わけがない)? Or is it a moral/social barrier (わけにはいかない)?'
        ],
        comparison: {
          leftLabel: '〜わけではない (Partial denial: "not necessarily")',
          leftText: '日本料理が嫌いなわけではないが、今日はパスタが食べたい。\n(It\'s not that I dislike Japanese food, it\'s just that today I want pasta.)',
          rightLabel: '〜わけがない (Total impossibility: "no way!")',
          rightText: 'あんなに練習した彼が負けるわけがない。\n(There is no way someone who practiced that much could lose.)'
        },
        takeaway: 'わけ = logical reason/path. わけではない = not necessarily so; わけがない = zero logical chance; わけにはいかない = blocked by duty/rules; ないわけにはいかない = obligated to do it. こと = decision/necessity.'
      },
      {
        kind: 'items',
        heading: 'The Complete わけ & こと Reference Grid',
        intro: 'Keep these six high-frequency patterns distinct by anchoring each one to its core image.',
        itemType: 'vocab',
        items: [
          {
            id: 'c326-1',
            japanese: '〜わけではない',
            romaji: '~ wake dewa nai',
            english: 'it is not that...; not necessarily',
            whyAndHow: 'Denies an assumed conclusion while leaving room for nuance. Often paired with ただ (it\'s just that) or といっても (even though).',
            audioText: 'お金がないわけではないが、今は節約したい。'
          },
          {
            id: 'c326-2',
            japanese: '〜わけがない',
            romaji: '~ wake ga nai',
            english: 'there is no way that...; impossible',
            whyAndHow: 'Expresses the speaker\'s strong conviction that something is logically impossible. Casual spoken twin: 〜はずがない.',
            audioText: '鍵をかけたから、誰かが入れるわけがない。'
          },
          {
            id: 'c326-3',
            japanese: '〜わけにはいかない',
            romaji: '~ wake niwa ikanai',
            english: 'cannot afford to...; cannot (due to duty/circumstance)',
            whyAndHow: 'Even if physically possible, morality, promises, or common sense forbid it. Never used for physical inability like "can\'t swim."',
            audioText: '大切な会議があるから、休むわけにはいかない。'
          },
          {
            id: 'c326-4',
            japanese: '〜ないわけにはいかない',
            romaji: '~ nai wake niwa ikanai',
            english: 'cannot help but...; have no choice but to...',
            whyAndHow: 'Double negative = strong obligation. Because of social duty or pressure, you must do it.',
            audioText: '上司に誘われたら、行かないわけにはいかない。'
          },
          {
            id: 'c326-5',
            japanese: '〜ことにする ／ 〜ことになる',
            romaji: '~ koto ni suru / ~ koto ni naru',
            english: 'decide to... / it is decided that...',
            whyAndHow: 'する = personal will; なる = external decision, rule, or natural outcome. Add ている (ことにしている / ことになっている) for ongoing rules or habits.',
            audioText: '来月から東京支店に転勤することになった。'
          },
          {
            id: 'c326-6',
            japanese: '〜ことはない',
            romaji: '~ koto wa nai',
            english: 'there is no need to...; don\'t have to...',
            whyAndHow: 'Attaches to dictionary form. Gently reassures someone that worrying or doing something extra is unnecessary.',
            audioText: 'そんなに心配することはないよ。'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'How to Build Each わけ Pattern Without Slip-Ups',
        formula: '[Plain Form (Verb / i-Adj / na-Adj+な / Noun+の)] + わけではない / わけがない / わけにはいかない',
        formulaMeaning: 'Attaching わけ as a formal noun to clauses',
        whyItWorks: 'Because わけ is grammatically a noun, な-adjectives keep な and nouns take の before わけ (e.g., 簡単なわけではない, 専門家のわけがない). Watch out for 〜わけにはいかない, which takes dictionary form or ない-form verbs!',
        examples: [
          {
            japanese: '日本語が簡単なわけではないが、毎日続ければ上達する。',
            romaji: 'Nihongo ga kantan na wake dewa nai ga, mainichi tsuzukereba joutatsu suru.',
            english: 'It is not that Japanese is easy, but if you continue every day, you will improve.',
            breakdown: '簡単な (na-adj + な) + わけではない'
          },
          {
            japanese: 'そんなうまい話があるわけがない。',
            romaji: 'Sonna umai hanashi ga aru wake ga nai.',
            english: 'There is no way such a too-good-to-be-true story exists.',
            breakdown: 'ある (plain verb) + わけがない'
          },
          {
            japanese: '医者に止められているので、お酒を飲むわけにはいかない。',
            romaji: 'Isha ni tomerarete iru node, osake o nomu wake niwa ikanai.',
            english: 'Since my doctor told me to stop, I cannot very well drink alcohol.',
            breakdown: '飲む (dictionary form) + わけにはいかない'
          },
          {
            japanese: 'みんなが待っているので、途中で帰るわけにはいかない。',
            romaji: 'Minna ga matte iru node, tochuu de kaeru wake niwa ikanai.',
            english: 'Everyone is waiting, so I cannot just leave halfway through.',
            breakdown: '帰る (dictionary form) + わけにはいかない'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Why Japanese Speakers Love 〜ことになっている for Rules',
        tipTitle: 'Softening Authority with ことになっている',
        body: [
          'Have you ever noticed that Japanese signs, manuals, and coworkers rarely bark "You must not do this!"? Instead, they say ここでは写真を撮らないことになっています ("It is the rule that one does not take photos here"). Using 〜ことになっている makes a rule sound like an established, impersonal fact of the universe rather than one person bossing you around.',
          'Similarly, when talking about your own daily routine, saying 毎朝6時に起きることにしています ("I make it a rule to wake up at 6 a.m. every morning") sounds much more intentional and disciplined than simply saying 6時に起きます.'
        ],
        commonMistake: {
          wrong: '私は来週から大阪へ転勤することにしました。（when the company ordered it）',
          right: '私は来週から大阪へ転勤することになりました。',
          why: 'If your company transferred you, you did not choose it alone—use ことになる. Using ことにする sounds like you personally decided to transfer yourself!'
        }
      },
      {
        kind: 'workbook_fill',
        heading: 'Pick the Right わけ or こと Pattern',
        instructions: 'Read the context carefully and choose the ending that matches the speaker\'s true meaning.',
        exercises: [
          {
            prompt: 'You want to reassure a nervous friend that there is no need to apologize.',
            sentenceWithBlank: 'あなたのせいじゃないんだから、謝る（　　）よ。',
            options: ['ことはない', 'わけがない', 'わけにはいかない', 'わけではない'],
            answer: 'ことはない',
            explanation: '〜ことはない means "there is no need to..."—warm and reassuring here.'
          },
          {
            prompt: 'You are exhausted, yet you feel obligated to attend your boss\'s farewell party.',
            sentenceWithBlank: 'お世話になった部長の送別会だから、出席し（　　）。',
            options: ['ないわけにはいかない', 'わけがない', 'わけではない', 'ことはない'],
            answer: 'ないわけにはいかない',
            explanation: 'Because of gratitude and social duty, "I have no choice but to attend" = 出席しないわけにはいかない.'
          },
          {
            prompt: 'You want to clarify that you do like coffee, even though you ordered tea today.',
            sentenceWithBlank: 'コーヒーが嫌いな（　　）んですが、今日は紅茶の気分なんです。',
            options: ['わけではない', 'わけがない', 'わけにはいかない', 'ことはない'],
            answer: 'わけではない',
            explanation: 'Clarifying a potential misunderstanding ("it\'s not that I dislike coffee") is the classic job of 〜わけではない.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Sentence Assembly: わけ & こと',
        instructions: 'Arrange the tiles into a natural, grammatically accurate Japanese sentence.',
        exercises: [
          {
            englishPrompt: 'Since I promised my friend, I cannot break my promise.',
            tiles: ['約束したからには、', 'わけにはいかない。', '破る', '友達と'],
            correctSentence: '友達と約束したからには、破るわけにはいかない。',
            romaji: 'Tomodachi to yakusoku shita kara niwa, yaburu wake niwa ikanai.',
            explanation: '友達と約束したからには ("Since I promised my friend") sets up the moral obligation, followed by 破るわけにはいかない ("I cannot break it").'
          },
          {
            englishPrompt: 'There is no way she could forget such an important day.',
            tiles: ['忘れる', 'あんなに大切な日を', 'わけがない。', '彼女が'],
            correctSentence: '彼女があんなに大切な日を忘れるわけがない。',
            romaji: 'Kanojo ga anna ni taisetsu na hi o wasureru wake ga nai.',
            explanation: 'Subject 彼女が + object あんなに大切な日を + verb 忘れる + わけがない.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which pattern means "I have no choice but to go (due to obligation)"?',
        audioText: '行かないわけにはいかない',
        options: [
          { label: '行かないわけにはいかない', sublabel: 'Double negative = obligation', isCorrect: true },
          { label: '行くわけがない', sublabel: 'Zero chance I will go', isCorrect: false },
          { label: '行くわけではない', sublabel: 'It is not that I am going', isCorrect: false }
        ],
        gentleTip: 'Two negatives ("cannot not go") flip into a strong "must go"!'
      },
      {
        prompt: 'What is the difference between ことにする and ことになる?',
        audioText: '毎日走ることにした。来月から転勤することになった。',
        options: [
          { label: 'ことにする is a personal decision; ことになる is an external outcome/decision', sublabel: 'Will vs. circumstance', isCorrect: true },
          { label: 'ことにする is past tense; ことになる is future tense', sublabel: 'Both can be past or present', isCorrect: false },
          { label: 'They mean the exact same thing', sublabel: 'Important nuance difference', isCorrect: false }
        ],
        gentleTip: 'する = I do/decide it; なる = it becomes/is decided for me.'
      },
      {
        prompt: 'Which phrase gently tells someone "You don\'t need to worry"?',
        audioText: '心配することはないよ。',
        options: [
          { label: '心配することはない', sublabel: 'There is no need to worry', isCorrect: true },
          { label: '心配するわけがない', sublabel: 'There is no way you are worried', isCorrect: false },
          { label: '心配するわけにはいかない', sublabel: 'You are forbidden from worrying', isCorrect: false }
        ],
        gentleTip: '〜ことはない means "there is no need to..." and is wonderful for comforting people.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 327: Deep Dive: Formal Contrast & Concession
  // =========================================================================
  {
    id: 'ch-327',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 327,
    title: 'Deep Dive: Formal Contrast & Concession',
    subtitle: 'Mastering 〜にもかかわらず, 〜ものの, 〜とはいえ, 〜ながら, and 〜つつも in essays and speech.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Beyond けど and が: Five Shades of "Although" in Advanced Japanese',
        body: [
          'In everyday conversation, けど and が do almost all the work of saying "but" or "although." Yet as you step into N2 and N1 territory, you discover that Japanese has a whole palette of formal concession words, each painting a very different emotional and logical picture. Choosing between 〜にもかかわらず, 〜ものの, 〜とはいえ, 〜ながら, and 〜つつも is like choosing between "despite," "albeit," "having said that," and "even while"—they are not interchangeable!',
          'Let us start with the heavyweight champion of surprise: 〜にもかかわらず ("in spite of" / "despite"). Its classical root is 関わる (to be concerned with or affected by), plus the negative ず. Literally, it means "without being affected by [A], [B] happened anyway." Because of that strong classical backbone, 〜にもかかわらず carries a sharp, objective, often dramatic contrast—like a tiny boat sailing straight through a raging typhoon. You will see it constantly in news articles: "Despite heavy rain, the marathon was held (大雨にもかかわらず、マラソンは開催された)."',
          'Next comes 〜ものの ("although it is true that..."), which has a softer, more reflective, and literary feel. Think of ものの as nodding your head first: "Yes, A is indeed true—I won\'t deny that—yet somehow B is still the reality." For example, "Although I bought the textbook, I haven\'t opened it once (参考書を買ったものの、一度も開いていない)." Unlike 〜にもかかわらず, 〜ものの is not used for dramatic physical obstacles like typhoons; it shines when a person admits a gap between expectation and reality, or between intention and follow-through.',
          'Then we have 〜とはいえ ("although one says that..." / "be that as it may"). Built from と + 言う + はいえ (classical "even if one says"), it is used when you acknowledge a label or fact—like "Even though we call it spring..." or "Although he is a beginner..."—and immediately point out that reality doesn\'t quite match the label: "Although it\'s spring, it is still freezing (春とはいえ、まだかなり寒い)." Finally, 〜ながら(も) and 〜つつ(も) both mean "while" or "even though" with the SAME subject doing both halves. 〜ながら(も) works with nouns, adjectives, and verbs ("even though small, it is convenient"), while 〜つつ(も) attaches strictly to verb stems and captures an inner tug-of-war—knowing something is bad for you, yet doing it anyway ("Knowing it\'s bad for my health, I stay up late").',
          'On the JLPT N1, pay close attention to grammar attachments and subject rules! 〜にもかかわらず can follow nouns directly (雨にもかかわらず), whereas 〜ものの needs a full clause (verb/adjective + ものの, or Noun + であるものの). Meanwhile, 〜つつも ONLY attaches to the ます-stem of verbs, and the subject of both clauses MUST be the same person. Checking those two clues—part of speech and subject—will solve half of all N1 contrast questions in five seconds flat.'
        ],
        comparison: {
          leftLabel: '〜にもかかわらず (Strong objective "despite")',
          leftText: '厳しい反対にもかかわらず、新しい法律が可決された。\n(Despite fierce opposition, the new law was passed.)',
          rightLabel: '〜ものの (Soft reflective "although / admittedly")',
          rightText: 'ダイエットを始めたものの、なかなか体重が減らない。\n(Although I started a diet, my weight isn\'t going down easily.)'
        },
        takeaway: 'にもかかわらず = bold "despite" (great with nouns); ものの = reflective "although" (gap in expectation); とはいえ = "even though it\'s called X"; ながら(も) = "even while" (adj/noun/verb); つつ(も) = inner conflict (verb stem only, same subject).'
      },
      {
        kind: 'items',
        heading: 'Five Formal Contrast Connectors at a Glance',
        intro: 'Notice what part of speech each connector attaches to—this is the fastest way to tell them apart.',
        itemType: 'vocab',
        items: [
          {
            id: 'c327-1',
            japanese: '〜にもかかわらず',
            romaji: '~ nimo kakawarazu',
            english: 'despite; in spite of',
            whyAndHow: 'Attaches directly to Nouns, na-adjectives, or plain clauses. Very formal and objective; highlights a striking contrast.',
            audioText: '悪天候にもかかわらず、多くの人が集まった。'
          },
          {
            id: 'c327-2',
            japanese: '〜ものの',
            romaji: '~ monono',
            english: 'although; even though (admittedly)',
            whyAndHow: 'Attaches to plain clauses (Noun + であるものの). Gently concedes a point before explaining a disappointing or unexpected reality.',
            audioText: '免許は取ったものの、まだ一度も運転していない。'
          },
          {
            id: 'c327-3',
            japanese: '〜とはいえ',
            romaji: '~ towa ie',
            english: 'although one may say...; be that as it may',
            whyAndHow: 'Attaches to Nouns or plain clauses. Acknowledges a general statement or label ("even though it\'s cheap...") before adding a counterweight.',
            audioText: 'GWとはいえ、仕事が忙しくて休めない。'
          },
          {
            id: 'c327-4',
            japanese: '〜ながら（も）',
            romaji: '~ nagara (mo)',
            english: 'even while; although',
            whyAndHow: 'Attaches to Verbます-stem, i-adjectives, na-adjectives, and Nouns. Same subject throughout: 狭いながらも楽しい我が家.',
            audioText: '彼女は若いながらも、非常にしっかりしている。'
          },
          {
            id: 'c327-5',
            japanese: '〜つつ（も）',
            romaji: '~ tsutsu (mo)',
            english: 'even while; knowing full well that...',
            whyAndHow: 'Attaches ONLY to Verbます-stem. Almost always expresses inner conflict: 悪いと知りつつ、やってしまった.',
            audioText: '体に悪いと知りつつも、夜更かししてしまう。'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Attachment Rules That Never Fail',
        formula: '[Noun] + にもかかわらず / とはいえ / ながらも  |  [Verb ます-stem] + つつも / ながらも',
        formulaMeaning: 'Matching the right connector to nouns vs. verb stems',
        whyItWorks: 'Notice that つつも cannot touch a noun or adjective—it only hugs a verb ます-stem (e.g., 思いつつも, 知りつつも). By contrast, にもかかわらず and とはいえ love sitting right after a bare noun!',
        examples: [
          {
            japanese: '深夜であるにもかかわらず、街はまだ明るかった。',
            romaji: 'Shin\'ya de aru nimo kakawarazu, machi wa mada akarukatta.',
            english: 'Despite it being late at night, the city was still bright.',
            breakdown: '深夜である (noun + である) + にもかかわらず'
          },
          {
            japanese: '言葉は通じないものの、気持ちはしっかり伝わった。',
            romaji: 'Kotoba wa tsuujinai monono, kimochi wa shikkari tsutawatta.',
            english: 'Although our words did not get through, our feelings were clearly conveyed.',
            breakdown: '通じない (plain negative verb) + ものの'
          },
          {
            japanese: '田舎とはいえ、最近は便利な店が増えてきた。',
            romaji: 'Inaka towa ie, saikin wa benri na mise ga fuete kita.',
            english: 'Even though it is the countryside, convenient shops have been increasing lately.',
            breakdown: '田舎 (bare noun) + とはいえ'
          },
          {
            japanese: '返事を書こうと思いつつも、つい後回しにしてしまう。',
            romaji: 'Henji o kakou to omoitsutsu mo, tsui atomawashi ni shite shimau.',
            english: 'Even while thinking I should write a reply, I end up putting it off.',
            breakdown: '思い (ます-stem of 思う) + つつも'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'The Humble Charm of 〜ながらも in Japanese Idioms',
        tipTitle: 'Why Japanese Loves "Small Yet Happy" Contrasts',
        body: [
          'One of the most beloved sayings in Japan is 狭いながらも楽しい我が家 ("Though it is small, it is our happy home"). Notice how 〜ながらも sits right after the i-adjective 狭い without changing it at all! In Japanese culture, praising something modest by saying "Even though it\'s humble, it has heart" is considered warm and refined.',
          'Similarly, in polite business apologies, you will often hear 勝手ながら ("Though it is selfish of me...") or 残念ながら ("Although it is regrettable..."). Those are both fossilized 〜ながら expressions still alive in daily life!'
        ],
        commonMistake: {
          wrong: '雨が降りつつも、試合は行われた。',
          right: '雨が降っているにもかかわらず、試合は行われた。',
          why: 'In the wrong sentence, the subject of the first half is "rain" (雨が) and the second half is "the match" (試合は). 〜つつも requires the SAME subject in both halves and usually expresses inner human conflict.'
        }
      },
      {
        kind: 'reading',
        heading: 'Short Essay: The Paradox of Modern Convenience',
        title: '便利さと心の余裕',
        paragraphs: [
          {
            japanese: 'スマートフォンやAIの普及により、私たちの生活は飛躍的に便利になった。しかし、時間が生まれたにもかかわらず、現代人の多くは以前よりも忙しさを感じているように見える。',
            romaji: 'Sumaatofon ya AI no fukyuu ni yori, watashitachi no seikatsu wa hiyakuteki ni benri ni natta. Shikashi, jikan ga umareta nimo kakawarazu, gendaijin no ooku wa izen yori mo isogashisa o kanjite iru you ni mieru.',
            english: 'Thanks to the spread of smartphones and AI, our lives have become dramatically more convenient. However, despite having gained time, many modern people seem to feel busier than before.'
          },
          {
            japanese: '「少し休もう」と思いつつも、つい画面を見てしまう人は少なくない。技術は進歩したものの、情報の波から離れる勇気を持つことは、案外難しいのかもしれない。',
            romaji: '"Sukoshi yasumou" to omoitsutsu mo, tsui gamen o mite shimau hito wa sukunakunai. Gijutsu wa shinpo shita monono, jouhou no nami kara hanareru yuuki o motsu koto wa, angai muzukashii no kamoshirenai.',
            english: 'There are quite a few people who, even while thinking "Let me rest a bit," end up looking at their screens. Although technology has advanced, having the courage to step away from the wave of information may be surprisingly difficult.'
          }
        ],
        questions: [
          {
            question: 'Why does the author use 〜にもかかわらず in the first paragraph?',
            options: [
              'To highlight the sharp, surprising contrast between gaining time and still feeling busier.',
              'To express an inner personal struggle with sleeping late.',
              'To define what AI means.'
            ],
            answer: 'To highlight the sharp, surprising contrast between gaining time and still feeling busier.'
          },
          {
            question: 'What inner conflict is shown by 思いつつも in the second paragraph?',
            options: [
              'Wanting to rest, yet still checking the screen anyway.',
              'Wanting to buy a new smartphone, yet having no money.',
              'Disliking technology, yet teaching it at school.'
            ],
            answer: 'Wanting to rest, yet still checking the screen anyway.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Choose the Best Contrast Connector',
        instructions: 'Pay attention to grammar attachments and whether the sentence shows inner conflict or an external obstacle.',
        exercises: [
          {
            prompt: 'Select the connector that fits an inner conflict with a verb ます-stem.',
            sentenceWithBlank: '体によくないと分かり（　　）、甘いものを食べてしまう。',
            options: ['つつも', 'にもかかわらず', 'とはいえ', 'ものの'],
            answer: 'つつも',
            explanation: '分かり is the ます-stem of 分かる, and the sentence describes a classic inner conflict ("knowing it\'s bad, yet eating sweets anyway"), so つつも is exact.'
          },
          {
            prompt: 'Select the connector that fits after a bare noun ("even though it is summer").',
            sentenceWithBlank: '夏（　　）、朝晩はまだ涼しい日がある。',
            options: ['とはいえ', 'ものの', 'つつも', 'にかかわらず'],
            answer: 'とはいえ',
            explanation: '〜とはいえ attaches directly to the noun 夏 to mean "Even though it\'s summer, there are still cool mornings and evenings."'
          },
          {
            prompt: 'Select the connector that fits "Despite strict security...".',
            sentenceWithBlank: '厳しい警備（　　）、犯人は逃走した。',
            options: ['にもかかわらず', 'つつも', 'ものの', 'ながらも'],
            answer: 'にもかかわらず',
            explanation: '厳しい警備 is a noun phrase, and the contrast is dramatic and objective, making 〜にもかかわらず the ideal match.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which connector ONLY attaches to a verb ます-stem and requires the same subject?',
        audioText: '悪いと知りつつも',
        options: [
          { label: '〜つつ（も）', sublabel: 'Verb ます-stem + つつも', isCorrect: true },
          { label: '〜にもかかわらず', sublabel: 'Nouns, adj, plain clauses', isCorrect: false },
          { label: '〜とはいえ', sublabel: 'Nouns, plain clauses', isCorrect: false }
        ],
        gentleTip: '〜つつも is strictly for a verb ます-stem and captures a person\'s inner tug-of-war.'
      },
      {
        prompt: 'Which connector is most natural for "Although I bought the book, I haven\'t read it"?',
        audioText: '本を買ったものの、まだ読んでいない。',
        options: [
          { label: '〜ものの', sublabel: 'Soft, reflective gap in expectation', isCorrect: true },
          { label: '〜にもかかわらず', sublabel: 'Too dramatic for just not reading a book', isCorrect: false },
          { label: '〜つつも', sublabel: 'Cannot attach to past tense た-form', isCorrect: false }
        ],
        gentleTip: '〜ものの gently admits "Yes, I bought it, though..." without sounding like a news headline.'
      },
      {
        prompt: 'Can 〜ながらも attach directly to an i-adjective like 狭い?',
        audioText: '狭いながらも楽しい我が家',
        options: [
          { label: 'Yes: 狭いながらも', sublabel: 'Works with i-adj, na-adj, nouns, and verb stems', isCorrect: true },
          { label: 'No, it only works with verbs', sublabel: 'That rule belongs to つつも', isCorrect: false },
          { label: 'Only if you add です first', sublabel: 'Never add です before ながら', isCorrect: false }
        ],
        gentleTip: 'Remember the famous proverb 狭いながらも楽しい我が家!'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 328: Deep Dive: Unavoidability & Classical Negatives
  // =========================================================================
  {
    id: 'ch-328',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 328,
    title: 'Deep Dive: Unavoidability & Classical Negatives',
    subtitle: 'Understanding the classical ず and ざる roots behind 〜ざるを得ない, 〜余儀なくされる, and 〜ずにはいられない.',
    tag: 'Verbs',
    pages: [
      {
        kind: 'concept',
        heading: 'Why Classical Negatives Still Rule Modern Japanese Logic',
        body: [
          'Have you ever wondered where the strange ざる in 〜ざるを得ない or the ず in 〜ずにはいられない comes from? When you see them in an N1 textbook, they can look like mysterious magic spells. In truth, they are living fossils from classical Japanese—the same classical negative verb ending ず that you already saw in にもかかわらず! Once you see how ず and ざる work under the hood, these three advanced "no choice" expressions become completely transparent.',
          'In classical Japanese, the everyday modern negative ない was written ず (when ending a clause) or ざる (when modifying a noun or acting as a noun-like piece). That is why ざる sits right before を in 〜ざるを得ない ("cannot obtain NOT doing it"). Think of it literally: "I cannot get away with NOT doing X," which in natural English means "I have no choice but to do X." Notice the tiny, crucial irregular rule for する verbs: する does NOT become しざるを得ない; it uses its classical negative stem せ, giving せざるを得ない ("have no choice but to do").',
          'Now compare 〜ざるを得ない with 〜を余儀なくされる. While 〜ざるを得ない describes a rational, often reluctant decision made by a person or organization ("Given the budget cuts, we have no choice but to cancel the event"), 〜を余儀なくされる takes a NOUN directly—like 中止 (cancellation), 変更 (change), or 避難 (evacuation)—and puts the subject in the passive voice: "to be forced into [Noun] by external circumstances." The kanji 余儀 (よぎ) means "another way / alternative," and なくされる means "to be left without." So 避難を余儀なくされた literally paints a picture of a storm or disaster stripping away every other option until evacuation is the only path left.',
          'Finally, step away from cold external duty and into the warm, messy world of human emotion with 〜ずにはいられない ("cannot help but..."). Here, ず means "without doing," に is location/state, は adds contrast, and いられない is the negative potential of いる ("to stay/remain"). Literally: "I cannot remain in a state of NOT doing X!" Whether it is bursting out laughing at a funny memory, crying at a graduation ceremony, or worrying about your child, 〜ずにはいられない is driven by an irresistible inner urge—not a company rule or a typhoon.',
          'On the JLPT N1, knowing the exact difference between rational necessity (ざるを得ない), passive external force (を余儀なくされる), and uncontrollable inner emotion (ずにはいられない) is pure gold. Also watch out for their conjugation traps: 〜ざるを得ない uses the ない-stem (書かざるを得ない) EXCEPT する → せざるを得ない; 〜ずにはいられない also uses the ない-stem (笑わずにはいられない) EXCEPT する → せずにはいられない; and 〜を余儀なくされる ONLY attaches to nouns!'
        ],
        comparison: {
          leftLabel: '〜ざるを得ない (Rational / reluctant necessity)',
          leftText: '赤字が続いているため、この店舗は閉店せざるを得ない。\n(Because deficits continue, we have no choice but to close this store.)',
          rightLabel: '〜ずにはいられない (Uncontrollable inner urge)',
          rightText: 'その写真をみると、思わず笑わずにはいられない。\n(When I see that photo, I can\'t help but burst out laughing.)'
        },
        takeaway: 'ざるを得ない = rational "have no choice but to" (する→せざるを得ない); を余儀なくされる = forced into [Noun] by external crisis; ずにはいられない = emotional "cannot help but" (する→せずにはいられない).'
      },
      {
        kind: 'items',
        heading: 'Three Ways to Say "No Choice" in N1 Japanese',
        intro: 'Pay close attention to the irregular する forms and whether each pattern takes a verb or a noun.',
        itemType: 'vocab',
        items: [
          {
            id: 'c328-1',
            japanese: '〜ざるを得ない',
            romaji: '~ zaru o enai',
            english: 'have no choice but to...; cannot help but (rational)',
            whyAndHow: 'Attaches to Verb ない-stem (行く→行かざるを得ない). Irregular: する → せざるを得ない. Used for reluctant, logical decisions.',
            audioText: '証拠がある以上、事実を認めざるを得ない。'
          },
          {
            id: 'c328-2',
            japanese: '〜を余儀なくされる',
            romaji: '~ o yoginaku sareru',
            english: 'be forced to...; be left with no alternative',
            whyAndHow: 'Attaches ONLY to Nouns (中止を余儀なくされる). Very formal, journalistic; emphasizes external pressure or disaster.',
            audioText: '台風の影響で、大会は中止を余儀なくされた。'
          },
          {
            id: 'c328-3',
            japanese: '〜ずにはいられない',
            romaji: '~ zu niwa irarenai',
            english: 'cannot help but...; cannot resist (emotional/natural urge)',
            whyAndHow: 'Attaches to Verb ない-stem (泣く→泣かずにはいられない). Irregular: する → せずにはいられない. Spoken twin: 〜ないではいられない.',
            audioText: '彼女の優しい言葉を聞いて、涙を流さずにはいられなかった。'
          },
          {
            id: 'c328-4',
            japanese: '〜ないわけにはいかない',
            romaji: '~ nai wake niwa ikanai',
            english: 'must do (out of social duty or promise)',
            whyAndHow: 'Included here for contrast! Unlike ざるを得ない (cold logic) or ずにはいられない (emotion), this is about social obligation.',
            audioText: '頼まれたからには、引き受けないわけにはいかない。'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Conjugation Lab: Mastering the Classical Stem',
        formula: '[Verb ない-stem] + ざるを得ない / ずにはいられない   (Special: する → せざるを得ない / せずにはいられない)   |   [Noun] + を余儀なくされる',
        formulaMeaning: 'Building classical negative necessities accurately',
        whyItWorks: 'Remember why する becomes せ: in classical Japanese, the negative stem of す (modern する) was せ (未然形). That single vowel change is one of the most tested details on N1!',
        examples: [
          {
            japanese: '計画を変更せざるを得なくなった。',
            romaji: 'Keikaku o henkou sezaru o enakunatta.',
            english: 'We have come to have no choice but to change the plan.',
            breakdown: '変更する → 変更せ + ざるを得なくなった'
          },
          {
            japanese: '大雪のため、多くの便が欠航を余儀なくされた。',
            romaji: 'Ooyuki no tame, ooku no bin ga kekkou o yoginaku sareta.',
            english: 'Due to heavy snow, many flights were forced to cancel.',
            breakdown: '欠航 (noun: flight cancellation) + を余儀なくされた'
          },
          {
            japanese: '彼の将来を心配せずにはいられない。',
            romaji: 'Kare no shourai o shinpai sezu niwa irarenai.',
            english: 'I cannot help worrying about his future.',
            breakdown: '心配する → 心配せ + ずにはいられない'
          },
          {
            japanese: '本当のことを言わざるを得ない状況だ。',
            romaji: 'Hontou no koto o iwazaru o enai joukyou da.',
            english: 'It is a situation where I have no choice but to tell the truth.',
            breakdown: '言う → 言わ (ない-stem) + ざるを得ない'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Newsroom Japanese: Why 〜を余儀なくされる Sounds So Objective',
        tipTitle: 'Avoiding Blame with Passive Necessity',
        body: [
          'In Japanese journalism and corporate press releases, 〜を余儀なくされる is everywhere. Why? Because when a factory shuts down, a festival is canceled, or residents must evacuate, saying "we decided to cancel" can sound cold or careless. Saying 中止を余儀なくされました ("we were left with no alternative to cancellation") shifts the responsibility onto the unavoidable external situation—the typhoon, the economy, or the supply shortage.',
          'Meanwhile, in everyday conversation with friends, 〜ざるを得ない can sound a little stiff, though educated speakers use it for serious topics. For lighthearted emotional urges ("I just can\'t stop laughing!"), people happily use 〜ずにはいられない or its slightly softer spoken cousin 〜ないではいられない.'
        ],
        commonMistake: {
          wrong: '感動して、泣かざるを得なかった。',
          right: '感動して、泣かずにはいられなかった。',
          why: 'Crying because you were deeply moved is an uncontrollable emotional urge, not a reluctant logical decision! Use 泣かずにはいられなかった.'
        }
      },
      {
        kind: 'dialogue',
        heading: 'After a Sudden Store Closure Notice',
        setting: 'Two colleagues, Kenji and Aoi, talk about their favorite neighborhood bakery.',
        lines: [
          {
            speaker: 'Aoi',
            japanese: '駅前のパン屋さん、来月で閉店するんですって。',
            romaji: 'Ekimae no pan\'ya-san, raigetsu de heiten suru n desu tte.',
            english: 'I heard the bakery in front of the station is closing next month.'
          },
          {
            speaker: 'Kenji',
            japanese: 'えっ、本当？材料費が高騰しているから、値上げか閉店かを選ばざるを得なかったんだろうね。',
            romaji: 'E, hontou? Zairyouhi ga koutou shite iru kara, neage ka heiten ka o erabazaru o enakatta n darou ne.',
            english: 'What, really? Since ingredient costs have been soaring, they must have had no choice but to choose between raising prices or closing.'
          },
          {
            speaker: 'Aoi',
            japanese: 'ビルの老朽化で、立ち退きを余儀なくされたという話も聞きました。',
            romaji: 'Biru no roukyuuka de, tachinoki o yoginaku sareta to iu hanashi mo kikimashita.',
            english: 'I also heard that due to the aging of the building, they were forced to vacate.'
          },
          {
            speaker: 'Kenji',
            japanese: 'そうだったのか。あそこの焼きたてのクロワッサンを思い出すと、寂しさを感じずにはいられないな。',
            romaji: 'Sou datta no ka. Asoko no yakitate no kurowassan o omoidasu to, sabishisa o kanjizu niwa irarenai na.',
            english: 'So that was it. Whenever I remember their freshly baked croissants, I can\'t help feeling sad.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Classical Negative Sentence',
        instructions: 'Put the tiles in order to form a grammatically sound N1 sentence.',
        exercises: [
          {
            englishPrompt: 'Given the current situation, we have no choice but to postpone the project.',
            tiles: ['現在の状況を考えると、', '延期せざるを', 'プロジェクトを', '得ない。'],
            correctSentence: '現在の状況を考えると、プロジェクトを延期せざるを得ない。',
            romaji: 'Genzai no joukyou o kangaeru to, purojekuto o enki sezaru o enai.',
            explanation: '延期する conjugates to 延期せ + ざるを得ない.'
          },
          {
            englishPrompt: 'Due to the earthquake, many residents were forced to evacuate.',
            tiles: ['多くの住民が', '避難を', '地震により、', '余儀なくされた。'],
            correctSentence: '地震により、多くの住民が避難を余儀なくされた。',
            romaji: 'Jishin ni yori, ooku no juumin ga hinan o yoginaku sareta.',
            explanation: 'Noun 避難 + を余儀なくされた expresses being forced by the earthquake.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'How does する conjugate before ざるを得ない?',
        audioText: '中止せざるを得ない',
        options: [
          { label: 'せざるを得ない', sublabel: 'Classical negative stem せ', isCorrect: true },
          { label: 'しざるを得ない', sublabel: 'Incorrect stem', isCorrect: false },
          { label: 'するざるを得ない', sublabel: 'Incorrect dictionary form', isCorrect: false }
        ],
        gentleTip: 'する always uses its classical stem せ before both ざるを得ない and ずにはいられない.'
      },
      {
        prompt: 'Which pattern attaches ONLY to a noun (like 変更 or 中止)?',
        audioText: '予定の変更を余儀なくされた。',
        options: [
          { label: '〜を余儀なくされる', sublabel: 'Noun + を余儀なくされる', isCorrect: true },
          { label: '〜ざるを得ない', sublabel: 'Verb ない-stem', isCorrect: false },
          { label: '〜ずにはいられない', sublabel: 'Verb ない-stem', isCorrect: false }
        ],
        gentleTip: 'Notice the を particle right before 余儀なくされる—it requires a noun object!'
      },
      {
        prompt: 'Which expression best fits "Whenever I hear that song, I can\'t help smiling"?',
        audioText: 'その曲を聴くと、微笑まずにはいられない。',
        options: [
          { label: '微笑まずにはいられない', sublabel: 'Natural emotional urge', isCorrect: true },
          { label: '微笑まざるを得ない', sublabel: 'Sounds like a reluctant business decision', isCorrect: false },
          { label: '微笑むを余儀なくされる', sublabel: 'Ungrammatical and unnatural', isCorrect: false }
        ],
        gentleTip: 'Warm, spontaneous feelings belong to 〜ずにはいられない.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 329: Deep Dive: Heartfelt Emotion & Root Causes
  // =========================================================================
  {
    id: 'ch-329',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 329,
    title: 'Deep Dive: Heartfelt Emotion & Root Causes',
    subtitle: 'Expressing deep conviction and passion with 〜にほかならない, 〜てやまない, 〜を禁じ得ない, and 〜ばこそ.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Speaking from the Heart in Elevated Japanese',
        body: [
          'Some Japanese grammar patterns are built for cold logic, like legal contracts and train schedules. Others are built for the human heart—for moments when a speaker wants to express deep gratitude, aching sympathy, fierce pride, or an unshakable truth. In this chapter, we explore four of the most expressive N1 patterns in the language: 〜にほかならない, 〜てやまない, 〜を禁じ得ない, and 〜ばこそ.',
          'Let us begin with 〜にほかならない ("it is nothing other than..."). Break it down piece by piece: ほか (other/outside) + ならない (does not become). Literally, "it becomes nothing other than X." When a speaker says, "Her success is nothing other than the result of daily effort (彼女の成功は、毎日の努力の結果にほかならない)," they are sweeping away every other possible excuse and pointing a bright spotlight at the one true root cause. Notice how authoritative and persuasive it sounds in speeches and editorials.',
          'Next is 〜てやまない ("never cease to..." / "deeply wish or hope"). The verb やむ (止む) means "to stop" or "to cease," like rain stopping (雨がやむ). So 〜てやまない literally means "doing X and never stopping." You cannot use it for everyday actions like eating or walking; it is reserved for noble, heartfelt emotions and wishes directed toward someone or something—such as 願ってやまない (earnestly hope), 尊敬してやまない (deeply respect), and 愛してやまない (deeply love). When a professor ends a graduation speech with 皆さんのご活躍を願ってやみません ("I never cease to wish for your success"), it carries genuine warmth and dignity.',
          'Then we have 〜を禁じ得ない ("cannot suppress / cannot help feeling [an emotion]"). Here, 禁じる means "to forbid or hold back," and 得ない (えない) means "cannot." Like 〜を余儀なくされる, it attaches ONLY to nouns—specifically emotion nouns like 驚き (surprise), 怒り (anger), 涙 (tears), or 同情 (sympathy). Saying 驚きを禁じ得ない means "I cannot hold back my surprise." It is more formal and literary than ずにはいられない, making it a staple of newspaper commentary and formal criticism.',
          'Finally, meet 〜ばこそ ("precisely because..."). In classical and literary Japanese, adding こそ right after the conditional ば-form highlights ONE reason above all others: 愛すればこそ厳しく叱るのだ ("It is precisely because I love you that I scold you strictly"). On the N1 exam, 〜ばこそ almost always pairs with a result that might seem surprising or harsh at first glance, revealing the deep love or pure motive underneath.'
        ],
        comparison: {
          leftLabel: '〜てやまない (Ongoing noble wish/admiration)',
          leftText: '世界が平和であることを心から願ってやまない。\n(I earnestly and ceaselessly wish for the world to be at peace.)',
          rightLabel: '〜を禁じ得ない (Inability to suppress a sudden feeling)',
          rightText: 'その無責任な発言には、怒りを禁じ得ない。\n(At that irresponsible remark, I cannot suppress my anger.)'
        },
        takeaway: 'にほかならない = "is nothing other than" (sole root cause); てやまない = "never cease to" (wishes/respect/love); を禁じ得ない = "cannot suppress [Emotion Noun]"; ばこそ = "precisely because" (deep motive).'
      },
      {
        kind: 'items',
        heading: 'Four High-Impact N1 Emotion & Conviction Patterns',
        intro: 'Notice the specific verbs and nouns that naturally pair with each expression.',
        itemType: 'vocab',
        items: [
          {
            id: 'c329-1',
            japanese: '〜にほかならない',
            romaji: '~ ni hoka naranai',
            english: 'is nothing other than...; is precisely because...',
            whyAndHow: 'Attaches to Nouns or 〜からにほかならない (precisely because...). Sweeps away alternatives to emphasize the true cause.',
            audioText: 'この成功は、チーム全員の協力の賜物にほかならない。'
          },
          {
            id: 'c329-2',
            japanese: '〜てやまない',
            romaji: '~ te yamanai',
            english: 'never cease to...; deeply wish/admire/love',
            whyAndHow: 'Attaches to て-form of emotion/wish verbs: 願ってやまない, 期待してやまない, 尊敬してやまない, 愛してやまない.',
            audioText: '一日も早い復興を願ってやみません。'
          },
          {
            id: 'c329-3',
            japanese: '〜を禁じ得ない',
            romaji: '~ o kinji enai',
            english: 'cannot help feeling...; cannot suppress (emotion)',
            whyAndHow: 'Attaches to emotion Nouns: 驚きを禁じ得ない, 怒りを禁じ得ない, 涙を禁じ得ない, 同情を禁じ得ない.',
            audioText: '被害者の話を聞き、同情を禁じ得なかった。'
          },
          {
            id: 'c329-4',
            japanese: '〜ばこそ',
            romaji: '~ ba koso',
            english: 'precisely because...; only because...',
            whyAndHow: 'Attaches to Verb ば-form (思えばこそ) or i-adj ければこそ or Noun/na-adj であればこそ. Often ends with 〜のだ.',
            audioText: 'あなたの将来を思えばこそ、厳しいことも言うのです。'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Precision Pairing: Matching Verbs & Nouns',
        formula: '[Emotion Verb て-form] + やまない   |   [Emotion Noun] + を禁じ得ない   |   [Verb ば-form] + こそ',
        formulaMeaning: 'Building elevated expressions of conviction and feeling',
        whyItWorks: 'Notice how 〜てやまない prefers positive, enduring feelings (wishing, respecting, loving), whereas 〜を禁じ得ない frequently appears with sharp reactions like shock, anger, or sympathy.',
        examples: [
          {
            japanese: '彼が選ばれたのは、実力が認められたからにほかならない。',
            romaji: 'Kare ga erabareta no wa, jitsuryoku ga mitomerareta kara ni hoka naranai.',
            english: 'The reason he was chosen is nothing other than that his ability was recognized.',
            breakdown: '認められたから (because it was recognized) + にほかならない'
          },
          {
            japanese: '多くの人々に愛されてやまない名作だ。',
            romaji: 'Ooku no hitobito ni aisarete yamanai meisaku da.',
            english: 'It is a masterpiece that is ceaselessly loved by many people.',
            breakdown: '愛されて (passive て-form of 愛する) + やまない'
          },
          {
            japanese: 'その事件の残酷さには、驚きと悲しみを禁じ得ない。',
            romaji: 'Sono jiken no zankokusa niwa, odoroki to kanashimi o kinji enai.',
            english: 'At the cruelty of that incident, I cannot suppress my shock and sorrow.',
            breakdown: '驚きと悲しみ (emotion nouns) + を禁じ得ない'
          },
          {
            japanese: '健康であればこそ、毎日を楽しめるのだ。',
            romaji: 'Kenkou de areba koso, mainichi o tanoshimeru no da.',
            english: 'It is precisely because we are healthy that we can enjoy each day.',
            breakdown: '健康であれば (na-adj + であれば) + こそ'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'The Japanese Art of Tough Love: 〜ばこそ',
        tipTitle: 'Understanding 親心 (Parental Heart) in Literature',
        body: [
          'In Japanese dramas, novels, and speeches, 〜ばこそ often appears in emotional scenes between parents and children, or mentors and students. If a teacher pushes a student hard, or a parent refuses to spoil a child, they might explain: 期待していればこそ、妥協しないのだ ("It is precisely because I have high expectations for you that I won\'t compromise").',
          'This reflects a classic cultural value: true care is not always soft on the surface. By using 〜ばこそ, the speaker frames strictness as proof of deep affection or commitment.'
        ],
        commonMistake: {
          wrong: '私は毎日コーヒーを飲んでやまない。',
          right: '私はコーヒーを愛してやまない。',
          why: '〜てやまない cannot be used for physical habits like drinking or eating! It only pairs with deep, ongoing emotional verbs like 愛する (love), 願う (wish), or 尊敬する (respect).'
        }
      },
      {
        kind: 'reading',
        heading: 'Editorial Excerpt: A Tribute to Local Volunteers',
        title: '地域を支える静かな力',
        paragraphs: [
          {
            japanese: '災害が発生した際、真っ先に駆けつけるのは地元のボランティアの方々である。彼らが危険を顧みず行動できるのは、ふるさとを愛してやまない強い思いがあるからにほかならない。',
            romaji: 'Saigai ga hassei shita sai, massaki ni kaketsukeru no wa jimoto no borantia no katagata de aru. Karera ga kiken o kaerimizu koudou dekiru no wa, furusato o aishite yamanai tsuyoi omoi ga aru kara ni hoka naranai.',
            english: 'When a disaster strikes, the very first people to rush to the scene are local volunteers. That they can act without regard for danger is nothing other than because they hold a strong feeling of ceaseless love for their hometown.'
          },
          {
            japanese: '一方で、支援体制の不備によって現場が混乱している現状には、疑問を禁じ得ない。現場の善意に頼ればこそ、行政も迅速に仕組みを整えるべきではないだろうか。',
            romaji: 'Ippou de, shien taisei no fubi ni yotte genba ga konran shite iru genjou niwa, gimon o kinji enai. Genba no zen\'i ni tayoreba koso, gyousei mo jinsoku ni shikumi o totonoeru beki dewa nai darou ka.',
            english: 'On the other hand, at the current situation where the front line is in confusion due to inadequate support systems, one cannot suppress doubts. Precisely because we rely on the goodwill of those on the ground, shouldn\'t the government also swiftly put proper systems in place?'
          }
        ],
        questions: [
          {
            question: 'According to the author, what is the sole root cause of the volunteers\' courageous action?',
            options: [
              'Their deep, ceaseless love for their hometown (ふるさとを愛してやまない強い思い).',
              'Orders from the local government.',
              'Financial rewards.'
            ],
            answer: 'Their deep, ceaseless love for their hometown (ふるさとを愛してやまない強い思い).'
          },
          {
            question: 'What does 疑問を禁じ得ない express in the second paragraph?',
            options: [
              'The author cannot help feeling serious doubts about the current support system.',
              'The author has no questions at all.',
              'The author is praising the government\'s speed.'
            ],
            answer: 'The author cannot help feeling serious doubts about the current support system.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Select the Heartfelt N1 Expression',
        instructions: 'Choose the pattern that best matches the grammar and emotional tone of each sentence.',
        exercises: [
          {
            prompt: 'Complete the formal graduation wish ("I earnestly hope for your health and success").',
            sentenceWithBlank: '皆様の今後のご健康とご活躍を心より願っ（　　）。',
            options: ['てやみません', 'を禁じ得ません', 'にほかなりません', 'ばこそです'],
            answer: 'てやみません',
            explanation: '願う (to wish) + てやみません = "never cease to wish."'
          },
          {
            prompt: 'Complete the sentence with an emotion noun ("cannot suppress my shock").',
            sentenceWithBlank: '突然の訃報に接し、驚き（　　）。',
            options: ['を禁じ得ない', 'てやまない', 'にほかならない', 'ばこそだ'],
            answer: 'を禁じ得ない',
            explanation: '驚き is an emotion noun, which pairs directly with 〜を禁じ得ない.'
          },
          {
            prompt: 'Complete the sentence highlighting the single true cause.',
            sentenceWithBlank: 'この計画が失敗したのは、準備不足（　　）。',
            options: ['にほかならない', 'てやまない', 'を禁じ得ない', 'ばこそ'],
            answer: 'にほかならない',
            explanation: '準備不足 (lack of preparation) is a noun identifying the sole cause, so 〜にほかならない fits perfectly.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which pattern attaches to emotion nouns like 怒り, 驚き, and 同情?',
        audioText: '怒りを禁じ得ない',
        options: [
          { label: '〜を禁じ得ない', sublabel: 'Cannot suppress [Emotion]', isCorrect: true },
          { label: '〜てやまない', sublabel: 'Requires a verb て-form', isCorrect: false },
          { label: '〜ばこそ', sublabel: 'Requires a ば-conditional', isCorrect: false }
        ],
        gentleTip: 'Notice the を particle—it always takes an emotion noun right before 禁じ得ない.'
      },
      {
        prompt: 'What does 〜にほかならない mean?',
        audioText: '努力の結果にほかならない',
        options: [
          { label: 'It is nothing other than... (the sole true cause)', sublabel: 'Strong focus on root cause', isCorrect: true },
          { label: 'It is impossible to do...', sublabel: 'That would be わけがない', isCorrect: false },
          { label: 'It is forced by circumstances...', sublabel: 'That would be 余儀なくされる', isCorrect: false }
        ],
        gentleTip: 'ほか (other) + ならない (does not become) = "nothing other than!"'
      },
      {
        prompt: 'Which sentence uses 〜てやまない correctly?',
        audioText: '平和を願ってやまない。',
        options: [
          { label: '世界の平和を願ってやまない。', sublabel: 'Deep, ongoing wish', isCorrect: true },
          { label: '毎朝パンを食べてやまない。', sublabel: 'Physical habit (incorrect)', isCorrect: false },
          { label: '昨日駅へ行ってやまない。', sublabel: 'One-time action (incorrect)', isCorrect: false }
        ],
        gentleTip: '〜てやまない is reserved for noble feelings like wishing, loving, or respecting.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 330: Deep Dive: Standards, Evaluations & Limits
  // =========================================================================
  {
    id: 'ch-330',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 330,
    title: 'Deep Dive: Standards, Evaluations & Limits',
    subtitle: 'Weighing expectations and extremes with 〜にしては, 〜にしても, 〜のわりに, 〜極まりない, and 〜に足る.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'How Japanese Measures Reality Against Expectations',
        body: [
          'Every time we evaluate something—whether a restaurant is cheap for its quality, a child is mature for their age, or a remark is rude beyond belief—we are holding reality up against an invisible ruler. Advanced Japanese gives you five sharp tools for this exact job: 〜にしては, 〜にしても, 〜のわりに, 〜極まりない, and 〜に足る. Even though the first three all translate loosely as "for..." or "even considering...," they measure against completely different rulers!',
          'First, let us compare 〜にしては and 〜のわりに. Imagine you have a friend who started learning Japanese only three months ago, yet speaks smoothly. If you say 3ヶ月にしては上手だ ("For 3 months, she\'s great!"), 〜にしては locks onto an objective category or benchmark—her age, her 3-month study period, or her status as a beginner—and expresses genuine surprise that reality beats (or falls short of) that benchmark. Meanwhile, 〜のわりに ("considering..." / "for...") compares a general quality or cost-performance ratio: この店は安いわりに美味しい ("Considering how cheap this shop is, it\'s delicious"). Notice that 〜のわりに feels like a personal weighing of pros and cons, and it cannot be used for a specific named status like "for a beginner" as naturally as 〜にしては.',
          'Now add 〜にしても ("even if / even granting that..."). While 〜にしては is surprised by a mismatch, 〜にしても accepts a fact as a concession and says "even so, there is a limit!" For example: 冗談にしても、言いすぎだ ("Even if it was a joke, you went too far!"). You can also use 〜にしても〜にしても to mean "whether A or B": 行くにしても行かないにしても、早めに連絡してください ("Whether you go or not, please contact me early").',
          'Next, when something crosses the ruler completely and hits the absolute extreme, N1 Japanese brings out 〜極まりない (きわまりない, "extremely / utterly beyond bounds"). The kanji 極 means "extreme pole," and まりない means "without limit." Attached directly to a な-adjective stem (without な!), it expresses intense emotional judgment—usually negative, like 失礼極まりない (utterly rude) or 危険極まりない (extremely dangerous), though occasionally positive like 痛快極まりない (utterly thrilling).',
          'Finally, when you want to say something reaches a high enough standard to be worthy of respect, trust, or attention, use 〜に足る (にたる, "worthy of / enough to..."). Rooted in the verb 足りる (to be sufficient), it attaches to nouns or dictionary verbs: 信頼に足る人物 ("a person worthy of trust") or 驚くに足りない ("not worth being surprised about"). Mastering these five patterns lets you praise, critique, and weigh standards with pinpoint accuracy.'
        ],
        comparison: {
          leftLabel: '〜にしては (Objective category/benchmark)',
          leftText: '小学生にしては、とても難しい漢字を知っている。\n(For an elementary schooler, he knows very difficult kanji.)',
          rightLabel: '〜にしても (Concession: "Even granting that...")',
          rightText: '小学生にしても、それくらいのマナーは守るべきだ。\n(Even for an elementary schooler, one ought to follow manners like that.)'
        },
        takeaway: 'にしては = surprising for a specific category; のわりに = good/bad considering the cost/effort; にしても = "even granting X, still..."; 極まりない = "utterly [na-adj]"; に足る = "worthy of / sufficient to".'
      },
      {
        kind: 'items',
        heading: 'Five Standard & Evaluation Patterns',
        intro: 'Check what attaches before each pattern—especially the bare な-adj stem before 極まりない.',
        itemType: 'vocab',
        items: [
          {
            id: 'c330-1',
            japanese: '〜にしては',
            romaji: '~ ni shite wa',
            english: 'for...; considering (a specific status/benchmark)',
            whyAndHow: 'Attaches to Nouns or plain verbs/adj. Highlights surprise when reality doesn\'t match a clear benchmark (age, role, time).',
            audioText: '初めてにしては、とても上手にできましたね。'
          },
          {
            id: 'c330-2',
            japanese: '〜にしても',
            romaji: '~ ni shite mo',
            english: 'even if; even granting that...; whether A or B',
            whyAndHow: 'Concedes a point ("even if you\'re busy...") before criticizing or stating a requirement. Often paired with あまりに〜.',
            audioText: '忙しいにしても、返事くらいはできるはずだ。'
          },
          {
            id: 'c330-3',
            japanese: '〜のわりに（は）',
            romaji: '~ no wari ni (wa)',
            english: 'for...; considering (cost, effort, size)',
            whyAndHow: 'Compares proportional expectation vs. reality (e.g., cheap price vs. high quality, little study vs. good score).',
            audioText: 'この部屋は、駅に近いわりに家賃が安い。'
          },
          {
            id: 'c330-4',
            japanese: '〜極まりない',
            romaji: '~ kiwamarinai',
            english: 'extremely; utterly; beyond bounds',
            whyAndHow: 'Attaches directly to な-adjective stem (no な!): 失礼極まりない, 危険極まりない, 不愉快極まりない.',
            audioText: '約束を無断で破るなんて、無責任極まりない。'
          },
          {
            id: 'c330-5',
            japanese: '〜に足る ／ 〜に足りない',
            romaji: '~ ni taru / ~ ni tarinai',
            english: 'worthy of...; enough to... / not worth...',
            whyAndHow: 'Attaches to Nouns (信頼に足る) or Dictionary Verbs (取るに足りない = trivial, 驚くに足りない = not worth surprise).',
            audioText: '彼は心から信頼に足るパートナーだ。'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Attachment & Nuance Check',
        formula: '[na-Adj stem] + 極まりない   |   [Noun / Dict Verb] + に足る   |   [Noun] + にしては / にしても',
        formulaMeaning: 'Precision grammar connections for evaluations',
        whyItWorks: 'Notice that 極まりない NEVER takes な or だ before it (say 残念極まりない, never 残念な極まりない). And 〜に足る frequently acts as a noun modifier: 信頼に足る人 (a trustworthy person).',
        examples: [
          {
            japanese: '冬にしては、今日はずいぶん暖かいですね。',
            romaji: 'Fuyu ni shite wa, kyou wa zuibun atatakai desu ne.',
            english: 'For winter, today is remarkably warm, isn\'t it?',
            breakdown: '冬 (benchmark season) + にしては'
          },
          {
            japanese: '冗談にしても、言っていいことと悪いことがある。',
            romaji: 'Joudan ni shite mo, itte ii koto to warui koto ga aru.',
            english: 'Even if it was a joke, there are things you may say and things you shouldn\'t.',
            breakdown: '冗談 (conceded point) + にしても'
          },
          {
            japanese: 'あんな暗い道で無灯火で走るなんて、危険極まりない。',
            romaji: 'Anna kurai michi de mutouka de hashiru nante, kiken kiwamarinai.',
            english: 'Riding without lights on such a dark road is utterly dangerous.',
            breakdown: '危険 (na-adj stem) + 極まりない'
          },
          {
            japanese: 'そんな小さなミスは、取るに足りないことだ。',
            romaji: 'Sonna chiisana misu wa, toru ni tarinai koto da.',
            english: 'Such a tiny mistake is something not even worth worrying about (trivial).',
            breakdown: '取る (dict verb) + に足りない (idiom: trivial)'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'The Famous Idiom 取るに足りない ("Not Worth Picking Up")',
        tipTitle: 'How Japanese Evaluates What Matters',
        body: [
          'One of the most useful expressions in N1 reading passages is 取るに足りない ("trivial / beneath notice"). Literally, it means "not even sufficient to pick up in your hand." When an essayist wants to dismiss a minor flaw or rumor and focus on the bigger picture, they will write それは取るに足りない問題だ ("That is a trivial issue").',
          'Conversely, when praising someone\'s character in a formal recommendation letter, 信頼に足る人物 ("a person worthy of trust") is one of the highest compliments you can pay.'
        ],
        commonMistake: {
          wrong: '彼の態度は失礼な極まりない。',
          right: '彼の態度は失礼極まりない。',
          why: 'Never put な before 極まりない! It attaches directly to the bare な-adjective stem: 失礼極まりない, 不便極まりない, 残念極まりない.'
        }
      },
      {
        kind: 'workbook_fill',
        heading: 'Choose the Right Evaluation Pattern',
        instructions: 'Decide whether the sentence expresses surprise at a benchmark, a concession, an extreme, or worthiness.',
        exercises: [
          {
            prompt: 'Express extreme frustration at an utterly irresponsible excuse.',
            sentenceWithBlank: '遅刻した理由を他人のせいにするとは、無責任（　　）。',
            options: ['極まりない', 'にしては', 'に足る', 'のわりに'],
            answer: '極まりない',
            explanation: '無責任 is a な-adjective stem, and the sentence expresses intense negative judgment: 無責任極まりない.'
          },
          {
            prompt: 'Concede a point ("Even if you are tired...") before saying one should still greet others.',
            sentenceWithBlank: '疲れている（　　）、挨拶くらいはきちんとするべきだ。',
            options: ['にしても', 'にしては', '極まりない', 'に足りない'],
            answer: 'にしても',
            explanation: '〜にしても concedes "Even if you are tired" while still holding up a standard ("you should still greet people properly").'
          },
          {
            prompt: 'Praise someone as worthy of respect.',
            sentenceWithBlank: '長年にわたり地域に貢献してきた彼は、尊敬（　　）人物だ。',
            options: ['に足る', '極まりない', 'にしては', 'にしても'],
            answer: 'に足る',
            explanation: '尊敬に足る人物 = "a person worthy of respect."'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Sentence Assembly: Standards & Limits',
        instructions: 'Arrange the tiles to form a natural N1 sentence.',
        exercises: [
          {
            englishPrompt: 'For a beginner, she plays the piano remarkably well.',
            tiles: ['ピアノを', '初心者にしては、', '上手に弾く。', 'とても'],
            correctSentence: '初心者にしては、とても上手にピアノを弾く。',
            romaji: 'Shoshinsha ni shite wa, totemo jouzu ni piano o hiku.',
            explanation: '初心者にしては sets the benchmark ("for a beginner"), followed by とても上手にピアノを弾く.'
          },
          {
            englishPrompt: 'He is a leader worthy of complete trust.',
            tiles: ['信頼に足る', 'リーダーだ。', '彼は', '心から'],
            correctSentence: '彼は心から信頼に足るリーダーだ。',
            romaji: 'Kare wa kokoro kara shinrai ni taru riidaa da.',
            explanation: '心から信頼に足る modifies リーダーだ.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which form is grammatically correct with 極まりない?',
        audioText: '残念極まりない',
        options: [
          { label: '残念極まりない', sublabel: 'Bare な-adj stem + 極まりない', isCorrect: true },
          { label: '残念な極まりない', sublabel: 'Extra な is incorrect', isCorrect: false },
          { label: '残念だ極まりない', sublabel: 'だ is incorrect', isCorrect: false }
        ],
        gentleTip: 'Always drop な before 極まりない: 失礼極まりない, 危険極まりない, 残念極まりない.'
      },
      {
        prompt: 'What does 取るに足りない mean?',
        audioText: '取るに足りないことだ。',
        options: [
          { label: 'Trivial; not worth worrying about', sublabel: 'Literally "not enough to pick up"', isCorrect: true },
          { label: 'Extremely dangerous', sublabel: 'That would be 危険極まりない', isCorrect: false },
          { label: 'Worthy of great respect', sublabel: 'That would be 尊敬に足る', isCorrect: false }
        ],
        gentleTip: '取るに足りない is a classic N1 idiom for something too small to matter.'
      },
      {
        prompt: 'Which pattern means "Even granting that X is true, still..."?',
        audioText: '冗談にしても、言いすぎだ。',
        options: [
          { label: '〜にしても', sublabel: 'Concession + standard', isCorrect: true },
          { label: '〜にしては', sublabel: 'Surprise at beating/missing a benchmark', isCorrect: false },
          { label: '〜に足る', sublabel: 'Worthy of', isCorrect: false }
        ],
        gentleTip: '〜にしては expresses surprise; 〜にしても concedes "even if X, there is still a limit."'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 331: Deep Dive: Sweeping Conditions & Special Occasions
  // =========================================================================
  {
    id: 'ch-331',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 331,
    title: 'Deep Dive: Sweeping Conditions & Special Occasions',
    subtitle: 'Mastering 〜とあって, 〜なくしては, 〜であれ, 〜を問わず, and 〜にかかわらず.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'From Special Events to Universal Rules Without Exceptions',
        body: [
          'In Japanese, some conditions zoom in on a rare, exciting one-time event, while others sweep across the entire room and declare "no exceptions allowed!" In this chapter, we study five powerhouse N1 patterns that handle both extremes: 〜とあって, 〜なくしては, 〜であれ, 〜を問わず, and 〜にかかわらず.',
          'Let us start with the spotlight-stealer: 〜とあって ("precisely because it is [a special occasion], naturally..."). Imagine a famous bakery holding a once-a-year half-price sale, or a beloved athlete retiring. Because the occasion is special, a huge crowd naturally gathers! That natural, predictable surge of excitement or action is what 〜とあって captures: 10年ぶりの優勝とあって、街中がお祝いムードに包まれた ("Because it was their first championship in 10 years, the whole city was wrapped in a celebratory mood"). Notice that 〜とあって is almost always used objectively about third parties or crowds—not as a personal excuse like "Because I\'m sleepy, I\'ll skip class."',
          'Next comes the dramatic negative condition 〜なくしては ("without..., it is impossible to..."). Built from ない → なくして (without doing/having) + は, it acts like a locked door: without this one essential key, the outcome cannot happen. For example: 国民の理解なくしては、改革は進まない ("Without the public\'s understanding, reform cannot move forward"). Notice how 〜なくしては almost always ends with a negative or impossible verb like できない, 成り立たない, or 語れない!',
          'Now flip from "one essential key" to "zero exceptions!" That is the job of 〜であれ, 〜を問わず, and 〜にかかわらず. 〜であれ comes from the classical command/concessive form of だ/である ("even if it be..."), and often appears in pairs like 誰であれ ("whoever it may be") or 理由が何であれ ("whatever the reason may be"). It is crisp, formal, and decisive: 誰であれ、ルールは守らなければならない ("Whoever it may be, one must follow the rules").',
          'Finally, compare 〜を問わず and 〜にかかわらず. Both attach to nouns (often contrasting pairs like 男女, 年齢, 天候, 昼夜) and mean "regardless of." The subtle difference lies in their root verbs: 問う means "to question or ask," so 〜を問わず means "we don\'t even ask about X" (e.g., 年齢を問わず応募できる = "Anyone can apply regardless of age"). Meanwhile, 関わる means "to be affected by," so 〜にかかわらず emphasizes that the result stays steady regardless of whether X is good or bad, high or low (天候にかかわらず開催する = "Held rain or shine").'
        ],
        comparison: {
          leftLabel: '〜とあって (Special occasion → natural buzz)',
          leftText: '人気歌手の最後のコンサートとあって、チケットは即完売した。\n(Because it was the popular singer\'s final concert, tickets sold out immediately.)',
          rightLabel: '〜なくしては (Essential prerequisite → impossible without)',
          rightText: '周囲の支えなくしては、ここまで来ることはできなかった。\n(Without the support of those around me, I could not have come this far.)'
        },
        takeaway: 'とあって = special occasion sparks natural outcome; なくしては = essential key + negative ending; であれ = "whoever/whatever it may be"; を問わず = "doesn\'t ask about X"; にかかわらず = "unaffected by X".'
      },
      {
        kind: 'items',
        heading: 'Five Condition & Scope Patterns',
        intro: 'Notice how なくしては demands a negative ending, while を問わず and にかかわらず pair with contrasting nouns.',
        itemType: 'vocab',
        items: [
          {
            id: 'c331-1',
            japanese: '〜とあって',
            romaji: '~ to atte',
            english: 'because it is [a special occasion/reason]',
            whyAndHow: 'Attaches to Nouns or plain clauses. Describes a natural, widespread reaction to a notable event.',
            audioText: '連休の初日とあって、高速道路は大渋滞だ。'
          },
          {
            id: 'c331-2',
            japanese: '〜なくしては',
            romaji: '~ nakushite wa',
            english: 'without... (something cannot happen)',
            whyAndHow: 'Attaches to Nouns. Almost always followed by a negative potential or impossibility: できない, 成り立たない.',
            audioText: '信頼関係なくしては、良い仕事はできない。'
          },
          {
            id: 'c331-3',
            japanese: '〜であれ（〜であれ〜であれ）',
            romaji: '~ de are',
            english: 'even if it be...; whoever/whatever it may be',
            whyAndHow: 'Attaches to Nouns or question words (誰であれ, 何であれ). Formal, firm, zero-exception tone.',
            audioText: '理由が何であれ、暴力は許されない。'
          },
          {
            id: 'c331-4',
            japanese: '〜を問わず',
            romaji: '~ o towazu',
            english: 'regardless of...; without asking about...',
            whyAndHow: 'Attaches to Nouns representing categories or pairs: 年齢を問わず, 経験を問わず, 昼夜を問わず.',
            audioText: 'この仕事は、学歴や経験の有無を問わず応募できます。'
          },
          {
            id: 'c331-5',
            japanese: '〜にかかわらず',
            romaji: '~ ni kakawarazu',
            english: 'regardless of...; whether... or not',
            whyAndHow: 'Attaches to Nouns (天候にかかわらず) or AかBか (参加するかどうか). Emphasizes that the outcome is unaffected.',
            audioText: '結果のいかんにかかわらず、全力を尽くします。'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Building Zero-Exception & Essential-Key Sentences',
        formula: '[Noun] + なくしては + [Negative/Impossible Verb]   |   [Question Word + Noun] + であれ + [Rule/Principle]',
        formulaMeaning: 'Structuring N1 conditional logic',
        whyItWorks: 'In 〜なくしては, check the end of the sentence: if it is positive ("everything goes well"), なくしては does not fit! It requires a negative result ("cannot succeed," "cannot exist").',
        examples: [
          {
            japanese: '週末のセールとあって、デパートは朝から賑わっていた。',
            romaji: 'Shuumatsu no seeru to atte, depaato wa asa kara nigiwatte ita.',
            english: 'Because it was a weekend sale, the department store was bustling from morning.',
            breakdown: '週末のセール (special event) + とあって'
          },
          {
            japanese: '十分な睡眠なくしては、高い集中力は保てない。',
            romaji: 'Juubun na suimin nakushite wa, takai shuuchuuryoku wa tamotenai.',
            english: 'Without sufficient sleep, high concentration cannot be maintained.',
            breakdown: '十分な睡眠 (essential key) + なくしては + 保てない (negative)'
          },
          {
            japanese: 'たとえ社長であれ、規則違反は見逃せない。',
            romaji: 'Tatoe shachou de are, kisoku ihan wa minogasenai.',
            english: 'Even if it be the company president, a rule violation cannot be overlooked.',
            breakdown: 'たとえ社長 + であれ'
          },
          {
            japanese: '性別を問わず、すべての社員に平等な機会が与えられる。',
            romaji: 'Seibetsu o towazu, subete no shain ni byoudou na kikai ga ataerareru.',
            english: 'Regardless of gender, equal opportunity is given to all employees.',
            breakdown: '性別 (category noun) + を問わず'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Job Ads & Public Signs: Where 〜を問わず Lives',
        tipTitle: 'Spotting 〜を問わず in Real-World Japan',
        body: [
          'If you ever browse Japanese job listings or community flyers, you will spot 〜を問わず everywhere: 年齢・性別を問わず ("regardless of age or gender"), 国籍を問わず ("regardless of nationality"), or 昼夜を問わず ("day and night / around the clock"). It is crisp, polite, and welcoming.',
          'Meanwhile, 〜とあって is a favorite of TV news reporters standing outside a crowded ramen shop or train station on New Year\'s Eve: 帰省ラッシュのピークとあって、駅は多くの人で混雑しています ("Because it is the peak of the homecoming rush, the station is packed with people").'
        ],
        commonMistake: {
          wrong: '自分の努力なくしては、合格できた。',
          right: '自分の努力なくしては、合格できなかった。',
          why: '〜なくしては means "without X, Y CANNOT happen," so the final verb must be negative or express impossibility.'
        }
      },
      {
        kind: 'dialogue',
        heading: 'Planning a Charity Marathon',
        setting: 'Event organizers Mari and Daiki discuss logistics for Sunday\'s charity run.',
        lines: [
          {
            speaker: 'Mari',
            japanese: '10周年記念大会とあって、今年は例年以上の申し込みがありましたね。',
            romaji: 'Jisshuunen kinen taikai to atte, kotoshi wa reinen ijou no moushikomi ga arimashita ne.',
            english: 'Because it\'s the 10th anniversary event, we\'ve had more applications than usual this year.'
          },
          {
            speaker: 'Daiki',
            japanese: 'ええ。市民ボランティアの協力なくしては、これほどの規模では開催できませんでした。',
            romaji: 'Ee. Shimin borantia no kyouryoku nakushite wa, kore hodo no kibo dewa kaisai dekimasen deshita.',
            english: 'Yes. Without the cooperation of citizen volunteers, we couldn\'t have held it on this scale.'
          },
          {
            speaker: 'Mari',
            japanese: 'プロであれアマチュアであれ、走る人全員が安全に楽しめるようにしたいですね。',
            romaji: 'Puro de are amachua de are, hashiru hito zen\'in ga anzen ni tanoshimeru you ni shitai desu ne.',
            english: 'Whether pro or amateur, we want everyone running to be able to enjoy it safely.'
          },
          {
            speaker: 'Daiki',
            japanese: 'そうですね。天候にかかわらず、給水所のスタッフは朝6時に集合することになっています。',
            romaji: 'Sou desu ne. Tenkou ni kakawarazu, kyuusuijo no sutaffu wa asa rokuji ni shuugou suru koto ni natte imasu.',
            english: 'Right. Regardless of the weather, the water station staff are scheduled to gather at 6 a.m.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Pick the Sweeping Condition',
        instructions: 'Read the sentence ending and context to choose the right connector.',
        exercises: [
          {
            prompt: 'Complete the sentence with a negative ending ("without teamwork, victory is impossible").',
            sentenceWithBlank: 'チームワーク（　　）、この大会での優勝はあり得ない。',
            options: ['なくしては', 'とあって', 'を問わず', 'であれ'],
            answer: 'なくしては',
            explanation: 'あり得ない (impossible) is a negative outcome requiring an essential prerequisite: 〜なくしては.'
          },
          {
            prompt: 'Complete the news-style sentence about a famous sakura spot.',
            sentenceWithBlank: '満開の桜が見頃（　　）、公園は花見客でいっぱいだった。',
            options: ['とあって', 'なくしては', 'にかかわらず', 'を問わず'],
            answer: 'とあって',
            explanation: 'The cherry blossoms being in full bloom is a special occasion naturally drawing crowds: 〜とあって.'
          },
          {
            prompt: 'Complete the zero-exception rule ("Whoever it is...").',
            sentenceWithBlank: '誰（　　）、許可なくこの部屋に入ることはできない。',
            options: ['であれ', 'とあって', 'なくしては', 'にかかわらず'],
            answer: 'であれ',
            explanation: 'Question word 誰 + であれ = "whoever it may be."'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What kind of ending MUST follow 〜なくしては?',
        audioText: '協力なくしては成功できない。',
        options: [
          { label: 'A negative or impossibility verb (できない, 成り立たない)', sublabel: '"Without X, Y cannot happen"', isCorrect: true },
          { label: 'A joyful celebration verb', sublabel: 'That fits とあって', isCorrect: false },
          { label: 'An invitation like 〜ましょう', sublabel: 'Does not fit なくしては', isCorrect: false }
        ],
        gentleTip: '〜なくしては sets up a barrier: "Without this key, the door won\'t open."'
      },
      {
        prompt: 'When is 〜とあって most natural?',
        audioText: '人気映画の公開初日とあって、映画館は満員だった。',
        options: [
          { label: 'When a special occasion naturally causes a big reaction', sublabel: 'Opening day, holiday, championship', isCorrect: true },
          { label: 'When making a casual personal excuse', sublabel: 'Too formal/objective for personal excuses', isCorrect: false },
          { label: 'When listing two opposite choices', sublabel: 'That fits であれ or にかかわらず', isCorrect: false }
        ],
        gentleTip: 'Think of 〜とあって as a reporter explaining why a crowd or buzz happened.'
      },
      {
        prompt: 'Which expression is standard on job ads for "regardless of age or experience"?',
        audioText: '年齢・経験を問わず',
        options: [
          { label: '年齢・経験を問わず', sublabel: 'Category + を問わず', isCorrect: true },
          { label: '年齢・経験とあって', sublabel: 'Wrong meaning', isCorrect: false },
          { label: '年齢・経験なくしては', sublabel: 'Means "impossible without age/experience"', isCorrect: false }
        ],
        gentleTip: '〜を問わず literally means "without asking about [category]."'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 332: Deep Dive: Subtle Suffixes & Nuance Builders
  // =========================================================================
  {
    id: 'ch-332',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 332,
    title: 'Deep Dive: Subtle Suffixes & Nuance Builders',
    subtitle: 'Adding vivid color and attitude to words with 〜っぽい, 〜めく, 〜ぶる, 〜がち, 〜気味, and 〜だらけ.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Tiny Suffixes That Paint an Entire Personality or Mood',
        body: [
          'If grammar connectors are the steel beams of a Japanese sentence, suffixes are the paint, lighting, and facial expressions. A single two-syllable suffix snapped onto the end of a noun, adjective, or verb stem can tell your listener whether someone is genuinely shy or just pretending, whether a room is slightly dusty or buried in trash, or whether autumn has quietly arrived in the evening breeze. In this chapter, we unpack six wonderfully expressive suffixes: 〜っぽい, 〜めく, 〜ぶる, 〜がち, 〜気味 (ぎみ), and 〜だらけ.',
          'First, let us compare 〜っぽい and 〜めく, both of which mean "having the quality or feel of..." 〜っぽい is energetic, casual, and often carries a slightly critical or vivid sensory edge. Snapped onto a noun like 子供 (child) or 水 (water), 子供っぽい means "childish" and 水っぽい means "watery." Snapped onto a verb ます-stem like 忘れる or 怒る, 忘れっぽい means "forgetful" and 怒りっぽい means "short-tempered." By contrast, 〜めく is poetic, literary, and gentle—it describes a subtle shift in atmosphere or season: 春めく ("to take on a hint of spring") or 謎めく ("to seem mysterious"). Notice that 〜めく turns a noun into a full verb!',
          'Next, meet the cheeky actor of the group: 〜ぶる ("to act like / put on airs of"). Rooted in the classical verb 振る (to behave or pose), 〜ぶる attaches to nouns or adjectives to show that someone is pretending to be something they are not—or trying too hard to look impressive. 偉ぶる (えらぶる) means "to act high and mighty," 上品ぶる means "to put on refined airs," and 先輩ぶる means "to act like a big-shot senior." Because it exposes a gap between appearance and reality, 〜ぶる almost always carries a wry or critical smile.',
          'Now compare two suffixes of "tendency": 〜がち and 〜気味 (ぎみ). Both point toward something undesirable, yet on different timelines. 〜がち ("prone to / tends to happen repeatedly") describes a chronic habit or recurring pattern over time, attaching to nouns or verb ます-stems: 遅れがち (prone to being late), 病気がち (sickly), 曇りがち (often cloudy). Meanwhile, 〜気味 ("a touch of / slightly leaning toward right now") describes a temporary, current physical or situational symptom: 風邪気味 (a touch of a cold), 疲れ気味 (a bit tired), 遅れ気味 (running slightly behind today).',
          'Finally, when something is completely covered or riddled with things you do NOT want, use 〜だらけ ("covered in / full of"). Attaching strictly to nouns, 〜だらけ paints an overwhelming visual mess: 間違いだらけ (full of mistakes), 泥だらけ (covered in mud), 借金だらけ (up to one\'s neck in debt). Never use 〜だらけ for nice things like flowers or smiles—for positive abundance, Japanese uses 〜いっぱい or 〜あふれる!'
        ],
        comparison: {
          leftLabel: '〜がち (Chronic, repeated tendency)',
          leftText: '冬は運動不足になりがちだ。\n(In winter, one tends to become chronically short on exercise.)',
          rightLabel: '〜気味 (Slight, temporary symptom right now)',
          rightText: '最近ちょっと運動不足気味なので、歩こうと思う。\n(I\'ve been a bit short on exercise lately, so I think I\'ll walk.)'
        },
        takeaway: 'っぽい = "-ish / prone to"; めく = poetic "takes on a hint of" (verb); ぶる = "acts like / puts on airs"; がち = chronic tendency; 気味 = slight current symptom; だらけ = covered in (negative) mess.'
      },
      {
        kind: 'items',
        heading: 'Six Nuance-Building Suffixes',
        intro: 'Pay attention to what part of speech each suffix creates (i-adjective, na-adjective, or verb)!',
        itemType: 'vocab',
        items: [
          {
            id: 'c332-1',
            japanese: '〜っぽい',
            romaji: '~ ppoi',
            english: '-ish; -like; prone to (becomes an i-adjective)',
            whyAndHow: 'Attaches to Nouns (子供っぽい), Verb ます-stems (忘れっぽい), or i-adj stems (安っぽい = cheap-looking). Conjugates like an i-adjective.',
            audioText: '彼はいつも怒りっぽくて、少し怖い。'
          },
          {
            id: 'c332-2',
            japanese: '〜めく',
            romaji: '~ meku',
            english: 'to seem like; to take on an air of (becomes a u-verb)',
            whyAndHow: 'Attaches to Nouns: 春めく (springlike), 皮肉めく (ironic), 謎めく (mysterious). Literary and atmospheric.',
            audioText: '風が少し春めいてきましたね。'
          },
          {
            id: 'c332-3',
            japanese: '〜ぶる',
            romaji: '~ buru',
            english: 'to act like; to put on airs (becomes a u-verb)',
            whyAndHow: 'Attaches to Nouns (学者ぶる) or adj stems (偉ぶる, いい子ぶる). Critical nuance of faking or exaggerating.',
            audioText: '彼はいつも先輩ぶって偉そうだ。'
          },
          {
            id: 'c332-4',
            japanese: '〜がち',
            romaji: '~ gachi',
            english: 'apt to; prone to; tends to (becomes a na-adjective)',
            whyAndHow: 'Attaches to Nouns (留守がち) or Verb ます-stems (忘れがち). Chronic or recurring negative tendency.',
            audioText: '一人暮らしだと、食事が偏りがちになる。'
          },
          {
            id: 'c332-5',
            japanese: '〜気味（ぎみ）',
            romaji: '~ gimi',
            english: 'a touch of; slightly (becomes a na-adjective)',
            whyAndHow: 'Attaches to Nouns (風邪気味) or Verb ます-stems (太り気味). Temporary, current state or symptom.',
            audioText: '昨日から少し風邪気味で、喉が痛い。'
          },
          {
            id: 'c332-6',
            japanese: '〜だらけ',
            romaji: '~ darake',
            english: 'full of; covered in (negative/messy, na-adjective)',
            whyAndHow: 'Attaches to Nouns only: 泥だらけ, 傷だらけ, 間違いだらけ. Always undesirable or messy.',
            audioText: '雨の日にサッカーをして、服が泥だらけになった。'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'How Each Suffix Changes the Word\'s Grammar',
        formula: '[Base] + っぽい (i-adj)  |  [Base] + めく / ぶる (u-verb)  |  [Base] + がち / 気味 / だらけ (na-adj)',
        formulaMeaning: 'Using the newly created word smoothly inside a sentence',
        whyItWorks: 'Knowing the resulting part of speech prevents slips: 間違いだらけの作文 (takes の/な as a na-adj/noun), 子供っぽい服 (takes nothing before noun as an i-adj), 春めいてきた (conjugates like a u-verb)!',
        examples: [
          {
            japanese: '最近、物忘れが激しくて、本当に忘れっぽくなった。',
            romaji: 'Saikin, monowasure ga hageshikute, hontou ni wasureppoku natta.',
            english: 'Lately my forgetfulness is severe, and I have become really forgetful.',
            breakdown: '忘れっぽい (i-adj) → 忘れっぽく + なった'
          },
          {
            japanese: '彼は知っているふりをして、いつも専門家ぶっている。',
            romaji: 'Kare wa shitte iru furi o shite, itsumo senmonka-butte iru.',
            english: 'He pretends to know and is always acting like an expert.',
            breakdown: '専門家 (noun) + ぶる → ぶっている'
          },
          {
            japanese: '急いで書いたので、このレポートは誤字だらけだ。',
            romaji: 'Isoide kaita node, kono repooto wa goji darake da.',
            english: 'Because I wrote it in a hurry, this report is full of typos.',
            breakdown: '誤字 (noun: typos) + だらけだ'
          },
          {
            japanese: '少し太り気味なので、甘いものを控えようと思う。',
            romaji: 'Sukoshi futori-gimi na node, amai mono o hikaeyou to omou.',
            english: 'Since I\'ve been gaining a little weight, I think I\'ll cut back on sweets.',
            breakdown: '太り (ます-stem) + 気味なので (na-adj)'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Why 〜だらけ Never Describes Happy Crowds or Flowers',
        tipTitle: 'The Negative Polarity Rule of 〜だらけ',
        body: [
          'A classic learner mistake is translating "The park is full of cherry blossoms" as 公園は桜だらけだ. To a native ear, 桜だらけ sounds as if the cherry blossoms are an annoying infestation—like mosquitoes or trash! That is because 〜だらけ carries a built-in feeling of mess, clutter, or unwelcome excess.',
          'For positive abundance, use 〜でいっぱいだ (full of) or 〜にあふれている (overflowing with). Save 〜だらけ for mud (泥だらけ), scars (傷だらけ), mistakes (間違いだらけ), or wrinkles (しわだらけ).'
        ],
        commonMistake: {
          wrong: '会場は笑顔だらけで、とても素敵だった。',
          right: '会場は笑顔にあふれていて、とても素敵だった。',
          why: '笑顔 (smiles) is wonderful, so 〜だらけ clashes with it! Use 〜にあふれていて or 〜でいっぱいで instead.'
        }
      },
      {
        kind: 'dialogue',
        heading: 'Catching Up Over Tea',
        setting: 'Two friends, Yui and Ren, chat about work and the changing season.',
        lines: [
          {
            speaker: 'Yui',
            japanese: 'わあ、外はすっかり春めいてきたね。コートがいらないくらい。',
            romaji: 'Waa, soto wa sukkari harumeite kita ne. Kooto ga iranai kurai.',
            english: 'Wow, it\'s really started to feel like spring outside, hasn\'t it? Almost warm enough not to need a coat.'
          },
          {
            speaker: 'Ren',
            japanese: '本当だね。でも僕は最近ちょっと寝不足気味で、昼間も眠くてたまらないよ。',
            romaji: 'Hontou da ne. Demo boku wa saikin chotto nebusoku-gimi de, hiruma mo nemukute tamaranai yo.',
            english: 'It really has. Though lately I\'m a bit short on sleep, so I\'m unbearably sleepy during the day too.'
          },
          {
            speaker: 'Yui',
            japanese: '忙しいと生活が不規則になりがちだから気をつけて。ミスだらけの資料を作ったら大変だよ。',
            romaji: 'Isogashii to seikatsu ga fukisoku ni nari-gachi da kara ki o tsukete. Misu darake no shiryou o tsukuttara taihen da yo.',
            english: 'When you\'re busy your schedule tends to get irregular, so be careful. It\'d be awful if you made a document full of mistakes.'
          },
          {
            speaker: 'Ren',
            japanese: 'うわ、耳が痛い。上司に先輩ぶって説教される前に、今日は早く寝ることにするよ。',
            romaji: 'Uwa, mimi ga itai. Joushi ni senpai-butte sekkyou sareru mae ni, kyou wa hayaku neru koto ni suru yo.',
            english: 'Oof, that hits close to home. Before my boss puts on senior airs and lectures me, I\'ll decide to go to bed early today.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build Sentences with Nuance Suffixes',
        instructions: 'Arrange the tiles into a natural Japanese sentence.',
        exercises: [
          {
            englishPrompt: 'Because I wrote it in a hurry, this essay is full of mistakes.',
            tiles: ['間違いだらけだ。', '急いで書いたので、', 'この作文は'],
            correctSentence: '急いで書いたので、この作文は間違いだらけだ。',
            romaji: 'Isoide kaita node, kono sakubun wa machigai darake da.',
            explanation: '間違い + だらけだ describes an essay riddled with errors.'
          },
          {
            englishPrompt: 'Because I have a slight cold, I am going to rest early today.',
            tiles: ['今日は早く休むことにする。', '風邪気味なので、', '少し'],
            correctSentence: '少し風邪気味なので、今日は早く休むことにする。',
            romaji: 'Sukoshi kaze-gimi na node, kyou wa hayaku yasumu koto ni suru.',
            explanation: '風邪気味 is a na-adjective, so it takes なので before explaining the decision.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which suffix turns a noun into a verb meaning "to put on airs / pretend to be"?',
        audioText: '偉ぶる・専門家ぶる',
        options: [
          { label: '〜ぶる', sublabel: 'Critical nuance of posing', isCorrect: true },
          { label: '〜めく', sublabel: 'Poetic "takes on an air of"', isCorrect: false },
          { label: '〜がち', sublabel: 'Chronic tendency (na-adj)', isCorrect: false }
        ],
        gentleTip: '〜ぶる shows someone acting like something they are not—like 偉ぶる (acting high and mighty).'
      },
      {
        prompt: 'How do 〜がち and 〜気味 differ?',
        audioText: '遅れがち vs. 遅れ気味',
        options: [
          { label: 'がち is a chronic repeated habit; 気味 is a slight current symptom', sublabel: 'Long-term pattern vs. right now', isCorrect: true },
          { label: 'がち is positive; 気味 is negative', sublabel: 'Both lean negative', isCorrect: false },
          { label: 'They are completely interchangeable', sublabel: 'Clear timeline difference', isCorrect: false }
        ],
        gentleTip: '風邪気味 = a touch of a cold right now; 病気がち = chronically sickly.'
      },
      {
        prompt: 'Which noun CANNOT naturally take 〜だらけ?',
        audioText: '間違いだらけ・泥だらけ',
        options: [
          { label: '幸せ (happiness)', sublabel: 'Positive noun clashes with だらけ', isCorrect: true },
          { label: 'ゴミ (trash)', sublabel: 'Negative mess fits だらけ', isCorrect: false },
          { label: '借金 (debt)', sublabel: 'Negative burden fits だらけ', isCorrect: false }
        ],
        gentleTip: '〜だらけ is strictly for messy, painful, or unwelcome things!'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 333: Deep Dive: Register Mastery
  // =========================================================================
  {
    id: 'ch-333',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 333,
    title: 'Deep Dive: Register Mastery',
    subtitle: 'Switching effortlessly between casual street speech, polite business Japanese, and formal academic prose.',
    tag: 'Orientation',
    pages: [
      {
        kind: 'concept',
        heading: 'One Idea, Three Completely Different Japanese Worlds',
        body: [
          'Imagine walking into a job interview wearing flip-flops and saying "Yo, what\'s up?"—or texting your best friend "Regarding the matter of tonight\'s pizza, I hereby humbly concur." In English, we instinctively shift our vocabulary and grammar to match the room. In Japanese, this shift—called register (文体・位相)—is even sharper, because grammar, pronouns, sentence endings, and even vocabulary words transform completely across three major worlds: casual street speech (くだけた口語), polite business Japanese (ビジネス敬語), and formal academic/editorial prose (書き言葉・論文調).',
          'In casual street speech, Japanese becomes wonderfully compact and rhythmic. Particles like を and は vanish, 〜てしまう shrinks into 〜ちゃう or 〜じゃう, 〜ている drops its い to become 〜てる, and 〜なければ becomes 〜なきゃ. Speakers also use contractions like 〜ってば, 〜じゃん ("right?!"), and 〜んだもん to convey warmth, teasing, or emotion. If you speak this way with close friends, you sound natural and relaxed; if you use it in a client email, it feels jarring.',
          'Step into polite business Japanese, and the goal shifts from speed to respect and smoothness. Everyday words put on suits: 見る becomes 拝見する (humble) or ご覧になる (honorific), 言う becomes 申し上げる or おっしゃる, and 〜から becomes 〜ものですから or 〜ため. Sentence endings stretch into cushioned forms like 〜ております, 〜させていただきたいのですが, and 〜かと存じます. Notice that business Japanese is still SPOKEN or emailed to a specific person, so it keeps です・ます politeness!',
          'Now open an academic paper, legal brief, or newspaper editorial, and です・ます disappears entirely! Academic prose switches to the plain である or だ style, swaps soft words for crisp Sino-Japanese (漢語) nouns—like 変える → 変更する, 調べる → 調査する, 増える → 増加する—and replaces spoken connectors like だから and でも with したがって (therefore), しかしながら (nevertheless), and すなわち (namely).',
          'True N1 mastery is not about memorizing the fanciest words and using them everywhere; it is about never mixing registers inside the same paragraph or conversation. Putting ちゃう inside a である essay, or putting にほかならない inside a casual text about lunch, instantly breaks the spell. Learning to translate one core idea cleanly across all three registers gives you complete control over your voice in Japanese.'
        ],
        comparison: {
          leftLabel: 'Casual Speech vs. Business Polite',
          leftText: 'Casual: ちょっと確認しとくね！\nBusiness: 念のため確認しておきます。／確認いたします。',
          rightLabel: 'Business Polite vs. Academic Prose',
          rightText: 'Business: データに基づき、変更させていただきます。\nAcademic: データに基づき、方針を変更するものである。'
        },
        takeaway: 'Never mix registers! Casual = contractions (ちゃう, てる, なきゃ); Business = です・ます + keigo cushions (いたす, 存じます); Academic = だ/である + 漢語 nouns + formal connectors (したがって).'
      },
      {
        kind: 'items',
        heading: 'The Same Meaning Across Three Registers',
        intro: 'See how everyday ideas transform as they move from the street to the boardroom to the university journal.',
        itemType: 'vocab',
        items: [
          {
            id: 'c333-1',
            japanese: 'だから ／ ですので ／ したがって',
            romaji: 'dakara / desu node / shitagatte',
            english: 'so; therefore (Casual / Business / Academic)',
            whyAndHow: 'Use だから with friends, ですので or ですから in polite speech, and したがって or ゆえに in formal essays.',
            audioText: 'データが不十分である。したがって、再調査が必要だ。'
          },
          {
            id: 'c333-2',
            japanese: '見る ／ 拝見する ／ 閲覧・観察する',
            romaji: 'miru / haiken suru / etsuran-kansatsu suru',
            english: 'to look at / examine (Casual / Business / Academic)',
            whyAndHow: '拝見する humbly views a client\'s document; 観察する or 検証する objectively examines data in research.',
            audioText: '送付いただいた資料を拝見いたしました。'
          },
          {
            id: 'c333-3',
            japanese: '〜ちゃう ／ 〜てしまいます ／ 〜に至る',
            romaji: '~ chau / ~ te shimaimasu / ~ ni itaru',
            english: 'end up doing... (Casual / Polite / Formal Prose)',
            whyAndHow: '忘れちゃった (oops I forgot) → 忘れてしまいました → 失念するに至った (formal written).',
            audioText: 'うっかり約束を忘れちゃったよ。'
          },
          {
            id: 'c333-4',
            japanese: '〜じゃない？ ／ 〜ではないでしょうか ／ 〜と言えよう',
            romaji: '~ janai? / ~ dewa nai deshou ka / ~ to ieyou',
            english: 'isn\'t it? / one might say (Casual / Business / Academic)',
            whyAndHow: 'じゃない？ invites casual agreement; ではないでしょうか politely proposes; と言えよう ("one may say") concludes essays.',
            audioText: 'これこそが本質的な問題であると言えよう。'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Register Translation Lab',
        formula: 'Core Idea  →  [Casual: Contraction]  |  [Business: Keigo + クッション言葉]  |  [Academic: 漢語 + である]',
        formulaMeaning: 'Adapting one message to three different audiences',
        whyItWorks: 'Notice how Japanese business emails soften requests with cushion words (恐れ入りますが), while academic prose strips out all personal emotion to sound timeless and objective.',
        examples: [
          {
            japanese: '（友達に）ごめん、明日ちょっと行けなくなっちゃった。',
            romaji: 'Gomen, ashita chotto ikenaku nacchatta.',
            english: '(To a friend) Sorry, I ended up not being able to go tomorrow.',
            breakdown: 'ごめん + ちょっと + 〜ちゃった (casual contraction)'
          },
          {
            japanese: '（取引先に）誠に恐れ入りますが、明日の打ち合わせを延期させていただけますでしょうか。',
            romaji: 'Makoto ni osoreirimasu ga, ashita no uchiawase o enki sasete itadakemasu deshou ka.',
            english: '(To a client) I am terribly sorry to trouble you, but may we postpone tomorrow\'s meeting?',
            breakdown: '誠に恐れ入りますが (cushion) + させていただけますでしょうか'
          },
          {
            japanese: '（報告書に）諸事情により、予定されていた会議は延期されることとなった。',
            romaji: 'Shojijou ni yori, yotei sarete ita kaigi wa enki sareru koto to natta.',
            english: '(In a report) Due to various circumstances, the scheduled meeting was postponed.',
            breakdown: '諸事情により + passive + こととなった (impersonal prose)'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'The Golden Rule of Register Consistency in Essays & Emails',
        tipTitle: 'Why Mixing です・ます and だ・である Jars Native Readers',
        body: [
          'In Japanese writing classes, the very first rule taught to university students is: "Unify your sentence endings (文末を統一する)!" If you start an essay with 〜である, every single sentence—unless it is a direct quote—must stay in the plain だ・である style. Switching suddenly to 〜です in paragraph three feels like a news anchor suddenly whispering to a friend.',
          'Similarly, in casual conversation, dropping into stiff 漢語 like したがって or において makes you sound robotic or jokingly dramatic. Keeping each register in its own clean lane is the secret to sounding effortlessly natural.'
        ],
        commonMistake: {
          wrong: '現代社会において、SNSはとても便利である。しかし、使いすぎには気をつけましょうね。',
          right: '現代社会において、SNSは非常に便利である。しかし、過度な利用には注意が必要だ。',
          why: 'The first sentence is formal academic prose (において, である), while the second suddenly jumps to polite conversational ましょうね. Keep the whole essay in である / だ!'
        }
      },
      {
        kind: 'dialogue',
        heading: 'Same News, Two Conversations',
        setting: 'First, Mika tells her best friend about a schedule change; next, she emails her manager.',
        lines: [
          {
            speaker: 'Mika (to friend)',
            japanese: 'ねえ、来週の飲み会なんだけど、出張が入っちゃって行けそうにないんだ。',
            romaji: 'Nee, raishuu no nomikai nan dakedo, shucchou ga haitchatte ikesou ni nai n da.',
            english: 'Hey, about next week\'s get-together, a business trip came up so it looks like I can\'t go.'
          },
          {
            speaker: 'Friend',
            japanese: 'えー、残念！じゃあまた今度埋め合わせしてよね。',
            romaji: 'Ee, zannen! Jaa mata kondo umeawase shite yo ne.',
            english: 'Aww, too bad! Well, make it up to me next time, okay?'
          },
          {
            speaker: 'Mika (to manager)',
            japanese: '部長、来週の懇親会につきまして、急な出張が入り、欠席させていただきたく存じます。',
            romaji: 'Buchou, raishuu no konshinkai ni tsukimashite, kyuu na shucchou ga hairi, kesseki sasete itadakitaku zonjimasu.',
            english: 'Director, regarding next week\'s social gathering, a sudden business trip has come up, and I would humbly ask to be excused.'
          },
          {
            speaker: 'Manager',
            japanese: '承知しました。出張の準備、よろしくお願いいたします。',
            romaji: 'Shouchi shimashita. Shucchou no junbi, yoroshiku onegai itashimasu.',
            english: 'Understood. Please take care of your preparations for the business trip.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Match the Register to the Context',
        instructions: 'Choose the expression that fits the exact formality level of the sentence.',
        exercises: [
          {
            prompt: 'Complete the formal academic conclusion ("Therefore, further research is needed").',
            sentenceWithBlank: '現在のデータだけでは不十分である。（　　）、さらなる調査が必要だ。',
            options: ['したがって', 'だからさ', 'なのでして', 'というわけでね'],
            answer: 'したがって',
            explanation: 'したがって is the crisp academic connector matching である and だ.'
          },
          {
            prompt: 'Complete the polite business email ("I have humbly read the document you sent").',
            sentenceWithBlank: 'お送りいただいた資料を（　　）。',
            options: ['拝見いたしました', '見ちゃいました', '観察した', '見たぜ'],
            answer: '拝見いたしました',
            explanation: '拝見いたしました is the humble business expression for reading/viewing someone else\'s document.'
          },
          {
            prompt: 'Complete the casual chat with a close friend ("I ended up eating it all!").',
            sentenceWithBlank: '美味しすぎて、全部食べ（　　）！',
            options: ['ちゃった', 'てしまうに至った', 'させていただきました', 'てやまない'],
            answer: 'ちゃった',
            explanation: '食べちゃった is the warm, natural casual contraction for "ended up eating."'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which sentence ending belongs in a formal academic essay?',
        audioText: '〜である。したがって、〜が必要だ。',
        options: [
          { label: '〜である / 〜だ', sublabel: 'Plain written style', isCorrect: true },
          { label: '〜ちゃった / 〜じゃん', sublabel: 'Casual spoken contractions', isCorrect: false },
          { label: '〜させていただきます', sublabel: 'Polite business keigo', isCorrect: false }
        ],
        gentleTip: 'Academic essays use だ / である and avoid mixing in です・ます or casual contractions.'
      },
      {
        prompt: 'Which word is the polite business humble verb for "to look at / read" a client\'s file?',
        audioText: '資料を拝見いたしました。',
        options: [
          { label: '拝見する', sublabel: 'Humble form of 見る', isCorrect: true },
          { label: 'ご覧になる', sublabel: 'Honorific (what the client does)', isCorrect: false },
          { label: '見ちゃう', sublabel: 'Casual contraction', isCorrect: false }
        ],
        gentleTip: 'You 拝見する (humbly view) their file; they ご覧になる (honorifically view) yours!'
      },
      {
        prompt: 'Why is mixing 〜である and 〜ましょう in the same essay discouraged?',
        audioText: '文末を統一する。',
        options: [
          { label: 'It breaks register consistency and jars the reader', sublabel: 'Always unify sentence endings', isCorrect: true },
          { label: 'It is illegal in Japan', sublabel: 'Style rule, not a law', isCorrect: false },
          { label: 'It changes the kanji readings', sublabel: 'It does not affect kanji readings', isCorrect: false }
        ],
        gentleTip: 'Pick one register—casual, polite business, or plain academic—and stay in that lane!'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 334: Deep Dive: N1 Kanji Etymology & Abstract Compounds
  // =========================================================================
  {
    id: 'ch-334',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 334,
    title: 'Deep Dive: N1 Kanji Etymology & Abstract 2-Kanji / 4-Kanji Compounds (四字熟語)',
    subtitle: 'Decoding advanced kanji logic and mastering classic four-character idioms for essays and N1 reading.',
    tag: 'Kanji',
    pages: [
      {
        kind: 'concept',
        heading: 'How Kanji Compounds Build Abstract Ideas Like Lego Bricks',
        body: [
          'At the N5 and N4 levels, kanji mostly represent things you can touch and see—mountains (山), rivers (川), trees (木), and cars (車). When you reach N2 and N1, kanji suddenly leap into the invisible world of psychology, economics, and philosophy: 矛盾 (contradiction), 葛藤 (inner conflict), 妥協 (compromise), 曖昧 (ambiguous). Trying to memorize thousands of abstract two-kanji compounds by brute force is exhausting. Instead, the secret of advanced readers is learning how kanji compounds are built—like Lego bricks snapped together using four simple logical patterns!',
          'Pattern 1 is "Synonym Pairs" (similar meanings doubled for weight): 理解 (understand + untangle), 変化 (change + transform), 迅速 (fast + speedy). Pattern 2 is "Opposite Pairs" (two poles forming a whole concept): 長短 (long + short = pros and cons), 利害 (profit + harm = interests), 矛盾 (spear + shield = contradiction, from the famous ancient story of a merchant claiming his spear could pierce any shield and his shield could block any spear!). Pattern 3 is "Modifier + Core" (first kanji describes the second): 過信 (over + trust = overconfidence), 偏見 (slanted + view = prejudice). Pattern 4 is "Verb + Object": 読書 (read + book), 投資 (throw + capital = invest).',
          'Once you can spot those four patterns, even a brand-new N1 word you have never seen before becomes guessable! Look at 曖昧 (あいまい, ambiguous): both kanji share the 日 (sun) radical—sun obscured by clouds/dusk, doubling up as a synonym pair meaning "dim, unclear, vague." Look at 葛藤 (かっとう, inner conflict): both kanji share the 艹 (grass/vine) radical—kudzu and wisteria vines tangled tightly together, painting a vivid picture of emotions knotted inside your chest!',
          'That exact same Lego logic powers 四字熟語 (よじじゅくご)—classic four-character idioms that pack an entire life lesson into four kanji. Think of 一石二鳥 (one stone, two birds), 十人十色 (ten people, ten colors = everyone is different), 試行錯誤 (trial and error), and 以心伝心 (heart-to-heart communication without words). In N1 reading passages and newspaper columns, writers love dropping a single 四字熟語 to summarize a whole paragraph in four crisp strokes.',
          'When you meet a tough compound on the N1 exam, pause for three seconds and look at the radicals and the relationship between the two halves. Are they synonyms, opposites, or verb + object? That tiny habit turns kanji from a memory burden into a superpower.'
        ],
        comparison: {
          leftLabel: 'Opposite-Pair Compounds (A + B = Spectrum)',
          leftText: '矛盾 (spear + shield = contradiction)\n利害 (profit + harm = vested interests)\n是非 (right + wrong = by all means / pros & cons)',
          rightLabel: 'Radical Clues in Abstract N1 Kanji',
          rightText: '葛藤 (艹 vine + vine = tangled inner conflict)\n曖昧 (日 sun + sun = dim/ambiguous)\n妥協 (peaceful + cooperate = compromise)'
        },
        takeaway: 'Most 2-kanji compounds follow 4 patterns: Synonyms (迅速), Opposites (矛盾), Modifier+Core (偏見), or Verb+Object (投資). Radicals like 艹 (tangled vines) and 日 (dim sun) reveal the hidden metaphor!'
      },
      {
        kind: 'items',
        heading: 'Essential N1 Abstract Compounds & 四字熟語',
        intro: 'Study the story and structure behind each compound—you will remember them effortlessly.',
        itemType: 'kanji',
        items: [
          {
            id: 'c334-1',
            japanese: '矛盾',
            romaji: 'mujun',
            english: 'contradiction; inconsistency',
            whyAndHow: '矛 (spear) + 盾 (shield). Opposite pair from the ancient merchant whose unstoppable spear met his impenetrable shield.',
            audioText: '彼の発言には明らかな矛盾がある。'
          },
          {
            id: 'c334-2',
            japanese: '葛藤',
            romaji: 'kattou',
            english: 'inner conflict; psychological struggle',
            whyAndHow: 'Kudzu (葛) and wisteria (藤) vines tangled together. Visualizes torn feelings or clashing duties.',
            audioText: '理想と現実の間で、激しい葛藤を感じた。'
          },
          {
            id: 'c334-3',
            japanese: '試行錯誤',
            romaji: 'shikou sakugo',
            english: 'trial and error',
            whyAndHow: '試行 (trying/testing) + 錯誤 (mistake/error). Essential for essays on science, learning, and innovation.',
            audioText: '試行錯誤を繰り返しながら、新製品を開発した。'
          },
          {
            id: 'c334-4',
            japanese: '臨機応変',
            romaji: 'rinki ouhen',
            english: 'adapting flexibly to the situation',
            whyAndHow: '臨機 (facing the moment) + 応変 (responding to change). Highly praised skill in Japanese workplaces.',
            audioText: 'トラブルが起きても、臨機応変に対応できた。'
          },
          {
            id: 'c334-5',
            japanese: '自業自得',
            romaji: 'jigou jitoku',
            english: 'reaping what one sows; one\'s own fault',
            whyAndHow: '自業 (one\'s own deeds) + 自得 (one\'s own result). Often used when someone\'s carelessness backfires.',
            audioText: '遅刻して怒られたのは、完全に自業自得だ。'
          },
          {
            id: 'c334-6',
            japanese: '以心伝心',
            romaji: 'ishin denshin',
            english: 'tacit understanding; heart-to-heart communication',
            whyAndHow: '以心 (by mind/heart) + 伝心 (transmit to mind/heart). Communicating deeply without needing words.',
            audioText: '長年一緒にいるので、以心伝心で気持ちがわかる。'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Decoding Unfamiliar Compounds in 3 Seconds',
        formula: '[Kanji 1] + [Kanji 2]  →  Same meaning? Opposite? Modifier+Noun? Verb+Object?',
        formulaMeaning: 'Four structural keys to unlock N1 vocabulary',
        whyItWorks: 'Even if you only know one of the two kanji, identifying the pattern lets you narrow down the meaning immediately on N1 reading tests.',
        examples: [
          {
            japanese: '偏見（偏＝かたよる＋見＝みる）',
            romaji: 'henken (lean/slant + view)',
            english: 'prejudice; bias',
            breakdown: 'Modifier + Core: a "slanted view" of something.'
          },
          {
            japanese: '過信（過＝すぎる＋信＝しんじる）',
            romaji: 'kashin (excess + trust)',
            english: 'overconfidence',
            breakdown: 'Modifier + Core: "excessive trust" in oneself or something.'
          },
          {
            japanese: '長短（長＝ながい＋短＝みじかい）',
            romaji: 'choutan (long + short)',
            english: 'strengths and weaknesses; pros and cons',
            breakdown: 'Opposite Pair: covering the full spectrum of traits.'
          },
          {
            japanese: '迅速（迅＝はやい＋速＝はやい）',
            romaji: 'jinsoku (swift + fast)',
            english: 'swift; prompt',
            breakdown: 'Synonym Pair: doubled for formal emphasis.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Why Japanese Culture Treasures 以心伝心',
        tipTitle: 'The Beauty of Unspoken Understanding',
        body: [
          'In Western classrooms, people are taught that good communication means spelling everything out explicitly. In Japan, while clear business communication is essential, there is also a deep poetic appreciation for 以心伝心 (ishin denshin)—understanding each other\'s feelings through a glance, a pause, or shared silence.',
          'Originally a Zen Buddhist term describing how wisdom passes from master to student beyond words, 以心伝心 is used warmly today for close friends, long-married couples, or teammates who move in sync without shouting instructions.'
        ],
        commonMistake: {
          wrong: '彼女はテストで100点を取った。まさに自業自得だ！',
          right: '彼女は毎日努力して100点を取った。まさに努力の賜物だ！',
          why: 'Even though 自業自得 literally means "getting what your own actions earned," it is ONLY used for negative consequences (getting punished for laziness or bad deeds), never for good rewards!'
        }
      },
      {
        kind: 'reading',
        heading: 'Short Essay: The Value of Trial and Error',
        title: '失敗から学ぶ力',
        paragraphs: [
          {
            japanese: '現代社会では効率が重視されるあまり、最初から完璧な結果を求める傾向が強い。しかし、新しい技術や表現は、決して一度で完成するものではなく、地道な試行錯誤の末に生まれるのである。',
            romaji: 'Gendai shakai dewa kouritsu ga juushi sareru amari, saisho kara kanpeki na kekka o motomeru keikou ga tsuyoi. Shikashi, atarashii gijutsu ya hyougen wa, kesshite ichido de kansei suru mono dewa naku, jimichi na shikou sakugo no sue ni umareru no de aru.',
            english: 'In modern society, because efficiency is overemphasized, there is a strong tendency to demand perfect results from the very beginning. However, new technologies and expressions are by no means completed in a single try; they are born at the end of steady trial and error.'
          },
          {
            japanese: '計画通りに進まないときこそ、臨機応変に方針を見直す柔軟さが求められる。失敗を恐れて動かないことこそ、前進を妨げる最大の要因と言えるだろう。',
            romaji: 'Keikaku doori ni susumanai toki koso, rinki ouhen ni houshin o minaosu juunansa ga motomerareru. Shippai o osorete ugokanai koto koso, zenshin o samatageru saidai no youin to ieru darou.',
            english: 'Precisely when things do not go according to plan, the flexibility to adaptively review one\'s approach is called for. Fearing failure and refusing to move is, one could say, the greatest factor hindering progress.'
          }
        ],
        questions: [
          {
            question: 'What does 試行錯誤 mean in the first paragraph?',
            options: [
              'Steady trial and error.',
              'Blindly following orders.',
              'Achieving perfection on the first try.'
            ],
            answer: 'Steady trial and error.'
          },
          {
            question: 'How should one respond when things do not go according to plan, according to the author?',
            options: [
              'Review one\'s approach flexibly and adaptively (臨機応変に).',
              'Give up immediately.',
              'Blame others for the failure.'
            ],
            answer: 'Review one\'s approach flexibly and adaptively (臨機応変に).'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Choose the Exact Compound or 四字熟語',
        instructions: 'Select the kanji compound that fits the meaning and tone of the sentence.',
        exercises: [
          {
            prompt: 'Select the word meaning "flexible adaptation to unexpected changes."',
            sentenceWithBlank: '現場の状況に合わせて（　　）に対応することが大切だ。',
            options: ['臨機応変', '自業自得', '以心伝心', '矛盾'],
            answer: '臨機応変',
            explanation: '臨機応変 means adapting flexibly to the situation at hand.'
          },
          {
            prompt: 'Select the word meaning "inner conflict" between two choices.',
            sentenceWithBlank: '夢を追うか安定を選ぶか、心の中で激しい（　　）が続いた。',
            options: ['葛藤', '迅速', '過信', '偏見'],
            answer: '葛藤',
            explanation: '葛藤 (tangled vines) vividly expresses psychological inner conflict.'
          },
          {
            prompt: 'Select the word meaning "contradiction" between what someone says and does.',
            sentenceWithBlank: '言っていることとやっていることに（　　）がある。',
            options: ['矛盾', '試行錯誤', '長短', '以心伝心'],
            answer: '矛盾',
            explanation: '矛盾 means contradiction or inconsistency.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What is the literal origin of 矛盾 (contradiction)?',
        audioText: '矛盾（ほことたて）',
        options: [
          { label: 'Spear + shield (from an ancient fable)', sublabel: 'Opposite pair', isCorrect: true },
          { label: 'Sun + moon', sublabel: 'That is 明 (bright)', isCorrect: false },
          { label: 'Water + fire', sublabel: 'Opposite pair, not 矛盾', isCorrect: false }
        ],
        gentleTip: '矛 (spear) + 盾 (shield) = the unstoppable spear vs. the impenetrable shield!'
      },
      {
        prompt: 'Which 四字熟語 means "reaping the negative consequences of your own actions"?',
        audioText: '自業自得',
        options: [
          { label: '自業自得', sublabel: 'Only used for negative outcomes', isCorrect: true },
          { label: '以心伝心', sublabel: 'Heart-to-heart understanding', isCorrect: false },
          { label: '臨機応変', sublabel: 'Flexible adaptation', isCorrect: false }
        ],
        gentleTip: 'Remember: 自業自得 is for negative fallout, never for winning a prize!'
      },
      {
        prompt: 'What does 試行錯誤 mean?',
        audioText: '試行錯誤を繰り返す',
        options: [
          { label: 'Trial and error', sublabel: 'Testing and learning from mistakes', isCorrect: true },
          { label: 'Heart-to-heart communication', sublabel: 'That is 以心伝心', isCorrect: false },
          { label: 'Overconfidence', sublabel: 'That is 過信', isCorrect: false }
        ],
        gentleTip: '試 (try) + 行 (do) + 錯 (mix/miss) + 誤 (error) = trial and error!'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 335: Deep Dive: How to Read Long Japanese Newspaper Editorials & Critical Essays
  // =========================================================================
  {
    id: 'ch-335',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 335,
    title: 'Deep Dive: How to Read Long Japanese Newspaper Editorials & Critical Essays',
    subtitle: 'Cracking the architecture of long Japanese prose: 起承転結, thesis markers, and dissecting marathon sentences.',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'Seeing the Blueprint Hidden Inside Long Japanese Essays',
        body: [
          'When learners first face a real Japanese newspaper editorial (社説) or an N1 critical essay (評論), the biggest shock is rarely the kanji—it is the sheer length of the sentences and the feeling that the author\'s main point doesn\'t show up until the very last paragraph! In English essays, writers usually state their thesis in sentence two of paragraph one ("We must reform X because A, B, and C") and then prove it. Japanese critical essays often work like a gentle spiral or a landscape painting: they begin with a concrete scene, a seasonal observation, or a common misconception, and only reveal the core thesis after walking you through two or three perspectives.',
          'The classical four-part blueprint behind many Japanese essays and newspaper columns is called 起承転結 (きしょうてんけつ): 起 (ki) introduces the topic or an intriguing scene; 承 (shou) develops the background and common view; 転 (ten) introduces a sudden twist, counterargument, or deeper question ("However, is that really true?"); and 結 (ketsu) delivers the author\'s true conclusion! Knowing that 転 (the twist) is coming keeps you from panicking when paragraph one sounds like it supports the opposite of what the author actually believes.',
          'To read long 60-character sentences without getting lost in modifying clauses, use the "Skeleton First" technique. Every Japanese sentence, no matter how long, has its backbone at the very end (the main verb/adjective) and its main topic marked by は or が near the front. Everything tucked between a comma and a noun—especially clauses ending in dictionary verbs, た-forms, or という—is just a decorative backpack modifying that noun! Bracket those modifying clauses mentally and jump straight from Topic (〜は) to Main Predicate (〜のである / 〜と言えよう).',
          'Next, learn to spotlight "Author Voice" endings. In an editorial, the writer summarizes OTHER people\'s opinions with 〜と言われている ("it is said that..."), 〜とされている ("it is regarded as..."), or 〜という意見もある ("there is also the view that..."). Then, when the writer finally steps up to the microphone to give THEIR OWN opinion, the ending shifts to 〜ではないだろうか ("might it not be that...?"), 〜べきである ("ought to..."), 〜にほかならない, or 〜と言えよう ("one can say that...").',
          'By hunting for those signpost connectors (しかし, ところが, つまり, 要するに) and separating "what people say" from "what the author concludes," even a dense two-page newspaper editorial becomes crystal clear—like reading a map with all the highways highlighted in neon.'
        ],
        comparison: {
          leftLabel: 'Common View / Background (Not the Author\'s Thesis)',
          leftText: '〜と言われている。(It is said that...)\n〜という指摘もある。(There is also the point that...)\n〜と思われがちだ。(People tend to think that...)',
          rightLabel: 'Author\'s True Thesis (The Core Answer on N1!)',
          rightText: '〜ではないだろうか。(Isn\'t it the case that...?)\n〜にほかならない。(It is nothing other than...)\n〜と言えるだろう。(One can probably say that...)'
        },
        takeaway: 'Spot 起承転結 (intro → background → twist → conclusion), read the Skeleton First (Topic は ... Main Verb), and separate "common opinion" endings from "author voice" endings like 〜ではないだろうか.'
      },
      {
        kind: 'items',
        heading: 'Editorial Signposts & Thesis Markers',
        intro: 'Train your eyes to lock onto these six markers whenever you skim a long Japanese article.',
        itemType: 'vocab',
        items: [
          {
            id: 'c335-1',
            japanese: '〜と言われている ／ 〜とされがちだ',
            romaji: '~ to iwarete iru / ~ to saregachi da',
            english: 'it is said that... / people tend to assume...',
            whyAndHow: 'Almost always signals a "set-up" opinion that the author is about to challenge or nuance in the next paragraph!',
            audioText: 'AIが人間の仕事を奪うと言われているが、本当にそうだろうか。'
          },
          {
            id: 'c335-2',
            japanese: 'しかしながら ／ ところが',
            romaji: 'shikashi nagara / tokoroga',
            english: 'however; nevertheless; yet',
            whyAndHow: 'Signals the 転 (turn/twist) in the essay. Pay maximum attention to the sentence right after this!',
            audioText: 'しかしながら、現実はそれほど単純ではない。'
          },
          {
            id: 'c335-3',
            japanese: 'つまり ／ すなわち ／ 要するに',
            romaji: 'tsumari / sunawachi / yousuru ni',
            english: 'in other words; namely; in short',
            whyAndHow: 'The author is giving you a gift—summarizing a complex paragraph in one clear sentence!',
            audioText: '要するに、大切なのは量ではなく質なのだ。'
          },
          {
            id: 'c335-4',
            japanese: '〜ではないだろうか',
            romaji: '~ dewa nai darou ka',
            english: 'might it not be that...?; isn\'t it true that...?',
            whyAndHow: 'Polite rhetorical question = the author\'s strongest personal claim in Japanese essays.',
            audioText: '今こそ、働き方を見直す時期ではないだろうか。'
          },
          {
            id: 'c335-5',
            japanese: '〜と言えよう',
            romaji: '~ to ieyou',
            english: 'one may say that...; it can be said that...',
            whyAndHow: 'Classical volitional form of 言う. Formal, confident way to wrap up an editorial conclusion.',
            audioText: 'これは大きな転換点であると言えよう。'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Dissecting a Long Sentence: The Skeleton Method',
        formula: '[Topic は] + (Long Modifier Clause + Noun) + [Core Verb/Conclusion]',
        formulaMeaning: 'Stripping away modifiers to find the core meaning',
        whyItWorks: 'In Japanese, modifiers ALWAYS come BEFORE the noun they describe. Once you bracket the modifier, a 40-character sentence shrinks into a 10-character core!',
        examples: [
          {
            japanese: '情報化が進む現代において、［私たちが本当に身につけるべき］力とは、情報を選び取る力だ。',
            romaji: 'Jouhouka ga susumu gendai ni oite, [watashitachi ga hontou ni mi ni tsukeru beki] chikara towa, jouhou o erabitoru chikara da.',
            english: 'In the modern era where informatization advances, the ability [that we truly ought to acquire] is the ability to select information.',
            breakdown: 'Core skeleton: 力とは、選び取る力だ ("The ability is the ability to select").'
          },
          {
            japanese: '［多くの専門家が長年指摘してきた］問題は、実は［私たちが日常で無意識に行っている］習慣にある。',
            romaji: '[Ooku no senmonka ga naganen shiteki shite kita] mondai wa, jitsu wa [watashitachi ga nichijou de muishiki ni okonatte iru] shuukan ni aru.',
            english: 'The problem [that many experts have pointed out for years] actually lies in the habits [that we unconsciously perform in daily life].',
            breakdown: 'Core skeleton: 問題は習慣にある ("The problem lies in habits").'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Japan\'s Beloved Newspaper Columns: 天声人語 & 社説',
        tipTitle: 'Real-World Practice That Builds N1 Fluency Fast',
        body: [
          'If you want to practice reading real Japanese editorials, look up the famous front-page column 天声人語 (Tensei Jingo, "Vox Populi, Vox Dei") or daily 社説 (editorials) in major Japanese newspapers. Front-page columns are usually around 600 characters—short enough to read with your morning coffee, yet packed with 起承転結 structure, seasonal metaphors, and N1 grammar!',
          'Notice how often Japanese columnists open with a haiku, a walk past blooming plum trees, or a childhood memory before smoothly connecting that tiny image to a national issue like education or climate change. That poetic bridge is one of the defining charms of Japanese essay writing.'
        ],
        commonMistake: {
          wrong: 'Reading paragraph 1 ("AI is said to replace all jobs") and immediately choosing that as the author\'s main opinion.',
          right: 'Wait for しかしながら or 〜ではないだろうか in later paragraphs before deciding what the author actually believes!',
          why: 'Japanese essays frequently state the popular view in paragraph 1 specifically to overturn or refine it in paragraph 3.'
        }
      },
      {
        kind: 'reading',
        heading: 'N1 Editorial Reading: The Value of Slowness (Full-Length Practice)',
        title: '「速さ」の先に失うもの',
        paragraphs: [
          {
            japanese: '現代社会において、何事も「速く、効率よく」進めることは疑いの余地がない美徳とされがちである。知りたいことがあれば検索ひとつで即座に答えが見つかり、買い物も指先ひとつで翌日には玄関に届く。動画の倍速視聴や、結論を先に求める要約文化の広がりを見ても、私たちが「時間対効果」をいかに重視しているかがうかがえる。確かに、こうした利便性が日々の負担を軽減し、限られた時間を別の活動に充てる余地を生み出した点は否定できない。',
            romaji: 'Gendai shakai ni oite, nanigoto mo "hayaku, kouritsu yoku" susumeru koto wa utagai no yochi ga nai bitoku to saregachi de aru. Shiritai koto ga areba kensaku hitotsu de sokuza ni kotae ga mitsukari, kaimono mo yubisaki hitotsu de yokujitsu niwa genkan ni todoku. Douga no baisoku shichou ya, ketsuron o saki ni motomeru youyaku bunka no hirogari o mitemo, watashitachi ga "jikan tai kouka" o ikani juushi shite iru ka ga ukagaeru. Tashika ni, koushita ribensei ga hibi no futan o keigen shi, kagirareta jikan o betsu no katsudou ni ateru yochi o umidashita ten wa hitei dekinai.',
            english: 'In modern society, advancing everything "quickly and efficiently" tends to be treated as an unquestioned virtue. If there is something you want to know, a single search finds the answer instantly, and shopping arrives at your doorstep the next day with one tap. Looking at the spread of double-speed video watching and summary culture that demands conclusions first, one can sense how heavily we value "time-efficiency." Certainly, one cannot deny that this convenience has reduced daily burdens and created room to devote limited time to other activities.'
          },
          {
            japanese: 'しかしながら、効率化を徹底するあまり、立ち止まって思索を深める時間や、一見すると無駄に思える余白まで削ぎ落としてしまったとき、私たちはかえって思考の浅薄化を招いているのではないだろうか。すぐに出る「正解」ばかりを追い求めていると、答えが一つに定まらない複雑な問題に向き合う忍耐力が失われかねない。遠回りに見える試行錯誤や、結論を急がずに相手と対話を重ねる時間の中にこそ、表面的な情報処理では得られない洞察や信頼関係が宿るのである。',
            romaji: 'Shikashi nagara, kouritsuka o tettei suru amari, tachidomatte shisaku o fukameru jikan ya, ikken suru to muda ni omoeru yohaku made sogiotoshite shimatta toki, watashitachi wa kaette shikou no senpakuka o maneite iru no dewa nai darou ka. Sugu ni deru "seikai" bakari o oimotomete iru to, kotae ga hitotsu ni sadamaranai fukuzatsu na mondai ni mukiau nintairyoku ga ushinawarekanenai. Toomawari ni mieru shikou sakugo ya, ketsuron o isogazu ni aite to taiwa o kasaneru jikan no naka ni koso, hyoumenteki na jouhou shori dewa erarenai dousatsu ya shinrai kankei ga yadoru no de aru.',
            english: 'Nevertheless, when we take efficiency to such an extreme that we strip away even the time to pause and deepen reflection—along with margins that at first glance seem wasteful—might we not paradoxically be inviting a shallowness of thought? Chasing only "right answers" that appear immediately risks eroding our patience for confronting complex problems with no single fixed answer. It is precisely within trial and error that looks like a detour, and in dialogue with others without rushing to a conclusion, that insights and trust unobtainable through surface-level information processing take root.'
          },
          {
            japanese: 'もちろん、あらゆる場面で速度を否定すべきだと言いたいわけではない。緊急時の対応や定型業務においては、迅速さが不可欠であることは言うまでもない。要するに、速さそのものが問題なのではなく、本来時間をかけて育むべき領域にまで効率の物差しを持ち込んでしまう点に危うさがあるのだ。すべてを最短距離で駆け抜けようとするのではなく、「あえて急がない勇気」を持ち、立ち止まる余白を意識的に確保することこそが、これからの時代に求められている成熟した態度と言えよう。',
            romaji: 'Mochiron, arayuru bamen de sokudo o hitei subeki da to iitai wake dewa nai. Kinkyuuji no taiou ya teikei gyoumu ni oite wa, jinsokusa ga fukaketsu de aru koto wa iu made mo nai. Yousuru ni, hayasa sono mono ga mondai na no dewa naku, honrai jikan o kakete hagukumu beki ryouiki ni made kouritsu no monosashi o mochikonde shimau ten ni ayausa ga aru no da. Subete o saitan kyori de kakenukeyou to suru no dewa naku, "aete isoganai yuuki" o mochi, tachidomaru yohaku o ishikiteki ni kakuho suru koto koso ga, korekara no jidai ni motomerarete iru seijuku shita taido to ieyou.',
            english: 'Of course, I do not mean to say that speed should be rejected in every situation. In emergency responses or routine tasks, swiftness is needless to say indispensable. In short, speed itself is not the problem; the danger lies in bringing the yardstick of efficiency even into domains that ought to be nurtured over time. Rather than trying to sprint through everything via the shortest path, having "the courage to deliberately not hurry" and consciously securing space to pause is the mature attitude called for in the coming era.'
          }
        ],
        questions: [
          {
            question: 'What is the author\'s main concern regarding extreme efficiency in paragraph 2?',
            options: [
              'That eliminating reflection time weakens our patience for complex, ambiguous problems.',
              'That online shopping and search engines have become less accurate.',
              'That double-speed video watching prevents people from finishing routine tasks.',
              'That people spend too much time talking to others instead of working.'
            ],
            answer: 'That eliminating reflection time weakens our patience for complex, ambiguous problems.'
          },
          {
            question: 'Why does the author mention emergency responses and routine tasks in paragraph 3?',
            options: [
              'To clarify that speed is valuable in appropriate contexts, avoiding an all-or-nothing rejection of efficiency.',
              'To argue that routine tasks should also be done slowly to build trust.',
              'To prove that modern society has completely failed at emergency response.',
              'To contrast online shopping with physical retail stores.'
            ],
            answer: 'To clarify that speed is valuable in appropriate contexts, avoiding an all-or-nothing rejection of efficiency.'
          },
          {
            question: 'Which statement best captures the author\'s final conclusion?',
            options: [
              'We should consciously preserve unhurried space for things that require time, rather than applying efficiency to everything.',
              'Modern convenience has brought more harm than benefit to daily life.',
              'Summary culture is the best way to handle complex societal issues.',
              'Detours should be avoided whenever a shorter path is available.'
            ],
            answer: 'We should consciously preserve unhurried space for things that require time, rather than applying efficiency to everything.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Assemble a Crisp Editorial Conclusion',
        instructions: 'Arrange the tiles to form a natural academic/editorial sentence.',
        exercises: [
          {
            englishPrompt: 'In short, what is needed is not speed, but careful judgment.',
            tiles: ['慎重な判断だ。', '要するに、', '速さではなく', '求められているのは'],
            correctSentence: '要するに、求められているのは速さではなく慎重な判断だ。',
            romaji: 'Yousuru ni, motomerarete iru no wa hayasa dewa naku shinchou na handan da.',
            explanation: '要するに (In short) + 求められているのは (what is called for) + AではなくBだ.'
          },
          {
            englishPrompt: 'Might it not be that true wealth lies in peace of mind?',
            tiles: ['本当の豊かさは', 'あるのではないだろうか。', '心の余裕に'],
            correctSentence: '本当の豊かさは心の余裕にあるのではないだろうか。',
            romaji: 'Hontou no yutakasa wa kokoro no yoyuu ni aru no dewa nai darou ka.',
            explanation: 'Topic 本当の豊かさは + location 心の余裕に + あるのではないだろうか.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which ending usually signals the author\'s OWN main claim in an essay?',
        audioText: '〜ではないだろうか。／〜と言えよう。',
        options: [
          { label: '〜ではないだろうか / 〜と言えよう', sublabel: 'Author\'s thesis markers', isCorrect: true },
          { label: '〜と言われている', sublabel: 'General/other people\'s opinion', isCorrect: false },
          { label: '〜と思われがちだ', sublabel: 'Common misconception', isCorrect: false }
        ],
        gentleTip: 'Watch for the shift from 〜と言われている (they say) to 〜ではないだろうか (isn\'t it...?)!'
      },
      {
        prompt: 'What does 転 (ten) represent in 起承転結?',
        audioText: '起承転結（きしょうてんけつ）',
        options: [
          { label: 'The twist, turn, or counter-perspective before the conclusion', sublabel: 'Often marked by しかしながら', isCorrect: true },
          { label: 'The title of the article', sublabel: 'Not part of the 4 steps', isCorrect: false },
          { label: 'The bibliography', sublabel: 'Not part of 起承転結', isCorrect: false }
        ],
        gentleTip: '起 (start) → 承 (develop) → 転 (twist/turn) → 結 (conclude)!'
      },
      {
        prompt: 'Where do you find the main predicate of a long Japanese sentence?',
        audioText: '主語は最初、述語は最後。',
        options: [
          { label: 'At the very end of the sentence', sublabel: 'Japanese is head-final', isCorrect: true },
          { label: 'Always before the first comma', sublabel: 'That is usually the topic or background', isCorrect: false },
          { label: 'Inside the modifying clause', sublabel: 'Modifiers only decorate nouns', isCorrect: false }
        ],
        gentleTip: 'Always read the end of the sentence carefully—that is where the main verb and author\'s stance live!'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 336: Deep Dive: Subtle Pragmatics (Reading Implied Meaning, Humility & Diplomatic Refusals)
  // =========================================================================
  {
    id: 'ch-336',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 336,
    title: 'Deep Dive: Subtle Pragmatics (Reading Implied Meaning, Humility & Diplomatic Refusals)',
    subtitle: 'Reading between the lines: ちょっと…, 検討します, せっかくですが, and the art of graceful Japanese diplomacy.',
    tag: 'Orientation',
    pages: [
      {
        kind: 'concept',
        heading: 'Why "Maybe" Often Means "No" (And How to Read It Kindly)',
        body: [
          'If you have ever heard a Japanese friend or coworker say 「ちょっと難しいかもしれません」 ("It might be a little difficult") or 「検討してみます」 ("I will consider it"), and walked away thinking "Great, they\'re considering it!"—you are not alone! One of the most important leaps from textbook Japanese to real-life fluency is pragmatics: understanding what words actually DO in social space, rather than just what they mean in a dictionary.',
          'In Japanese communication, preserving harmony and saving the other person from embarrassment is deeply valued. Saying a flat 「できません」 ("I can\'t") or 「嫌です」 ("I don\'t want to") feels like slamming a door in someone\'s face. Instead, speakers leave the door gently ajar with softeners like ちょっと (a little), せっかくですが (thank you for going to the trouble, however...), and trailing sentences ending in 〜んですが… or 〜て…。 When a sentence trails off with 〜ちょっと… and a polite pause, the refusal is already complete—you don\'t need to hear the word "no"!',
          'Similarly, in business Japanese, 「前向きに検討します」 ("We will consider it positively") or 「持ち帰って検討いたします」 ("I\'ll take it back and review it") can mean genuine consideration—OR it can be a polite way to decline without humiliating anyone on the spot. How can you tell the difference? Look for concrete next steps! If someone follows up with a specific date ("Let\'s meet next Tuesday at 2 p.m."), it is a real "yes." If it stays vague ("We\'ll contact you if anything comes up"), it is almost certainly a gentle "no."',
          'Another wonderful area of pragmatics is Japanese humility and gratitude. When someone compliments your Japanese—「日本語がお上手ですね！」—responding with 「はい、上手です！」 feels boastful. Instead, saying 「いえいえ、まだまだです」 ("No, no, I still have a long way to go") or 「とんでもないです」 ("Not at all!") shows poise and warmth. Likewise, when declining a gift or invitation, 「せっかくのお誘いですが…」 ("It\'s such a kind invitation, however...") honors the other person\'s goodwill BEFORE explaining your conflict.',
          'On the JLPT N1 listening and reading sections, pragmatics questions love testing these exact implied meanings: "Why did the speaker say ちょっと…?" or "Will the two people actually go to the movie?" Once you tune your ear to trailing 〜んですが, せっかくですが, and vague 検討します, you will never misread a polite Japanese refusal again.'
        ],
        comparison: {
          leftLabel: 'Literal Words vs. Real Social Meaning',
          leftText: '「ちょっと考えさせてください」\nLiteral: Let me think a little.\nReal meaning (often): I\'m reluctant / likely no.',
          rightLabel: 'Direct Refusal vs. Diplomatic Refusal',
          rightText: 'Direct: 明日は行けません。(Too blunt)\nDiplomatic: せっかくですが、明日はちょっと都合が悪くて… (Warm & graceful)'
        },
        takeaway: 'In Japanese pragmatics, trailing off (ちょっと… / 〜んですが…), せっかくですが, and vague 検討します often serve as gentle refusals that protect the other person\'s feelings.'
      },
      {
        kind: 'items',
        heading: 'Essential Diplomatic & Humble Phrases',
        intro: 'Learn both the polite wording and the unspoken social message behind each phrase.',
        itemType: 'vocab',
        items: [
          {
            id: 'c336-1',
            japanese: 'せっかくですが…',
            romaji: 'sekkaku desu ga...',
            english: 'that\'s very kind of you, however... (polite refusal)',
            whyAndHow: 'Honors the other person\'s effort or invitation before declining. Always softens the blow.',
            audioText: 'せっかくのお誘いですが、その日は予定がありまして…。'
          },
          {
            id: 'c336-2',
            japanese: 'ちょっと難しいかもしれません',
            romaji: 'chotto muzukashii kamoshiremasen',
            english: 'that might be a bit difficult (= politely "no")',
            whyAndHow: 'In business and daily life, ちょっと難しい almost always means "we cannot do this," without sounding harsh.',
            audioText: 'そのご要望にお応えするのは、ちょっと難しいかもしれません。'
          },
          {
            id: 'c336-3',
            japanese: '検討させていただきます',
            romaji: 'kentou sasete itadakimasu',
            english: 'we will take it into consideration (often a soft deferral/no)',
            whyAndHow: 'Watch for concrete dates or follow-ups; without them, it is usually a polite pause or refusal.',
            audioText: '社内へ持ち帰って検討させていただきます。'
          },
          {
            id: 'c336-4',
            japanese: '恐れ入りますが…',
            romaji: 'osoreirimasu ga...',
            english: 'I am terribly sorry to trouble you, but...',
            whyAndHow: 'The gold-standard cushion phrase before making a request, correction, or refusal.',
            audioText: '恐れ入りますが、もう一度お名前をお伺いできますか。'
          },
          {
            id: 'c336-5',
            japanese: 'いえいえ、まだまだです',
            romaji: 'ieie, madamada desu',
            english: 'no, no, I still have a long way to go (humble response to praise)',
            whyAndHow: 'Graceful way to accept a compliment about your skills without sounding arrogant.',
            audioText: 'いえいえ、まだまだ勉強中です。'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'The Kyoto Phrase 「ぶぶ漬けでもどうどす？」—Myth and Reality',
        tipTitle: 'Reading Context Clues with Warmth, Not Paranoia',
        body: [
          'You may have heard the famous joke about Kyoto hospitality: if a host asks a lingering guest, "Would you care for a bowl of tea-rice (ぶぶ漬け)?", it supposedly means "Isn\'t it getting late? Please go home!" While modern Kyoto residents mostly laugh at that stereotype, the underlying lesson is real: Japanese speakers rely heavily on indirect hints so nobody loses face.',
          'At the same time, don\'t overthink every kind offer! If someone invites you to dinner with a specific day and restaurant, they genuinely want you there. The key is simply noticing trailing 〜ちょっと…, せっかくですが…, and missing concrete details.'
        ],
        commonMistake: {
          wrong: '「日本語が上手ですね！」「はい、とても上手です！」',
          right: '「日本語が上手ですね！」「ありがとうございます。でも、まだまだです！」',
          why: 'Directly agreeing "Yes, I\'m great!" sounds boastful in Japanese. Saying ありがとうございます + まだまだです (or おかげさまで) shows both gratitude and grace.'
        }
      },
      {
        kind: 'dialogue',
        heading: 'A Diplomatic Business Refusal',
        setting: 'A vendor, Yamada, proposes a rush deadline to client manager Kobayashi.',
        lines: [
          {
            speaker: 'Yamada',
            japanese: '今週の金曜日までに、こちらの新プランをご契約いただけないでしょうか。',
            romaji: 'Konshuu no kinyoubi made ni, kochira no shin puran o gokeiyaku itadakenai deshou ka.',
            english: 'Could we possibly have you sign up for this new plan by this Friday?'
          },
          {
            speaker: 'Kobayashi',
            japanese: 'せっかくのご提案なのですが、今週中の決定はちょっと厳しいですね…。',
            romaji: 'Sekkaku no goteian na no desu ga, konshuuchuu no kettei wa chotto kibishii desu ne...',
            english: 'It is such a kind proposal, however deciding within this week is a bit tough...'
          },
          {
            speaker: 'Yamada',
            japanese: 'さようでございますか。恐れ入りますが、来週でしたらいかがでしょうか。',
            romaji: 'Sayou de gozaimasu ka. Osoreirimasu ga, raishuu deshitara ikaga deshou ka.',
            english: 'Is that so? I apologize for asking, but how would next week be?'
          },
          {
            speaker: 'Kobayashi',
            japanese: 'そうですね、社内でもう少し検討してみます。また来月あたりにご連絡しますね。',
            romaji: 'Sou desu ne, shanai de mou sukoshi kentou shite mimasu. Mata raigetsu atari ni gorenraku shimasu ne.',
            english: 'Let\'s see, we\'ll review it a bit more internally. We\'ll contact you around next month.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Read Between the Lines',
        instructions: 'Choose the best diplomatic phrase or interpret the speaker\'s true meaning.',
        exercises: [
          {
            prompt: 'A friend invites you to a concert, but you have to work. Start your polite refusal.',
            sentenceWithBlank: '（　　）のですが、その日はどうしても外せない仕事があって…。',
            options: ['せっかくお誘いいただいた', '絶対に無理な', 'まったく興味がない', '自業自得な'],
            answer: 'せっかくお誘いいただいた',
            explanation: 'せっかくお誘いいただいたのですが honors their invitation warmly before explaining your conflict.'
          },
          {
            prompt: 'Your boss says 「そのスケジュールはちょっと難しいかもしれないね」. What does this mean?',
            sentenceWithBlank: '上司の本音は、（　　）ということだ。',
            options: ['そのスケジュールでは無理だ（断り）', 'ぜひそのスケジュールで進めよう', 'とても簡単な仕事だ', '今すぐ実行しよう'],
            answer: 'そのスケジュールでは無理だ（断り）',
            explanation: 'ちょっと難しい is a classic polite refusal meaning "that schedule won\'t work."'
          },
          {
            prompt: 'Someone compliments your presentation skills. Pick the most natural, humble reply.',
            sentenceWithBlank: '「素晴らしい発表でしたね！」「（　　）。皆さんのご協力のおかげです。」',
            options: ['いえいえ、まだまだです', 'はい、私が一番です', '当然の結果です', '自業自得です'],
            answer: 'いえいえ、まだまだです',
            explanation: 'いえいえ、まだまだです + 皆さんのご協力のおかげです ("thanks to everyone\'s help") is warm and humble.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build a Graceful Refusal',
        instructions: 'Arrange the tiles into a polite, natural Japanese refusal.',
        exercises: [
          {
            englishPrompt: 'Thank you for your kind offer, however I am afraid I must decline this time.',
            tiles: ['今回は遠慮させていただきます。', 'せっかくのお申し出ですが、', '誠に申し訳ありませんが、'],
            correctSentence: 'せっかくのお申し出ですが、誠に申し訳ありませんが、今回は遠慮させていただきます。',
            romaji: 'Sekkaku no omoushide desu ga, makoto ni moushiwake arimasen ga, konkai wa enryo sasete itadakimasu.',
            explanation: 'First honor the offer (せっかくのお申し出ですが), apologize (誠に申し訳ありませんが), then politely decline (遠慮させていただきます).'
          },
          {
            englishPrompt: 'I am terribly sorry to trouble you, but could you wait a moment?',
            tiles: ['少々お待ちいただけますでしょうか。', '恐れ入りますが、'],
            correctSentence: '恐れ入りますが、少々お待ちいただけますでしょうか。',
            romaji: 'Osoreirimasu ga, shoushou omachi itadakemasu deshou ka.',
            explanation: 'Cushion phrase 恐れ入りますが + polite request 少々お待ちいただけますでしょうか.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What does 「ちょっと難しいかもしれません」 usually mean in Japanese business?',
        audioText: 'ちょっと難しいかもしれません。',
        options: [
          { label: 'A polite refusal ("We probably cannot do that")', sublabel: 'Softening "no"', isCorrect: true },
          { label: 'An enthusiastic "Yes!"', sublabel: 'Opposite meaning', isCorrect: false },
          { label: 'A request for a harder math problem', sublabel: 'Too literal', isCorrect: false }
        ],
        gentleTip: 'Whenever you hear ちょっと難しい… with a pause, treat it as a gentle "no."'
      },
      {
        prompt: 'Why do Japanese speakers start refusals with 「せっかくですが…」?',
        audioText: 'せっかくのお誘いですが…',
        options: [
          { label: 'To honor the other person\'s kindness before declining', sublabel: 'Protects harmony and feelings', isCorrect: true },
          { label: 'To criticize the invitation', sublabel: 'The opposite—it shows appreciation', isCorrect: false },
          { label: 'To change the subject to food', sublabel: 'Incorrect', isCorrect: false }
        ],
        gentleTip: 'せっかく acknowledges the other person\'s effort and goodwill!'
      },
      {
        prompt: 'What is a graceful response when someone praises your Japanese?',
        audioText: 'いえいえ、まだまだです。',
        options: [
          { label: 'いえいえ、まだまだです。', sublabel: 'Humble and warm', isCorrect: true },
          { label: 'はい、完璧です！', sublabel: 'Sounds boastful', isCorrect: false },
          { label: '嘘をつかないでください。', sublabel: 'Too confrontational', isCorrect: false }
        ],
        gentleTip: 'A warm smile + ありがとうございます、まだまだです is always a winner.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 337: Deep Dive: JLPT N1 Complete Grammar & Reading Strategy Guide
  // =========================================================================
  {
    id: 'ch-337',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 337,
    title: 'Deep Dive: JLPT N1 Complete Grammar & Reading Strategy Guide',
    subtitle: 'Your master battle plan for N1: ★ Star Questions, Cloze Tests, Comparison Passages, and Time Management.',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'How to Think Like the N1 Exam Designer (Not Just a Student)',
        body: [
          'Passing the JLPT N1 is not just about knowing 10,000 words and 2,000 kanji—it is also about strategy, stamina, and knowing how the test itself is built! Many strong learners run out of time on the Reading section with two passages left blank, or lose easy points on the ★ Star (sentence-ordering) questions simply because they try to read every word from left to right at the same slow pace. In this chapter, we hand you the complete N1 battle plan.',
          'First, let us conquer the Grammar section\'s three question types: (1) Single-blank grammar, (2) ★ Star sentence-ordering, and (3) Passage-level Cloze (文章の文法). For single-blank questions, NEVER guess by "what sounds nice" alone—check three mechanical clues first: What part of speech sits right before the blank (Noun? Verb stem? Plain form?)? Does the end of the sentence demand a negative (なくしては), an obligation (わけにはいかない), or an emotion? That 3-second check eliminates two wrong answers immediately.',
          'For ★ Star questions (where four scrambled tiles go into four blanks and you pick what lands on the ★), stop trying to build the whole sentence in your head at once! Instead, glue two tiles together into pairs first: if Tile A ends with を, it MUST touch a transitive verb; if Tile B ends with の, it MUST touch a noun! Once you snap two pairs together, there is usually only one possible order for the whole bridge.',
          'For Passage Cloze, read the surrounding two sentences BEFORE looking at the four choices, and check whether the blank needs a contrast (ところが), a summary (つまり), or a tense/register match (である vs. だろう). Remember that the author\'s voice and sentence endings must stay consistent across the whole paragraph!',
          'Finally, in the Reading section (110 minutes shared across Vocabulary, Grammar, and Reading!), time management is everything. Aim to finish Vocabulary + Grammar in 30–35 minutes so you have a generous 75+ minutes for Reading. On Reading, ALWAYS read the question stem (not the 4 long options, just the question itself!) BEFORE reading the passage so your brain knows what to hunt for. And remember: the correct answer on N1 is almost always a clean paraphrase of the text, while wrong options either exaggerate ("ALL people," "NEVER"), swap cause and effect, or borrow words from the wrong paragraph.'
        ],
        comparison: {
          leftLabel: 'Common N1 Trap Options (Eliminate These!)',
          leftText: '• Extreme words: 必ず (always), 全く〜ない (never), すべての人\n• Word-matching trap: exact kanji copied from the wrong paragraph\n• Reversed cause & effect',
          rightLabel: 'Winning N1 Answers (Look for These!)',
          rightText: '• Careful, accurate paraphrases of the author\'s words\n• Matches the exact scope (一部, 傾向がある, 〜と言えよう)\n• Aligns with the sentence right after しかし / つまり'
        },
        takeaway: 'Finish Vocab+Grammar in ~35 mins; on ★ Star questions, snap 2-tile pairs together by particle/modifier rules; on Reading, read the question first and watch out for extreme-word traps.'
      },
      {
        kind: 'items',
        heading: 'The N1 Section-by-Section Time & Strategy Checklist',
        intro: 'Keep this pacing blueprint in mind so you never rush the final long reading passages.',
        itemType: 'vocab',
        items: [
          {
            id: 'c337-1',
            japanese: '言語知識（文字・語彙・文法）：約30〜35分',
            romaji: 'Gengo chishiki: yaku 30-35 fun',
            english: 'Target 30–35 minutes for Vocabulary & Grammar',
            whyAndHow: 'Do not agonize over one kanji reading for 3 minutes—mark your best guess and protect your Reading time!',
            audioText: '語彙と文法は35分以内に終わらせるのが理想です。'
          },
          {
            id: 'c337-2',
            japanese: '並べ替え（★問題）：ペア作り作戦',
            romaji: 'Narabekae (hoshi mondai): pea-zukuri sakusen',
            english: '★ Ordering Questions: The Pair-Snapping Strategy',
            whyAndHow: 'Look at the word right BEFORE and AFTER the 4 blanks, then snap tiles into 2-tile pairs using particles (を, に, の, が) and modifiers.',
            audioText: '助詞と修飾語を手がかりに、2つずつのペアを作ります。'
          },
          {
            id: 'c337-3',
            japanese: '内容理解（短文・中文・長文）：設問先読み',
            romaji: 'Naiyou rikai: setsumon sakiyomi',
            english: 'Reading Comprehension: Read the Question Stem First',
            whyAndHow: 'Reading the question first turns you into a detective scanning for a specific clue instead of wandering blindly.',
            audioText: '本文を読む前に、まず質問だけを確認しましょう。'
          },
          {
            id: 'c337-4',
            japanese: '情報検索（最後の問題）：確実に満点！',
            romaji: 'Jouhou kensaku: kakujitsu ni manten!',
            english: 'Information Retrieval (Final Passage): Easy Full Points!',
            whyAndHow: 'Many test-takers do the final brochure/chart question FIRST in Reading while their brain is fresh, guaranteeing 2–3 quick points!',
            audioText: '最後の情報検索問題は、条件を一つずつ消去法で確認します。'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'How to Solve Any ★ Star Question in 20 Seconds',
        formula: '[Before-Blank Clue] + [Tile 1] [Tile 2 ★] [Tile 3] [Tile 4] + [After-Blank Clue]',
        formulaMeaning: 'Using anchor edges + particle pairs to lock the ★',
        whyItWorks: 'Every tile has a "left hook" (what must come before it) and a "right hook" (what must come after it). Matching those hooks solves the puzzle like dominoes!',
        examples: [
          {
            japanese: '彼の成功は、［毎日の］［地道な］［★ 努力の］［結果に］ほかならない。',
            romaji: 'Kare no seikou wa, [mainichi no] [jimichi na] [doryoku no] [kekka ni] hoka naranai.',
            english: 'His success is nothing other than the result of daily steady effort.',
            breakdown: 'After-blank clue is ほかならない, which demands 結果に right before it! 努力の modifies 結果, and 毎日の + 地道な modify 努力.'
          },
          {
            japanese: 'どれほど［技術が］［進歩した］［★ ところで、］［人間の］心は変わらない。',
            romaji: 'Dorehodo [gijutsu ga] [shinpo shita] [tokoro de,] [ningen no] kokoro wa kawaranai.',
            english: 'No matter how much technology advances, the human heart does not change.',
            breakdown: 'どれほど pairs with 〜たところで ("no matter how much..."); 人間の hooks directly onto 心 at the end!'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Why Paraphrasing (言い換え) Is the Heart of N1 Reading',
        tipTitle: 'Spot the Synonym Swap!',
        body: [
          'On N1 Reading, if the passage says 時間をかけてじっくり取り組む ("take time and tackle it thoroughly"), the correct answer choice will almost NEVER use those exact words. Instead, it will paraphrase the idea as 長期的な視点で丁寧に向き合う ("face it carefully with a long-term perspective").',
          'Meanwhile, a distractor option might copy the exact phrase 時間をかけて from the passage and twist the verb into 時間をかけても無駄だ ("even if you take time, it\'s useless"). Always check the meaning and logic, not just matching kanji!'
        ],
        commonMistake: {
          wrong: 'Picking an option just because it contains the exact same flashy kanji word from paragraph 2.',
          right: 'Checking whether the option accurately paraphrases the author\'s claim without exaggerating or flipping the logic.',
          why: 'N1 distractors love reusing exact words from the text inside a twisted or overly extreme sentence.'
        }
      },
      {
        kind: 'reading',
        heading: 'N1-Style Passage: Specialization vs. Integration',
        title: '専門化と「つなぐ力」',
        paragraphs: [
          {
            japanese: '現代の研究やビジネスの現場では、分野ごとの専門化が極端なまでに進んでいる。科学技術の進展や社会構造の複雑化に伴い、一人の人間がすべてを網羅することが不可能になった以上、特定の領域を深く掘り下げる営み自体は不可欠であると言わざるを得ない。実際、細分化された専門知の蓄積によって、医療や情報技術などの分野で画期的な成果が次々と生み出されてきたのも事実である。',
            romaji: 'Gendai no kenkyuu ya bijinesu no genba dewa, bun\'ya goto no senmonka ga kyokutan na made ni susunde iru. Kagaku gijutsu no shinten ya shakai kouzou no fukuzatsuka ni tomonai, hitori no ningen ga subete o moura suru koto ga fukanou ni natta ijou, tokutei no ryouiki o fukaku horisageru itonami jitai wa fukaketsu de aru to iwazaru o enai. Jissai, saibunka sareta senmonchi no chikuseki ni yotte, iryou ya jouhou gijutsu nado no bun\'ya de kakkiteki na seika ga tsugitsugi to umidasarete kita no mo jijitsu de aru.',
            english: 'In modern research and business, specialization by field has progressed to an extreme degree. Since the advancement of science and complexity of social structures have made it impossible for one person to cover everything, the act of digging deeply into a specific domain is itself indispensable. In fact, it is also true that breakthroughs in medicine and information technology have emerged one after another from accumulated specialized knowledge.'
          },
          {
            japanese: 'ところが、専門が細分化されすぎた結果、隣り合う分野同士でさえ前提や専門用語が共有されず、対話が成立しにくくなっているという深刻な弊害も指摘されている。各自が自分の蛸壺に閉じこもって部分最適を追求するあまり、社会全体として見れば矛盾した施策が同時に進められたり、目の前の課題の本質が見落とされたりするケースが後を絶たないのだ。',
            romaji: 'Tokoro ga, senmon ga saibunka sare sugita kekka, tonariau bun\'ya doushi de sae zentei ya senmon yougo ga kyouyuu sarezu, taiwa ga seiritsu shinikuku natte iru to iu shinkoku na heigai mo shiteki sarete iru. Kakuji ga jibun no takotsubo ni tojikomotte bubun saiteki o tsuikyuu suru amari, shakai zentai to shite mireba mujun shita shisaku ga douji ni susumeraretari, me no mae no kadai no honshitsu ga miotosaretari suru keesu ga ato o tatanai no da.',
            english: 'However, as a result of over-fragmentation, a serious drawback is being pointed out: even neighboring fields no longer share premises or terminology, making dialogue hard to establish. Because each party retreats into its own silo pursuing local optimization, contradictory policies are pursued simultaneously at the societal level, and the essence of pressing issues is repeatedly overlooked.'
          },
          {
            japanese: 'だからこそ今、一つの分野を極めることと並行して、異なる領域の知見を翻訳し結びつけて全体像を描き出す「つなぐ力」が、これまで以上に重要性を増している。それは単なる浅い雑学ではなく、専門の壁を越えて問いを立て直す知的体力にほかならない。深い専門性と広い視野の双方を行き来できる人材こそが、分断された知を再統合し、新たな価値を切り拓いていくのではないだろうか。',
            romaji: 'Dakara koso ima, hitotsu no bun\'ya o kiwameru koto to heikou shite, kotonaru ryouiki no chiken o hon\'yaku shi musubitsukete zentaizou o egakidasu "tsunagu chikara" ga, kore made ijou ni juuyousei o mashite iru. Sore wa tannaru asai zatsugaku dewa naku, senmon no kabe o koete toi o tatenaosu chiteki tairyoku ni hoka naranai. Fukai senmonsei to hiroi shiya no souhou o ikiki dekiru jinzai koso ga, bundan sareta chi o saitougou shi, arata na kachi o kirihiraite iku no dewa nai darou ka.',
            english: 'Precisely for that reason, alongside mastering a single field, the "ability to connect"—translating and linking insights across different domains to sketch the big picture—is growing in importance more than ever. That is not mere shallow trivia, but intellectual stamina to reframe questions across disciplinary walls. Those who can move back and forth between deep specialization and broad perspective are the ones who will reintegrate fragmented knowledge and open up new value.'
          }
        ],
        questions: [
          {
            question: 'Why does the author say deep specialization is "indispensable" in paragraph 1?',
            options: [
              'Because technological and social complexity makes it impossible for one person to master everything.',
              'Because specialized terminology prevents outsiders from interfering in research.',
              'Because broad general knowledge is no longer useful in medicine or IT.',
              'Because local optimization always produces the best outcome for society.'
            ],
            answer: 'Because technological and social complexity makes it impossible for one person to master everything.'
          },
          {
            question: 'What does "retreating into one\'s own silo (蛸壺)" lead to according to paragraph 2?',
            options: [
              'Contradictory policies and overlooking the core essence of issues at a societal level.',
              'Faster breakthroughs across neighboring academic disciplines.',
              'A complete halt to technological innovation in business.',
              'Elimination of specialized terminology across all fields.'
            ],
            answer: 'Contradictory policies and overlooking the core essence of issues at a societal level.'
          },
          {
            question: 'How does the author define "the ability to connect (つなぐ力)" in paragraph 3?',
            options: [
              'The intellectual stamina to reframe questions across disciplinary boundaries, paired with deep expertise.',
              'Memorizing shallow trivia from as many unrelated fields as possible.',
              'Abandoning deep specialization entirely in favor of general management.',
              'Translating foreign research papers word for word.'
            ],
            answer: 'The intellectual stamina to reframe questions across disciplinary boundaries, paired with deep expertise.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'N1 Grammar & ★ Star Strategy Drills',
        instructions: 'Use mechanical grammar clues and tile-pairing logic to solve each item.',
        exercises: [
          {
            prompt: 'Solve the ★ question: 彼の話は（　）（　）（ ★ ）（　）信じられない。',
            sentenceWithBlank: 'Tiles: 1. あまりに  2. 非現実的  3. すぎて  4. とても',
            options: ['3 (すぎて)', '1 (あまりに)', '2 (非現実的)', '4 (とても)'],
            answer: '3 (すぎて)',
            explanation: 'Order: あまりに (1) + 非現実的 (2) + すぎて (3 ★) + とても (4) 信じられない! (Too unrealistic to possibly believe.)'
          },
          {
            prompt: 'Pick the connector that matches the negative impossibility at the end.',
            sentenceWithBlank: '市民の協力（　　）、この環境プロジェクトは成功し得ない。',
            options: ['なくしては', 'とあって', 'にしては', 'つつも'],
            answer: 'なくしては',
            explanation: '成功し得ない (cannot possibly succeed) is a negative impossibility matching 〜なくしては.'
          },
          {
            prompt: 'Spot the paraphrase trap! If a passage says 「一部の若者に支持されている」, which option is accurate?',
            sentenceWithBlank: '本文：「一部の若者に支持されている」→ 正しい言い換えは？',
            options: ['すべての若者ではないが、支持する人もいる', 'すべての若者から圧倒的に支持されている', '若者からはまったく支持されていない', '高齢者だけに支持されている'],
            answer: 'すべての若者ではないが、支持する人もいる',
            explanation: '一部 (a portion/some) paraphrases cleanly as "not all, but some." Watch out for すべて and まったく traps!'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'How should you approach ★ Star sentence-ordering questions?',
        audioText: '助詞と修飾語でペアを作る。',
        options: [
          { label: 'Snap 2-tile pairs together using particles and modifiers, and check both edges', sublabel: 'Fastest and most reliable method', isCorrect: true },
          { label: 'Guess randomly without reading the edges', sublabel: 'Unreliable', isCorrect: false },
          { label: 'Spend 5 minutes on each one', sublabel: 'Will hurt your Reading time', isCorrect: false }
        ],
        gentleTip: 'Check what sits right BEFORE blank 1 and right AFTER blank 4—they often lock the first or last tile instantly!'
      },
      {
        prompt: 'On N1 Reading, what is a major red flag in a multiple-choice option?',
        audioText: '「必ず」「すべての」「まったく〜ない」に注意！',
        options: [
          { label: 'Extreme words like 必ず, すべての, or まったく〜ない when the text is nuanced', sublabel: 'Classic N1 distractor', isCorrect: true },
          { label: 'Clean synonyms and paraphrases of the text', sublabel: 'That is usually the correct answer!', isCorrect: false },
          { label: 'Answers that match the author\'s conclusion', sublabel: 'That is the goal!', isCorrect: false }
        ],
        gentleTip: 'Academic Japanese loves nuance—extreme "always/never" choices are almost always traps.'
      },
      {
        prompt: 'Why is it smart to read the question stem BEFORE reading an N1 passage?',
        audioText: '設問を先に読む。',
        options: [
          { label: 'It tells you what clue to hunt for while reading', sublabel: 'Saves time and boosts accuracy', isCorrect: true },
          { label: 'It lets you skip reading the passage completely', sublabel: 'You still need to read the passage!', isCorrect: false },
          { label: 'It changes the kanji readings', sublabel: 'Incorrect', isCorrect: false }
        ],
        gentleTip: 'Knowing the question first turns reading into a focused treasure hunt.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 338: Final Grand Capstone: Complete N1 Mastery Essay & Reflection
  // =========================================================================
  {
    id: 'ch-338',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 338,
    title: 'Final Grand Capstone: Complete N1 Mastery Essay & Reflection',
    subtitle: 'Bringing together every thread of Volumes 1–5 in a rich capstone essay, reflection dialogue, and mastery review.',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'Looking Back at the Mountain You Have Climbed',
        body: [
          'Take a deep breath and look at how far you have traveled. You began with the very first curved strokes of あ, い, う, え, お—wondering how anyone could ever tell シ and ツ apart, or why a sentence could end with です. Step by step, you built your foundation through N5 survival phrases, N4 verb conjugations and keigo, N3 everyday nuance and conditionals, and finally the soaring peaks of N2 and N1 formal connectors, classical negatives, subtle suffixes, kanji etymology, and editorial prose.',
          'At this summit, Japanese is no longer a puzzle of isolated vocabulary cards. When you see において, にもかかわらず, ざるを得ない, にほかならない, or 試行錯誤, you don\'t just translate them word-for-word—you feel their rhythm, their history, and the exact human emotion or logical weight behind them. You know when to speak warmly with 〜ちゃう and 〜んだよね at a neighborhood café, when to bow gracefully with 拝見いたします and せっかくですが in a meeting, and when to stand tall with 〜である and 〜と言えよう in an essay.',
          'Yet every true master of Japanese knows one humbling truth: language is not a trophy you put on a shelf—it is a living river you swim in for life. Even native speakers look up kanji, pause over delicate keigo, and discover new shades of expression every year. The goal of reaching N1 is not "perfection without mistakes"; it is freedom—the freedom to read a novel, follow a news debate, laugh at a pun, comfort a friend, and express your own unique heart in Japanese.',
          'In this final capstone chapter, we bring together dozens of the patterns you mastered across Volume 5 inside one complete, moving essay on the journey of language learning, followed by a celebratory dialogue, targeted review exercises, and your final quickCheck. Read every line slowly, savoring how effortlessly you now understand structures that once looked impossible. Congratulations—you have arrived!'
        ],
        comparison: {
          leftLabel: 'Where You Started (Chapter 1)',
          leftText: '「これはペンです。」\n「すみません、駅はどこですか。」\nLearning hiragana, basic particles, and survival phrases.',
          rightLabel: 'Where You Stand Today (Chapter 338)',
          rightText: '「試行錯誤なくしては、真の理解には至り得ない。」\nReading editorials, mastering register, and expressing deep nuance.'
        },
        takeaway: 'N1 mastery is not the end of learning—it is the doorway to living, reading, and connecting freely in Japanese across every register.'
      },
      {
        kind: 'items',
        heading: 'Capstone Master Review: Ten Signature N1 Expressions',
        intro: 'See how effortlessly you recognize all ten of these signature patterns in one glance.',
        itemType: 'vocab',
        items: [
          {
            id: 'c338-1',
            japanese: '〜において ／ 〜をめぐって',
            romaji: '~ ni oite / ~ o megutte',
            english: 'in (formal stage) / surrounding (contested issue)',
            whyAndHow: 'Formal relational bridges from Chapter 325.',
            audioText: '現代社会において、AIをめぐる議論が続いている。'
          },
          {
            id: 'c338-2',
            japanese: '〜わけではない ／ 〜ないわけにはいかない',
            romaji: '~ wake dewa nai / ~ nai wake niwa ikanai',
            english: 'not necessarily / have no choice but to (duty)',
            whyAndHow: 'Logical nuance vs. social obligation from Chapter 326.',
            audioText: '簡単なわけではないが、諦めるわけにはいかない。'
          },
          {
            id: 'c338-3',
            japanese: '〜にもかかわらず ／ 〜つつも',
            romaji: '~ nimo kakawarazu / ~ tsutsu mo',
            english: 'despite / even while (inner conflict)',
            whyAndHow: 'Formal contrast and inner tug-of-war from Chapter 327.',
            audioText: '不安を感じつつも、前へ進み続けた。'
          },
          {
            id: 'c338-4',
            japanese: '〜ざるを得ない ／ 〜ずにはいられない',
            romaji: '~ zaru o enai / ~ zu niwa irarenai',
            english: 'have no choice but to / cannot help but (emotion)',
            whyAndHow: 'Classical negative necessities from Chapter 328.',
            audioText: '努力の軌跡を振り返ると、感動せずにはいられない。'
          },
          {
            id: 'c338-5',
            japanese: '〜にほかならない ／ 〜てやまない',
            romaji: '~ ni hoka naranai / ~ te yamanai',
            english: 'is nothing other than / never cease to (wish)',
            whyAndHow: 'Heartfelt conviction and root cause from Chapter 329.',
            audioText: '皆さんのさらなる飛躍を願ってやみません。'
          }
        ]
      },
      {
        kind: 'culture',
        heading: '一生勉強 (Isshou Benkyou): A Lifelong Companion',
        tipTitle: 'How to Keep Your Japanese Alive and Growing',
        body: [
          'In Japan, there is a warm phrase often written by calligraphers and lifelong learners: 一生勉強 (isshou benkyou)—"learning for a lifetime." Rather than sounding exhausting, it is a joyful reminder that curiosity never expires.',
          'Now that you have completed this five-volume journey, make Japanese part of your daily life in ways you genuinely love: read a short novel before bed, follow a Japanese podcast on your walk, cook from Japanese recipes, or write a three-line diary entry in Japanese. Every word you read from here on out is pure enjoyment.'
        ],
        commonMistake: {
          wrong: 'Thinking "I finished the textbook, so I don\'t need to touch Japanese anymore."',
          right: 'Using your N1 foundation to read, listen, and connect with real Japanese media and people every week.',
          why: 'A language stays bright when you use it—and now you have the keys to the entire library!'
        }
      },
      {
        kind: 'reading',
        heading: 'Capstone Essay: Beyond Words, Toward Understanding',
        title: '言葉の向こう側へ',
        paragraphs: [
          {
            japanese: '外国語を学ぶ道のりは、決して平坦なものではない。最初のうちは、見慣れない文字を一つずつ覚えるだけでも精一杯で、複雑な文法体系や微妙な敬語の使い分けを前に立ち止まらざるを得ないことも多い。教材をいくら読み込んでも実際の会話では思うように口が動かず、自分の未熟さに焦りを覚える瞬間も少なくないだろう。しかし、そうした多くの困難にもかかわらず私たちが学び続けるのは、新しい言葉の向こう側に広がる未知の世界や、異なる価値観への深い憧れがあるからにほかならない。',
            romaji: 'Gaikokugo o manabu michinori wa, kesshite heitan na mono dewa nai. Saisho no uchi wa, minarenai moji o hitotsu zutsu oboeru dake demo seiippai de, fukuzatsu na bunpou taikei ya bimyou na keigo no tsukaiwake o mae ni tachidomarazaru o enai koto mo ooi. Kyouzai o ikura yomikonde mo jissai no kaiwa dewa omou you ni kuchi ga ugokazu, jibun no mijukusa ni aseri o oboeru shunkan mo sukunakunai darou. Shikashi, soushita ooku no konnan nimo kakawarazu watashitachi ga manabi tsuzukeru no wa, atarashii kotoba no mukou gawa ni hirogaru michi no sekai ya, kotonaru kachikan e no fukai akogare ga aru kara ni hoka naranai.',
            english: 'The road of learning a foreign language is by no means a flat one. At first, just memorizing unfamiliar characters takes all our strength, and we often have no choice but to pause before complex grammar systems and subtle keigo distinctions. No matter how thoroughly we read textbooks, in real conversation our mouth refuses to move as hoped, and moments of frustration at our own immaturity are not rare. Yet despite such difficulties, the reason we keep learning is nothing other than our deep longing for the unknown world and different values stretching out beyond new words.'
          },
          {
            japanese: 'やがて試行錯誤を繰り返す中で、言葉は試験のための単なる知識の集積から、人の心と心をつなぐ生きた道具へと質的に変わっていく。たとえ母語話者のように完璧で洗練された表現ができなくても、相手の背景に思いを馳せ、その場の文脈に応じて臨機応変に言葉を紡ごうとする誠実な姿勢こそが、真の対話を生むのである。言葉の誤りを恐れて沈黙を選ぶのではなく、不完全さを引き受けながらも歩み寄る勇気が、相手との距離を縮める架け橋となる。',
            romaji: 'Yagate shikou sakugo o kurikaesu naka de, kotoba wa shiken no tame no tannaru chishiki no shuuseki kara, hito no kokoro to kokoro o tsunagu ikita dougu e to shitsuteki ni kawatte iku. Tatoe bogowasha no you ni kanpeki de senren sareta hyougen ga dekinakute mo, aite no haikei ni omoi o hase, sono ba no bunmyaku ni oujite rinki ouhen ni kotoba o tsumugou to suru seijitsu na shisei koso ga, shin no taiwa o umu no de aru. Kotoba no ayamari o osorete chinmoku o erabu no dewa naku, fukanzen-sa o hikiukenagara mo ayumiyoru yuuki ga, aite to no kyori o chijimeru kakehashi to naru.',
            english: 'Before long, through repeating trial and error, language qualitatively transforms from a mere accumulation of test knowledge into a living tool connecting human hearts. Even if one cannot produce expressions as polished as a native speaker, the sincere attitude of considering the other person\'s background and flexibly weaving words to fit the context is precisely what gives birth to true dialogue. Rather than choosing silence out of fear of mistakes, the courage to step closer while accepting imperfection becomes the bridge that narrows the distance between people.'
          },
          {
            japanese: '言語の学びに終着点はないとはいえ、ここまで地道に歩んできたあなたの努力は、間違いなく誇るに足るものだ。文法や語彙の習得にとどまらず、文章の行間に込められた意図や文化的背景まで読み解こうとする姿勢は、今後のあらゆる学びの揺るぎない土台となるだろう。これからも言葉を愛し、豊かな出会いと発見を重ねていかれることを心より願ってやまない。',
            romaji: 'Gengo no manabi ni shuuchakuten wa nai towa ie, koko made jimichi ni ayunde kita anata no doryoku wa, machigainaku hokoru ni taru mono da. Bunpou ya goi no shuutoku ni todomarazu, bunshou no gyoukan ni komerareta ito ya bunkateki haikei made yomitokou to suru shisei wa, kongo no arayuru manabi no yuruginai dodai to naru darou. Kore kara mo kotoba o aishi, yutaka na deai to hakken o kasanete ikareru koto o kokoro yori negatte yamanai.',
            english: 'Even though there is no final terminus in language learning, the steady effort you have walked with up to this point is unmistakably worthy of pride. Going beyond acquiring grammar and vocabulary, the attitude of trying to read the intent and cultural background embedded between the lines will become an unshakable foundation for all your future learning. I earnestly wish that you will continue to love words and gather rich encounters and discoveries.'
          }
        ],
        questions: [
          {
            question: 'According to paragraph 1, what sustains learners even when textbook study does not immediately translate to smooth conversation?',
            options: [
              'A deep longing for the unknown world and different values beyond the language.',
              'The belief that memorizing characters is enough to achieve native fluency.',
              'Strict exam deadlines that force daily memorization.',
              'Avoiding complex keigo until conversation becomes effortless.'
            ],
            answer: 'A deep longing for the unknown world and different values beyond the language.'
          },
          {
            question: 'What does paragraph 2 identify as the bridge that narrows the distance between people?',
            options: [
              'The courage to accept imperfection and engage sincerely, rather than staying silent out of fear.',
              'Waiting until one can speak with native-level polish before starting conversations.',
              'Using rigid, textbook-only expressions to avoid grammatical errors.',
              'Focusing exclusively on test preparation rather than real-world context.'
            ],
            answer: 'The courage to accept imperfection and engage sincerely, rather than staying silent out of fear.'
          },
          {
            question: 'What does paragraph 3 say will serve as an "unshakable foundation" for future learning?',
            options: [
              'Seeking to read intent and cultural context between the lines, beyond just grammar and vocabulary.',
              'Reaching a fixed final endpoint where no further study is needed.',
              'Memorizing isolated vocabulary lists without reading full passages.',
              'Treating language purely as an academic test subject.'
            ],
            answer: 'Seeking to read intent and cultural context between the lines, beyond just grammar and vocabulary.'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Celebration at the Finish Line',
        setting: 'You and your Japanese study partner toast with matcha lattes after finishing Volume 5.',
        lines: [
          {
            speaker: 'Partner',
            japanese: 'ついに最終章まで読み切りましたね！本当にお疲れ様でした。',
            romaji: 'Tsui ni saishuushou made yomikirimashita ne! Hontou ni otsukaresama deshita.',
            english: 'You finally read all the way through the final chapter! Truly great work.'
          },
          {
            speaker: 'You',
            japanese: 'ありがとう！最初はひらがなも読めなかったのに、ここまで来られるとは思わなかったよ。',
            romaji: 'Arigatou! Saisho wa hiragana mo yomenakatta noni, koko made korareru towa omowanakatta yo.',
            english: 'Thank you! At first I couldn\'t even read hiragana, so I never thought I\'d make it this far.'
          },
          {
            speaker: 'Partner',
            japanese: '毎日の積み重ねの賜物にほかなりませんね。これからは日本の小説もニュースも自由に楽しめますよ。',
            romaji: 'Mainichi no tsumikasane no tamamono ni hoka narimasen ne. Kore kara wa Nihon no shousetsu mo nyuusu mo jiyuu ni tanoshimemasu yo.',
            english: 'It is nothing other than the fruit of your daily accumulation. From now on you can freely enjoy Japanese novels and news too!'
          },
          {
            speaker: 'You',
            japanese: 'うん！まだまだ学ぶことはたくさんあるけど、これからもずっと日本語を楽しんでいくよ。',
            romaji: 'Un! Madamada manabu koto wa takusan aru kedo, kore kara mo zutto Nihongo o tanoshinde iku yo.',
            english: 'Yeah! There is still plenty to learn, but I\'m going to keep enjoying Japanese from here on out.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Capstone Mastery Review',
        instructions: 'Put all of your N1 instincts together to complete these capstone sentences.',
        exercises: [
          {
            prompt: 'Complete the sentence meaning "worthy of pride" (Chapter 330).',
            sentenceWithBlank: 'ここまで努力を続けてきたことは、十分に誇る（　　）。',
            options: ['に足る', '極まりない', 'にしては', 'つつも'],
            answer: 'に足る',
            explanation: '誇るに足る = "worthy of pride / enough to be proud of."'
          },
          {
            prompt: 'Complete the sentence meaning "cannot help feeling moved" (Chapter 328).',
            sentenceWithBlank: 'これまでの歩みを思い返すと、胸が熱くなら（　　）。',
            options: ['ずにはいられない', 'を余儀なくされる', 'わけがない', 'べきではない'],
            answer: 'ずにはいられない',
            explanation: 'Spontaneous emotional feeling ("cannot help feeling moved") = 〜ずにはいられない.'
          },
          {
            prompt: 'Complete the heartfelt closing wish (Chapter 329).',
            sentenceWithBlank: '皆様のこれからのご活躍を心より願っ（　　）。',
            options: ['てやみません', 'を禁じ得ません', 'ざるを得ません', 'にほかなりません'],
            answer: 'てやみません',
            explanation: '願ってやみません = "I earnestly and ceaselessly wish..."'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Final Sentence Assembly',
        instructions: 'Build this final capstone sentence tile by tile.',
        exercises: [
          {
            englishPrompt: 'Without daily trial and error, true mastery cannot be reached.',
            tiles: ['真の習得には至らない。', '日々の試行錯誤', 'なくしては、'],
            correctSentence: '日々の試行錯誤なくしては、真の習得には至らない。',
            romaji: 'Hibi no shikou sakugo nakushite wa, shin no shuutoku niwa itaranai.',
            explanation: '日々の試行錯誤 + なくしては ("without daily trial and error") + 真の習得には至らない ("true mastery cannot be reached").'
          },
          {
            englishPrompt: 'Even though there is no end to learning, let us keep enjoying the journey.',
            tiles: ['旅を楽しみ続けよう。', '学びに終わりはない', 'とはいえ、'],
            correctSentence: '学びに終わりはないとはいえ、旅を楽しみ続けよう。',
            romaji: 'Manabi ni owari wa nai towa ie, tabi o tanoshimi tsuzukeyou.',
            explanation: '学びに終わりはないとはいえ ("Even though there is no end to learning") + 旅を楽しみ続けよう.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'In the capstone essay, what transforms language from mere knowledge into a living tool?',
        audioText: '試行錯誤を繰り返すこと。',
        options: [
          { label: 'Repeating trial and error and caring for the listener', sublabel: '試行錯誤と思いやり', isCorrect: true },
          { label: 'Never speaking until you are 100% perfect', sublabel: 'The essay warns against waiting for perfection', isCorrect: false },
          { label: 'Avoiding keigo forever', sublabel: 'Incorrect', isCorrect: false }
        ],
        gentleTip: 'True fluency grows through brave, caring communication—not perfectionism.'
      },
      {
        prompt: 'Which expression means "worthy of pride"?',
        audioText: '誇るに足る努力',
        options: [
          { label: '誇るに足る', sublabel: 'Worthy of / sufficient to', isCorrect: true },
          { label: '誇る極まりない', sublabel: 'Ungrammatical', isCorrect: false },
          { label: '誇るわけがない', sublabel: 'Means "no way to be proud"', isCorrect: false }
        ],
        gentleTip: 'Your hard work across 338 chapters is truly 誇るに足る!'
      },
      {
        prompt: 'What does 一生勉強 (isshou benkyou) celebrate?',
        audioText: '一生勉強、一生青春。',
        options: [
          { label: 'Joyful, lifelong curiosity and growth', sublabel: 'Learning as a lifelong companion', isCorrect: true },
          { label: 'Taking tests every day forever', sublabel: 'Not about tests!', isCorrect: false },
          { label: 'Forgetting what you learned', sublabel: 'Opposite meaning', isCorrect: false }
        ],
        gentleTip: 'Congratulations on completing all five volumes—enjoy your lifelong journey with Japanese!'
      }
    ]
  }
];
