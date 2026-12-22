import { BookChapter } from './types';

export const VOLUME_2_LISTENING: BookChapter = {
  id: 'v2_jlpt_n5_listening',
  partNumber: 2,
  partTitle: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji',
  chapterNumber: 129,
  title: 'JLPT N5 Listening Lab (聴解): Task & Point Comprehension',
  subtitle: 'Train your ear to catch time, numbers, negated traps, and next actions without reading first.',
  tag: 'Listening',
  pages: [
    {
      kind: 'listening',
      heading: 'N5 Listening 1 · What Will the Student Do First?',
      jlptLevel: 'N5',
      taskType: '課題理解 (Task-Based)',
      scenario: 'A teacher is speaking to a student after class about tomorrow’s schedule.',
      script: [
        {
          speaker: '先生',
          japanese: '田中さん、あしたのテストは九時からですよ。でも、そのまえに八時半までに教室に来てください。',
          english: 'Tanaka, tomorrow’s test starts at 9:00. However, before that, please come to the classroom by 8:30.',
        },
        {
          speaker: '田中',
          japanese: 'はい、わかりました。あのう、辞書を持ってきてもいいですか。',
          english: 'Yes, understood. Um, may I bring a dictionary?',
        },
        {
          speaker: '先生',
          japanese: 'いいえ、テストのときは使えません。きょう家に帰ったら、きょうかしょの漢字をよく見ておいてくださいね。',
          english: 'No, you cannot use it during the test. When you go home today, please review the textbook kanji well.',
        },
      ],
      questions: [
        {
          question: '田中さんはあしたの何時までに教室に行かなければなりませんか。',
          options: ['8時30分', '9時', '8時', '9時30分'],
          answer: '8時30分',
          explanation: 'The test starts at 9:00, but the teacher says 「そのまえに八時半までに来てください」—classic N5 time-distractor trap.',
        },
        {
          question: '田中さんはきょう家に帰ってから何をしますか。',
          options: [
            'きょうかしょの漢字を復習する',
            '新しい辞書を買う',
            'テストの問題を作る',
            '教室をそうじする',
          ],
          answer: 'きょうかしょの漢字を復習する',
          explanation: 'The teacher instructs: 「きょうかしょの漢字をよく見ておいてくださいね」.',
        },
      ],
    },
    {
      kind: 'listening',
      heading: 'N5 Listening 2 · Quick Response at a Café',
      jlptLevel: 'N5',
      taskType: '即時応答 (Quick Response)',
      scenario: 'Listen to the short question and choose the most natural reply.',
      script: [
        {
          speaker: '店員',
          japanese: 'いらっしゃいませ。こちらでお召し上がりですか。お持ち帰りですか。',
          english: 'Welcome. Will you be eating here, or is it to go?',
        },
      ],
      questions: [
        {
          question: '店員の質問に対する最も自然な返事はどれですか。',
          options: [
            'ここで食べます。',
            'はい、食べませんでした。',
            'コーヒーを飲みますか。',
            'きのう来ました。',
          ],
          answer: 'ここで食べます。',
          explanation: '「こちらでお召し上がりですか (eat here?)」vs「お持ち帰りですか (take out?)」is answered with 「ここで食べます」 or 「持ち帰りでお願いします」.',
        },
      ],
    },
    {
      kind: 'listening',
      heading: 'N5 Listening 3 · Point Comprehension (Library Hours)',
      jlptLevel: 'N5',
      taskType: 'ポイント理解 (Point)',
      scenario: 'A student asks a librarian when the library closes on Saturdays.',
      script: [
        {
          speaker: '学生',
          japanese: 'すみません、図書館は何時まで開いていますか。',
          english: 'Excuse me, until what time is the library open?',
        },
        {
          speaker: '職員',
          japanese: '月曜日から金曜日までは夜の八時までです。でも、土曜日は五時までですよ。日曜日はお休みです。',
          english: 'Monday through Friday it is open until 8:00 PM. However, on Saturdays it is until 5:00 PM. We are closed on Sundays.',
        },
      ],
      questions: [
        {
          question: '土曜日の図書館は何時までですか。',
          options: ['五時', '八時', '六時', '休み'],
          answer: '五時',
          explanation: 'Weekdays are until 8:00, Sundays are closed, and Saturdays are until 5:00 (五時まで).',
        },
      ],
    },
  ],
  quickCheck: [
    {
      prompt: 'In JLPT listening, when a speaker mentions two times (e.g. 9:00 and 8:30), what should you listen for?',
      audioText: 'そのまえに',
      options: [
        { label: 'Order words like そのまえに / まず / でも', isCorrect: true },
        { label: 'Always pick the first number you hear', isCorrect: false },
        { label: 'Always pick the last number you hear', isCorrect: false },
        { label: 'Ignore all time words', isCorrect: false },
      ],
      gentleTip: 'Sequence markers (まず, そのまえに, でも, やっぱり) flip which option is actually correct.',
    },
  ],
};

export const VOLUME_3_LISTENING: BookChapter = {
  id: 'v3_jlpt_n4_listening',
  partNumber: 3,
  partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan',
  chapterNumber: 198,
  title: 'JLPT N4 Listening Lab (聴解): Rejections, Plans & Reasons',
  subtitle: 'Master N4 listening traps: せっかくですが, 〜ておく, and indirect refusals.',
  tag: 'Listening',
  pages: [
    {
      kind: 'listening',
      heading: 'N4 Listening 1 · Weekend Invitation & Indirect Refusal',
      jlptLevel: 'N4',
      taskType: 'ポイント理解 (Point)',
      scenario: 'Two coworkers are talking about Saturday’s hiking trip.',
      script: [
        {
          speaker: '山本',
          japanese: '佐藤さん、今度の土曜日、みんなで山へ登りに行くんですが、一緒に行きませんか。',
          english: 'Sato, this coming Saturday everyone is going mountain climbing—would you like to come along?',
        },
        {
          speaker: '佐藤',
          japanese: 'わあ、いいですね。ぜひ行きたいんですが、実は土曜日は姉の引っ越しを手伝わなければならないんです。',
          english: 'Wow, that sounds great. I’d really love to go, but actually on Saturday I have to help my older sister move.',
        },
        {
          speaker: '山本',
          japanese: 'そうですか。それは残念ですね。じゃあ、また次の機会にぜひ。',
          english: 'Is that so? That’s too bad. Well then, definitely next time.',
        },
      ],
      questions: [
        {
          question: '佐藤さんはどうして山へ行きませんか。',
          options: [
            '姉の引っ越しを手伝うから',
            '山登りがきらいだから',
            '天気が悪そうだから',
            '仕事が忙しいから',
          ],
          answer: '姉の引っ越しを手伝うから',
          explanation: '佐藤 says 「ぜひ行きたいんですが」 (sounds positive at first!) followed by 「実は…姉の引っ越しを手伝わなければならないんです」—a classic indirect Japanese refusal.',
        },
      ],
    },
    {
      kind: 'listening',
      heading: 'N4 Listening 2 · Task-Based (Hospital Reception)',
      jlptLevel: 'N4',
      taskType: '課題理解 (Task-Based)',
      scenario: 'A receptionist gives instructions to a first-time patient.',
      script: [
        {
          speaker: '受付',
          japanese: 'はじめてですね。まずこの紙に名前と住所を書いてください。それから、保険証をこちらに見せてください。あ、熱はあとで計りますから、今は座ってお待ちください。',
          english: 'First time, right? First, please write your name and address on this paper. After that, show your insurance card here. Oh, we will take your temperature later, so please sit and wait for now.',
        },
      ],
      questions: [
        {
          question: '患者さんは最初に何をしなければなりませんか。',
          options: [
            '紙に名前と住所を書く',
            '保険証をすぐに出す',
            '自分で熱を計る',
            '薬局へ行く',
          ],
          answer: '紙に名前と住所を書く',
          explanation: 'Listen for 「まず (first)」: 「まずこの紙に名前と住所を書いてください」.',
        },
      ],
    },
    {
      kind: 'listening',
      heading: 'N4 Listening 3 · Quick Response (Borrowing a Pen)',
      jlptLevel: 'N4',
      taskType: '即時応答 (Quick Response)',
      scenario: 'A classmate asks if they can borrow your pen.',
      script: [
        {
          speaker: 'クラスメート',
          japanese: 'すみません、ペンを忘れてしまったんですが、一本貸してもらえませんか。',
          english: 'Excuse me, I forgot my pen—could you lend me one?',
        },
      ],
      questions: [
        {
          question: '最も自然な返事はどれですか。',
          options: [
            'ええ、いいですよ。どうぞ。',
            'はい、借りてくださいました。',
            'いいえ、忘れませんでした。',
            'ええ、ペンをあげますか。',
          ],
          answer: 'ええ、いいですよ。どうぞ。',
          explanation: '「貸してもらえませんか (could you lend me?)」 is naturally accepted with 「ええ、いいですよ。どうぞ。」.',
        },
      ],
    },
  ],
  quickCheck: [
    {
      prompt: 'When someone replies 「ぜひ行きたいんですが…」 in Japanese, what usually follows?',
      audioText: '行きたいんですが',
      options: [
        { label: 'A polite refusal or scheduling conflict', isCorrect: true },
        { label: 'An enthusiastic confirmation of time', isCorrect: false },
        { label: 'A request for money', isCorrect: false },
        { label: 'Changing the subject to food', isCorrect: false },
      ],
      gentleTip: 'Ending with が… softens a refusal. Never stop listening after いいですね!',
    },
  ],
};

export const VOLUME_4_LISTENING: BookChapter = {
  id: 'v4_jlpt_n3_listening',
  partNumber: 4,
  partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace',
  chapterNumber: 267,
  title: 'JLPT N3 Listening Lab (聴解): Workplace Requests & Keigo',
  subtitle: 'Track who does what in 尊敬語/謙譲語 workplace dialogues and catch last-minute changes.',
  tag: 'Listening',
  pages: [
    {
      kind: 'listening',
      heading: 'N3 Listening 1 · Client Visit Preparation',
      jlptLevel: 'N3',
      taskType: '課題理解 (Task-Based)',
      scenario: 'A manager and a junior employee are preparing for a client meeting.',
      script: [
        {
          speaker: '課長',
          japanese: '鈴木さん、午後のA社との打ち合わせだけど、資料のコピーはもう済んだ？',
          english: 'Suzuki, regarding this afternoon’s meeting with Company A, are the handout copies finished yet?',
        },
        {
          speaker: '鈴木',
          japanese: 'はい、10部用意してあります。会議室の準備も終えました。',
          english: 'Yes, I have 10 copies prepared. I also finished setting up the conference room.',
        },
        {
          speaker: '課長',
          japanese: 'ありがとう。あ、さっきA社から連絡があって、先方が一人増えることになったんだ。悪いけど、あと2部追加で印刷しておいてくれる？お茶は私が用意するから。',
          english: 'Thanks. Oh, Company A just contacted us—one more person is coming on their side. Sorry to ask, but could you print 2 extra copies? I’ll prepare the tea.',
        },
      ],
      questions: [
        {
          question: '鈴木さんはこのあとまず何をしなければなりませんか。',
          options: [
            '資料を2部追加で印刷する',
            'A社に電話をかける',
            'お茶を用意する',
            '会議室を予約し直す',
          ],
          answer: '資料を2部追加で印刷する',
          explanation: 'The manager says 「あと2部追加で印刷しておいてくれる？」 and handles the tea himself (お茶は私が用意するから).',
        },
      ],
    },
    {
      kind: 'listening',
      heading: 'N3 Listening 2 · Main Idea (Train Delay Announcement)',
      jlptLevel: 'N3',
      taskType: '概要理解 (Main Idea)',
      scenario: 'Listen to a station announcement about a service change.',
      script: [
        {
          speaker: '駅員',
          japanese: 'まもなく3番線に急行電車が参りますが、強風の影響で、途中の桜駅までの運転となります。桜駅から先へお急ぎのお客様は、向かい側の2番線のバス代行案内をご利用ください。',
          english: 'The express train will soon arrive at Track 3, but due to strong winds it will only operate as far as Sakura Station. Passengers heading past Sakura Station in a hurry, please use the replacement bus guidance on Track 2 opposite.',
        },
      ],
      questions: [
        {
          question: 'このアナウンスが一番伝えたいことは何ですか。',
          options: [
            '強風のため電車は桜駅止まりで、その先は代行バスを使うこと',
            '3番線の電車が完全に運休になったこと',
            '桜駅へ行くには2番線のバスに乗らなければならないこと',
            '風が強いので駅構内から出られないこと',
          ],
          answer: '強風のため電車は桜駅止まりで、その先は代行バスを使うこと',
          explanation: 'The train still runs up to Sakura Station (桜駅までの運転), and passengers going beyond Sakura Station should use the replacement bus.',
        },
      ],
    },
    {
      kind: 'listening',
      heading: 'N3 Listening 3 · Quick Response (Keigo Offer)',
      jlptLevel: 'N3',
      taskType: '即時応答 (Quick Response)',
      scenario: 'A store clerk asks if you would like your purchase gift-wrapped.',
      script: [
        {
          speaker: '店員',
          japanese: 'プレゼント用にお包みいたしましょうか。',
          english: 'Shall I wrap this as a gift for you?',
        },
      ],
      questions: [
        {
          question: '最も自然な返事はどれですか。',
          options: [
            'はい、お願いします。',
            'いいえ、お包みください。',
            'はい、包みました。',
            'ええ、私が包んであげます。',
          ],
          answer: 'はい、お願いします。',
          explanation: '「〜いたしましょうか」 is a humble offer from staff; accept politely with 「はい、お願いします」 or decline with 「いいえ、そのままで結構です」.',
        },
      ],
    },
  ],
  quickCheck: [
    {
      prompt: 'In the dialogue, who will prepare the tea (お茶)?',
      audioText: 'お茶は私が用意するから',
      options: [
        { label: '課長 (the manager)', isCorrect: true },
        { label: '鈴木さん (the junior employee)', isCorrect: false },
        { label: 'A社 (the client)', isCorrect: false },
        { label: 'Nobody', isCorrect: false },
      ],
      gentleTip: 'Listen carefully to 「Xは私が〜するから」—it removes X from the other person’s to-do list.',
    },
  ],
};

export const VOLUME_5_LISTENING: BookChapter = {
  id: 'v5_jlpt_n1_listening',
  partNumber: 5,
  partTitle: 'Volume 5 · Advanced Expression & N2–N1 Grammar/Reading Mastery',
  chapterNumber: 357,
  title: 'JLPT N2–N1 Listening Lab (聴解): Lectures, Nuance & Policy Debates',
  subtitle: 'Practice N1 Main-Idea comprehension (概要理解) and subtle stance shifts in academic/business audio.',
  tag: 'Listening',
  pages: [
    {
      kind: 'listening',
      heading: 'N1 Listening 1 · Lecture on Urban Greening Policy',
      jlptLevel: 'N1',
      taskType: '概要理解 (Main Idea)',
      scenario: 'An urban planner gives a short talk on rooftop gardens in dense cities.',
      script: [
        {
          speaker: '講師',
          japanese: '近年、都市部のヒートアイランド現象を緩和する手段として、屋上緑化が注目を集めています。確かに、植物の蒸散作用によって建物表面の温度上昇を抑えられる点は評価に値します。',
          english: 'In recent years, rooftop greening has drawn attention as a way to mitigate the urban heat island effect. Certainly, the fact that plant transpiration suppresses temperature rise on building surfaces is worthy of praise.',
        },
        {
          speaker: '講師',
          japanese: 'しかしながら、維持管理にかかるコストや防水層の劣化リスクを軽視してはなりません。助成金だけで導入を後押ししても、数年後に管理が行き届かなくなり、かえって景観を損ねる事例が相次いでいるのです。',
          english: 'However, we must not underestimate maintenance costs and the risk of waterproofing layer degradation. Even if we push adoption with subsidies alone, there have been successive cases where upkeep falls short after a few years and actually harms the cityscape.',
        },
        {
          speaker: '講師',
          japanese: 'したがって、今後は設置面積の拡大そのものを競うのではなく、長期的な維持体制を前提とした設計へと発想を転換すべき時期に来ていると言えるでしょう。',
          english: 'Therefore, rather than competing over expanding installation area itself, we have reached the point where we should shift our thinking toward designs premised on long-term maintenance frameworks.',
        },
      ],
      questions: [
        {
          question: 'この講師が最も主張したいことは何ですか。',
          options: [
            '設置面積を増やすことより、長期的な維持管理を前提とした設計に転換すべきだ',
            '屋上緑化は温度低下の効果がないため、ただちに廃止すべきだ',
            '維持コストを下げるために、助成金をさらに増額するしかない',
            '景観を守るために、防水層の工事を禁止すべきだ',
          ],
          answer: '設置面積を増やすことより、長期的な維持管理を前提とした設計に転換すべきだ',
          explanation: 'In N1 概要理解, the speaker concedes a benefit (確かに〜評価に値します), introduces a counter-problem (しかしながら〜), and states the core thesis after したがって〜すべき時期に来ている.',
        },
      ],
    },
    {
      kind: 'listening',
      heading: 'N1 Listening 2 · Instant Response (即時応答)',
      jlptLevel: 'N1',
      taskType: '即時応答 (Quick Response)',
      scenario: 'Listen to a colleague’s formal remark and choose the single natural N1 response.',
      script: [
        {
          speaker: '同僚',
          japanese: '今回の企画、部長の承認が下りるかどうか、正直なところ五分五分といったところですね。',
          english: 'Honestly, whether this proposal gets the department head’s approval is pretty much fifty-fifty.',
        },
      ],
      questions: [
        {
          question: '最も適切な応答はどれですか。',
          options: [
            'ええ、通るにせよ却下されるにせよ、代替案は用意しておきましょう。',
            'いいえ、五分では短すぎるので十分ください。',
            'はい、部長は必ず賛成するに決まっています。',
            'ええ、承認が下りたのでもう準備は不要ですね。',
          ],
          answer: 'ええ、通るにせよ却下されるにせよ、代替案は用意しておきましょう。',
          explanation: '五分五分 (fifty-fifty) expresses uncertainty; 「〜にせよ〜にせよ (whether it passes or is rejected, let’s prepare a backup)」 is the natural N1 response.',
        },
      ],
    },
    {
      kind: 'listening',
      heading: 'N1 Listening 3 · Task & Point (Editorial Meeting)',
      jlptLevel: 'N1',
      taskType: 'ポイント理解 (Point)',
      scenario: 'Two editors discuss revising a feature article before print.',
      script: [
        {
          speaker: '編集長',
          japanese: 'この特集記事、取材データは申し分ないんだが、読者層を考えると専門用語が多すぎるきらいがあるね。図表を増やす案もあったけど、締め切りが明日じゃ物理的に無理だ。まずは導入部だけでも平易な表現に書き直してもらえるかな。',
          english: 'The reporting data for this feature article is impeccable, but considering our readership it tends to have too much jargon. There was an idea to add more charts, but with the deadline tomorrow that’s physically impossible. For now, could you rewrite at least the introduction in plainer language?',
        },
      ],
      questions: [
        {
          question: '編集長が部下に求めている修正はどれか。',
          options: [
            '導入部の専門用語を平易な表現に書き直すこと',
            '明日までに図表を大幅に増やすこと',
            '取材データを最初から取り直すこと',
            '記事の掲載を来週まで延期すること',
          ],
          answer: '導入部の専門用語を平易な表現に書き直すこと',
          explanation: 'Adding charts is ruled out (物理的に無理だ), and the editor asks: 「まずは導入部だけでも平易な表現に書き直してもらえるかな」.',
        },
      ],
    },
  ],
  quickCheck: [
    {
      prompt: 'In N1 概要理解 (main-idea) lectures, where does the speaker’s core thesis usually appear?',
      audioText: 'したがって',
      options: [
        { label: 'After concession + contrast markers like しかしながら…したがって', isCorrect: true },
        { label: 'Always in the very first sentence', isCorrect: false },
        { label: 'Only in the title', isCorrect: false },
        { label: 'Speakers never state a thesis in N1', isCorrect: false },
      ],
      gentleTip: 'Track the discourse arc: 確かに (concession) → しかしながら (problem) → したがって (thesis).',
    },
  ],
};

export const VOLUME_6_N1_LISTENING: BookChapter = {
  id: 'v6_jlpt_n1_listening_integrated',
  partNumber: 6,
  partTitle: 'Volume 6 · Advanced N1 Mastery: Classical Stems, Reading & Exam Synthesis',
  chapterNumber: 369,
  title: 'JLPT N1 Listening Lab II (統合理解・即時応答): Integrated Synthesis',
  subtitle: 'Master the hardest N1 listening section: synthesizing a formal briefing with a two-person debate, plus rapid idiom/keigo quick responses.',
  tag: 'Listening',
  pages: [
    {
      kind: 'listening',
      heading: 'N1 Listening 3 · Integrated Comprehension (統合理解): Municipal Library Renovation',
      jlptLevel: 'N1',
      taskType: '統合理解 (Integrated)',
      scenario: 'A city official explains four renovation plans, followed by a man and woman debating which plan to select.',
      script: [
        {
          speaker: '市担当者',
          japanese: '市民図書館の改修案は四つございます。A案は全館閉鎖して一年で一挙に改修する案、B案は一階ずつ順次閉鎖して二年かけて行う案、C案は夜間のみ工事を行い昼間は通常開館する案、D案は仮設スペースを駅前に設けて本体を二年かけて全面改修する案です。',
          english: 'There are four library renovation plans. Plan A closes the entire building for one year to finish at once. Plan B closes one floor at a time over two years. Plan C does construction only at night while staying open during the day. Plan D sets up a temporary space in front of the station while renovating the main building over two years.',
        },
        {
          speaker: '女性',
          japanese: '受験生や高齢者の利用が多いから、長期間まったく使えなくなるA案は避けたいところですね。',
          english: 'Since many students and seniors use it, we want to avoid Plan A, where it becomes completely unusable for a long period.',
        },
        {
          speaker: '男性',
          japanese: 'そうですね。ただ、C案の夜間工事は近隣が住宅街なので騒音苦情が紛糾しかねません。予算面ではD案の仮設スペースは賃料がかさみすぎるという指摘もありました。',
          english: 'True. However, Plan C’s night construction could spark noise complaints since it is a residential area. On budget, it was also pointed out that Plan D’s temporary space incurs excessive rent.',
        },
        {
          speaker: '女性',
          japanese: 'となると、工期は延びても騒音と予算の両方を抑えつつ、閲覧機能も維持できる案に絞られますね。では、その方向で理事会に諮りましょう。',
          english: 'In that case, even if the construction period is longer, we are narrowed down to the plan that keeps noise and budget down while maintaining reading access. Let’s propose that to the board.',
        },
      ],
      questions: [
        {
          question: '二人はどの案を理事会に提案することにしましたか。',
          options: ['B案（一階ずつ順次改修）', 'A案（全館閉鎖で一年改修）', 'C案（夜間工事のみ）', 'D案（駅前に仮設スペース）'],
          answer: 'B案（一階ずつ順次改修）',
          explanation: 'A is rejected (no access), C is rejected (night noise complaints), D is rejected (excessive rent), leaving B (longer 2-year schedule, low noise/cost, maintains access).',
        },
      ],
    },
    {
      kind: 'listening',
      heading: 'N1 Listening 4 · Rapid Quick Response (即時応答): Idioms & Keigo Traps',
      jlptLevel: 'N1',
      taskType: '即時応答 (Quick Response)',
      scenario: 'Three rapid-fire N1 conversational prompts testing idioms, implied refusal, and keigo directionality.',
      script: [
        {
          speaker: '同僚',
          japanese: '今度の新規プロジェクト、佐藤さんがいないことには始まらないよ。',
          english: 'As for this new project, it can’t even get started without Sato.',
        },
        {
          speaker: '上司',
          japanese: 'さっき部長がおっしゃっていた件、もう田中くんに伝えた？',
          english: 'Have you already told Tanaka about the matter the division chief mentioned earlier?',
        },
        {
          speaker: '取引先',
          japanese: 'お忙しいところ恐縮ですが、今週中のご回答は厳しいでしょうか。',
          english: 'I hate to impose while you are busy, but would a reply within this week be difficult?',
        },
      ],
      questions: [
        {
          question: '「佐藤さんがいないことには始まらないよ。」への最も適切な応答はどれか。',
          options: [
            'ええ、彼女が戻ってこない限り、前に進められませんね。',
            'いいえ、佐藤さんがいなくてもすぐ始めましょう。',
            'はい、佐藤さんはもう始まっていますよ。',
            'ええ、佐藤さんには内緒にしておきましょう。',
          ],
          answer: 'ええ、彼女が戻ってこない限り、前に進められませんね。',
          explanation: '〜ないことには〜ない = unless A happens, B cannot happen.',
        },
        {
          question: '「さっき部長がおっしゃっていた件、もう田中くんに伝えた？」への最も適切な応答はどれか。',
          options: [
            'すみません、まだですので、これからすぐ申し伝えます。',
            'はい、部長が私に申し上げました。',
            'いいえ、田中くんがおっしゃっていました。',
            'はい、さっき私がおっしゃいました。',
          ],
          answer: 'すみません、まだですので、これからすぐ申し伝えます。',
          explanation: '申し伝える (humble) is correct when relaying a superior’s words to a colleague.',
        },
      ],
    },
  ],
  quickCheck: [
    {
      prompt: 'In N1 統合理解 (Integrated Listening), how do you solve 4-option elimination tasks?',
      audioText: '統合理解',
      options: [
        { label: 'Jot down the 4 options during the briefing, then cross out each rejected option as the two speakers debate', isCorrect: true },
        { label: 'Ignore the first briefing and only listen to the final sentence', isCorrect: false },
        { label: 'Pick whichever option has the shortest description', isCorrect: false },
        { label: 'Wait until the question is read before looking at options', isCorrect: false },
      ],
      gentleTip: 'In JLPT N1 統合理解, taking structured 1-word notes on A/B/C/D during the monologue lets you eliminate 3 traps effortlessly.',
    },
  ],
};
