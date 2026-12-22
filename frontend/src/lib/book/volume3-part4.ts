import type { BookChapter } from './types';

export const VOLUME_3_PART4: BookChapter[] = [
  {
    id: 'vol3-ch301',
    partNumber: 3,
    partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan (Chapters 41–60)',
    chapterNumber: 301,
    title: 'Deep Dive: How Japanese Builds Long Noun Phrases (Relative Clauses Step-by-Step)',
    subtitle: 'Flip your brain around: putting the whole description BEFORE the noun with zero "that", "which", or "who".',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'The Golden Rule: Everything That Describes Comes First',
        body: [
          'In English, when you want to describe a noun using a whole mini-sentence, you put the noun first and then tack on a little bridge word like "that," "which," or "who." For example, you say "the coffee THAT I drank this morning" or "the friend WHO lives in Osaka." Your listener hears the noun ("coffee" or "friend") right away, and then waits for the extra details to follow.',
          'Japanese works in the exact opposite direction, and once you see the pattern, it is wonderfully consistent. In Japanese, there are NO words for "that," "which," or "who" to connect a description to a noun. Instead, you take the entire mini-sentence ("I drank this morning" or "lives in Osaka") and place it directly in front of the noun, just like a giant adjective!',
          'Think of it like wrapping a gift. In English, you hand someone the box ("the book") and then tell them what is inside ("that I bought yesterday"). In Japanese, you wrap all the details around the outside first ("yesterday-bought"), and only at the very end do you reveal the noun ("book"): きのう買った本 (kinou katta hon).',
          'Because the noun sits at the very end like the engine of a train pulling all the descriptive cars behind it, linguists call Japanese a "head-final" language. Whether your description is one simple adjective like あかい (red) or a ten-word story about what your grandmother cooked last Sunday, the rule never changes: put the description in plain form, and stick the noun right after it.',
          'The biggest mistake beginners make is trying to put です or ます inside the description. Remember: polite endings (ます・です) belong ONLY at the very end of the whole sentence when you talk to your listener. Inside the mini-sentence before a noun, verbs and adjectives must be in their plain (casual) form—like 食べる, 食べた, 高い, or 静かな.'
        ],
        comparison: {
          leftLabel: 'English (Noun First + Bridge Word)',
          leftText: 'the cake [that my mother made]',
          rightLabel: 'Japanese (Description First + Noun)',
          rightText: '[母が作った] ケーキ (haha ga tsukutta keeki)'
        },
        takeaway: 'Never look for "that," "which," or "who" in Japanese. Just put a plain-form mini-sentence directly in front of the noun it describes!'
      },
      {
        kind: 'builder',
        heading: 'Step-by-Step: Attaching Plain Clauses to Nouns',
        formula: '[Plain Verb / い-Adj / な-Adj + な / Noun + の] + Target Noun',
        formulaMeaning: 'The target noun that is/does [clause]',
        whyItWorks: 'Plain forms act like magnets that snap directly onto nouns. Verbs and い-adjectives snap on bare; な-adjectives keep な; nouns use の.',
        examples: [
          {
            japanese: 'あそこで本を読んでいる人',
            romaji: 'asoko de hon o yonde iru hito',
            english: 'the person who is reading a book over there',
            breakdown: 'あそこで本を読んでいる (plain continuous) + 人 (person)'
          },
          {
            japanese: 'きのう友達に借りたかさ',
            romaji: 'kinou tomodachi ni karita kasa',
            english: 'the umbrella that I borrowed from a friend yesterday',
            breakdown: 'きのう友達に借りた (plain past) + かさ (umbrella)'
          },
          {
            japanese: '私がまだ行ったことがない国',
            romaji: 'watashi ga mada itta koto ga nai kuni',
            english: 'a country that I have never been to yet',
            breakdown: '私がまだ行ったことがない (plain negative experience) + 国 (country)'
          },
          {
            japanese: 'おもしろくて役に立つ映画',
            romaji: 'omoshirokute yaku ni tatsu eiga',
            english: 'a movie that is interesting and useful',
            breakdown: 'おもしろくて役に立つ (te-form + plain verb) + 映画 (movie)'
          }
        ]
      },
      {
        kind: 'concept',
        heading: 'The Secret Particle Rule Inside Noun Phrases: が and の, Never は!',
        body: [
          'Once you start building longer noun phrases, you will notice a super important particle shift. Inside a normal standalone sentence, you might say 私はケーキを作りました ("As for me, I made a cake") using は (wa) to mark the topic. However, when you tuck that mini-sentence in front of a noun, は is almost never allowed to stay inside!',
          'Why? Because は is like a spotlight for the WHOLE sentence—it introduces what the entire main sentence is about. If you put は inside a tiny modifying clause, it hijacks the spotlight and confuses the listener about where the main sentence actually begins. So inside a relative clause, the subject is marked with が (ga) instead: 私が作ったケーキ ("the cake that I made").',
          'Even cooler: in shorter, natural relative clauses, Japanese speakers often swap that が for の (no)! So 私が作ったケーキ and 私の作ったケーキ mean the exact same thing ("the cake I made"). Using の makes the whole phrase feel tighter and smoother, like one single unit of meaning.',
          'Be careful, though! You can only swap が for の when the noun is right there and there is no other の nearby that would make it confusing, or when the clause is fairly short. If you have a long clause with lots of objects and locations, stick with が so your listener can clearly track who is doing the action.',
          'And remember: once the whole giant noun phrase is built—say, 私がきのう作ったケーキ ("the cake I made yesterday")—that entire chunk now acts like ONE big noun! You can attach は, が, を, に, or で to the very end of it, just like you would with the single word ケーキ. For example: 私がきのう作ったケーキはおいしかったです ("The cake I made yesterday was delicious").'
        ],
        comparison: {
          leftLabel: 'Wrong (は trapped inside clause)',
          leftText: '✗ 私はきのう買った本はおもしろい',
          rightLabel: 'Right (が or の inside, は outside)',
          rightText: '○ 私が（私の）きのう買った本はおもしろい'
        },
        takeaway: 'Use が (or の in short clauses) for the subject INSIDE a relative clause, and save は for the end of the whole noun phrase.'
      },
      {
        kind: 'items',
        heading: 'High-Frequency Nouns That Love Relative Clauses',
        intro: 'In real Japanese, relative clauses attach to everyday nouns like "person," "place," "time," and "thing" all the time. Master these combinations and your sentences will instantly sound natural.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch301-1',
            japanese: '〜ている人',
            romaji: '~te iru hito',
            english: 'the person who is doing ~ / wearing ~',
            whyAndHow: 'Japanese uses ている for clothes and glasses too! メガネをかけている人 means "the person wearing glasses."',
            audioText: 'メガネをかけている人'
          },
          {
            id: 'ch301-2',
            japanese: '〜たこと',
            romaji: '~ta koto',
            english: 'the thing that happened / what ~ did',
            whyAndHow: 'こと turns any verb phrase into an abstract "thing." きのう言ったことを忘れないで means "Don\'t forget what I said yesterday."',
            audioText: 'きのう言ったこと'
          },
          {
            id: 'ch301-3',
            japanese: '〜する時間',
            romaji: '~suru jikan',
            english: 'time to do ~',
            whyAndHow: 'English uses "time TO eat," while Japanese says "eating-time": 朝ごはんを食べる時間 (time to eat breakfast).',
            audioText: '朝ごはんを食べる時間'
          },
          {
            id: 'ch301-4',
            japanese: '〜する場所',
            romaji: '~suru basho',
            english: 'a place to do ~',
            whyAndHow: 'Need a place to study? Simply put 勉強する in front of 場所: 勉強する場所 (a place to study).',
            audioText: '勉強する場所'
          },
          {
            id: 'ch301-5',
            japanese: '〜という〜',
            romaji: '~to iu ~',
            english: '~ called ~ / ~ named ~',
            whyAndHow: 'Connects a name to a category noun: 「さくら」というレストラン ("a restaurant called Sakura").',
            audioText: 'さくらというレストラン'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'At the Company Welcome Party',
        setting: 'Kenji is pointing out colleagues to Maya, a new coworker, across a busy room.',
        lines: [
          {
            speaker: 'Maya',
            japanese: 'けんじさん、あそこでワインを飲んでいる人はだれですか。',
            romaji: 'Kenji-san, asoko de wain o nonde iru hito wa dare desu ka.',
            english: 'Kenji, who is the person drinking wine over there?'
          },
          {
            speaker: 'Kenji',
            japanese: 'ああ、あの青いシャツを着ている人ですか。営業部の田中さんです。',
            romaji: 'Aa, ano aoi shatsu o kite iru hito desu ka. Eigyou-bu no Tanaka-san desu.',
            english: 'Oh, the person wearing that blue shirt? That is Tanaka from the Sales Department.'
          },
          {
            speaker: 'Maya',
            japanese: 'じゃあ、田中さんが話している女の人は？',
            romaji: 'Jaa, Tanaka-san ga hanashite iru onna no hito wa?',
            english: 'Then, what about the woman Tanaka is talking with?'
          },
          {
            speaker: 'Kenji',
            japanese: '先週大阪から来た佐藤さんですよ。とても親切な人です。',
            romaji: 'Senshuu Oosaka kara kita Satou-san desu yo. Totemo shinsetsu na hito desu.',
            english: 'That is Sato, who came from Osaka last week. She is a very kind person.'
          },
          {
            speaker: 'Maya',
            japanese: 'あとでぜひ話してみたいです！',
            romaji: 'Ato de zehi hanashite mitai desu!',
            english: 'I definitely want to try talking to her later!'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Fill in the Missing Piece',
        instructions: 'Choose the form that correctly links the descriptive clause to the noun.',
        exercises: [
          {
            prompt: 'Say: "the ramen that I ate in Sapporo"',
            sentenceWithBlank: '札幌で＿＿＿ラーメンはおいしかったです。',
            options: ['食べた', '食べました', '食べて', '食べるの'],
            answer: '食べた',
            explanation: 'Inside a relative clause, use the plain form (食べた), never the polite ます/ました form.'
          },
          {
            prompt: 'Say: "the letter that my friend wrote"',
            sentenceWithBlank: '友達＿＿＿書いた手紙を読みました。',
            options: ['は', 'が', 'を', 'に'],
            answer: 'が',
            explanation: 'Inside a relative clause, use が (or の) for the subject—never は!'
          },
          {
            prompt: 'Say: "a quiet cafe where I can study"',
            sentenceWithBlank: '勉強できる＿＿＿カフェを探しています。',
            options: ['静か', '静かな', '静かに', '静かの'],
            answer: '静かな',
            explanation: '静か is a な-adjective, so it keeps な right before the noun カフェ.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Long Noun Phrase',
        instructions: 'Arrange the tiles to create a smooth Japanese sentence with a relative clause.',
        exercises: [
          {
            englishPrompt: 'The camera that I bought last month was expensive.',
            tiles: ['先月', '買った', '私が', 'カメラは', '高かったです。'],
            correctSentence: '私が先月買ったカメラは高かったです。',
            romaji: 'Watashi ga sengetsu katta kamera wa takakatta desu.',
            explanation: 'Put the whole clause (私が先月買った) before カメラは, and finish with 高かったです.'
          },
          {
            englishPrompt: 'I do not have time to watch TV today.',
            tiles: ['時間が', '今日は', 'ありません。', 'テレビを', '見る'],
            correctSentence: '今日はテレビを見る時間がありません。',
            romaji: 'Kyou wa terebi o miru jikan ga arimasen.',
            explanation: 'The main topic 今日は comes first, then テレビを見る modifies 時間, followed by がありません.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which sentence correctly means "the book that Maria gave me"?',
        audioText: 'マリアさんがくれた本',
        options: [
          { label: 'マリアさんがくれた本', sublabel: 'Plain past verb + noun, subject marked with が', isCorrect: true },
          { label: 'マリアさんはくれました本', sublabel: 'Uses は and polite ました inside clause', isCorrect: false },
          { label: '本マリアさんがくれた', sublabel: 'Noun placed before description', isCorrect: false }
        ],
        gentleTip: 'Always put the plain-form description BEFORE the noun, and use が (or の) instead of は inside the clause.'
      },
      {
        prompt: 'How do you say "the person wearing glasses"?',
        audioText: 'メガネをかけている人',
        options: [
          { label: 'メガネをかけている人', sublabel: 'Megane o kakete iru hito', isCorrect: true },
          { label: 'メガネをかけます人', sublabel: 'Uses polite ます before noun', isCorrect: false },
          { label: '人メガネをかけている', sublabel: 'Backwards word order', isCorrect: false }
        ],
        gentleTip: 'Verbs before a noun must be in plain form—ている snaps directly onto 人.'
      },
      {
        prompt: 'What happens if you attach は to the end of a relative clause, like きのう見た映画は?',
        audioText: 'きのう見た映画はおもしろかったです',
        options: [
          { label: 'The whole phrase becomes the topic of the main sentence', sublabel: '"As for the movie I saw yesterday..."', isCorrect: true },
          { label: 'It becomes ungrammatical because は is never allowed', sublabel: 'Wait—は is only banned INSIDE the clause!', isCorrect: false },
          { label: 'It turns the sentence into a question', sublabel: 'That would need か at the end', isCorrect: false }
        ],
        gentleTip: 'は cannot live INSIDE the modifying clause, but it happily sits at the VERY END of the whole noun phrase!'
      }
    ]
  },
  {
    id: 'vol3-ch302',
    partNumber: 3,
    partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan (Chapters 41–60)',
    chapterNumber: 302,
    title: 'Deep Dive: Potential Form vs. ことができる vs. 見える/聞こえる',
    subtitle: 'Three different ways to say "can" in Japanese—and why mixing up "can see" and "is visible" sounds funny.',
    tag: 'Verbs',
    pages: [
      {
        kind: 'concept',
        heading: 'Potential Form vs. ことができる: Same Meaning, Different Vibe',
        body: [
          'When you first learned how to say "I can swim" or "I can speak Japanese," you probably learned the handy pattern [Dictionary Form] + ことができる (koto ga dekiru), like 日本語を話すことができます. That pattern is your trusty Swiss Army knife because it works with every single verb in the language without changing the verb itself.',
          'Later, you meet the sleeker, shorter "Potential Form" of verbs—turning 話す into 話せる, 食べる into 食べられる, and する into できる. Both 日本語が話せます and 日本語を話すことができます mean "I can speak Japanese." So why does Japanese have both?',
          'Think of it like "I am able to" versus "I can" in English. ことができる sounds slightly more formal, deliberate, or written—you see it often on signs, rules, museum brochures, and polite speeches ("You are able to take photos here"). In everyday conversation with friends or coworkers, the Potential Form (話せる, 泳げる, 食べられる) is much faster, lighter, and far more natural.',
          'There is also an important particle detail! With ことができる, the verb inside stays normal, so you usually keep を: ピアノを弾くことができます. With the Potential Form, however, the verb turns into a state of ability (more like an adjective!), so Japanese speakers usually switch を to が: ピアノが弾けます.',
          'One last nuance: you cannot use the Potential Form for things that happen naturally without human effort, like "It can rain tomorrow." For possibility or chance ("might rain"), Japanese uses かもしれない instead. Potential Form is strictly for ability ("I have the skill") or opportunity ("the conditions allow me to do it").'
        ],
        comparison: {
          leftLabel: 'Formal / Written (ことができる)',
          leftText: 'ここで写真をとることができます。',
          rightLabel: 'Natural Spoken (Potential Form)',
          rightText: 'ここで写真がとれます。'
        },
        takeaway: 'Use Potential Form (〜える・〜られる) for natural daily speech with が; use ことができる for rules, signs, or formal explanations.'
      },
      {
        kind: 'builder',
        heading: 'Building the Potential Form Cleanly',
        formula: 'Godan: u → e + る | Ichidan: る → られる (or れる) | する → できる | くる → こられる',
        formulaMeaning: 'Can do [verb]',
        whyItWorks: 'Every potential verb becomes an Ichidan (る-verb) itself! That means 話せる conjugates just like 食べる: 話せます, 話せない, 話せた.',
        examples: [
          {
            japanese: '漢字が読めますか。',
            romaji: 'Kanji ga yomemasu ka.',
            english: 'Can you read kanji?',
            breakdown: '読む (yomu) → u to e + る = 読める → polite 読めます'
          },
          {
            japanese: 'からい料理が食べられます。',
            romaji: 'Karai ryouri ga taberaremasu.',
            english: 'I can eat spicy food.',
            breakdown: '食べる (Ichidan) → drop る + られる = 食べられる (casual speech often shortens to 食べれる)'
          },
          {
            japanese: '明日のパーティーに来られますか。',
            romaji: 'Ashita no paatii ni koraremasu ka.',
            english: 'Can you come to tomorrow\'s party?',
            breakdown: '来る (kuru) → こられる → polite こられます'
          },
          {
            japanese: 'もう少し安くできませんか。',
            romaji: 'Mou sukoshi yasuku dekimasen ka.',
            english: 'Could you make it a little cheaper?',
            breakdown: 'する → できる (never しられる!). 安くする becomes 安くできる.'
          }
        ]
      },
      {
        kind: 'concept',
        heading: 'The Big Trap: 見える / 聞こえる vs. 見られる / 聞ける',
        body: [
          'Here is one of the coolest and most important distinctions in intermediate Japanese. In English, we use "can see" and "can hear" for two completely different situations. First: "Look! I can see Mount Fuji from the train window!" Second: "If you buy a ticket, you can see the rare painting at the museum."',
          'Japanese refuses to lump those two together! When something naturally enters your eyes or ears without you trying—just because your eyes are open, the sky is clear, or the sound is loud enough—Japanese uses the special spontaneous verbs 見える (mieru, "to be visible / can see") and 聞こえる (kikoeru, "to be audible / can hear").',
          'On the other hand, when you have the OPPORTUNITY or PERMISSION to actively watch or listen to something—like watching a movie on a flight, seeing a doctor, or listening to a new song online—you use the regular potential forms 見られる (mirareru) and 聞ける (kikeru).',
          'Let us test this! If you are sitting in a cafe and a train rumbles by outside, did you buy a ticket to listen to the train? No, the sound just reaches your ears! So you say 電車の音が聞こえます ("I can hear the train"). If you say 聞けます, it sounds like you are bragging that you have special permission or skill to listen to trains!',
          'Conversely, if your friend asks "Can we watch that new anime on Netflix?", you are talking about availability and intentional watching, so you say ネットフリックスで見られます ("We can watch it on Netflix"). Remember: 見える and 聞こえる are passive, natural perception; 見られる and 聞ける are active opportunity!'
        ],
        comparison: {
          leftLabel: 'Spontaneous Perception (見える・聞こえる)',
          leftText: '窓から富士山が見えます。(Mt. Fuji is visible from the window.)',
          rightLabel: 'Active Opportunity (見られる・聞ける)',
          rightText: '美術館で有名な絵が見られます。(You can view the famous painting at the museum.)'
        },
        takeaway: 'Use 見える・聞こえる when sights/sounds reach you naturally; use 見られる・聞ける when you have the chance or permission to watch/listen.'
      },
      {
        kind: 'culture',
        heading: 'Cultural Note: Never Brag About Ability—Be Gently Modest',
        tipTitle: 'How to say "I can speak Japanese" without sounding boastful',
        body: [
          'In Japanese culture, saying "Yes, I can speak Japanese very well!" directly can come across as a little too confident, even if it is true. When someone compliments your Japanese with 日本語がお上手ですね ("Your Japanese is so good!"), the classic warm response is いいえ、まだまだです ("No, I still have a long way to go").',
          'When you want to state your abilities honestly—say, in a job interview or when meeting new friends—adding 少し (sukoshi, "a little") or だいたい (daitai, "mostly") softens the potential form nicely: 日常会話なら少し話せます ("If it is everyday conversation, I can speak a little").'
        ],
        commonMistake: {
          wrong: '日本語をペラペラ話せます！(Too boastful in casual intros)',
          right: '日常会話が少し話せます。(Modest, warm, and natural)',
          why: 'Japanese speakers value modesty; understating your skill slightly invites warmth and respect.'
        }
      },
      {
        kind: 'dialogue',
        heading: 'Hiking Up Takao Mountain',
        setting: 'Leo and Yuki are walking up a forest trail on a crisp autumn morning.',
        lines: [
          {
            speaker: 'Yuki',
            japanese: 'あ、聞いて！きれいな鳥の声が聞こえますよ。',
            romaji: 'A, kiite! Kirei na tori no koe ga kikoemasu yo.',
            english: 'Oh, listen! You can hear pretty bird songs.'
          },
          {
            speaker: 'Leo',
            japanese: '本当ですね。静かだからよく聞こえますね。',
            romaji: 'Hontou desu ne. Shizuka da kara yoku kikoemasu ne.',
            english: 'You are right. Because it is quiet, we can hear them clearly.'
          },
          {
            speaker: 'Yuki',
            japanese: 'もう少し登ると、天気がいい日は富士山が見えるんですよ。',
            romaji: 'Mou sukoshi noboru to, tenki ga ii hi wa Fujisan ga mieru n desu yo.',
            english: 'When we climb a bit higher, on clear days you can see Mount Fuji.'
          },
          {
            speaker: 'Leo',
            japanese: 'わあ、楽しみ！頂上でおいしいおそばも食べられますか。',
            romaji: 'Waa, tanoshimi! Choujou de oishii osoba mo taberaremasu ka.',
            english: 'Whoa, I am excited! Can we also eat delicious soba at the summit?'
          },
          {
            speaker: 'Yuki',
            japanese: 'ええ、食べられますよ！でも、カードが使えないから現金を持ってきてくださいね。',
            romaji: 'Ee, taberaremasu yo! Demo, kaado ga tsukaenai kara genkin o motte kite kudasai ne.',
            english: 'Yes, we can! However, you cannot use cards, so please bring cash.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Choose the Right "Can"',
        instructions: 'Select the best potential verb or perception verb for each situation.',
        exercises: [
          {
            prompt: 'You are at the beach and notice the island on the horizon.',
            sentenceWithBlank: 'あそこから小さい島が＿＿＿。',
            options: ['見えます', '見られます', '見ることができます', '見ます'],
            answer: '見えます',
            explanation: 'Seeing an island naturally in your field of vision uses the spontaneous verb 見えます.'
          },
          {
            prompt: 'You tell a friend that you can watch the new movie at that theater.',
            sentenceWithBlank: 'その映画館で新しい映画が＿＿＿よ。',
            options: ['見えます', '見られます', '聞こえます', '見ます'],
            answer: '見られます',
            explanation: 'Watching a movie at a theater is an intentional activity/opportunity, so use 見られます.'
          },
          {
            prompt: 'Say: "I cannot drive a car yet." (using Potential Form)',
            sentenceWithBlank: 'まだ車が運転＿＿＿。',
            options: ['しられません', 'できません', 'しません', 'できられます'],
            answer: 'できません',
            explanation: 'The potential form of する is always できる (never しられる!).'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Put the Potential Sentences Together',
        instructions: 'Arrange the tiles to form natural Japanese sentences.',
        exercises: [
          {
            englishPrompt: 'I can hear music from the next room.',
            tiles: ['音楽が', '隣の部屋から', '聞こえます。'],
            correctSentence: '隣の部屋から音楽が聞こえます。',
            romaji: 'Tonari no heya kara ongaku ga kikoemasu.',
            explanation: 'Start with the source location (隣の部屋から), then the sound (音楽が), then 聞こえます.'
          },
          {
            englishPrompt: 'Can you write your name in kanji?',
            tiles: ['名前が', '漢字で', '書けますか。'],
            correctSentence: '漢字で名前が書けますか。',
            romaji: 'Kanji de namae ga kakemasu ka.',
            explanation: '漢字で (by means of kanji) + 名前が + 書けますか (potential of 書く).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which sentence means "I can hear the ocean waves from my hotel room"?',
        audioText: 'ホテルの部屋から海の音が聞こえます',
        options: [
          { label: 'ホテルの部屋から海の音が聞こえます。', sublabel: 'Natural sound reaching your ears → 聞こえます', isCorrect: true },
          { label: 'ホテルの部屋から海の音が聞けます。', sublabel: 'Implies intentional listening/permission', isCorrect: false },
          { label: 'ホテルの部屋から海の音が見えます。', sublabel: '見える is for sight, not sound', isCorrect: false }
        ],
        gentleTip: 'Sounds that naturally drift into your ears use 聞こえる!'
      },
      {
        prompt: 'What is the potential form of する (to do)?',
        audioText: 'できる',
        options: [
          { label: 'できる', sublabel: 'Irregular potential form of する', isCorrect: true },
          { label: 'しられる', sublabel: 'Not a real word', isCorrect: false },
          { label: 'すれる', sublabel: 'Incorrect conjugation', isCorrect: false }
        ],
        gentleTip: 'する → できる and 来る → こられる are the two irregular potential verbs to memorize.'
      },
      {
        prompt: 'Which particle usually replaces を when you switch to the Potential Form?',
        audioText: '日本語が話せます',
        options: [
          { label: 'が (ga)', sublabel: 'Marks the thing you are able to do', isCorrect: true },
          { label: 'に (ni)', sublabel: 'Marks destination or time', isCorrect: false },
          { label: 'で (de)', sublabel: 'Marks tool or location of action', isCorrect: false }
        ],
        gentleTip: 'Potential verbs describe a state of ability, so they pair naturally with が!'
      }
    ]
  },
  {
    id: 'vol3-ch303',
    partNumber: 3,
    partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan (Chapters 41–60)',
    chapterNumber: 303,
    title: 'Deep Dive: The Psychology of Giving & Receiving (In-Group vs. Out-Group Circles)',
    subtitle: 'Why Japanese splits "give" into two verbs—and how Uchi (insider) vs. Soto (outsider) circles make it effortless.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'The Uchi & Soto Compass: Why English "Give" Splits in Two',
        body: [
          'In English, the verb "give" is a one-size-fits-all tool. "I gave Maria a pen," "Maria gave me a pen," and "Maria gave Ken a pen" all use the exact same verb: "gave." Japanese, however, cares deeply about WHICH DIRECTION kindness flows relative to YOU and your inner circle.',
          'Imagine yourself standing at the center of a target. Right around you is your Uchi (内, "inside") circle: yourself first, and then your family or close team when talking to outsiders. Everyone else stands in the Soto (外, "outside") circle.',
          'Whenever an item or favor moves AWAY from you (or from someone in your circle outward to someone else, or between two outsiders), you use あげる (ageru). Think of an arrow pointing OUTWARD: I give to you, I give to Ken, or Ken gives to Maria.',
          'Whenever an item or favor comes TOWARD you (or toward your family/inner circle from an outsider), you MUST switch to くれる (kureru)! You can NEVER use あげる when someone gives something to you. Why? Because くれる carries a built-in feeling of warmth and gratitude—"they kindly gave this to me!"',
          'And what if you want to flip the camera and make the RECEIVER the subject of the sentence ("I received a pen from Maria")? Then you use もらう (morau, "to receive"). Notice that もらう is like an arrow pointing INWARD toward the subject: [Receiver] は [Giver] に/から [Thing] を もらう.'
        ],
        comparison: {
          leftLabel: 'Moving Away / Outward (あげる)',
          leftText: '私は友達にプレゼントをあげました。(I gave my friend a present.)',
          rightLabel: 'Coming Toward Me (くれる)',
          rightText: '友達が私にプレゼントをくれました。(My friend gave me a present.)'
        },
        takeaway: 'あげる = giving outward (never to "me"!). くれる = someone giving TO me or my circle. もらう = receiving from someone.'
      },
      {
        kind: 'concept',
        heading: 'From Objects to Favors: てあげる・てくれる・てもらう',
        body: [
          'Here is where Japanese becomes extraordinarily expressive. You do not just give and receive physical objects like flowers or books—you can also give and receive ACTIONS (favors) by attaching あげる, くれる, or もらう to the て-form of any verb!',
          'When you say 友達が空港まで送ってくれました ("My friend drove me to the airport"), you are not just stating a dry fact. By adding てくれました, you automatically express "and I am grateful they did that for me!" Without てくれる, 友達が空港まで送りました sounds flat and robotic, as if your friend were a taxi.',
          'When you do a favor for someone else, you can use てあげる (e.g., 妹に英語を教えてあげました, "I taught my little sister English"). However, be very careful! Using てあげる to a stranger, a teacher, or a boss sounds condescending—like "I generously bestowed my help upon you." Save てあげる for family, close friends, pets, or children.',
          'How do you talk politely about helping someone higher in status, or asking for help? To ask someone to do a favor, you use てくれますか ("Will you do this for me?") or the even softer てもらえますか ("Could I receive the favor of you doing this?"). Because てもらう puts you in the humble receiving position, it is super polite!',
          'Even better: if you want to report that a teacher corrected your essay, saying 先生に直してもらいました ("I had the teacher correct it for me") sounds grateful and natural, whereas saying 先生は直してあげました is completely backwards and wrong.'
        ],
        comparison: {
          leftLabel: 'Focus on the Kind Doer (てくれる)',
          leftText: '先輩が仕事を手伝ってくれました。(My senior kindly helped me with work.)',
          rightLabel: 'Focus on Grateful Receiver (てもらう)',
          rightText: '私は先輩に仕事を手伝ってもらいました。(I had my senior help me with work.)'
        },
        takeaway: 'Attach てくれる・てもらう to verbs to show gratitude for favors. Avoid saying てあげる to superiors or strangers!'
      },
      {
        kind: 'builder',
        heading: 'The 3 Giving & Receiving Formulas',
        formula: '[Giver] は/が [Receiver] に [Verb-て] あげる / くれる  |  [Receiver] は [Giver] に [Verb-て] もらう',
        formulaMeaning: 'Doing a favor for someone / Receiving a favor from someone',
        whyItWorks: 'The person marked with は/が is the star of the sentence. With あげる/くれる, the star is the Giver. With もらう, the star is the Receiver.',
        examples: [
          {
            japanese: '母が毎日おいしいお弁当を作ってくれます。',
            romaji: 'Haha ga mainichi oishii obentou o tsukutte kuremasu.',
            english: 'My mother makes a delicious bento for me every day.',
            breakdown: '母が (giver) + 作ってくれます (does for me)'
          },
          {
            japanese: '友達に駅まで迎えに来てもらいました。',
            romaji: 'Tomodachi ni eki made mukae ni kite moraimashita.',
            english: 'I had my friend come pick me up at the station.',
            breakdown: '(私は) 友達に (from friend) + 来てもらいました (received the favor of coming)'
          },
          {
            japanese: '弟の宿題を見てあげました。',
            romaji: 'Otouto no shukudai o mite agemashita.',
            english: 'I helped my younger brother with his homework.',
            breakdown: '弟の宿題を + 見てあげました (did for younger brother—okay since he is younger family)'
          },
          {
            japanese: 'ちょっとこの荷物を持ってもらえますか。',
            romaji: 'Chotto kono nimotsu o motte moraemasu ka.',
            english: 'Could you hold this bag for me for a moment?',
            breakdown: '持って + もらえますか (potential of もらう = "could I receive your holding?")'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Social Etiquette: Offering Help Without Using てあげる',
        tipTitle: 'What to say instead of 手伝ってあげますか to a coworker or stranger',
        body: [
          'Because てあげる highlights that YOU are the generous giver ("I will do this for you"), offering help to a coworker, customer, or stranger with 手伝ってあげましょうか ("Shall I help you?") can accidentally sound patronizing, as if you think they are helpless.',
          'Instead, Japanese has a much warmer, humbler phrase: 〜ましょうか ("Shall I ~?") or 手伝いましょうか ("Shall I help?"). And if you want to be extra polite at work, you can use 〜てさしあげる (humble) or simply say よろしければ、私がお持ちしましょうか ("If you would like, shall I carry that?").'
        ],
        commonMistake: {
          wrong: '先生、カバンを持ってあげます。(Sounds rude/condescending to a teacher)',
          right: '先生、カバンを持ちましょうか。(Warm, helpful, and respectful)',
          why: 'Save てあげる for close friends, younger siblings, children, or pets.'
        }
      },
      {
        kind: 'dialogue',
        heading: 'After a Busy Day at the Office',
        setting: 'Sora and Hanna are packing up to go home after finishing a big presentation.',
        lines: [
          {
            speaker: 'Sora',
            japanese: 'ハンナさん、今日は資料を作るのを手伝ってくれて、本当にありがとう！',
            romaji: 'Hanna-san, kyou wa shiryou o tsukuru no o tetsudatte kurete, hontou ni arigatou!',
            english: 'Hanna, thank you so much for helping me make the handouts today!'
          },
          {
            speaker: 'Hanna',
            japanese: 'いいえ、どういたしまして。部長も「よくできたね」と言ってくれましたよ。',
            romaji: 'Iie, douitashimashite. Buchou mo "yoku dekita ne" to itte kuremashita yo.',
            english: 'Not at all, you are welcome. The department manager also kindly told us "You did well!"'
          },
          {
            speaker: 'Sora',
            japanese: '本当？よかった！あ、これ、京都のおみやげです。よかったら食べてください。',
            romaji: 'Hontou? Yokatta! A, kore, Kyouto no omiyage desu. Yokattara tabete kudasai.',
            english: 'Really? I am glad! Oh, this is a souvenir from Kyoto. If you like, please eat it.'
          },
          {
            speaker: 'Hanna',
            japanese: 'わあ、ありがとう！そらさんにもらった抹茶のお菓子、いつもおいしいんです。',
            romaji: 'Waa, arigatou! Sora-san ni moratta matcha no okashi, itsumo oishii n desu.',
            english: 'Whoa, thank you! The matcha sweets I get from you, Sora, are always delicious.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Track the Direction of Kindness',
        instructions: 'Choose あげる, くれる, or もらう (or their て-forms) based on who is giving to whom.',
        exercises: [
          {
            prompt: 'My friend gave ME a birthday card.',
            sentenceWithBlank: '友達が私に誕生日のカードを＿＿＿。',
            options: ['あげました', 'くれました', 'もらいました', 'あげてくれました'],
            answer: 'くれました',
            explanation: 'The friend is the subject (が) and the card came TOWARD "me" (私に), so you must use くれました.'
          },
          {
            prompt: 'I had my Japanese friend check my email.',
            sentenceWithBlank: '日本人の友達にメールをチェックして＿＿＿。',
            options: ['あげました', 'くれました', 'もらいました', 'さしあげました'],
            answer: 'もらいました',
            explanation: '友達に marks the person you received the favor FROM, so the verb is もらいました.'
          },
          {
            prompt: 'I bought a toy for my little dog.',
            sentenceWithBlank: '犬におもちゃを買って＿＿＿。',
            options: ['あげました', 'くれました', 'もらいました', 'くださいました'],
            answer: 'あげました',
            explanation: 'You are doing something outward for your pet, so てあげました is completely natural.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Favor Sentence',
        instructions: 'Put the tiles in order to express gratitude or ask for a favor.',
        exercises: [
          {
            englishPrompt: 'My host mother taught me how to make miso soup.',
            tiles: ['みそ汁の作り方を', 'ホストマザーが', '教えてくれました。'],
            correctSentence: 'ホストマザーがみそ汁の作り方を教えてくれました。',
            romaji: 'Hosutomazaa ga misoshiru no tsukurikata o oshiete kuremashita.',
            explanation: 'Giver (ホストマザーが) + thing taught (みそ汁の作り方を) + 教えてくれました.'
          },
          {
            englishPrompt: 'Could you take a photo of us?',
            tiles: ['写真を', 'とってもらえますか。', 'すみません、'],
            correctSentence: 'すみません、写真をとってもらえますか。',
            romaji: 'Sumimasen, shashin o totte moraemasu ka.',
            explanation: 'すみません starts politely, followed by 写真をとってもらえますか.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Why is 友達が私に本をあげました wrong?',
        audioText: '友達が私に本をくれました',
        options: [
          { label: 'あげました cannot be used when the receiver is "me" (私)', sublabel: 'Use くれました whenever something comes to you', isCorrect: true },
          { label: '本 takes が instead of を', sublabel: '本を is fine here', isCorrect: false },
          { label: '友達 cannot be the subject', sublabel: '友達が is fine here', isCorrect: false }
        ],
        gentleTip: 'Whenever kindness or gifts flow TOWARD you, always switch あげる to くれる!'
      },
      {
        prompt: 'Which phrase is the most natural way to ask a stranger to take your picture?',
        audioText: '写真をとってもらえますか',
        options: [
          { label: '写真をとってもらえますか。', sublabel: 'Polite request using potential of もらう', isCorrect: true },
          { label: '写真をとってあげますか。', sublabel: 'Means "Shall I take a photo for you?"', isCorrect: false },
          { label: '写真をとらせますか。', sublabel: 'Causative—"Shall I force you to take?"', isCorrect: false }
        ],
        gentleTip: '〜てもらえますか ("Could I receive the favor of ~?") is one of the most useful polite requests in Japan.'
      },
      {
        prompt: 'What does 兄が自転車を直してくれました mean?',
        audioText: '兄が自転車を直してくれました',
        options: [
          { label: 'My older brother kindly fixed my bicycle for me.', sublabel: 'てくれました shows gratitude for his help', isCorrect: true },
          { label: 'I fixed my older brother\'s bicycle.', sublabel: '兄が is the doer, not the receiver', isCorrect: false },
          { label: 'My older brother asked me to fix his bicycle.', sublabel: 'That would be 直してくれと言いました', isCorrect: false }
        ],
        gentleTip: 'The person marked with が before てくれる is the kind doer!'
      }
    ]
  },
  {
    id: 'vol3-ch304',
    partNumber: 3,
    partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan (Chapters 41–60)',
    chapterNumber: 304,
    title: 'Deep Dive: All 4 Conditionals Compared Side-by-Side (たら・ば・なら・と)',
    subtitle: 'Four ways to say "if" or "when"—and the simple mental map that tells you which one to pick every time.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'One English "If," Four Japanese Lenses',
        body: [
          'English is very relaxed about the word "if." We use "if" for laws of nature ("If you freeze water, it turns to ice"), future plans ("If it rains tomorrow, I will stay home"), advice ("If you want to learn kanji, write them every day"), and hypothetical wishes ("If I were rich...").',
          'Japanese splits these into four distinct conditional forms: と (to), ば (ba), たら (tara), and なら (nara). At first, having four "ifs" feels overwhelming, like staring at four identical keys. The secret is that each key opens a slightly different door!',
          'First, meet と (to)—the "Automatic Machine" conditional. Use [Dictionary Form] + と when B happens automatically, inevitably, or naturally every single time A happens. Pressing a vending machine button, turning a street corner, or seasonal weather ("When spring comes, cherry blossoms bloom") all love と.',
          'Second, meet ば (ba)—the "General Rule & Advice" conditional. ば focuses on the condition required for a good or logical result: "Provided you do A, B will follow." It is the star of proverbs, advice, and hypotheticals ("If you study, you will pass").',
          'Third, meet たら (tara)—the "All-Rounder & One-Time Event" conditional. たら literally comes from the past tense た + ら ("once A has happened, then B"). Because it imagines A finishing first, it works for almost anything, especially specific one-time future plans ("When I get home, I will call you"). Fourth, meet なら (nara)—the "Topic-Picking" conditional ("If you are talking about A..."), which we will zoom into next!'
        ],
        comparison: {
          leftLabel: 'Automatic / Natural Law (と)',
          leftText: '春になると、さくらがさきます。(When spring comes, cherry blossoms bloom.)',
          rightLabel: 'Specific Plan / Once Done (たら)',
          rightText: '家に着いたら、電話してください。(Once you get home, please call me.)'
        },
        takeaway: 'と = automatic/inevitable; ば = general rule/if-only; たら = once A happens (all-rounder!); なら = if that is what you mean/want.'
      },
      {
        kind: 'concept',
        heading: 'The Crucial Rules & Edge Cases: Volition and なら',
        body: [
          'Here is the single biggest grammar rule that tests love to check: with と, the second half of the sentence CANNOT be a command, request, invitation, or personal wish ("please do," "let\'s," "I want to"). Why? Because と describes an automatic consequence, not a human choice! You cannot say "If you go to Tokyo, please buy me a souvenir" with と—you MUST use たら (東京に行ったら、おみやげを買ってください).',
          'What about ば? With action verbs (行く → 行けば), ば also dislikes commands or requests in the second half unless the first half is a state (like お金があれば, "if I have money") or an adjective (安ければ買います, "if it is cheap, I will buy it"). Meanwhile, たら has ZERO restrictions! You can put commands, invitations, wishes, and even past discoveries after たら.',
          'In fact, たら has a famous surprise past-tense use: ドアを開けたら、ねこがいました ("When I opened the door, there was a cat!"). Both たら and と can describe a past discovery like this, as long as the second half is an unexpected observation rather than your own planned action.',
          'Now let us look closely at なら (nara). Unlike the other three, なら does NOT require A to happen before B! Instead, なら picks up something the other person just said or is thinking about: "Oh, if it is Tokyo you are going to..." or "If you want good ramen, that shop is best."',
          'Notice the time order difference! 東京に行ったら、これを買って ("Once you arrive in Tokyo, buy this") means you buy it AFTER arriving. 東京に行くなら、新幹線がいいよ ("If you are going to Tokyo, the bullet train is good") gives advice BEFORE you even leave!'
        ],
        comparison: {
          leftLabel: 'After Arriving (たら)',
          leftText: '京都に着いたら、お寺を見ます。(Once I arrive in Kyoto, I will see temples.)',
          rightLabel: 'Before Going / Topic Advice (なら)',
          rightText: '京都に行くなら、春がおすすめです。(If you are going to Kyoto, spring is recommended.)'
        },
        takeaway: 'Never put requests/commands after と. Use たら for "after A happens" and なら for giving advice about someone\'s plan or topic.'
      },
      {
        kind: 'builder',
        heading: 'How to Conjugate All 4 Conditionals',
        formula: 'と: Dict + と | ば: u→e+ば / い→ければ | たら: た-form + ら | なら: Plain + なら',
        formulaMeaning: 'If / When [condition]',
        whyItWorks: 'たら is the easiest to conjugate because you already know the た-form! Just add ら to 食べた, 飲んだ, 安かった, or 静かだった.',
        examples: [
          {
            japanese: 'このボタンを押すと、おつりが出ます。',
            romaji: 'Kono botan o osu to, otsuri ga demasu.',
            english: 'When you press this button, change comes out.',
            breakdown: '押す (Dictionary) + と → automatic machine result'
          },
          {
            japanese: '安ければ買いたいです。',
            romaji: 'Yasukereba kaitai desu.',
            english: 'If it is cheap, I want to buy it.',
            breakdown: '安い → drop い + ければ = 安ければ (state condition)'
          },
          {
            japanese: '雨が降ったら、試合は中止です。',
            romaji: 'Ame ga futtara, shiai wa chuushi desu.',
            english: 'If it rains, the match is canceled.',
            breakdown: '降る → 降った + ら = 降ったら (specific event)'
          },
          {
            japanese: '日本語を勉強するなら、この本がいいですよ。',
            romaji: 'Nihongo o benkyou suru nara, kono hon ga ii desu yo.',
            english: 'If you are going to study Japanese, this book is good.',
            breakdown: '勉強する + なら → giving advice on the listener\'s goal'
          }
        ]
      },
      {
        kind: 'items',
        heading: 'Must-Know Conditional Expressions',
        intro: 'Some conditional phrases are used so often in daily Japanese that they work almost like set idioms.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch304-1',
            japanese: 'よかったら',
            romaji: 'yokattara',
            english: 'if you like / if it is okay with you',
            whyAndHow: 'Literally "if it was good" (from いい → よかった + ら). The warmest way to offer something: よかったらどうぞ！',
            audioText: 'よかったら'
          },
          {
            id: 'ch304-2',
            japanese: 'もし〜たら',
            romaji: 'moshi ~tara',
            english: 'if by any chance ~',
            whyAndHow: 'Putting もし at the start signals "Watch out, a hypothetical if-clause is coming!" It pairs best with たら or ば.',
            audioText: 'もし時間があったら'
          },
          {
            id: 'ch304-3',
            japanese: '〜ばいいですか',
            romaji: '~ba ii desu ka',
            english: 'what should I do? / how should I ~?',
            whyAndHow: 'Literally "if I do what, is it good?" どこへ行けばいいですか means "Where should I go?"',
            audioText: 'どこへ行けばいいですか'
          },
          {
            id: 'ch304-4',
            japanese: 'それなら',
            romaji: 'sore nara',
            english: 'if that is the case / then...',
            whyAndHow: 'Picks up the whole situation the other person just explained. Super handy in conversation!',
            audioText: 'それなら'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Planning a Weekend Trip to Hakone',
        setting: 'Mina and Tom are deciding how to travel to Hakone this Saturday.',
        lines: [
          {
            speaker: 'Tom',
            japanese: '週末、箱根に行きたいんですが、どうやって行けばいいですか。',
            romaji: 'Shuumatsu, Hakone ni ikitai n desu ga, dou yatte ikeba ii desu ka.',
            english: 'I want to go to Hakone this weekend—how should I go?'
          },
          {
            speaker: 'Mina',
            japanese: '箱根に行くなら、新宿からロマンスカーに乗ると便利ですよ。',
            romaji: 'Hakone ni iku nara, Shinjuku kara Romansukaa ni noru to benri desu yo.',
            english: 'If you are going to Hakone, taking the Romancecar from Shinjuku is convenient.'
          },
          {
            speaker: 'Tom',
            japanese: 'そうですか。天気がよければ、富士山も見えますか。',
            romaji: 'Sou desu ka. Tenki ga yokereba, Fujisan mo miemasu ka.',
            english: 'I see. If the weather is good, can you see Mount Fuji too?'
          },
          {
            speaker: 'Mina',
            japanese: 'ええ！でも、もし雨が降ったら、美術館に行くのがおすすめです。',
            romaji: 'Ee! Demo, moshi ame ga futtara, bijutsukan ni iku no ga osusume desu.',
            english: 'Yes! However, if it rains, going to the art museum is recommended.'
          },
          {
            speaker: 'Tom',
            japanese: 'なるほど。駅に着いたら、まず案内所に行ってみます！',
            romaji: 'Naruhodo. Eki ni tsuitara, mazu annaijo ni itte mimasu!',
            english: 'Got it. Once I arrive at the station, I will try going to the information desk first!'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Pick the Best Conditional',
        instructions: 'Choose と, ば, たら, or なら based on the meaning and grammar rules.',
        exercises: [
          {
            prompt: 'Giving directions: "If you turn right at that corner, there is a post office."',
            sentenceWithBlank: 'あの角を右に＿＿＿、郵便局があります。',
            options: ['曲がると', '曲がるなら', '曲がれば', '曲がったら'],
            answer: '曲がると',
            explanation: 'Directions that always lead to a fixed landmark use the automatic と conditional (曲がると).'
          },
          {
            prompt: 'Making a request: "When you finish eating, please wash the dishes."',
            sentenceWithBlank: '食べ＿＿＿、お皿を洗ってください。',
            options: ['終わると', '終わったら', '終わるなら', '終われば'],
            answer: '終わったら',
            explanation: 'Requests (〜てください) cannot follow と or action-verb ば. Use 終わったら!'
          },
          {
            prompt: 'Responding to a friend who says "I want to buy a new laptop."',
            sentenceWithBlank: 'パソコンを買う＿＿＿、秋葉原が安いですよ。',
            options: ['と', 'なら', 'たら', 'れば'],
            answer: 'なら',
            explanation: 'You are giving advice about their stated plan BEFORE they buy it, so なら is the perfect fit.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build Conditional Sentences',
        instructions: 'Arrange the tiles to form a natural sentence.',
        exercises: [
          {
            englishPrompt: 'If I have time, I want to go to a hot spring.',
            tiles: ['温泉に', '時間が', '行きたいです。', 'あったら、'],
            correctSentence: '時間があったら、温泉に行きたいです。',
            romaji: 'Jikan ga attara, onsen ni ikitai desu.',
            explanation: 'Condition first (時間があったら、), then wish (温泉に行きたいです).'
          },
          {
            englishPrompt: 'What time should I come tomorrow?',
            tiles: ['いいですか。', '何時に', '明日、', '来れば'],
            correctSentence: '明日、何時に来ればいいですか。',
            romaji: 'Ashita, nanji ni kureba ii desu ka.',
            explanation: '〜ばいいですか asks for advice or instructions: 来ればいいですか.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Why is 冬になると、コートを着てください unnatural?',
        audioText: '冬になったら、コートを着てください',
        options: [
          { label: 'と cannot be followed by a command or request like 〜てください', sublabel: 'Use たら instead: 冬になったら', isCorrect: true },
          { label: '冬 cannot take に', sublabel: '冬になる is completely fine', isCorrect: false },
          { label: 'コート takes が instead of を', sublabel: 'コートを着る takes を', isCorrect: false }
        ],
        gentleTip: 'Whenever the second half is a request, invitation, or wish, reach for たら instead of と!'
      },
      {
        prompt: 'Which conditional is best for giving advice about a friend\'s upcoming trip to Osaka?',
        audioText: '大阪に行くなら、たこ焼きを食べてみて',
        options: [
          { label: '大阪に行くなら', sublabel: 'Picks up their plan before they go', isCorrect: true },
          { label: '大阪に行くと', sublabel: 'Sounds like an automatic machine rule', isCorrect: false },
          { label: '大阪に行ってば', sublabel: 'Incorrect conjugation (would be 行けば)', isCorrect: false }
        ],
        gentleTip: 'なら means "If it is [X] you are talking about/planning to do..."'
      },
      {
        prompt: 'What does どうすればいいですか mean?',
        audioText: 'どうすればいいですか',
        options: [
          { label: 'What should I do?', sublabel: 'Asking for advice using ばいいですか', isCorrect: true },
          { label: 'How did you do it?', sublabel: 'Past question', isCorrect: false },
          { label: 'If you do it, I am fine.', sublabel: 'Statement, not question', isCorrect: false }
        ],
        gentleTip: 'どうすればいいですか (from する → すれば) is an essential everyday phrase for asking "What should I do?"'
      }
    ]
  },
  {
    id: 'vol3-ch305',
    partNumber: 3,
    partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan (Chapters 41–60)',
    chapterNumber: 305,
    title: 'Deep Dive: Transitivity Pairs & Why Japanese Separates Action from Result',
    subtitle: 'Why "I opened the door" and "The door opened" use two different verbs—and how to keep them straight.',
    tag: 'Verbs',
    pages: [
      {
        kind: 'concept',
        heading: 'Action vs. Result: Two Cameras on the Same Scene',
        body: [
          'In English, we are wonderfully lazy with verbs like "open," "close," "break," and "begin." You can say "I opened the door" AND "The door opened" using the exact same verb "open." You can say "I started the class" AND "The class started."',
          'Japanese, however, separates those two ideas into two different verbs—a pair called Transitive (他動詞, tadoushi) and Intransitive (自動詞, jidoushi). A transitive verb puts the camera on a HUMAN (or agent) doing an action to an object, using the particle を: 私がドアを開けました ("I opened the door").',
          'An intransitive verb zooms the human completely out of the frame and puts the camera on the OBJECT itself changing state, using the particle が: ドアが開きました ("The door opened"). Notice there is no を! Nobody is being blamed or credited; we are just reporting what happened to the door.',
          'Why does Japanese care so much about this split? Because Japanese culture loves describing situations objectively and smoothly without unnecessarily pointing fingers. If a cup falls and breaks, saying コップが割れました ("The cup broke") describes the event calmly, whereas コップを割りました ("I broke the cup") admits responsibility.',
          'Even better: once you know both verbs in a pair, you unlock the secret of describing states! Pairing an intransitive verb with ている (ドアが開いている) means "the door is open" right now as a natural state. Pairing a transitive verb with てある (ドアが開けてある) means "someone opened the door on purpose (for a reason), and it is open now."'
        ],
        comparison: {
          leftLabel: 'Transitive (Person + を + Action)',
          leftText: '田中さんが電気をつけました。(Tanaka turned on the light.)',
          rightLabel: 'Intransitive (Object + が + State Change)',
          rightText: '電気がつきました。(The light came on.)'
        },
        takeaway: 'Transitive verbs take を (someone does it); intransitive verbs take が (it happens/is in that state).'
      },
      {
        kind: 'items',
        heading: 'The Top 8 Transitivity Pairs (With Easy Sound Clues)',
        intro: 'You do not have to guess randomly! Look for recurring sound patterns: -aru is almost always intransitive, while -eru is often transitive (though there are famous exceptions like 開く/開ける!).',
        itemType: 'vocab',
        items: [
          {
            id: 'ch305-1',
            japanese: '開ける (を) / 開く (が)',
            romaji: 'akeru / aku',
            english: 'to open something / to open (by itself)',
            whyAndHow: '窓を開ける (open the window) vs. ドアが開く (the door opens). Store hours use 開く: 店は9時に開きます.',
            audioText: '開ける、開く'
          },
          {
            id: 'ch305-2',
            japanese: '閉める (を) / 閉まる (が)',
            romaji: 'shimeru / shimaru',
            english: 'to close something / to close (by itself)',
            whyAndHow: '-aru = intransitive! 電車のドアが閉まります ("The train doors are closing") is heard on every train in Japan.',
            audioText: '閉める、閉まる'
          },
          {
            id: 'ch305-3',
            japanese: 'つける (を) / つく (が)',
            romaji: 'tsukeru / tsuku',
            english: 'to turn on / to come on',
            whyAndHow: '電気をつける (turn on the light) vs. 電気がつく (the light turns on).',
            audioText: 'つける、つく'
          },
          {
            id: 'ch305-4',
            japanese: '消す (を) / 消える (が)',
            romaji: 'kesu / kieru',
            english: 'to turn off / to go out, disappear',
            whyAndHow: '-su = ALWAYS transitive! エアコンを消す (turn off AC) vs. 火が消える (the fire goes out).',
            audioText: '消す、消える'
          },
          {
            id: 'ch305-5',
            japanese: '始める (を) / 始まる (が)',
            romaji: 'hajimeru / hajimaru',
            english: 'to start something / to begin',
            whyAndHow: '会議を始める (start the meeting) vs. 会議が始まる (the meeting begins). Again, -aru is intransitive!',
            audioText: '始める、始まる'
          },
          {
            id: 'ch305-6',
            japanese: '止める (を) / 止まる (が)',
            romaji: 'tomeru / tomaru',
            english: 'to stop something / to come to a stop',
            whyAndHow: '車を止める (park/stop the car) vs. 電車が止まる (the train stops).',
            audioText: '止める、止まる'
          },
          {
            id: 'ch305-7',
            japanese: '落とす (を) / 落ちる (が)',
            romaji: 'otosu / ochiru',
            english: 'to drop something / to fall',
            whyAndHow: '-su = transitive! さいふを落とす (drop one\'s wallet) vs. 葉が落ちる (leaves fall).',
            audioText: '落とす、落ちる'
          },
          {
            id: 'ch305-8',
            japanese: 'こわす (を) / こわれる (が)',
            romaji: 'kowasu / kowareru',
            english: 'to break something / to break down',
            whyAndHow: '-su = transitive! パソコンをこわす (break a PC) vs. パソコンがこわれる (the PC breaks down).',
            audioText: 'こわす、こわれる'
          }
        ]
      },
      {
        kind: 'concept',
        heading: 'The Magic of 〜ている with Intransitive Verbs',
        body: [
          'Let us clear up one of the biggest "aha!" moments in Japanese grammar. Earlier, you learned that ている means an ongoing action, like 食べている ("is eating") or 走っている ("is running"). So naturally, students assume ドアが開いている means "the door is in the middle of opening right now."',
          'Surprise! For instant-change intransitive verbs (like 開く, 閉まる, つく, 消える, こわれる), the action happens in a split second. So ている does NOT mean "in the middle of happening"—it means "it happened, and the RESULT is still sitting right there in front of you!"',
          'That is why ドアが開いている means "The door is open." 電気がついている means "The light is on." パソコンがこわれている means "The computer is broken." Your brain is simply looking at the current state of the object.',
          'What if you walk into a room and notice the window is open, and you want to say "Someone opened the window (probably for fresh air)"? Then you switch to the transitive verb + てある: 窓が開けてある. Notice that even with てある, the object takes が (窓が開けてある) because we are describing the prepared state!',
          'Here is a quick cheat sheet: look at the room around you right now. Is the light on? 電気がついています. Is the door closed? ドアが閉まっています. Did you turn the AC off? エアコンを消しました. Three sentences, zero confusion!'
        ],
        comparison: {
          leftLabel: 'Resulting State (Intransitive + ている)',
          leftText: '窓が開いています。(The window is open—just stating a fact.)',
          rightLabel: 'Prepared State (Transitive + てある)',
          rightText: '窓が開けてあります。(Someone opened the window on purpose.)'
        },
        takeaway: 'Intransitive verb + ている describes a current state ("is open," "is on," "is broken"), not an ongoing motion!'
      },
      {
        kind: 'builder',
        heading: 'Switching Between Action and State',
        formula: '[Subject] が [Object] を [Transitive]  ↔  [Object] が [Intransitive + ている]',
        formulaMeaning: 'Someone does X to Y  ↔  Y is in the state of X',
        whyItWorks: 'Always check the particle first: if you see を, reach for the transitive verb; if the object has が, reach for the intransitive verb.',
        examples: [
          {
            japanese: '風でドアが閉まりました。',
            romaji: 'Kaze de doa ga shimarimashita.',
            english: 'The door closed because of the wind.',
            breakdown: 'ドアが + 閉まりました (intransitive: no human closed it)'
          },
          {
            japanese: 'すみません、ドアを閉めてください。',
            romaji: 'Sumimasen, doa o shimete kudasai.',
            english: 'Excuse me, please close the door.',
            breakdown: 'ドアを + 閉めて (transitive: asking a human to do it)'
          },
          {
            japanese: 'あっ、電気が消えていますよ。',
            romaji: 'A, denki ga kiete imasu yo.',
            english: 'Oh, the light is off!',
            breakdown: '電気が + 消えています (intransitive + ている = current state)'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Arriving at the Meeting Room',
        setting: 'Ken and Lisa arrive at Conference Room B ten minutes before a client meeting.',
        lines: [
          {
            speaker: 'Lisa',
            japanese: 'あれ、もう会議室の電気がついていますね。',
            romaji: 'Are, mou kaigishitsu no denki ga tsuite imasu ne.',
            english: 'Huh, the conference room light is already on.'
          },
          {
            speaker: 'Ken',
            japanese: '本当だ。だれかがもうエアコンもつけてくれましたね。',
            romaji: 'Hontou da. Dareka ga mou eakon mo tsukete kuremashita ne.',
            english: 'You are right. Someone already turned on the AC for us too.'
          },
          {
            speaker: 'Lisa',
            japanese: 'あ、でも、後ろの窓が開いていますよ。ちょっと寒いから閉めましょうか。',
            romaji: 'A, demo, ushiro no mado ga aite imasu yo. Chotto samui kara shimemashou ka.',
            english: 'Oh, but the back window is open. Since it is a little cold, shall I close it?'
          },
          {
            speaker: 'Ken',
            japanese: 'お願いします。あ、プロジェクターがこわれているみたいですよ！',
            romaji: 'Onegai shimasu. A, purojekutaa ga kowarete iru mitai desu yo!',
            english: 'Please do. Oh, it looks like the projector is broken!'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Transitive or Intransitive?',
        instructions: 'Look closely at the particle (を vs. が) and choose the matching verb.',
        exercises: [
          {
            prompt: 'Say: "The train stopped at Tokyo Station."',
            sentenceWithBlank: '電車が東京駅に＿＿＿。',
            options: ['止めました', '止まりました', '止めます', '止めています'],
            answer: '止まりました',
            explanation: '電車が uses が, so we need the intransitive verb 止まりました.'
          },
          {
            prompt: 'Say: "Please turn off the TV before sleeping."',
            sentenceWithBlank: '寝る前にテレビを＿＿＿ください。',
            options: ['消えて', '消して', '消されて', '消えていて'],
            answer: '消して',
            explanation: 'テレビを uses を and you are asking a person to act, so use transitive 消して (from 消す).'
          },
          {
            prompt: 'Say: "My wallet is missing / I dropped my wallet!" (Focus on your action)',
            sentenceWithBlank: '駅でさいふを＿＿＿しまいました。',
            options: ['落ちて', '落として', '落ちられて', '落とされて'],
            answer: '落として',
            explanation: 'さいふを uses を, so use the transitive verb 落とす → 落として.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build Action & State Sentences',
        instructions: 'Arrange the tiles to describe the scene accurately.',
        exercises: [
          {
            englishPrompt: 'The convenience store is open 24 hours.',
            tiles: ['24時間', 'このコンビニは', '開いています。'],
            correctSentence: 'このコンビニは24時間開いています。',
            romaji: 'Kono konbini wa nijuuyojikan aite imasu.',
            explanation: '開いています (intransitive 開く + ている) describes the state of being open.'
          },
          {
            englishPrompt: 'I forgot to turn off the kitchen light.',
            tiles: ['電気を', '台所の', '消すのを', '忘れました。'],
            correctSentence: '台所の電気を消すのを忘れました。',
            romaji: 'Daidokoro no denki o kesu no o wasuremashita.',
            explanation: '台所の電気を + 消すのを (transitive action nominalized) + 忘れました.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which sentence means "The window is open"?',
        audioText: '窓が開いています',
        options: [
          { label: '窓が開いています。', sublabel: 'Intransitive 開く + ている = current state', isCorrect: true },
          { label: '窓を開けています。', sublabel: 'Means someone is actively opening it', isCorrect: false },
          { label: '窓が開きます。', sublabel: 'Means "will open" or "opens habitually"', isCorrect: false }
        ],
        gentleTip: 'Instant-change intransitive verbs + ている always describe the resulting state!'
      },
      {
        prompt: 'Which verb ending is a dead giveaway that the verb is TRANSITIVE (takes を)?',
        audioText: '消す、落とす、こわす',
        options: [
          { label: '-su (like 消す, 落とす, こわす)', sublabel: 'Always transitive!', isCorrect: true },
          { label: '-aru (like 始まる, 閉まる, 止まる)', sublabel: 'Almost always intransitive', isCorrect: false },
          { label: '-ieru (like 消える)', sublabel: 'Intransitive', isCorrect: false }
        ],
        gentleTip: 'Verbs ending in -su (消す, 落とす, 直す, 出す) are transitive; verbs ending in -aru (始まる, 閉まる, 止まる) are intransitive!'
      },
      {
        prompt: 'What does スマホがこわれています mean?',
        audioText: 'スマホがこわれています',
        options: [
          { label: 'The smartphone is broken.', sublabel: 'Describes its current broken state', isCorrect: true },
          { label: 'Someone is breaking the smartphone right now.', sublabel: 'That would be スマホをこわしています', isCorrect: false },
          { label: 'I will break the smartphone.', sublabel: 'Future transitive action', isCorrect: false }
        ],
        gentleTip: 'が + こわれている = "is broken."'
      }
    ]
  },
  {
    id: 'vol3-ch306',
    partNumber: 3,
    partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan (Chapters 41–60)',
    chapterNumber: 306,
    title: 'Deep Dive: Passive Voice (Direct Passive vs. Indirect "Suffering" Passive)',
    subtitle: 'Not just "was praised"—how Japanese uses the passive voice to say "I got rained on!" or "Someone ate my cake!"',
    tag: 'Verbs',
    pages: [
      {
        kind: 'concept',
        heading: 'Two Flavors of Passive: Direct vs. Indirect ("Suffering")',
        body: [
          'In English, the passive voice is straightforward: "The teacher praised Ken" flips around to "Ken was praised by the teacher." Japanese has this exact same Direct Passive too: けんさんは先生にほめられました. Notice the particle に (ni) marks the doer ("by the teacher").',
          'However, Japanese also has a second, uniquely expressive passive called the Indirect Passive—often nicknamed the "Suffering Passive" (めいわくの受け身). In English, you CANNOT say "I was rained by the rain" or "I was cried by a baby" or "I was eaten my cake by my brother." That sounds completely broken in English!',
          'In Japanese, you CAN—and people say it every single day! Whenever someone (or even the weather!) does something that annoys, troubles, or inconveniences you, Japanese flips the sentence so YOU become the topic (私は), and the verb turns passive: 私は雨に降られました ("I got rained on!").',
          'Look at how logical it is: 弟が私のケーキを食べました ("My little brother ate my cake") is just a neutral fact. When you switch to the suffering passive—私は弟にケーキを食べられました ("I had my cake eaten by my brother!")—every Japanese listener immediately feels your heartbreak and annoyance without you even needing to say "and I am mad!"',
          'Even intransitive verbs like "die," "cry," or "come" can become passive in Japanese! 隣の席の赤ちゃんに泣かれました means "A baby cried next to me (and I could not sleep)." 忙しいときに友達に来られました means "A friend dropped by when I was busy (and threw off my schedule)." It is the ultimate empathy-inviting grammar!'
        ],
        comparison: {
          leftLabel: 'Direct Passive (Neutral / Positive)',
          leftText: '私は先生にほめられました。(I was praised by the teacher.)',
          rightLabel: 'Indirect / Suffering Passive (Annoyed)',
          rightText: '私は弟にケーキを食べられました。(My brother ate my cake on me!)'
        },
        takeaway: 'Direct passive flips an action onto the receiver. Indirect "suffering" passive puts YOU as the topic to show you were inconvenienced!'
      },
      {
        kind: 'builder',
        heading: 'How to Form Passive Verbs',
        formula: 'Godan: u → a + れる | Ichidan: る → られる | する → される | くる → こられる',
        formulaMeaning: 'Was [verbed] by ~ / Suffered someone doing ~',
        whyItWorks: 'Notice that for Ichidan verbs (食べる → 食べられる) and 来る (こられる), the passive form looks identical to the Potential form! Context and the particle に ("by someone") always tell you which one it is.',
        examples: [
          {
            japanese: '満員電車で足をふまれました。',
            romaji: 'Man\'in densha de ashi o fumaremashita.',
            english: 'I got my foot stepped on in the packed train.',
            breakdown: 'ふむ (step on) → ふまれる → ふまれました (suffering passive)'
          },
          {
            japanese: '母に日記を読まれました。',
            romaji: 'Haha ni nikki o yomaremashita.',
            english: 'My mother read my diary (and I am upset)!',
            breakdown: '母に (by mom) + 日記を + 読まれました'
          },
          {
            japanese: 'この小説は世界中で読まれています。',
            romaji: 'Kono shousetsu wa sekaijuu de yomarete imasu.',
            english: 'This novel is read all around the world.',
            breakdown: '読む → 読まれる + ている (ongoing general passive)'
          },
          {
            japanese: '会議は来週に延期されました。',
            romaji: 'Kaigi wa raishuu ni enki saremashita.',
            english: 'The meeting was postponed to next week.',
            breakdown: '延期する → 延期される → 延期されました'
          }
        ]
      },
      {
        kind: 'concept',
        heading: 'Inanimate Passives & When to Use によって Instead of に',
        body: [
          'Traditionally, Japanese preferred people as the subject of passive sentences ("I was praised," "She was invited"). Over the last century, however, impersonal passive sentences about things—like buildings, books, inventions, and rules—have become super common in news, museums, and signs.',
          'For example: この建物は100年前に建てられました ("This building was built 100 years ago") or ここでタバコをすってはいけないと決められています ("It is decided that you must not smoke here"). Notice you do not even need to mention who built it or who decided it.',
          'What if you DO want to mention the creator, author, or discoverer of an object—like "This novel was written by Natsume Soseki" or "The telephone was invented by Bell"? In that specific case, Japanese prefers によって (ni yotte, "by means of / by") instead of plain に!',
          'Why? Because この本は夏目漱石に書かれました sounds a tiny bit like the book had feelings and was "written on" by Soseki. Using によって sounds crisp, objective, and encyclopedic: この本は夏目漱石によって書かれました ("This book was written by Natsume Soseki").',
          'So remember this neat rule of thumb: when a person is affected by an action, mark the doer with に (先生にほめられた). When a famous work, invention, or building is created by someone, mark the creator with によって!'
        ],
        comparison: {
          leftLabel: 'Person Affected (Doer + に)',
          leftText: '犬に手をかまれました。(My hand was bitten by a dog.)',
          rightLabel: 'Creation / Invention (Creator + によって)',
          rightText: 'この絵は有名な画家によってかかれました。(This painting was painted by a famous artist.)'
        },
        takeaway: 'Use に for the doer in personal passive sentences, and によって for creators/inventors of works, buildings, and discoveries.'
      },
      {
        kind: 'culture',
        heading: 'Why Japanese Uses Passive for Soft Storytelling',
        tipTitle: 'Expressing frustration without sounding aggressive',
        body: [
          'If someone steps on your foot on a Tokyo train, yelling "You stepped on my foot!" feels confrontational. Even when telling a friend later, saying "Someone stepped on my foot" in the active voice feels blunt.',
          'By using the suffering passive—あ、さっき電車で足をふまれちゃって… ("Oh, I ended up getting my foot stepped on in the train earlier...")—you focus on your own unfortunate experience rather than attacking the other person. Listeners immediately respond with ええっ、大丈夫？ ("Oh no, are you okay?").'
        ],
        commonMistake: {
          wrong: '雨が私を降りました。(Literally "Rain fell me" — impossible!)',
          right: '私は雨に降られました。(I got rained on!)',
          why: 'Weather verbs like 降る (fall) are intransitive, so they use the suffering passive 降られました with 雨に.'
        }
      },
      {
        kind: 'dialogue',
        heading: 'A Terrible Morning Commute',
        setting: 'Daniel arrives at the office looking soggy and exhausted; his coworker Ami checks on him.',
        lines: [
          {
            speaker: 'Ami',
            japanese: 'ダニエルさん、どうしたんですか。びしょぬれですよ！',
            romaji: 'Danieru-san, dou shita n desu ka. Bishonure desu yo!',
            english: 'Daniel, what happened? You are soaking wet!'
          },
          {
            speaker: 'Daniel',
            japanese: '聞いてくださいよ。かさを持ってこなかったら、駅で急に雨に降られたんです。',
            romaji: 'Kiite kudasai yo. Kasa o motte konakattara, eki de kyuu ni ame ni furareta n desu.',
            english: 'Listen to this. Since I did not bring an umbrella, I suddenly got rained on at the station.'
          },
          {
            speaker: 'Ami',
            japanese: 'それは大変でしたね。',
            romaji: 'Sore wa taihen deshita ne.',
            english: 'That must have been rough.'
          },
          {
            speaker: 'Daniel',
            japanese: 'それだけじゃないんです。電車の中で足をふまれるし、遅刻して課長にしかられるし…。',
            romaji: 'Sore dake ja nai n desu. Densha no naka de ashi o fumareru shi, chikoku shite kachou ni shikarareru shi...',
            english: 'That is not all. My foot got stepped on in the train, and I was late so I got scolded by the section chief...'
          },
          {
            speaker: 'Ami',
            japanese: 'わあ、今日はついてないですね。熱いお茶でも入れましょうか。',
            romaji: 'Waa, kyou wa tsuite nai desu ne. Atsui ocha demo iremashou ka.',
            english: 'Whoa, today is just not your lucky day. Shall I make you some hot tea?'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice Direct & Suffering Passives',
        instructions: 'Choose the correct passive form or particle.',
        exercises: [
          {
            prompt: 'Say: "I was invited to my friend\'s wedding."',
            sentenceWithBlank: '友達の結婚式に＿＿＿。',
            options: ['しょうたいしました', 'しょうたいされました', 'しょうたいさせました', 'しょうたいできました'],
            answer: 'しょうたいされました',
            explanation: 'する becomes される in the passive voice: しょうたいされました ("was invited").'
          },
          {
            prompt: 'Say: "The mosquito bit me!" (Suffering passive: I got bitten by a mosquito)',
            sentenceWithBlank: 'きのうの夜、か＿＿＿さされました。',
            options: ['が', 'を', 'に', 'で'],
            answer: 'に',
            explanation: 'In a passive sentence, the doer (the mosquito, か) is marked with に.'
          },
          {
            prompt: 'Say: "This temple was built by a famous monk."',
            sentenceWithBlank: 'このお寺は有名なおぼうさん＿＿＿建てられました。',
            options: ['に', 'によって', 'を', 'から'],
            answer: 'によって',
            explanation: 'For creators or builders of historic works and buildings, によって is the most natural choice.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build Passive Sentences',
        instructions: 'Put the tiles in order to form a natural passive sentence.',
        exercises: [
          {
            englishPrompt: 'I was praised by my boss.',
            tiles: ['上司に', 'ほめられました。', '私は'],
            correctSentence: '私は上司にほめられました。',
            romaji: 'Watashi wa joushi ni homeraremashita.',
            explanation: 'Receiver (私は) + doer (上司に) + passive verb (ほめられました).'
          },
          {
            englishPrompt: 'My wallet was stolen on the bus.',
            tiles: ['さいふを', 'ぬすまれました。', 'バスの中で'],
            correctSentence: 'バスの中でさいふをぬすまれました。',
            romaji: 'Basu no naka de saifu o nusumaremashita.',
            explanation: 'Location (バスの中で) + object (さいふを) + suffering passive (ぬすまれました).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What does 私は雨に降られました mean?',
        audioText: '私は雨に降られました',
        options: [
          { label: 'I got caught in the rain / rained on.', sublabel: 'Classic suffering passive', isCorrect: true },
          { label: 'I made it rain.', sublabel: 'That would be causative', isCorrect: false },
          { label: 'It rained gently.', sublabel: 'No passive needed for neutral weather', isCorrect: false }
        ],
        gentleTip: 'Whenever rain ruins your plans or soaks you, Japanese says 雨に降られました!'
      },
      {
        prompt: 'What is the passive form of 食べる (to eat)?',
        audioText: '食べられる',
        options: [
          { label: '食べられる', sublabel: 'Same form as potential, meaning "to be eaten"', isCorrect: true },
          { label: '食べれる', sublabel: 'Casual potential only, not passive', isCorrect: false },
          { label: '食べされる', sublabel: 'That is causative ("make someone eat")', isCorrect: false }
        ],
        gentleTip: 'For Ichidan verbs, drop る and add られる to make the passive!'
      },
      {
        prompt: 'In the sentence 猫に魚を食べられました, who ate the fish?',
        audioText: '猫に魚を食べられました',
        options: [
          { label: 'The cat (猫)', sublabel: 'に marks the doer in a passive sentence', isCorrect: true },
          { label: 'The speaker', sublabel: 'The speaker is the frustrated owner', isCorrect: false },
          { label: 'The fish', sublabel: 'The fish was eaten', isCorrect: false }
        ],
        gentleTip: 'Look for に right before a passive verb—that noun is the doer!'
      }
    ]
  },
  {
    id: 'vol3-ch307',
    partNumber: 3,
    partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan (Chapters 41–60)',
    chapterNumber: 307,
    title: 'Deep Dive: Causative & Causative-Passive ("Make", "Let" & "Was Forced To")',
    subtitle: 'One Japanese form does BOTH "make someone do" and "let someone do"—plus how to say "I was forced to eat carrots!"',
    tag: 'Verbs',
    pages: [
      {
        kind: 'concept',
        heading: 'One Causative Form, Two Meanings: "Make" AND "Let"',
        body: [
          'In English, "make someone do something" (forcing) and "let someone do something" (allowing) feel like complete opposites. Yet in Japanese, BOTH meanings use the exact same verb ending: the Causative Form (〜せる / 〜させる)!',
          'How can one verb form mean both "I made my child eat vegetables" and "I let my child play outside"? Because the core meaning of Japanese causative is simply "to cause or allow another person\'s action to happen." Context—and sometimes a tiny particle clue—tells your listener whether it is strict forcing or warm permission.',
          'Let us look at the particle clue first! When the verb is INTRANSITIVE (has no を object, like 行く "go," 帰る "go home," or 笑う "laugh"), you can mark the person with either を or に. When you force someone against their will, speakers lean toward を (部下を出張に行かせた, "I made my subordinate go on a business trip"). When you kindly let someone do what they already want, speakers lean toward に (子どもを好きな大学に行かせた, "I let my child go to the university they wanted").',
          'When the verb is TRANSITIVE (already has an を object, like 野菜を食べる "eat vegetables"), Japanese has a strict rule: you cannot use を twice in the same simple clause! So the person you are making or letting act MUST be marked with に: 母は子どもに野菜を食べさせました ("The mother made the child eat vegetables").',
          'Even better: if you want to make the "LET / allow" meaning 100% crystal clear so nobody thinks you are being bossy, just attach てあげる or てくれる to the causative verb! 子どもにゲームをさせてあげました clearly means "I kindly let my child play video games."'
        ],
        comparison: {
          leftLabel: '"Make" (Forcing / Directing)',
          leftText: '先生は学生に漢字を書かせました。(The teacher made the students write kanji.)',
          rightLabel: '"Let" (Allowing Kindly with てあげる)',
          rightText: '母は私に留学させてくれました。(My mother kindly let me study abroad.)'
        },
        takeaway: 'Causative (〜せる/させる) covers both "make" and "let." Use に for the person when there is already an を object, and add てあげる/てくれる for clear "let."'
      },
      {
        kind: 'builder',
        heading: 'Conjugating Causative & Short Causative-Passive',
        formula: 'Causative: Godan u→a+せる | Ichidan る→させる | する→させる | くる→こさせる',
        formulaMeaning: 'Make / Let someone do [verb]',
        whyItWorks: 'To build Causative-Passive ("was made to do"), take the causative and make it passive: 〜させられる! For most Godan verbs (except those ending in す), Japanese speakers love the snappy short version 〜される (e.g., 書かされる, 待たされる).',
        examples: [
          {
            japanese: '部長は私にレポートを書かせました。',
            romaji: 'Buchou wa watashi ni repooto o kakasemashita.',
            english: 'The manager made me write a report.',
            breakdown: '書く → 書かせる (causative) → 書かせました'
          },
          {
            japanese: '子どもに好きなものを食べさせました。',
            romaji: 'Kodomo ni suki na mono o tabesasemashita.',
            english: 'I let the child eat what they liked.',
            breakdown: '食べる → 食べさせる (causative)'
          },
          {
            japanese: '子どものころ、毎日ピアノを弾かされました。',
            romaji: 'Kodomo no koro, mainichi piano o hikasaremashita.',
            english: 'When I was a child, I was made to practice piano every day.',
            breakdown: '弾く → 弾かせられる → short form 弾かされる (causative-passive)'
          },
          {
            japanese: '病院で一時間も待たされました。',
            romaji: 'Byouin de ichijikan mo matasaremashita.',
            english: 'I was made to wait for a whole hour at the hospital.',
            breakdown: '待つ → 待たせられる → short form 待たされる'
          }
        ]
      },
      {
        kind: 'concept',
        heading: 'Causative-Passive ("Was Forced To") & Polite "Please Let Me"',
        body: [
          'Now flip the camera! What if YOU were the one forced to do something you did not really want to do—like working overtime, singing karaoke at a company party, or eating your least favorite vegetable as a kid? That is when you combine Causative + Passive into the Causative-Passive: 〜させられる (or short Godan 〜される).',
          'Notice how natural the grammar is: [I] は [Boss/Parent] に [Action] させられました. For example: 先輩にお酒を飲まされました ("My senior made me drink alcohol") or 先生に黒板に書かされました ("The teacher made me write on the blackboard"). Just like the suffering passive, it carries a clear feeling of "ugh, I had no choice!"',
          'Remember the shortcut for Godan verbs: instead of saying the tongue-twister 読ませられる or 待たせられる, almost everyone in modern Japan shortens it to 読まされる and 待たされる! The only Godan exception is verbs ending in す (like 話す): because 話される already means regular passive ("be spoken"), you keep the full form 話させられる ("was made to speak").',
          'Now let us look at the brightest, happiest use of the causative: asking permission for YOURSELF! Whenever you want to say "Please let me do this!" or "Allow me to take a day off," combine the Causative with てください: 〜させてください ("Please let me ~").',
          'For example, ちょっと考えさせてください means "Please let me think about it for a moment." すみませんが、先に帰らせてください means "Excuse me, please let me go home early." Pairing Causative with てください or ていただけますか is one of the most polite, professional phrases in all of Japanese!'
        ],
        comparison: {
          leftLabel: 'Reluctant Obligation (Causative-Passive)',
          leftText: '先週は毎日残業させられました。(Last week I was made to work overtime every day.)',
          rightLabel: 'Polite Self-Permission (Causative + てください)',
          rightText: '私にもやってみさせてください。(Please let me try doing it too!)'
        },
        takeaway: 'Use Causative-Passive (〜させられる / 〜される) for "was forced to." Use Causative + てください (〜させてください) for "please let me!"'
      },
      {
        kind: 'culture',
        heading: 'Workplace Gold: させていただけますか',
        tipTitle: 'The ultimate polite way to volunteer or ask permission at work',
        body: [
          'In a Japanese office or customer service setting, saying "I want to do this" (したいです) can sound a little too self-focused. Instead, professionals frame their desire as politely asking permission: 「〜させていただけますか」 ("Could I humbly receive your permission to let me ~?").',
          'For instance, if you want to take charge of a presentation or take a short break, saying 「私に発表させていただけますか」 ("May I be allowed to present?") sounds remarkably humble, team-oriented, and respectful.'
        ],
        commonMistake: {
          wrong: '明日、休ませてくださいませんか？ (Fine with friends, slightly direct for a boss)',
          right: '明日、お休みさせていただけますか。(Ultra-polite and respectful)',
          why: 'Combining causative with いただけますか shows deep respect for the listener\'s authority.'
        }
      },
      {
        kind: 'dialogue',
        heading: 'Volunteering for the Project & Childhood Memories',
        setting: 'Ren asks his team leader Ms. Takahashi if he can lead next week\'s demo, then shares a funny memory.',
        lines: [
          {
            speaker: 'Ren',
            japanese: '高橋さん、来週のプレゼン、私に担当させていただけませんか。',
            romaji: 'Takahashi-san, raishuu no purezen, watashi ni tantou sasete itadakemasen ka.',
            english: 'Ms. Takahashi, could you please let me be in charge of next week\'s presentation?'
          },
          {
            speaker: 'Takahashi',
            japanese: 'おお、いいね！れんくん、緊張しないの？',
            romaji: 'Oo, ii ne! Ren-kun, kinchou shinai no?',
            english: 'Oh, great! Ren, won\'t you get nervous?'
          },
          {
            speaker: 'Ren',
            japanese: '実は子どものころ、母に毎週スピーチを練習させられたんです。だから大丈夫です！',
            romaji: 'Jitsu wa kodomo no koro, haha ni maishuu supiichi o renshuu saserareta n desu. Dakara daijoubu desu!',
            english: 'Actually, when I was a child, my mother made me practice speeches every week. So I am fine!'
          },
          {
            speaker: 'Takahashi',
            japanese: 'あはは、お母さんに感謝だね！じゃあ、まずは準備をさせてあげるから、がんばってね。',
            romaji: 'Ahaha, okaasan ni kansha da ne! Jaa, mazu wa junbi o sasete ageru kara, ganbatte ne.',
            english: 'Haha, you owe your mom thanks! Well then, I will let you prepare first, so do your best!'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Make, Let, or Forced To?',
        instructions: 'Choose the form that fits the exact meaning of the prompt.',
        exercises: [
          {
            prompt: 'Polite request: "Please let me introduce myself."',
            sentenceWithBlank: '自己紹介を＿＿＿ください。',
            options: ['させて', 'されて', 'させられて', 'できて'],
            answer: 'させて',
            explanation: 'する becomes させる in causative; "please let me" = させてください.'
          },
          {
            prompt: 'Complaining: "My boss made me work on Sunday!"',
            sentenceWithBlank: '日曜日に上司に仕事を＿＿＿。',
            options: ['させました', 'させられました', 'されました', 'させてあげました'],
            answer: 'させられました',
            explanation: 'You were forced to do it (Causative-Passive): する → させられる → させられました.'
          },
          {
            prompt: 'Say: "I was made to wait 30 minutes at the restaurant." (Short Godan form)',
            sentenceWithBlank: 'レストランで30分も＿＿＿。',
            options: ['待たせました', '待たされました', '待たれました', '待ってあげました'],
            answer: '待たされました',
            explanation: '待つ → 待たせられる → short causative-passive 待たされました.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Construct Causative Sentences',
        instructions: 'Arrange the tiles into a grammatically accurate sentence.',
        exercises: [
          {
            englishPrompt: 'Please let me think about it a little.',
            tiles: ['考えさせて', 'ちょっと', 'ください。'],
            correctSentence: 'ちょっと考えさせてください。',
            romaji: 'Chotto kangaesasete kudasai.',
            explanation: 'ちょっと + 考える (causative 考えさせる → 考えさせて) + ください.'
          },
          {
            englishPrompt: 'When I was young, my parents made me eat carrots.',
            tiles: ['にんじんを', '両親に', '食べさせられました。', '小さいころ、'],
            correctSentence: '小さいころ、両親ににんじんを食べさせられました。',
            romaji: 'Chiisai koro, ryoushin ni ninjin o tabesaseraremashita.',
            explanation: 'Time (小さいころ、) + forcer (両親に) + object (にんじんを) + 食べさせられました.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What does ちょっと休ませてください mean?',
        audioText: 'ちょっと休ませてください',
        options: [
          { label: 'Please let me rest for a bit.', sublabel: 'Causative + てください = asking permission for yourself', isCorrect: true },
          { label: 'Please take a rest!', sublabel: 'That would be 休んでください', isCorrect: false },
          { label: 'I was forced to rest.', sublabel: 'That would be 休まされました', isCorrect: false }
        ],
        gentleTip: '〜させてください is always "Please let ME do ~"!'
      },
      {
        prompt: 'Which is the natural short Causative-Passive of 飲む (to drink)?',
        audioText: '飲まされる',
        options: [
          { label: '飲まされる', sublabel: 'Shortened from 飲ませられる', isCorrect: true },
          { label: '飲まれる', sublabel: 'Regular passive ("to be drunk")', isCorrect: false },
          { label: '飲ませる', sublabel: 'Regular causative ("make someone drink")', isCorrect: false }
        ],
        gentleTip: 'Godan verbs (except -su verbs) shorten 〜せられる to 〜される!'
      },
      {
        prompt: 'Why does 母は子どもに本を読ませました use に after 子ども?',
        audioText: '母は子どもに本を読ませました',
        options: [
          { label: 'Because 本 already takes を, so the person must take に', sublabel: 'Japanese avoids two をs in one simple clause', isCorrect: true },
          { label: 'Because 本 is a place', sublabel: '本 is the direct object', isCorrect: false },
          { label: 'Because 読む is intransitive', sublabel: '読む is transitive', isCorrect: false }
        ],
        gentleTip: 'In transitive causative sentences, the object gets を and the person gets に!'
      }
    ]
  },
  {
    id: 'vol3-ch308',
    partNumber: 3,
    partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan (Chapters 41–60)',
    chapterNumber: 308,
    title: 'Deep Dive: Preparation, Trial & Unchanged States (てみる・ておく・てある・たまま)',
    subtitle: 'Four handy verb helpers that add rich real-life nuance: "try," "do in advance," "left prepared," and "left as is."',
    tag: 'Verbs',
    pages: [
      {
        kind: 'concept',
        heading: 'てみる ("Try and See") vs. ておく ("Do in Advance")',
        body: [
          'Once you master the て-form, Japanese gives you a set of "helper verbs" that snap right onto the end of any action to tell your listener WHY you are doing it. Two of the most common are てみる (te miru) and ておく (te oku).',
          'てみる literally combines your action with 見る ("to see"). It means "do something and see how it turns out"—just like "try" in English! Notice the difference between 食べる ("eat") and 食べてみる ("try eating it to see if it is good"). If you are at a clothing store and want to try on a jacket, you say 着てみてもいいですか ("May I try putting it on?").',
          'Important tip: てみる is ONLY for trying something out to see the result. It is NOT for "try hard to lift a heavy box" (that is 〜ようとする). With てみる, you actually do the action—you take a bite, you call them, you go there—and wait to see what happens.',
          'Now meet ておく (te oku). Literally, おく means "to put/place." When you attach it to a verb, it means "do this action now and put it away as preparation for the future!" Before guests arrive, you buy drinks in advance (飲み物を買っておく). Before a test, you review your notes in advance (復習しておく).',
          'In casual conversation, Japanese speakers almost always squish ておく into とく (toku) and でおく into どく (doku)! So 買っておく becomes 買っとく, and 読んでおく becomes 読んどく. Knowing that contraction will make you understand anime and real-life chats instantly!'
        ],
        comparison: {
          leftLabel: 'Experiment / Trial (てみる)',
          leftText: 'このケーキを食べてみてください。(Please try eating this cake!)',
          rightLabel: 'Preparation in Advance (ておく)',
          rightText: '旅行の前にホテルを予約しておきます。(I will book the hotel in advance before the trip.)'
        },
        takeaway: 'てみる = do it to see what happens ("try"). ておく (casual とく) = do it ahead of time as preparation.'
      },
      {
        kind: 'concept',
        heading: 'てある ("Prepared State") vs. たまま ("Left Unchanged")',
        body: [
          'Next, let us compare two helpers that both describe a state sitting right in front of you: てある (te aru) and たまま (ta mama). At first glance they look similar, because both talk about something that happened earlier and is still that way now. However, their moods are completely different!',
          'てある attaches to a TRANSITIVE verb (like 書く, 開ける, 並べる) to say: "Someone intentionally did this for a purpose, and the result is ready right now." Look at a dinner table set with plates: テーブルにお皿が並べてあります ("Plates have been arranged on the table"). Notice that even though 並べる is transitive, the object takes が (お皿が) with てある!',
          'Think of ておく and てある as a before-and-after pair! Before guests arrive, the host says ビールを冷やしておきます ("I will chill the beer in advance"). Once the guests arrive and open the fridge, they see ビールが冷やしてあります ("The beer has been chilled and is ready!").',
          'たまま, on the other hand, attaches to the た-form (past plain) of a verb—or even Noun + のまま—and means "leaving something UNCHANGED in a state where you normally would have switched it back!" For example: 電気をつけたまま寝てしまいました ("I fell asleep with the light left on!").',
          'See the difference? てある feels thoughtful and intentional ("prepared nicely for a reason"). たまま feels slightly careless, surprising, or stubbornly unchanged ("left my shoes on inside," "went out without locking the door," "stayed the same").'
        ],
        comparison: {
          leftLabel: 'Intentional Preparation (てある)',
          leftText: '冷蔵庫に飲み物が冷やしてあります。(Drinks are chilled and ready in the fridge.)',
          rightLabel: 'Left Unchanged / As Is (たまま)',
          rightText: 'メガネをかけたまま寝てしまいました。(I fell asleep with my glasses still on!)'
        },
        takeaway: 'てある = done on purpose and ready now (takes が). たまま = left unchanged in that state (often by accident or contrast).'
      },
      {
        kind: 'builder',
        heading: 'All 4 Patterns at a Glance',
        formula: 'V-て + みる / おく / ある  |  V-た + まま',
        formulaMeaning: 'Try doing / Do in advance / Is prepared / While left in state',
        whyItWorks: 'The first three all hook onto the て-form; only まま hooks onto the た-form (or Noun + のまま, Adj + まま).',
        examples: [
          {
            japanese: '先生に聞いてみます。',
            romaji: 'Sensei ni kiite mimasu.',
            english: 'I will try asking the teacher.',
            breakdown: '聞く → 聞いて + みます (try and see)'
          },
          {
            japanese: '会議の前に資料をコピーしておきます。',
            romaji: 'Kaigi no mae ni shiryou o kopii shite okimasu.',
            english: 'I will copy the handouts ahead of time before the meeting.',
            breakdown: 'コピーして + おきます (preparation)'
          },
          {
            japanese: 'メモに電話番号が書いてあります。',
            romaji: 'Memo ni denwa bangou ga kaite arimasu.',
            english: 'The phone number is written on the memo.',
            breakdown: '電話番号が + 書いて + あります (intentional state)'
          },
          {
            japanese: '窓を開けたまま出かけないでください。',
            romaji: 'Mado o aketa mama dekakenaide kudasai.',
            english: 'Please do not go out leaving the window open.',
            breakdown: '開けた (た-form) + まま (left unchanged)'
          }
        ]
      },
      {
        kind: 'items',
        heading: 'Everyday Phrases Using These 4 Helpers',
        intro: 'You will hear these exact phrases in homes, offices, and shops across Japan every day.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch308-1',
            japanese: 'やってみる',
            romaji: 'yatte miru',
            english: 'to give it a try',
            whyAndHow: 'From やる (casual "do"). まずやってみよう！ means "Let\'s give it a try first!"',
            audioText: 'やってみます'
          },
          {
            id: 'ch308-2',
            japanese: 'そのままにしておく',
            romaji: 'sono mama ni shite oku',
            english: 'to leave it as it is',
            whyAndHow: 'Combines まま ("as is") + ておく ("keep/prepare")! Super common when telling someone not to clean up.',
            audioText: 'そのままにしておいてください'
          },
          {
            id: 'ch308-3',
            japanese: '書いてある',
            romaji: 'kaite aru',
            english: 'it is written (on a sign, menu, etc.)',
            whyAndHow: 'When reading a sign or menu, Japanese says ここに「入口」と書いてあります ("It says \'Entrance\' here").',
            audioText: 'ここに書いてあります'
          },
          {
            id: 'ch308-4',
            japanese: 'くつをはいたまま',
            romaji: 'kutsu o haita mama',
            english: 'with one\'s shoes still on',
            whyAndHow: 'In Japan, you always take off shoes at the entrance, so くつをはいたまま入らないで is a classic warning!',
            audioText: 'くつをはいたまま'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Getting Ready for Guests',
        setting: 'Yuna and her brother Daiki are preparing their apartment for friends coming over for dinner.',
        lines: [
          {
            speaker: 'Daiki',
            japanese: 'ゆな、みんなが来る前に飲み物を買っておいたよ。冷蔵庫に入れてあるからね。',
            romaji: 'Yuna, minna ga kuru mae ni nomimono o katte oita yo. Reizouko ni irete aru kara ne.',
            english: 'Yuna, I bought drinks in advance before everyone arrives. They are put in the fridge, okay?'
          },
          {
            speaker: 'Yuna',
            japanese: 'ありがとう！私も新しいカレーのレシピを作ってみたんだけど、ちょっと味見してみる？',
            romaji: 'Arigatou! Watashi mo atarashii karee no reshipi o tsukutte mita n da kedo, chotto ajimi shite miru?',
            english: 'Thank you! I also tried making a new curry recipe—do you want to try tasting it?'
          },
          {
            speaker: 'Daiki',
            japanese: 'うん、食べる！…おお、すごくおいしい！あ、玄関の電気がつけたままになってるよ。',
            romaji: 'Un, taberu! ...Oo, sugoku oishii! A, genkan no denki ga tsuketa mama ni natteru yo.',
            english: 'Yeah, I will eat it! ...Whoa, super delicious! Oh, the entryway light is left on.'
          },
          {
            speaker: 'Yuna',
            japanese: 'あ、すぐ消すね。お皿もテーブルに並べておこう！',
            romaji: 'A, sugu kesu ne. Osara mo teeburu ni narabete okou!',
            english: 'Oh, I will turn it off right away. Let\'s also arrange the plates on the table ahead of time!'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Pick the Right Helper',
        instructions: 'Choose てみる, ておく, てある, or たまま to complete each sentence.',
        exercises: [
          {
            prompt: 'Say: "Since it is my first time eating natto, I will try eating it."',
            sentenceWithBlank: '納豆は初めてなので、食べて＿＿＿。',
            options: ['みます', 'おきます', 'あります', 'ままです'],
            answer: 'みます',
            explanation: 'Trying something for the first time to see how it is uses てみます.'
          },
          {
            prompt: 'Say: "I reserved a table at the restaurant in advance."',
            sentenceWithBlank: 'レストランのテーブルを予約して＿＿＿。',
            options: ['みました', 'おきました', 'ありました', 'ままでした'],
            answer: 'おきました',
            explanation: 'Doing something ahead of time as preparation uses ておきました.'
          },
          {
            prompt: 'Say: "My sister went to bed with the TV left on."',
            sentenceWithBlank: '妹はテレビをつけた＿＿＿寝てしまいました。',
            options: ['みて', 'おいて', 'あって', 'まま'],
            answer: 'まま',
            explanation: 'Leaving a state unchanged (especially accidentally) uses た-form + まま.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Assemble the Nuanced Sentences',
        instructions: 'Put the tiles in order to form a natural sentence.',
        exercises: [
          {
            englishPrompt: 'The meeting schedule is written on the whiteboard.',
            tiles: ['ホワイトボードに', '会議の予定が', '書いてあります。'],
            correctSentence: 'ホワイトボードに会議の予定が書いてあります。',
            romaji: 'Howaitoboodo ni kaigi no yotei ga kaite arimasu.',
            explanation: 'Location (ホワイトボードに) + subject (会議の予定が) + てあります (書いてあります).'
          },
          {
            englishPrompt: 'Let\'s check the train time ahead of time.',
            tiles: ['調べておきましょう。', '電車の時間を', '今のうちに'],
            correctSentence: '今のうちに電車の時間を調べておきましょう。',
            romaji: 'Ima no uchi ni densha no jikan o shirabete okimashou.',
            explanation: '今のうちに (while we have time now) + 電車の時間を + 調べておきましょう.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What does 買っとく mean in casual Japanese?',
        audioText: '買っとく',
        options: [
          { label: 'Short for 買っておく ("buy in advance")', sublabel: 'ておく contracts to とく in casual speech', isCorrect: true },
          { label: 'Short for 買ってみる ("try buying")', sublabel: 'てみる does not contract to とく', isCorrect: false },
          { label: 'Short for 買ったまま ("left bought")', sublabel: 'Incorrect', isCorrect: false }
        ],
        gentleTip: 'Whenever you hear 〜とく or 〜どく, expand it back to 〜ておく / 〜でおく!'
      },
      {
        prompt: 'Which particle is used before 〜てある in 窓が開けてあります?',
        audioText: '窓が開けてあります',
        options: [
          { label: 'が (ga)', sublabel: 'てある turns the focus onto the prepared state of the object', isCorrect: true },
          { label: 'を (o)', sublabel: 'を is used with ておく, not usually てある', isCorrect: false },
          { label: 'で (de)', sublabel: 'Marks location of action, not the object', isCorrect: false }
        ],
        gentleTip: 'てある describes a state, so the object is marked with が (e.g., 名前が書いてあります).'
      },
      {
        prompt: 'Which helper attaches to the た-form instead of the て-form?',
        audioText: 'つけたまま',
        options: [
          { label: 'まま (e.g., つけたまま)', sublabel: 'Always takes た-form (or Noun + の)', isCorrect: true },
          { label: 'みる (e.g., 食べてみる)', sublabel: 'Takes て-form', isCorrect: false },
          { label: 'おく (e.g., 買っておく)', sublabel: 'Takes て-form', isCorrect: false }
        ],
        gentleTip: 'た + まま = "left in that state!"'
      }
    ]
  },
  {
    id: 'vol3-ch309',
    partNumber: 3,
    partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan (Chapters 41–60)',
    chapterNumber: 309,
    title: 'Deep Dive: Time Clauses (まえに vs. あとで vs. とき vs. ながら vs. てから)',
    subtitle: 'How Japanese handles "before," "after," "when," and "while"—including the surprising tense trick inside とき.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'まえに vs. あとで vs. てから: Locking Down the Tense',
        body: [
          'Connecting two events in time—"before I eat," "after I finish," "since I arrived"—is something we do constantly. In Japanese, the three order connectors まえに (mae ni, "before"), あとで (ato de, "after"), and てから (te kara, "after / upon doing") each have a strict rule about which verb form comes before them.',
          'First, look at まえに ("before"). Even if the whole sentence happened yesterday ("Before I went to bed last night, I brushed my teeth"), the verb right before まえに is ALWAYS in the Dictionary (non-past) Form! You say 寝る前に歯をみがきました—NEVER 寝た前に. Why? Because at the moment you brushed your teeth, going to bed had NOT happened yet!',
          'Second, look at あとで ("after"). Even if the whole sentence is about tomorrow ("After I finish work tomorrow, I will go to the gym"), the verb right before あとで is ALWAYS in the た-form (past)! You say 仕事が終わったあとで、ジムに行きます. Why? Because before you go to the gym, work has already finished!',
          'Wait—what is the difference between たあとで and てから? Both mean "after doing A, B," and often you can swap them! However, てから focuses on an immediate, connected sequence ("once A is done, next B happens"—often a natural step-by-step flow like 手を洗ってから食べます, "I wash my hands and then eat").',
          'たあとで, meanwhile, simply marks that B happened at some later point after A (maybe five minutes later, maybe three days later), and it also works easily with Nouns: 授業のあとで ("after class"). Notice nouns take の before まえに and あとで, too!'
        ],
        comparison: {
          leftLabel: 'Always Dictionary Form + 前に',
          leftText: '日本へ来る前に、日本語を勉強しました。(Before coming to Japan, I studied Japanese.)',
          rightLabel: 'Always た-form + あとで',
          rightText: '日本へ来たあとで、友達ができました。(After coming to Japan, I made friends.)'
        },
        takeaway: 'Before 前に, ALWAYS use Dictionary Form (or Noun + の). Before あとで, ALWAYS use た-form (or Noun + の). Use てから for tight step-by-step sequence!'
      },
      {
        kind: 'concept',
        heading: 'The とき Puzzle (Dictionary vs. た-form) & ながら ("While")',
        body: [
          'Now let us solve one of the most famous puzzles in Japanese: とき (toki, "when"). Unlike 前に and あとで, とき allows BOTH the Dictionary Form AND the た-form before it—and changing the form actually changes WHERE you are in the timeline!',
          'Imagine you are taking a trip to Kyoto, and you buy a souvenir. If you say 京都へ行くとき、おみやげを買いました ("When going to Kyoto, I bought a souvenir"), using the Dictionary Form 行く means you bought it BEFORE or ON THE WAY to Kyoto (for example, at Tokyo Station before boarding the bullet train!).',
          'If you say 京都へ行ったとき、おみやげを買いました ("When I went to Kyoto, I bought a souvenir"), using the た-form 行った means you bought it AFTER arriving in Kyoto (while you were actually there!). Think of Dictionary Form + とき as "before/on the way to doing it," and た-form + とき as "after doing / once there."',
          'Finally, meet ながら (nagara, "while doing two things at the same time"). Attach ながら to the ます-stem of a verb (食べます → 食べながら) when ONE person performs two actions simultaneously: 音楽を聞きながら勉強します ("I study while listening to music").',
          'Remember two golden rules for ながら: first, the main action goes at the END of the sentence (so 音楽を聞きながら勉強します means studying is your main focus, with music in the background). Second, BOTH actions must be done by the SAME person! If your friend is cooking while you watch TV, you cannot use ながら—use あいだに instead.'
        ],
        comparison: {
          leftLabel: 'Dictionary Form + とき (Before / On the way)',
          leftText: '日本へ行くとき、パスポートをとりました。(When going to Japan [before leaving], I got a passport.)',
          rightLabel: 'た-form + とき (After arriving / Once there)',
          rightText: '日本へ行ったとき、お寺を見ました。(When I went to Japan [while there], I saw temples.)'
        },
        takeaway: 'With とき: Dictionary form = before/on the way; た-form = after/once there. With ながら: same person doing two actions at once (main action at the end).'
      },
      {
        kind: 'builder',
        heading: 'Connecting All 5 Time Clauses',
        formula: 'V-dict / Nの + 前に | V-た / Nの + あとで | V-て + から | Plain + とき | V-stem + ながら',
        formulaMeaning: 'Before / After / Upon / When / While',
        whyItWorks: 'Check whether your connector attaches to Dictionary, た-form, て-form, or ます-stem—each one locks onto a specific stem.',
        examples: [
          {
            japanese: '寝る前に、必ず日記を書きます。',
            romaji: 'Neru mae ni, kanarazu nikki o kakimasu.',
            english: 'Before going to bed, I always write in my diary.',
            breakdown: '寝る (Dictionary) + 前に'
          },
          {
            japanese: '宿題をしてから、ゲームをします。',
            romaji: 'Shukudai o shite kara, geemu o shimasu.',
            english: 'After finishing homework, I will play games.',
            breakdown: 'して (て-form) + から (step-by-step order)'
          },
          {
            japanese: '家に帰ったとき、「ただいま」と言います。',
            romaji: 'Ie ni kaetta toki, "tadaima" to iimasu.',
            english: 'When I get home, I say "I am home."',
            breakdown: '帰った (た-form) + とき (after arriving home)'
          },
          {
            japanese: 'コーヒーを飲みながら新聞を読みます。',
            romaji: 'Koohii o nominagara shinbun o yomimasu.',
            english: 'I read the newspaper while drinking coffee.',
            breakdown: '飲み (ます-stem) + ながら + main verb 読みます'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Talking About a Trip to Hokkaido',
        setting: 'Ken asks Mei about her recent trip to Hokkaido over lunch.',
        lines: [
          {
            speaker: 'Ken',
            japanese: 'めいさん、北海道へ行く前に、ホテルを予約しましたか。',
            romaji: 'Mei-san, Hokkaidou e iku mae ni, hoteru o yoyaku shimashita ka.',
            english: 'Mei, before going to Hokkaido, did you book a hotel?'
          },
          {
            speaker: 'Mei',
            japanese: 'ええ、一か月前に予約しておきました。北海道に行ったとき、雪まつりを初めて見ましたよ！',
            romaji: 'Ee, ikkagetsu mae ni yoyaku shite okimashita. Hokkaidou ni itta toki, yukimatsuri o hajimete mimashita yo!',
            english: 'Yes, I booked it a month ahead. When I went to Hokkaido, I saw the Snow Festival for the first time!'
          },
          {
            speaker: 'Ken',
            japanese: 'わあ、いいですね！寒いときはやっぱりラーメンですか。',
            romaji: 'Waa, ii desu ne! Samui toki wa yappari raamen desu ka.',
            english: 'Whoa, nice! When it is cold, is ramen the best choice after all?'
          },
          {
            speaker: 'Mei',
            japanese: 'もちろんです！きれいな雪を見ながら、熱いみそラーメンを食べました。最高でしたよ。',
            romaji: 'Mochiron desu! Kirei na yuki o minagara, atsui miso raamen o tabemashita. Saikou deshita yo.',
            english: 'Of course! I ate hot miso ramen while watching the pretty snow. It was the best.'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Short Reading: My Sunday Morning Routine',
        title: '私の日曜日の朝 (Watashi no Nichiyoubi no Asa)',
        paragraphs: [
          {
            japanese: '私は毎週日曜日、朝ごはんを食べる前に、公園を三十分ぐらい走ります。走る前に水を少し飲んでから、外に出ます。',
            romaji: 'Watashi wa maishuu nichiyoubi, asagohan o taberu mae ni, kouen o sanjuppun gurai hashirimasu. Hashiru mae ni mizu o sukoshi nonde kara, soto ni demasu.',
            english: 'Every Sunday, before eating breakfast, I run in the park for about 30 minutes. Before running, I drink a little water and then go outside.'
          },
          {
            japanese: '走っているときは、いつも好きな音楽を聞きながら走ります。家に帰ったあとで、シャワーをあびて、ゆっくりコーヒーを飲みます。午後は天気によって、買い物に行ったり、家で本を読んだりします。',
            romaji: 'Hashitte iru toki wa, itsumo suki na ongaku o kikinagara hashirimasu. Ie ni kaetta ato de, shawaa o abite, yukkuri koohii o nomimasu. Gogo wa tenki ni yotte, kaimono ni ittari, ie de hon o yondari shimasu.',
            english: 'When I am running, I always run while listening to my favorite music. After returning home, I take a shower and drink coffee leisurely. In the afternoon, depending on the weather, I do things like go shopping or read books at home.'
          }
        ],
        questions: [
          {
            question: 'What does the writer do BEFORE running in the park?',
            options: [
              'Drinks a little water',
              'Eats breakfast',
              'Takes a shower'
            ],
            answer: 'Drinks a little water'
          },
          {
            question: 'What does the writer do AFTER returning home?',
            options: [
              'Takes a shower and drinks coffee',
              'Listens to music in the park',
              'Goes shopping right away'
            ],
            answer: 'Takes a shower and drinks coffee'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Time Clause Precision Drill',
        instructions: 'Choose the exact verb form or connector.',
        exercises: [
          {
            prompt: 'Say: "Before eating dinner, I washed my hands."',
            sentenceWithBlank: '晩ごはんを＿＿＿前に、手を洗いました。',
            options: ['食べる', '食べた', '食べて', '食べ'],
            answer: '食べる',
            explanation: 'Before 前に, ALWAYS use the Dictionary Form (食べる), even if the main sentence is past!'
          },
          {
            prompt: 'Say: "After graduating from university, I worked in Osaka."',
            sentenceWithBlank: '大学を＿＿＿あとで、大阪で働きました。',
            options: ['卒業する', '卒業した', '卒業して', '卒業し'],
            answer: '卒業した',
            explanation: 'Before あとで, ALWAYS use the た-form (卒業した).'
          },
          {
            prompt: 'Say: "Do not use your smartphone while walking!"',
            sentenceWithBlank: '＿＿＿ながらスマホを使わないでください。',
            options: ['歩く', '歩いた', '歩いて', '歩き'],
            answer: '歩き',
            explanation: 'ながら attaches to the ます-stem: 歩きます → 歩きながら.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Order the Time Clauses',
        instructions: 'Arrange the tiles into a smooth Japanese sentence.',
        exercises: [
          {
            englishPrompt: 'When I went to Kyoto, I took many photos.',
            tiles: ['たくさん', '京都へ', '写真をとりました。', '行ったとき、'],
            correctSentence: '京都へ行ったとき、たくさん写真をとりました。',
            romaji: 'Kyouto e itta toki, takusan shashin o torimashita.',
            explanation: '行ったとき (after arriving in Kyoto) + たくさん写真をとりました.'
          },
          {
            englishPrompt: 'After locking the door, I went to bed.',
            tiles: ['寝ました。', 'カギを', 'かけてから、'],
            correctSentence: 'カギをかけてから、寝ました。',
            romaji: 'Kagi o kakete kara, nemashita.',
            explanation: 'カギをかけてから (step 1 completed) + 寝ました (step 2).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which verb form ALWAYS comes right before 前に (before)?',
        audioText: '日本へ行く前に',
        options: [
          { label: 'Dictionary Form (e.g., 行く前に)', sublabel: 'Never た-form before 前に!', isCorrect: true },
          { label: 'た-form (e.g., 行った前に)', sublabel: 'Incorrect—た-form goes before あとで', isCorrect: false },
          { label: 'て-form (e.g., 行って前に)', sublabel: 'Incorrect', isCorrect: false }
        ],
        gentleTip: 'Even in a past-tense sentence, 前に ALWAYS takes the Dictionary Form!'
      },
      {
        prompt: 'What is the difference between 駅に着くとき and 駅に着いたとき?',
        audioText: '駅に着くとき、電話します',
        options: [
          { label: '着くとき = right before arriving; 着いたとき = after arriving', sublabel: 'Dictionary form = before; た-form = after', isCorrect: true },
          { label: 'They mean the exact same thing', sublabel: 'There is a clear timeline difference', isCorrect: false },
          { label: '着いたとき is only for yesterday', sublabel: 'Works for future too ("once I arrive")', isCorrect: false }
        ],
        gentleTip: 'Dictionary + とき = before/on the way; た-form + とき = after arriving/once done!'
      },
      {
        prompt: 'Can you say 子どもが寝ながら、私は勉強しました ("While my child slept, I studied")?',
        audioText: '子どもが寝ているあいだに、私は勉強しました',
        options: [
          { label: 'No—ながら requires the SAME person to do both actions', sublabel: 'Use あいだに when two different people act', isCorrect: true },
          { label: 'Yes—ながら works for any two people', sublabel: 'Nope, only one subject!', isCorrect: false },
          { label: 'No—because 寝る cannot take ながら', sublabel: '寝ながら is fine if one person does it', isCorrect: false }
        ],
        gentleTip: 'ながら is strictly one person multitasking (e.g., singing while showering).'
      }
    ]
  },
  {
    id: 'vol3-ch310',
    partNumber: 3,
    partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan (Chapters 41–60)',
    chapterNumber: 310,
    title: 'Deep Dive: All 7 Kanji Radical Positions & Predicting Readings from Sound Clues',
    subtitle: 'Stop memorizing kanji stroke-by-stroke! Learn the 7 building-block positions and how 80% of kanji carry built-in pronunciation hints.',
    tag: 'Kanji',
    pages: [
      {
        kind: 'concept',
        heading: 'The 7 Kanji Radical Positions: Your Visual Map',
        body: [
          'When you look at a complex kanji like 曜 or 病 or 道, it is easy to feel intimidated by the tangle of lines. Here is the secret that transforms kanji from random drawings into friendly LEGO sets: almost every kanji is built from smaller, reusable parts called Radicals (部首, bushu), and those parts only ever sit in SEVEN standard positions!',
          'First, meet the Left side—called へん (hen). Radicals on the left almost always tell you the MEANING category! For example, 氵(water) sits on the left in 海 (sea), 泳 (swim), and 洗 (wash). 亻(person) sits on the left in 休 (rest), 体 (body), and 作 (make).',
          'Second, meet the Right side—called つくり (tsukuri). Third, the Top roof—called かんむり (kanmuri, "crown"), like 艹 (grass/plant) on top of 花 (flower) and 茶 (tea), or 宀 (roof) on top of 家 (house) and 安 (cheap/safe). Fourth, the Bottom base—called あし (ashi, "legs"), like 心 (heart) at the bottom of 思 (think) and 悪 (bad).',
          'Fifth, the Top-Left overhang—called たれ (tare, "hanging"), like 广 (building) in 店 (shop) and 病 (illness). Sixth, the Bottom-Left L-shaped wrap—called にょう (nyou), like 辶 (road/movement) in 道 (road), 通 (commute), and 近 (near).',
          'Seventh, the Full Enclosure—called かまえ (kamae), like 囗 (box) in 国 (country) and 図 (diagram), or 門 (gate) in 間 (between) and 聞 (listen). Once you train your eyes to spot these 7 positions, you will never see "random lines" again—you will see "water + every = sea (海)"!'
        ],
        comparison: {
          leftLabel: 'Left (へん) + Right (つくり)',
          leftText: '時 = 日 (sun/time) + 寺 (sound clue JI)',
          rightLabel: 'Top (かんむり) + Bottom (あし)',
          rightText: '思 = 田 (brain/field) + 心 (heart)'
        },
        takeaway: 'Every kanji fits into 7 classic radical positions: へん (left), つくり (right), かんむり (top), あし (bottom), たれ (top-left), にょう (bottom-left), かまえ (enclosure).'
      },
      {
        kind: 'items',
        heading: 'The 7 Radical Positions with Iconic Kanji',
        intro: 'Spot where the radical sits in each kanji—the position name itself even tells you where it lives!',
        itemType: 'kanji',
        items: [
          {
            id: 'ch310-1',
            japanese: 'へん (Left): 海・休・語',
            romaji: 'hen',
            english: 'Left-side meaning radical',
            whyAndHow: '氵(water) in 海 (umi, sea), 亻(person) in 休 (yasumu, rest), 言 (word) in 語 (go, language).',
            audioText: '海、休、語'
          },
          {
            id: 'ch310-2',
            japanese: 'つくり (Right): 都・動・新',
            romaji: 'tsukuri',
            english: 'Right-side component',
            whyAndHow: '阝(village) in 都 (miyako, capital), 力 (power) in 動 (ugoku, move), 斤 (axe) in 新 (atarashii, new).',
            audioText: '都、動、新'
          },
          {
            id: 'ch310-3',
            japanese: 'かんむり (Top): 花・室・雪',
            romaji: 'kanmuri',
            english: 'Top "crown" radical',
            whyAndHow: '艹 (plant) in 花 (hana, flower), 宀 (roof) in 室 (shitsu, room), 雨 (rain) in 雪 (yuki, snow).',
            audioText: '花、室、雪'
          },
          {
            id: 'ch310-4',
            japanese: 'あし (Bottom): 思・魚・黒',
            romaji: 'ashi',
            english: 'Bottom "legs" radical',
            whyAndHow: '心 (heart) in 思 (omou, think), 灬 (fire dots) in 魚 (sakana, fish) and 黒 (kuro, black).',
            audioText: '思、魚、黒'
          },
          {
            id: 'ch310-5',
            japanese: 'たれ (Top-Left): 店・広・病',
            romaji: 'tare',
            english: 'Top-left "hanging" radical',
            whyAndHow: '广 (shelter) in 店 (mise, shop) and 広 (hiroi, wide); 疒 (sickness) in 病 (byou, sick).',
            audioText: '店、広、病'
          },
          {
            id: 'ch310-6',
            japanese: 'にょう (Bottom-Left): 道・近・起',
            romaji: 'nyou',
            english: 'Bottom-left L-wrap radical',
            whyAndHow: '辶 (road/walk) in 道 (michi, road) and 近 (chikai, near); 走 (run) in 起 (okiru, wake up).',
            audioText: '道、近、起'
          },
          {
            id: 'ch310-7',
            japanese: 'かまえ (Enclosure): 国・図・聞',
            romaji: 'kamae',
            english: 'Surrounding "gate/box" radical',
            whyAndHow: '囗 (border) in 国 (kuni, country) and 図 (zu, map/diagram); 門 (gate) in 聞 (kiku, listen).',
            audioText: '国、図、聞'
          }
        ]
      },
      {
        kind: 'concept',
        heading: 'The Cheat Code: Predicting On\'yomi from Sound Clues (形声文字)',
        body: [
          'Here is the best-kept secret in kanji learning: roughly 80% of all kanji are "Phono-Semantic" characters (形声文字, keisei-moji). That means one part gives you the MEANING (usually the left or top), and the OTHER part gives you a SOUND CLUE for the On\'yomi reading!',
          'Look at the character 青 (SEI, "blue"). Now put water 氵 on the left: 清 (SEI, "pure/clean"). Put sun 日 on the left: 晴 (SEI, "clear weather"). Put heart 忄 on the left: 情 (JOU/SEI, "emotion"). Put words 言 on the left: 請 (SEI, "request"). Every single one of them is pronounced SEI!',
          'Let us try another family! Take 工 (KOU, "craft/work"). Put water 氵 on the left: 江 (KOU, "inlet"). Put words 言 on the left: 紅 (KOU, "crimson"). Put grass 艹 on top: 功 (KOU, "achievement")—wait, 功 has 力 on the right, and it is STILL read KOU! Put empty/sky 穴 on top: 空 (KUU, "sky")—very close!',
          'Let us try 寺 (JI, "temple"). Put sun 日 on the left: 時 (JI, "time"). Put hand 扌 on the left: 持 (JI, "hold"). Put word 言 on the left: 詩 (SHI, "poem"—close!). Even when the sound shifted slightly over 1,500 years from China to Japan, it stays in the exact same phonetic neighborhood (like SHI/JI or KOU/GOU).',
          'Next time you see an unfamiliar kanji in a menu or book, do not panic! Split it into Meaning Side + Sound Side. If you recognize the sound side, you can often guess both the rough meaning AND the On\'yomi reading on your very first try!'
        ],
        comparison: {
          leftLabel: 'Meaning Clue (Left / Top)',
          leftText: '氵= water, 日 = sun, 扌 = hand, 言 = words',
          rightLabel: 'Sound Clue (Right / Bottom)',
          rightText: '青 → 清・晴・精・請 (All read SEI!)'
        },
        takeaway: 'About 80% of kanji pair a Meaning radical (often left/top) with a Sound clue (often right/bottom) that predicts the On\'yomi!'
      },
      {
        kind: 'items',
        heading: '4 Super-Useful Sound Clue Families',
        intro: 'Memorize one base kanji and unlock an entire family of N4/N3 readings!',
        itemType: 'kanji',
        items: [
          {
            id: 'ch310-f1',
            japanese: '青 (SEI): 清・晴・精・静',
            romaji: 'sei',
            english: 'clear, sunny weather, spirit, quiet',
            whyAndHow: 'All share 青 and all share the On\'yomi SEI (静 also has JOU)!',
            audioText: '清、晴、静'
          },
          {
            id: 'ch310-f2',
            japanese: '寺 (JI): 時・持・侍・待',
            romaji: 'ji / tai',
            english: 'time, hold, samurai, wait',
            whyAndHow: '時・持・侍 are all read JI! (待 shifted to TAI/matsu, still super close.)',
            audioText: '時、持'
          },
          {
            id: 'ch310-f3',
            japanese: '反 (HAN): 飯・坂・板・返',
            romaji: 'han / han / hen',
            english: 'meal, slope, board, return',
            whyAndHow: '飯 (HAN, meal), 坂 (HAN/saka, slope), 板 (HAN/ita, board), 返 (HEN, return).',
            audioText: '飯、坂、板、返'
          },
          {
            id: 'ch310-f4',
            japanese: '包 (HOU): 抱・泡・砲',
            romaji: 'hou',
            english: 'wrap / hug / bubble / cannon',
            whyAndHow: '扌(hand) + 包 = 抱 (hug, HOU). 氵(water) + 包 = 泡 (bubble, HOU).',
            audioText: '包、抱'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'How Japanese Readers Guess Unknown Kanji',
        tipTitle: 'The "Radical + Context" trick used by native speakers',
        body: [
          'Even Japanese adults occasionally bump into a rare kanji in a novel or on a restaurant menu—especially fish names (all have 魚 on the left!) or plant names (all have 艹 on top!).',
          'When they see a kanji like 鰯 (fish + weak = sardine) or 桜 (tree + necklace = cherry blossom), they immediately use the radical to know what category it belongs to ("oh, it is a fish!" or "it is a tree!"), and the other half to guess the sound.'
        ],
        commonMistake: {
          wrong: 'Trying to memorize every kanji as 15 unrelated strokes.',
          right: 'Breaking every kanji into 2–3 familiar radical building blocks.',
          why: 'Your brain remembers 2 meaningful pieces ("water + every = sea") 10x faster than 10 random lines.'
        }
      },
      {
        kind: 'workbook_fill',
        heading: 'Predict the Radical & Sound!',
        instructions: 'Use your radical and sound-clue detective skills to answer.',
        exercises: [
          {
            prompt: 'Which radical position is 辶 in the kanji 道 (road) and 近 (near)?',
            sentenceWithBlank: '辶 (しんにょう) sits in the ＿＿＿ position.',
            options: ['へん (left)', 'かんむり (top)', 'にょう (bottom-left wrap)', 'かまえ (enclosure)'],
            answer: 'にょう (bottom-left wrap)',
            explanation: '辶 wraps along the left and underneath the kanji—that L-shaped position is called にょう!'
          },
          {
            prompt: 'If 青 is read SEI, what is the most likely On\'yomi of 晴 (sunny) and 清 (pure)?',
            sentenceWithBlank: 'Both 晴 and 清 are read ＿＿＿.',
            options: ['セイ (SEI)', 'メイ (MEI)', 'コウ (KOU)', 'カイ (KAI)'],
            answer: 'セイ (SEI)',
            explanation: '青 acts as the sound clue (phonetic component), giving SEI to the whole family!'
          },
          {
            prompt: 'You see an unfamiliar kanji 病 with the 疒 radical on the top-left. What is it related to?',
            sentenceWithBlank: '疒 (やまいだれ) means ＿＿＿.',
            options: ['illness / sickness', 'water / liquid', 'trees / wood', 'speaking / words'],
            answer: 'illness / sickness',
            explanation: '疒 is the sickness radical (seen in 病院 hospital, 病気 illness, 痛 pain).'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Put Kanji Knowledge into Sentences',
        instructions: 'Arrange the tiles to form a natural sentence about kanji.',
        exercises: [
          {
            englishPrompt: 'If you know the radical, you can guess the meaning of the kanji.',
            tiles: ['漢字の意味が', 'わかります。', '部首が', 'わかれば、'],
            correctSentence: '部首がわかれば、漢字の意味がわかります。',
            romaji: 'Bushu ga wakareba, kanji no imi ga wakarimasu.',
            explanation: 'Condition (部首がわかれば、) + result (漢字の意味がわかります).'
          },
          {
            englishPrompt: 'Kanji with the water radical often have meanings related to water.',
            tiles: ['意味が多いです。', '水に関係がある', '「さんずい」の漢字は'],
            correctSentence: '「さんずい」の漢字は水に関係がある意味が多いです。',
            romaji: 'Sanzui no kanji wa mizu ni kankei ga aru imi ga ooi desu.',
            explanation: '「さんずい」の漢字は (topic) + 水に関係がある意味が多いです.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What is the left-side radical position (like 氵 in 海 or 亻 in 休) called?',
        audioText: 'へん',
        options: [
          { label: 'へん (hen)', sublabel: 'Left side—almost always shows the meaning category', isCorrect: true },
          { label: 'かんむり (kanmuri)', sublabel: 'Top "crown" position', isCorrect: false },
          { label: 'あし (ashi)', sublabel: 'Bottom "legs" position', isCorrect: false }
        ],
        gentleTip: 'Left = へん, Right = つくり, Top = かんむり, Bottom = あし!'
      },
      {
        prompt: 'In a phono-semantic kanji like 時 (日 + 寺), which part usually gives the On\'yomi sound clue?',
        audioText: '時',
        options: [
          { label: '寺 (JI) on the right', sublabel: 'Gives the reading JI to 時 and 持', isCorrect: true },
          { label: '日 (NICHI) on the left', sublabel: 'Gives the meaning ("time/sun"), not the reading', isCorrect: false },
          { label: 'Neither part', sublabel: '80% of kanji have a sound clue', isCorrect: false }
        ],
        gentleTip: 'Left/top usually gives MEANING; right/bottom usually gives SOUND!'
      },
      {
        prompt: 'Which kanji sits inside a full enclosure radical (かまえ)?',
        audioText: '国、図、聞',
        options: [
          { label: '国 (country)', sublabel: 'Enclosed by 囗 (くにがまえ)', isCorrect: true },
          { label: '花 (flower)', sublabel: 'Uses top radical かんむり', isCorrect: false },
          { label: '海 (sea)', sublabel: 'Uses left radical へん', isCorrect: false }
        ],
        gentleTip: '国, 図, 園, and 間 all use surroundingかまえ radicals!'
      }
    ]
  },
  {
    id: 'vol3-ch311',
    partNumber: 3,
    partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan (Chapters 41–60)',
    chapterNumber: 311,
    title: 'Deep Dive: Navigating Japanese Hospitals, Pharmacies, Post Offices & Banks',
    subtitle: 'Real-world survival Japanese for clinics, prescriptions, registered mail, and bank ATMs—so you feel confident anywhere in Japan.',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'How Everyday Japanese Services Actually Work',
        body: [
          'Living or traveling long-term in Japan means eventually stepping outside cafes and train stations into real-life errands: visiting a clinic when you catch a cold, picking up medicine at a pharmacy, mailing a package at the post office, or opening a bank account.',
          'The great news is that Japanese service counters are remarkably organized and polite—once you know the four-step rhythm! At a clinic (病院 or クリニック), you first hand over your Health Insurance Card (保険証, hokenshou) at reception (受付, uketsuke), fill out a short symptom sheet (問診票, monshinhyou), and wait for your name to be called.',
          'Here is a classic surprise for newcomers: most Japanese clinics do NOT hand you medicine directly! Instead, the doctor writes you a Prescription (処方箋, shohousen), and you walk next door to a separate Pharmacy (薬局, yakkyoku). The pharmacist checks your allergies and explains when to take each pill (e.g., 食後 "after meals").',
          'At the Post Office (郵便局, yuubinkyoku), you will see a ticket machine or separate windows for Mail (郵便) and Savings/Banking (貯金). Want to send something safely with tracking and a signature? Ask for 書留 (kakitome, "registered mail") or 速達 (sokutatsu, "express mail").',
          'At a Bank (銀行, ginkou), ATMs are your best friend for withdrawals (引き出し, hikidashi), deposits (預け入れ, azukeire), and bank transfers (振込, furikomi). Notice that Japanese banks still love physical bankbooks (通帳, tsuuchou) and personal stamps (印鑑, inkan) for opening accounts—though many modern banks now accept signatures for foreign residents too!'
        ],
        comparison: {
          leftLabel: 'Clinic → Pharmacy Flow',
          leftText: '受付で保険証を出す → 診察 → 薬局で処方箋を出す',
          rightLabel: 'Post Office & Bank Essentials',
          rightText: '郵便局: 書留・速達 | 銀行: 口座・振込・通帳'
        },
        takeaway: 'Know the four hubs: 受付 (reception) + 保険証 (insurance), 薬局 + 処方箋 (prescription), 郵便局 (書留/速達), and 銀行 (振込/口座).'
      },
      {
        kind: 'items',
        heading: 'Must-Know Counter & Form Vocabulary',
        intro: 'Recognizing these kanji on signs and ATM screens will save you tons of stress.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch311-1',
            japanese: '保険証 (ほけんしょう)',
            romaji: 'hokenshou',
            english: 'health insurance card',
            whyAndHow: 'Always bring this to any clinic or dentist! Without it, you pay 100% instead of 30%.',
            audioText: 'ほけんしょう'
          },
          {
            id: 'ch311-2',
            japanese: '処方箋 (しょほうせん)',
            romaji: 'shohousen',
            english: 'medical prescription',
            whyAndHow: 'Valid for only 4 days in Japan (including the day it is issued), so take it to a 薬局 right away!',
            audioText: 'しょほうせん'
          },
          {
            id: 'ch311-3',
            japanese: '食後 (しょくご) / 食前',
            romaji: 'shokugo / shokuzen',
            english: 'after meals / before meals',
            whyAndHow: 'Printed on medicine packets: 1日3回、食後に飲んでください ("Take 3 times a day after meals").',
            audioText: 'しょくご'
          },
          {
            id: 'ch311-4',
            japanese: '書留 (かきとめ)',
            romaji: 'kakitome',
            english: 'registered mail',
            whyAndHow: 'Use this when mailing passports, cash, or important contracts at the post office.',
            audioText: 'かきとめ'
          },
          {
            id: 'ch311-5',
            japanese: '口座 (こうざ) / 振込 (ふりこみ)',
            romaji: 'kouza / furikomi',
            english: 'bank account / bank transfer',
            whyAndHow: 'Paying rent or utilities often uses 振込 to the landlord\'s 口座.',
            audioText: 'こうざ、ふりこみ'
          },
          {
            id: 'ch311-6',
            japanese: '引き出し / 暗証番号',
            romaji: 'hikidashi / anshou bangou',
            english: 'withdrawal / PIN number',
            whyAndHow: 'On ATM screens, tap お引き出し to take out cash, then enter your 4-digit 暗証番号.',
            audioText: 'ひきだし、あんしょうばんごう'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Polite Counter Phrases That Always Work',
        formula: '[Purpose] 〜たいんですが… / [Action] 〜ていただけますか。',
        formulaMeaning: 'I would like to ~, (could you help?) / Could you please ~?',
        whyItWorks: 'Ending with んですが… ("...but/so") softens your request and invites the staff member to guide you step by step.',
        examples: [
          {
            japanese: '熱とのどの痛みがあるんですが、診ていただけますか。',
            romaji: 'Netsu to nodo no itami ga aru n desu ga, mite itadakemasu ka.',
            english: 'I have a fever and a sore throat—could the doctor see me?',
            breakdown: 'Symptom + んですが + 診ていただけますか (polite "could you examine me?")'
          },
          {
            japanese: 'この荷物をアメリカまで船便で送りたいんですが。',
            romaji: 'Kono nimotsu o Amerika made funabin de okuritai n desu ga.',
            english: 'I would like to send this package to America by sea mail.',
            breakdown: '送りたいんですが (leaves room for the clerk to weigh and price it)'
          },
          {
            japanese: '新しい口座を作りたいんですが、何が必要ですか。',
            romaji: 'Atarashii kouza o tsukuritai n desu ga, nani ga hitsuyou desu ka.',
            english: 'I would like to open a new bank account—what is needed?',
            breakdown: '作りたいんですが + 何が必要ですか'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Insider Tips: Red vs. Blue Postboxes & ATM Hours',
        tipTitle: 'Little details that surprise even seasoned travelers',
        body: [
          'Have you noticed Japanese postboxes often have TWO slots? The left slot is usually for regular letters and postcards (手紙・はがき), while the right slot is for larger envelopes, express mail (速達), and international mail (国際郵便). If a postbox is blue, it is specifically for Express Mail!',
          'Also keep an eye on bank ATM hours! Many Japanese bank ATMs charge a small fee (110–220 yen) after 6:00 PM on weekdays or on weekends, and some smaller regional bank ATMs actually close late at night. Convenience store ATMs (like 7-Bank) are open 24/7 and have full English menus!'
        ],
        commonMistake: {
          wrong: 'Waiting at the clinic counter for your medicine after paying.',
          right: 'Taking your 処方箋 (prescription) to a nearby 薬局 (pharmacy) within 4 days.',
          why: 'Japan separates prescribing (clinic) and dispensing (pharmacy) — a system called 医薬分業.'
        }
      },
      {
        kind: 'dialogue',
        heading: 'At the Clinic & Post Office',
        setting: 'Part A: Yuki visits a local clinic. Part B: Leo sends a registered letter at the post office.',
        lines: [
          {
            speaker: 'Receptionist',
            japanese: 'こんにちは。保険証はお持ちですか。',
            romaji: 'Konnichiwa. Hokenshou wa omochi desu ka.',
            english: 'Hello. Do you have your health insurance card?'
          },
          {
            speaker: 'Yuki',
            japanese: 'はい、これです。きのうからせきが出るんですが…。',
            romaji: 'Hai, kore desu. Kinou kara seki ga deru n desu ga...',
            english: 'Yes, here it is. I have had a cough since yesterday...'
          },
          {
            speaker: 'Receptionist',
            japanese: 'かしこまりました。こちらの問診票にご記入ください。',
            romaji: 'Kashikomarimashita. Kochira no monshinhyou ni gokinyuu kudasai.',
            english: 'Certainly. Please fill out this medical questionnaire.'
          },
          {
            speaker: 'Post Clerk',
            japanese: 'いらっしゃいませ。こちらは普通郵便でよろしいですか。',
            romaji: 'Irasshaimase. Kochira wa futsuu yuubin de yoroshii desu ka.',
            english: 'Welcome. Is regular mail okay for this?'
          },
          {
            speaker: 'Leo',
            japanese: '大事な書類なので、書留でお願いします。いつごろ着きますか。',
            romaji: 'Daiji na shorui na no de, kakitome de onegai shimasu. Itsugoro tsukimasu ka.',
            english: 'Since these are important documents, registered mail please. About when will it arrive?'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Real-World Counter Check',
        instructions: 'Choose the right Japanese word for each real-life situation.',
        exercises: [
          {
            prompt: 'You want to send an urgent letter so it arrives as fast as possible.',
            sentenceWithBlank: '急いでいるので、＿＿＿で送りたいです。',
            options: ['速達 (sokutatsu)', '船便 (funabin)', '通帳 (tsuuchou)', '食後 (shokugo)'],
            answer: '速達 (sokutatsu)',
            explanation: '速達 means express/special delivery mail!'
          },
          {
            prompt: 'The doctor hands you a paper to take to the pharmacy next door.',
            sentenceWithBlank: '薬局に＿＿＿を持って行きました。',
            options: ['処方箋 (shohousen)', '暗証番号 (anshou bangou)', '書留 (kakitome)', '振込 (furikomi)'],
            answer: '処方箋 (shohousen)',
            explanation: '処方箋 is the medical prescription you bring to the 薬局 (pharmacy).'
          },
          {
            prompt: 'You want to transfer rent money to your landlord\'s bank account.',
            sentenceWithBlank: '大家さんの口座に家賃を＿＿＿します。',
            options: ['振込 (furikomi)', '診察 (shinsatsu)', '郵送 (yuusou)', '記入 (kinyuu)'],
            answer: '振込 (furikomi)',
            explanation: '振込 (furikomi) is a bank transfer into someone\'s account (口座).'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build Polite Counter Requests',
        instructions: 'Put the tiles in order to speak smoothly at a service counter.',
        exercises: [
          {
            englishPrompt: 'I would like to send this package by airmail.',
            tiles: ['航空便で', 'この荷物を', '送りたいんですが。'],
            correctSentence: 'この荷物を航空便で送りたいんですが。',
            romaji: 'Kono nimotsu o koukuubin de okuritai n desu ga.',
            explanation: 'Object (この荷物を) + method (航空便で) + 送りたいんですが.'
          },
          {
            englishPrompt: 'Please take this medicine after meals.',
            tiles: ['飲んでください。', 'この薬を', '食後に'],
            correctSentence: '食後にこの薬を飲んでください。',
            romaji: 'Shokugo ni kono kusuri o nonde kudasai.',
            explanation: 'Time (食後に) + object (この薬を) + 飲んでください.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What do you bring to a Japanese 薬局 (pharmacy) to get prescription medicine?',
        audioText: '処方箋',
        options: [
          { label: '処方箋 (shohousen)', sublabel: 'The prescription written by the doctor', isCorrect: true },
          { label: '通帳 (tsuuchou)', sublabel: 'A bank passbook', isCorrect: false },
          { label: '書留 (kakitome)', sublabel: 'Registered mail', isCorrect: false }
        ],
        gentleTip: 'Clinic gives 処方箋 → Pharmacy gives 薬 (medicine)!'
      },
      {
        prompt: 'Which word means "bank transfer" on a Japanese ATM?',
        audioText: '振込',
        options: [
          { label: '振込 (furikomi)', sublabel: 'Transferring money to another account', isCorrect: true },
          { label: 'お引き出し (ohikidashi)', sublabel: 'Cash withdrawal', isCorrect: false },
          { label: 'お預け入れ (oazukeire)', sublabel: 'Cash deposit', isCorrect: false }
        ],
        gentleTip: '振込 = transfer, 引き出し = withdrawal, 預け入れ = deposit!'
      },
      {
        prompt: 'If a medicine bag says 食後 (shokugo), when should you take it?',
        audioText: '食後',
        options: [
          { label: 'After meals', sublabel: '食 (eat) + 後 (after)', isCorrect: true },
          { label: 'Before meals', sublabel: 'That is 食前 (shokuzen)', isCorrect: false },
          { label: 'Before sleeping', sublabel: 'That is 就寝前 (shuushinzen)', isCorrect: false }
        ],
        gentleTip: '前 = before, 後 = after!'
      }
    ]
  },
  {
    id: 'vol3-ch312',
    partNumber: 3,
    partTitle: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan (Chapters 41–60)',
    chapterNumber: 312,
    title: 'Volume 3 Complete N4 Mastery Reading & Workbook',
    subtitle: 'Put everything from Volume 3 together! Read two authentic N4 passages and test your mastery of conditionals, voice, giving/receiving, and kanji.',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'Look How Far You Have Come: The N4 Engine Room',
        body: [
          'Take a deep breath and look back at everything you can now understand and build. In Volume 1 and 2, you learned how to make simple sentences and basic past/て-forms. In Volume 3, you unlocked the real engine room of Japanese—the grammar that lets you tell stories, express emotion, and read real-world texts.',
          'Think about how all these pieces interlock in a single real-life paragraph! You can wrap whole stories inside relative clauses before a noun (私が去年出会った親切な人), distinguish between actions and resulting states (電気がついている vs. 電気をつけた), and show empathy or frustration through giving/receiving (手伝ってくれた) and passive voice (雨に降られた).',
          'You can now choose between all four conditionals (たら・ば・なら・と) with confidence, ask politely for permission using the causative (休ませていただけますか), and decode unfamiliar kanji by spotting their 7 radical positions and sound clues.',
          'In this final capstone chapter of Volume 3, we are going to put all of those tools to work together! First, you will read a warm personal story about a homestay experience in Kanazawa, followed by a practical neighborhood notice. After that, you will tackle two comprehensive workbook drills and sentence builders.',
          'Do not rush—read the Japanese aloud, notice how the particles and verb endings guide your eye, and celebrate every single sentence you understand without peeking at the English!'
        ],
        comparison: {
          leftLabel: 'Beginner N5 Sentence',
          leftText: 'きのう友達に会いました。ケーキを食べました。',
          rightLabel: 'Intermediate N4 Mastery',
          rightText: 'きのう会った友達が、おいしいケーキを作ってくれました！'
        },
        takeaway: 'Volume 3 N4 grammar connects ideas smoothly: relative clauses, voice, giving/receiving, conditionals, and time clauses all work together.'
      },
      {
        kind: 'reading',
        heading: 'Mastery Reading 1: A Rainy Day in Kanazawa',
        title: '金沢での忘れられない一日 (Kanazawa de no Wasurerarenai Ichinichi)',
        paragraphs: [
          {
            japanese: '先月、私は初めて金沢へ旅行に行きました。金沢に着いたとき、天気はよかったのですが、午後から急に雨に降られてしまいました。かさを持っていかなかったので、駅の近くのお店で小さいかさを買いました。',
            romaji: 'Sengetsu, watashi wa hajimete Kanazawa e ryokou ni ikimashita. Kanazawa ni tsuita toki, tenki wa yokatta no desu ga, gogo kara kyuu ni ame ni furarete shimaimashita. Kasa o motte ikanakatta no de, eki no chikaku no omise de chiisai kasa o kaimashita.',
            english: 'Last month, I went on a trip to Kanazawa for the first time. When I arrived in Kanazawa, the weather was good, but from the afternoon I suddenly got rained on. Since I had not brought an umbrella, I bought a small umbrella at a shop near the station.'
          },
          {
            japanese: 'そのあと、有名な兼六園へ行ってみましたが、道に迷ってしまいました。困っていたら、近くを歩いていた親切なおばあさんが、入口まで案内してくれました。おばあさんは「もし時間があったら、あそこのお茶屋さんで抹茶を飲んでみてね」と教えてくれました。',
            romaji: 'Sono ato, yuumei na Kenrokuen e itte mimashita ga, michi ni mayotte shimaimashita. Komatte itara, chikaku o aruite ita shinsetsu na obaasan ga, iriguchi made annai shite kuremashita. Obaasan wa "moshi jikan ga attara, asoko no ochayasan de matcha o nonde mite ne" to oshiete kuremashita.',
            english: 'After that, I tried going to the famous Kenrokuen Garden, but I got lost. When I was in trouble, a kind elderly woman who was walking nearby guided me to the entrance. She told me, "If you have time, try drinking matcha at that tea house over there."'
          },
          {
            japanese: '園の中に入ったとき、雨にぬれた緑の葉がとてもきれいに見えました。教えてもらったお茶屋さんでは、和菓子と抹茶をいただきました。雨に降られたけれど、人の優しさにふれて、忘れられない一日になりました。',
            romaji: 'En no naka ni haitta toki, ame ni nureta midori no ha ga totemo kirei ni miemashita. Oshiete moratta ochayasan de wa, wagashi to matcha o itadakimashita. Ame ni furareta keredo, hito no yasashisa ni furete, wasurerarenai ichinichi ni narimashita.',
            english: 'When I entered the garden, the green leaves wet from the rain looked very pretty. At the tea house she had told me about, I had Japanese sweets and matcha. Even though I got rained on, I was touched by people\'s kindness, and it became an unforgettable day.'
          }
        ],
        questions: [
          {
            question: 'Why did the writer buy an umbrella near the station?',
            options: [
              'Because they got rained on and had not brought one',
              'Because the elderly woman asked them to',
              'Because they wanted a souvenir from Kanazawa'
            ],
            answer: 'Because they got rained on and had not brought one'
          },
          {
            question: 'Who guided the writer to the entrance of Kenrokuen?',
            options: [
              'A kind elderly woman walking nearby',
              'A staff member at the tea house',
              'A friend who lives in Kanazawa'
            ],
            answer: 'A kind elderly woman walking nearby'
          },
          {
            question: 'How did the writer feel at the end of the day?',
            options: [
              'Happy and moved by people\'s kindness despite the rain',
              'Angry that it rained all afternoon',
              'Disappointed with the tea house'
            ],
            answer: 'Happy and moved by people\'s kindness despite the rain'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Mastery Reading 2: Apartment Community Notice',
        title: '住民のみなさまへ：大掃除のお知らせ (Notice to Residents: Big Cleaning Day)',
        paragraphs: [
          {
            japanese: '来週の日曜日、午前九時からマンションの階段と庭の掃除を行います。お時間がある方は、ぜひ参加してください。ほうきやゴミぶくろは、前日に管理室の前に並べておきます。',
            romaji: 'Raishuu no nichiyoubi, gozen kuji kara manshon no kaidan to niwa no souji o okonaimasu. Ojikan ga aru kata wa, zehi sanka shite kudasai. Houki ya gomibukuro wa, zenjitsu ni kanrishitsu no mae ni narabete okimasu.',
            english: 'Next Sunday from 9:00 AM, we will hold a cleaning of the apartment stairs and garden. Those who have time, please do participate. We will line up brooms and trash bags in front of the manager\'s office the day before.'
          },
          {
            japanese: 'なお、自転車置き場の古い自転車で、名前が書いてないものは来月かたづけます。まだ使う自転車には、今週中に名前を書いたシールをはっておいてください。もし雨が降ったら、掃除は来週に延期します。',
            romaji: 'Nao, jitensha okiba no furui jitensha de, namae ga kaite nai mono wa raigetsu katazukemasu. Mada tsukau jitensha ni wa, konshuujuu ni namae o kaita shiiru o hatte oite kudasai. Moshi ame ga futtara, souji wa raishuu ni enki shimasu.',
            english: 'Also, old bicycles in the bike area that do not have a name written on them will be cleared away next month. For bicycles you still use, please stick a sticker with your name on them sometime this week. If it rains, the cleaning will be postponed to next week.'
          }
        ],
        questions: [
          {
            question: 'Where will the brooms and trash bags be prepared the day before?',
            options: [
              'In front of the manager\'s office (管理室の前)',
              'In the bicycle parking area',
              'At the post office'
            ],
            answer: 'In front of the manager\'s office (管理室の前)'
          },
          {
            question: 'What happens if it rains next Sunday?',
            options: [
              'The cleaning will be postponed to the following week',
              'Everyone will clean indoors only',
              'Bicycles will be cleared away early'
            ],
            answer: 'The cleaning will be postponed to the following week'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'N4 Comprehensive Grammar Review (Part 1)',
        instructions: 'Choose the best answer combining all Volume 3 grammar points.',
        exercises: [
          {
            prompt: 'Say: "The ramen shop that Tanaka-san recommended was delicious."',
            sentenceWithBlank: '田中さん＿＿＿おすすめしてくれたラーメン屋はおいしかったです。',
            options: ['は', 'が', 'を', 'に'],
            answer: 'が',
            explanation: 'Inside a relative clause modifying ラーメン屋, use が (never は) for the subject!'
          },
          {
            prompt: 'Say: "Look! You can see fireworks from the balcony!"',
            sentenceWithBlank: '見て！ベランダから花火が＿＿＿よ！',
            options: ['見えます', '見られます', '見ます', '見せます'],
            answer: '見えます',
            explanation: 'Fireworks naturally appearing in your field of view use 見えます.'
          },
          {
            prompt: 'Say: "I was forced to sing a song at the party."',
            sentenceWithBlank: 'パーティーで歌を＿＿＿。',
            options: ['歌わされました', '歌わせてあげました', '歌われました', '歌えました'],
            answer: '歌わされました',
            explanation: 'Causative-passive ("was made to sing"): 歌う → 歌わせられる → short form 歌わされました.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'N4 Comprehensive Grammar Review (Part 2)',
        instructions: 'Test your timing, conditionals, and transitivity accuracy.',
        exercises: [
          {
            prompt: 'Say: "Before leaving the house, I checked the weather forecast."',
            sentenceWithBlank: '家を＿＿＿前に、天気予報を見ました。',
            options: ['出る', '出た', '出て', '出'],
            answer: '出る',
            explanation: '前に ALWAYS takes the Dictionary Form (出る), even when the main sentence is past.'
          },
          {
            prompt: 'Say: "If you are going to buy a camera, that store is cheap."',
            sentenceWithBlank: 'カメラを買う＿＿＿、あの店が安いですよ。',
            options: ['なら', 'と', 'れば', 'たら'],
            answer: 'なら',
            explanation: 'Giving advice about someone\'s plan before they do it uses なら.'
          },
          {
            prompt: 'Say: "The air conditioner is turned off." (Current state)',
            sentenceWithBlank: '部屋のエアコンが＿＿＿います。',
            options: ['消えて', '消して', '消されて', '消させて'],
            answer: '消えて',
            explanation: 'エアコンが uses が, so pair it with the intransitive verb 消える + ている → 消えています.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Master Sentence Builder (Part 1)',
        instructions: 'Arrange the tiles into complex, natural N4 sentences.',
        exercises: [
          {
            englishPrompt: 'After finishing dinner, I will try calling my friend.',
            tiles: ['電話して', '晩ごはんを', '食べたあとで、', '友達に', 'みます。'],
            correctSentence: '晩ごはんを食べたあとで、友達に電話してみます。',
            romaji: 'Bangohan o tabeta ato de, tomodachi ni denwa shite mimasu.',
            explanation: 'Time clause (晩ごはんを食べたあとで、) + 友達に + 電話してみます.'
          },
          {
            englishPrompt: 'My teacher kindly corrected the essay that I wrote.',
            tiles: ['作文を', '先生が', '直してくれました。', '私が書いた'],
            correctSentence: '私が書いた作文を先生が直してくれました。',
            romaji: 'Watashi ga kaita sakubun o sensei ga naoshite kuremashita.',
            explanation: 'Relative clause (私が書いた作文を) + kind doer (先生が) + 直してくれました.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Master Sentence Builder (Part 2)',
        instructions: 'One final set of N4 sentences—you have got this!',
        exercises: [
          {
            englishPrompt: 'I fell asleep with the window left open, so I caught a cold.',
            tiles: ['風邪をひきました。', '開けたまま', '寝てしまったので、', '窓を'],
            correctSentence: '窓を開けたまま寝てしまったので、風邪をひきました。',
            romaji: 'Mado o aketa mama nete shimatta no de, kaze o hikimashita.',
            explanation: '窓を開けたまま (left open) + 寝てしまったので (reason) + 風邪をひきました.'
          },
          {
            englishPrompt: 'Could you please let me take a day off tomorrow?',
            tiles: ['いただけますか。', '休ませて', '明日、'],
            correctSentence: '明日、休ませていただけますか。',
            romaji: 'Ashita, yasumasete itadakemasu ka.',
            explanation: '明日、 + causative 休ませて + polite いただけますか.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which sentence correctly combines a relative clause and てくれる?',
        audioText: '母が作ってくれたお弁当はおいしいです',
        options: [
          { label: '母が作ってくれたお弁当はおいしいです。', sublabel: 'が inside the clause, は after the whole noun phrase', isCorrect: true },
          { label: '母は作ってあげたお弁当はおいしいです。', sublabel: 'Uses は inside clause and あげた for mom-to-me', isCorrect: false },
          { label: 'お弁当母が作ってくれたはおいしいです。', sublabel: 'Noun placed before description', isCorrect: false }
        ],
        gentleTip: 'Description first with が, noun at the end, then は for the main topic!'
      },
      {
        prompt: 'What is the difference between 開けておきます and 開けてあります?',
        audioText: '窓を開けておきます、窓が開けてあります',
        options: [
          { label: 'おきます = I will open it in advance; あります = it has been opened and is open now', sublabel: 'Action in advance vs. prepared state', isCorrect: true },
          { label: 'They are completely identical', sublabel: 'Different perspectives: future action vs. current state', isCorrect: false },
          { label: 'あります means "try opening"', sublabel: 'That is 開けてみます', isCorrect: false }
        ],
        gentleTip: 'ておく = doing ahead of time; てある = already done and sitting ready!'
      },
      {
        prompt: 'Which conditional is forbidden before a polite request like 〜てください?',
        audioText: '駅に着いたら、電話してください',
        options: [
          { label: 'と (e.g., 着くと)', sublabel: 'Use たら (着いたら) instead!', isCorrect: true },
          { label: 'たら (e.g., 着いたら)', sublabel: 'たら works great with requests', isCorrect: false },
          { label: 'なら (e.g., 行くなら)', sublabel: 'なら can also precede advice/requests', isCorrect: false }
        ],
        gentleTip: 'Never put commands, requests, or wishes after と—reach for たら!'
      }
    ]
  }
];
