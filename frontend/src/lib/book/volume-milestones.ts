import { BookChapter } from './types';

export const VOLUME_1_MILESTONE: BookChapter = {
  id: 'v1_milestone_exam',
  partNumber: 1,
  partTitle: 'Volume 1 · From Zero to Your First Real Japanese',
  chapterNumber: 60,
  title: 'Volume 1 Milestone Exam: Pre-N5 Literacy & Core Particles',
  subtitle: 'Verify Hiragana mastery, mora rhythm, and basic particles before retiring Romaji in Volume 2.',
  tag: 'Orientation',
  pages: [
    {
      kind: 'concept',
      heading: 'Volume 1 Readiness Checklist (Before Moving to Volume 2)',
      body: [
        'A strict teacher never lets you advance on guesswork. Before starting Volume 2—where Romaji is retired by default—confirm that you can read all 46 basic Hiragana plus dakuten/handakuten (が/ぱ) and small っ/ゃ/ゅ/ょ without peeking at Romaji.',
        'Target accompanying study: ~150 core survival words in SRS flashcards and daily listening shadowing of polite です・ます sentences.',
      ],
      takeaway: 'Pass all 4 questions below with zero Romaji reliance before advancing to Volume 2.',
    },
    {
      kind: 'workbook_fill',
      heading: 'Volume 1 Cumulative Check (4-Option Standard)',
      instructions: 'Choose the single best option for each question.',
      exercises: [
        {
          prompt: 'Which particle marks the direct object of an action?',
          sentenceWithBlank: '毎朝、コーヒー [ _ ] 飲みます。',
          options: ['を', 'は', 'に', 'で'],
          answer: 'を',
          explanation: 'を marks the direct object (what you drink).',
        },
        {
          prompt: 'Which word has 4 mora (beats) and means "aunt"?',
          sentenceWithBlank: '[ _ ] は東京に住んでいます。',
          options: ['おばさん', 'おばあさん', 'おじさん', 'おじいさん'],
          answer: 'おばさん',
          explanation: 'おばさん (o-ba-sa-n) = 4 beats (aunt); おばあさん (o-ba-a-sa-n) = 5 beats (grandmother).',
        },
        {
          prompt: 'Choose the correct particle for the location where an action takes place:',
          sentenceWithBlank: '図書館 [ _ ] 日本語を勉強します。',
          options: ['で', 'に', 'へ', 'を'],
          answer: 'で',
          explanation: 'で marks the place where an action happens (studying at the library).',
        },
        {
          prompt: 'Which sentence politely asks "Excuse me, what time is it now?"',
          sentenceWithBlank: 'すみません、今 [ _ ] ですか。',
          options: ['何時', '何日', '何人', '何円'],
          answer: '何時',
          explanation: '何時 (なんじ) = what time.',
        },
      ],
    },
    {
      kind: 'free_output',
      heading: 'Volume 1 Free Output · Self-Introduction & Daily Routine',
      jlptLevel: 'Pre-N5',
      prompt: 'Write 3–4 polite Hiragana/Katakana sentences introducing yourself and one thing you eat or drink every morning.',
      requirements: [
        'Use は (wa) and を (o) particles accurately.',
        'End polite statements with です or ます.',
        'Include at least one Katakana word (e.g. コーヒー, パン).',
      ],
      modelAnswer: 'はじめまして。わたしは アレックス です。まいあさ コーヒーを のみます。よろしく おねがいします。',
      modelEnglish: 'Nice to meet you. I am Alex. Every morning I drink coffee. Pleased to meet you.',
      selfCheckRubric: [
        'Did I write は (not わ) for the topic particle?',
        'Did I write を (not お) for the direct object particle?',
        'Are all Katakana long vowels stretched with ー (e.g. コーヒー)?',
      ],
    },
    {
      kind: 'jlpt_mock_exam',
      heading: 'Volume 1 Pre-N5 Literacy & Survival Mock Exam',
      jlptLevel: 'N5',
      durationMinutes: 20,
      passingPercent: 75,
      sections: [
        {
          sectionTitle: 'Section 1 · Hiragana, Sound Modifiers & Everyday Words',
          questions: [
            {
              prompt: 'Which word means "postage stamp" (3 beats)?',
              options: ['きって', 'きて', 'きいて', 'きてえ'],
              answer: 'きって',
              explanation: 'Small っ holds the "t" for one beat: kit-te.',
            },
            {
              prompt: 'Which greeting do you say when returning home?',
              options: ['ただいま', 'おかえりなさい', 'いってきます', 'ごちそうさまでした'],
              answer: 'ただいま',
              explanation: 'You say ただいま upon arriving home; family replies おかえりなさい.',
            },
            {
              prompt: 'How do you politely decline a plastic bag at a convenience store?',
              options: ['ふくろは だいじょうぶです', 'ふくろを ください', 'ふくろは なんですか', 'ふくろが います'],
              answer: 'ふくろは だいじょうぶです',
              explanation: 'だいじょうぶです ("I’m good / No thank you").',
            },
          ],
        },
        {
          sectionTitle: 'Section 2 · Core Particles & Existence',
          questions: [
            {
              prompt: 'だれ [ _ ] せんせい ですか。 (Who is the teacher?)',
              options: ['が', 'は', 'を', 'に'],
              answer: 'が',
              explanation: 'Question words like だれ take が, never は.',
            },
            {
              prompt: 'へやに ねこが [ _ ]。 (There is a cat in the room.)',
              options: ['います', 'あります', 'です', 'します'],
              answer: 'います',
              explanation: 'Living things (people, animals) use います.',
            },
          ],
        },
      ],
    },
  ],
  quickCheck: [
    {
      prompt: 'Which script should you be able to read fluently before Volume 2?',
      audioText: 'ひらがな',
      options: [
        { label: 'Hiragana (ひらがな)', isCorrect: true },
        { label: 'Only Romaji', isCorrect: false },
        { label: 'Classical Kanji only', isCorrect: false },
        { label: 'None yet', isCorrect: false },
      ],
      gentleTip: 'Volume 2 retires Romaji by default so your eyes read real Japanese.',
    },
  ],
};

export const VOLUME_2_MILESTONE: BookChapter = {
  id: 'v2_milestone_exam',
  partNumber: 2,
  partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji',
  chapterNumber: 128,
  title: 'Volume 2 Milestone Exam: JLPT N5 Readiness Check',
  subtitle: 'Test Katakana, verb/adjective conjugation, て-form, and N5 kanji before entering N4.',
  tag: 'Grammar',
  pages: [
    {
      kind: 'concept',
      heading: 'JLPT N5 Milestone Benchmarks',
      body: [
        'Completing Volume 2 covers core N5 grammar, Katakana loanwords, い/な-adjectives, and foundational visual kanji.',
        'To match real JLPT N5 standards, pair this milestone with ~100–120 Kanji and ~800 core vocabulary words in the Kanji & SRS modules, plus regular listening practice.',
      ],
      takeaway: 'Mastery of て-form, past tense, and adjective negation is non-negotiable for N4.',
    },
    {
      kind: 'catalog_bridge',
      heading: 'Volume 2 Kanji & Vocab Mastery Vault (JLPT N5)',
      jlptLevel: 'N5',
      summary: 'Browse, listen to, and drill the complete JLPT N5 Kanji and Vocabulary catalogs directly inside your Volume 2 study.',
      targetKanji: '~80–100 N5 Kanji',
      targetVocab: '~665+ N5 Words',
    },
    {
      kind: 'jlpt_mock_exam',
      heading: 'Timed JLPT N5 Full-Section Readiness Exam',
      jlptLevel: 'N5',
      durationMinutes: 15,
      passingPercent: 75,
      sections: [
        {
          sectionTitle: 'Section 1 · 文字・語彙 (Kanji & Vocabulary)',
          questions: [
            {
              prompt: '「新しい」の正しい読み方はどれですか。',
              options: ['あたらしい', 'しんしい', 'あたらくしい', 'なおしい'],
              answer: 'あたらしい',
              explanation: '新しい is read あたらしい (new).',
            },
            {
              prompt: '「まいあさ こうえんを ____。」',
              options: ['さんぽします', 'べんきょうします', 'かいものします', 'せんたくします'],
              answer: 'さんぽします',
              explanation: '公園を散歩します = take a walk in the park every morning.',
            },
          ],
        },
        {
          sectionTitle: 'Section 2 · 文法 (Grammar)',
          questions: [
            {
              prompt: 'きのうは あまり ____ です。',
              options: ['寒くなかった', '寒いじゃなかった', '寒くないでした', '寒かった'],
              answer: '寒くなかった',
              explanation: 'い-adjectives drop い and add くなかった for past negative.',
            },
            {
              prompt: 'ここで 写真を とっては ____。',
              options: ['いけません', 'かまいません', 'いいです', 'ありません'],
              answer: 'いけません',
              explanation: '〜てはいけません = must not ~.',
            },
          ],
        },
        {
          sectionTitle: 'Section 3 · 読解・聴解 (Reading & Listening)',
          questions: [
            {
              prompt: '「あしたは 9時に テストが はじまりますが、8時半までに 来てください。」何時までに来ますか。',
              audioText: 'あしたは 9時に テストが はじまりますが、8時半までに 来てください。',
              options: ['8時半', '9時', '8時', '9時半'],
              answer: '8時半',
              explanation: 'Listen/read carefully for までに (by 8:30).',
            },
          ],
        },
      ],
    },
    {
      kind: 'workbook_fill',
      heading: 'JLPT N5 Cumulative Mock Drill',
      instructions: 'Select the grammatically accurate N5 form.',
      exercises: [
        {
          prompt: 'Past negative of 寒い ("It was not cold yesterday"):',
          sentenceWithBlank: 'きのうは あまり [ _ ] です。',
          options: ['寒くなかった', '寒いじゃなかった', '寒くないでした', '寒かった'],
          answer: '寒くなかった',
          explanation: 'い-adjectives drop い and add くなかった for past negative (or 寒くありませんでした).',
        },
        {
          prompt: 'Polite request ("Please write your name here"):',
          sentenceWithBlank: 'ここに 名前を [ _ ] ください。',
          options: ['書いて', '書いで', '書きて', '書いた'],
          answer: '書いて',
          explanation: 'く verbs take いて in the て-form: 書く → 書いて.',
        },
        {
          prompt: 'Prohibition ("You must not take photos here"):',
          sentenceWithBlank: 'ここで 写真を とっては [ _ ]。',
          options: ['いけません', 'かまいません', 'いいです', 'ありません'],
          answer: 'いけません',
          explanation: '〜てはいけません = must not ~.',
        },
        {
          prompt: 'Correct reading of 新しい ("new"):',
          sentenceWithBlank: '新しい = [ _ ]',
          options: ['あたらしい', 'しんしい', 'あたらくしい', 'なおしい'],
          answer: 'あたらしい',
          explanation: '新しい is read あたらしい.',
        },
      ],
    },
    {
      kind: 'free_output',
      heading: 'Volume 2 Free Output · Weekend Plans (N5)',
      jlptLevel: 'N5',
      prompt: 'Write 4 sentences describing what you did yesterday and what you want to do this weekend.',
      requirements: [
        'Use at least one past-tense verb (〜ました) and one past-negative adjective (〜くなかったです).',
        'Use 〜てform + ください or 〜たいです.',
      ],
      modelAnswer: 'きのうは さむくなかったです。ともだちと えいがを みました。とても おもしろかったです。こんしゅうまつは こうえんを さんぽしたいです。',
      modelEnglish: 'Yesterday was not cold. I watched a movie with a friend. It was very interesting. This weekend I want to take a walk in the park.',
      selfCheckRubric: [
        'Did I conjugate い-adjective past negative as 〜くなかったです (not *〜いじゃなかった)?',
        'Did I use と for "with a friend" and で/を properly?',
      ],
    },
  ],
  quickCheck: [
    {
      prompt: 'What is the て-form of 飲む (to drink)?',
      audioText: '飲んで',
      options: [
        { label: '飲んで (のんで)', isCorrect: true },
        { label: '飲いて (のいて)', isCorrect: false },
        { label: '飲って (のって)', isCorrect: false },
        { label: '飲みて (のみて)', isCorrect: false },
      ],
      gentleTip: 'む/ぶ/ぬ verbs become んで in the て-form.',
    },
  ],
};

export const VOLUME_3_MILESTONE: BookChapter = {
  id: 'v3_milestone_exam',
  partNumber: 3,
  partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan',
  chapterNumber: 197,
  title: 'Volume 3 Milestone Exam: JLPT N4 Readiness Check',
  subtitle: 'Verify plain-form conditionals, passive/causative, giving/receiving, and N4 kanji.',
  tag: 'Grammar',
  pages: [
    {
      kind: 'concept',
      heading: 'JLPT N4 Milestone Benchmarks',
      body: [
        'Volume 3 bridges basic polite Japanese and real intermediate expression: conditionals (たら/ば/と/なら), potential/passive/causative verbs, and くれる/あげる/もらう.',
        'Target accompanying study: ~300 cumulative Kanji and ~1,500 vocabulary words in SRS, plus natural-speed N4 listening dialogues.',
      ],
      takeaway: 'If you still hesitate on くれる vs. あげる or passive vs. causative, review those chapters before Volume 4.',
    },
    {
      kind: 'catalog_bridge',
      heading: 'Volume 3 Kanji & Vocab Mastery Vault (JLPT N4)',
      jlptLevel: 'N4',
      summary: 'Access the full JLPT N4 Kanji and Vocabulary catalogs to lock in ~300 cumulative kanji and ~1,500+ words.',
      targetKanji: '~200 N4 Kanji',
      targetVocab: '~1,500+ N4 Words',
    },
    {
      kind: 'jlpt_mock_exam',
      heading: 'Timed JLPT N4 Full-Section Readiness Exam',
      jlptLevel: 'N4',
      durationMinutes: 20,
      passingPercent: 75,
      sections: [
        {
          sectionTitle: 'Section 1 · 文字・語彙 (Kanji & Vocabulary)',
          questions: [
            {
              prompt: '「経験」の読み方として正しいものはどれですか。',
              options: ['けいけん', 'きゅうけん', 'けいげん', 'きょうけん'],
              answer: 'けいけん',
              explanation: '経験 (けいけん) = experience.',
            },
          ],
        },
        {
          sectionTitle: 'Section 2 · 文法 (Grammar)',
          questions: [
            {
              prompt: '明日 雨が ____、家にいます。',
              options: ['降ったら', '降ると', '降るなら', '降れば'],
              answer: '降ったら',
              explanation: '〜たら handles one-time future events naturally; 〜と cannot take volition.',
            },
            {
              prompt: '帰り道で 雨に ____。',
              options: ['降られました', '降らせました', '降れました', '降りました'],
              answer: '降られました',
              explanation: 'Adversative/suffering passive: 雨に降られました.',
            },
          ],
        },
        {
          sectionTitle: 'Section 3 · 読解・聴解 (Reading & Listening)',
          questions: [
            {
              prompt: '「ぜひ行きたいんですが、土曜日は姉の引っ越しを手伝わなければならないんです。」どうして行きませんか。',
              audioText: 'ぜひ行きたいんですが、土曜日は姉の引っ越しを手伝わなければならないんです。',
              options: [
                '姉の引っ越しを手伝うから',
                '山登りがきらいだから',
                '天気が悪いから',
                '仕事があるから',
              ],
              answer: '姉の引っ越しを手伝うから',
              explanation: '「〜んですが」 introduces an indirect refusal followed by the real reason.',
            },
          ],
        },
      ],
    },
    {
      kind: 'workbook_fill',
      heading: 'JLPT N4 Cumulative Mock Drill',
      instructions: 'Pick the exact N4 grammar pattern.',
      exercises: [
        {
          prompt: 'Conditionals ("If it rains tomorrow, I will stay home"):',
          sentenceWithBlank: '明日 雨が [ _ ]、家にいます。',
          options: ['降ったら', '降ると', '降るなら', '降れば'],
          answer: '降ったら',
          explanation: '〜たら handles one-time future events naturally; 〜と cannot be followed by volition/requests.',
        },
        {
          prompt: 'Receiving an action ("My friend kindly lent me a book"):',
          sentenceWithBlank: '友だちが 本を [ _ ]。',
          options: ['貸してくれました', '貸してあげました', '貸してもらいました', '借りました'],
          answer: '貸してくれました',
          explanation: 'Subject is 友だち (が), acting toward me → 〜てくれました.',
        },
        {
          prompt: 'Adversative passive ("I was rained on on my way home"):',
          sentenceWithBlank: '帰り道で 雨に [ _ ]。',
          options: ['降られました', '降らせました', '降れました', '降りました'],
          answer: '降られました',
          explanation: '降る → 降られる (suffering passive: 雨に降られた).',
        },
        {
          prompt: 'Try doing something ("I’ll try calling him once"):',
          sentenceWithBlank: '一度 電話して [ _ ]。',
          options: ['みます', 'おきます', 'しまいます', 'いきます'],
          answer: 'みます',
          explanation: '〜てみる = try ~ing to see what happens.',
        },
      ],
    },
    {
      kind: 'free_output',
      heading: 'Volume 3 Free Output · Advice & Past Experience (N4)',
      jlptLevel: 'N4',
      prompt: 'Write a short paragraph giving advice to a friend visiting Japan for the first time.',
      requirements: [
        'Include 〜たことがある (past experience) and 〜たら (conditional).',
        'Use 〜てみる or 〜ておく naturally.',
      ],
      modelAnswer: 'わたしは きょねん きょうとへ いったことがあります。もし 日本へ 来たら、でんしゃの カードを かっておいたほうが いいですよ。あと、おてらも みてみてください。',
      modelEnglish: 'I have been to Kyoto last year. If you come to Japan, you should buy a train card in advance. Also, please try seeing the temples.',
      selfCheckRubric: [
        'Did I use plain past + ことがある (行ったことがある)?',
        'Did I use 〜ておく for advance preparation?',
      ],
    },
  ],
  quickCheck: [
    {
      prompt: 'Which form means "to do something in advance for later"?',
      audioText: 'ておく',
      options: [
        { label: '〜ておく', isCorrect: true },
        { label: '〜てしまう', isCorrect: false },
        { label: '〜てみる', isCorrect: false },
        { label: '〜てくる', isCorrect: false },
      ],
      gentleTip: '〜ておく = prepare in advance (contracts to 〜とく in casual speech).',
    },
  ],
};

export const VOLUME_4_MILESTONE: BookChapter = {
  id: 'v4_milestone_exam',
  partNumber: 4,
  partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace',
  chapterNumber: 266,
  title: 'Volume 4 Milestone Exam: JLPT N3 Readiness Check',
  subtitle: 'Confirm keigo (尊敬語・謙譲語), causative-passive, and N3 nuance before N2–N1.',
  tag: 'Grammar',
  pages: [
    {
      kind: 'concept',
      heading: 'JLPT N3 Milestone Benchmarks',
      body: [
        'Volume 4 transitions you into authentic Japanese workplaces, keigo, and nuanced intermediate grammar (〜うちに, 〜おかげで, 〜せいで, 〜はずがない, causative-passive).',
        'Target accompanying study: ~650 cumulative Kanji and ~3,500 vocabulary words in SRS, plus unscripted N3 listening.',
      ],
      takeaway: 'Never mix 尊敬語 (elevating the listener/client) with 謙譲語 (humbling yourself).',
    },
    {
      kind: 'catalog_bridge',
      heading: 'Volume 4 Kanji & Vocab Mastery Vault (JLPT N3)',
      jlptLevel: 'N3',
      summary: 'Master the full JLPT N3 Kanji and Vocabulary catalogs to reach ~650 cumulative kanji and ~3,500+ words.',
      targetKanji: '~370 N3 Kanji',
      targetVocab: '~3,500+ N3 Words',
    },
    {
      kind: 'jlpt_mock_exam',
      heading: 'Timed JLPT N3 Full-Section Readiness Exam',
      jlptLevel: 'N3',
      durationMinutes: 25,
      passingPercent: 75,
      sections: [
        {
          sectionTitle: 'Section 1 · 文字・語彙 (Kanji & Vocabulary)',
          questions: [
            {
              prompt: '「誤解」の読み方として正しいものはどれですか。',
              options: ['ごかい', 'ごげ', 'ごうかい', 'きかい'],
              answer: 'ごかい',
              explanation: '誤解 (ごかい) = misunderstanding.',
            },
          ],
        },
        {
          sectionTitle: 'Section 2 · 文法 (Grammar)',
          questions: [
            {
              prompt: '（客先で）資料を ____。',
              options: ['拝見いたしました', 'ご覧になりました', 'お見えになりました', '召し上がりました'],
              answer: '拝見いたしました',
              explanation: '拝見する is humble (謙譲語) when YOU look at a client’s document.',
            },
            {
              prompt: '時間に厳しい彼だから、忘れる ____。',
              options: ['はずがない', 'わけだ', 'かもしれない', 'にちがいない'],
              answer: 'はずがない',
              explanation: '〜はずがない = there is no way / cannot be expected to.',
            },
          ],
        },
        {
          sectionTitle: 'Section 3 · 読解・聴解 (Reading & Listening)',
          questions: [
            {
              prompt: '「あと2部追加で印刷しておいてくれる？お茶は私が用意するから。」話し相手は何をしますか。',
              audioText: 'あと2部追加で印刷しておいてくれる？お茶は私が用意するから。',
              options: ['資料を2部印刷する', 'お茶を用意する', '電話をかける', '会議を中止する'],
              answer: '資料を2部印刷する',
              explanation: 'The speaker handles the tea (私が用意するから) and asks the listener to print 2 extra copies.',
            },
          ],
        },
      ],
    },
    {
      kind: 'workbook_fill',
      heading: 'JLPT N3 Cumulative Mock Drill',
      instructions: 'Select the accurate N3 keigo or grammar choice.',
      exercises: [
        {
          prompt: 'Humble form (謙譲語) when YOU look at a client’s document:',
          sentenceWithBlank: '資料を [ _ ]。',
          options: ['拝見いたしました', 'ご覧になりました', 'お見えになりました', '召し上がりました'],
          answer: '拝見いたしました',
          explanation: '拝見する is humble (謙譲語) for 見る; ご覧になる is respectful (尊敬語).',
        },
        {
          prompt: 'Respectful form (尊敬語) when asking a boss if they have already eaten:',
          sentenceWithBlank: '部長、もうお昼を [ _ ] か。',
          options: ['召し上がりました', 'いただきました', '参りました', '申しました'],
          answer: '召し上がりました',
          explanation: '召し上がる is respectful (尊敬語) for 食べる/飲む.',
        },
        {
          prompt: 'Negative blame ("Because of the traffic jam, I was late"):',
          sentenceWithBlank: '渋滞の [ _ ]、会議に遅れてしまった。',
          options: ['せいで', 'おかげで', 'ために', 'ばかりに'],
          answer: 'せいで',
          explanation: '〜せいで = because of (negative/blame); 〜おかげで = thanks to (positive).',
        },
        {
          prompt: 'Strong logical impossibility ("He is super punctual, so there’s no way he forgot"):',
          sentenceWithBlank: '時間に厳しい彼だから、忘れる [ _ ]。',
          options: ['はずがない', 'わけだ', 'かもしれない', 'にちがいない'],
          answer: 'はずがない',
          explanation: '〜はずがない = there is no way / cannot be expected to.',
        },
      ],
    },
    {
      kind: 'free_output',
      heading: 'Volume 4 Free Output · Polite Business Email (N3)',
      jlptLevel: 'N3',
      prompt: 'Write a 4-sentence workplace message thanking a manager/client for reviewing a document and promising a revised version tomorrow.',
      requirements: [
        'Use at least one 尊敬語 (e.g. ご覧になる) and one 謙譲語 (e.g. 拝見する / いたす).',
        'Include a cushion phrase (恐れ入りますが / お手数ですが).',
      ],
      modelAnswer: 'お世話になっております。先ほど資料を拝見いたしました。恐れ入りますが、修正版は明日お送りいたしますので、ご確認いただけますと幸いです。よろしくお願いいたします。',
      modelEnglish: 'Thank you for your continued support. I just reviewed the document. I apologize for the trouble, and I will send the revised version tomorrow, so I would appreciate your confirmation.',
      selfCheckRubric: [
        'Did I avoid using 尊敬語 (ご覧になる) for my own action?',
        'Did I use 謙譲語 (拝見する / お送りいたす) for my own actions toward the client?',
      ],
    },
  ],
  quickCheck: [
    {
      prompt: 'Which verb is the humble (謙譲語) form of 行く / 来る?',
      audioText: '参る',
      options: [
        { label: '参る (まいる)', isCorrect: true },
        { label: 'いらっしゃる', isCorrect: false },
        { label: 'おっしゃる', isCorrect: false },
        { label: 'なさる', isCorrect: false },
      ],
      gentleTip: '行く・来る → 尊敬語: いらっしゃる / 謙譲語: 参る.',
    },
  ],
};

export const VOLUME_5_N2_MILESTONE: BookChapter = {
  id: 'v5_n2_milestone_exam',
  partNumber: 5,
  partTitle: 'Volume 5 · Upper-Intermediate N2: Formal Structures & Nuance',
  chapterNumber: 350,
  title: 'Volume 5 Milestone Exam: JLPT N2 Comprehensive Diagnostic',
  subtitle: 'Verify N2 formal connectors, logical nuance (わけ/こと), and media reading before advancing to Volume 6 (N1).',
  tag: 'Grammar',
  pages: [
    {
      kind: 'concept',
      heading: 'JLPT N2 Readiness Checklist',
      body: [
        'Volume 5 covers Upper-Intermediate N2. Before stepping into Volume 6 (JLPT N1), ensure you have locked in N2 formal connectors (において・に関して・をめぐって), cause/trend patterns (につれて・つつある・かねない), and ~6,000+ cumulative vocabulary words.',
      ],
      takeaway: 'Pass the N2 catalog bridge and diagnostic below before starting Volume 6 (N1).',
    },
    {
      kind: 'catalog_bridge',
      heading: 'Volume 5 Kanji & Vocab Mastery Vault (JLPT N2)',
      jlptLevel: 'N2',
      summary: 'Drill the full JLPT N2 Kanji and Vocabulary catalogs before stepping into Volume 6 (N1).',
      targetKanji: '~400+ N2 Kanji',
      targetVocab: '~6,000+ Cumulative Words',
    },
    {
      kind: 'workbook_fill',
      heading: 'JLPT N2 Diagnostic Check',
      instructions: 'Select the accurate N2 grammar form.',
      exercises: [
        {
          prompt: 'Negative risk ("could very well cause an accident"):',
          sentenceWithBlank: '無理な運転を続ければ、大事故を招き [ _ ]。',
          options: ['かねない', 'かねる', 'わけがない', 'つつある'],
          answer: 'かねない',
          explanation: '〜かねない = might well happen (negative risk).',
        },
        {
          prompt: 'Gradual parallel change ("as technology advances, life changes"):',
          sentenceWithBlank: '技術が進歩する [ _ ]、働き方も大きく変わってきた。',
          options: ['につれて', 'ばかりに', 'に限って', 'ことになっている'],
          answer: 'につれて',
          explanation: '〜につれて = as A progresses, B changes along with it.',
        },
      ],
    },
    {
      kind: 'jlpt_mock_exam',
      heading: 'JLPT N2 Comprehensive Mock Exam',
      jlptLevel: 'N2',
      durationMinutes: 45,
      passingPercent: 70,
      sections: [
        {
          sectionTitle: 'Section 1 · Vocabulary & Kanji Precision',
          questions: [
            {
              prompt: '計画が順調に進んでいるので、来月にも新製品を発表できる（　）だ。',
              options: ['見込み', '仕組み', '申し込み', '意気込み'],
              answer: '見込み',
              explanation: '見込み (みこみ) = prospect / expectation.',
            },
            {
              prompt: 'この資料は重要な内容を含んでいるため、取り扱いには（　）の注意が必要だ。',
              options: ['細心', '安心', '感心', '熱心'],
              answer: '細心',
              explanation: '細心の注意 (さいしんのちゅうい) = utmost / meticulous care.',
            },
            {
              prompt: '経済状況の変化（　）、消費者の購買行動も大きく変わってきた。',
              options: ['に伴って', 'にかかわらず', 'どころか', 'にしては'],
              answer: 'に伴って',
              explanation: '〜に伴って = accompanying / along with.',
            },
          ],
        },
        {
          sectionTitle: 'Section 2 · N2 Grammar & ★ Sentence Ordering',
          questions: [
            {
              prompt: '実際に現地を訪れてみない（　）、本当の課題は見えてこない。',
              options: ['ことには', 'わけには', 'ばかりに', 'ものの'],
              answer: 'ことには',
              explanation: '〜ないことには 〜ない = unless X, Y cannot happen.',
            },
            {
              prompt: '年齢や経験を（　）、意欲のある方を広く募集しています。',
              options: ['問わず', '限らず', 'めぐって', '通じて'],
              answer: '問わず',
              explanation: '〜を問わず = regardless of.',
            },
            {
              prompt: '★ Ordering: 彼は緊張の　＿＿　＿＿　★　＿＿　しまった。 [1. 肝心な 2. あまり 3. 忘れて 4. 挨拶を]',
              options: ['挨拶を', 'あまり', '肝心な', '忘れて'],
              answer: '挨拶を',
              explanation: 'Order: 緊張の [あまり] [肝心な] ★[挨拶を] [忘れて] しまった。',
            },
          ],
        },
        {
          sectionTitle: 'Section 3 · Reading & Listening Synthesis',
          questions: [
            {
              prompt: '（読解）「業務の効率化は歓迎すべきだが、数字だけを追い求めるあまり、顧客との信頼関係がおろそかになっては本末転倒だ。」筆者の主張はどれか。',
              options: [
                'Efficiency should not come at the expense of customer trust',
                'Customer trust is less important than numerical targets',
                'Efficiency always destroys customer relationships',
                'Companies should stop measuring numbers completely',
              ],
              answer: 'Efficiency should not come at the expense of customer trust',
              explanation: '本末転倒だ ("putting the cart before the horse") warns against sacrificing trust for raw numbers.',
            },
            {
              prompt: '（聴解）上司：「会議は3時からですが、その前に資料の誤字だけ確認しておいてくれますか。」部下が最初にすべきことは？',
              audioText: 'かいぎはさんじからですが、そのまえにしりょうのごじだけかくにんしておいてくれますか',
              options: [
                'Check the handouts for typos before the 3 PM meeting',
                'Start the 3 PM meeting immediately',
                'Rewrite the entire presentation',
                'Cancel the meeting',
              ],
              answer: 'Check the handouts for typos before the 3 PM meeting',
              explanation: 'その前に資料の誤字だけ確認しておいて = check typos in the handouts beforehand.',
            },
          ],
        },
      ],
    },
  ],
  quickCheck: [
    {
      prompt: 'Which N2 pattern means "unable/hesitant to do something (polite refusal)"?',
      audioText: 'かねる',
      options: [
        { label: '〜かねる', isCorrect: true },
        { label: '〜かねない', isCorrect: false },
        { label: '〜つつある', isCorrect: false },
        { label: '〜ばかりに', isCorrect: false },
      ],
      gentleTip: '〜かねる = cannot bring oneself to / unable to; 〜かねない = might well happen (bad outcome).',
    },
  ],
};

export const VOLUME_5_MILESTONE: BookChapter = {
  id: 'v5_milestone_exam',
  partNumber: 6,
  partTitle: 'Volume 6 · Advanced N1 Mastery: Classical Stems, Reading & Exam Synthesis',
  chapterNumber: 372,
  title: 'Volume 6 Final Milestone: JLPT N1 Comprehensive Mock Exam',
  subtitle: 'Full N1 synthesis across classical auxiliaries, synonym precision, ★ ordering, comparative/info reading, and integrated listening.',
  tag: 'Grammar',
  pages: [
    {
      kind: 'concept',
      heading: 'JLPT N1 Final Readiness Standards',
      body: [
        'This final diagnostic tests the highest-frequency N1 traps: classical verb stems (すべく・せんばかり・せざるを得ない), formal concessions (とはいえ・ものの), and semantic precision (にほかならない vs. にすぎない).',
        'To convert book mastery into an official JLPT N1 pass, pair this volume with ~2,000+ Joyo Kanji, ~10,000 vocabulary words in SRS, and daily unscripted native audio (news, podcasts, lectures).',
      ],
      takeaway: 'Target 100% accuracy on classical stems and 4-option nuance drills before sitting the official N1.',
    },
    {
      kind: 'catalog_bridge',
      heading: 'Volume 6 Kanji & Vocab Mastery Vault (JLPT N1)',
      jlptLevel: 'N1',
      summary: 'Unlock and drill the complete JLPT N1 Kanji and Vocabulary catalogs to reach full ~2,136 Jōyō Kanji and ~10,000+ word readiness.',
      targetKanji: '~1,000+ N1 Kanji (2,136+ Total)',
      targetVocab: '~10,000+ Total Words',
    },
    {
      kind: 'jlpt_mock_exam',
      heading: 'Timed JLPT N1 Comprehensive Mock Exam (模擬試験)',
      jlptLevel: 'N1',
      durationMinutes: 110,
      passingPercent: 80,
      sections: [
        {
          sectionTitle: 'Section 1 · 文字・語彙 (N1 Kanji, Context & Synonyms)',
          questions: [
            {
              prompt: '「齟齬」の正しい読み方はどれですか。',
              options: ['そご', 'そそ', 'じょご', 'しょご'],
              answer: 'そご',
              explanation: '齟齬 (そご) = discrepancy / mismatch (N1 formal noun).',
            },
            {
              prompt: '「脆弱」の正しい読み方はどれですか。',
              options: ['ぜいじゃく', 'せじゃく', 'ぜいしゃく', 'きじゃく'],
              answer: 'ぜいじゃく',
              explanation: '脆弱 (ぜいじゃく) = fragile / vulnerable.',
            },
            {
              prompt: '予算が厳しく、計画の見直しを ____。',
              options: ['余儀なくされた', '禁じ得なかった', '極まりなかった', '踏まえていた'],
              answer: '余儀なくされた',
              explanation: '〜を余儀なくされる = be forced to (by external circumstances).',
            },
            {
              prompt: '「試行錯誤」に最も近い意味の表現はどれですか。',
              options: ['失敗と改善を繰り返すこと', '最初から完璧に設計すること', '他人の意見に盲目的に従うこと', '一度決めた方針を絶対に変えないこと'],
              answer: '失敗と改善を繰り返すこと',
              explanation: '試行錯誤 (しこうさくご) = trial and error.',
            },
            {
              prompt: '国民の不安を ____ するため、政府は詳細な説明を行った。',
              options: ['払拭', '踏襲', '網羅', '委嘱'],
              answer: '払拭',
              explanation: '不安・懸念を払拭する = dispel anxiety or concerns.',
            },
            {
              prompt: '記事の事実誤認について、翌日の紙面で ____ した。',
              options: ['訂正', '改正', '補償', '保障'],
              answer: '訂正',
              explanation: '誤りを訂正する = correct factual errors/typos (改正 is for laws; 補償 is financial compensation).',
            },
            {
              prompt: 'この論考は、先行研究をほぼ完全に ____ している。',
              options: ['網羅', '培う', '講じる', '損なう'],
              answer: '網羅',
              explanation: '網羅する = cover exhaustively.',
            },
            {
              prompt: '【用法】「一概に（いちがいに）」の使い方として最もよいものはどれか。',
              options: [
                '都市部の基準だけで、地方の教育水準を一概に評価することはできない。',
                '昨日は一概に雨が降ったので、試合が中止になった。',
                '彼は一概にピアノが上手で、コンクールで優勝した。',
                'この薬を飲めば、一概に熱が下がるはずだ。',
              ],
              answer: '都市部の基準だけで、地方の教育水準を一概に評価することはできない。',
              explanation: '一概に〜とは言えない／できない = cannot generalize sweeping statements without nuance.',
            },
            {
              prompt: '【用法】「培う（つちかう）」の使い方として最もよいものはどれか。',
              options: [
                '長年の現場経験を通じて培った判断力が、危機の場面で発揮された。',
                '駅前の新しいビルを培うために、来月から工事が始まる。',
                '冷蔵庫で冷やして培ったジュースをグラスに注いだ。',
                '会議の時間を30分培って、早めに出発することにした。',
              ],
              answer: '長年の現場経験を通じて培った判断力が、危機の場面で発揮された。',
              explanation: '培う collocates with abstract abilities, trust, or culture cultivated over time (判断力・技術・信頼).',
            },
            {
              prompt: '「抜本的」に最も近い意味の表現はどれか。',
              options: ['根本から徹底的に改める様子', '一時的に応急処置をする様子', '表面的なデザインだけを変える様子', '周囲の意見を聞かずに急ぐ様子'],
              answer: '根本から徹底的に改める様子',
              explanation: '抜本的 (ばっぽんてき) = fundamental, drastic (literally pulling out by the root).',
            },
          ],
        },
        {
          sectionTitle: 'Section 2 · 文法 (N1 Classical Stems, Register & ★ Ordering)',
          questions: [
            {
              prompt: '長年の課題を解決 ____、新たな制度が導入された。',
              options: ['すべく', 'するべく', 'せんばかり', 'すまじき'],
              answer: 'すべく',
              explanation: 'する contracts to す before べく (解決すべく = in order to resolve).',
            },
            {
              prompt: 'その真摯な演奏は、聴衆の心を打た ____。',
              options: ['ずにはおかない', 'ざるを得ない', 'かねない', 'てやまない'],
              answer: 'ずにはおかない',
              explanation: '〜ずにはおかない = cannot fail to move (inevitable emotional impact).',
            },
            {
              prompt: '今回の発見は、地道な研究の積み重ね ____。',
              options: ['にほかならない', 'にすぎない', 'を禁じ得ない', 'に堪えない'],
              answer: 'にほかならない',
              explanation: '〜にほかならない = is nothing other than ~.',
            },
            {
              prompt: '患者の秘密を漏らすとは、医師としてある ____ 行為だ。',
              options: ['まじき', 'べく', 'んばかり', 'ざる'],
              answer: 'まじき',
              explanation: 'あるまじき行為 = inexcusable conduct unbecoming of one’s role.',
            },
            {
              prompt: '【★並び替え】 効率を ＿ ＿ ★ ＿ なりかねない。（1. あまり 2. 追求する 3. 脆弱に 4. 社会が）',
              options: ['社会が (4)', 'あまり (1)', '追求する (2)', '脆弱に (3)'],
              answer: '社会が (4)',
              explanation: 'Order: 効率を 追求する(2) あまり(1) 社会が(4) 脆弱に(3) なりかねない — ★ in the 3rd slot is 社会が (4).',
            },
            {
              prompt: '新しい単語を覚える ____ 忘れてしまうので、復習が欠かせない。',
              options: ['そばから', 'や否や', 'が早いか', 'ともなく'],
              answer: 'そばから',
              explanation: '〜そばから = no sooner do I do A than it is undone repeatedly.',
            },
            {
              prompt: '漢字 ____、ひらがなさえ正しく書けない。',
              options: ['はおろか', 'に引き換え', 'きらいがあり', 'ものを'],
              answer: 'はおろか',
              explanation: '〜はおろか〜さえ〜ない = let alone A, not even B.',
            },
            {
              prompt: '一言謝れば済んだ ____、意地を張ったばかりに問題がこじれた。',
              options: ['ものを', 'だに', 'べからず', 'かたわら'],
              answer: 'ものを',
              explanation: '〜ものを expresses regretful counterfactual ("if only ~, it would have been fine").',
            },
            {
              prompt: '【★並び替え】 彼の提案が ＿ ＿ ★ ＿ とは 思わなかった。（1. ほど 2. 厳しく 3. 批判される 4. これ）',
              options: ['厳しく (2)', 'これ (4)', 'ほど (1)', '批判される (3)'],
              answer: '厳しく (2)',
              explanation: 'Order: 彼の提案が これ(4) ほど(1) 厳しく(2) 批判される(3) とは 思わなかった — ★ in the 3rd slot is 厳しく (2).',
            },
            {
              prompt: '【★並び替え】 制度を ＿ ＿ ★ ＿ 不可欠だ。（1. 運用する 2. 明確化が 3. 基準の 4. にあたって）',
              options: ['基準の (3)', '運用する (1)', 'にあたって (4)', '明確化が (2)'],
              answer: '基準の (3)',
              explanation: 'Order: 制度を 運用する(1) にあたって(4) 基準の(3) 明確化が(2) 不可欠だ — ★ in the 3rd slot is 基準の (3).',
            },
            {
              prompt: '【文章の文法】「新しい技術は生活の質を高めた。____、それに伴うプライバシーの侵害も深刻化している。」',
              options: ['反面', 'すなわち', 'それゆえ', 'ちなみに'],
              answer: '反面',
              explanation: '反面 (はんめん) = on the other hand / conversely, contrasting positive and negative aspects of the same phenomenon.',
            },
            {
              prompt: '【文章の文法】「調査結果を見る限り、若年層の活字離れが進んでいると言わざるを ____。」',
              options: ['得ない', 'おかない', 'かねない', 'やまない'],
              answer: '得ない',
              explanation: '〜ざるを得ない = cannot help but conclude / have no choice but to acknowledge.',
            },
          ],
        },
        {
          sectionTitle: 'Section 3 · 読解 (N1 Essay, Comparative & Info Retrieval)',
          questions: [
            {
              prompt: '「定型業務は機械に委ね、生み出された時間を人間ならではの思索という『余白』に還元すべきだ。」筆者の立場は？',
              options: [
                '効率化を手段として活かし、人間の思考の余白を守るべきだ',
                '機械化を全面的に止めて手作業に戻るべきだ',
                '人間の思索もすべて数値化して効率化すべきだ',
                '余白とは単なる休息時間のことを指す',
              ],
              answer: '効率化を手段として活かし、人間の思考の余白を守るべきだ',
              explanation: 'The author positions efficiency as a means (手段) to protect human contemplation (余白).',
            },
            {
              prompt: '【統合理解】A「週数回の対面勤務が不可欠」vs B「一律の出社義務は離職リスクがある」。両者の対立点は？',
              options: [
                '対面勤務を義務づけるべきかどうか',
                '在宅勤務で通勤時間が減るかどうか',
                'IT企業が存在するかどうか',
                '育児や介護が重要かどうか',
              ],
              answer: '対面勤務を義務づけるべきかどうか',
              explanation: 'A advocates mandatory in-person days; B argues against uniform office mandates.',
            },
            {
              prompt: '【情報検索】「開館は火〜日。高校生以下は保護者同伴でA区分のみ可。C区分は所属証明書があれば土日も可。」市外の研究者が土曜に使うには？',
              options: [
                '所属証明書を用意してC区分で予約する',
                '市外なので土曜は一切利用できない',
                '保護者同伴でA区分を予約する',
                '月曜日に予約なしで来館する',
              ],
              answer: '所属証明書を用意してC区分で予約する',
              explanation: 'C区分 permits weekend use with 所属証明書 regardless of city residency.',
            },
            {
              prompt: '「即答に慣れきった頭脳は、答えのない問いを前にすると、かえって思考を停止させがちだ。」筆者の懸念は？',
              options: [
                '答えがすぐ見つからない問題に対して考え続ける力が衰えること',
                '検索エンジンの処理速度が遅すぎること',
                'すべての問題に唯一の正解が存在しないこと',
                '専門書を読む人が増えすぎていること',
              ],
              answer: '答えがすぐ見つからない問題に対して考え続ける力が衰えること',
              explanation: 'かえって思考を停止させがちだ = ironically tends to stop thinking when facing unanswerable questions.',
            },
            {
              prompt: '「企業は教育投資をコストではなく中長期的な資本形成と位置づけ、勤務時間内の学習機会を保障すべきだ。」この文の趣旨は？',
              options: [
                '社員の学び直しは個人の余暇任せではなく企業の制度的投資として行うべきだ',
                '社員は自費で夜間に資格を取得する義務がある',
                '教育コストを削減して人件費に回すべきだ',
                '勤務時間中の学習は業務妨害にあたる',
              ],
              answer: '社員の学び直しは個人の余暇任せではなく企業の制度的投資として行うべきだ',
              explanation: 'Positions reskilling as corporate capital formation within working hours, not individual self-responsibility.',
            },
            {
              prompt: '「情報量が増えるほど、人は自説を裏付ける情報ばかりを集める確証バイアスを強めるきらいがある。」とあるが、対策として有効なのは？',
              options: [
                'あえて自分の仮説を揺さぶる反対意見にも意識的に触れること',
                'アルゴリズムが勧める記事だけを大量に読むこと',
                '情報収集を完全にやめて直感だけで判断すること',
                '賛成意見だけを集めて議論を打ち切ること',
              ],
              answer: 'あえて自分の仮説を揺さぶる反対意見にも意識的に触れること',
              explanation: 'Counteracting confirmation bias requires deliberately exposing oneself to opposing views.',
            },
            {
              prompt: '【傍線部】「原文を逐語的に写し取るほど、かえって受け手には空疎な響きしか届かない」とあるが、なぜか。',
              options: [
                '言語は社会ごとの認識の枠組みであり、字面だけを移しても文化的文脈や余韻が伝わらないから',
                '翻訳者は常に原文の意味を半分以下に省略しなければならないから',
                '辞書に掲載されている語彙はすべて時代遅れで不正確だから',
                '読者は原文よりも短い文章しか理解できないから',
              ],
              answer: '言語は社会ごとの認識の枠組みであり、字面だけを移しても文化的文脈や余韻が伝わらないから',
              explanation: 'Literal word-for-word copying ignores the cognitive and cultural framework embedded in each language.',
            },
            {
              prompt: '【内容理解（中文）】「リスクを完全に排除した無菌状態の公園は、一見快適に見えるが、想定外の利用者を静かに排除する装置として機能してしまう。」筆者の意図は？',
              options: [
                '過剰な管理は多様な他者との共存という公共空間の本質を損なうと警鐘を鳴らしている',
                '公園の安全対策やベンチの設置をすべて違法とすべきだと主張している',
                '利用者の快適さを最優先し、禁止事項をさらに増やすべきだと述べている',
                '公共空間は特定の目的を持つ人だけに開放するのが最も効率的だとしている',
              ],
              answer: '過剰な管理は多様な他者との共存という公共空間の本質を損なうと警鐘を鳴らしている',
              explanation: 'The author warns that zero-risk over-regulation turns public space into an exclusionary mechanism.',
            },
          ],
        },
        {
          sectionTitle: 'Section 4 · 聴解 (N1 Audio Main Idea, Quick Response & Integrated)',
          questions: [
            {
              prompt: '「確かに温度低下には有効だが、維持コストを軽視してはならない。したがって長期的な維持体制を前提とすべきだ。」筆者の主張は？',
              audioText: '確かに温度低下には有効だが、維持コストを軽視してはならない。したがって長期的な維持体制を前提とすべきだ。',
              options: [
                '長期的な維持管理体制を前提に設計を見直すべきだ',
                '温度低下の効果が全くないので廃止すべきだ',
                '維持コストは無視して面積だけ拡大すべきだ',
                '補助金を増やせば問題はすべて解決する',
              ],
              answer: '長期的な維持管理体制を前提に設計を見直すべきだ',
              explanation: 'Concession (確かに〜だが) followed by core thesis after したがって.',
            },
            {
              prompt: '「部長の承認が下りるかどうか、正直五分五分といったところですね。」への最も適切な応答は？',
              audioText: '部長の承認が下りるかどうか、正直五分五分といったところですね。',
              options: [
                'ええ、通るにせよ却下されるにせよ、代替案は用意しておきましょう。',
                'いいえ、五分では短すぎるので十分ください。',
                'はい、部長は必ず賛成するに決まっています。',
                'ええ、承認が下りたのでもう準備は不要ですね。',
              ],
              answer: 'ええ、通るにせよ却下されるにせよ、代替案は用意しておきましょう。',
              explanation: '五分五分 = fifty-fifty; 「〜にせよ〜にせよ」 naturally prepares for both outcomes.',
            },
            {
              prompt: '「今度の新規事業、佐藤さんがいないことには始まらないよ。」への最も適切な応答は？',
              audioText: '今度の新規事業、佐藤さんがいないことには始まらないよ。',
              options: [
                'ええ、彼女が戻ってこない限り、前に進められませんね。',
                'はい、佐藤さんがいなくてもすぐ開始しましょう。',
                'いいえ、佐藤さんはもう終わりましたよ。',
                'ええ、佐藤さんには秘密にしておきましょう。',
              ],
              answer: 'ええ、彼女が戻ってこない限り、前に進められませんね。',
              explanation: '〜ないことには始まらない = cannot begin unless Sato is present.',
            },
            {
              prompt: '【統合理解】図書館改修：A全館閉鎖1年、B順次閉鎖2年、C夜間工事、D駅前仮設。二人は「利用継続・騒音回避・賃料節約」を重視。選んだのは？',
              audioText: '受験生のために完全閉鎖は避けたいし、夜間工事は近隣の騒音苦情が心配。仮設スペースは賃料が高すぎますね。では工期は延びても順次改修で進めましょう。',
              options: [
                'B案（一階ずつ順次改修）',
                'A案（全館閉鎖で1年改修）',
                'C案（夜間工事のみ）',
                'D案（駅前仮設スペース）',
              ],
              answer: 'B案（一階ずつ順次改修）',
              explanation: 'A, C, and D are each eliminated by access, noise, and rent constraints, leaving B.',
            },
          ],
        },
      ],
    },
    {
      kind: 'free_output',
      heading: 'Volume 5 Free Output · N1 Formal Opinion Essay',
      jlptLevel: 'N1',
      prompt: 'Write a 4–5 sentence N1-register opinion paragraph on whether AI automation improves or harms human creativity.',
      requirements: [
        'Use formal written style (である / だ, not です・ます).',
        'Include at least two N1 patterns (e.g. 〜にほかならない, 〜つつある, 〜かねない, 〜とはいえ, 〜ずにはおかない).',
      ],
      modelAnswer: 'AIによる自動化が急速に普及しつつある現在、定型作業の負担が軽減された点は評価に値する。とはいえ、効率化を追求するあまり、人間が試行錯誤する「余白」まで失われれば、創造性の基盤が揺らぎかねない。重要なのは、技術を思考の代替ではなく拡張の手段として位置づけることにほかならない。',
      modelEnglish: 'Today, as AI automation spreads rapidly, the reduction of routine workload is worthy of praise. Even so, if in excessive pursuit of efficiency we lose even the "margin" for human trial and error, the foundation of creativity risks being shaken. What matters is nothing other than positioning technology as a means to extend—not replace—thought.',
      selfCheckRubric: [
        'Did I maintain consistent written/editorial register (である/だ) throughout?',
        'Did I use at least two N1 structures with accurate stem connections?',
        'Did I state a clear concession (とはいえ / 確かに〜が) before my conclusion?',
      ],
    },
    {
      kind: 'workbook_fill',
      heading: 'JLPT N1 Final Diagnostic Drill',
      instructions: 'Choose the single option that fits both grammar connection and N1 register.',
      exercises: [
        {
          prompt: 'Classical stem + purpose ("in order to reform the system"):',
          sentenceWithBlank: '長年の課題を解決 [ _ ]、新たな制度が導入された。',
          options: ['すべく', 'するべく', 'せんばかり', 'すまじき'],
          answer: 'すべく',
          explanation: 'する contracts to す before べく (解決すべく = in order to resolve).',
        },
        {
          prompt: 'Inevitable emotional impact ("cannot fail to move the audience"):',
          sentenceWithBlank: 'その真摯な演奏は、聴衆の心を打た [ _ ]。',
          options: ['ずにはおかない', 'ざるを得ない', 'かねない', 'てやまない'],
          answer: 'ずにはおかない',
          explanation: '〜ずにはおかない describes an irresistible emotional/causal impact; 〜ざるを得ない expresses external obligation.',
        },
        {
          prompt: 'Moral outrage ("conduct utterly unbecoming of a doctor"):',
          sentenceWithBlank: '患者の秘密を漏らすとは、医師としてある [ _ ] 行為だ。',
          options: ['まじき', 'べく', 'んばかり', 'ざる'],
          answer: 'まじき',
          explanation: 'あるまじき行為 = conduct utterly unbecoming of one’s role.',
        },
        {
          prompt: 'Precision nuance ("nothing other than the result of years of research"):',
          sentenceWithBlank: '今回の発見は、地道な研究の積み重ね [ _ ]。',
          options: ['にほかならない', 'にすぎない', 'を禁じ得ない', 'に堪えない'],
          answer: 'にほかならない',
          explanation: '〜にほかならない = is nothing other than ~ (vs. 〜にすぎない = is merely ~).',
        },
      ],
    },
  ],
  quickCheck: [
    {
      prompt: 'Which pattern means "could very well happen (risk of negative outcome)"?',
      audioText: 'かねない',
      options: [
        { label: '〜かねない', isCorrect: true },
        { label: '〜かねる', isCorrect: false },
        { label: '〜に足る', isCorrect: false },
        { label: '〜てやまない', isCorrect: false },
      ],
      gentleTip: '〜かねる = unable/hesitant to; 〜かねない = might well happen (negative risk).',
    },
  ],
};
