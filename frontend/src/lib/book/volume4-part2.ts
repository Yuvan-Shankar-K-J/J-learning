import type { BookChapter } from './types';

export const VOLUME_4_PART2: BookChapter[] = [
  // =========================================================================
  // CHAPTER 193
  // =========================================================================
  {
    id: 'vol4-ch193',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 193,
    title: 'Business Emails & Phone Etiquette',
    subtitle: 'Open and close emails and phone calls smoothly with お世話になっております and よろしくお願いいたします.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Why Japanese Business Messages Sound Like a Warm Handshake',
        body: [
          'If you open an email in English with "Hi Ken, can you send the file?" it feels friendly and efficient. In Japanese, jumping straight to the request without a warm opening feels like walking into someone’s living room without knocking on the door first.',
          'Japanese business emails and phone calls follow a comforting, predictable rhythm. You start by naming the other person’s company and name, offer a gentle thank-you for your ongoing relationship, share your message clearly, and close with a polite wish for continued goodwill.',
          'The best part is that you do not have to invent these polite phrases from scratch. Almost every office worker in Japan relies on the exact same set of golden building blocks every single day.'
        ],
        comparison: {
          leftLabel: 'Too Abrupt for Work',
          leftText: '田中さん、資料を送ってください。 (Tanaka, please send the document.)',
          rightLabel: 'Warm & Professional',
          rightText: 'いつもお世話になっております。資料をお送りいただけますでしょうか。 (Thank you for your continued support. Could you kindly send the document?)'
        },
        takeaway: 'In Japanese business communication, set-phrase greetings are the polite knock on the door before you share your main point.'
      },
      {
        kind: 'items',
        heading: 'Essential Email & Phone Phrases',
        intro: 'Master these six workhorse expressions and you will sound calm, thoughtful, and dependable in any Japanese office.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch193-osewa',
            japanese: 'いつもお世話になっております',
            romaji: 'Itsumo osewa ni natte orimasu',
            english: 'Thank you for your continued support',
            whyAndHow: 'Literally "I am always in your care." You use this at the start of almost every email or phone call with clients, partners, and even coworkers in other departments. Inside your own company, people often shorten it to お疲れ様です (otsukaresama desu).'
          },
          {
            id: 'ch193-shitsurei',
            japanese: '恐れ入りますが',
            romaji: 'Osoreirimasu ga',
            english: 'I am terribly sorry to trouble you, but...',
            whyAndHow: 'A soft cushion you place right before asking someone for a favor, asking for their name on the phone, or requesting a change. It signals that you respect their busy schedule.'
          },
          {
            id: 'ch193-shoshou',
            japanese: '少々お待ちください',
            romaji: 'Shōshō omachi kudasai',
            english: 'Please wait a brief moment',
            whyAndHow: 'Used on the phone or at a reception desk when you need to check something or transfer a call. Even more polite is 少々お待ちいただけますでしょうか.'
          },
          {
            id: 'ch193-kakunin',
            japanese: 'ご確認のほどよろしくお願いいたします',
            romaji: 'Gokakunin no hodo yoroshiku onegai itashimasu',
            english: 'Thank you kindly for checking this',
            whyAndHow: 'The classic way to end an email when you attached a file or sent details for someone to review. Adding のほど (no hodo) softens the request.'
          },
          {
            id: 'ch193-moushiwake',
            japanese: '申し訳ございません',
            romaji: 'Mōshiwake gozaimasen',
            english: 'I sincerely apologize',
            whyAndHow: 'Much more formal than すみません. Use this when a delivery is late, you missed a call, or someone is out of the office when a client asks for them.'
          },
          {
            id: 'ch193-yoroshiku',
            japanese: '引き続きよろしくお願いいたします',
            romaji: 'Hikitsuzuki yoroshiku onegai itashimasu',
            english: 'I look forward to our continued work together',
            whyAndHow: 'A warm closing line at the bottom of an email. It reminds the reader that you value the ongoing partnership.'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Building a Polite Business Request',
        formula: '恐れ入りますが + [Noun/Action] + ていただけますでしょうか',
        formulaMeaning: 'Excuse me for troubling you, but could you kindly...?',
        whyItWorks: 'Instead of commanding someone with ください, turning the verb into the humble potential form いただけますでしょうか turns a demand into a gracious question.',
        examples: [
          {
            japanese: '恐れ入りますが、お名前をお伺いできますでしょうか。',
            romaji: 'Osoreirimasu ga, onamae o oukagai dekimasu deshō ka.',
            english: 'Excuse me, may I ask your name?',
            breakdown: '恐れ入りますが (cushion) + お名前を (your name) + お伺いできますでしょうか (humble "may I ask?")'
          },
          {
            japanese: 'お手数ですが、添付ファイルをご確認いただけますでしょうか。',
            romaji: 'Otesū desu ga, tenpu fairu o gokakunin itadakemasu deshō ka.',
            english: 'Sorry for the trouble, but could you please check the attached file?',
            breakdown: 'お手数ですが (sorry for the trouble) + 添付ファイルを (attached file) + ご確認いただけますでしょうか (could you check?)'
          },
          {
            japanese: '折り返しお電話をいただけますでしょうか。',
            romaji: 'Orikaeshi odenwa o itadakemasu deshō ka.',
            english: 'Could you please give us a call back?',
            breakdown: '折り返し (in return / back) + お電話を (phone call) + いただけますでしょうか (could you give?)'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Answering an Outside Phone Call',
        setting: 'Aoyama Trading Co. — Mei answers a call from Mr. Sato of Sakura Design.',
        lines: [
          {
            speaker: 'Mei',
            japanese: 'お電話ありがとうございます。青山商事のメイでございます。',
            romaji: 'Odenwa arigatō gozaimasu. Aoyama Shōji no Mei de gozaimasu.',
            english: 'Thank you for calling. This is Mei at Aoyama Trading.'
          },
          {
            speaker: 'Sato',
            japanese: 'いつもお世話になっております。さくらデザインの佐藤と申します。田中様はいらっしゃいますか。',
            romaji: 'Itsumo osewa ni natte orimasu. Sakura Dezain no Satō to mōshimasu. Tanaka-sama wa irasshaimasu ka.',
            english: 'Thank you for your continued support. My name is Sato from Sakura Design. Is Mr. Tanaka available?'
          },
          {
            speaker: 'Mei',
            japanese: '佐藤様、いつもお世話になっております。申し訳ございませんが、田中はただいま席を外しております。',
            romaji: 'Satō-sama, itsumo osewa ni natte orimasu. Mōshiwake gozaimasen ga, Tanaka wa tadaima seki o hazushite orimasu.',
            english: 'Mr. Sato, thank you for your continued support. I am terribly sorry, but Tanaka has stepped away from his desk right now.'
          },
          {
            speaker: 'Sato',
            japanese: 'そうですか。では、戻られましたら折り返しお電話をいただけますでしょうか。',
            romaji: 'Sō desu ka. Dewa, modoraremashitara orikaeshi odenwa o itadakemasu deshō ka.',
            english: 'I see. In that case, when he returns, could he please call me back?'
          },
          {
            speaker: 'Mei',
            japanese: 'かしこまりました。確かに申し伝えます。失礼いたします。',
            romaji: 'Kashikomarimashita. Tashika ni mōshitsutaemasu. Shitsurei itashimasu.',
            english: 'Certainly. I will be sure to pass along the message. Goodbye.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Never Put "San" or "Sama" on Your Own Coworkers!',
        tipTitle: 'The Inside vs. Outside Rule (Uchi and Soto)',
        body: [
          'Notice in the dialogue above that Mr. Sato called Tanaka "Tanaka-sama," because Tanaka is outside Mr. Sato’s company. Yet when Mei spoke about Tanaka to Mr. Sato, she dropped the honorific completely and just said "Tanaka."',
          'In Japanese business culture, everyone inside your own company is part of your "in-group" (内 / uchi) when speaking to an outsider (外 / soto). Even if Tanaka is the company president, you refer to him without -san or -sama to a client, because elevating your own team in front of a guest feels boastful.',
          'Once the phone call ends and Mei walks over to Tanaka’s desk, she switches right back to calling him "Tanaka-san" or "Tanaka-buchō" (Department Manager Tanaka).'
        ],
        commonMistake: {
          wrong: '申し訳ございませんが、田中さんは今おりません。',
          right: '申し訳ございませんが、田中はただいま席を外しております。',
          why: 'When speaking to an outside client, drop -san from your own coworker’s name and use humble language like 席を外しております.'
        }
      },
      {
        kind: 'workbook_fill',
        heading: 'Business Etiquette Practice',
        instructions: 'Choose the most natural phrase to complete each email or phone sentence.',
        exercises: [
          {
            prompt: 'Start an email to a regular client:',
            sentenceWithBlank: 'さくらデザイン 佐藤様\nいつも（　　　）。青山商事のメイです。',
            options: ['お世話になっております', 'お疲れ様でした', 'はじめまして'],
            answer: 'お世話になっております',
            explanation: 'With external clients and partners, いつもお世話になっております is the standard warm opening.'
          },
          {
            prompt: 'Ask a caller to wait briefly while you check:',
            sentenceWithBlank: '確認いたしますので、（　　　）。',
            options: ['少々お待ちください', 'また今度来てください', 'どういたしまして'],
            answer: '少々お待ちください',
            explanation: '少々お待ちください politely asks the caller to hold for a short moment.'
          },
          {
            prompt: 'Politely ask a client to review your attached document:',
            sentenceWithBlank: '資料をお送りいたします。ご（　　　）のほどよろしくお願いいたします。',
            options: ['確認', '連絡', '紹介'],
            answer: '確認',
            explanation: 'ご確認のほどよろしくお願いいたします means "Thank you kindly for checking/confirming."'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'How do you open an email to an external client you have worked with before?',
        audioText: 'いつもお世話になっております。',
        options: [
          { label: 'いつもお世話になっております。', sublabel: 'Thank you for your continued support.', isCorrect: true },
          { label: 'お元気ですか。', sublabel: 'How are you?', isCorrect: false },
          { label: 'さようなら。', sublabel: 'Goodbye.', isCorrect: false }
        ],
        gentleTip: 'いつもお世話になっております is the universal polite greeting for ongoing business relationships.'
      },
      {
        prompt: 'You are talking to a client on the phone. How do you refer to your own boss, Mr. Suzuki?',
        audioText: '鈴木はただいま席を外しております。',
        options: [
          { label: '鈴木 (without -san)', sublabel: 'In-group humility toward outsiders', isCorrect: true },
          { label: '鈴木様', sublabel: 'Too elevated for your own team', isCorrect: false },
          { label: '鈴木ちゃん', sublabel: 'Far too casual for work', isCorrect: false }
        ],
        gentleTip: 'When talking to outsiders, drop honorifics for members of your own company.'
      },
      {
        prompt: 'Which phrase softens a request like "Could you tell me your name?"',
        audioText: '恐れ入りますが、お名前をお伺いできますでしょうか。',
        options: [
          { label: '恐れ入りますが', sublabel: 'I am sorry to trouble you, but...', isCorrect: true },
          { label: 'もちろんですが', sublabel: 'Of course, but...', isCorrect: false },
          { label: 'とにかく', sublabel: 'Anyway...', isCorrect: false }
        ],
        gentleTip: '恐れ入りますが acts as a polite cushion right before a request.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 194
  // =========================================================================
  {
    id: 'vol4-ch194',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 194,
    title: 'Passive & Causative-Passive in Real Stories',
    subtitle: 'Talk naturally about crowded trains, strict parents, and workplace rules without sounding robotic.',
    tag: 'Verbs',
    pages: [
      {
        kind: 'concept',
        heading: 'When Things Happen TO You (Even When You Didn’t Ask!)',
        body: [
          'In English, we mostly use the passive voice for dry news reports: "The window was broken" or "The bridge was built in 1990." In Japanese, the passive voice (〜られる / 〜される) is bursting with emotion! People use it every day to tell stories about things that happened to them—especially annoying or surprising things.',
          'Think about riding a packed morning train in Tokyo. Someone steps on your shoe. In English you say, "Someone stepped on my foot." In Japanese, you put yourself at the center of the story and say, "I was stepped on!" (足を踏まれた). That passive ending immediately tells your friend, "Ugh, it was so annoying!"',
          'And when someone makes you do something you did not want to do—like a boss making you work overtime or a parent making you eat carrots—Japanese combines causative and passive into causative-passive: 〜させられる ("to be made to do").'
        ],
        comparison: {
          leftLabel: 'Passive (〜られる): Something happened to you',
          leftText: '電車で足を踏まれました。 (My foot got stepped on in the train.)',
          rightLabel: 'Causative-Passive (〜させられる): Made to do',
          rightText: '母に野菜を食べさせられました。 (My mom made me eat vegetables.)'
        },
        takeaway: 'Japanese passive often carries a "suffering" or "affected by" feeling, while causative-passive means someone made you do something.'
      },
      {
        kind: 'builder',
        heading: 'How to Form Passive & Causative-Passive',
        formula: 'Passive: a-stem + れる / られる  |  Causative-Passive: a-stem + させられる (or される)',
        formulaMeaning: 'Was [verb]-ed  |  Was forced/made to [verb]',
        whyItWorks: 'For Group 1 (u-verbs), shift the final vowel to the "a" row and add れる for passive (踏む → 踏まれる) or される for the short causative-passive (待つ → 待たされる). For Group 2 (ru-verbs), swap る for られる (passive) or させられる (causative-passive).',
        examples: [
          {
            japanese: '急に雨に降られて、びしょ濡れになった。',
            romaji: 'Kyū ni ame ni furarete, bishonure ni natta.',
            english: 'I got caught in a sudden rain and became soaking wet.',
            breakdown: '雨に (by rain) + 降られて (was rained on — passive of 降る)'
          },
          {
            japanese: '病院で一時間も待たされました。',
            romaji: 'Byōin de ichijikan mo matasaremashita.',
            english: 'I was made to wait for a whole hour at the hospital.',
            breakdown: '一時間も (a whole hour) + 待たされました (was made to wait — short causative-passive of 待つ)'
          },
          {
            japanese: '部長に長いレポートを書かされました。',
            romaji: 'Buchō ni nagai repōto o kakasaremashita.',
            english: 'The department manager made me write a long report.',
            breakdown: '部長に (by the manager) + 書かされました (was made to write — causative-passive of 書く)'
          }
        ]
      },
      {
        kind: 'items',
        heading: 'Real-Life Passive & Causative-Passive Verbs',
        intro: 'These six verbs show up constantly in everyday complaints, funny stories, and office chatter.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch194-fumareru',
            japanese: '踏まれる',
            romaji: 'fumareru',
            english: 'to get stepped on',
            whyAndHow: 'From 踏む (to step on). Almost always paired with 足を (foot) on crowded trains or buses.'
          },
          {
            id: 'ch194-shikareru',
            japanese: '叱られる',
            romaji: 'shikarareru',
            english: 'to get scolded',
            whyAndHow: 'From 叱る (to scold). Used when a teacher, parent, or boss tells you off for a mistake.'
          },
          {
            id: 'ch194-homerareru',
            japanese: '褒められる',
            romaji: 'homerareru',
            english: 'to be praised',
            whyAndHow: 'From 褒める (to praise). Passive isn’t always bad! Getting praised by a boss or teacher is a happy passive story.'
          },
          {
            id: 'ch194-matasareru',
            japanese: '待たされる',
            romaji: 'matasareru',
            english: 'to be kept waiting',
            whyAndHow: 'Short causative-passive of 待つ. Very natural for restaurants, clinics, or late friends.'
          },
          {
            id: 'ch194-nomasareru',
            japanese: '飲まされる',
            romaji: 'nomasareru',
            english: 'to be made to drink',
            whyAndHow: 'Short causative-passive of 飲む. Often heard about bitter medicine as a child or extra drinks at a company party.'
          },
          {
            id: 'ch194-yaraseru',
            japanese: 'やらされる',
            romaji: 'yarasareru',
            english: 'to be forced to do',
            whyAndHow: 'Short causative-passive of やる (to do). Great for chores, extra tasks, or practice drills.'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'A Tough Morning Commute',
        setting: 'Ken arrives at the office looking exhausted and chats with his coworker Yumi.',
        lines: [
          {
            speaker: 'Yumi',
            japanese: 'ケンさん、おはよう。なんだか疲れているみたいだね。',
            romaji: 'Ken-san, ohayō. Nandaka tsukarete iru mitai da ne.',
            english: 'Morning, Ken. You look kind of tired.'
          },
          {
            speaker: 'Ken',
            japanese: 'うん、今朝は大変だったよ。満員電車で足を踏まれたし、傘も忘れたから雨に降られたんだ。',
            romaji: 'Un, kesa wa taihen datta yo. Man’in densha de ashi o fumareta shi, kasa mo wasureta kara ame ni furareta n da.',
            english: 'Yeah, this morning was rough. My foot got stepped on in the packed train, and I forgot my umbrella so I got rained on too.'
          },
          {
            speaker: 'Yumi',
            japanese: 'わあ、それは災難だったね。遅刻しなかった？',
            romaji: 'Waa, sore wa sainan datta ne. Chikoku shinakatta?',
            english: 'Whoa, what a disaster! Did you make it on time?'
          },
          {
            speaker: 'Ken',
            japanese: 'ギリギリ間に合ったよ。でも昨日、部長に残業させられたから、まだ眠いんだ。',
            romaji: 'Girigiri maniatta yo. Demo kinō, buchō ni zangyō saserareta kara, mada nemui n da.',
            english: 'I barely made it. But yesterday the manager made me work overtime, so I am still sleepy.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Pick the Right Verb Form',
        instructions: 'Choose the passive or causative-passive form that fits the story.',
        exercises: [
          {
            prompt: 'Say that a dog bit your hand:',
            sentenceWithBlank: '公園で犬に手を（　　　）。',
            options: ['かまれた', 'かませた', 'かんだ'],
            answer: 'かまれた',
            explanation: 'かまれる is the passive of かむ (to bite). You suffered the bite, so passive fits best.'
          },
          {
            prompt: 'Say your strict teacher made you memorize 50 kanji:',
            sentenceWithBlank: '先生に漢字を五十個も（　　　）。',
            options: ['覚えさせられた', '覚えられた', '覚えた'],
            answer: '覚えさせられた',
            explanation: '覚える is a Group 2 verb, so its causative-passive ("was made to memorize") is 覚えさせられた.'
          },
          {
            prompt: 'Say you were kept waiting at a popular ramen shop:',
            sentenceWithBlank: '人気のラーメン屋で三十分も（　　　）。',
            options: ['待たされた', '待たれた', '待った'],
            answer: '待たされた',
            explanation: '待たされた (causative-passive of 待つ) expresses being kept waiting longer than you wanted.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Story Sentence',
        instructions: 'Put the tiles in order to form a natural Japanese sentence.',
        exercises: [
          {
            englishPrompt: 'I got praised by the boss for my presentation.',
            tiles: ['上司に', '発表を', '褒められました。'],
            correctSentence: '上司に発表を褒められました。',
            romaji: 'Jōshi ni happyō o homeraremashita.',
            explanation: 'The person doing the praising takes に (上司に), the thing praised takes を (発表を), and the verb ends in passive 褒められました.'
          },
          {
            englishPrompt: 'When I was a child, my dad made me practice piano every day.',
            tiles: ['子供のころ、', '父に毎日', 'ピアノを', '練習させられました。'],
            correctSentence: '子供のころ、父に毎日ピアノを練習させられました。',
            romaji: 'Kodomo no koro, chichi ni mainichi piano o renshū saseraremashita.',
            explanation: '父に marks who made you do it, and 練習させられました is the causative-passive of 練習する.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'How do you say "I got rained on (and it was annoying)" in Japanese?',
        audioText: '雨に降られました。',
        options: [
          { label: '雨に降られました。', sublabel: 'Suffering passive with 降る', isCorrect: true },
          { label: '雨を降りました。', sublabel: 'Incorrect particle and active verb', isCorrect: false },
          { label: '雨に降らせました。', sublabel: 'Means you made the rain fall', isCorrect: false }
        ],
        gentleTip: 'Even weather uses the passive! 雨に降られる means "to get caught in the rain."'
      },
      {
        prompt: 'What is the causative-passive ("was made to write") of 書く (kaku)?',
        audioText: '書かされました。',
        options: [
          { label: '書かされる', sublabel: 'Short causative-passive of 書く', isCorrect: true },
          { label: '書かれる', sublabel: 'Plain passive ("was written")', isCorrect: false },
          { label: '書かせる', sublabel: 'Causative ("make someone write")', isCorrect: false }
        ],
        gentleTip: 'For Group 1 verbs like 書く, shift to a-stem + される (or させられる) to say "was made to do."'
      },
      {
        prompt: 'Which particle marks the person who forced you to do something in a causative-passive sentence?',
        audioText: '母に掃除させられました。',
        options: [
          { label: 'に (ni)', sublabel: 'Marks the agent/person', isCorrect: true },
          { label: 'を (o)', sublabel: 'Marks the direct object', isCorrect: false },
          { label: 'で (de)', sublabel: 'Marks location or means', isCorrect: false }
        ],
        gentleTip: 'The person who does the action to you or makes you do it is marked with に.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 195
  // =========================================================================
  {
    id: 'vol4-ch195',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 195,
    title: 'N3 Conditionals & Counterfactuals',
    subtitle: 'Imagine "what if" worlds and set clear conditions with 〜としたら, 〜さえ〜ば, and 〜ならともかく.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Beyond Simple "If": Painting Hypothetical Worlds',
        body: [
          'Back in beginner Japanese, you learned basic conditionals like たら and ば. At N3, you unlock conditionals that let you daydream, negotiate, and draw smart contrasts—just like adults do in real conversations.',
          'Want to ask "Suppose you won a million dollars, what would you do?" That is 〜としたら ("assuming/supposing that"). Want to say "As long as I have my morning coffee, I am happy"? That is 〜さえ〜ば ("if only...").',
          'And when you want to say "Okay, if it were X, maybe, but Y is out of the question!", you use 〜ならともかく. Together, these three patterns make your opinions sound nuanced and expressive.'
        ],
        comparison: {
          leftLabel: 'Daydreaming (〜としたら)',
          leftText: '宝くじが当たったとしたら、家を買います。 (Suppose I won the lottery, I would buy a house.)',
          rightLabel: 'Minimum Requirement (〜さえ〜ば)',
          rightText: '時間さえあれば、旅行に行きたいです。 (If only I had the time, I would want to travel.)'
        },
        takeaway: 'Use 〜としたら for hypothetical "suppose" scenarios, 〜さえ〜ば for "if only this one thing," and 〜ならともかく for "X might be okay, but..."'
      },
      {
        kind: 'builder',
        heading: 'How the Three N3 Conditionals Fit Together',
        formula: 'Plain + としたら  |  Noun + さえ + Verb-ば / Adj-ければ  |  Noun + ならともかく',
        formulaMeaning: 'Supposing that...  |  If only...  |  If it were [X], maybe, but...',
        whyItWorks: 'Notice how さえ ("even/only") teams up with the ば conditional to spotlight the single condition needed. Meanwhile, ならともかく gently concedes one case before contrasting it with the real situation.',
        examples: [
          {
            japanese: 'もし生まれ変われるとしたら、鳥になってみたいです。',
            romaji: 'Moshi umarekawareru to shitara, tori ni natte mitai desu.',
            english: 'If I could be reborn, I would like to try becoming a bird.',
            breakdown: '生まれ変われる (can be reborn) + としたら (supposing that)'
          },
          {
            japanese: '薬を飲みさえすれば、すぐによくなりますよ。',
            romaji: 'Kusuri o nomi sae sureba, sugu ni yoku narimasu yo.',
            english: 'As long as you just take the medicine, you will get better soon.',
            breakdown: '飲み (stem of 飲む) + さえすれば (if you only do)'
          },
          {
            japanese: '子供ならともかく、大人がそんなことで泣いてはいけません。',
            romaji: 'Kodomo nara tomokaku, otona ga sonna koto de naite wa ikemasen.',
            english: 'If it were a child, that would be one thing, but an adult shouldn’t cry over something like that.',
            breakdown: '子供ならともかく (if a child, aside/maybe) + 大人が...いけません (an adult shouldn’t)'
          }
        ]
      },
      {
        kind: 'items',
        heading: 'Quick Nuance Guide',
        intro: 'Keep these three mental pictures in mind whenever you hear or use these patterns.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch195-toshitara',
            japanese: '〜としたら',
            romaji: '~ to shitara',
            english: 'supposing that ~ / if we assume ~',
            whyAndHow: 'Great for hypothetical questions, planning, or imagining something that has not happened yet. Often paired with もし at the start of the sentence.'
          },
          {
            id: 'ch195-saeba',
            japanese: '〜さえ〜ば',
            romaji: '~ sae ~ ba',
            english: 'if only ~ / as long as ~',
            whyAndHow: 'Highlights the one essential ingredient. Everything else does not matter as long as this single condition is met.'
          },
          {
            id: 'ch195-naratomokaku',
            japanese: '〜ならともかく',
            romaji: '~ nara tomokaku',
            english: 'if it were ~, maybe, but...',
            whyAndHow: 'Used to say "I could understand if it were A, but in the case of B, it is really not acceptable or surprising."'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Planning a Weekend Trip',
        setting: 'Hana and Leo are looking at train tickets over lunch.',
        lines: [
          {
            speaker: 'Leo',
            japanese: 'もし明日、仕事が休みだとしたら、どこに行きたい？',
            romaji: 'Moshi ashita, shigoto ga yasumi da to shitara, doko ni ikitai?',
            english: 'Suppose you had tomorrow off from work, where would you want to go?'
          },
          {
            speaker: 'Hana',
            japanese: 'うーん、天気さえよければ、鎌倉の海を見に行きたいな。',
            romaji: 'Ūn, tenki sae yokereba, Kamakura no umi o mi ni ikitai na.',
            english: 'Hmm, as long as the weather is nice, I would love to go see the ocean in Kamakura.'
          },
          {
            speaker: 'Leo',
            japanese: 'いいね！でも、夏ならともかく、十二月の海はすごく寒いよ。',
            romaji: 'Ii ne! Demo, natsu nara tomokaku, jūnigatsu no umi wa sugoku samui yo.',
            english: 'Nice! Though if it were summer, that would be one thing—the ocean in December is freezing!'
          },
          {
            speaker: 'Hana',
            japanese: '大丈夫！暖かいコートさえ着ていけば、冬の海もきれいだよ。',
            romaji: 'Daijōbu! Atatakai kōto sae kite ikeba, fuyu no umi mo kirei da yo.',
            english: 'It’s fine! As long as we wear warm coats, the winter ocean is gorgeous too.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Choose the Best Conditional',
        instructions: 'Select the pattern that matches the speaker’s meaning.',
        exercises: [
          {
            prompt: 'Express "As long as I have my smartphone, I won’t get lost":',
            sentenceWithBlank: 'スマホ（　　　）、道に迷いません。',
            options: ['さえあれば', 'としたら', 'ならともかく'],
            answer: 'さえあれば',
            explanation: 'さえあれば means "if only I have ~ / as long as I have ~."'
          },
          {
            prompt: 'Express "Suppose you could live in any city in Japan, where would you choose?":',
            sentenceWithBlank: '日本の好きな街に住める（　　　）、どこを選びますか。',
            options: ['としたら', 'さえすれば', 'ならともかく'],
            answer: 'としたら',
            explanation: 'としたら introduces a hypothetical "suppose that" scenario.'
          },
          {
            prompt: 'Express "If it were a 10-minute walk, maybe, but walking 2 hours is impossible!":',
            sentenceWithBlank: '十分（　　　）、二時間も歩くのは無理です。',
            options: ['ならともかく', 'さえあれば', 'としたら'],
            answer: 'ならともかく',
            explanation: 'ならともかく concedes the easy case (10 minutes) before rejecting the extreme case (2 hours).'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Arrange the Tiles',
        instructions: 'Put the sentence pieces in the right order.',
        exercises: [
          {
            englishPrompt: 'As long as it is cheap, any hotel is fine.',
            tiles: ['値段が', '安ければ、', 'どのホテルでも', 'いいです。'],
            correctSentence: '値段が安ければ、どのホテルでもいいです。',
            romaji: 'Nedan ga yasukereba, dono hoteru demo ii desu.',
            explanation: '値段が安ければ sets the condition ("if the price is cheap"), followed by どのホテルでもいいです ("any hotel is fine").'
          },
          {
            englishPrompt: 'If only I have coffee, I can study all night.',
            tiles: ['コーヒー', 'さえあれば、', '一晩中', '勉強できます。'],
            correctSentence: 'コーヒーさえあれば、一晩中勉強できます。',
            romaji: 'Kōhī sae areba, hitobanjū benkyō dekimasu.',
            explanation: 'コーヒーさえあれば means "as long as I have coffee."'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which pattern means "if only ~ / as long as ~"?',
        audioText: '元気さえあれば、何でもできます。',
        options: [
          { label: '〜さえ〜ば', sublabel: 'Highlights the one essential condition', isCorrect: true },
          { label: '〜ならともかく', sublabel: 'If it were X, maybe, but...', isCorrect: false },
          { label: '〜としたら', sublabel: 'Supposing that...', isCorrect: false }
        ],
        gentleTip: 'さえ + ば locks onto the single condition needed for something to work.'
      },
      {
        prompt: 'What does 〜ならともかく do in a sentence?',
        audioText: '若いころならともかく、今は無理です。',
        options: [
          { label: 'Concedes one case as okay, then contrasts it with the real case', sublabel: 'e.g., "When I was young, maybe, but now..."', isCorrect: true },
          { label: 'Asks a polite yes/no question', sublabel: 'Polite request', isCorrect: false },
          { label: 'Shows two actions happening at the same time', sublabel: 'Simultaneous action', isCorrect: false }
        ],
        gentleTip: '〜ならともかく sets aside an understandable case to emphasize that the current case is different.'
      },
      {
        prompt: 'Which pattern fits: "Suppose you were the president of this company..."?',
        audioText: 'もしあなたが社長だとしたら、どうしますか。',
        options: [
          { label: '〜としたら', sublabel: 'Hypothetical supposition', isCorrect: true },
          { label: '〜さえあれば', sublabel: 'If only one has', isCorrect: false },
          { label: '〜てよかった', sublabel: 'Glad that I did', isCorrect: false }
        ],
        gentleTip: 'としたら is your go-to phrase for imagining hypothetical "what if" situations.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 196
  // =========================================================================
  {
    id: 'vol4-ch196',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 196,
    title: 'N3 Time & Sequence Nuances',
    subtitle: 'Tell stories with razor-sharp timing using 〜うちに, 〜たばかり, 〜たとたん, and 〜ついでに.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Four Ways to Talk About Timing Like a Native Speaker',
        body: [
          'Imagine four everyday moments: eating soup before it gets cold, arriving home just a minute ago, opening a door right as the wind blows it shut, and mailing a letter while you are already walking to the store.',
          'In English, we use words like "while," "just," "the instant," and "while I’m at it." Japanese has four wonderfully specific grammar tools for these exact moments: 〜うちに, 〜たばかり, 〜たとたん, and 〜ついでに.',
          'Learning the difference between them makes your storytelling vivid and natural—you will stop saying "and then, and then" and start painting exact moments in time.'
        ],
        comparison: {
          leftLabel: 'While a window of time lasts (〜うちに)',
          leftText: '温かいうちに食べてください。 (Please eat it while it is still warm.)',
          rightLabel: 'The exact instant (〜たとたん)',
          rightText: '家を出たとたん、雨が降り出した。 (The instant I left the house, it started raining.)'
        },
        takeaway: '〜うちに = before the state changes; 〜たばかり = just happened; 〜たとたん = the instant X happened, surprising Y; 〜ついでに = while doing X, also do Y.'
      },
      {
        kind: 'items',
        heading: 'The Four Timing Tools',
        intro: 'Notice how each expression has its own special personality.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch196-uchini',
            japanese: '〜うちに',
            romaji: '~ uchi ni',
            english: 'while ~ (before things change)',
            whyAndHow: 'Use this when a good condition will not last forever. "While it’s still warm," "while you’re young," or "before you forget" (忘れないうちに).'
          },
          {
            id: 'ch196-tabakari',
            japanese: '〜たばかり',
            romaji: '~ ta bakari',
            english: 'just did ~ (in the speaker’s feeling)',
            whyAndHow: 'Unlike 〜たところ (literally seconds ago), 〜たばかり works for anything that STILL feels fresh to you—even if you moved to Japan three months ago!'
          },
          {
            id: 'ch196-tatotan',
            japanese: '〜たとたん（に）',
            romaji: '~ ta totan (ni)',
            english: 'the moment ~ / right after ~',
            whyAndHow: 'Shows a sudden, often surprising event that happened immediately after another action. Never use this for your own planned intentions!'
          },
          {
            id: 'ch196-tsuideni',
            japanese: '〜ついでに',
            romaji: '~ tsuide ni',
            english: 'while I’m at it / on the way to ~',
            whyAndHow: 'You already have a main errand (like going to the bank), so you tack on a small bonus task (like buying stamps) without making an extra trip.'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Connecting Verbs and Nouns',
        formula: 'Verb-plain + うちに / ついでに  |  Verb-た + ばかり / とたん',
        formulaMeaning: 'While ~ / While doing ~  |  Just ~ / The instant ~',
        whyItWorks: 'たばかり and たとたん both attach to the past-tense た form because the first action has just finished. うちに attaches to dictionary/ない/adjective forms to describe an ongoing window.',
        examples: [
          {
            japanese: '忘れないうちに、メモしておきます。',
            romaji: 'Wasurenai uchi ni, memo shite okimasu.',
            english: 'I’ll jot it down before I forget (while I haven’t forgotten yet).',
            breakdown: '忘れない (haven’t forgotten) + うちに (while) + メモしておきます (jot down in advance)'
          },
          {
            japanese: '先月、日本に来たばかりです。',
            romaji: 'Sengetsu, Nihon ni kita bakari desu.',
            english: 'I just came to Japan last month.',
            breakdown: '来た (came) + ばかりです (just happened — feels recent to me)'
          },
          {
            japanese: '駅に着いたとたん、電車が来てしまった。',
            romaji: 'Eki ni tsuita totan, densha ga kite shimatta.',
            english: 'The moment I arrived at the station, the train pulled in.',
            breakdown: '着いた (arrived) + とたん (the instant) + 電車が来てしまった (train arrived)'
          },
          {
            japanese: '散歩のついでに、コンビニで牛乳を買った。',
            romaji: 'Sanpo no tsuide ni, konbini de gyūnyū o katta.',
            english: 'While out for a walk, I also bought milk at the convenience store.',
            breakdown: '散歩の (walk + の) + ついでに (while I’m at it) + 牛乳を買った (bought milk)'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Freshly Baked Bread and a Sudden Shower',
        setting: 'Mina meets her neighbor Sora outside their apartment building.',
        lines: [
          {
            speaker: 'Sora',
            japanese: 'ミナさん、おかえり！手に持っているのはパン？',
            romaji: 'Mina-san, okaeri! Te ni motte iru no wa pan?',
            english: 'Welcome back, Mina! Is that bread you’re holding?'
          },
          {
            speaker: 'Mina',
            japanese: 'うん！郵便局へ行くついでに、駅前のパン屋さんに寄ったの。今、焼きたてを買ったばかりなんだ。',
            romaji: 'Un! Yūbinkyoku e iku tsuide ni, ekimae no pan’ya-san ni yotta no. Ima, yakitate o katta bakari nan da.',
            english: 'Yes! On my way to the post office, I stopped by the bakery in front of the station. I just bought it fresh out of the oven.'
          },
          {
            speaker: 'Sora',
            japanese: 'わあ、おいしそう！冷めないうちに早く食べてね。',
            romaji: 'Waa, oishisō! Samenai uchi ni hayaku tabete ne.',
            english: 'Whoa, that looks delicious! Eat it quickly before it cools down.'
          },
          {
            speaker: 'Mina',
            japanese: 'ありがとう。それにしても、店を出たとたんに風が吹いてきてびっくりしたよ。',
            romaji: 'Arigatō. Sore ni shitemo, mise o deta totan ni kaze ga fuite kite bikkuri shita yo.',
            english: 'Thanks! Still, the instant I stepped out of the shop, a gust of wind blew and surprised me.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Why 〜たとたん Doesn’t Work for Your Own Plans',
        tipTitle: 'Surprises Only!',
        body: [
          'A very common mistake with 〜たとたん is using it for something you planned to do next, like "The instant I got home, I will do my homework" (家に着いたとたん、宿題をします).',
          'Because 〜たとたん carries a feeling of "whoa, right after A happened, B suddenly happened!", it sounds unnatural for calm, deliberate plans. If you want to say "Right after I get home, I’ll do my homework," use 〜たらすぐ (家に着いたらすぐ) instead!',
          'Save 〜たとたん for sudden weather changes, unexpected phone calls, falling asleep the second your head hits the pillow, or dropping your keys the moment you pull them out.'
        ],
        commonMistake: {
          wrong: '日本に着いたとたん、ラーメンを食べたいです。',
          right: '日本に着いたらすぐ、ラーメンを食べたいです。',
          why: '〜たとたん describes an unexpected or involuntary event, not a personal wish or plan.'
        }
      },
      {
        kind: 'workbook_fill',
        heading: 'Timing Check',
        instructions: 'Pick the timing expression that fits each sentence naturally.',
        exercises: [
          {
            prompt: 'Eat the ice cream before it melts:',
            sentenceWithBlank: 'アイスクリームが溶けない（　　　）、食べてください。',
            options: ['うちに', 'とたんに', 'ついでに'],
            answer: 'うちに',
            explanation: '溶けないうちに means "while it hasn’t melted yet / before it melts."'
          },
          {
            prompt: 'Say you just graduated from university last week:',
            sentenceWithBlank: '先週、大学を卒業した（　　　）です。',
            options: ['ばかり', 'とたん', 'ついで'],
            answer: 'ばかり',
            explanation: '〜たばかり expresses that an event still feels very recent.'
          },
          {
            prompt: 'Say you dropped off a package while heading to the supermarket:',
            sentenceWithBlank: 'スーパーへ行く（　　　）、荷物を出した。',
            options: ['ついでに', 'うちに', 'ばかりに'],
            answer: 'ついでに',
            explanation: 'ついでに means doing a small secondary errand while already doing the main one.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'How do you say "before I forget" using 〜うちに?',
        audioText: '忘れないうちに、書きます。',
        options: [
          { label: '忘れないうちに', sublabel: 'While I haven’t forgotten yet', isCorrect: true },
          { label: '忘れたとたんに', sublabel: 'The instant I forgot', isCorrect: false },
          { label: '忘れるついでに', sublabel: 'While forgetting', isCorrect: false }
        ],
        gentleTip: 'Negative verb + うちに (like 忘れないうちに or 冷めないうちに) means "before [it happens]."'
      },
      {
        prompt: 'Which sentence correctly uses 〜たとたん?',
        audioText: '窓を開けたとたん、虫が入ってきた。',
        options: [
          { label: '窓を開けたとたん、虫が入ってきた。', sublabel: 'The instant I opened the window, a bug flew in.', isCorrect: true },
          { label: '家に帰ったとたん、寝ようと思います。', sublabel: 'Incorrect: personal plan', isCorrect: false },
          { label: '朝起きたとたん、歯を磨きましょう。', sublabel: 'Incorrect: command/suggestion', isCorrect: false }
        ],
        gentleTip: '〜たとたん pairs with sudden, unexpected events—not personal plans or suggestions.'
      },
      {
        prompt: 'What does 〜ついでに mean?',
        audioText: '銀行へ行くついでに、コーヒーを買いました。',
        options: [
          { label: 'Doing a small bonus task while already doing another', sublabel: 'While I’m at it / on the way', isCorrect: true },
          { label: 'Doing something for the very first time', sublabel: 'First experience', isCorrect: false },
          { label: 'Regretting something you did', sublabel: 'Regret', isCorrect: false }
        ],
        gentleTip: 'ついでに is all about efficiency—combining a small side task with your main trip.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 197
  // =========================================================================
  {
    id: 'vol4-ch197',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 197,
    title: 'Expressing Surprise, Relief & Regret',
    subtitle: 'Share your honest feelings with 〜てよかった, 〜なければよかった, and 〜かと思った.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Putting Your Heart on Your Sleeve in Japanese',
        body: [
          'Knowing grammar facts is great, but what really makes a conversation come alive is sharing how you FEEL. Did you bring an umbrella right before a downpour? You sigh with relief and say, "I’m so glad I brought it!" (持ってきてよかった!).',
          'On the flip side, maybe you stayed up until 3 a.m. watching videos and now you are exhausted. You groan, "I wish I hadn’t stayed up so late!" (あんなに遅くまで起きなければよかった).',
          'And when something startles you—like a loud bang outside or thinking you lost your wallet—you can say "I thought for a second that..." using 〜かと思った. These three patterns give you instant emotional range!'
        ],
        comparison: {
          leftLabel: 'Relief (〜てよかった)',
          leftText: '早く起きてよかった！ (I’m so glad I woke up early!)',
          rightLabel: 'Regret (〜なければよかった)',
          rightText: 'あんなに食べなければよかった。 (I wish I hadn’t eaten so much.)'
        },
        takeaway: '〜てよかった celebrates a smart choice; 〜なければよかった regrets doing something; 〜かと思った captures a heart-stopping moment of surprise.'
      },
      {
        kind: 'builder',
        heading: 'How to Build Relief, Regret, and Surprise',
        formula: 'Verb-て + よかった  |  Verb-なければ + よかった  |  Plain + かと思った',
        formulaMeaning: 'I’m glad I did ~  |  I wish I hadn’t done ~  |  I thought for a second ~!',
        whyItWorks: 'Notice that both relief and regret end in よかった ("it was good"). When you attach it to a positive て-form, you are glad you did it. When you attach it to a negative なければ ("if not"), you mean "it would have been good if I hadn’t done it!"',
        examples: [
          {
            japanese: '日本語を勉強して、本当によかったと思います。',
            romaji: 'Nihongo o benkyō shite, hontō ni yokatta to omoimasu.',
            english: 'I truly feel glad that I studied Japanese.',
            breakdown: '勉強して (studied) + 本当によかった (was truly good)'
          },
          {
            japanese: 'セールだからといって、あんなに買わなければよかった。',
            romaji: 'Sēru da kara to itte, anna ni kawanakereba yokatta.',
            english: 'Just because it was a sale, I wish I hadn’t bought so much.',
            breakdown: '買わなければ (if I hadn’t bought) + よかった (would have been good)'
          },
          {
            japanese: '心臓が止まるかと思ったよ！',
            romaji: 'Shinzō ga tomaru ka to omotta yo!',
            english: 'I thought my heart was going to stop!',
            breakdown: '心臓が止まる (heart stops) + かと思った (I thought maybe!)'
          }
        ]
      },
      {
        kind: 'items',
        heading: 'Everyday Feeling Expressions',
        intro: 'Keep these four handy phrases ready for daily chats with friends and coworkers.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch197-teyokatta',
            japanese: '〜てよかった',
            romaji: '~ te yokatta',
            english: 'I’m glad I did ~',
            whyAndHow: 'Works for past choices, gifts, trips, or even meeting someone: あなたに会えてよかった ("I’m glad I got to meet you").'
          },
          {
            id: 'ch197-nakerebayokatta',
            japanese: '〜なければよかった',
            romaji: '~ nakereba yokatta',
            english: 'I wish I hadn’t ~',
            whyAndHow: 'Expresses regret about something you DID do. If you regret NOT doing something, use 〜ばよかった (勉強すればよかった = "I should have studied").'
          },
          {
            id: 'ch197-katoomotta',
            japanese: '〜かと思った',
            romaji: '~ ka to omotta',
            english: 'I thought for a moment that ~',
            whyAndHow: 'Often slightly dramatic or relieved after a scare: 遅刻するかと思った ("I thought I was going to be late!").'
          },
          {
            id: 'ch197-hottoshita',
            japanese: 'ほっとした',
            romaji: 'hotto shita',
            english: 'felt relieved / breathed a sigh of relief',
            whyAndHow: 'A wonderful sound-word (mimetic) verb that pairs naturally with 〜てよかった when a stressful moment passes.'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'The Missing Passport Scare',
        setting: 'Kenji and Maya are at the airport check-in counter.',
        lines: [
          {
            speaker: 'Kenji',
            japanese: 'あれっ、パスポートがない！カバンに入れたはずなのに……。',
            romaji: 'Are’, pasupōto ga nai! Kaban ni ireta hazu nanoni......',
            english: 'Huh, my passport isn’t here! I’m sure I put it in my bag...'
          },
          {
            speaker: 'Maya',
            japanese: 'えっ、本当？ジャケットのポケットも探してみて！',
            romaji: 'E’, hontō? Jaketto no poketto mo sagashite mite!',
            english: 'Wait, really? Try checking your jacket pockets too!'
          },
          {
            speaker: 'Kenji',
            japanese: 'あ、あった！内ポケットに入っていたよ。もう、旅行に行けないかと思った！',
            romaji: 'A, atta! Uchi poketto ni haitte ita yo. Mō, ryokō ni ikenai ka to omotta!',
            english: 'Oh, found it! It was in the inside pocket. Man, I thought I wouldn’t be able to go on the trip!'
          },
          {
            speaker: 'Maya',
            japanese: 'よかったね、ほっとしたよ。それにしても、早めに空港に来ておいてよかったね。',
            romaji: 'Yokatta ne, hotto shita yo. Sore ni shitemo, hayame ni kūkō ni kite oite yokatta ne.',
            english: 'Thank goodness, what a relief! Still, I’m really glad we came to the airport early.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Express the Right Emotion',
        instructions: 'Choose the ending that matches the feeling in each situation.',
        exercises: [
          {
            prompt: 'You brought a warm sweater and it suddenly got cold:',
            sentenceWithBlank: 'セーターを持ってきて（　　　）。',
            options: ['よかった', 'なければよかった', 'かと思った'],
            answer: 'よかった',
            explanation: 'You are glad you brought it, so てよかった is the natural choice.'
          },
          {
            prompt: 'You ate a huge spicy curry at midnight and now your stomach hurts:',
            sentenceWithBlank: '夜中にあんな辛いカレーを食べ（　　　）。',
            options: ['なければよかった', 'てよかった', 'かと思った'],
            answer: 'なければよかった',
            explanation: '食べなければよかった expresses regret about eating it.'
          },
          {
            prompt: 'A dog suddenly barked behind you and startled you:',
            sentenceWithBlank: 'びっくりして、飛び上がる（　　　）。',
            options: ['かと思った', 'てよかった', 'なければよかった'],
            answer: 'かと思った',
            explanation: '飛び上がるかと思った means "I thought I was going to jump out of my skin!"'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Put the Feelings in Order',
        instructions: 'Arrange the tiles into a natural sentence.',
        exercises: [
          {
            englishPrompt: 'I’m glad I reserved the hotel early.',
            tiles: ['早めに', 'ホテルを', '予約して', 'よかったです。'],
            correctSentence: '早めにホテルを予約してよかったです。',
            romaji: 'Hayame ni hoteru o yoyaku shite yokatta desu.',
            explanation: '早めに (early) + ホテルを予約して (reserved the hotel) + よかったです (I am glad).'
          },
          {
            englishPrompt: 'I wish I hadn’t said such a rude thing.',
            tiles: ['あんな', '失礼なことを', '言わなければ', 'よかった。'],
            correctSentence: 'あんな失礼なことを言わなければよかった。',
            romaji: 'Anna shitsurei na koto o iwanakereba yokatta.',
            explanation: '言わなければよかった is the regret form of 言う ("I wish I hadn’t said").'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which phrase means "I wish I hadn’t drunk so much coffee"?',
        audioText: 'あんなにコーヒーを飲まなければよかった。',
        options: [
          { label: '飲まなければよかった', sublabel: 'Regret doing something', isCorrect: true },
          { label: '飲んでよかった', sublabel: 'Glad I drank it', isCorrect: false },
          { label: '飲むかと思った', sublabel: 'Thought I would drink it', isCorrect: false }
        ],
        gentleTip: 'Negative なければ + よかった expresses regret over something you actually did.'
      },
      {
        prompt: 'What feeling does 〜かと思った usually express?',
        audioText: '電車に乗り遅れるかと思った！',
        options: [
          { label: 'Startled surprise or relief after a close call', sublabel: '"I thought for a second that...!"', isCorrect: true },
          { label: 'Polite refusal', sublabel: 'Turning down an offer', isCorrect: false },
          { label: 'A future promise', sublabel: 'Promising to do something', isCorrect: false }
        ],
        gentleTip: '〜かと思った captures that heart-skipping moment when you thought something dramatic was about to happen.'
      },
      {
        prompt: 'How do you say "I’m glad I studied Japanese"?',
        audioText: '日本語を勉強してよかったです。',
        options: [
          { label: '日本語を勉強してよかったです。', sublabel: 'て-form + よかった', isCorrect: true },
          { label: '日本語を勉強しなければよかったです。', sublabel: 'Means "I wish I hadn’t studied"', isCorrect: false },
          { label: '日本語を勉強するかと思いました。', sublabel: 'Means "I thought I might study"', isCorrect: false }
        ],
        gentleTip: 'Attach よかった to the て-form to celebrate a decision you are happy about.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 198
  // =========================================================================
  {
    id: 'vol4-ch198',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 198,
    title: 'N3 Kanji Workshop 2: Society, News & Daily Life',
    subtitle: 'Read headlines and articles with confidence using 政治, 経済, 社会, 環境, 問題, 解決, 必要, and 重要.',
    tag: 'Kanji',
    pages: [
      {
        kind: 'concept',
        heading: 'Unlocking the Core Kanji of Japanese News & Conversations',
        body: [
          'When you turn on the morning news in Japan or read an article on your phone, you might think the kanji are impossibly hard. Here is a happy secret: a small cluster of two-kanji words carries most of the meaning in articles about daily life, work, and society.',
          'Words like 社会 (society), 環境 (environment), 問題 (problem), and 解決 (solution) appear in almost every newspaper column, workplace meeting, and N3 reading passage.',
          'Once you recognize these eight powerhouse kanji pairs by sight, long Japanese paragraphs stop looking like a wall of symbols and start snapping into clear, logical ideas.'
        ],
        comparison: {
          leftLabel: 'Everyday Conversation',
          leftText: '大事なこと (an important thing) / なおす (to fix)',
          rightLabel: 'News & Workplace Kanji',
          rightText: '重要な問題 (an important issue) / 解決する (to solve)'
        },
        takeaway: 'These eight two-kanji words are the backbone of N3 reading, news, and workplace discussions.'
      },
      {
        kind: 'items',
        heading: '8 Essential Society & News Kanji Compounds',
        intro: 'Study the meaning, reading, and how each word appears in real life.',
        itemType: 'kanji',
        items: [
          {
            id: 'ch198-seiji',
            japanese: '政治',
            romaji: 'seiji',
            english: 'politics / government',
            whyAndHow: '政 (rule/policy) + 治 (govern). Heard daily in 政治家 (politician) and 政治のニュース (political news).'
          },
          {
            id: 'ch198-keizai',
            japanese: '経済',
            romaji: 'keizai',
            english: 'economy / economics',
            whyAndHow: '経 (manage/pass through) + 済 (finish/settle). Used in 日本の経済 (Japan’s economy) and 経済的 (economical).'
          },
          {
            id: 'ch198-shakai',
            japanese: '社会',
            romaji: 'shakai',
            english: 'society',
            whyAndHow: '社 (company/community) + 会 (meet). Also appears in 社会人 (shakaijin — a working adult member of society).'
          },
          {
            id: 'ch198-kankyo',
            japanese: '環境',
            romaji: 'kankyō',
            english: 'environment / surroundings',
            whyAndHow: '環 (ring/surround) + 境 (border). Covers both nature (環境問題 = environmental issues) and your workspace (仕事環境).'
          },
          {
            id: 'ch198-mondai',
            japanese: '問題',
            romaji: 'mondai',
            english: 'problem / question',
            whyAndHow: '問 (ask) + 題 (topic). Used for both a test question and a real-world issue. 問題ない means "no problem!"'
          },
          {
            id: 'ch198-kaiketsu',
            japanese: '解決',
            romaji: 'kaiketsu',
            english: 'solution / resolution',
            whyAndHow: '解 (untie) + 決 (decide). Think of untying a knot! 問題を解決する means "to solve a problem."'
          },
          {
            id: 'ch198-hitsuyo',
            japanese: '必要',
            romaji: 'hitsuyō',
            english: 'necessary / essential',
            whyAndHow: '必 (certain) + 要 (need). A na-adjective: 必要なもの (necessary things). Often paired with になる ("become necessary").'
          },
          {
            id: 'ch198-juyo',
            japanese: '重要',
            romaji: 'jūyō',
            english: 'important / vital',
            whyAndHow: '重 (heavy) + 要 (key point). Think of something that carries real weight! 重要な会議 means "an important meeting."'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Putting News Kanji Into Natural Sentences',
        formula: '[Topic] にとって + [Noun] は + 重要 / 必要 だ',
        formulaMeaning: 'For [Topic], [Noun] is important / necessary',
        whyItWorks: 'Adding 〜にとって ("for / from the perspective of") lets you smoothly connect a group—like society, students, or companies—to an important need.',
        examples: [
          {
            japanese: '今の社会にとって、環境問題を解決することが重要です。',
            romaji: 'Ima no shakai ni totte, kankyō mondai o kaiketsu suru koto ga jūyō desu.',
            english: 'For today’s society, solving environmental problems is important.',
            breakdown: '今の社会にとって (for today’s society) + 環境問題を解決すること (solving environmental issues) + が重要です (is important)'
          },
          {
            japanese: 'この仕事にはパソコンの知識が必要です。',
            romaji: 'Kono shigoto ni wa pasokon no chishiki ga hitsuyō desu.',
            english: 'Computer knowledge is necessary for this job.',
            breakdown: 'この仕事には (for this job) + パソコンの知識 (computer knowledge) + が必要です (is necessary)'
          },
          {
            japanese: '政治や経済のニュースを毎日チェックしています。',
            romaji: 'Seiji ya keizai no nyūsu o mainichi chekku shite imasu.',
            english: 'I check political and economic news every day.',
            breakdown: '政治や経済のニュース (politics and economy news) + 毎日チェックしています (check every day)'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Short Editorial: Plastic Bags and Our Future',
        title: '小さな行動から始める環境対策 (Starting Environmental Action with Small Steps)',
        paragraphs: [
          {
            japanese: '最近、テレビやインターネットで環境問題についてのニュースをよく見ます。ごみを減らすことは、今の社会にとってとても重要なことです。',
            romaji: 'Saikin, terebi ya intānetto de kankyō mondai ni tsuite no nyūsu o yoku mimasu. Gomi o herasu koto wa, ima no shakai ni totte totemo jūyō na koto desu.',
            english: 'Recently, we often see news about environmental issues on TV and the internet. Reducing trash is a very important matter for today’s society.'
          },
          {
            japanese: '大きな問題をすぐに解決するのは難しいですが、私たちにもできることがあります。たとえば、買い物に行くとき、マイバッグを持っていくことです。小さな工夫でも、みんなで続ければ大きな力になります。',
            romaji: 'Ōkina mondai o sugu ni kaiketsu suru no wa muzukashii desu ga, watashitachi ni mo dekiru koto ga arimasu. Tatoeba, kaimono ni iku toki, mai baggu o motte iku koto desu. Chīsana kufū demo, minna de tsuzukereba ōkina chikara ni narimasu.',
            english: 'Solving big problems right away is difficult, but there are things we can do too. For example, bringing your own reusable bag when you go shopping. Even a small effort becomes a big force if everyone keeps it up.'
          }
        ],
        questions: [
          {
            question: 'According to the passage, what is important for today’s society?',
            options: ['Reducing trash', 'Buying more bags', 'Watching less TV'],
            answer: 'Reducing trash'
          },
          {
            question: 'What small step does the writer suggest?',
            options: ['Bringing your own reusable bag', 'Working in politics', 'Studying economics'],
            answer: 'Bringing your own reusable bag'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Kanji Reading & Meaning Practice',
        instructions: 'Choose the right kanji word to complete each sentence.',
        exercises: [
          {
            prompt: 'Complete "solving the problem":',
            sentenceWithBlank: 'みんなで話し合って、問題を（　　　）しました。',
            options: ['解決', '経済', '政治'],
            answer: '解決',
            explanation: '解決 (kaiketsu) means solving or resolving a problem.'
          },
          {
            prompt: 'Complete "necessary for the trip":',
            sentenceWithBlank: '旅行に（　　　）なものをリストに書きました。',
            options: ['必要', '重要', '社会'],
            answer: '必要',
            explanation: '必要なもの means "necessary things / items you need."'
          },
          {
            prompt: 'Complete "a good study environment":',
            sentenceWithBlank: '静かな図書館は勉強するのにいい（　　　）です。',
            options: ['環境', '経済', '問題'],
            answer: '環境',
            explanation: '環境 (kankyō) refers to your surroundings or study environment.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'What Does "Shakaijin" (社会人) Mean?',
        tipTitle: 'Graduating Into Society',
        body: [
          'In Japan, you will often hear the word 社会人 (shakaijin), literally "society person." It does not just mean any human living in society—it specifically refers to adults who have finished school and started working full-time.',
          'Every April, thousands of newly minted 社会人 put on dark suits for their company entrance ceremonies (入社式). Stepping into 社会 comes with learning business manners, caring about punctuality, and using polite emails—just like the ones you practiced in Chapter 193!'
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What is the reading and meaning of 解決?',
        audioText: '問題を解決します。',
        options: [
          { label: 'kaiketsu — solution / resolution', sublabel: 'Untying and settling a problem', isCorrect: true },
          { label: 'keizai — economy', sublabel: '経済', isCorrect: false },
          { label: 'kankyō — environment', sublabel: '環境', isCorrect: false }
        ],
        gentleTip: '解決 (kaiketsu) means solving or resolving an issue.'
      },
      {
        prompt: 'Which kanji pair means "important / vital"?',
        audioText: 'これは重要な会議です。',
        options: [
          { label: '重要 (jūyō)', sublabel: 'Carrying weight and key importance', isCorrect: true },
          { label: '必要 (hitsuyō)', sublabel: 'Necessary / needed', isCorrect: false },
          { label: '政治 (seiji)', sublabel: 'Politics', isCorrect: false }
        ],
        gentleTip: '重要 (jūyō) means important, while 必要 (hitsuyō) means necessary.'
      },
      {
        prompt: 'What does 経済 (keizai) mean?',
        audioText: '日本の経済について調べました。',
        options: [
          { label: 'Economy / economics', sublabel: 'e.g., 日本の経済', isCorrect: true },
          { label: 'Environment', sublabel: '環境', isCorrect: false },
          { label: 'Problem', sublabel: '問題', isCorrect: false }
        ],
        gentleTip: '経済 (keizai) is the word for economy and economics.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 199
  // =========================================================================
  {
    id: 'vol4-ch199',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 199,
    title: 'N3 Kanji Workshop 3: Health, Disaster Prep & Earthquakes',
    subtitle: 'Stay safe and understand emergency alerts with 地震, 台風, 避難, 安全, 危険, and 注意.',
    tag: 'Kanji',
    pages: [
      {
        kind: 'concept',
        heading: 'Kanji That Keep You Safe in Japan',
        body: [
          'Living in or visiting Japan means experiencing its dramatic natural beauty—and occasionally its earthquakes (地震) and typhoons (台風). Because safety is taken very seriously, train stations, apartments, and smartphone alerts use clear, standard kanji to tell everyone what to do.',
          'When you recognize words like 避難 (evacuation), 安全 (safety), 危険 (danger), and 注意 (caution), you never have to panic or guess what a sign or emergency alert means.',
          'Even on ordinary sunny days, you will spot 注意 signs on wet floors, escalators, and hiking trails. Learning these six kanji words is one of the most practical life skills you can build!'
        ],
        comparison: {
          leftLabel: 'Everyday Caution',
          leftText: '足元に注意してください。 (Please watch your step.)',
          rightLabel: 'Emergency Alert',
          rightText: '安全な場所へ避難してください。 (Please evacuate to a safe place.)'
        },
        takeaway: 'Knowing 地震, 台風, 避難, 安全, 危険, and 注意 lets you read weather alerts, safety signs, and emergency notices immediately.'
      },
      {
        kind: 'items',
        heading: '6 Essential Safety & Disaster Kanji',
        intro: 'Look closely at the kanji meanings—they tell a vivid story of earth, wind, and staying out of harm’s way.',
        itemType: 'kanji',
        items: [
          {
            id: 'ch199-jishin',
            japanese: '地震',
            romaji: 'jishin',
            english: 'earthquake',
            whyAndHow: '地 (earth/ground) + 震 (shake). Literally "earth-shake." 地震が起きる means "an earthquake occurs."'
          },
          {
            id: 'ch199-taifu',
            japanese: '台風',
            romaji: 'taifū',
            english: 'typhoon',
            whyAndHow: '台 (platform/pedestal) + 風 (wind). Typhoons usually visit Japan between August and October.'
          },
          {
            id: 'ch199-hinan',
            japanese: '避難',
            romaji: 'hinan',
            english: 'evacuation / taking shelter',
            whyAndHow: '避 (avoid) + 難 (trouble/hardship). You will see green signs for 避難場所 (evacuation area) in every neighborhood park and school.'
          },
          {
            id: 'ch199-anzen',
            japanese: '安全',
            romaji: 'anzen',
            english: 'safety / safe',
            whyAndHow: '安 (peaceful/calm) + 全 (complete). Works as a noun or na-adjective: 安全な場所 (a safe place).'
          },
          {
            id: 'ch199-kiken',
            japanese: '危険',
            romaji: 'kiken',
            english: 'danger / dangerous',
            whyAndHow: '危 (risky) + 険 (steep/harsh). The opposite of 安全. Seen on construction zones and steep cliffs.'
          },
          {
            id: 'ch199-chui',
            japanese: '注意',
            romaji: 'chūi',
            english: 'caution / attention',
            whyAndHow: '注 (pour) + 意 (mind/attention). Literally "pour your mind onto it!" 注意する means to be careful or pay attention.'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Checking the Emergency Kit',
        setting: 'Aya and Tom are preparing their apartment emergency backpack before typhoon season.',
        lines: [
          {
            speaker: 'Aya',
            japanese: 'ニュースで、大きな台風が近づいているって言っていたよ。',
            romaji: 'Nyūsu de, ōkina taifū ga chikazuite iru tte itte ita yo.',
            english: 'On the news, they said a big typhoon is approaching.'
          },
          {
            speaker: 'Tom',
            japanese: '本当？じゃあ、水や非常食が足りているか確認しよう。あと、一番近い避難場所も知っておかないと。',
            romaji: 'Hontō? Jā, mizu ya hijōshoku ga tarite iru ka kakunin shiyō. Ato, ichiban chikai hinan basho mo shitte okanai to.',
            english: 'Really? Then let’s check if we have enough water and emergency food. Also, we need to know the closest evacuation shelter.'
          },
          {
            speaker: 'Aya',
            japanese: 'うん。近くの小学校が避難場所になっているよ。風の強い日は外に出ると危険だから、十分注意しようね。',
            romaji: 'Un. Chikaku no shōgakkō ga hinan basho ni natte iru yo. Kaze no tsuyoi hi wa soto ni deru to kiken da kara, jūbun chūi shiyō ne.',
            english: 'Yeah. The nearby elementary school is the evacuation site. Going outside on a windy day is dangerous, so let’s be really careful.'
          },
          {
            speaker: 'Tom',
            japanese: 'そうだね。地震のときもそうだけど、安全が第一だね。',
            romaji: 'Sō da ne. Jishin no toki mo sō da kedo, anzen ga daiichi da ne.',
            english: 'Right. Same for earthquakes too—safety comes first!'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'The "Emergency Backpack" (防災リュック) in Japanese Homes',
        tipTitle: 'Preparedness Without Panic',
        body: [
          'In Japan, preparedness is a calm, everyday habit rather than a source of panic. Many households keep a 防災リュック (bōsai ryukku — disaster-prevention backpack) near the front door.',
          'Inside, people pack bottles of water, canned bread or long-life crackers, a flashlight, a portable phone battery, wet wipes, and a little cash. September 1st is even marked on the calendar as 防災の日 (Disaster Prevention Day), when schools and offices practice calm evacuation drills together.'
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Safety Kanji Check',
        instructions: 'Select the kanji word that belongs in each safety message.',
        exercises: [
          {
            prompt: 'Warn someone about a dangerous cliff:',
            sentenceWithBlank: 'この先は（　　　）ですから、入らないでください。',
            options: ['危険', '安全', '台風'],
            answer: '危険',
            explanation: '危険 (kiken) means dangerous.'
          },
          {
            prompt: 'Tell people to be careful of slippery stairs:',
            sentenceWithBlank: '雨の日は階段が滑りやすいので、（　　　）してください。',
            options: ['注意', '地震', '避難'],
            answer: '注意',
            explanation: '注意してください means "Please be careful / pay attention."'
          },
          {
            prompt: 'Direct residents to the local shelter:',
            sentenceWithBlank: '津波の恐れがあります。高い所へ（　　　）してください。',
            options: ['避難', '安全', '注意'],
            answer: '避難',
            explanation: '避難してください means "Please evacuate / take shelter."'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Safety Sentence',
        instructions: 'Put the tiles in order.',
        exercises: [
          {
            englishPrompt: 'When an earthquake happens, please hide under a sturdy table.',
            tiles: ['地震が', '起きたら、', '丈夫な机の下に', '隠れてください。'],
            correctSentence: '地震が起きたら、丈夫な机の下に隠れてください。',
            romaji: 'Jishin ga okitara, jōbu na tsukue no shita ni kakurete kudasai.',
            explanation: '地震が起きたら ("when an earthquake occurs") + 丈夫な机の下に ("under a sturdy desk") + 隠れてください ("please hide").'
          },
          {
            englishPrompt: 'Because a typhoon is coming, trains might stop.',
            tiles: ['台風が', '来るので、', '電車が', '止まるかもしれません。'],
            correctSentence: '台風が来るので、電車が止まるかもしれません。',
            romaji: 'Taifū ga kuru node, densha ga tomaru kamoshiremasen.',
            explanation: '台風が来るので ("because a typhoon is coming") + 電車が止まるかもしれません ("trains might stop").'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What does 避難 (hinan) mean?',
        audioText: '安全な場所へ避難してください。',
        options: [
          { label: 'Evacuation / taking shelter', sublabel: 'Avoiding danger', isCorrect: true },
          { label: 'Earthquake', sublabel: '地震', isCorrect: false },
          { label: 'Typhoon', sublabel: '台風', isCorrect: false }
        ],
        gentleTip: '避難 (hinan) means evacuating to a safe place, and 避難場所 is an evacuation shelter.'
      },
      {
        prompt: 'Which kanji pair is the opposite of 危険 (danger)?',
        audioText: '安全を確認しましょう。',
        options: [
          { label: '安全 (anzen)', sublabel: 'Safety / safe', isCorrect: true },
          { label: '注意 (chūi)', sublabel: 'Caution', isCorrect: false },
          { label: '地震 (jishin)', sublabel: 'Earthquake', isCorrect: false }
        ],
        gentleTip: '安全 (anzen) means safety, while 危険 (kiken) means danger.'
      },
      {
        prompt: 'What does 地震 (jishin) mean?',
        audioText: '昨日、小さい地震がありました。',
        options: [
          { label: 'Earthquake', sublabel: '地 (earth) + 震 (shake)', isCorrect: true },
          { label: 'Typhoon', sublabel: '台風', isCorrect: false },
          { label: 'Caution', sublabel: '注意', isCorrect: false }
        ],
        gentleTip: '地震 (jishin) literally combines "earth" and "shake" for earthquake.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 200
  // =========================================================================
  {
    id: 'vol4-ch200',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 200,
    title: 'Japanese Pop Culture, Festivals & Seasonal Traditions',
    subtitle: 'Explore Matsuri, Obon, and Hatsumode—and talk about what makes Japanese culture feel alive.',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'Tradition and Pop Culture Living Side by Side',
        body: [
          'One of the most magical things about Japan is how ancient traditions and modern pop culture sit right next to each other. A teenager might spend the afternoon reading manga or playing arcade games in Akihabara, and that very evening slip into a cotton yukata to dance at a neighborhood summer festival!',
          'Throughout the year, three big cultural moments anchor the calendar: Hatsumode (the first shrine visit of the New Year), Matsuri (lively local festivals with food stalls and portable shrines), and Obon (a warm August week for honoring ancestors and gathering with family).',
          'Talking about these traditions in Japanese gives you wonderful conversation topics wherever you go.'
        ],
        comparison: {
          leftLabel: 'Winter Tradition',
          leftText: '初詣 (はつもうで) — First shrine visit of the New Year',
          rightLabel: 'Summer Tradition',
          rightText: 'お祭り・お盆 (おまつり・おぼん) — Summer festivals & ancestor week'
        },
        takeaway: 'Japan’s seasonal traditions—Hatsumode, Matsuri, and Obon—bring neighborhoods and families together all year round.'
      },
      {
        kind: 'items',
        heading: 'Festival & Culture Vocabulary',
        intro: 'Learn these six joyful words so you can describe festivals and seasonal outings like a local.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch200-hatsumode',
            japanese: '初詣',
            romaji: 'hatsumōde',
            english: 'first shrine or temple visit of the New Year',
            whyAndHow: 'During the first three days of January, millions of people visit a shrine to pray for health and draw a paper fortune (おみくじ).'
          },
          {
            id: 'ch200-omatsuri',
            japanese: 'お祭り',
            romaji: 'omatsuri',
            english: 'festival',
            whyAndHow: 'Every town and shrine has its own festival! Expect taiko drums, lanterns, food stalls (屋台 / yatai), and lively music.'
          },
          {
            id: 'ch200-obon',
            japanese: 'お盆',
            romaji: 'obon',
            english: 'Obon (summer ancestor festival)',
            whyAndHow: 'Usually in mid-August. Families travel back to their hometowns, visit graves, and enjoy Bon Odori (盆踊り) circle dances.'
          },
          {
            id: 'ch200-yukata',
            japanese: '浴衣',
            romaji: 'yukata',
            english: 'light cotton summer kimono',
            whyAndHow: 'Breezy and colorful! People wear yukata to summer fireworks (花火大会) and Bon Odori festivals.'
          },
          {
            id: 'ch200-yatai',
            japanese: '屋台',
            romaji: 'yatai',
            english: 'festival food stall',
            whyAndHow: 'Where you buy sizzling yakisoba, takoyaki, shaved ice (かき氷), and chocolate-dipped bananas!'
          },
          {
            id: 'ch200-omikuji',
            japanese: 'おみくじ',
            romaji: 'omikuji',
            english: 'paper fortune slip',
            whyAndHow: 'Drawn at shrines and temples. If you get 大吉 (great luck), you keep it; if you get 凶 (bad luck), you tie it to a rack at the shrine.'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Reading: Summer Nights and Winter Wishes',
        title: '日本の季節の楽しみ方 (Enjoying Japan’s Seasons)',
        paragraphs: [
          {
            japanese: '日本では、季節ごとに楽しい行事があります。たとえば、お正月には家族や友達と神社へ初詣に行きます。みんなでおみくじを引いたり、温かい甘酒を飲んだりして、新しい年の幸せを祈ります。',
            romaji: 'Nihon de wa, kisetsu goto ni tanoshii gyōji ga arimasu. Tatoeba, oshōgatsu ni wa kazoku ya tomodachi to jinja e hatsumōde ni ikimasu. Minna de omikuji o hiitari, atatakai amazake o nondari shite, atarashii toshi no shiawase o inorimasu.',
            english: 'In Japan, there are fun events for every season. For example, at New Year’s, people go to a shrine for Hatsumode with family and friends. Everyone draws paper fortunes, drinks warm sweet amazake, and prays for happiness in the new year.'
          },
          {
            japanese: '夏になると、あちこちでお祭りが開かれます。浴衣を着て屋台でたこ焼きを買ったり、お盆の時期に盆踊りを踊ったりするのは、とても楽しい思い出になります。アニメやゲームなどのポップカルチャーも人気ですが、こうした伝統的な行事も今も大切にされています。',
            romaji: 'Natsu ni naru to, achikochi de omatsuri ga hirakaremasu. Yukata o kite yatai de takoyaki o kattari, Obon no jiki ni Bon Odori o odottari suru no wa, totemo tanoshii omoide ni narimasu. Anime ya gēmu nado no poppu karuchā mo ninki desu ga, kō shita dentōteki na gyōji mo ima mo taisetsu ni sarete imasu.',
            english: 'When summer comes, festivals are held everywhere. Wearing a yukata to buy takoyaki at food stalls or dancing Bon Odori during Obon makes wonderful memories. Pop culture like anime and games is popular too, yet these traditional events are still deeply cherished today.'
          }
        ],
        questions: [
          {
            question: 'What do people often do during Hatsumode?',
            options: ['Draw paper fortunes and pray for happiness', 'Wear light summer yukata', 'Eat shaved ice at the beach'],
            answer: 'Draw paper fortunes and pray for happiness'
          },
          {
            question: 'When do people dance Bon Odori?',
            options: ['During Obon in summer', 'On New Year’s Eve', 'In early spring'],
            answer: 'During Obon in summer'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Inviting a Friend to a Summer Festival',
        setting: 'Ren texts his friend Claire about the neighborhood festival this Saturday.',
        lines: [
          {
            speaker: 'Ren',
            japanese: 'クレアさん、今度の土曜日、近くの公園でお祭りがあるんだけど、一緒に行かない？',
            romaji: 'Kurea-san, kondo no doyōbi, chikai kōen de omatsuri ga aru n da kedo, issho ni ikanai?',
            english: 'Claire, there’s a festival at the nearby park this Saturday—want to go together?'
          },
          {
            speaker: 'Claire',
            japanese: 'わあ、行きたい！屋台もたくさん出るのかな。',
            romaji: 'Waa, ikitai! Yatai mo takusan deru no kana.',
            english: 'Whoa, I’d love to! I wonder if there will be lots of food stalls too.'
          },
          {
            speaker: 'Ren',
            japanese: 'うん！焼きそばやかき氷の屋台があるし、夜には盆踊りも踊れるよ。',
            romaji: 'Un! Yakisoba ya kakigōri no yatai ga aru shi, yoru ni wa Bon Odori mo odoreru yo.',
            english: 'Yeah! There are yakisoba and shaved-ice stalls, and at night you can dance Bon Odori too.'
          },
          {
            speaker: 'Claire',
            japanese: '楽しみ！せっかくなら浴衣を着て行こうかな。',
            romaji: 'Tanoshimi! Sekkaku nara yukata o kite ikō kana.',
            english: 'I can’t wait! Since it’s a special occasion, maybe I’ll wear a yukata!'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Why You Tie Bad Fortunes at the Shrine',
        tipTitle: 'Leaving Bad Luck Behind',
        body: [
          'If you draw an おみくじ (omikuji) at a Japanese shrine and it says 大吉 (daikichi — great blessing), you can tuck it into your wallet like a lucky charm. What if it says 凶 (kyō — bad luck)? Don’t worry!',
          'All around the shrine grounds, you will see wooden racks covered in tiny folded white strips of paper. People tie unfavorable fortunes onto those racks—literally "tying" the bad luck to the shrine so the gods can transform it, leaving you free to walk away with a fresh start.'
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Culture Vocabulary Practice',
        instructions: 'Choose the word that fits each cultural description.',
        exercises: [
          {
            prompt: 'The light cotton robe worn to summer fireworks:',
            sentenceWithBlank: '花火大会の夜、きれいな（　　　）を着て出かけました。',
            options: ['浴衣', '初詣', '屋台'],
            answer: '浴衣',
            explanation: '浴衣 (yukata) is the breezy cotton kimono worn in summer.'
          },
          {
            prompt: 'The first shrine visit of the New Year:',
            sentenceWithBlank: '一月一日に家族みんなで（　　　）に行きました。',
            options: ['初詣', 'お盆', 'おみくじ'],
            answer: '初詣',
            explanation: '初詣 (hatsumōde) is the New Year’s shrine visit.'
          },
          {
            prompt: 'Outdoor food stalls at a festival:',
            sentenceWithBlank: 'お祭りの（　　　）でたこ焼きを買いました。',
            options: ['屋台', '浴衣', '盆踊り'],
            answer: '屋台',
            explanation: '屋台 (yatai) are the lively food and game stalls at festivals.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What is 初詣 (hatsumōde)?',
        audioText: 'お正月に神社へ初詣に行きます。',
        options: [
          { label: 'The first shrine or temple visit of the New Year', sublabel: 'Usually Jan 1–3', isCorrect: true },
          { label: 'A summer food stall', sublabel: '屋台', isCorrect: false },
          { label: 'A paper fortune slip', sublabel: 'おみくじ', isCorrect: false }
        ],
        gentleTip: '初 (first) + 詣 (visit a shrine) = the first shrine visit of the year.'
      },
      {
        prompt: 'What do people usually do during お盆 (Obon) in August?',
        audioText: 'お盆に家族と故郷へ帰ります。',
        options: [
          { label: 'Return to hometowns, honor ancestors, and dance Bon Odori', sublabel: 'August family tradition', isCorrect: true },
          { label: 'Celebrate Christmas Eve', sublabel: 'December event', isCorrect: false },
          { label: 'Watch cherry blossoms in April', sublabel: 'Hanami', isCorrect: false }
        ],
        gentleTip: 'Obon is a warm August week dedicated to family reunions and honoring ancestors.'
      },
      {
        prompt: 'Where do you buy takoyaki or shaved ice at a summer festival?',
        audioText: '屋台でかき氷を買いました。',
        options: [
          { label: '屋台 (yatai)', sublabel: 'Festival stalls', isCorrect: true },
          { label: 'おみくじ (omikuji)', sublabel: 'Paper fortunes', isCorrect: false },
          { label: '浴衣 (yukata)', sublabel: 'Summer kimono', isCorrect: false }
        ],
        gentleTip: '屋台 (yatai) are the outdoor stalls lining festival streets.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 201
  // =========================================================================
  {
    id: 'vol4-ch201',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 201,
    title: 'Reading Long Emails & Announcements',
    subtitle: 'Scan notices at train stations, apartments, and offices without getting lost in formal wording.',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'How to Read Japanese Notices Like a Pro',
        body: [
          'Walking past a bulletin board in a Japanese apartment lobby or opening a long company email can feel intimidating at first. There are lots of kanji, polite endings like 〜いたします, and formal headers like お知らせ ("Notice").',
          'Here is the trick that makes reading notices effortless: Japanese announcements almost always follow a predictable 3-step map. First comes the headline telling you WHAT is happening (water shutoff, train delay, meeting change). Next comes the exact DATE, TIME, and PLACE (日時・場所). Finally comes a polite apology for any inconvenience (ご迷惑をおかけいたしますが).',
          'Once your eyes learn to jump straight to 日時 (date/time), 場所 (location), and 注意事項 (things to note), you can understand any real-world notice in seconds!'
        ],
        comparison: {
          leftLabel: 'Scanning Panic',
          leftText: 'Trying to translate every polite word from top to bottom slowly.',
          rightLabel: 'Smart 3-Step Scan',
          rightText: '1. Title (What?) → 2. 日時・場所 (When/Where?) → 3. Action needed (What do I do?)'
        },
        takeaway: 'Don’t get bogged down by formal apologies—spot the header, check 日時 and 場所, and read the action line.'
      },
      {
        kind: 'items',
        heading: '6 Signpost Words in Every Notice',
        intro: 'Spot these six signpost words on flyers, emails, and station boards to instantly find the facts you need.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch201-oshirase',
            japanese: 'お知らせ',
            romaji: 'oshirase',
            english: 'notice / announcement',
            whyAndHow: 'Usually printed in bold at the very top of apartment flyers, store doors, and school emails.'
          },
          {
            id: 'ch201-nichiji',
            japanese: '日時',
            romaji: 'nichiji',
            english: 'date and time',
            whyAndHow: 'Always check right next to 日時 for the month, day, day of the week in parentheses like (土), and start–end times.'
          },
          {
            id: 'ch201-basho',
            japanese: '場所',
            romaji: 'basho',
            english: 'location / venue',
            whyAndHow: 'Tells you which room, floor, or station exit to go to.'
          },
          {
            id: 'ch201-taisho',
            japanese: '対象',
            romaji: 'taishō',
            english: 'target group / who this applies to',
            whyAndHow: 'Check this to see if a rule or event applies to everyone (全員), residents only (入居者), or specific floors.'
          },
          {
            id: 'ch201-meiwaku',
            japanese: 'ご迷惑をおかけいたしますが',
            romaji: 'gomeiwaku o okake itashimasu ga',
            english: 'we apologize for the inconvenience, but...',
            whyAndHow: 'A standard polite cushion in notices about elevator maintenance, construction noise, or schedule changes.'
          },
          {
            id: 'ch201-toiawase',
            japanese: 'お問い合わせ',
            romaji: 'otoiawase',
            english: 'contact / inquiries',
            whyAndHow: 'Always sits at the bottom of a flyer or email with a phone number or email address in case you have questions.'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Reading 1: Apartment Elevator Maintenance Notice',
        title: '【お知らせ】エレベーター点検について (Notice: Regarding Elevator Inspection)',
        paragraphs: [
          {
            japanese: '入居者の皆様へ。いつもマンションの管理にご協力いただき、ありがとうございます。下記の通り、エレベーターの定期点検を行います。',
            romaji: 'Nyūkyosha no minasama e. Itsumo manshon no kanri ni gokyōryoku itadaki, arigatō gozaimasu. Kaki no tōri, erebētā no teiki tenken o okonaimasu.',
            english: 'To all residents. Thank you for your continued cooperation with building management. As listed below, we will conduct a regular elevator inspection.'
          },
          {
            japanese: '日時：十月十五日（火）午前九時〜午前十一時。点検中はエレベーターがご利用いただけません。階段をご利用ください。ご迷惑をおかけいたしますが、ご理解とご協力をお願いいたします。',
            romaji: 'Nichiji: Jūgatsu jūgonichi (ka) gozen kuji kara gozen jūichiji. Tenkenchū wa erebētā ga goriyō itadakemasen. Kaidan o goriyō kudasai. Gomeiwaku o okake itashimasu ga, gorikai to gokyōryoku o onegai itashimasu.',
            english: 'Date & Time: Tuesday, October 15, 9:00 a.m. to 11:00 a.m. During the inspection, the elevator cannot be used. Please use the stairs. We apologize for the inconvenience and thank you for your understanding and cooperation.'
          }
        ],
        questions: [
          {
            question: 'How long will the elevator be unavailable?',
            options: ['Two hours (9:00 a.m. to 11:00 a.m.)', 'All day Tuesday', 'One hour (10:00 a.m. to 11:00 a.m.)'],
            answer: 'Two hours (9:00 a.m. to 11:00 a.m.)'
          },
          {
            question: 'What should residents do during the inspection?',
            options: ['Use the stairs', 'Call the management office', 'Wait in the lobby'],
            answer: 'Use the stairs'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Reading 2: Office Email About a Meeting Room Change',
        title: '件名：明日の会議室変更のお知らせ (Subject: Notice of Tomorrow’s Meeting Room Change)',
        paragraphs: [
          {
            japanese: '営業部の皆様、お疲れ様です。総務部の高橋です。明日、木曜日の午前十時から予定されている会議についてご連絡いたします。',
            romaji: 'Eigyōbu no minasama, otsukaresama desu. Sōmubu no Takahashi desu. Ashita, mokuyōbi no gozen jūji kara yotei sarete iru kaigi ni tsuite gorenraku itashimasu.',
            english: 'Hello everyone in the Sales Department. This is Takahashi from General Affairs. I am writing regarding the meeting scheduled for tomorrow, Thursday, starting at 10:00 a.m.'
          },
          {
            japanese: '参加人数が増えたため、場所を三階の「A会議室」から五階の「大会議室」に変更いたしました。資料は各自でお持ちください。よろしくお願いいたします。',
            romaji: 'Sanka ninzū ga fueta tame, basho o sangai no "A kaigishitsu" kara gokai no "daikaigishitsu" ni henkō itashimashita. Shiryō wa kakuji de omochi kudasai. Yoroshiku onegai itashimasu.',
            english: 'Because the number of participants increased, we changed the location from "Meeting Room A" on the 3rd floor to the "Large Conference Room" on the 5th floor. Please bring your own handouts. Thank you.'
          }
        ],
        questions: [
          {
            question: 'Why was the meeting room changed?',
            options: ['More people are attending', 'The 3rd floor is under construction', 'The meeting time was moved'],
            answer: 'More people are attending'
          },
          {
            question: 'Where will the meeting now take place?',
            options: ['Large Conference Room on the 5th floor', 'Meeting Room A on the 3rd floor', 'General Affairs office'],
            answer: 'Large Conference Room on the 5th floor'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Understanding "(月) (火) (水)" on Japanese Calendars',
        tipTitle: 'One-Kanji Days of the Week',
        body: [
          'In notices and train timetables, Japan rarely writes out the full word like 火曜日 (Tuesday). Instead, you will almost always see a single kanji inside parentheses right after the date: (月) Mon, (火) Tue, (水) Wed, (木) Thu, (金) Fri, (土) Sat, (日) Sun.',
          'And when a day is a national holiday, you might see (祝) for 祝日 (shukujitsu). Spotting those one-kanji shortcuts will save you from ever showing up on the wrong day!'
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Notice Comprehension Practice',
        instructions: 'Choose the best word to complete each announcement.',
        exercises: [
          {
            prompt: 'Label the date and time section of a flyer:',
            sentenceWithBlank: '（　　　）：十一月三日（日）午後一時〜三時',
            options: ['日時', '場所', '対象'],
            answer: '日時',
            explanation: '日時 (nichiji) introduces the date and time.'
          },
          {
            prompt: 'Apologize politely for noise during building repairs:',
            sentenceWithBlank: '工事中は（　　　）をおかけいたしますが、ご了承ください。',
            options: ['ご迷惑', 'お知らせ', 'お問い合わせ'],
            answer: 'ご迷惑',
            explanation: 'ご迷惑をおかけいたしますが is the standard apology for inconvenience.'
          },
          {
            prompt: 'Point readers to the phone number for questions:',
            sentenceWithBlank: 'ご質問がある方は、下記の（　　　）までご連絡ください。',
            options: ['お問い合わせ', '日時', '場所'],
            answer: 'お問い合わせ',
            explanation: 'お問い合わせ (otoiawase) is the contact/inquiries section.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What information follows 日時 (nichiji) on a Japanese notice?',
        audioText: '日時をご確認ください。',
        options: [
          { label: 'Date and time', sublabel: 'e.g., 10月15日(火) 9:00〜11:00', isCorrect: true },
          { label: 'Floor and room number', sublabel: '場所', isCorrect: false },
          { label: 'Contact phone number', sublabel: 'お問い合わせ', isCorrect: false }
        ],
        gentleTip: '日 (day) + 時 (time) = Date and time!'
      },
      {
        prompt: 'What does (木) mean right after a date like 5月12日(木)?',
        audioText: '木曜日に会議があります。',
        options: [
          { label: 'Thursday (木曜日)', sublabel: 'Shortened day of the week', isCorrect: true },
          { label: 'Tuesday (火曜日)', sublabel: '(火)', isCorrect: false },
          { label: 'Saturday (土曜日)', sublabel: '(土)', isCorrect: false }
        ],
        gentleTip: '木 stands for 木曜日 (Thursday).'
      },
      {
        prompt: 'Which phrase means "We apologize for the inconvenience"?',
        audioText: 'ご迷惑をおかけいたしますが、よろしくお願いいたします。',
        options: [
          { label: 'ご迷惑をおかけいたしますが', sublabel: 'Standard polite notice apology', isCorrect: true },
          { label: 'いつもお世話になっております', sublabel: 'Business greeting', isCorrect: false },
          { label: 'お疲れ様です', sublabel: 'Coworker greeting', isCorrect: false }
        ],
        gentleTip: 'ご迷惑をおかけいたしますが appears in almost every maintenance or delay notice.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 202
  // =========================================================================
  {
    id: 'vol4-ch202',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 202,
    title: 'Expressing Opinions & Agreeing/Disagreeing Politely',
    subtitle: 'Share your ideas smoothly and disagree without friction using 〜と思います and たしかに〜が.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'How to Disagree Warmly in Japanese',
        body: [
          'In Japanese conversations—especially at school or work—saying "No, you’re wrong!" directly feels harsh and shuts down the discussion. Instead, Japanese speakers use a gentle "yes, and..." or "certainly, but..." bridge.',
          'First, you validate the other person’s point with たしかに〜ですが ("Certainly, that is true, however..."). That little nod shows you were actually listening! Then, you share your own perspective softly using 〜と思います ("I think...") or 〜のではないでしょうか ("Isn’t it perhaps the case that...?").',
          'Using this cushion lets you express strong, clear opinions while keeping the atmosphere respectful and friendly.'
        ],
        comparison: {
          leftLabel: 'Too Blunt',
          leftText: 'それは違います。オンライン会議のほうがいいです。 (That’s wrong. Online meetings are better.)',
          rightLabel: 'Thoughtful & Polite',
          rightText: 'たしかにそれも大切ですが、オンラインのほうが便利だと思います。 (Certainly that’s important too, but I think online is more convenient.)'
        },
        takeaway: 'Acknowledge the other person’s point first with たしかに〜ですが, then offer your view gently with 〜と思います.'
      },
      {
        kind: 'builder',
        heading: 'The "Acknowledge & Bridge" Formula',
        formula: 'たしかに + [Their Point] + が、 + [Your Opinion] + と思います',
        formulaMeaning: 'Certainly [A] is true, however I think [B].',
        whyItWorks: 'たしかに ("certainly / admittedly") lowers any defensiveness, and が ("but") pivots smoothly to your own idea without sounding argumentative.',
        examples: [
          {
            japanese: 'たしかに値段は少し高いですが、品質がとてもいいと思います。',
            romaji: 'Tashika ni nedan wa sukoshi takai desu ga, hinshitsu ga totemo ii to omoimasu.',
            english: 'Certainly the price is a bit high, but I think the quality is very good.',
            breakdown: 'たしかに値段は少し高いですが (admittedly it’s a bit pricey, but) + 品質がとてもいいと思います (I think the quality is great)'
          },
          {
            japanese: 'おっしゃる通りですが、もう少し時間が必要ではないでしょうか。',
            romaji: 'Ossharu tōri desu ga, mō sukoshi jikan ga hitsuyō dewa nai deshō ka.',
            english: 'Just as you say, however don’t you think we need a little more time?',
            breakdown: 'おっしゃる通りですが (what you say is true, but) + 必要ではないでしょうか (isn’t it necessary?)'
          },
          {
            japanese: '私は、毎日少しずつ続けることが一番大切だと考えます。',
            romaji: 'Watashi wa, mainichi sukoshi zutsu tsuzukeru koto ga ichiban taisetsu da to kangaemasu.',
            english: 'I believe that continuing a little bit every day is the most important thing.',
            breakdown: '〜だと考えます (I think/believe that — slightly more formal than と思います)'
          }
        ]
      },
      {
        kind: 'items',
        heading: 'Polite Discussion Phrases',
        intro: 'Keep these five conversational bridges in your pocket for meetings, group projects, and thoughtful chats.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch202-tashikani',
            japanese: 'たしかに〜ですが',
            romaji: 'tashika ni ~ desu ga',
            english: 'certainly ~, but...',
            whyAndHow: 'Your #1 polite disagreement cushion. Shows you understand the other person’s point before offering a different angle.'
          },
          {
            id: 'ch202-sansei',
            japanese: '賛成です',
            romaji: 'sansei desu',
            english: 'I agree',
            whyAndHow: 'Clear and positive! 私も賛成です means "I agree too."'
          },
          {
            id: 'ch202-hantai',
            japanese: '反対です',
            romaji: 'hantai desu',
            english: 'I disagree / I am opposed',
            whyAndHow: 'Used when taking a clear stance, though in polite settings people often soften it with ちょっと賛成できません ("I can’t quite agree").'
          },
          {
            id: 'ch202-ossharu',
            japanese: 'おっしゃる通りです',
            romaji: 'ossharu tōri desu',
            english: 'You are completely right (respectful)',
            whyAndHow: 'Uses the respectful verb おっしゃる ("to say"). Great for agreeing with a teacher, boss, or client.'
          },
          {
            id: 'ch202-ikendesu',
            japanese: '〜という意見もあります',
            romaji: '~ to iu iken mo arimasu',
            english: 'there is also the view that ~',
            whyAndHow: 'A clever, neutral way to introduce a counter-argument without making it feel like a personal clash.'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Choosing a Team Lunch Spot',
        setting: 'Ken, Yuki, and Sam are deciding where to take a visiting client for lunch.',
        lines: [
          {
            speaker: 'Ken',
            japanese: '駅前のイタリアンはどうかな？安くておいしいよ。',
            romaji: 'Ekimae no Itarian wa dō kana? Yasukute oishii yo.',
            english: 'How about the Italian place in front of the station? It’s cheap and delicious.'
          },
          {
            speaker: 'Yuki',
            japanese: 'たしかにあの店は人気ですが、お客様と一緒なら、もう少し静かな店のほうがいいと思います。',
            romaji: 'Tashika ni ano mise wa ninki desu ga, okyakusama to issho nara, mō sukoshi shizuka na mise no hō ga ii to omoimasu.',
            english: 'Certainly that place is popular, but if we’re with a client, I think a slightly quieter restaurant would be better.'
          },
          {
            speaker: 'Sam',
            japanese: 'ユキさんのおっしゃる通りですね。二階の和食レストランはどうでしょうか。個室もありますよ。',
            romaji: 'Yuki-san no ossharu tōri desu ne. Nikai no washoku resutoran wa dō deshō ka. Koshitsu mo arimasu yo.',
            english: 'Yuki is completely right. How about the Japanese restaurant on the second floor? They have private rooms too.'
          },
          {
            speaker: 'Ken',
            japanese: 'なるほど、個室ならゆっくり話せますね。私も賛成です！',
            romaji: 'Naruhodo, koshitsu nara yukkuri hanasemasu ne. Watashi mo sansei desu!',
            english: 'I see, in a private room we can talk comfortably. I agree too!'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Polite Opinion Practice',
        instructions: 'Choose the best phrase to keep the conversation smooth and respectful.',
        exercises: [
          {
            prompt: 'Acknowledge a friend’s point before gently disagreeing:',
            sentenceWithBlank: '（　　　）便利ですが、少し高すぎると思います。',
            options: ['たしかに', 'ぜんぜん', 'かならず'],
            answer: 'たしかに',
            explanation: 'たしかに〜ですが ("certainly ~, but") acknowledges the good point before your counter-point.'
          },
          {
            prompt: 'Agree warmly with someone’s suggestion:',
            sentenceWithBlank: 'いいアイデアですね。私も（　　　）です。',
            options: ['賛成', '反対', '注意'],
            answer: '賛成',
            explanation: '私も賛成です means "I agree too."'
          },
          {
            prompt: 'Respectively tell a boss "You are right":',
            sentenceWithBlank: '部長の（　　　）です。すぐに直します。',
            options: ['おっしゃる通り', '言ったばかり', '聞いたとたん'],
            answer: 'おっしゃる通り',
            explanation: 'おっしゃる通りです is the polite, respectful way to say "You are right."'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build a Balanced Opinion',
        instructions: 'Put the tiles in order to form a polite, balanced sentence.',
        exercises: [
          {
            englishPrompt: 'Certainly it is convenient, but I think it is a little dangerous.',
            tiles: ['たしかに', '便利ですが、', '少し危険だと', '思います。'],
            correctSentence: 'たしかに便利ですが、少し危険だと思います。',
            romaji: 'Tashika ni benri desu ga, sukoshi kiken da to omoimasu.',
            explanation: 'たしかに便利ですが ("certainly it’s convenient, but") + 少し危険だと思います ("I think it’s a bit dangerous").'
          },
          {
            englishPrompt: 'I think we should check the schedule once more.',
            tiles: ['もう一度', 'スケジュールを', '確認したほうが', 'いいと思います。'],
            correctSentence: 'もう一度スケジュールを確認したほうがいいと思います。',
            romaji: 'Mō ichido sukejūru o kakunin shita hō ga ii to omoimasu.',
            explanation: '〜たほうがいいと思います softens advice into "I think it would be good to..."'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Why do Japanese speakers start a disagreement with たしかに〜ですが?',
        audioText: 'たしかにそうですが、別の方法もあります。',
        options: [
          { label: 'To validate the other person’s point before sharing a different view', sublabel: 'Polite conversational cushion', isCorrect: true },
          { label: 'To end the conversation immediately', sublabel: 'Closing phrase', isCorrect: false },
          { label: 'To ask for directions', sublabel: 'Travel phrase', isCorrect: false }
        ],
        gentleTip: 'たしかに〜ですが shows respect for the listener’s idea while smoothly introducing your own.'
      },
      {
        prompt: 'What does 賛成です (sansei desu) mean?',
        audioText: 'その意見に賛成です。',
        options: [
          { label: 'I agree', sublabel: 'Supporting the idea', isCorrect: true },
          { label: 'I disagree', sublabel: '反対です', isCorrect: false },
          { label: 'I forgot', sublabel: '忘れました', isCorrect: false }
        ],
        gentleTip: '賛成 (sansei) means agreement or approval.'
      },
      {
        prompt: 'How do you politely tell a teacher or manager "You are right"?',
        audioText: 'おっしゃる通りです。',
        options: [
          { label: 'おっしゃる通りです。', sublabel: 'Uses respectful おっしゃる', isCorrect: true },
          { label: 'たしかに違います。', sublabel: 'Means "Certainly it’s wrong"', isCorrect: false },
          { label: '反対いたします。', sublabel: 'Means "I oppose"', isCorrect: false }
        ],
        gentleTip: 'おっしゃる通りです literally means "It is just as you say."'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 203
  // =========================================================================
  {
    id: 'vol4-ch203',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 203,
    title: 'N3 Full Grammar & ★ Ordering Practice Workbook',
    subtitle: 'Put all your Volume 4 grammar together with fill-in-the-blank drills and N3-style sentence ordering.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Training Your Brain for Real N3 Sentences',
        body: [
          'You have covered an incredible amount of ground in Volume 4—business etiquette, passive and causative-passive stories, conditionals, timing nuances, feelings, kanji, and polite opinions!',
          'On the JLPT N3 exam—and in real-life Japanese—one of the best ways to lock grammar into long-term memory is sentence-ordering (often called ★ ordering questions). You are given four scrambled pieces and asked to snap them back together like puzzle pieces.',
          'The secret to solving any ★ ordering puzzle is to look for "anchors": particles like に or を, conditional pairs like さえ〜ば, and sentence endings like 〜と思います or 〜てよかった. Let’s practice!'
        ],
        comparison: {
          leftLabel: 'Random Guessing',
          leftText: 'Trying words in random order until something sounds okay.',
          rightLabel: 'Puzzle-Anchor Method',
          rightText: '1. Find the verb ending → 2. Match particles to nouns → 3. Snap fixed pairs like さえ〜ば together.'
        },
        takeaway: 'Look for particle pairs and fixed grammar frames first—they tell you the exact order of the puzzle.'
      },
      {
        kind: 'workbook_fill',
        heading: 'Part 1: Mixed N3 Grammar Review',
        instructions: 'Choose the best grammar piece from Chapters 193–202 for each blank.',
        exercises: [
          {
            prompt: 'Business email opening:',
            sentenceWithBlank: 'いつも（　　　）。株式会社サクラの鈴木です。',
            options: ['お世話になっております', 'おっしゃる通りです', 'ご迷惑をおかけします'],
            answer: 'お世話になっております',
            explanation: 'いつもお世話になっております is the standard polite business greeting.'
          },
          {
            prompt: 'Suffering passive on a crowded train:',
            sentenceWithBlank: '今朝の電車で、隣の人に足を（　　　）。',
            options: ['踏まれました', '踏ませました', '踏みました'],
            answer: '踏まれました',
            explanation: '踏まれました (passive of 踏む) expresses that your foot got stepped on.'
          },
          {
            prompt: 'Timing ("before it gets cold"):',
            sentenceWithBlank: 'スープが冷めない（　　　）、どうぞ召し上がってください。',
            options: ['うちに', 'とたんに', 'ばかりに'],
            answer: 'うちに',
            explanation: '冷めないうちに means "while it hasn’t cooled down yet / before it gets cold."'
          },
          {
            prompt: 'Regret ("I wish I hadn’t stayed up late"):',
            sentenceWithBlank: '昨日、あんなに遅くまで起き（　　　）。',
            options: ['なければよかった', 'てよかった', 'かと思った'],
            answer: 'なければよかった',
            explanation: '起きなければよかった expresses regret about staying up late.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Part 2: ★ Ordering Practice (Conditionals & Passive)',
        instructions: 'Arrange all four tiles into a grammatically accurate Japanese sentence.',
        exercises: [
          {
            englishPrompt: 'As long as the weather is good, I want to climb the mountain.',
            tiles: ['天気', 'さえよければ、', '山に', '登りたいです。'],
            correctSentence: '天気さえよければ、山に登りたいです。',
            romaji: 'Tenki sae yokereba, yama ni noboritai desu.',
            explanation: '天気 + さえよければ ("as long as the weather is good") forms the first clause, followed by 山に登りたいです.'
          },
          {
            englishPrompt: 'I was made to wait an hour at the bank.',
            tiles: ['銀行で', '一時間も', '待たされて', 'しまいました。'],
            correctSentence: '銀行で一時間も待たされてしまいました。',
            romaji: 'Ginkō de ichijikan mo matasarete shimaimashita.',
            explanation: '銀行で ("at the bank") + 一時間も ("for a whole hour") + 待たされてしまいました ("was kept waiting, unfortunately").'
          },
          {
            englishPrompt: 'Suppose I had a million yen, I would travel around the world.',
            tiles: ['もし百万円', 'あったとしたら、', '世界を', '旅行したいです。'],
            correctSentence: 'もし百万円あったとしたら、世界を旅行したいです。',
            romaji: 'Moshi hyakuman-en atta to shitara, sekai o ryokō shitai desu.',
            explanation: 'もし百万円あったとしたら ("suppose I had a million yen") sets up the hypothetical daydream.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Part 3: ★ Ordering Practice (Timing, Feelings & Opinions)',
        instructions: 'Snap the four tiles into the right order.',
        exercises: [
          {
            englishPrompt: 'The instant I opened the umbrella, the rain stopped.',
            tiles: ['傘を', '開いたとたん、', '雨が', 'やみました。'],
            correctSentence: '傘を開いたとたん、雨がやみました。',
            romaji: 'Kasa o hiraida totan, ame ga yamimashita.',
            explanation: '傘を開いたとたん ("the instant I opened the umbrella") + 雨がやみました ("the rain stopped").'
          },
          {
            englishPrompt: 'Certainly it is difficult, but I think it is worth trying.',
            tiles: ['たしかに', '難しいですが、', 'やってみる価値が', 'あると思います。'],
            correctSentence: 'たしかに難しいですが、やってみる価値があると思います。',
            romaji: 'Tashika ni muzukashii desu ga, yatte miru kachi ga aru to omoimasu.',
            explanation: 'たしかに難しいですが ("certainly it is hard, but") + やってみる価値があると思います ("I think it’s worth trying").'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Part 4: Kanji & Notice Review',
        instructions: 'Pick the right kanji word from Chapters 198–201.',
        exercises: [
          {
            prompt: 'Complete the sentence about solving a big problem:',
            sentenceWithBlank: 'この（　　　）を解決するには、みんなの協力が必要です。',
            options: ['問題', '経済', '台風'],
            answer: '問題',
            explanation: '問題を解決する means "to solve a problem."'
          },
          {
            prompt: 'Complete the safety reminder:',
            sentenceWithBlank: '地震のときは、まず（　　　）な場所へ避難してください。',
            options: ['安全', '危険', '重要'],
            answer: '安全',
            explanation: '安全な場所へ避難してください means "Please evacuate to a safe place."'
          },
          {
            prompt: 'Complete the notice header for date and time:',
            sentenceWithBlank: '会議の（　　　）と場所をお知らせします。',
            options: ['日時', '政治', '屋台'],
            answer: '日時',
            explanation: '日時と場所 means "date/time and location."'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'How to Read Long Sentences Without Translating Backwards',
        tipTitle: 'Chunking Left to Right',
        body: [
          'Because Japanese puts the verb at the very end, many learners try to read the end of the sentence first and jump backwards. That works for short sentences, but on long N3 sentences it makes your head spin!',
          'Instead, read left to right in chunks. When you hit が, ので, としたら, or とたん, pause for half a second and picture that first mini-scene in your head. Then read the second half. Your brain will start understanding Japanese in real time—just like listening!'
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which ordering is correct for "As long as you practice every day, you will improve"?',
        audioText: '毎日練習さえすれば、上手になります。',
        options: [
          { label: '毎日練習さえすれば、上手になります。', sublabel: 'さえすれば attaches to verb stem/noun', isCorrect: true },
          { label: '練習毎日すればさえ、上手になります。', sublabel: 'Misplaced さえ', isCorrect: false },
          { label: '毎日練習すればさえ、なります上手に。', sublabel: 'Broken word order', isCorrect: false }
        ],
        gentleTip: 'さえ always comes right before すれば (or ば) in 〜さえ〜ば.'
      },
      {
        prompt: 'Which sentence correctly uses 〜ついでに?',
        audioText: '駅へ行くついでに、手紙を出しました。',
        options: [
          { label: '駅へ行くついでに、手紙を出しました。', sublabel: 'Mailed a letter on the way to the station', isCorrect: true },
          { label: '駅へ行ったとたんに、手紙を出しました。', sublabel: 'Sudden involuntary event', isCorrect: false },
          { label: '駅へ行かなければよかった、手紙を出しました。', sublabel: 'Regret doesn’t fit', isCorrect: false }
        ],
        gentleTip: 'ついでに connects a main trip (going to the station) with a convenient side task (mailing a letter).'
      },
      {
        prompt: 'What is the best strategy for ★ sentence-ordering puzzles?',
        audioText: '文法のかたまりを見つけましょう。',
        options: [
          { label: 'Spot fixed grammar pairs and particle-noun anchors first', sublabel: 'Build from known chunks', isCorrect: true },
          { label: 'Translate word-by-word from English order', sublabel: 'English and Japanese word orders are reversed', isCorrect: false },
          { label: 'Put the verb at the very beginning', sublabel: 'Japanese verbs go at the end', isCorrect: false }
        ],
        gentleTip: 'Fixed pairs like たしかに〜が and さえ〜ば lock the puzzle into place quickly.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 204
  // =========================================================================
  {
    id: 'vol4-ch204',
    partNumber: 4,
    partTitle: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace (Chapters 61–80)',
    chapterNumber: 204,
    title: 'Volume 4 Grand Reading: A Year of Seasons in Japan',
    subtitle: 'Celebrate everything you learned in N3 with a full seasonal story across spring, summer, autumn, and winter.',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'Welcome to Your Volume 4 Capstone Story!',
        body: [
          'You made it to the final chapter of Volume 4! Over these chapters, you have grown from basic sentences into real-world N3 Japanese: polite workplace emails, passive life stories, conditionals, timing nuances, essential news and safety kanji, and cultural fluency.',
          'Now let’s put all of it together in a warm, continuous story following Mei through one full year of seasons in Japan—from cherry blossoms in April to snowy New Year’s mornings in January.',
          'Read each season at your own pace, enjoy the rhythm of the Japanese, and notice how naturally you recognize the grammar and kanji you mastered!'
        ],
        takeaway: 'Reading a full story from start to finish is the best way to feel how far your Japanese has come.'
      },
      {
        kind: 'reading',
        heading: 'Spring & Summer: Cherry Blossoms and Festival Nights',
        title: '春と夏：新しい出会いと熱い夜 (Spring & Summer: New Encounters and Warm Nights)',
        paragraphs: [
          {
            japanese: '四月になり、桜が咲き始めたころ、私は東京の会社で働き始めました。最初はビジネスメールを書くのも緊張して、「いつもお世話になっております」と打つだけで時間がかかったものです。でも、先輩に優しく教えてもらって、少しずつ仕事に慣れていきました。',
            romaji: 'Shigatsu ni nari, sakura ga sakihajimeta koro, watashi wa Tōkyō no kaisha de hatarakihajimemashita. Saisho wa bijinesu mēru o kaku no mo kinchō shite, "Itsumo osewa ni natte orimasu" to utsu dake de jikan ga kakatta mono desu. Demo, senpai ni yasashiku oshiete moratte, sukoshi zutsu shigoto ni narete ikimashita.',
            english: 'When April arrived and the cherry blossoms began to bloom, I started working at a company in Tokyo. At first, even writing a business email made me nervous, and just typing "Thank you for your continued support" took me a long time. However, thanks to my senior coworkers kindly teaching me, I gradually got used to the job.'
          },
          {
            japanese: '八月のお盆の時期には、友達と浴衣を着て近くのお祭りに出かけました。駅を出たとたん、太鼓の音とおいしそうな屋台の香りが聞こえてきて、わくわくしました。冷めないうちにたこ焼きを食べて、夜遅くまで盆踊りを楽しみました。',
            romaji: 'Hachigatsu no Obon no jiki ni wa, tomodachi to yukata o kite chikai omatsuri ni dekakemashita. Eki o deta totan, taiko no ne to oishisō na yatai no kaori ga kikoete kite, wakuwaku shimashita. Samenai uchi ni takoyaki o tabete, yoru osoku made Bon Odori o tanoshimimashita.',
            english: 'During Obon in August, I put on a yukata with friends and went out to a nearby festival. The moment we stepped out of the station, we heard taiko drums and smelled delicious food stalls, and my heart filled with excitement. We ate takoyaki before it cooled down and enjoyed Bon Odori late into the night.'
          }
        ],
        questions: [
          {
            question: 'What made the narrator nervous in April?',
            options: ['Writing business emails', 'Dancing Bon Odori', 'Riding the crowded train'],
            answer: 'Writing business emails'
          },
          {
            question: 'What happened the instant they stepped out of the station in August?',
            options: ['They heard taiko drums and smelled food stalls', 'It started raining heavily', 'The festival had already ended'],
            answer: 'They heard taiko drums and smelled food stalls'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Autumn & Winter: Typhoons, Red Leaves, and New Year’s Wishes',
        title: '秋と冬：自然の恵みと新しい年 (Autumn & Winter: Nature’s Gifts and a New Year)',
        paragraphs: [
          {
            japanese: '九月には大きな台風が近づいて、少し心配になりました。でも、事前に水や食料を用意して、近くの避難場所も確認しておいたので、落ち着いて過ごすことができました。安全に気をつけることの重要さを改めて感じました。',
            romaji: 'Kugatsu ni wa ōkina taifū ga chikazuite, sukoshi shinpai ni narimashita. Demo, jizen ni mizu ya shokuryō o yōi shite, chikai hinan basho mo kakunin shite oita node, ochitsuite sugosu koto ga dekimashita. Anzen ni ki o tsukeru koto no jūyōsa o aratamete kanjimashita.',
            english: 'In September, a big typhoon approached and made me a little worried. Still, because I had prepared water and food in advance and checked the nearest evacuation shelter, I was able to stay calm. I felt anew the importance of paying attention to safety.'
          },
          {
            japanese: '一月になり、友達と神社へ初詣に行きました。寒い朝でしたが、天気さえよければ冬のお出かけも気持ちがいいものです。「去年は日本に来て本当によかった」と思いながら、新しい年の幸せを祈りました。',
            romaji: 'Ichigatsu ni nari, tomodachi to jinja e hatsumōde ni ikimashita. Samui asa deshita ga, tenki sae yokereba fuyu no odekake mo kimochi ga ii mono desu. "Kyonen wa Nihon ni kite hontō ni yokatta" to omoinagara, atarashii toshi no shiawase o inorimashita.',
            english: 'When January came, I went to a shrine with friends for Hatsumode. It was a cold morning, yet as long as the weather is nice, winter outings feel refreshing. Thinking, "I’m truly glad I came to Japan last year," I prayed for happiness in the new year.'
          }
        ],
        questions: [
          {
            question: 'Why was the narrator able to stay calm during the September typhoon?',
            options: ['They prepared water/food and checked the evacuation shelter in advance', 'The typhoon missed Japan completely', 'They traveled overseas'],
            answer: 'They prepared water/food and checked the evacuation shelter in advance'
          },
          {
            question: 'How did the narrator feel looking back at the year during Hatsumode?',
            options: ['Glad to have come to Japan', 'Regretful about working in Tokyo', 'Worried about winter weather'],
            answer: 'Glad to have come to Japan'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Looking Back Over Coffee',
        setting: 'Mei and her friend Kenji chat at a cozy café in January.',
        lines: [
          {
            speaker: 'Kenji',
            japanese: 'メイさん、日本に来てからもうすぐ一年だね。どうだった？',
            romaji: 'Mei-san, Nihon ni kite kara mō sugu ichinen da ne. Dō datta?',
            english: 'Mei, it’s almost been a whole year since you came to Japan. How was it?'
          },
          {
            speaker: 'Mei',
            japanese: 'たしかに最初は大変なことも多かったけれど、いい友達にも会えて、日本に来て本当によかったと思うよ。',
            romaji: 'Tashika ni saisho wa taihen na koto mo ōkatta keredo, ii tomodachi ni mo aete, Nihon ni kite hontō ni yokatta to omou yo.',
            english: 'Certainly there were plenty of tough moments at first, but I met great friends and I truly think I’m glad I came to Japan.'
          },
          {
            speaker: 'Kenji',
            japanese: '日本語もすごく上手になったよね！次はもっと難しい記事やニュースにも挑戦してみようよ。',
            romaji: 'Nihongo mo sugoku jōzu ni natta yo ne! Tsugi wa motto muzukashii kiji ya nyūsu ni mo chōsen shite miyō yo.',
            english: 'Your Japanese got so good too! Next, let’s try tackling even harder articles and news!'
          },
          {
            speaker: 'Mei',
            japanese: 'うん！これからもよろしくお願いします。',
            romaji: 'Un! Kore kara mo yoroshiku onegai shimasu.',
            english: 'Yes! I’m looking forward to continuing to learn with you.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Grand Review Check',
        instructions: 'Select the expression that completes each seasonal reflection.',
        exercises: [
          {
            prompt: 'Express relief and gratitude about coming to Japan:',
            sentenceWithBlank: '日本に来て本当に（　　　）。',
            options: ['よかった', 'なければよかった', 'とたん'],
            answer: 'よかった',
            explanation: '〜てよかった expresses warm gratitude and happiness about a past decision.'
          },
          {
            prompt: 'Express "as long as the weather is nice":',
            sentenceWithBlank: '天気（　　　）、冬のお出かけも楽しいです。',
            options: ['さえよければ', 'ならともかく', 'ばかり'],
            answer: 'さえよければ',
            explanation: 'さえよければ means "as long as it is good."'
          },
          {
            prompt: 'Express "the importance of paying attention to safety":',
            sentenceWithBlank: '（　　　）に気をつけることが重要です。',
            options: ['安全', '屋台', '浴衣'],
            answer: '安全',
            explanation: '安全 (anzen) means safety.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Ready for Volume 5 (N2 & N1)!',
        tipTitle: 'From Everyday Fluency to Mastery',
        body: [
          'Congratulations on completing Volume 4! At the N3 level, you have unlocked the heart of everyday adult Japanese—polite workplace communication, emotional nuance, real-life notices, and practical kanji.',
          'Whenever you are ready, Volume 5 will take you into N2 and N1: reading full newspapers and essays, understanding subtle literary expressions, and speaking with effortless sophistication. Take a moment to celebrate how far you have come—本当によく頑張りました！'
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'In the Grand Reading, what did Mei do in September to prepare for the typhoon?',
        audioText: '水や食料を用意して、避難場所を確認しました。',
        options: [
          { label: 'Prepared water/food and checked the evacuation shelter', sublabel: 'Smart disaster prep', isCorrect: true },
          { label: 'Wore a yukata to a festival', sublabel: 'August Obon activity', isCorrect: false },
          { label: 'Drew a paper fortune at a shrine', sublabel: 'January Hatsumode', isCorrect: false }
        ],
        gentleTip: 'Mei checked her 避難場所 (evacuation shelter) and prepared emergency supplies ahead of time.'
      },
      {
        prompt: 'Which grammar pattern did Mei use to say "I’m truly glad I came to Japan"?',
        audioText: '日本に来て本当によかったです。',
        options: [
          { label: '〜てよかった', sublabel: 'Expressing gladness/relief', isCorrect: true },
          { label: '〜なければよかった', sublabel: 'Expressing regret', isCorrect: false },
          { label: '〜たとたん', sublabel: 'Expressing an instant event', isCorrect: false }
        ],
        gentleTip: '来てよかった combines the て-form of 来る with よかった.'
      },
      {
        prompt: 'What does 桜が咲き始めたころ mean?',
        audioText: '桜が咲き始めたころ、会社で働き始めました。',
        options: [
          { label: 'Around the time the cherry blossoms began to bloom', sublabel: 'April spring scene', isCorrect: true },
          { label: 'Right after the typhoons ended', sublabel: 'Autumn scene', isCorrect: false },
          { label: 'During the snowy New Year', sublabel: 'Winter scene', isCorrect: false }
        ],
        gentleTip: '咲き始める means "to begin to bloom," and ころ means "around the time."'
      }
    ]
  }
];
