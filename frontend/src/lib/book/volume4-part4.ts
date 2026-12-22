import type { BookChapter } from './types';

export const VOLUME_4_PART4: BookChapter[] = [
  // =========================================================================
  // CHAPTER 313
  // =========================================================================
  {
    id: 'vol4-ch313',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 313,
    title: 'Deep Dive: Complete Keigo Architecture',
    subtitle: 'Master 丁寧語・尊敬語・謙譲語 and dodge the dreaded "double keigo" traps.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'The Three-Story House of Japanese Politeness',
        body: [
          'Imagine polite Japanese as a warm, well-organized three-story house. On the ground floor sits 丁寧語 (ていねいご, polite language)—your familiar 〜ます and 〜です endings, plus gentle prefixes like お茶 (おちゃ, tea) and ご飯 (ごはん, meal). You use this floor to show general respect to the listener in front of you, no matter who you are talking about.',
          'Climb up to the second floor and you enter 尊敬語 (そんけいご, honorific language). Think of 尊敬語 as a bright spotlight that lifts someone else—a customer, a teacher, or your boss—up onto a comfortable stage. You NEVER use 尊敬語 for yourself or your own family when speaking to outsiders, because lifting yourself up on stage would sound boastful!',
          'Now step down into the cozy, humble basement: 謙譲語 (けんじょうご, humble language). Here, you gently lower your own actions—or the actions of your own company team when speaking to a client—so the other person naturally stands higher by comparison. That is why the exact same verb "to go" becomes いらっしゃる when your client goes somewhere, and まいる or うかがう when you go to your client.',
          'The single biggest trap at N3 is mixing up who is doing the action, or worse, stacking two honorifics on the same verb—called 二重敬語 (にじゅうけいご, double keigo). For example, saying おっしゃられる (ossharareru) stacks the honorific verb おっしゃる ("to say") with the passive-honorific 〜られる. Even native speakers sometimes slip on this, so knowing the clean, single-layer forms makes your Japanese sound crisp and confident.',
          'Another classic exam and workplace trap is the "in-group vs. out-group" (ウチ・ソト) boundary. When you speak to a client from another company, your own manager Tanaka belongs to your in-group (ウチ), so you use humble language for Tanaka: 「田中はただいま席を外しております」 ("Tanaka has stepped away from his desk right now"), NOT honorific language!'
        ],
        comparison: {
          leftLabel: '尊敬語 (Lifting the Other Person)',
          leftText: '社長はもうお帰りになりましたか？ (Has the company president already gone home?)',
          rightLabel: '謙譲語 (Lowering Yourself)',
          rightText: '私は五時に失礼いたします。 (I will humbly excuse myself / head home at five.)'
        },
        takeaway: 'Keep 丁寧語 for general politeness, 尊敬語 strictly for elevating others, 謙譲語 strictly for lowering yourself, and never stack two honorifics onto one verb.'
      },
      {
        kind: 'items',
        heading: 'The Essential Keigo Verb Matrix',
        intro: 'Memorize these high-frequency irregular verbs—they account for 80% of real-world workplace and N3 exam keigo.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch313-irassharu',
            japanese: 'いらっしゃる',
            romaji: 'irassharu',
            english: 'to go / come / be (Respectful 尊敬語)',
            whyAndHow: 'Replaces 行く, 来る, and いる for guests, bosses, and clients. Polite form is いらっしゃいます (not いらっしゃります).'
          },
          {
            id: 'ch313-mairu',
            japanese: '参る（まいる）',
            romaji: 'mairu',
            english: 'to go / come (Humble 謙譲語)',
            whyAndHow: 'Replaces 行く and 来る for yourself. Often heard on train announcements: 「電車がまいります」 ("The train is arriving").'
          },
          {
            id: 'ch313-ukagau',
            japanese: '伺う（うかがう）',
            romaji: 'ukagau',
            english: 'to visit / ask / hear (Humble 謙譲語)',
            whyAndHow: 'Replaces 行く/来る when visiting someone, and 聞く when asking a question or hearing something from a superior.'
          },
          {
            id: 'ch313-ossharu',
            japanese: 'おっしゃる',
            romaji: 'ossharu',
            english: 'to say (Respectful 尊敬語)',
            whyAndHow: 'Replaces 言う for someone you respect. Never add 〜られる to make おっしゃられる—that is double keigo!'
          },
          {
            id: 'ch313-mousu',
            japanese: '申す・申し上げる',
            romaji: 'mousu / moushiageru',
            english: 'to say / tell (Humble 謙譲語)',
            whyAndHow: 'Used when giving your own name (「山田と申します」) or humbly telling a superior something (「申し上げます」).'
          },
          {
            id: 'ch313-goran',
            japanese: 'ご覧になる（ごらんになる）',
            romaji: 'goran ni naru',
            english: 'to look at / see / watch (Respectful 尊敬語)',
            whyAndHow: 'Replaces 見る for others. Its humble twin for yourself is 拝見する (はいけんする, "to humbly view/read").'
          },
          {
            id: 'ch313-itadaku',
            japanese: 'いただく',
            romaji: 'itadaku',
            english: 'to eat / drink / receive (Humble 謙譲語)',
            whyAndHow: 'Replaces 食べる, 飲む, and もらう. Its respectful twin for the other person is 召し上がる (めしあがる) for eating/drinking.'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Regular Keigo Formulas (When There Is No Special Verb)',
        formula: 'Respectful: お + V-stem + になる ｜ Humble: お + V-stem + する / いたす',
        formulaMeaning: 'Turn any regular Group 1 or Group 2 verb into respectful or humble speech.',
        whyItWorks: 'When a verb does not have a special irregular keigo twin (like 書く, 待つ, or 確認する), Japanese wraps the verb stem (the ます-form without ます) in a gentle お〜 or ご〜 frame. Use になる to lift the other person, and する/いたす to lower yourself. For Sino-Japanese する-nouns (連絡, 確認, 案内), swap お for ご: ご連絡になる / ご連絡いたします.',
        examples: [
          {
            japanese: '少しお待ちになってください。',
            romaji: 'Sukoshi o-machi ni natte kudasai.',
            english: 'Please wait just a moment. (Respectful)',
            breakdown: '待つ → stem 待ち → お待ちになる ("to kindly wait")'
          },
          {
            japanese: '資料をお送りいたします。',
            romaji: 'Shiryou o o-okuri itashimasu.',
            english: 'I will humbly send the documents.',
            breakdown: '送る → stem 送り → お送りいたす ("to humbly send")'
          },
          {
            japanese: '明日、こちらからご連絡いたします。',
            romaji: 'Ashita, kochira kara go-renraku itashimasu.',
            english: 'We will contact you tomorrow from our side.',
            breakdown: '連絡する (する-noun) → ご + 連絡 + いたす'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Spotting & Avoiding Double Keigo (二重敬語)',
        tipTitle: 'One Respectful Layer Is Clear; Two Layers Sound Tangled',
        body: [
          'In Japanese workplaces, nervous newcomers often try to sound extra polite by piling two honorific patterns onto a single verb. Unfortunately, instead of sounding super polite, double keigo (二重敬語) sounds clunky and grammatically off-balance.',
          'The most famous culprit is combining an already-respectful verb like いらっしゃる, おっしゃる, or ご覧になる with 〜られる or お〜になる. For example, ご覧になられる stacks ご覧になる with 〜られる. Another common slip in shops is お読みになられる instead of お読みになる.',
          'The golden rule is delightfully simple: count the honorific markers on each verb. Once you have ONE respectful or humble marker on the verb, stop! Your sentence is already dressed in its finest suit.'
        ],
        commonMistake: {
          wrong: '部長はさっきおっしゃられました。 (Double keigo: おっしゃる + られる)',
          right: '部長はさっきおっしゃいました。 (Clean, natural single-layer 尊敬語)',
          why: 'おっしゃる is already a full respectful verb meaning "to say." Adding 〜られる doubles the honorific layer unnecessarily.'
        }
      },
      {
        kind: 'dialogue',
        heading: 'At Reception: Welcoming a Visiting Client',
        setting: 'A Tokyo office lobby. Sato (reception/staff) greets Tanaka-sama from a partner company.',
        lines: [
          {
            speaker: '佐藤（職員）',
            japanese: 'いらっしゃいませ。田中様でいらっしゃいますか。',
            romaji: 'Irasshaimase. Tanaka-sama de irasshaimasu ka.',
            english: 'Welcome. Are you Mr./Ms. Tanaka?'
          },
          {
            speaker: '田中（お客様）',
            japanese: 'はい、田中です。鈴木部長はいらっしゃいますか。',
            romaji: 'Hai, Tanaka desu. Suzuki-buchou wa irasshaimasu ka.',
            english: 'Yes, I am Tanaka. Is Director Suzuki in?'
          },
          {
            speaker: '佐藤（職員）',
            japanese: '恐れ入ります。鈴木はただいま電話中でございます。すぐにお呼びいたしますので、こちらでお待ちいただけますか。',
            romaji: 'Osoreirimasu. Suzuki wa tadaima denwachuu de gozaimasu. Sugu ni o-yobi itashimasu node, kochira de o-machi itadakemasu ka.',
            english: 'I beg your pardon. Suzuki is on the phone right now. I will call him immediately, so could I have you wait here?'
          },
          {
            speaker: '田中（お客様）',
            japanese: 'わかりました。資料を拝見しながら待ちます。',
            romaji: 'Wakarimashita. Shiryou o haiken shinagara machimasu.',
            english: 'Understood. I will wait while looking over the materials.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Choose the Clean Keigo Form',
        instructions: 'Select the natural, error-free keigo expression for each situation.',
        exercises: [
          {
            prompt: 'Ask a guest politely if they have already seen the new catalog.',
            sentenceWithBlank: '新しいカタログはもう＿＿＿か。',
            options: ['ご覧になりました', 'ご覧になられました', '拝見しました', '見られました'],
            answer: 'ご覧になりました',
            explanation: 'ご覧になる is the clean respectful verb for "to see." ご覧になられました is double keigo, and 拝見する is humble (for yourself).'
          },
          {
            prompt: 'Tell a client that your own manager (Yamada) will arrive shortly.',
            sentenceWithBlank: '担当の山田はまもなくこちらへ＿＿＿。',
            options: ['まいります', 'いらっしゃいます', 'お越しになります', 'おっしゃいます'],
            answer: 'まいります',
            explanation: 'Because Yamada is in your own company (ウチ) and you are speaking to a client (ソト), you use the humble verb まいる!'
          },
          {
            prompt: 'Humbly offer to carry a customer’s heavy bag.',
            sentenceWithBlank: '重いお荷物ですね。私が＿＿＿。',
            options: ['お持ちいたします', 'お持ちになります', '持たれます', '召し上がります'],
            answer: 'お持ちいたします',
            explanation: 'You are doing the action for the customer, so use the humble pattern お + V-stem + いたす → お持ちいたします.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Polite Workplace Sentence',
        instructions: 'Arrange the tiles into natural, accurate keigo.',
        exercises: [
          {
            englishPrompt: 'I will check the schedule and contact you tomorrow.',
            tiles: ['確認の上、', 'スケジュールを', 'ご連絡いたします。', '明日'],
            correctSentence: 'スケジュールを確認の上、明日ご連絡いたします。',
            romaji: 'Sukejuuru o kakunin no ue, ashita go-renraku itashimasu.',
            explanation: 'First state what you will check (スケジュールを確認の上、), then when and how you will humbly contact them (明日ご連絡いたします).'
          },
          {
            englishPrompt: 'What did the professor say about the report?',
            tiles: ['先生は', '何とおっしゃいましたか。', 'レポートに', 'ついて'],
            correctSentence: '先生はレポートについて何とおっしゃいましたか。',
            romaji: 'Sensei wa repooto ni tsuite nan to osshaimashita ka.',
            explanation: 'Topic (先生は) + about the report (レポートについて) + respectful question (何とおっしゃいましたか).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which sentence contains a "double keigo" (二重敬語) mistake?',
        audioText: 'おっしゃられました',
        options: [
          { label: '社長は明日いらっしゃいます。', isCorrect: false },
          { label: '社長はそうおっしゃられました。', sublabel: 'stacks おっしゃる + られる', isCorrect: true },
          { label: '明日、社長のお宅へ伺います。', isCorrect: false },
          { label: '資料をお送りいたします。', isCorrect: false }
        ],
        gentleTip: 'おっしゃる is already respectful, so adding 〜られる creates double keigo. Simply say おっしゃいました.'
      },
      {
        prompt: 'You are speaking to a client on the phone. How do you say your own boss Tanaka is currently out of the office?',
        audioText: '田中はただいま外出しております。',
        options: [
          { label: '田中さんは今お出かけになっています。', isCorrect: false },
          { label: '田中はただいま外出しております。', sublabel: 'Drops さん + uses humble ております', isCorrect: true },
          { label: '田中部長は外出されました。', isCorrect: false },
          { label: '田中様はいらっしゃいません。', isCorrect: false }
        ],
        gentleTip: 'To an outside client, your boss belongs to your in-group (ウチ). Drop さん/様 and use humble language!'
      },
      {
        prompt: 'What is the humble (謙譲語) counterpart of 見る ("to see/read")?',
        audioText: '拝見する',
        options: [
          { label: 'ご覧になる', isCorrect: false },
          { label: '拝見する', sublabel: 'はいけんする', isCorrect: true },
          { label: '召し上がる', isCorrect: false },
          { label: '伺う', isCorrect: false }
        ],
        gentleTip: 'ご覧になる is respectful (for others), while 拝見する is humble (for yourself looking at someone else’s letter, work, or materials).'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 314
  // =========================================================================
  {
    id: 'vol4-ch314',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 314,
    title: 'Deep Dive: Cushion Phrases & Soft Refusals',
    subtitle: 'Say "no," ask big favors, and disagree gracefully without bruising feelings.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Why Japanese "No" Sounds Like a Soft Pillow',
        body: [
          'In many English-speaking cultures, a clear, brisk "No, I can’t make it on Friday" is considered honest and efficient. In Japan, however, dropping a flat いいえ or 無理です (むりです, "impossible") directly onto someone can feel like slamming a wooden door in their face—even when everyone knows the answer is no.',
          'Instead, Japanese speakers wrap refusals and tough requests in クッション言葉 (くっしょんことば, cushion phrases). Just as bubble wrap protects a fragile teacup in the mail, a cushion phrase like 恐れ入りますが (おそれいりますが, "I’m terribly sorry to trouble you, but...") or せっかくですが ("It’s so kind of you, but...") absorbs the shock before the real message arrives.',
          'Notice the tiny particle が or けれど at the end of almost every soft refusal! In textbooks, we learn that が means "but." In real conversation, Japanese speakers often trail off right after ちょっと… or 〜んですが…, letting the silence do the heavy lifting. The listener immediately understands the gentle "no" without anyone having to utter a harsh word.',
          'Another wonderful tool is せっかく (sekkaku, "with great effort / kindly"). When a friend invites you to dinner and you have to decline, starting with せっかくお誘いいただいたのに ("Even though you kindly went to the trouble of inviting me") shows that you genuinely treasure the invitation, even though your schedule won’t cooperate.',
          'At N3, mastering soft refusals isn’t just about politeness—it’s a listening superpower! On the JLPT and in daily life, when someone says 「今週はちょっと…」 ("This week is a little...") or 「検討させていただきます」 ("We will humbly consider it"), you need to hear the polite "no" hiding inside the velvet glove.'
        ],
        comparison: {
          leftLabel: 'Blunt (Sounds Harsh)',
          leftText: '金曜日は行けません。忙しいですから。 (I cannot go Friday. Because I am busy.)',
          rightLabel: 'Cushioned & Graceful',
          rightText: 'せっかくのお誘いなんですが、金曜日はちょっと都合が悪くて… (It’s such a kind invitation, but Friday is a bit inconvenient...)'
        },
        takeaway: 'Wrap tough requests and refusals in a cushion phrase (恐れ入りますが / せっかくですが), give a soft reason, and trail off gently with 〜て or 〜んですが.'
      },
      {
        kind: 'items',
        heading: 'Essential Cushion Phrases (クッション言葉)',
        intro: 'Keep these five velvet cushions in your pocket for requests, interruptions, and refusals.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch314-osoreirimasu',
            japanese: '恐れ入りますが…',
            romaji: 'Osoreirimasu ga...',
            english: 'I am very sorry to trouble you, but...',
            whyAndHow: 'The gold-standard workplace cushion before asking a favor, asking someone to wait, or declining politely.'
          },
          {
            id: 'ch314-moushiwake',
            japanese: '申し訳ございませんが…',
            romaji: 'Moushiwake gozaimasen ga...',
            english: 'I sincerely apologize, but...',
            whyAndHow: 'Stronger than すみませんが. Used when you have to turn down a customer’s request or deliver bad news.'
          },
          {
            id: 'ch314-sekkaku',
            japanese: 'せっかくですが…',
            romaji: 'Sekkaku desu ga...',
            english: 'It is very kind of you, but...',
            whyAndHow: 'Acknowledges the other person’s effort or invitation warmly before declining. Crucial for social invitations!'
          },
          {
            id: 'ch314-sashitsukae',
            japanese: '差し支えなければ…',
            romaji: 'Sashitsukae nakereba...',
            english: 'If it isn’t any trouble / If you don’t mind...',
            whyAndHow: 'Placed right before a personal or sensitive question (like asking someone’s reason, age, or schedule).'
          },
          {
            id: 'ch314-oimotome',
            japanese: 'あいにくですが…',
            romaji: 'Ainiku desu ga...',
            english: 'Unfortunately... / Regrettably...',
            whyAndHow: 'Used when timing or stock does not line up—for instance, a sold-out item or an unavailable staff member.'
          },
          {
            id: 'ch314-tsugou',
            japanese: '都合が悪い（つごうがわるい）',
            romaji: 'tsugou ga warui',
            english: 'inconvenient / doesn’t work for my schedule',
            whyAndHow: 'Much softer than 忙しい ("busy") or できない ("can’t"). Blames the schedule rather than your willingness.'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'The 3-Step Soft Refusal Formula',
        formula: '[Cushion / Appreciation] ＋ [Vague Reason + ちょっと] ＋ [Apology / Trail-off]',
        formulaMeaning: 'Decline an invitation or request while keeping the relationship warm.',
        whyItWorks: 'Japanese refusals follow a predictable rhythm: (1) Thank or cushion first so the listener feels valued, (2) give a soft, non-confrontational reason (often using 都合が悪い or 予定がある + ちょっと), and (3) end with an unfinished 〜て or 〜ので, or a polite apology like 申し訳ありません.',
        examples: [
          {
            japanese: 'せっかくのお誘いですが、その日はちょっと用事がありまして…。',
            romaji: 'Sekkaku no o-sasoi desu ga, sono hi wa chotto youji ga arimashite...',
            english: 'Thank you so much for the invitation, but I have an errand that day so...',
            breakdown: 'せっかくのお誘いですが (appreciation) + その日はちょっと用事がありまして… (soft reason + trail-off)'
          },
          {
            japanese: '申し訳ございませんが、ご希望には添いかねます。',
            romaji: 'Moushiwake gozaimasen ga, go-kibou ni wa soikanemasu.',
            english: 'I am terribly sorry, but we are unable to meet your request.',
            breakdown: '申し訳ございませんが (apology cushion) + 〜かねます (formal "unable to")'
          },
          {
            japanese: 'お気持ちはありがたいのですが、今回は遠慮させていただきます。',
            romaji: 'O-kimochi wa arigatai no desu ga, konkai wa enryo sasete itadakimasu.',
            english: 'I truly appreciate your thoughtfulness, but I will humbly decline this time.',
            breakdown: 'お気持ちはありがたいのですが (gratitude) + 遠慮させていただきます (graceful "decline")'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Reading Between the Lines: "Maybe" Often Means "No"',
        tipTitle: 'How to Spot a Gentle "No" in Conversation',
        body: [
          'If you ask a Japanese colleague out for drinks and they reply, 「そうですね、ちょっとスケジュールを確認してみます」 ("Let’s see, I’ll check my schedule"), don’t be surprised if the answer turns out to be no. Buying time with 確認します or 考えさせてください ("Let me think about it") is a classic way to avoid saying no on the spot.',
          'Another famous phrase is 「前向きに検討します」 (まえむきにけんとうします, "We will consider it positively"). In business Japanese, this can genuinely mean they will look into it—or it can be a polite way of shelving a proposal without embarrassing the presenter. Watch the speaker’s tone and whether they suggest a concrete next date!',
          'When YOU want to say yes, be crystal clear and enthusiastic with 「ぜひ！」 ("By all means!") or 「喜んで！」 ("Gladly!"). When you need to say no, never feel guilty about trailing off with ちょっと…—you are speaking fluent, considerate Japanese.'
        ],
        commonMistake: {
          wrong: 'いいえ、その日は無理です。 (Direct refusal to a coworker or client)',
          right: 'すみません、その日はちょっと都合が悪くて…。 (Soft, relationship-preserving refusal)',
          why: 'Saying いいえ + 無理です sounds abrupt and cold. Blaming 都合 (circumstances/schedule) and trailing off with 〜て leaves the door open for next time.'
        }
      },
      {
        kind: 'dialogue',
        heading: 'Declining a Weekend Invitation Gracefully',
        setting: 'After work near Shinjuku Station. Aiko invites her colleague Kenji to a weekend barbecue.',
        lines: [
          {
            speaker: '愛子',
            japanese: '健二さん、今度の日曜日にみんなでバーベキューをするんですけど、来ませんか。',
            romaji: 'Kenji-san, kondo no nichiyoubi ni minna de baabekyuu o suru n desu kedo, kimasen ka.',
            english: 'Kenji, we are all having a barbecue this coming Sunday—would you like to come?'
          },
          {
            speaker: '健二',
            japanese: 'わあ、楽しそうですね！せっかくのお誘いなんですけど、日曜日はちょっと先約がありまして…。',
            romaji: 'Waa, tanoshisou desu ne! Sekkaku no o-sasoi nan desu kedo, nichiyoubi wa chotto senyaku ga arimashite...',
            english: 'Whoa, that sounds fun! Thank you so much for inviting me, but I have a prior engagement on Sunday so...'
          },
          {
            speaker: '愛子',
            japanese: 'あ、そうなんですか。残念です。',
            romaji: 'A, sou nan desu ka. Zannen desu.',
            english: 'Oh, is that right? That’s a shame.'
          },
          {
            speaker: '健二',
            japanese: 'すみません。また次の機会にぜひ誘ってください！',
            romaji: 'Sumimasen. Mata tsugi no kikai ni zehi sasotte kudasai!',
            english: 'Sorry about that. Please definitely invite me again next time!'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Pick the Right Cushion',
        instructions: 'Choose the most natural cushion phrase or soft refusal for each situation.',
        exercises: [
          {
            prompt: 'You want to ask a customer for their phone number politely.',
            sentenceWithBlank: '＿＿＿、お電話番号をお伺いできますか。',
            options: ['差し支えなければ', 'せっかくですが', 'あいにくですが', '無理ですが'],
            answer: '差し支えなければ',
            explanation: '差し支えなければ ("If you don’t mind / If it causes no inconvenience") is the ideal cushion before asking for personal details.'
          },
          {
            prompt: 'A friend offers you homemade cake, but you are completely full.',
            sentenceWithBlank: '＿＿＿、今お腹がいっぱいで…。',
            options: ['せっかくですが', '差し支えなければ', 'あいにくですが', 'どういたしまして'],
            answer: 'せっかくですが',
            explanation: 'せっかくですが ("It’s so kind of you, but...") honors the friend’s effort before you gently decline.'
          },
          {
            prompt: 'A customer asks for a blue jacket, but it is out of stock.',
            sentenceWithBlank: '＿＿＿、青いジャケットはただいま品切れとなっております。',
            options: ['あいにくですが', 'せっかくですが', '差し支えなければ', 'ぜひ'],
            answer: 'あいにくですが',
            explanation: 'あいにくですが ("Unfortunately...") is the standard polite way to deliver bad news about availability or timing.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Assemble the Soft Refusal',
        instructions: 'Put the tiles in order to create a smooth, polite refusal.',
        exercises: [
          {
            englishPrompt: 'I’m terribly sorry to trouble you, but could you wait a little longer?',
            tiles: ['もう少し', '恐れ入りますが、', 'お待ちいただけますか。'],
            correctSentence: '恐れ入りますが、もう少しお待ちいただけますか。',
            romaji: 'Osoreirimasu ga, mou sukoshi o-machi itadakemasu ka.',
            explanation: 'Start with the cushion 恐れ入りますが、, then add the degree (もう少し) and the polite request (お待ちいただけますか).'
          },
          {
            englishPrompt: 'I appreciate your kindness, but I will humbly decline this time.',
            tiles: ['今回は', 'お気持ちは', '遠慮させていただきます。', 'ありがたいのですが、'],
            correctSentence: 'お気持ちはありがたいのですが、今回は遠慮させていただきます。',
            romaji: 'O-kimochi wa arigatai no desu ga, konkai wa enryo sasete itadakimasu.',
            explanation: 'First express gratitude (お気持ちはありがたいのですが、), then state your gentle refusal (今回は遠慮させていただきます).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What does a colleague most likely mean if they say 「金曜日はちょっと…」?',
        audioText: '金曜日はちょっと…',
        options: [
          { label: 'Friday is totally free and great!', isCorrect: false },
          { label: 'Friday probably won’t work for me (soft refusal).', sublabel: 'Classic trailing-off refusal', isCorrect: true },
          { label: 'Let’s meet a little earlier on Friday.', isCorrect: false },
          { label: 'I forgot what day Friday is.', isCorrect: false }
        ],
        gentleTip: 'Ending a sentence with ちょっと… ("a little...") is one of the most common soft refusals in Japanese.'
      },
      {
        prompt: 'Which cushion phrase works best when asking someone a slightly personal question?',
        audioText: '差し支えなければ',
        options: [
          { label: '差し支えなければ', sublabel: 'If you don’t mind / If it’s okay', isCorrect: true },
          { label: 'あいにくですが', isCorrect: false },
          { label: 'せっかくですが', isCorrect: false },
          { label: 'ごちそうさまでした', isCorrect: false }
        ],
        gentleTip: '差し支えなければ literally means "if there is no hindrance," making it perfect before asking a question.'
      },
      {
        prompt: 'Which ending sounds the MOST formal and polite for refusing a business request?',
        audioText: 'ご希望には添いかねます。',
        options: [
          { label: '無理です。', isCorrect: false },
          { label: 'できません。', isCorrect: false },
          { label: 'ご希望には添いかねます。', sublabel: '〜かねます = unable to', isCorrect: true },
          { label: 'やりたくないです。', isCorrect: false }
        ],
        gentleTip: 'V-stem + かねます is a classic N3/business expression meaning "I am afraid we are unable to..."'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 315
  // =========================================================================
  {
    id: 'vol4-ch315',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 315,
    title: 'Deep Dive: Evidence & Rumors',
    subtitle: 'Tell apart そうだ・ようだ・みたいだ・らしい by how you got your information.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Four Ways to Say "It Seems" — Ranked by Evidence!',
        body: [
          'English lets us say "It looks like it’s going to rain" or "I heard she’s moving" without worrying too much about grammar. Japanese, however, cares deeply about HOW you know what you know! Did you see dark clouds with your own eyes? Did you hear a rumor from a friend? Did you smell smoke and deduce a fire?',
          'First up is そうだ, which actually has TWO completely different personalities depending on what attaches to it. Attach そうだ to a verb stem or adjective stem (雨が降りそうだ, おいしそうだ) and it means "looks like / about to happen" based on a quick visual impression. Attach そうだ to a plain-form sentence (雨が降るそうだ) and it flips into "I heard that..."—reporting news or hearsay!',
          'Next are ようだ and みたいだ. Both mean "it seems / it appears" based on sensory clues or circumstantial evidence—like seeing wet umbrellas in the hallway and concluding 「外は雨が降っているようだ」 ("It seems to be raining outside"). ようだ is slightly more formal and written, while みたいだ is its warm, everyday conversational twin.',
          'Finally, らしい means "apparently / I heard" based on reliable outside information, reports, or rumors you haven’t verified firsthand. Unlike plain-form そうだ (which is a direct quote of what you heard), らしい adds a tiny touch of speaker judgment: "from what people say, it seems true." らしい also doubles as a suffix meaning "typical of" (男らしい, 春らしい)!',
          'Watch out for the classic N3 grammar trap: how nouns and な-adjectives connect! ようだ needs の after nouns (学生のようだ) and な after な-adjectives (静かなようだ). Meanwhile, みたいだ and らしい attach directly to nouns and な-adjectives with NO の or な in between (学生みたいだ, 学生らしい)!'
        ],
        comparison: {
          leftLabel: 'Visual Guess vs. Hearsay (そうだ)',
          leftText: '雨が降りそうだ (Looks like rain!) vs. 雨が降るそうだ (I heard it will rain.)',
          rightLabel: 'Clue-Based vs. Rumor (ようだ / らしい)',
          rightText: '雨が降っているようだ (People have wet umbrellas → seems to be raining) vs. 雨が降るらしい (Weather report/rumor says rain.)'
        },
        takeaway: 'Stem + そうだ = visual impression; Plain + そうだ = direct hearsay; ようだ/みたいだ = sensory clue; らしい = rumor or outside info.'
      },
      {
        kind: 'items',
        heading: 'The Evidence & Rumor Toolkit',
        intro: 'Compare the exact connection rules and nuances for each pattern.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch315-souda-look',
            japanese: 'V-stem / Adj-stem ＋ そうだ',
            romaji: 'V-stem / Adj-stem + sou da',
            english: 'looks like / seems about to (visual impression)',
            whyAndHow: 'Drop い or な on adjectives (おいしそう, 元気そう). Special exception: いい becomes よさそう, ない becomes なさそう!'
          },
          {
            id: 'ch315-souda-hear',
            japanese: 'Plain form ＋ そうだ',
            romaji: 'Plain form + sou da',
            english: 'I heard that... / They say that... (hearsay)',
            whyAndHow: 'Attaches to full plain-form sentences, including だ for nouns/な-adj (学生だそうだ). Never conjugates into そうだった for hearsay!'
          },
          {
            id: 'ch315-youda',
            japanese: 'Plain / Nの / な-Adjな ＋ ようだ',
            romaji: '...you da',
            english: 'it seems / appears (based on clues/observation)',
            whyAndHow: 'Formal/written flavor. Often paired with どうやら ("somehow/apparently") or まるで ("just like") for similes.'
          },
          {
            id: 'ch315-mitaida',
            japanese: 'Plain / N / な-Adj ＋ みたいだ',
            romaji: '...mitai da',
            english: 'looks like / seems like (casual clue or simile)',
            whyAndHow: 'Conversational twin of ようだ, but drops の and な! Say 雨みたいだ (not 雨のみたいだ).'
          },
          {
            id: 'ch315-rashii',
            japanese: 'Plain / N / な-Adj ＋ らしい',
            romaji: '...rashii',
            english: 'apparently / I heard (reliable rumor/report)',
            whyAndHow: 'Also drops の and な (田中さんは先生らしい). Expresses objective hearsay with a slight "probably true" feel.'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Connection Rules Side by Side',
        formula: 'Noun ＋ のようだ ／ みたいだ ／ らしい',
        formulaMeaning: 'Notice which ones take の/な and which ones attach directly!',
        whyItWorks: 'N3 exam questions love testing the tiny glue between a noun (or な-adjective) and these endings. Remember: ようだ is polite and picky (needs の for nouns, な for な-adjectives). みたいだ and らしい are relaxed and attach straight onto the noun or な-adjective stem.',
        examples: [
          {
            japanese: 'このケーキ、すごくおいしそうですね！',
            romaji: 'Kono keeki, sugoku oishisou desu ne!',
            english: 'This cake looks super delicious!',
            breakdown: 'おいしい → drop い → おいし + そうですね (visual impression)'
          },
          {
            japanese: '天気予報によると、明日は雪が降るそうです。',
            romaji: 'Tenki yohou ni yoru to, ashita wa yuki ga furu sou desu.',
            english: 'According to the weather forecast, I heard it will snow tomorrow.',
            breakdown: '降る (plain dictionary form) + そうです (hearsay)'
          },
          {
            japanese: '部屋が暗いですね。誰もいないようです。',
            romaji: 'Heya ga kurai desu ne. Dare mo inai you desu.',
            english: 'The room is dark. It seems nobody is here.',
            breakdown: 'Visual clue (dark room) → いない (plain) + ようです'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'The "よさそう / なさそう" Trap & Hearsay Humility',
        tipTitle: 'Two Quirks Every N3 Learner Should Know',
        body: [
          'First, watch out for the two irregular adjectives when making "looks like" (stem + そうだ): いい ("good") and ない ("not present / none"). You might expect いそう or なそう, but Japanese inserts a little さ in the middle: よさそう ("looks good") and なさそう ("looks like there isn’t any"). This さ also appears in negative stems like 降らなさそう ("doesn’t look like it will rain").',
          'Second, in Japanese conversation, people often use ようだ or らしい even when they are 95% sure of something, simply to sound softer and less pushy! Saying 「彼は来ないらしいですよ」 ("Apparently he’s not coming") feels gentler than declaring 「彼は来ません」 ("He’s not coming").',
          'Finally, never use visual そうだ for things you already know for a fact about yourself. You wouldn’t look at your own hand and say 痛そうだ ("looks painful")—you would say 痛い! Visual そうだ is for judging things from the outside.'
        ],
        commonMistake: {
          wrong: 'このテストは難しくなそうです。 / 彼は学生のみたいです。',
          right: 'このテストは難しくなさそうです。 / 彼は学生みたいです。',
          why: 'ない needs さ before そう (難しくなさそう), and みたいだ attaches directly to nouns without の (学生みたい).'
        }
      },
      {
        kind: 'dialogue',
        heading: 'Gossiping Over Coffee About a New Cafe',
        setting: 'A break room at work. Mika and Yuki are talking about a new bakery down the street.',
        lines: [
          {
            speaker: '美香',
            japanese: '駅前の新しいパン屋さん、すごく人気があるらしいよ。',
            romaji: 'Ekimae no atarashii pan-yasan, sugoku ninki ga aru rashii yo.',
            english: 'Apparently the new bakery in front of the station is super popular!'
          },
          {
            speaker: '由紀',
            japanese: 'へえ、そうなんだ。今朝前を通ったら、もう長い列ができていたみたい。',
            romaji: 'Hee, sou nan da. Kesa mae o toottara, mou nagai retsu ga dekite ita mitai.',
            english: 'Oh, really? When I passed by this morning, it looked like a long line had already formed.'
          },
          {
            speaker: '美香',
            japanese: 'テレビの取材も来たらしいし、クロワッサンが特においしいんだって。',
            romaji: 'Terebi no shuzai mo kita rashii shi, kurowassan ga toku ni oishii n datte.',
            english: 'Apparently a TV crew even came, and they say the croissants are especially delicious.'
          },
          {
            speaker: '由紀',
            japanese: '写真を見たら本当においしそう！今度のお昼に買いに行こうよ。',
            romaji: 'Shashin o mitara hontou ni oishisou! Kondo no o-hiru ni kai ni ikou yo.',
            english: 'Looking at the photos, they really look delicious! Let’s go buy some at lunch next time.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Visual Clue, Hearsay, or Rumor?',
        instructions: 'Choose the form that matches both the grammar and the source of information.',
        exercises: [
          {
            prompt: 'You see dark clouds and thunder outside right now.',
            sentenceWithBlank: '空が真っ暗ですね。今にも雨が＿＿＿です。',
            options: ['降りそう', '降るそう', '降るらしい', '降ったよう'],
            answer: '降りそう',
            explanation: 'Visual impression of something about to happen right now ("imminent") uses V-stem + そうだ → 降りそう.'
          },
          {
            prompt: 'You read in the newspaper that the train fare will rise next month.',
            sentenceWithBlank: '新聞によると、来月から電車の運賃が＿＿＿です。',
            options: ['上がるそう', '上がりそう', '上がるよう', '上がったみたい'],
            answer: '上がるそう',
            explanation: 'Reporting information from a source (新聞によると) uses plain form + そうだ → 上がるそう.'
          },
          {
            prompt: 'Look at the connection rule for a noun before みたいだ.',
            sentenceWithBlank: 'あの人は話し方が＿＿＿ですね。',
            options: ['先生みたい', '先生のみたい', '先生なみたい', '先生だみたい'],
            answer: '先生みたい',
            explanation: 'みたいだ attaches directly to nouns without の or な: 先生みたい.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Evidence Sentence',
        instructions: 'Arrange the tiles to match the English meaning.',
        exercises: [
          {
            englishPrompt: 'Looking at the wet street, it seems it rained last night.',
            tiles: ['昨夜', '道が濡れているから、', 'ようだ。', '雨が降った'],
            correctSentence: '道が濡れているから、昨夜雨が降ったようだ。',
            romaji: 'Michi ga nurete iru kara, sakuya ame ga futta you da.',
            explanation: 'State the physical clue first (道が濡れているから、), then your deduction using ようだ (昨夜雨が降ったようだ).'
          },
          {
            englishPrompt: 'This bag doesn’t look very sturdy.',
            tiles: ['あまり', 'このかばんは', 'なさそうだ。', '丈夫では'],
            correctSentence: 'このかばんはあまり丈夫ではなさそうだ。',
            romaji: 'Kono kaban wa amari joubu de wa nasasou da.',
            explanation: 'Topic (このかばんは) + degree (あまり) + negative adjective stem with さ (丈夫ではなさそうだ).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'How do you say "This movie doesn’t look very interesting" using visual そうだ?',
        audioText: 'この映画はあまり面白くなさそうです。',
        options: [
          { label: 'この映画はあまり面白くないそうです。', isCorrect: false },
          { label: 'この映画はあまり面白くなさそうです。', sublabel: 'Inserts さ before そう for ない', isCorrect: true },
          { label: 'この映画はあまり面白くそうじゃないです。', isCorrect: false },
          { label: 'この映画はあまり面白いのようです。', isCorrect: false }
        ],
        gentleTip: 'Negative 〜ない changes to 〜なさそう for visual impressions. (面白い → 面白くない → 面白くなさそう).'
      },
      {
        prompt: 'What is the difference between 雨が降りそうだ and 雨が降るそうだ?',
        audioText: '雨が降りそうだ',
        options: [
          { label: '降りそうだ = looks like rain (visual); 降るそうだ = I heard it will rain (hearsay).', isCorrect: true },
          { label: '降りそうだ = past tense; 降るそうだ = future tense.', isCorrect: false },
          { label: 'They mean the exact same thing.', isCorrect: false },
          { label: '降りそうだ is polite; 降るそうだ is rude.', isCorrect: false }
        ],
        gentleTip: 'V-stem + そう = visual guess; Plain verb + そう = hearsay ("I heard").'
      },
      {
        prompt: 'Which sentence is grammatically CORRECT?',
        audioText: '今日は春らしい天気ですね。',
        options: [
          { label: '彼は学生のらしいです。', isCorrect: false },
          { label: 'ここは静かのみたいです。', isCorrect: false },
          { label: '今日は春らしい天気ですね。', sublabel: 'らしい attaches directly to noun 春', isCorrect: true },
          { label: 'あの人は先生なようです。', isCorrect: false }
        ],
        gentleTip: 'らしい and みたいだ attach directly to nouns without の, while ようだ takes の for nouns and な for な-adjectives.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 316
  // =========================================================================
  {
    id: 'vol4-ch316',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 316,
    title: 'Deep Dive: The Certainty Spectrum',
    subtitle: 'Climb the ladder from かもしれない (maybe) to だろう, はずだ, and にちがいない (no doubt!).',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'How Sure Are You? Japanese Measures Confidence Like a Thermometer',
        body: [
          'In English, we constantly sprinkle "maybe," "probably," "supposed to," and "must be" into our sentences. Japanese does the exact same thing, except it lines these expressions up along a crystal-clear confidence thermometer—from a modest 30% guess all the way up to 99% near-certainty!',
          'At the cool, cautious end (around 30–50% certainty) sits 〜かもしれない ("might / maybe"). You use it when you want to keep all possibilities open and avoid sounding overconfident: 「明日は雨が降るかもしれない」 ("It might rain tomorrow"). In polite speech, it becomes 〜かもしれません.',
          'Move up the thermometer to 60–70% and you reach 〜だろう (casual/written) and 〜でしょう (polite). This means "probably" or "I suppose," based on your general intuition or common sense. Notice that when you say 「田中さんはもう帰ったでしょう」 with a flat falling tone, you are making a calm guess; raise the pitch at the end (帰ったでしょう？) and it turns into a friendly check: "He went home already, right?"',
          'Climb higher to 85–90% and you meet 〜はずだ ("supposed to be / bound to be"). Unlike だろう (which is just a gut feeling), はずだ ALWAYS requires a logical reason or solid schedule behind it! If you checked the train timetable and saw the train leaves at 8:00, you say 「八時に着くはずだ」 ("It’s supposed to arrive at 8:00"). And when reality betrays your logic, 〜はずがない ("there’s no way that...") expresses strong disbelief.',
          'At the very top of the thermometer (95–99% certainty) stands 〜にちがいない ("must be / without a doubt"). You use it when you have strong conviction—like seeing your friend’s coat and bag still on his desk and declaring 「彼はまだ会社にいるにちがいない」 ("He must still be at the office!"). A classic N3 exam trap: NEVER use はずだ or にちがいない for things you simply wish for or for your own direct actions ("I’m supposed to eat lunch"); they are for logical deductions!'
        ],
        comparison: {
          leftLabel: '30%–60% (Guess / Intuition)',
          leftText: '遅れるかもしれない (might be late) → 遅れるだろう (will probably be late)',
          rightLabel: '85%–99% (Logic / Conviction)',
          rightText: '遅れるはずだ (bound to be late—traffic is huge!) → 遅れるにちがいない (no doubt he’ll be late!)'
        },
        takeaway: 'Use かもしれない for "might," だろう/でしょう for "probably," はずだ for "logically supposed to," and にちがいない for "no doubt."'
      },
      {
        kind: 'items',
        heading: 'The Certainty Ladder (30% → 99%)',
        intro: 'Pay close attention to how nouns and な-adjectives drop だ before かもしれない and だろう, but keep な/の before はずだ.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch316-kamoshirenai',
            japanese: 'Plain (no だ) ＋ かもしれない',
            romaji: '...kamo shirenai',
            english: 'might / maybe (~30–50% certainty)',
            whyAndHow: 'Drops だ on nouns and な-adjectives: 学生かもしれない (not 学生だかもしれない). Casual speakers often shorten it to 〜かも!'
          },
          {
            id: 'ch316-darou',
            japanese: 'Plain (no だ) ＋ だろう / でしょう',
            romaji: '...darou / deshou',
            english: 'probably / I suppose (~60–70% certainty)',
            whyAndHow: 'Also drops だ on nouns and な-adjectives (雨だろう, 便利でしょう). Polite form でしょう is very common in weather forecasts.'
          },
          {
            id: 'ch316-hazuda',
            japanese: 'Plain / Nの / な-Adjな ＋ はずだ',
            romaji: '...hazu da',
            english: 'supposed to / bound to (~85–90% logical certainty)',
            whyAndHow: 'Because はず is grammatically a noun, it requires の after nouns (学生のはずだ) and な after な-adjectives (簡単なはずだ).'
          },
          {
            id: 'ch316-hazuganai',
            japanese: 'Plain / Nの / な-Adjな ＋ はずがない',
            romaji: '...hazu ga nai',
            english: 'there is no way that... / cannot possibly be',
            whyAndHow: 'Strong logical denial. Example: 「あんなに練習したのだから、負けるはずがない」 ("He practiced so much, there’s no way he’ll lose").'
          },
          {
            id: 'ch316-nichigainai',
            japanese: 'Plain (no だ) ＋ にちがいない',
            romaji: '...ni chigai nai',
            english: 'must be / without a doubt (~95–99% certainty)',
            whyAndHow: 'Literally "there is no mistake/difference." Attaches directly to nouns and な-adjectives without だ (犯人は彼にちがいない).'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Putting Logic & Certainty Into Sentences',
        formula: '[Reason / Evidence] ＋ から ／ ので ＋ [Conclusion + はずだ / にちがいない]',
        formulaMeaning: 'Back up your high-certainty claim with a clear reason.',
        whyItWorks: 'Because はずだ and にちがいない express strong confidence, they sound most natural when paired with a reason (〜から, 〜ので, 〜たんだから). Without a reason, かもしれない or でしょう feels much more natural.',
        examples: [
          {
            japanese: '佐藤さんは日本に十年住んでいたので、日本語が上手なはずです。',
            romaji: 'Satou-san wa Nihon ni juunen sunde ita node, Nihongo ga jouzu na hazu desu.',
            english: 'Since Sato lived in Japan for 10 years, her Japanese ought to be good.',
            breakdown: '10 years in Japan (logic) + 上手 (な-adj) + な + はずです'
          },
          {
            japanese: '電気も消えているし、誰もいないにちがいない。',
            romaji: 'Denki mo kiete iru shi, dare mo inai ni chigai nai.',
            english: 'The lights are off too, so there must be nobody here.',
            breakdown: 'Lights off (strong clue) + いない + にちがいない'
          },
          {
            japanese: '午後は少し涼しくなるかもしれません。',
            romaji: 'Gogo wa sukoshi suzushiku naru kamo shiremasen.',
            english: 'It might get a little cooler in the afternoon.',
            breakdown: '涼しくなる (plain verb) + かもしれません (modest 40% guess)'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Looking for a Lost Wallet',
        setting: 'Outside a convenience store. Ken and Maya are retracing Ken’s steps.',
        lines: [
          {
            speaker: '健',
            japanese: 'あれ、財布がない！どこかに落としたかもしれない。',
            romaji: 'Are, saifu ga nai! Doko ka ni otoshita kamo shirenai.',
            english: 'Huh, my wallet is gone! I might have dropped it somewhere.'
          },
          {
            speaker: 'マヤ',
            japanese: 'えっ、さっきコンビニで払ったでしょう？レジに忘れたんじゃない？',
            romaji: 'E, sakki konbini de haratta deshou? Reji ni wasureta n ja nai?',
            english: 'What? You paid at the convenience store just now, didn’t you? Didn’t you leave it at the register?'
          },
          {
            speaker: '健',
            japanese: 'いや、払ったあとポケットに入れたはずなんだけど…。',
            romaji: 'Iya, haratta ato poketto ni ireta hazu nan da kedo...',
            english: 'No, I’m pretty sure I put it in my pocket after paying, though...'
          },
          {
            speaker: 'マヤ',
            japanese: 'とにかくお店に戻ってみよう。店員さんが預かってくれているにちがいないよ！',
            romaji: 'Tonikaku o-mise ni modotte miyou. Ten’in-san ga azukatte kurete iru ni chigai nai yo!',
            english: 'Anyway, let’s head back to the store. The clerk must be holding onto it for you!'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Match the Certainty Level',
        instructions: 'Select the expression that fits both the grammar rule and the speaker’s confidence.',
        exercises: [
          {
            prompt: 'Express strong logical disbelief: "He’s a vegetarian, so there’s no way he ate that steak."',
            sentenceWithBlank: '彼はベジタリアンだから、あのステーキを食べた＿＿＿。',
            options: ['はずがない', 'かもしれない', 'にちがいない', 'だろう'],
            answer: 'はずがない',
            explanation: 'はずがない ("there is no way that...") expresses strong disbelief based on a known fact.'
          },
          {
            prompt: 'Connect the な-adjective 静か ("quiet") to はずだ.',
            sentenceWithBlank: '図書館の中だから、＿＿＿はずだ。',
            options: ['静かな', '静かの', '静かだ', '静か'],
            answer: '静かな',
            explanation: 'Because はず is a noun, な-adjectives keep な before it: 静かなはずだ.'
          },
          {
            prompt: 'Connect the noun 日曜日 ("Sunday") to かもしれない.',
            sentenceWithBlank: 'あの店、＿＿＿かもしれないから電話で確認しよう。',
            options: ['休み', '休みの', '休みだ', '休みな'],
            answer: '休み',
            explanation: 'Nouns drop だ before かもしれない: 休みかもしれない.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Deduction Sentence',
        instructions: 'Arrange the tiles into a natural Japanese sentence.',
        exercises: [
          {
            englishPrompt: 'I sent the package yesterday, so it ought to arrive tomorrow.',
            tiles: ['昨日荷物を', '明日届く', '送ったから、', 'はずだ。'],
            correctSentence: '昨日荷物を送ったから、明日届くはずだ。',
            romaji: 'Kinou nimotsu o okutta kara, ashita todoku hazu da.',
            explanation: 'Reason first (昨日荷物を送ったから、), followed by the logical expectation (明日届くはずだ).'
          },
          {
            englishPrompt: 'He studied all night, so he must be sleepy.',
            tiles: ['眠いに', '一晩中', 'ちがいない。', '勉強したから、'],
            correctSentence: '一晩中勉強したから、眠いにちがいない。',
            romaji: 'Hitobanjuu benkyou shita kara, nemui ni chigai nai.',
            explanation: 'Reason (一晩中勉強したから、) + adjective + にちがいない (眠いにちがいない).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which expression requires a logical reason or schedule behind it?',
        audioText: 'はずだ',
        options: [
          { label: '〜かもしれない', isCorrect: false },
          { label: '〜はずだ', sublabel: 'Logical expectation ("supposed to")', isCorrect: true },
          { label: '〜かな', isCorrect: false },
          { label: '〜でしょう', isCorrect: false }
        ],
        gentleTip: 'はずだ means "logically supposed to" because of a timetable, rule, or known fact.'
      },
      {
        prompt: 'How do you connect the noun 病気 ("sick") to かもしれない?',
        audioText: '病気かもしれない',
        options: [
          { label: '病気だかもしれない', isCorrect: false },
          { label: '病気のかもしれない', isCorrect: false },
          { label: '病気かもしれない', sublabel: 'Drop だ before かもしれない', isCorrect: true },
          { label: '病気なかもしれない', isCorrect: false }
        ],
        gentleTip: 'Both かもしれない and だろう drop だ after nouns and な-adjectives.'
      },
      {
        prompt: 'Which sentence expresses the HIGHEST certainty (95–99%)?',
        audioText: '鍵は机の上にあるにちがいない。',
        options: [
          { label: '鍵は机の上にあるかもしれない。', isCorrect: false },
          { label: '鍵は机の上にあるでしょう。', isCorrect: false },
          { label: '鍵は机の上にあるにちがいない。', sublabel: 'Without a doubt!', isCorrect: true },
          { label: '鍵は机の上にあるかな。', isCorrect: false }
        ],
        gentleTip: 'にちがいない ("there is no mistake") sits at the very top of the certainty thermometer.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 317
  // =========================================================================
  {
    id: 'vol4-ch317',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 317,
    title: 'Deep Dive: Contrast & Frustration',
    subtitle: 'Distinguish neutral けれど from hypothetical ても, disappointed のに, and critical くせに.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Four Ways to Say "Even Though" — From Calm to Annoyed',
        body: [
          'In English, we can use "but" or "even though" for almost any contrast. In Japanese, however, choosing between けれど, ても, のに, and くせに tells the listener exactly how you FEEL about that contrast—calm, hypothetical, disappointed, or flat-out irritated!',
          'Start with けれど (and its casual cousins けど / けれども). This is the calm, neutral reporter. It simply connects two contrasting facts without judging either one: 「この部屋は狭いけれど、静かだ」 ("This room is small, but it’s quiet").',
          'Next is 〜ても ("even if / even though"). Notice the て-form! ても works wonderfully for hypothetical situations or repeated conditions where the result stays the same no matter what: 「雨が降っても、試合は行われます」 ("Even if it rains, the game will be held"). You can’t use のに for future guesses like that!',
          'Now add emotion: 〜のに ("even though / despite the fact that") carries a clear sigh of surprise, disappointment, or frustration when reality breaks a reasonable expectation. 「一時間も待ったのに、彼は来なかった」 ("Even though I waited a whole hour, he didn’t come!"). Because のに carries regret or complaint, you NEVER end a sentence with a command, request, or invitation after のに (never say 雨が降っているのに、出かけましょう！).',
          'Finally, meet 〜くせに ("even though / despite being..."). This is the spicy cousin of のに! You use くせに ONLY for people (never weather or objects, and never in polite formal speech) when you are criticizing someone for acting inconsistently with their role, age, or words: 「知らないくせに、何でも知っているように話す」 ("Even though he doesn’t know, he talks as if he knows everything!").'
        ],
        comparison: {
          leftLabel: 'Calm / Hypothetical (けれど・ても)',
          leftText: '高いけれど、買います (Expensive, but I’ll buy it) / 高くても、買います (Even if it’s expensive, I’ll buy it)',
          rightLabel: 'Disappointed / Critical (のに・くせに)',
          rightText: '高いのに、すぐ壊れた (Even though it was expensive, it broke!) / お金がないくせに、高い時計を買った (Even though he’s broke, he bought a pricey watch!)'
        },
        takeaway: 'Use けれど for neutral facts, ても for "even if," のに for disappointed expectations, and くせに for criticizing someone’s behavior.'
      },
      {
        kind: 'items',
        heading: 'Contrast Connectors & Their Emotional Flavors',
        intro: 'Check the connection rules and the important restrictions on each pattern.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch317-keredo',
            japanese: '〜けれど（も） / 〜けど',
            romaji: '...keredo(mo) / ...kedo',
            english: 'but / although (neutral)',
            whyAndHow: 'Zero emotional baggage. Can freely be followed by requests, invitations, or commands (「忙しいけど、手伝って」).'
          },
          {
            id: 'ch317-temo',
            japanese: 'V-て / い-Adjくて / な-Adjで ＋ も',
            romaji: '...temo / ...kutemo / ...demo',
            english: 'even if / even though (hypothetical or general)',
            whyAndHow: 'Often paired with いくら ("no matter how much") or たとえ ("even if"). Example: いくら高くても買います.'
          },
          {
            id: 'ch317-noni',
            japanese: 'Plain / Nな / な-Adjな ＋ のに',
            romaji: '...noni',
            english: 'even though / despite (disappointment / surprise)',
            whyAndHow: 'Must take な for nouns and な-adjectives (日曜日なのに, 暇なのに). Never use before 〜てください or 〜ましょう!'
          },
          {
            id: 'ch317-kuseni',
            japanese: 'Plain / Nの / な-Adjな ＋ くせに',
            romaji: '...kuseni',
            english: 'even though (critical / annoyed at a person)',
            whyAndHow: 'Takes の after nouns (子供のくせに, "even though he’s a child"). Casual/blunt—never use it toward a boss or client!'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'The "No Commands After のに" Rule',
        formula: '[Fact A] ＋ のに、＋ [Surprising / Disappointing Fact B]',
        formulaMeaning: 'Express frustration or surprise when Fact B contradicts Fact A.',
        whyItWorks: 'Because のに looks backward at a surprising or frustrating outcome, Fact B must be an actual result or state—NOT a plan, invitation, or command. If you want to say "Even though it’s raining, let’s go out," use ているけれど or ても, never のに!',
        examples: [
          {
            japanese: '薬を飲んだのに、まだ熱が下がりません。',
            romaji: 'Kusuri o nonda noni, mada netsu ga sagarimasen.',
            english: 'Even though I took medicine, my fever still hasn’t gone down.',
            breakdown: 'Took medicine (Fact A) + のに + fever hasn’t dropped (disappointing Fact B)'
          },
          {
            japanese: '雨は降っているけれど、出かけましょう。',
            romaji: 'Ame wa futte iru keredo, dekakemashou.',
            english: 'It’s raining, but let’s head out.',
            breakdown: 'Because 〜ましょう is an invitation, use けれど (NOT のに)!'
          },
          {
            japanese: '約束したくせに、全然守らない。',
            romaji: 'Yakusoku shita kuseni, zenzen mamoranai.',
            english: 'Even though he promised, he doesn’t keep it at all.',
            breakdown: 'Criticizing a person’s inconsistency → 約束した + くせに'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Handle くせに With Care!',
        tipTitle: 'Why You Should Rarely Say くせに Out Loud',
        body: [
          'Although くせに appears frequently on the JLPT N3 exam and in anime or family arguments, it carries a sharp, accusing edge. Saying 「男のくせに」 ("Even though you’re a guy...") or 「下手なくせに」 ("Even though you’re bad at it...") sounds like you are looking down on the other person.',
          'In polite adult conversation, if you want to express mild surprise or disappointment without sounding mean, stick to のに—or soften it even further with 〜んですが or 〜けれど.',
          'One place where くせに DOES sound natural and even funny is when teasing a close friend or complaining about yourself: 「自分もできないくせに、人に文句を言った」 ("Even though I can’t do it myself, I complained to others").'
        ],
        commonMistake: {
          wrong: '明日テストがあるのに、遊ぼうよ！ (のに before an invitation 〜よう)',
          right: '明日テストがあるけれど、少しだけ遊ぼうよ！',
          why: 'のに cannot precede invitations, commands, or requests. Use けれど when proposing an action despite a situation.'
        }
      },
      {
        kind: 'dialogue',
        heading: 'Frustration Over a Delayed Train',
        setting: 'On a rainy platform. Taro and Hana are waiting for a friend who is late again.',
        lines: [
          {
            speaker: '太郎',
            japanese: 'もう三十分も待っているのに、健太はまだ来ないね。',
            romaji: 'Mou sanjuppun mo matte iru noni, Kenta wa mada konai ne.',
            english: 'Even though we’ve been waiting 30 minutes already, Kenta still isn’t here.'
          },
          {
            speaker: '花',
            japanese: '昨日「絶対遅刻しない」って言ったくせに、また寝坊したんじゃない？',
            romaji: 'Kinou "zettai chikoku shinai" tte itta kuseni, mata nebou shita n ja nai?',
            english: 'Even though he said "I definitely won’t be late" yesterday, didn’t he oversleep again?'
          },
          {
            speaker: '太郎',
            japanese: '電話しても出ないし、困ったなあ。',
            romaji: 'Denwa shite mo denai shi, komatta naa.',
            english: 'Even when I call, he doesn’t pick up—what a pain.'
          },
          {
            speaker: '花',
            japanese: 'あと五分待っても来なかったら、先にお店に入ろうよ。',
            romaji: 'Ato gofun matte mo konakattara, saki ni o-mise ni hairou yo.',
            english: 'Even if we wait five more minutes and he doesn’t show, let’s go into the restaurant first.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Choose the Right Contrast',
        instructions: 'Pick the connector that matches both the grammar and the speaker’s attitude.',
        exercises: [
          {
            prompt: 'Hypothetical future: "Even if it rains tomorrow, we will have the picnic."',
            sentenceWithBlank: '明日雨が＿＿＿、ピクニックをします。',
            options: ['降っても', '降るのに', '降るくせに', '降ったのに'],
            answer: '降っても',
            explanation: 'For a hypothetical "even if" condition, always use 〜ても (降っても).'
          },
          {
            prompt: 'Disappointment with a noun: "Even though it’s Sunday, I have to go to work."',
            sentenceWithBlank: '今日は日曜日＿＿＿、会社に行かなければならない。',
            options: ['なのに', 'ののに', 'だのに', 'くせに'],
            answer: 'なのに',
            explanation: 'Nouns take な before のに: 日曜日なのに.'
          },
          {
            prompt: 'Invitation despite a situation: "Even though it’s late, won’t you have some tea?"',
            sentenceWithBlank: 'もう遅い＿＿＿、お茶でも飲みませんか。',
            options: ['けれど', 'のに', 'くせに', 'ても'],
            answer: 'けれど',
            explanation: 'Because the second half is an invitation (飲みませんか), you cannot use のに or くせに. Use neutral けれど.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which sentence is grammatically INCORRECT?',
        audioText: '寒いのに、窓を開けてください。',
        options: [
          { label: '寒いけれど、窓を開けてください。', isCorrect: false },
          { label: '寒いのに、窓を開けてください。', sublabel: 'のに cannot precede a request', isCorrect: true },
          { label: '寒いのに、誰かが窓を開けた。', isCorrect: false },
          { label: '寒くても、窓を開けます。', isCorrect: false }
        ],
        gentleTip: 'Never put a request (〜てください), command, or invitation (〜ましょう) after のに!'
      },
      {
        prompt: 'Which connector is ONLY used to criticize a person’s inconsistent behavior?',
        audioText: 'くせに',
        options: [
          { label: '〜けれど', isCorrect: false },
          { label: '〜ても', isCorrect: false },
          { label: '〜くせに', sublabel: 'Critical / annoyed tone toward a person', isCorrect: true },
          { label: '〜から', isCorrect: false }
        ],
        gentleTip: 'くせに expresses annoyance at someone acting contrary to their words, age, or ability.'
      },
      {
        prompt: 'How do you say "Even if it’s expensive, I want to buy it"?',
        audioText: '高くても買いたいです。',
        options: [
          { label: '高いのに買いたいです。', isCorrect: false },
          { label: '高くても買いたいです。', sublabel: 'い-adj くて + も = even if', isCorrect: true },
          { label: '高いくせに買いたいです。', isCorrect: false },
          { label: '高いから買いたいです。', isCorrect: false }
        ],
        gentleTip: 'For "even if" with an い-adjective, change い to くて + も → 高くても.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 318
  // =========================================================================
  {
    id: 'vol4-ch318',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 318,
    title: 'Deep Dive: Purpose, Credit & Blame',
    subtitle: 'Master ために vs. ように (goal) and おかげで vs. せいで (credit vs. blame).',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Two Pairs That Look Similar—Until You Check Control & Emotion!',
        body: [
          'At N3, two pairs of grammar patterns trip up learners more than almost anything else: (1) ために vs. ように for expressing purpose ("in order to"), and (2) おかげで vs. せいで for expressing cause ("because of"). Once you see the secret rule behind each pair, they become effortless!',
          'First, let’s compare ために and ように ("in order to"). Ask yourself one simple question: "Is the action before it 100% under my direct, intentional control?" If YES—like saving money, studying, or buying a ticket—use a dictionary-form volitional verb + ために (or Noun + のために): 「日本へ行くために、貯金しています」 ("I’m saving money in order to go to Japan").',
          'If the verb before it is NOT under your direct control—such as a potential verb ("be able to speak"), a negative verb ("so I won’t forget"), or an automatic state ("so the baby wakes up")—you MUST use ように! That is why we say 「忘れないようにメモします」 ("I’ll take notes so I don’t forget") and 「日本語が話せるように練習します」 ("I practice so that I can speak Japanese").',
          'Now let’s look at the second pair: おかげで vs. せいで. Both mean "thanks to / because of," and both connect identically (Plain form / Nの / な-Adjな + おかげで・せいで). The difference is pure emotion! おかげで expresses GRATITUDE for a happy, positive result: 「先生のおかげで、試験に合格しました」 ("Thanks to my teacher, I passed the exam").',
          'By contrast, せいで expresses BLAME or complaint for a bad, frustrating result: 「雨のせいで、電車が遅れた」 ("Because of the rain, the train was delayed"). Watch out for sarcasm on the JLPT: sometimes people jokingly or bitterly say 「あなたのおかげで大変な目に遭った」 ("Thanks to you, I had a terrible time"), but in standard N3 grammar, positive = おかげで, negative = せいで!'
        ],
        comparison: {
          leftLabel: 'Purpose (Control vs. Potential)',
          leftText: '車を買うために働く (direct action: buy) vs. よく見えるように前に座る (state/potential: be able to see)',
          rightLabel: 'Cause (Credit vs. Blame)',
          rightText: '薬のおかげで治った (grateful!) vs. 風邪のせいで休んだ (frustrated!)'
        },
        takeaway: 'Use ために for controllable actions/nouns and ように for potentials/negatives/states; use おかげで for good results and せいで for bad results.'
      },
      {
        kind: 'items',
        heading: 'Purpose & Cause Patterns at a Glance',
        intro: 'Notice the exact verb types and noun rules for each of the four patterns.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch318-tameni',
            japanese: 'V-dict / Nの ＋ ために',
            romaji: '...tame ni',
            english: 'in order to / for the sake of (controllable goal)',
            whyAndHow: 'Requires a volitional, controllable verb (行く, 買う, 作る) or a noun (家族のために, 健康のために). Note: ために can also mean "because of" with past/state verbs!'
          },
          {
            id: 'ch318-youni',
            japanese: 'V-potential / V-ない / V-dict (non-volitional) ＋ ように',
            romaji: '...you ni',
            english: 'so that / in order that (ability or state)',
            whyAndHow: 'Pairs with 話せる (can speak), 忘れない (not forget), 聞こえる (be audible), 間に合う (be in time). Never takes a noun directly!'
          },
          {
            id: 'ch318-okagede',
            japanese: 'Plain / Nの / な-Adjな ＋ おかげで',
            romaji: '...okage de',
            english: 'thanks to (positive result / gratitude)',
            whyAndHow: 'Always leads to a good outcome. Polite noun form: 「皆様のおかげです」 ("It is all thanks to everyone").'
          },
          {
            id: 'ch318-seide',
            japanese: 'Plain / Nの / な-Adjな ＋ せいで',
            romaji: '...sei de',
            english: 'because of / due to (negative result / blame)',
            whyAndHow: 'Always leads to an undesirable outcome. Casual form when ending a sentence: 「君のせいだよ」 ("It’s your fault!").'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Testing Purpose: Volitional vs. Non-Volitional',
        formula: 'Controllable Verb → ために ｜ Potential / 〜ない → ように',
        formulaMeaning: 'Choose the purpose connector by checking the verb right before it.',
        whyItWorks: 'Think of ために as aiming straight at a target you can grab with your own hands ("to buy a house," "for my family"). Think of ように as setting up conditions so something happens naturally ("so that I can swim," "so that I don’t catch a cold").',
        examples: [
          {
            japanese: '自分の店を開くために、毎日貯金しています。',
            romaji: 'Jibun no mise o hiraku tame ni, mainichi chokin shite imasu.',
            english: 'I am saving money every day in order to open my own shop.',
            breakdown: '開く ("to open" = controllable action) → ために'
          },
          {
            japanese: '風邪をひかないように、毎日うがいをしています。',
            romaji: 'Kaze o hikanai you ni, mainichi ugai o shite imasu.',
            english: 'I gargle every day so that I don’t catch a cold.',
            breakdown: 'ひかない (negative verb) → ように'
          },
          {
            japanese: '漢字が読めるように、アプリで練習しています。',
            romaji: 'Kanji ga yomeru you ni, apuri de renshuu shite imasu.',
            english: 'I am practicing with an app so that I can read kanji.',
            breakdown: '読める (potential "can read") → ように'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Saying "Thanks to You" the Japanese Way',
        tipTitle: 'おかげさまで — Japan’s Favorite Humble Greeting',
        body: [
          'When someone asks you 「お元気ですか」 ("How are you?") or congratulates you on passing an exam or landing a job, one of the warmest, most natural Japanese replies is 「おかげさまで」 ("Thanks to you / By everyone’s grace").',
          'Even if the person you are talking to had nothing directly to do with your success, starting with おかげさまで ("Thanks to everyone’s support, I passed!") shows modesty and warmth, acknowledging that nobody succeeds completely alone.',
          'On the flip side, be gentle with せいで when talking about people. Saying 「あなたのせいで」 ("Because of you / It’s your fault") is very direct and accusatory. In a workplace, people usually blame circumstances instead—like システムのトラブルのせいで ("due to a system trouble")—rather than pointing a finger at a coworker.'
        ],
        commonMistake: {
          wrong: '日本語が話せるために、毎日練習します。 / 台風のおかげで、旅行が中止になった。',
          right: '日本語が話せるように、毎日練習します。 / 台風のせいで、旅行が中止になった。',
          why: '話せる is a potential verb (use ように), and a canceled trip is a bad outcome (use せいで, not おかげで).'
        }
      },
      {
        kind: 'dialogue',
        heading: 'Preparing for a Marathon',
        setting: 'At a park track. Daiki and Ren are stretching after a morning run.',
        lines: [
          {
            speaker: '大樹',
            japanese: '来月のマラソンで完走するために、今週から毎朝走っているんだ。',
            romaji: 'Raigetsu no marason de kansou suru tame ni, konshuu kara maiasa hashitte iru n da.',
            english: 'I’ve been running every morning starting this week in order to finish next month’s marathon.'
          },
          {
            speaker: 'レン',
            japanese: 'すごいね！でも、けがをしないように、ちゃんとストレッチしてから走ってね。',
            romaji: 'Sugoi ne! Demo, kega o shinai you ni, chanto sutoretchi shite kara hashitte ne.',
            english: 'Awesome! Just make sure to stretch properly before running so you don’t get injured.'
          },
          {
            speaker: '大樹',
            japanese: 'ありがとう。レンが一緒に走ってくれるおかげで、毎日続けられるよ。',
            romaji: 'Arigatou. Ren ga issho ni hashitte kureru okage de, mainichi tsuzukerareru yo.',
            english: 'Thanks. Thanks to you running with me, I’m able to keep it up every day.'
          },
          {
            speaker: 'レン',
            japanese: '先週は雨のせいで二日も休んじゃったから、今週は頑張ろう！',
            romaji: 'Senshuu wa ame no sei de futsuka mo yasunjatta kara, konshuu wa ganbarou!',
            english: 'Last week we missed two days because of the rain, so let’s do our best this week!'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Purpose, Credit, or Blame?',
        instructions: 'Choose the exact pattern that fits both the grammar and the outcome.',
        exercises: [
          {
            prompt: 'Potential verb: "I speak slowly so that everyone can understand."',
            sentenceWithBlank: 'みんなにわかる＿＿＿、ゆっくり話します。',
            options: ['ように', 'ために', 'おかげで', 'せいで'],
            answer: 'ように',
            explanation: 'わかる ("to be understandable") is non-volitional, so it takes ように.'
          },
          {
            prompt: 'Noun goal: "I work hard for my family."',
            sentenceWithBlank: '家族＿＿＿、一生懸命働いています。',
            options: ['のために', 'のように', 'のおかげで', 'のせいで'],
            answer: 'のために',
            explanation: 'Noun + のために means "for the sake of [noun]."'
          },
          {
            prompt: 'Negative result: "Because of the noise, I couldn’t sleep at all."',
            sentenceWithBlank: '隣の工事の音＿＿＿、全然眠れなかった。',
            options: ['のせいで', 'のおかげで', 'のために', 'のように'],
            answer: 'のせいで',
            explanation: 'Not being able to sleep is a negative result, so blame it with のせいで.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Purpose & Cause Sentences',
        instructions: 'Arrange the tiles into natural Japanese.',
        exercises: [
          {
            englishPrompt: 'Thanks to my friend’s help, I finished the move quickly.',
            tiles: ['引っ越しが', '友達が手伝ってくれた', '早く終わった。', 'おかげで、'],
            correctSentence: '友達が手伝ってくれたおかげで、引っ越しが早く終わった。',
            romaji: 'Tomodachi ga tetsudatte kureta okage de, hikkoshi ga hayaku owatta.',
            explanation: 'Positive cause (友達が手伝ってくれたおかげで、) + happy result (引っ越しが早く終わった).'
          },
          {
            englishPrompt: 'I wrote it on my hand so that I wouldn’t forget.',
            tiles: ['手に', '忘れない', '書いた。', 'ように、'],
            correctSentence: '忘れないように、手に書いた。',
            romaji: 'Wasurenai you ni, te ni kaita.',
            explanation: 'Negative purpose (忘れないように、) + action taken (手に書いた).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which sentence uses ために correctly?',
        audioText: '健康のために、毎日歩いています。',
        options: [
          { label: '忘れないために、メモします。', isCorrect: false },
          { label: '健康のために、毎日歩いています。', sublabel: 'Noun + のために ("for the sake of")', isCorrect: true },
          { label: 'よく聞こえるために、前に座ります。', isCorrect: false },
          { label: '遅刻しないために、早く起きます。', isCorrect: false }
        ],
        gentleTip: 'Negative verbs (忘れない, 遅刻しない) and non-volitional verbs (聞こえる) require ように, while nouns and controllable actions take ために.'
      },
      {
        prompt: 'Which expression is used when a GOOD thing happens because of someone?',
        audioText: 'おかげで',
        options: [
          { label: '〜せいで', isCorrect: false },
          { label: '〜おかげで', sublabel: 'Credit / Gratitude', isCorrect: true },
          { label: '〜くせに', isCorrect: false },
          { label: '〜のに', isCorrect: false }
        ],
        gentleTip: 'おかげで = "thanks to" (positive); せいで = "because of / fault of" (negative).'
      },
      {
        prompt: 'What is the natural meaning of 「風邪のせいで、声が出ない」?',
        audioText: '風邪のせいで、声が出ない',
        options: [
          { label: 'Thanks to my cold, my voice came out.', isCorrect: false },
          { label: 'Because of my cold, I can’t get my voice out (negative blame).', isCorrect: true },
          { label: 'In order to catch a cold, I don’t speak.', isCorrect: false },
          { label: 'Even though I have a cold, I speak loudly.', isCorrect: false }
        ],
        gentleTip: '風邪のせいで blames the cold for the frustrating inability to speak.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 319
  // =========================================================================
  {
    id: 'vol4-ch319',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 319,
    title: 'Deep Dive: Timing & Aspect Mastery',
    subtitle: 'Pinpoint exact moments in time with ばかり, ところ, 中 (ちゅう/じゅう), and きり.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Zooming In on the Timeline of an Action',
        body: [
          'English uses simple phrases like "about to," "right in the middle of," and "just finished" to describe where we stand on a timeline. At N3, Japanese gives you precision camera lenses—ばかり, ところ, 中 (ちゅう/じゅう), and きり—that zoom in on the exact second, or stretch across an entire period!',
          'First, meet ところ ("right at the moment of..."). Think of ところ as a camera shutter clicking at three distinct moments: Verb-dict + ところ ("just about to start"), Verb-ている + ところ ("right in the middle of doing"), and Verb-た + ところ ("just finished literally seconds ago"). Notice that ところ is a hyper-literal stopwatch—if you ate lunch five minutes ago, you can still say 食べたところ, but NOT if you graduated from college three months ago!',
          'That is where Verb-た + ばかり ("just did—subjectively") steps in! Unlike ところ (which measures real clock seconds), ばかり measures how FRESH the event feels in your heart. Even if you moved to Tokyo six months ago, if you still feel like a newcomer unpacking your life, you can warmly say 「東京に引っ越してきたばかりです」 ("I just moved to Tokyo").',
          'Next is the kanji 中, which has two super useful readings at N3! Read as ちゅう (chuu), it means "currently in progress" after action nouns (会議中 "in a meeting," 授業中 "during class," 準備中 "preparing / closed for prep"). Read as じゅう (juu), it means "throughout / all over" after time or place nouns (一日中 "all day long," 世界中 "all around the world").',
          'Finally, Verb-た + きり ("since doing X, nothing has changed / only that happened") captures a lingering stillness. If a friend left for the store two hours ago and never came back, you say 「出たきり戻らない」 ("Since he left, he hasn’t come back"). It also pairs with numbers to mean "only / just": 「二人きりで話したい」 ("I want to talk with just the two of us").'
        ],
        comparison: {
          leftLabel: 'Clock Seconds (たところ) vs. Fresh Feeling (たばかり)',
          leftText: '今着いたところ (Arrived 10 seconds ago!) vs. 先月日本に来たばかり (Feels brand new—arrived last month)',
          rightLabel: 'In Progress (ちゅう) vs. Throughout (じゅう)',
          rightText: '電話中 (on the phone right now) vs. 一日中 (all day long)'
        },
        takeaway: 'Use ところ for literal clock moments, たばかり for subjective recency, 中 (ちゅう/じゅう) for "during/throughout," and たきり for "since then, unchanged."'
      },
      {
        kind: 'items',
        heading: 'Time & Aspect Expressions Compared',
        intro: 'Keep these four timing tools sharp—especially the two readings of 中!',
        itemType: 'vocab',
        items: [
          {
            id: 'ch319-tokoro',
            japanese: 'V-dict / V-ている / V-た ＋ ところだ',
            romaji: '...tokoro da',
            english: 'about to / in the middle of / just finished (literal moment)',
            whyAndHow: 'Often paired with ちょうど ("just") or 今 ("now"). Example: 「ちょうど今、出かけるところです」 ("I’m just about to head out").'
          },
          {
            id: 'ch319-bakari',
            japanese: 'V-た ＋ ばかりだ',
            romaji: '...ta bakari da',
            english: 'just did (subjective recency)',
            whyAndHow: 'Works for minutes, days, months, or even years ago if it still feels fresh! Conjugates like a な-adjective: 来たばかりの頃.'
          },
          {
            id: 'ch319-chuu',
            japanese: 'N ＋ 中（ちゅう）',
            romaji: '...chuu',
            english: 'in the middle of / currently',
            whyAndHow: 'Attaches to action nouns: 仕事中 (at work), 運転中 (driving), 使用中 (in use / occupied), 営業中 (open for business).'
          },
          {
            id: 'ch319-juu',
            japanese: 'Time / Place ＋ 中（じゅう）',
            romaji: '...juu',
            english: 'all through / all over',
            whyAndHow: 'Attaches to time spans or locations: 一年中 (all year round), 日本中 (all over Japan), 部屋中 (all over the room).'
          },
          {
            id: 'ch319-kiri',
            japanese: 'V-た ＋ きり',
            romaji: '...ta kiri',
            english: 'ever since doing... (and nothing else happened)',
            whyAndHow: 'Highlights an ongoing absence or unchanged state: 「去年会ったきり、連絡がない」 ("Since we met last year, I haven’t heard from him").'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Three Camera Clicks With ところ',
        formula: 'V-dict ところ (Before) → V-ている ところ (During) → V-た ところ (Right After)',
        formulaMeaning: 'Describe the exact phase of an action happening right now.',
        whyItWorks: 'Notice how the verb form before ところ acts like a progress bar! Dictionary form = 0% (about to start), ている = 50% (in progress), た-form = 100% (just completed). Add 〜に ("right at the moment when") to connect it to another event: 「寝ようとしたところに電話が鳴った」 ("Just as I was about to sleep, the phone rang").',
        examples: [
          {
            japanese: '今からご飯を食べるところです。',
            romaji: 'Ima kara gohan o taberu tokoro desu.',
            english: 'I am just about to eat a meal now.',
            breakdown: '食べる (dictionary form) + ところ → right before starting'
          },
          {
            japanese: '今、レポートを書いているところです。',
            romaji: 'Ima, repooto o kaite iru tokoro desu.',
            english: 'I am right in the middle of writing the report now.',
            breakdown: '書いている (progressive) + ところ → in the middle of it'
          },
          {
            japanese: 'さっき駅に着いたところです。',
            romaji: 'Sakki eki ni tsuita tokoro desu.',
            english: 'I just arrived at the station a moment ago.',
            breakdown: '着いた (past) + ところ → literally seconds/minutes ago'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Catching Up on a Busy Afternoon',
        setting: 'A phone call between coworkers, Mio and Takashi.',
        lines: [
          {
            speaker: '美緒',
            japanese: 'あ、もしもし、たかしさん？今、仕事中だった？',
            romaji: 'A, moshi moshi, Takashi-san? Ima, shigotochuu datta?',
            english: 'Oh, hello, Takashi? Were you in the middle of work right now?'
          },
          {
            speaker: 'たかし',
            japanese: 'ううん、ちょうど会議が終わったところだから大丈夫だよ。',
            romaji: 'Uun, choudo kaigi ga owatta tokoro da kara daijoubu da yo.',
            english: 'No, the meeting just ended right this second, so it’s fine.'
          },
          {
            speaker: '美緒',
            japanese: 'よかった！先週入社したばかりの新人さん、元気にしてる？',
            romaji: 'Yokatta! Senshuu nyuusha shita bakari no shinjin-san, genki ni shiteru?',
            english: 'Good! How is the new hire who just joined the company last week doing?'
          },
          {
            speaker: 'たかし',
            japanese: 'うん、一日中メモを取りながら頑張っているよ。',
            romaji: 'Un, ichinichijuu memo o torinagara ganbatte iru yo.',
            english: 'Yeah, she’s doing her best, taking notes all day long.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Nail the Exact Timing',
        instructions: 'Choose the timing expression that fits both the timeframe and grammar.',
        exercises: [
          {
            prompt: 'You bought this phone three weeks ago, and it still feels brand new to you.',
            sentenceWithBlank: 'このスマホは先月買った＿＿＿なのに、もう傷がついた。',
            options: ['ばかり', 'ところ', 'きり', 'ちゅう'],
            answer: 'ばかり',
            explanation: 'For events from weeks or months ago that still feel recent, use たばかり (not ところ).'
          },
          {
            prompt: 'How do you say "all over the world"?',
            sentenceWithBlank: 'この歌は＿＿＿で愛されています。',
            options: ['世界中（せかいじゅう）', '世界中（せかいちゅう）', '世界ばかり', '世界ところ'],
            answer: '世界中（せかいじゅう）',
            explanation: 'With place or time nouns meaning "all over / throughout," 中 is read じゅう → せかいじゅう.'
          },
          {
            prompt: 'Since borrowing my book last month, he hasn’t returned it.',
            sentenceWithBlank: '彼は先月本を借りた＿＿＿、まだ返してくれない。',
            options: ['きり', 'ばかり', 'ところ', '中'],
            answer: 'きり',
            explanation: 'V-た + きり means "ever since doing X, the expected follow-up hasn’t happened."'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Timing Sentence',
        instructions: 'Put the tiles in order to form a natural sentence.',
        exercises: [
          {
            englishPrompt: 'I was just about to leave the house when my friend arrived.',
            tiles: ['家を出ようとした', '友達が来た。', 'ところに、', 'ちょうど'],
            correctSentence: 'ちょうど家を出ようとしたところに、友達が来た。',
            romaji: 'Choudo ie o deyou to shita tokoro ni, tomodachi ga kita.',
            explanation: 'ちょうど + V-ようとした + ところに ("right at the moment I was about to...") + event.'
          },
          {
            englishPrompt: 'Because I am driving right now, I will call you back later.',
            tiles: ['あとでかけ直します。', '今', '運転中なので、'],
            correctSentence: '今運転中なので、あとでかけ直します。',
            romaji: 'Ima untenchuu na node, ato de kakenaoshimasu.',
            explanation: 'State the current activity with 〜中 (今運転中なので、) + follow-up action (あとでかけ直します).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which sentence correctly describes graduating from college 2 months ago?',
        audioText: '先々月、大学を卒業したばかりです。',
        options: [
          { label: '先々月、大学を卒業したところです。', isCorrect: false },
          { label: '先々月、大学を卒業したばかりです。', sublabel: 'Subjective recency works for months ago', isCorrect: true },
          { label: '先々月、大学を卒業中でした。', isCorrect: false },
          { label: '先々月、大学を卒業したきりです。', isCorrect: false }
        ],
        gentleTip: 'ところ is only for literal seconds/minutes ago; ばかり works for weeks, months, or years if it still feels fresh!'
      },
      {
        prompt: 'How is 中 read in 会議中 ("in a meeting") vs. 一日中 ("all day long")?',
        audioText: '会議中・一日中',
        options: [
          { label: '会議ちゅう / 一日じゅう', sublabel: 'ちゅう = in progress; じゅう = throughout', isCorrect: true },
          { label: '会議じゅう / 一日ちゅう', isCorrect: false },
          { label: 'Both are read ちゅう', isCorrect: false },
          { label: 'Both are read じゅう', isCorrect: false }
        ],
        gentleTip: 'Action in progress = ちゅう (会議中, 授業中); entire time/place = じゅう (一日中, 世界中).'
      },
      {
        prompt: 'What does 「座ったきり、一度も立っていない」 mean?',
        audioText: '座ったきり、一度も立っていない',
        options: [
          { label: 'Since sitting down, they haven’t stood up even once.', isCorrect: true },
          { label: 'They are just about to sit down.', isCorrect: false },
          { label: 'They are sitting all day long.', isCorrect: false },
          { label: 'They just sat down two seconds ago.', isCorrect: false }
        ],
        gentleTip: 'V-た + きり expresses "ever since doing X, nothing further has changed."'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 320
  // =========================================================================
  {
    id: 'vol4-ch320',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 320,
    title: 'Deep Dive: Decisions & Habit Changes',
    subtitle: 'Tell apart ことにする (I decided), ことになる (it was decided), ようにする (try to), and ようになる (came to be able).',
    tag: 'Verbs',
    pages: [
      {
        kind: 'concept',
        heading: 'The Four "Make It Happen" Verb Endings',
        body: [
          'This quartet—ことにする, ことになる, ようにする, and ようになる—is one of the absolute pillars of JLPT N3. At first glance, all four look like twins, because they all pair こと or よう with する or なる. Once you see the two simple axes they sit on, however, you will never mix them up again!',
          'Axis 1 is する vs. なる. Just like everywhere else in Japanese, する means an ACTIVE human choice or effort ("I do / I decide / I make an effort"), while なる means something HAPPENS naturally or externally ("it turns out / it becomes decided / a state changes").',
          'Axis 2 is こと vs. よう. こと wraps concrete, one-time DECISIONS or rules ("I decided to study abroad," "It was decided that I’ll transfer to Osaka"). Meanwhile, よう wraps gradual HABITS, abilities, and state changes ("I’m making an effort to eat more vegetables," "I’ve become able to read kanji").',
          'Put the two axes together and four crystal-clear meanings appear: (1) ことにする = "I decide to do X" (your personal decision); (2) ことになる = "It has been decided that X" (a company rule, group decision, or external outcome—great for sounding humble even about your own plans!); (3) ようにする = "I try / make sure to do X" (ongoing daily effort or habit); (4) ようになる = "I came to be able to / started doing X" (a gradual ability or habit shift).',
          'Watch out for a super useful cultural nuance with ことになる! Even when YOU chose to quit your job or get married, Japanese speakers often say 「来月結婚することになりました」 ("It has been decided that we’re getting married next month") instead of ことにしました. Using ことになる softens the announcement, making it sound modest and respectful of everyone involved.'
        ],
        comparison: {
          leftLabel: 'Decisions & Rules (こと)',
          leftText: '日本へ行くことにした (I decided to go) vs. 日本へ行くことになった (It was decided / scheduled that I’ll go)',
          rightLabel: 'Habits & Abilities (よう)',
          rightText: '毎日歩くようにしている (I make sure to walk daily) vs. たくさん歩けるようになった (I became able to walk a lot)'
        },
        takeaway: 'こと = concrete decision (する = my choice, なる = decided for me); よう = habit or ability (する = make an effort, なる = gradual change).'
      },
      {
        kind: 'items',
        heading: 'The 4-Way Decision & Habit Matrix',
        intro: 'Notice the tense each pattern loves—especially ことにしている and ようになった!',
        itemType: 'vocab',
        items: [
          {
            id: 'ch320-kotonisuru',
            japanese: 'V-dict / V-ない ＋ ことにする',
            romaji: '...koto ni suru',
            english: 'to decide to (personal choice)',
            whyAndHow: 'Use past ことにした for a decision already made. Use ことにしている for a personal rule you currently follow ("I make it a rule to...").'
          },
          {
            id: 'ch320-kotoninaru',
            japanese: 'V-dict / V-ない ＋ ことになる',
            romaji: '...koto ni naru',
            english: 'it has been decided that... (external decision / outcome)',
            whyAndHow: 'Use ことに なった for announcements (transfers, rules, weddings), and ことに なっている for established rules ("It is a rule that...").'
          },
          {
            id: 'ch320-younisuru',
            japanese: 'V-dict / V-ない ＋ ようにする',
            romaji: '...you ni suru',
            english: 'to make an effort to / try to (habitual effort)',
            whyAndHow: 'Focuses on ongoing care or effort: 「甘いものを食べないようにしています」 ("I’m trying not to eat sweets").'
          },
          {
            id: 'ch320-youninaru',
            japanese: 'V-dict / V-potential / V-ない ＋ ようになる',
            romaji: '...you ni naru',
            english: 'to come to / become able to (change over time)',
            whyAndHow: 'Shows a shift from "couldn’t / didn’t" to "can / do": 「漢字が書けるようになった」 ("I became able to write kanji").'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Continuous Habits: 〜ている Forms',
        formula: 'V-dict ＋ ことにしている (Personal Rule) ｜ V-dict ＋ ようにしている (Daily Effort)',
        formulaMeaning: 'Describe healthy routines and habits you are currently keeping up.',
        whyItWorks: 'In real conversation, ことにする and ようにする often appear in their 〜ている form! Saying 「毎朝水を飲むようにしています」 means "I make an effort to drink water every morning (and I’m doing it these days)." Saying 「毎日日記を書くことにしています」 means "I’ve made it a personal rule to write a diary every day."',
        examples: [
          {
            japanese: '健康のために、エレベーターを使わないで階段を使うようにしています。',
            romaji: 'Kenkou no tame ni, erebeetaa o tsukawanaide kaidan o tsukau you ni shite imasu.',
            english: 'For my health, I try to take the stairs instead of the elevator.',
            breakdown: '使う (habitual effort) + ようにしています'
          },
          {
            japanese: '来月から東京本社で働くことになりました。',
            romaji: 'Raigetsu kara Toukyou honsha de hataraku koto ni narimashita.',
            english: 'It has been decided that I will work at the Tokyo headquarters starting next month.',
            breakdown: 'Company transfer (external decision) → 働く + ことになりました'
          },
          {
            japanese: '毎日練習したので、ギターが弾けるようになりました。',
            romaji: 'Mainichi renshuu shita node, gitaa ga hikeru you ni narimashita.',
            english: 'Because I practiced every day, I became able to play the guitar.',
            breakdown: '弾ける (potential verb) + ようになりました (new ability)'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Why Japanese Loves ことになる for Good News',
        tipTitle: 'The Art of Sounding Humble About Your Own Life Changes',
        body: [
          'Imagine you just got engaged or accepted a dream job. In English, you’d proudly say, "We decided to get married in October!" In Japanese, saying 「十月に結婚することにしました」 is grammatically fine, but it can sound slightly abrupt—almost as if you made the decision all by yourself without consulting parents or circumstances.',
          'Instead, native speakers almost always say 「十月に結婚することになりました」 ("It has turned out / been decided that we’re getting married in October"). By using なる instead of する, you gently credit fate, family harmony, and everyone’s support.',
          'Similarly, in a company email, if a meeting is moved to Thursday, writing 「木曜日に変更することになりました」 ("It has been decided to change it to Thursday") sounds smooth and collaborative, rather than bossy.'
        ],
        commonMistake: {
          wrong: '日本語が話せることになりました。 (Using こと with a potential ability)',
          right: '日本語が話せるようになりました。',
          why: 'Gaining an ability (話せる, 泳げる, 読める) is a gradual change of state, so it ALWAYS uses ようになる, never ことになる.'
        }
      },
      {
        kind: 'dialogue',
        heading: 'New Year’s Resolutions & Big News',
        setting: 'At an izakaya in January. Sora and Riku are catching up.',
        lines: [
          {
            speaker: 'ソラ',
            japanese: '陸、今年から何か新しいことを始めることにした？',
            romaji: 'Riku, kotoshi kara nanika atarashii koto o hajimeru koto ni shita?',
            english: 'Riku, did you decide to start anything new this year?'
          },
          {
            speaker: '陸',
            japanese: 'うん、夜十二時までに寝るようにしているんだ。前は夜更かしばかりだったからね。',
            romaji: 'Un, yoru juuniji made ni neru you ni shite iru n da. Mae wa yofukashi bakari datta kara ne.',
            english: 'Yeah, I’m trying to go to bed by midnight. Before, I used to stay up late all the time.'
          },
          {
            speaker: 'ソラ',
            japanese: 'えらいね！私は実は、四月から大阪の支店に転勤することになったんだ。',
            romaji: 'Erai ne! Watashi wa jitsu wa, shigatsu kara Oosaka no shiten ni tenkin suru koto ni natta n da.',
            english: 'Good for you! Actually, it’s been decided that I’m transferring to the Osaka branch starting in April.'
          },
          {
            speaker: '陸',
            japanese: 'ええっ、本当？最初は大変かもしれないけど、すぐに関西弁も話せるようになるよ！',
            romaji: 'Ee, hontou? Saisho wa taihen kamo shirenai kedo, sugu ni Kansaiben mo hanaseru you ni naru yo!',
            english: 'Whoa, really? It might be tough at first, but you’ll soon become able to speak Kansai dialect too!'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Decision, Rule, Effort, or Ability?',
        instructions: 'Choose the exact ending that matches the situation.',
        exercises: [
          {
            prompt: 'Ability change: "After living in Japan, I became able to eat natto."',
            sentenceWithBlank: '日本に住んでから、納豆が食べられる＿＿＿。',
            options: ['ようになりました', 'ことになりました', 'ことにしました', 'ようにしました'],
            answer: 'ようになりました',
            explanation: 'Becoming able to do something (食べられる = potential) always uses ようになりました.'
          },
          {
            prompt: 'External rule: "In this dorm, you are not allowed to make noise after 10 PM."',
            sentenceWithBlank: 'この寮では、夜十時以降は音を立てない＿＿＿。',
            options: ['ことになっている', 'ことにしている', 'ようになっている', 'ようにしている'],
            answer: 'ことになっている',
            explanation: 'An established rule or policy is expressed with ことになっている.'
          },
          {
            prompt: 'Daily effort: "I try not to drink coffee at night so I can sleep well."',
            sentenceWithBlank: 'よく眠れるように、夜はコーヒーを飲まない＿＿＿。',
            options: ['ようにしています', 'ことになりました', 'ようになりました', 'ことにします'],
            answer: 'ようにしています',
            explanation: 'An ongoing personal health effort uses 〜ようにしています.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Decision & Change Sentences',
        instructions: 'Arrange the tiles into natural Japanese.',
        exercises: [
          {
            englishPrompt: 'I decided to quit my part-time job next month.',
            tiles: ['アルバイトを', '来月で', 'ことにした。', '辞める'],
            correctSentence: '来月でアルバイトを辞めることにした。',
            romaji: 'Raigetsu de arubaito o yameru koto ni shita.',
            explanation: 'Time (来月で) + object + verb (アルバイトを辞める) + personal decision (ことにした).'
          },
          {
            englishPrompt: 'My little brother has become able to ride a bicycle.',
            tiles: ['乗れる', '弟は', '自転車に', 'ようになった。'],
            correctSentence: '弟は自転車に乗れるようになった。',
            romaji: 'Otouto wa jitensha ni noreru you ni natta.',
            explanation: 'Topic (弟は) + potential action (自転車に乗れる) + gradual achievement (ようになった).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which ending is used for gaining a new skill or ability (like "able to swim")?',
        audioText: '泳げるようになりました。',
        options: [
          { label: '〜ことになる', isCorrect: false },
          { label: '〜ことにする', isCorrect: false },
          { label: '〜ようになる', sublabel: 'Change of state / new ability', isCorrect: true },
          { label: '〜ようにする', isCorrect: false }
        ],
        gentleTip: 'Potential verbs (泳げる, 話せる, 読める) pair with ようになる to show a new ability!'
      },
      {
        prompt: 'What does 「来週、出張することになりました」 mean?',
        audioText: '来週、出張することになりました。',
        options: [
          { label: 'I personally decided on a whim to go on a business trip.', isCorrect: false },
          { label: 'It has been decided (by the company/schedule) that I will go on a business trip next week.', isCorrect: true },
          { label: 'I am trying to go on a business trip next week.', isCorrect: false },
          { label: 'I became able to go on business trips.', isCorrect: false }
        ],
        gentleTip: 'ことになる indicates an external decision, company assignment, or polite announcement.'
      },
      {
        prompt: 'How do you say "I try to eat vegetables every day"?',
        audioText: '毎日野菜を食べるようにしています。',
        options: [
          { label: '毎日野菜を食べるようにしています。', sublabel: 'Ongoing habit / effort', isCorrect: true },
          { label: '毎日野菜を食べることになっています。', isCorrect: false },
          { label: '毎日野菜を食べるようになりました。', isCorrect: false },
          { label: '毎日野菜を食べたことにしました。', isCorrect: false }
        ],
        gentleTip: 'V-dict + ようにしています expresses an ongoing personal effort to maintain a good habit.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 321
  // =========================================================================
  {
    id: 'vol4-ch321',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 321,
    title: 'Deep Dive: Advice, Warnings & Regret',
    subtitle: 'Give natural advice with たほうがいい, set firm rules with てはいけない, and sigh with ばよかった.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'How to Advise, Warn, and Look Back Without Sounding Bossy',
        body: [
          'Giving advice in a foreign language is delicate! Say it too softly and nobody listens; say it too strongly and you sound like a strict drill sergeant. Japanese separates gentle recommendations, firm prohibitions, and personal regrets into distinct grammar patterns so you always hit the right note.',
          'First, meet 〜たほうがいい ("you had better / it’s a good idea to") and its negative twin 〜ないほうがいい ("you had better not"). Notice the big grammar surprise: for positive advice, you use the PAST tense た-form (行ったほうがいい), NOT the dictionary form! For negative advice, you use the ない-form (行かないほうがいい).',
          'Here is a crucial social rule for 〜たほうがいい: even though textbooks translate it as "you should," to a boss or older stranger it can sound slightly pushy—like "you’d better do this!" When giving advice to superiors, soften it with 〜たらどうですか ("How about doing...?") or 〜てはいかがでしょうか. Save 〜たほうがいい for friends, family, and general tips.',
          'When you need a firm rule ("must not / not allowed to"), use 〜てはいけない (casual: 〜ちゃいけない / 〜てはだめ). You see this on signs, school rules, and safety instructions: 「ここで写真を撮ってはいけません」 ("You must not take photos here"). To give someone permission ("it’s okay to"), flip it to 〜てもいい.',
          'Finally, when it is already too late and you wish you could turn back the clock, Japanese gives you the wistful 〜ばよかった ("I wish I had...") and 〜なければよかった ("I wish I hadn’t..."). 「もっと勉強すればよかった」 ("I wish I had studied harder!"). Add のに at the end (〜ばよかったのに) to make the sigh of regret even deeper!'
        ],
        comparison: {
          leftLabel: 'Advice (たほうがいい / ないほうがいい)',
          leftText: '早く寝たほうがいいよ (You’d better sleep early) / 無理をしないほうがいい (Better not overdo it)',
          rightLabel: 'Prohibition vs. Regret',
          rightText: '入ってはいけない (Must not enter!) vs. 傘を持ってくればよかった (I wish I had brought an umbrella!)'
        },
        takeaway: 'Use た/ないほうがいい for advice (friends/peers), てはいけない for strict rules, and ばよかった for "I wish I had..." regrets.'
      },
      {
        kind: 'items',
        heading: 'Advice, Rules & Regret Patterns',
        intro: 'Check the exact verb forms—especially positive た-form vs. negative ない-form!',
        itemType: 'vocab',
        items: [
          {
            id: 'ch321-tahougaii',
            japanese: 'V-た ＋ ほうがいい',
            romaji: '...ta hou ga ii',
            english: 'it’s better to / you should (positive advice)',
            whyAndHow: 'Always uses past た-form for positive advice! Adding よ softens it into a friendly tip among peers.'
          },
          {
            id: 'ch321-naihougaii',
            japanese: 'V-ない ＋ ほうがいい',
            romaji: '...nai hou ga ii',
            english: 'it’s better not to / you shouldn’t (negative advice)',
            whyAndHow: 'Uses ない-form (NOT なかった): 「夜遅くに食べないほうがいい」 ("Better not eat late at night").'
          },
          {
            id: 'ch321-tewaikenai',
            japanese: 'V-て ＋ はいけない / はだめだ',
            romaji: '...te wa ikenai / ...te wa dame da',
            english: 'must not / is not allowed to (prohibition)',
            whyAndHow: 'In casual speech, ては contracts to ちゃ and では contracts to じゃ: 「忘れちゃだめだよ！」 ("Don’t forget!").'
          },
          {
            id: 'ch321-bayokatta',
            japanese: 'V-ば ＋ よかった（のに）',
            romaji: '...ba yokatta (noni)',
            english: 'I wish I had... / should have... (regret)',
            whyAndHow: 'Made from the ば-conditional + よかった. Negative: 「言わなければよかった」 ("I wish I hadn’t said it").'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Forming Regret With ばよかった',
        formula: 'V-ば-conditional ＋ よかった（のに） ｜ V-なければ ＋ よかった（のに）',
        formulaMeaning: 'Express "I wish I had..." or "I shouldn’t have..." about a past choice.',
        whyItWorks: 'To make the ば-form: for Group 1 verbs, shift the final u-sound to e + ば (行く → 行けば, 買う → 買えば); for Group 2 verbs, replace る with れば (食べる → 食べれば); する → すれば; 来る → 来れば. For negative regret, change 〜ない to 〜なければ + よかった.',
        examples: [
          {
            japanese: '安かったから、あの靴を買えばよかったなあ。',
            romaji: 'Yasukatta kara, ano kutsu o kaeba yokatta naa.',
            english: 'Since they were cheap, I wish I had bought those shoes.',
            breakdown: '買う → 買えば + よかった (regret over a missed chance)'
          },
          {
            japanese: 'あんなにたくさん食べなければよかった。お腹が痛い…。',
            romaji: 'Anna ni takusan tabenakereba yokatta. Onaka ga itai...',
            english: 'I wish I hadn’t eaten so much. My stomach hurts...',
            breakdown: '食べない → 食べなければ + よかった (negative regret)'
          },
          {
            japanese: '博物館の中では、フラッシュを使ってはいけません。',
            romaji: 'Hakubutsukan no naka de wa, furasshu o tsukatte wa ikemasen.',
            english: 'Inside the museum, you must not use a flash.',
            breakdown: '使う → 使って + はいけません (strict rule)'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'After Missing the Last Train',
        setting: 'Outside Shibuya Station at 12:15 AM. Yuji and Naomi are looking at the closed shutter.',
        lines: [
          {
            speaker: 'ゆうじ',
            japanese: 'ああ、終電が行っちゃった！もっと早く店を出ればよかったよ。',
            romaji: 'Aa, shuuden ga itchatta! Motto hayaku mise o dereba yokatta yo.',
            english: 'Ah, the last train left! I wish we had left the restaurant earlier.'
          },
          {
            speaker: '直美',
            japanese: '本当だね。もう一杯飲まないほうがよかったかもね。',
            romaji: 'Hontou da ne. Mou ippai nomanai hou ga yokatta kamo ne.',
            english: 'Really. Maybe we shouldn’t have had that one more drink.'
          },
          {
            speaker: 'ゆうじ',
            japanese: '今からタクシーを呼んだほうがいいかな。',
            romaji: 'Ima kara takushii o yonda hou ga ii ka na.',
            english: 'I wonder if we should call a taxi now.'
          },
          {
            speaker: '直美',
            japanese: 'うん、そうしよう。寒いから、外でずっと待ってちゃだめだよ。',
            romaji: 'Un, sou shiyou. Samui kara, soto de zutto matte cha dame da yo.',
            english: 'Yeah, let’s do that. It’s cold, so we mustn’t keep waiting outside.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Advice, Rules, or Regret?',
        instructions: 'Pick the form that fits the grammar and situation.',
        exercises: [
          {
            prompt: 'Positive advice: "You have a fever, so you had better rest today."',
            sentenceWithBlank: '熱があるなら、今日はゆっくり＿＿＿ほうがいいですよ。',
            options: ['休んだ', '休む', '休んで', '休めば'],
            answer: '休んだ',
            explanation: 'Positive advice with ほうがいい always uses the past た-form: 休んだほうがいい.'
          },
          {
            prompt: 'Regret: "It’s pouring! I wish I had checked the weather forecast."',
            sentenceWithBlank: 'すごい雨！天気予報を＿＿＿よかった。',
            options: ['見れば', '見た', '見ない', '見ては'],
            answer: '見れば',
            explanation: 'Regret ("I wish I had...") uses the ば-conditional + よかった → 見ればよかった.'
          },
          {
            prompt: 'Strict rule: "You must not park your bicycle here."',
            sentenceWithBlank: 'ここに自転車を＿＿＿いけません。',
            options: ['止めては', '止めた', '止めれば', '止めない'],
            answer: '止めては',
            explanation: 'Prohibition ("must not") uses て-form + はいけません → 止めてはいけません.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Advice & Regret Sentences',
        instructions: 'Arrange the tiles into natural Japanese.',
        exercises: [
          {
            englishPrompt: 'It’s better not to drink too much coffee before sleeping.',
            tiles: ['コーヒーを', '寝る前に', '飲まないほうがいい。', 'あまり'],
            correctSentence: '寝る前にあまりコーヒーを飲まないほうがいい。',
            romaji: 'Neru mae ni amari koohii o nomanai hou ga ii.',
            explanation: 'Time (寝る前に) + degree (あまり) + object (コーヒーを) + negative advice (飲まないほうがいい).'
          },
          {
            englishPrompt: 'I wish I had asked the teacher earlier.',
            tiles: ['先生に', 'もっと早く', 'よかったのに。', '聞けば'],
            correctSentence: 'もっと早く先生に聞けばよかったのに。',
            romaji: 'Motto hayaku sensei ni kikeba yokatta noni.',
            explanation: 'Adverb (もっと早く) + target (先生に) + regret (聞けばよかったのに).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which sentence gives natural positive advice ("You should eat breakfast")?',
        audioText: '朝ごはんを食べたほうがいいですよ。',
        options: [
          { label: '朝ごはんを食べるほうがいいですよ。', isCorrect: false },
          { label: '朝ごはんを食べたほうがいいですよ。', sublabel: 'Uses た-form for positive advice', isCorrect: true },
          { label: '朝ごはんを食べてはいけませんよ。', isCorrect: false },
          { label: '朝ごはんを食べればよかったですよ。', isCorrect: false }
        ],
        gentleTip: 'Positive advice uses V-た + ほうがいい, while negative advice uses V-ない + ほうがいい.'
      },
      {
        prompt: 'How do you say "I wish I hadn’t bought it"?',
        audioText: '買わなければよかった。',
        options: [
          { label: '買わなければよかった。', sublabel: 'Negative ば-form + よかった', isCorrect: true },
          { label: '買わないほうがいい。', isCorrect: false },
          { label: '買ってはいけなかった。', isCorrect: false },
          { label: '買えばよかった。', isCorrect: false }
        ],
        gentleTip: 'For negative regret ("wish I hadn’t"), change ない to なければ + よかった.'
      },
      {
        prompt: 'What does 「ここで遊んじゃだめ！」 mean in casual Japanese?',
        audioText: 'ここで遊んじゃだめ！',
        options: [
          { label: 'You should play here!', isCorrect: false },
          { label: 'You must not play here!', sublabel: 'んじゃ = では contraction', isCorrect: true },
          { label: 'I wish we had played here!', isCorrect: false },
          { label: 'It’s okay to play here!', isCorrect: false }
        ],
        gentleTip: '遊んではだめ contracts to 遊んじゃだめ in casual speech, meaning "Don’t play here!"'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 322
  // =========================================================================
  {
    id: 'vol4-ch322',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 322,
    title: 'Deep Dive: Japanese Workplace Culture',
    subtitle: 'Master 報連相 (Horenso), business card etiquette, and 上座・下座 seating order.',
    tag: 'Orientation',
    pages: [
      {
        kind: 'concept',
        heading: 'The Unwritten Rules That Make Japanese Offices Hum',
        body: [
          'Walking into a Japanese office for the first time feels a bit like stepping onto a well-rehearsed stage: everyone knows where to stand, how to hand over a card, and when to speak up. Understanding these customs isn’t about rigid rules—it’s about making your teammates and clients feel completely taken care of.',
          'The heartbeat of Japanese teamwork is 報連相 (ほうれんそう, Horenso), a clever pun on the word for spinach! It stands for three habits: 報告 (ほうこく, reporting results or progress), 連絡 (れんらく, sharing updates and schedules), and 相談 (そうだん, consulting early when you hit a snag). In Japan, waiting until a problem is 100% solved before telling your boss can actually cause worry; sharing a quick 「今ここまで進んでいます」 ("Here’s where things stand so far") builds huge trust.',
          'Next comes 名刺交換 (めいしこうかん, exchanging business cards). In Japan, a business card represents the person’s professional identity, so you treat it with the same care as a fragile gift. Always stand up, hold the card with BOTH hands, face the text toward the other person, and say your company and name clearly: 「〇〇株式会社の山田と申します。よろしくお願いいたします。」',
          'When you receive their card, accept it with both hands while saying 「頂戴いたします」 ("I humbly receive this"), take a moment to actually read their name and title, and NEVER shove it straight into your back pocket! During a meeting, rest the cards neatly on the table in front of you in the order people are seated—it even doubles as a handy cheat sheet for names.',
          'Finally, every room, taxi, and elevator in Japan has an invisible map of 上座 (かみざ, the seat of honor) and 下座 (しもざ, the host/junior seat). The general rule is simple: the seat farthest from the door (and closest to a nice view or painting) is 上座 for the most important guest or senior person, while the seat closest to the door (easiest for getting up to pour tea or call staff) is 下座 for the host or newest team member.'
        ],
        comparison: {
          leftLabel: '上座 (Guest / Senior Seat)',
          leftText: 'Farthest from the door, safest & quietest spot (or back seat behind the driver in a taxi).',
          rightLabel: '下座 (Host / Junior Seat)',
          rightText: 'Closest to the door, convenient for greeting or serving (or front passenger seat in a taxi).'
        },
        takeaway: 'Practice 報連相 early and often, handle business cards with both hands, and offer the seat farthest from the door (上座) to guests and seniors.'
      },
      {
        kind: 'items',
        heading: 'Essential Workplace & Etiquette Vocabulary',
        intro: 'These terms appear constantly in business Japanese, orientation manuals, and N3 workplace readings.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch322-horenso',
            japanese: '報連相（ほうれんそう）',
            romaji: 'hourensou',
            english: 'Report (報告), Contact (連絡), Consult (相談)',
            whyAndHow: 'The three pillars of workplace communication. When in doubt, consult (相談する) early rather than guessing alone.'
          },
          {
            id: 'ch322-meishi',
            japanese: '名刺（めいし）',
            romaji: 'meishi',
            english: 'business card',
            whyAndHow: 'Always carry a clean card case (名刺入れ). Present and receive with both hands, never covering the person’s name or logo.'
          },
          {
            id: 'ch322-choudai',
            japanese: '頂戴いたします（ちょうだいいたします）',
            romaji: 'choudai itashimasu',
            english: 'I humbly receive this',
            whyAndHow: 'The polite, formal phrase spoken the moment you accept someone’s business card or gift.'
          },
          {
            id: 'ch322-kamiza',
            japanese: '上座・下座（かみざ・しもざ）',
            romaji: 'kamiza / shimoza',
            english: 'seat of honor / lower (host) seat',
            whyAndHow: 'In a meeting room, the guest sits at 上座 (deepest inside the room). If someone says 「こちらへどうぞ」, follow their lead warmly.'
          },
          {
            id: 'ch322-otsukare',
            japanese: 'お疲れ様です（おつかれさまです）',
            romaji: 'o-tsukaresama desu',
            english: 'Thank you for your hard work / Hello (in-office greeting)',
            whyAndHow: 'Used when passing coworkers in the hall, starting a meeting, or leaving for the day (「お先に失礼いたします」).'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Bad News Travels First! (悪い報告ほど早く)',
        tipTitle: 'Why Hiding a Mistake Is the Biggest Workplace Taboo',
        body: [
          'Every new employee in Japan hears the famous proverb: 「悪い報告ほど早く」 ("The worse the news, the faster you should report it"). If you miss a deadline, send the wrong file, or lose a receipt, trying to fix it secretly for three hours only makes things worse.',
          'Instead, walk over to your supervisor (or message them immediately) with three crisp pieces of information: (1) what happened, (2) why it happened, and (3) what you propose to do next. Saying 「ご相談があるのですが…」 ("I have something I’d like to consult you about...") shows maturity and responsibility.',
          'Also remember the magic leaving-work phrase: when you finish before your teammates, say 「お先に失礼いたします」 ("Excuse me for leaving ahead of you"), and those staying behind will reply 「お疲れ様でした！」 ("Thank you for your hard work!").'
        ],
        commonMistake: {
          wrong: 'Receiving a business card with one hand and putting it straight into your pocket.',
          right: 'Receiving with both hands, saying 「頂戴いたします」, and placing it neatly on the table during the meeting.',
          why: 'Treating a business card casually can feel like treating the person’s name and company lightly.'
        }
      },
      {
        kind: 'dialogue',
        heading: 'First Client Meeting & Card Exchange',
        setting: 'A conference room. New employee Ken (with Manager Sato) meets Client Ms. Hayashi.',
        lines: [
          {
            speaker: '林（お客様）',
            japanese: 'はじめまして、あおば商事の林と申します。',
            romaji: 'Hajimemashite, Aoba Shouji no Hayashi to moushimasu.',
            english: 'Nice to meet you. My name is Hayashi from Aoba Trading.'
          },
          {
            speaker: '健（新入社員）',
            japanese: 'はじめまして、みらいITの健と申します。よろしくお願いいたします。',
            romaji: 'Hajimemashite, Mirai IT no Ken to moushimasu. Yoroshiku onegai itashimasu.',
            english: 'Nice to meet you. My name is Ken from Mirai IT. Pleased to meet you.'
          },
          {
            speaker: '健（新入社員）',
            japanese: '頂戴いたします。林様ですね。本日はお越しいただき、ありがとうございます。',
            romaji: 'Choudai itashimasu. Hayashi-sama desu ne. Honjitsu wa o-koshi itadaki, arigatou gozaimasu.',
            english: 'I humbly receive your card. Ms. Hayashi, is it? Thank you very much for coming today.'
          },
          {
            speaker: '佐藤（上司）',
            japanese: '林様、どうぞ奥のお席におかけください。',
            romaji: 'Hayashi-sama, douzo oku no o-seki ni o-kake kudasai.',
            english: 'Ms. Hayashi, please have a seat at the seat further inside (the seat of honor).'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Office Memo: Onboarding Guide for New Staff',
        title: '新入社員のみなさんへ：職場の基本マナー',
        paragraphs: [
          {
            japanese: '入社おめでとうございます。仕事に慣れるまでは分からないことが多いと思いますが、困ったときは一人で悩まず、すぐに先輩や上司に相談してください。日本では「報連相（報告・連絡・相談）」がとても大切にされています。',
            romaji: 'Nyuusha omedetou gozaimasu. Shigoto ni nareru made wa wakaranai koto ga ooi to omoimasu ga, komatta toki wa hitori de nayamazu, sugu ni senpai ya joushi ni soudan shite kudasai. Nihon de wa "hourensou (houkoku, renraku, soudan)" ga totemo taisetsu ni sarete imasu.',
            english: 'Congratulations on joining the company. Until you get used to the job, there will probably be many things you don’t know, so when you are in trouble, please don’t worry alone—consult your senior colleagues or boss right away. In Japan, "Horenso" (reporting, contacting, consulting) is valued very highly.'
          },
          {
            japanese: 'また、会議室にお客様をご案内するときは、ドアから一番遠い「上座」にお座りいただきましょう。自分が座るのはドアに一番近い「下座」です。名刺を受け取るときは必ず両手で持ち、「頂戴いたします」とあいさつしましょう。',
            romaji: 'Mata, kaigishitsu ni o-kyakusama o go-annai suru toki wa, doa kara ichiban tooi "kamiza" ni o-suwari itadakimashou. Jibun ga suwaru no wa doa ni ichiban chikai "shimoza" desu. Meishi o uketoru toki wa kanarazu ryoute de mochi, "choudai itashimasu" to aisatsu shimashou.',
            english: 'Also, when guiding a client into a meeting room, please have them sit in the "kamiza" (seat of honor), farthest from the door. Where you sit is the "shimoza," closest to the door. When receiving a business card, always hold it with both hands and greet them with "Choudai itashimasu."'
          }
        ],
        questions: [
          {
            question: 'According to the memo, what should you do when you are having trouble with work?',
            options: [
              'Solve it completely on your own before telling anyone.',
              'Consult a senior colleague or boss right away.',
              'Wait until the end of the month to report.',
              'Send a business card to your boss.'
            ],
            answer: 'Consult a senior colleague or boss right away.'
          },
          {
            question: 'Where should a visiting client sit in a meeting room?',
            options: [
              'Closest to the door (下座).',
              'Farthest from the door (上座).',
              'Standing near the whiteboard.',
              'Anywhere is fine.'
            ],
            answer: 'Farthest from the door (上座).'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Workplace Etiquette',
        instructions: 'Choose the right expression or custom for each office situation.',
        exercises: [
          {
            prompt: 'You are leaving the office while coworkers are still working.',
            sentenceWithBlank: '「＿＿＿。」「お疲れ様でした！」',
            options: ['お先に失礼いたします', '頂戴いたします', 'いらっしゃいませ', 'ごちそうさまでした'],
            answer: 'お先に失礼いたします',
            explanation: 'お先に失礼いたします ("Excuse me for leaving before you") is the standard parting greeting at work.'
          },
          {
            prompt: 'In Horenso (報連相), what does 相 stand for?',
            sentenceWithBlank: '報＝報告、連＝連絡、相＝＿＿＿。',
            options: ['相談（そうだん）', '想像（そうぞう）', '掃除（そうじ）', '相当（そうとう）'],
            answer: '相談（そうだん）',
            explanation: '相談 (consulting) is the third pillar of 報連相.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Workplace Greeting',
        instructions: 'Arrange the tiles into a polite, natural office sentence.',
        exercises: [
          {
            englishPrompt: 'Please have a seat at the seat further inside.',
            tiles: ['どうぞ', 'おかけください。', '奥の', 'お席に'],
            correctSentence: 'どうぞ奥のお席におかけください。',
            romaji: 'Douzo oku no o-seki ni o-kake kudasai.',
            explanation: 'Polite invitation (どうぞ) + location (奥のお席に) + respectful "please sit" (おかけください).'
          },
          {
            englishPrompt: 'I have something I would like to consult you about regarding tomorrow’s meeting.',
            tiles: ['明日の会議について', 'あるのですが。', 'ご相談が'],
            correctSentence: '明日の会議についてご相談があるのですが。',
            romaji: 'Ashita no kaigi ni tsuite go-soudan ga aru no desu ga.',
            explanation: 'Topic (明日の会議について) + polite noun (ご相談があるのですが).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What are the three words behind 報連相 (Horenso)?',
        audioText: '報告・連絡・相談',
        options: [
          { label: 'Report (報告), Contact (連絡), Consult (相談)', isCorrect: true },
          { label: 'Bow, Smile, Leave', isCorrect: false },
          { label: 'Read, Write, Speak', isCorrect: false },
          { label: 'Morning, Noon, Evening', isCorrect: false }
        ],
        gentleTip: '報連相 = 報告 (report), 連絡 (contact/update), 相談 (consult).'
      },
      {
        prompt: 'When receiving a business card (名刺), what should you do?',
        audioText: '頂戴いたします。',
        options: [
          { label: 'Take it with one hand and put it in your pocket.', isCorrect: false },
          { label: 'Receive it with both hands, say 「頂戴いたします」, and place it neatly on the table.', isCorrect: true },
          { label: 'Write notes on it immediately.', isCorrect: false },
          { label: 'Give it back after reading.', isCorrect: false }
        ],
        gentleTip: 'Two hands + 「頂戴いたします」 + keeping it neatly on the table shows respect.'
      },
      {
        prompt: 'In a meeting room, which seat is 上座 (kamiza, the seat of honor)?',
        audioText: '上座',
        options: [
          { label: 'The seat closest to the door.', isCorrect: false },
          { label: 'The seat farthest from the door.', sublabel: 'Reserved for guests & seniors', isCorrect: true },
          { label: 'The chair next to the trash can.', isCorrect: false },
          { label: 'The standing spot.', isCorrect: false }
        ],
        gentleTip: '上座 is farthest from the door; 下座 is closest to the door.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 323
  // =========================================================================
  {
    id: 'vol4-ch323',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 323,
    title: 'Deep Dive: Living in Japan Logistics',
    subtitle: 'Navigate apartment contracts, utilities, strict trash sorting, and City Hall registration.',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'Surviving & Thriving During Your First Week in a Japanese Apartment',
        body: [
          'Moving into your own place in Japan is exciting, and it also introduces a whole new set of everyday vocabulary you rarely see in basic textbooks! Knowing words like 敷金 (しききん, security deposit), 礼金 (れいきん, key money), and 住民票 (じゅうみんひょう, certificate of residence) turns intimidating paperwork into a smooth checklist.',
          'First, let’s decode apartment contracts. When you rent in Japan, you often see two upfront fees: 敷金 (a refundable deposit used to cover repairs when you move out) and 礼金 (a non-refundable "thank-you gift" to the landlord, though many modern apartments advertise 礼金ゼロ!). You also pay monthly 家賃 (やちん, rent) plus 管理費 (かんりひ, building maintenance fee).',
          'Second, within 14 days of moving into a new neighborhood, you must visit your local 市役所 (しやくしょ, city hall) or 区役所 (くやくしょ, ward office) to complete 転入届 (てんにゅうとどけ, moving-in notification) and register your address on your Residence Card (在留カード). While you’re there, you can also sign up for National Health Insurance (国民健康保険).',
          'Third, setting up utilities—電気 (electricity), ガス (gas), and 水道 (water)—usually happens online or by phone a few days before move-in. Important quirk: while electricity and water turn on automatically or with a quick switch, GAS almost always requires a technician to visit in person for a 10-minute safety check (ガスの開栓立ち会い)!',
          'Finally, every Japanese neighborhood has strict, color-coded trash rules (ゴミの分別, ごみのぶんべつ). Most areas separate 燃えるゴミ (burnable trash), 燃えないゴミ (non-burnable), 資源ゴミ (recyclables like PET bottles, cans, and cardboard), and 粗大ゴミ (oversized trash like furniture, which requires buying a special sticker at a convenience store!). Always put trash out BEFORE 8:00 AM on the designated morning—never the night before!'
        ],
        comparison: {
          leftLabel: '敷金 (Shikikin) vs. 礼金 (Reikin)',
          leftText: '敷金 = refundable security deposit; 礼金 = non-refundable key money to landlord',
          rightLabel: '燃えるゴミ vs. 資源ゴミ',
          rightText: '燃えるゴミ = food scraps & paper; 資源ゴミ = rinsed PET bottles, cans & glass'
        },
        takeaway: 'Register your address at City Hall within 14 days, book an in-person gas opening, and follow your ward’s morning trash-sorting calendar.'
      },
      {
        kind: 'items',
        heading: 'Real-Life Moving & City Hall Vocabulary',
        intro: 'Keep these 7 practical words handy when reading rental listings, utility bills, and municipal flyers.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch323-yachin',
            japanese: '家賃・敷金・礼金',
            romaji: 'yachin / shikikin / reikin',
            english: 'monthly rent / security deposit / key money',
            whyAndHow: 'Look for 敷金・礼金なし ("no deposit, no key money") on apartment search sites if you want lower upfront costs.'
          },
          {
            id: 'ch323-kuyakusho',
            japanese: '区役所・市役所（くやくしょ・しやくしょ）',
            romaji: 'kuyakusho / shiyakusho',
            english: 'ward office / city hall',
            whyAndHow: 'Where you register your address (住民登録), get a 住民票, and handle health insurance.'
          },
          {
            id: 'ch323-juminhyo',
            japanese: '住民票（じゅうみんひょう）',
            romaji: 'juuminhyou',
            english: 'certificate of residence',
            whyAndHow: 'Frequently required when opening a bank account, signing a phone plan, or starting a new job.'
          },
          {
            id: 'ch323-bunbetsu',
            japanese: 'ゴミの分別（ぶんべつ）',
            romaji: 'gomi no bunbetsu',
            english: 'trash sorting / separation',
            whyAndHow: 'Each city has its own chart. Usually: 燃えるゴミ (burnable), 燃えないゴミ (non-burnable), 資源ゴミ (recyclables).'
          },
          {
            id: 'ch323-sodai',
            japanese: '粗大ゴミ（そだいごみ）',
            romaji: 'sodaigomi',
            english: 'oversized trash (furniture, bikes, etc.)',
            whyAndHow: 'You must reserve a pickup online/by phone and stick a paid 粗大ゴミ処理券 (fee sticker) from a konbini onto the item.'
          },
          {
            id: 'ch323-hoshounin',
            japanese: '保証人（ほしょうにん）',
            romaji: 'hoshounin',
            english: 'guarantor',
            whyAndHow: 'Many apartments require a guarantor or a 保証会社 (guarantor company) to co-sign the lease.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'The Secret of Moving-In Greetings (引っ越しのあいさつ)',
        tipTitle: 'A Small Towel or Box of Sweets Goes a Long Way',
        body: [
          'In Japan, when you move into a new apartment or house, it is a lovely custom to briefly greet your immediate neighbors—usually the rooms to your left, right, and directly below you (since footsteps travel downward!).',
          'You don’t need anything fancy: a small 500-yen box of wrapped snacks, tea bags, or dish soap from a department store or supermarket is traditional. Ring the bell gently, smile, and say: 「今日、隣の302号室に引っ越してきました〇〇と申します。これからよろしくお願いいたします。」 ("Hello, I’m [Name], and I moved into room 302 next door today. Nice to meet you.")',
          'Even if your neighbor isn’t home, leaving a polite note in their mailbox builds instant goodwill—and makes everyone much more forgiving if you accidentally drop a pan in the kitchen!'
        ],
        commonMistake: {
          wrong: 'Putting unsorted trash bags out at 11:00 PM the night before pickup.',
          right: 'Sorting burnables, plastics, and bottles, and placing them out before 8:00 AM on the designated morning.',
          why: 'Trash left out overnight attracts crows and cats, and unsorted bags are often left behind with a yellow warning sticker.'
        }
      },
      {
        kind: 'dialogue',
        heading: 'At the Ward Office Counter',
        setting: 'Shibuya Ward Office (区役所). Alex is registering his new address.',
        lines: [
          {
            speaker: 'アレックス',
            japanese: 'すみません、先週引っ越してきたのですが、住所の登録をお願いします。',
            romaji: 'Sumimasen, senshuu hikkoshite kita no desu ga, juusho no touroku o onegai shimasu.',
            english: 'Excuse me, I moved here last week, and I’d like to register my address please.'
          },
          {
            speaker: '職員',
            japanese: 'はい、転入届ですね。こちらの用紙にお名前と新しいご住所をご記入ください。',
            romaji: 'Hai, tennyuu todoke desu ne. Kochira no youshi ni o-namae to atarashii go-juusho o go-kinyuu kudasai.',
            english: 'Yes, a moving-in notification. Please fill in your name and new address on this form.'
          },
          {
            speaker: 'アレックス',
            japanese: 'わかりました。あのう、ゴミの出し方のカレンダーもいただけますか。',
            romaji: 'Wakarimashita. Anou, gomi no dashikata no karendaa mo itadakemasu ka.',
            english: 'Understood. Um, could I also get a trash collection calendar?'
          },
          {
            speaker: '職員',
            japanese: 'はい、どうぞ。英語と日本語の両方がありますので、こちらをお持ちください。',
            romaji: 'Hai, douzo. Eigo to Nihongo no ryouhou ga arimasu node, kochira o o-mochi kudasai.',
            english: 'Yes, here you go. We have both English and Japanese versions, so please take this.'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Apartment Notice: Trash Rules & Water Check',
        title: '入居者の皆様へ：ゴミ出しと水道点検のお知らせ',
        paragraphs: [
          {
            japanese: 'いつもマンションの清潔な管理にご協力いただき、ありがとうございます。最近、燃えるゴミの日にペットボトルや空き缶が混ざっていることがあります。資源ゴミは必ず水で軽く洗ってから、毎週木曜日の朝八時までに出してください。',
            romaji: 'Itsumo manshon no seiketsu na kanri ni go-kyouryoku itadaki, arigatou gozaimasu. Saikin, moeru gomi no hi ni petto botoru ya akikan ga mazatte iru koto ga arimasu. Shigen gomi wa kanarazu mizu de karuku aratte kara, maishuu mokuyoubi no asa hachiji made ni dashite kudasai.',
            english: 'Thank you as always for your cooperation in keeping our apartment building clean. Recently, PET bottles and empty cans have sometimes been mixed in on burnable trash days. Please be sure to lightly rinse recyclables with water and put them out by 8:00 AM every Thursday.'
          },
          {
            japanese: 'また、来週の火曜日（午前十時から十二時）に建物の水道点検を行います。点検中は三十分ほど水が出なくなりますので、あらかじめご了承ください。',
            romaji: 'Mata, raishuu no kayoubi (gozen juuji kara juuniji) ni tatemono no suidou tenken o okonaimasu. Tenkenchuu wa sanjuppun hodo mizu ga denaku narimasu node, arakajime go-ryoushou kudasai.',
            english: 'In addition, we will conduct a building water inspection next Tuesday (10:00 AM to 12:00 PM). During the inspection, water will be shut off for about 30 minutes, so please understand in advance.'
          }
        ],
        questions: [
          {
            question: 'What problem does the notice mention about trash?',
            options: [
              'Trash is being put out on Sundays.',
              'PET bottles and cans are mixed into burnable trash.',
              'Oversized furniture was left in the elevator.',
              'The trash room key is lost.'
            ],
            answer: 'PET bottles and cans are mixed into burnable trash.'
          },
          {
            question: 'When will the water be temporarily shut off?',
            options: [
              'Thursday morning before 8:00 AM.',
              'For about 30 minutes next Tuesday between 10:00 AM and 12:00 PM.',
              'All day next Tuesday.',
              'Every weekend.'
            ],
            answer: 'For about 30 minutes next Tuesday between 10:00 AM and 12:00 PM.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice: Real-Life Apartment Japanese',
        instructions: 'Choose the right term for each everyday housing situation.',
        exercises: [
          {
            prompt: 'Which upfront fee is a non-refundable gift to the landlord?',
            sentenceWithBlank: 'この部屋は＿＿＿がゼロなので、初期費用が安いです。',
            options: ['礼金（れいきん）', '水道（すいどう）', '住民票（じゅうみんひょう）', '燃えるゴミ'],
            answer: '礼金（れいきん）',
            explanation: '礼金 (key money) is the non-refundable upfront fee; 礼金ゼロ means you don’t have to pay it!'
          },
          {
            prompt: 'You want to throw away an old broken bookshelf.',
            sentenceWithBlank: '古い本棚を捨てたいときは、＿＿＿として申し込みます。',
            options: ['粗大ゴミ（そだいごみ）', '資源ゴミ（しげんごみ）', '燃えるゴミ', '管理費'],
            answer: '粗大ゴミ（そだいごみ）',
            explanation: 'Large furniture and appliances are 粗大ゴミ (oversized trash) and require advance pickup booking.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build the City Hall Sentence',
        instructions: 'Arrange the tiles into natural Japanese.',
        exercises: [
          {
            englishPrompt: 'Please put out recyclables by 8:00 AM on Thursday.',
            tiles: ['資源ゴミは', '朝八時までに', '木曜日の', '出してください。'],
            correctSentence: '資源ゴミは木曜日の朝八時までに出してください。',
            romaji: 'Shigen gomi wa mokuyoubi no asa hachiji made ni dashite kudasai.',
            explanation: 'Topic (資源ゴミは) + deadline (木曜日の朝八時までに) + polite instruction (出してください).'
          },
          {
            englishPrompt: 'I would like to get a certificate of residence.',
            tiles: ['住民票を', 'お願いしたいのですが。', '発行していただきたいと', 'すみません、'],
            correctSentence: 'すみません、住民票を発行していただきたいとお願いしたいのですが。',
            romaji: 'Sumimasen, juuminhyou o hakkou shite itadakitai to onegai shitai no desu ga.',
            explanation: 'Polite opener (すみません、) + object (住民票を) + humble request.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What is the difference between 敷金 (shikikin) and 礼金 (reikin)?',
        audioText: '敷金と礼金',
        options: [
          { label: '敷金 is a refundable security deposit; 礼金 is non-refundable key money.', isCorrect: true },
          { label: '敷金 is monthly water; 礼金 is monthly gas.', isCorrect: false },
          { label: 'Both are refunded 100% when you move in.', isCorrect: false },
          { label: '敷金 is for trash; 礼金 is for city hall.', isCorrect: false }
        ],
        gentleTip: '敷金 = deposit (minus cleaning/repairs); 礼金 = non-refundable "thank-you" payment.'
      },
      {
        prompt: 'Which utility usually requires an in-person technician visit to turn on?',
        audioText: 'ガスの開栓',
        options: [
          { label: 'Electricity (電気)', isCorrect: false },
          { label: 'Gas (ガス)', sublabel: 'Requires a brief safety check', isCorrect: true },
          { label: 'Wi-Fi', isCorrect: false },
          { label: 'Trash pickup', isCorrect: false }
        ],
        gentleTip: 'Gas (ガス) requires an in-person opening check (開栓立ち会い) for safety.'
      },
      {
        prompt: 'What is 住民票 (juuminhyou)?',
        audioText: '住民票',
        options: [
          { label: 'A train pass.', isCorrect: false },
          { label: 'A certificate of residence issued by city/ward office.', isCorrect: true },
          { label: 'A trash sorting sticker.', isCorrect: false },
          { label: 'A business card.', isCorrect: false }
        ],
        gentleTip: 'You get your 住民票 at the 市役所 or 区役所 after registering your address.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 324
  // =========================================================================
  {
    id: 'vol4-ch324',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 324,
    title: 'Volume 4 Complete N3 Mastery Review',
    subtitle: 'Bring together keigo, nuance, workplace communication, and real-world reading in a capstone challenge.',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'From Textbook Grammar to Living, Breathing N3 Fluency',
        body: [
          'Congratulations on reaching the final chapter of Volume 4! Look back at how far you have traveled: you started by learning how keigo lifts others up (尊敬語) and lowers yourself (謙譲語) without falling into double-keigo traps, and you practiced wrapping tough refusals in soft cushion phrases.',
          'Then you sharpened your ear for Japanese nuance—learning to tell apart visual impressions (降りそうだ) from hearsay (降るそうだ), clues (ようだ) from rumors (らしい), and mild guesses (かもしれない) from logical certainty (はずだ・にちがいない). You also mastered emotional contrast (のに vs. ても vs. くせに) and purpose vs. cause (ために vs. ように, おかげで vs. せいで).',
          'Next, you zoomed in on time and personal growth with ところ, ばかり, 中 (ちゅう/じゅう), and the four decision/habit patterns (ことにする・ことになる・ようにする・ようになる), plus natural advice and regret (たほうがいい・ばよかった).',
          'Finally, you stepped straight into real Japanese daily life—from 報連相 and business card etiquette at the office to apartment contracts, ward office forms, and morning trash sorting. Notice how every single grammar point in this volume works together in real conversations and emails!',
          'In this capstone chapter, you will read a complete workplace email, a short cultural essay, and a natural dialogue that weave all of these N3 skills together—followed by a final mastery workbook. Take your time, enjoy how much you can understand, and celebrate your N3 fluency!'
        ],
        comparison: {
          leftLabel: 'Before Volume 4',
          leftText: 'Simple, direct sentences (〜ます / 〜から / 〜と思います)',
          rightLabel: 'After Volume 4 (N3 Fluency)',
          rightText: 'Natural keigo, soft cushions, exact evidence, emotional nuance, and real-world Japanese!'
        },
        takeaway: 'N3 fluency is not about memorizing isolated rules—it’s about choosing the exact tone, certainty, and politeness that fits the human moment.'
      },
      {
        kind: 'reading',
        heading: 'Capstone Reading 1: Business Email With Keigo & Cushions',
        title: '社内メール：明日の打ち合わせ日程変更のお願い',
        paragraphs: [
          {
            japanese: '営業部 田中様。お疲れ様です。企画部の高橋と申します。先日はお忙しい中、資料をご確認いただき、誠にありがとうございました。',
            romaji: 'Eigyoubu Tanaka-sama. O-tsukaresama desu. Kikakubu no Takahashi to moushimasu. Senjitsu wa o-isogashii naka, shiryou o go-kakunin itadaki, makoto ni arigatou gozaimashita.',
            english: 'Dear Tanaka (Sales Dept). Thank you for your hard work. My name is Takahashi from the Planning Dept. Thank you very much for taking time out of your busy schedule the other day to check our materials.'
          },
          {
            japanese: 'さて、明日の午後二時から予定しておりました打ち合わせの件ですが、あいにく先方の都合により、来週の火曜日に変更することになりました。直前のご連絡となり、大変申し訳ございませんが、何卒よろしくお願い申し上げます。',
            romaji: 'Sate, ashita no gogo niji kara yotei shite orimashita uchiawase no ken desu ga, ainiku senpou no tsugou ni yori, raishuu no kayoubi ni henkou suru koto ni narimashita. Chokuzen no go-renraku to nari, taihen moushiwake gozaimasen ga, nanitozo yoroshiku onegai moushiagemasu.',
            english: 'Now, regarding the meeting we had scheduled for tomorrow at 2:00 PM, unfortunately due to the other party’s circumstances, it has been decided to change it to next Tuesday. I sincerely apologize for the last-minute notice, and thank you kindly for your understanding.'
          }
        ],
        questions: [
          {
            question: 'Why is Takahashi sending this email?',
            options: [
              'To cancel the project permanently.',
              'To inform Tanaka that tomorrow’s meeting has been moved to next Tuesday.',
              'To ask for Tanaka’s business card.',
              'To report a trash problem.'
            ],
            answer: 'To inform Tanaka that tomorrow’s meeting has been moved to next Tuesday.'
          },
          {
            question: 'Which phrase does Takahashi use to politely cushion the bad news?',
            options: [
              'くせに',
              'あいにく…ですが / 大変申し訳ございませんが',
              'ばよかったのに',
              'しかたがない'
            ],
            answer: 'あいにく…ですが / 大変申し訳ございませんが'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Capstone Reading 2: Reflecting on a Year in Japan',
        title: '日本に来て一年がたって',
        paragraphs: [
          {
            japanese: '日本に引っ越してきたばかりの頃は、電車の乗り換えもわからないし、ゴミの分別も複雑で、毎日失敗ばかりしていた。市役所で住民票をもらうだけでも緊張したのを覚えている。',
            romaji: 'Nihon ni hikkoshite kita bakari no koro wa, densha no norikae mo wakaranai shi, gomi no bunbetsu mo fukuzatsu de, mainichi shippai bakari shite ita. Shiyakusho de juuminhyou o morau dake de mo kinchou shita no o oboete iru.',
            english: 'When I had just moved to Japan, I didn’t understand train transfers, trash sorting was complicated, and I kept making mistakes every day. I remember feeling nervous even just getting a residence certificate at City Hall.'
          },
          {
            japanese: 'でも、職場の先輩が親切に教えてくれたおかげで、少しずつ日本の生活に慣れてきた。今では敬語も前より自然に使えるようになったし、友達と日本語で冗談を言い合うこともできる。これからも毎日少しずつ覚えるようにしていきたい。',
            romaji: 'De mo, shokuba no senpai ga shinsetsu ni oshiete kureta okage de, sukoshizutsu Nihon no seikatsu ni narete kita. Ima de wa keigo mo mae yori shizen ni tsukaeru you ni natta shi, tomodachi to Nihongo de joudan o iiau koto mo dekiru. Kore kara mo mainichi sukoshizutsu oboeru you ni shite ikitai.',
            english: 'However, thanks to my senior colleagues at work kindly teaching me, I gradually got used to life in Japan. Now I’ve become able to use keigo more naturally than before, and I can even trade jokes in Japanese with friends. From now on too, I want to keep trying to learn a little bit every day.'
          }
        ],
        questions: [
          {
            question: 'Why did the writer get used to life in Japan?',
            options: [
              'Because they avoided talking to anyone.',
              'Thanks to senior colleagues at work kindly teaching them (おかげで).',
              'Because they moved back home.',
              'Because trash sorting was abolished.'
            ],
            answer: 'Thanks to senior colleagues at work kindly teaching them (おかげで).'
          },
          {
            question: 'What new ability does the writer mention?',
            options: [
              'Becoming able to use keigo more naturally (使えるようになった).',
              'Becoming able to drive a taxi.',
              'Becoming able to skip work.',
              'Forgetting all English.'
            ],
            answer: 'Becoming able to use keigo more naturally (使えるようになった).'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Capstone Dialogue: Putting Everything Together',
        setting: 'At a cozy cafe after work. Emma and Daichi reflect on a big presentation.',
        lines: [
          {
            speaker: 'エマ',
            japanese: '今日のプレゼン、本当にお疲れ様！すごく落ち着いた様子で、まるでプロみたいだったよ。',
            romaji: 'Kyou no purezen, hontou ni o-tsukaresama! Sugoku ochitsuita yousu de, marude puro mitai datta yo.',
            english: 'Great job on today’s presentation! You looked so calm—just like a pro!'
          },
          {
            speaker: '大地',
            japanese: 'ありがとう！実は直前まで緊張して失敗するんじゃないかと思ったけど、昨日何度も練習したおかげでうまくいったよ。',
            romaji: 'Arigatou! Jitsu wa chokuzen made kinchou shite shippai suru n ja nai ka to omotta kedo, kinou nando mo renshuu shita okage de umaku itta yo.',
            english: 'Thanks! Actually I was nervous right up until the start and thought I might fail, but thanks to practicing many times yesterday, it went well.'
          },
          {
            speaker: 'エマ',
            japanese: '部長もすごく満足そうだったね。来月の新しいプロジェクトも、大地さんが担当になるにちがいないよ。',
            romaji: 'Buchou mo sugoku manzokusou datta ne. Raigetsu no atarashii purojekuto mo, Daichi-san ga tantou ni naru ni chigai nai yo.',
            english: 'The director looked really satisfied too. I have no doubt you’ll be put in charge of next month’s new project as well.'
          },
          {
            speaker: '大地',
            japanese: 'そうだったらうれしいな。あ、もうこんな時間！明日は早いから、そろそろ帰ったほうがいいかも。',
            romaji: 'Sou dattara ureshii na. A, mou konna jikan! Ashita wa hayai kara, sorosoro kaetta hou ga ii kamo.',
            english: 'I’d be happy if that happens. Oh, look at the time! Tomorrow is early, so maybe we’d better head home soon.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Mastery Check: Mixed N3 Grammar & Nuance',
        instructions: 'Test your mastery across all Volume 4 topics!',
        exercises: [
          {
            prompt: 'Keigo: Humbly tell a client you will check the document.',
            sentenceWithBlank: 'ただいま書類を＿＿＿いたします。',
            options: ['確認（かくにん）', 'おっしゃる', 'ご覧', '召し上がり'],
            answer: '確認（かくにん）',
            explanation: '確認いたします (or ご確認いたします) is the clean humble form for checking something.'
          },
          {
            prompt: 'Purpose with negative verb: "I set an alarm so I won’t oversleep."',
            sentenceWithBlank: '寝坊しない＿＿＿、目覚まし時計をセットした。',
            options: ['ように', 'ために', 'せいで', 'おかげで'],
            answer: 'ように',
            explanation: 'Negative purpose ("so that I won’t...") always takes ように.'
          },
          {
            prompt: 'Disappointment: "Even though I bought an umbrella, it didn’t rain."',
            sentenceWithBlank: '傘を買った＿＿＿、雨が降らなかった。',
            options: ['のに', 'くせに', 'から', 'ように'],
            answer: 'のに',
            explanation: 'のに expresses mild disappointment/irony when reality contradicts an expectation.'
          },
          {
            prompt: 'Regret: "I wish I had reserved the restaurant earlier."',
            sentenceWithBlank: 'もっと早くレストランを予約＿＿＿よかった。',
            options: ['すれば', 'したら', 'した', 'して'],
            answer: 'すれば',
            explanation: 'Regret ("I wish I had...") uses the ば-conditional + よかった → 予約すればよかった.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Mastery Sentence Builder',
        instructions: 'Put the tiles in order to build complex, natural N3 sentences.',
        exercises: [
          {
            englishPrompt: 'Thanks to studying every day, I became able to read Japanese newspapers.',
            tiles: ['毎日勉強した', '新聞が読める', 'おかげで、', 'ようになった。'],
            correctSentence: '毎日勉強したおかげで、新聞が読めるようになった。',
            romaji: 'Mainichi benkyou shita okage de, shinbun ga yomeru you ni natta.',
            explanation: 'Positive cause (毎日勉強したおかげで、) + new ability (新聞が読めるようになった).'
          },
          {
            englishPrompt: 'Since he promised, he must be coming without a doubt.',
            tiles: ['来るに', '約束したから、', 'ちがいない。', '彼は'],
            correctSentence: '彼は約束したから、来るにちがいない。',
            romaji: 'Kare wa yakusoku shita kara, kuru ni chigai nai.',
            explanation: 'Topic + reason (彼は約束したから、) + near-certainty (来るにちがいない).'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Ready for Volume 5 (N2 & Beyond)!',
        tipTitle: 'Your Next Step on the Road to Full Fluency',
        body: [
          'You have completed all of Volume 4—from polite keigo and soft refusals to nuanced N3 grammar and real-world life in Japan! By now, you can hold natural conversations, read workplace emails and neighborhood notices, and express subtle feelings like regret, doubt, gratitude, and determination.',
          'As you move forward into Volume 5 (N2 advanced fluency), you will expand these exact foundations into formal writing, news comprehension, abstract reasoning, and rich literary expressions.',
          'Keep noticing Japanese around you—on signs, in podcasts, in emails, and in daily chats. Every small phrase you use with warmth and care brings your Japanese to life. お疲れ様でした！'
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which sentence combines 敬語 (keigo) and a soft cushion phrase cleanly?',
        audioText: '恐れ入りますが、少々お待ちいただけますか。',
        options: [
          { label: '恐れ入りますが、少々お待ちいただけますか。', isCorrect: true },
          { label: '恐れ入りますが、少々お待ちになられますか。', isCorrect: false },
          { label: '今すぐ待ってください。', isCorrect: false },
          { label: '待つはずがありません。', isCorrect: false }
        ],
        gentleTip: '恐れ入りますが + お待ちいただけますか is polite, cushioned, and free of double keigo.'
      },
      {
        prompt: 'Which pattern expresses a gradual new ability ("came to be able to...")?',
        audioText: '話せるようになった',
        options: [
          { label: 'V-potential + ことになる', isCorrect: false },
          { label: 'V-potential + ようになる', sublabel: 'Gradual skill/state change', isCorrect: true },
          { label: 'V-た + ばかり', isCorrect: false },
          { label: 'V-た + きり', isCorrect: false }
        ],
        gentleTip: 'Potential verbs pair with ようになる to describe a newly gained ability.'
      },
      {
        prompt: 'What is the best meaning of 「雨のせいで、試合が中止になったようだ」?',
        audioText: '雨のせいで、試合が中止になったようだ',
        options: [
          { label: 'Thanks to the rain, the game definitely started.', isCorrect: false },
          { label: 'It seems that the game was canceled because of the rain.', isCorrect: true },
          { label: 'Even though it rained, I wish we had played.', isCorrect: false },
          { label: 'In order to rain, the game was canceled.', isCorrect: false }
        ],
        gentleTip: '雨のせいで (negative cause) + 中止になったようだ (clue-based "it seems").'
      }
    ]
  }
];
