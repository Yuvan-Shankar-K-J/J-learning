import type { BookChapter } from './types';

export const VOLUME_1_PART3: BookChapter[] = [
  {
    id: 'v1-ch219',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 219,
    title: 'Pitch Accent & Natural Rhythm',
    subtitle: 'How high and low musical steps make your Japanese sound calm, clear, and natural.',
    tag: 'Orientation',
    pages: [
      {
        kind: 'concept',
        heading: 'Japanese Moves Like Gentle Musical Steps',
        body: [
          'If you have ever listened to spoken Japanese and noticed a smooth, steady drumbeat, you were hearing two secrets working together: even rhythm and pitch accent. Unlike English, where we punch one syllable louder and stretch it out, Japanese gives every single beat—called a mora—the exact same amount of time.',
          'Instead of making a syllable louder, Japanese raises or lowers the musical pitch of your voice. Think of it like stepping up or stepping down on two piano keys. You do not need to sing loudly; you simply let your voice step smoothly between a comfortable low note and a bright high note.',
          'Even better, you do not have to stress about memorizing pitch for every word on day one. Context almost always makes your meaning clear. Learning a few famous pairs early simply trains your ear to hear the music of Japanese, and that makes your speaking sound wonderfully natural.'
        ],
        comparison: {
          leftLabel: 'English Stress',
          leftText: 'One syllable gets louder, longer, and heavier (e.g., "ba-NA-na").',
          rightLabel: 'Japanese Pitch',
          rightText: 'Every beat stays the same length, and the voice steps smoothly up or down.'
        },
        takeaway: 'Keep every Japanese beat even in length, and let your voice glide gently up or down in pitch rather than punching syllables louder.'
      },
      {
        kind: 'items',
        heading: 'Famous Pitch Pairs to Train Your Ear',
        intro: 'Here are six everyday words that share the exact same hiragana spelling. Listen closely to where the pitch starts high and where it steps up!',
        itemType: 'vocab',
        items: [
          {
            id: 'pitch-hashi-chopsticks',
            japanese: 'はし (箸)',
            romaji: 'HA-shi',
            english: 'chopsticks',
            whyAndHow: 'Starts HIGH on "ha" and drops down to "shi". Imagine your hand dropping down to pick up food with chopsticks.',
            audioText: 'はし'
          },
          {
            id: 'pitch-hashi-bridge',
            japanese: 'はし (橋)',
            romaji: 'ha-SHI',
            english: 'bridge',
            whyAndHow: 'Starts LOW on "ha" and steps UP to "shi" (and drops on a following particle like "ga"). Imagine walking up onto a curved bridge.',
            audioText: 'はし'
          },
          {
            id: 'pitch-ame-rain',
            japanese: 'あめ (雨)',
            romaji: 'A-me',
            english: 'rain',
            whyAndHow: 'Starts HIGH on "a" and falls down to "me", just like raindrops falling from the sky.',
            audioText: 'あめ'
          },
          {
            id: 'pitch-ame-candy',
            japanese: 'あめ (飴)',
            romaji: 'a-ME',
            english: 'candy / sweet',
            whyAndHow: 'Starts LOW on "a" and rises to "me", staying high if a particle follows. Think of your spirits lifting when someone offers you candy.',
            audioText: 'あめ'
          },
          {
            id: 'pitch-ima-now',
            japanese: 'いま (今)',
            romaji: 'I-ma',
            english: 'now',
            whyAndHow: 'Starts HIGH on "i" and steps down to "ma". You will hear this constantly when people talk about what they are doing right now.',
            audioText: 'いま'
          },
          {
            id: 'pitch-ima-livingroom',
            japanese: 'いま (居間)',
            romaji: 'i-MA',
            english: 'living room',
            whyAndHow: 'Starts LOW on "i" and steps UP to "ma", staying level if you add "ni" or "ga".',
            audioText: 'いま'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Keeping Every Beat Even (Mora Rhythm)',
        formula: '1 Hiragana Character = 1 Equal Beat (Including ん and っ)',
        formulaMeaning: 'Every sound unit gets the exact same time on the clock.',
        whyItWorks: 'In English, we often swallow short vowels or rush through double consonants. In Japanese, the nasal "ん" (n) and the tiny pause "っ" each get one full beat of their own. Clapping softly as you speak helps you lock in this calm, steady rhythm.',
        examples: [
          {
            japanese: 'きって',
            romaji: 'ki-t-te (3 beats)',
            english: 'postage stamp',
            breakdown: 'Beat 1: ki · Beat 2: tiny silent hold (っ) · Beat 3: te'
          },
          {
            japanese: 'きて',
            romaji: 'ki-te (2 beats)',
            english: 'please come',
            breakdown: 'Beat 1: ki · Beat 2: te — notice how dropping one beat changes the word completely!'
          },
          {
            japanese: 'にほん',
            romaji: 'ni-ho-n (3 beats)',
            english: 'Japan',
            breakdown: 'Beat 1: ni · Beat 2: ho · Beat 3: n (give the "n" its own full beat)'
          },
          {
            japanese: 'おばあさん',
            romaji: 'o-ba-a-sa-n (5 beats)',
            english: 'grandmother',
            breakdown: 'Beat 1: o · Beat 2: ba · Beat 3: a (hold the vowel!) · Beat 4: sa · Beat 5: n'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Do Not Worry About Being Perfect!',
        tipTitle: 'Regional Accents Exist in Japan Too',
        body: [
          'Here is a comforting secret: even native Japanese speakers do not all use the exact same pitch patterns! The patterns you just learned come from standard Tokyo Japanese, which is what you hear on national news.',
          'If you travel to Osaka or Kyoto in western Japan, people happily flip many of those pitches around. For example, in Osaka, "bridge" and "chopsticks" often sound almost the opposite of Tokyo! Everyone still understands each other because the rest of the sentence gives away the meaning.',
          'So relax and enjoy the rhythm. If you keep your beats even and hold long vowels for two full beats, people will understand you warmly anywhere in Japan.'
        ],
        commonMistake: {
          wrong: 'Rushing through long vowels like "obasan" (aunt) when you mean "obaasan" (grandmother).',
          right: 'Giving every vowel and "n" its own calm, full beat: o-ba-a-sa-n.',
          why: 'In Japanese, vowel length changes meaning much more often than pitch does, so steady timing is your best friend!'
        }
      },
      {
        kind: 'dialogue',
        heading: 'At the Dinner Table on a Rainy Evening',
        setting: 'Kenji and Mika are setting the table while rain taps against the window.',
        lines: [
          {
            speaker: 'Mika',
            japanese: 'あ、そとは あめだね。',
            romaji: 'A, soto wa ame da ne.',
            english: 'Oh, it is raining outside, isn’t it?'
          },
          {
            speaker: 'Kenji',
            japanese: 'ほんとうだ。あ、はしを とってくれる？',
            romaji: 'Hontō da. A, hashi o totte kureru?',
            english: 'You’re right. Oh, could you pass me the chopsticks?'
          },
          {
            speaker: 'Mika',
            japanese: 'はい、どうぞ。ごはんの あとで あめを たべる？',
            romaji: 'Hai, dōzo. Gohan no ato de ame o taberu?',
            english: 'Here you go. Do you want to eat some candy after dinner?'
          },
          {
            speaker: 'Kenji',
            japanese: 'うん、たべる！いま いまに もってくるよ。',
            romaji: 'Un, taberu! Ima ima ni motte kuru yo.',
            english: 'Yes, I’ll have some! I’ll bring it to the living room right now.'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Rhythm & Pitch Check',
        instructions: 'Choose the best answer to complete each rhythm or pitch question.',
        exercises: [
          {
            prompt: 'Which word starts HIGH on the first beat and drops down on the second beat?',
            sentenceWithBlank: '___ (chopsticks) starts high and steps down.',
            options: ['はし (箸 · HA-shi)', 'はし (橋 · ha-SHI)', 'あめ (飴 · a-ME)'],
            answer: 'はし (箸 · HA-shi)',
            explanation: 'Chopsticks (はし) starts high on "ha" and drops down to "shi".'
          },
          {
            prompt: 'How many equal beats (morae) are in the word にほん (Japan)?',
            sentenceWithBlank: 'にほん has ___ equal beats.',
            options: ['2 beats', '3 beats', '4 beats'],
            answer: '3 beats',
            explanation: 'に (1) + ほ (2) + ん (3) = 3 equal beats. Remember that ん always gets its own beat!'
          },
          {
            prompt: 'Which word means "rain" and drops in pitch like falling raindrops?',
            sentenceWithBlank: '___ (rain) starts high on "a" and drops on "me".',
            options: ['あめ (雨 · A-me)', 'あめ (飴 · a-ME)', 'いま (居間 · i-MA)'],
            answer: 'あめ (雨 · A-me)',
            explanation: 'Rain (あめ) starts high on "a" and drops down to "me".'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What makes Japanese word rhythm sound natural?',
        audioText: 'にほんご',
        options: [
          { label: 'Giving every beat (mora) the exact same length', isCorrect: true },
          { label: 'Making the stressed syllable much louder and longer', isCorrect: false },
          { label: 'Skipping the final "n" sound', isCorrect: false }
        ],
        gentleTip: 'Think of a steady metronome: every hiragana beat—including ん and っ—gets one equal tick!'
      },
      {
        prompt: 'In standard Tokyo Japanese, how is はし (bridge) pronounced?',
        audioText: 'はし',
        options: [
          { label: 'Low on "ha", stepping up to "shi"', isCorrect: true },
          { label: 'High on "ha", dropping down to "shi"', isCorrect: false },
          { label: 'Both beats whispered', isCorrect: false }
        ],
        gentleTip: 'Bridge (はし) steps UP like walking onto a bridge, while chopsticks (はし) steps DOWN.'
      },
      {
        prompt: 'How many beats does the word きって (stamp) have?',
        audioText: 'きって',
        options: [
          { label: '3 equal beats (ki - pause - te)', isCorrect: true },
          { label: '2 beats (ki - te)', isCorrect: false },
          { label: '4 beats', isCorrect: false }
        ],
        gentleTip: 'The small っ holds the consonant for one full beat, turning 2 beats into 3!'
      },
      {
        prompt: 'What happens if you shorten おばあさん (grandmother) to おばさん?',
        audioText: 'おばあさん',
        options: [
          { label: 'It changes the meaning to "aunt" or "middle-aged woman"', isCorrect: true },
          { label: 'It becomes more polite', isCorrect: false },
          { label: 'Nothing changes at all', isCorrect: false }
        ],
        gentleTip: 'Holding long vowels for their full two beats keeps your meaning crystal clear.'
      }
    ]
  },
  {
    id: 'v1-ch220',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 220,
    title: 'Hiragana Writing & Stroke Order Clinic',
    subtitle: 'Master tricky curves, look-alike letters, and why computer fonts look different from handwriting.',
    tag: 'Hiragana',
    pages: [
      {
        kind: 'concept',
        heading: 'Why Stroke Order & Font Styles Matter',
        body: [
          'If you have ever looked at a Japanese book or website and thought, "Wait, why does my textbook draw き with a gap, while my phone connects it into one loop?", you are not imagining things! Japanese has two main visual styles: printed textbook/brush style (called Kyōkasho-tai) and clean screen style (called Gothic).',
          'When you write by hand, following the traditional stroke order from top to bottom and left to right is like following the grain of wood. Your hand naturally flows into the next stroke, your letters stay balanced, and Japanese readers can recognize your handwriting right away—even if you write quickly.',
          'In this clinic, we will clear up the biggest font surprises and tame the look-alike hiragana twins so you can read any font and write with confidence.'
        ],
        comparison: {
          leftLabel: 'Handwritten / Textbook Style',
          leftText: 'き and さ have a small open gap before the bottom curve, showing where the brush lifted.',
          rightLabel: 'Phone / Computer Gothic Font',
          rightText: 'き and さ connect the vertical line straight into the bottom loop as one smooth curve.'
        },
        takeaway: 'Both font styles mean the exact same letter! When writing by hand, lifting your pen for the bottom curve of き and さ keeps your handwriting neat and classic.'
      },
      {
        kind: 'items',
        heading: 'The Top 6 Font & Stroke Surprises',
        intro: 'Keep an eye on these six characters—they are the ones that surprise beginners most when switching between screens and paper.',
        itemType: 'kana',
        items: [
          {
            id: 'clinic-ki',
            japanese: 'き',
            romaji: 'ki',
            english: '4 strokes in handwriting',
            whyAndHow: 'Draw two horizontal bars (top to bottom), slice down with a slight curve, then lift your pen and draw the bottom smile. Screens often connect strokes 3 and 4.',
            audioText: 'き'
          },
          {
            id: 'clinic-sa',
            japanese: 'さ',
            romaji: 'sa',
            english: '3 strokes in handwriting',
            whyAndHow: 'Just like き, but with only ONE horizontal bar on top! Lift your pen before drawing the bottom curve.',
            audioText: 'さ'
          },
          {
            id: 'clinic-ri',
            japanese: 'り',
            romaji: 'ri',
            english: '2 strokes in handwriting',
            whyAndHow: 'Left stroke goes down with a tiny upward flick; right stroke is taller and curves gently left. Many computer fonts connect them into one U-shape.',
            audioText: 'り'
          },
          {
            id: 'clinic-so',
            japanese: 'そ',
            romaji: 'so',
            english: '1 continuous zigzag stroke',
            whyAndHow: 'In modern handwriting, そ is one smooth stroke: zig across, zag down-left, zig across, and curve into a C-shape. Older fonts show a tiny separate tick on top.',
            audioText: 'そ'
          },
          {
            id: 'clinic-fu',
            japanese: 'ふ',
            romaji: 'fu',
            english: '4 balanced parts',
            whyAndHow: 'Top dot, gentle middle hook, left dot, right dot. In fast screen fonts, the middle can look like a wavy line, so practice the 4-part balance.',
            audioText: 'ふ'
          },
          {
            id: 'clinic-yu',
            japanese: 'ゆ',
            romaji: 'yu',
            english: '2 strokes (loop, then slice)',
            whyAndHow: 'First draw the big curved loop starting from the left and sweeping around; second, draw the vertical line straight down through the middle.',
            audioText: 'ゆ'
          }
        ]
      },
      {
        kind: 'items',
        heading: 'Taming the Look-Alike Twins',
        intro: 'Some hiragana look like cousins wearing the same coat. Notice the tiny tail or loop that tells them apart!',
        itemType: 'kana',
        items: [
          {
            id: 'twin-nu-me',
            japanese: 'ぬ vs め',
            romaji: 'nu vs me',
            english: 'Loop tail vs. no loop',
            whyAndHow: 'Both start with a diagonal stroke and a big sweeping curve. ぬ (nu) finishes with a cute little loop ("nu" has a loop!), while め (me) stops cleanly.',
            audioText: 'ぬ、め'
          },
          {
            id: 'twin-wa-re-ne',
            japanese: 'わ vs れ vs ね',
            romaji: 'wa vs re vs ne',
            english: 'Curve, kick, or loop',
            whyAndHow: 'All three start with a straight vertical line and a Z-shaped cross. わ (wa) curves inward like a round belly; れ (re) kicks outward; ね (ne) ties a neat little loop!',
            audioText: 'わ、れ、ね'
          },
          {
            id: 'twin-a-o',
            japanese: 'あ vs お',
            romaji: 'a vs o',
            english: 'Crossed loop vs. dot on the right',
            whyAndHow: 'あ (a) has a curved vertical stroke and a loop that crosses itself like the letter "a". お (o) bends sharply at the bottom and adds a floating dot on the top right.',
            audioText: 'あ、お'
          },
          {
            id: 'twin-ha-ho',
            japanese: 'は vs ほ',
            romaji: 'ha vs ho',
            english: 'One crossbar vs. two crossbars',
            whyAndHow: 'は (ha) has one horizontal bar on the right and a loop. ほ (ho) has TWO horizontal bars, and the vertical line does not poke above the top bar!',
            audioText: 'は、ほ'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'How to Make Your Handwriting Look Calm & Balanced',
        tipTitle: 'The Secret of the Invisible Square',
        body: [
          'In Japanese elementary schools, children practice hiragana inside a square box divided into four tiny quarters. Why? Because every character—whether simple like く or curvy like ぬ—is meant to fill roughly the same square space.',
          'Try not to squish narrow letters like い or り too thin, and try not to stretch wide letters like む or お too far out. Imagine each character sitting comfortably in the center of its own cozy square room.',
          'Also pay attention to the three stroke endings: a firm stop (tome), a gentle fade-out sweep (harai), and a tiny upward bounce (hane) like at the bottom of the left stroke in は, け, and に. That tiny bounce shows your pen is ready to jump to the next stroke!'
        ],
        commonMistake: {
          wrong: 'Letting the vertical line in ほ poke above the top horizontal bar (like ま).',
          right: 'Starting the vertical line of ほ right AT the top bar, never above it.',
          why: 'Keeping the top flat in ほ (and poking above in ま) is a classic detail that makes your handwriting look crisp and accurate.'
        }
      },
      {
        kind: 'workbook_fill',
        heading: 'Look-Alike & Font Detective',
        instructions: 'Pick the correct hiragana or writing tip for each question.',
        exercises: [
          {
            prompt: 'Which character has TWO horizontal bars on top and a flat top on the right side?',
            sentenceWithBlank: 'The character ___ looks like は with an extra top bar.',
            options: ['ほ (ho)', 'ま (ma)', 'よ (yo)'],
            answer: 'ほ (ho)',
            explanation: 'ほ (ho) has two horizontal bars on the right side and its vertical line stops right at the top bar.'
          },
          {
            prompt: 'How do you tell ぬ (nu) apart from め (me)?',
            sentenceWithBlank: '___ finishes with a little loop at the end.',
            options: ['ぬ (nu)', 'め (me)', 'の (no)'],
            answer: 'ぬ (nu)',
            explanation: 'Remember: "nu" has a loop at the tail, while め (me) ends cleanly without a loop.'
          },
          {
            prompt: 'In the trio わ・れ・ね, which one kicks outward at the bottom right?',
            sentenceWithBlank: '___ kicks outward instead of curving in or looping.',
            options: ['れ (re)', 'わ (wa)', 'ね (ne)'],
            answer: 'れ (re)',
            explanation: 'わ curves inward, ね ties a loop, and れ kicks outward to the right.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Spot the Right Word',
        instructions: 'Arrange the hiragana tiles to spell each everyday word cleanly.',
        exercises: [
          {
            englishPrompt: 'flower (ha-na)',
            tiles: ['な', 'は'],
            correctSentence: 'はな',
            romaji: 'hana',
            explanation: 'は (ha) + な (na) spells はな (flower).'
          },
          {
            englishPrompt: 'glasses (me-ga-ne)',
            tiles: ['ね', 'が', 'め'],
            correctSentence: 'めがね',
            romaji: 'megane',
            explanation: 'め (me, no loop) + が (ga) + ね (ne, with loop) spells めがね (glasses).'
          },
          {
            englishPrompt: 'dog (i-nu)',
            tiles: ['ぬ', 'い'],
            correctSentence: 'いぬ',
            romaji: 'inu',
            explanation: 'い (i) + ぬ (nu, with the cute loop!) spells いぬ (dog).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Why do き and さ look connected on phones but have a gap in textbooks?',
        audioText: 'き、さ',
        options: [
          { label: 'They are the same letters shown in two different font styles', isCorrect: true },
          { label: 'One is hiragana and the other is katakana', isCorrect: false },
          { label: 'The connected one has a completely different sound', isCorrect: false }
        ],
        gentleTip: 'Gothic screen fonts connect the curve, while handwritten/textbook style leaves a small gap.'
      },
      {
        prompt: 'Which character has a little loop at the end of its second stroke?',
        audioText: 'ぬ',
        options: [
          { label: 'ぬ (nu)', isCorrect: true },
          { label: 'め (me)', isCorrect: false },
          { label: 'わ (wa)', isCorrect: false }
        ],
        gentleTip: 'Think "nu has a loop!"—め (me) looks almost identical except it has no loop.'
      },
      {
        prompt: 'In what order do you draw the 2 strokes of ゆ (yu)?',
        audioText: 'ゆ',
        options: [
          { label: 'Big curved loop first, vertical line second', isCorrect: true },
          { label: 'Vertical line first, loop second', isCorrect: false },
          { label: 'Right dot first, then the circle', isCorrect: false }
        ],
        gentleTip: 'Draw the sweeping loop first, then slice straight down through it.'
      },
      {
        prompt: 'Which character in the わ・れ・ね group has a loop at the bottom right?',
        audioText: 'ね',
        options: [
          { label: 'ね (ne)', isCorrect: true },
          { label: 'わ (wa)', isCorrect: false },
          { label: 'れ (re)', isCorrect: false }
        ],
        gentleTip: 'ね (ne) ties a neat little knot/loop, わ (wa) curves in, and れ (re) kicks out.'
      }
    ]
  },
  {
    id: 'v1-ch221',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 221,
    title: 'Polite vs. Friendly Self-Introductions',
    subtitle: 'How to introduce yourself warmly in a classroom, a hobby club, or a host family’s living room.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Two Warm Ways to Say "Nice to Meet You"',
        body: [
          'Meeting new people in Japan is a lot like choosing what to wear: you pick the style that fits the room! When you meet a teacher, a host parent, or a whole class for the first time, polite Japanese (desu / masu style) wraps your words in respect and warmth.',
          'When you join a school club, chat with classmates your own age, or talk to younger kids, switching to friendly casual Japanese feels open and relaxed. You do not need to memorize two different languages—just a few small swaps at the end of your sentences!',
          'In this chapter, you will learn how to glide smoothly between polite and friendly introductions so you always feel right at home.'
        ],
        comparison: {
          leftLabel: 'Polite (Class, Teachers, Host Parents)',
          leftText: 'はじめまして。わたしは アレックス です。よろしく おねがいします。',
          rightLabel: 'Friendly (Peers, Club Friends, Kids)',
          rightText: 'はじめまして！アレックス だよ。よろしくね！'
        },
        takeaway: 'Start with polite です and よろしくおねがいします when meeting adults or groups, and soften to だよ and よろしくね with new friends your own age.'
      },
      {
        kind: 'items',
        heading: 'Key Phrases for Introductions',
        intro: 'Mix and match these friendly building blocks to share your name, where you are from, and what you enjoy.',
        itemType: 'vocab',
        items: [
          {
            id: 'intro-hajimemashite',
            japanese: 'はじめまして',
            romaji: 'hajimemashite',
            english: 'Nice to meet you (for the first time)',
            whyAndHow: 'Used in BOTH polite and casual introductions! You only say it the very first time you meet someone.',
            audioText: 'はじめまして'
          },
          {
            id: 'intro-tomoushimasu',
            japanese: '〜と もうします',
            romaji: '~ to mōshimasu',
            english: 'My name is ~ (extra polite)',
            whyAndHow: 'A lovely, respectful way to give your name to teachers, host parents, or in a formal speech.',
            audioText: 'ともうします'
          },
          {
            id: 'intro-tteyondene',
            japanese: '〜って よんでね',
            romaji: '~ tte yonde ne',
            english: 'Please call me ~ (friendly)',
            whyAndHow: 'Great for sharing a nickname with new friends or club members!',
            audioText: 'ってよんでね'
          },
          {
            id: 'intro-shusshin',
            japanese: '〜しゅっしん です',
            romaji: '~ shusshin desu',
            english: 'I am from ~ (hometown / country)',
            whyAndHow: 'Put your city or country before しゅっしん. In casual speech, swap です for だよ!',
            audioText: 'しゅっしんです'
          },
          {
            id: 'intro-yoroshiku-polite',
            japanese: 'よろしく おねがいします',
            romaji: 'yoroshiku onegaishimasu',
            english: 'Please be kind to me / Nice to meet you',
            whyAndHow: 'The classic polite closing line after introducing yourself, accompanied by a gentle bow.',
            audioText: 'よろしくおねがいします'
          },
          {
            id: 'intro-yoroshikune',
            japanese: 'よろしくね',
            romaji: 'yoroshiku ne',
            english: 'Nice to meet you! (friendly)',
            whyAndHow: 'Short, bright, and warm—perfect when chatting one-on-one with a peer.',
            audioText: 'よろしくね'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Building Your 3-Step Introduction',
        formula: 'はじめまして ＋ [Name] です／だよ ＋ [Hometown] しゅっしん です／だよ ＋ よろしく！',
        formulaMeaning: 'Greeting + Name + Where you are from + Warm closing',
        whyItWorks: 'Japanese introductions follow a simple, welcoming rhythm. Even three short sentences sound complete, polite, and easy for listeners to follow.',
        examples: [
          {
            japanese: 'はじめまして。エマと もうします。カナダしゅっしんです。よろしく おねがいします。',
            romaji: 'Hajimemashite. Ema to mōshimasu. Kanada shusshin desu. Yoroshiku onegaishimasu.',
            english: 'Nice to meet you. My name is Emma. I am from Canada. Please take care of me.',
            breakdown: 'Polite version: perfect for a host family or first day of class.'
          },
          {
            japanese: 'はじめまして！レオだよ。サッカーが すきだよ。よろしくね！',
            romaji: 'Hajimemashite! Reo da yo. Sakkā ga suki da yo. Yoroshiku ne!',
            english: 'Nice to meet you! I’m Leo. I like soccer. Nice to meet you!',
            breakdown: 'Friendly version: drops わたしは and uses だよ and ね for a clubmate.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Smiling, Bowing & Dropping "Watashi"',
        tipTitle: 'Why You Rarely Hear "Watashi" in Casual Chat',
        body: [
          'In your very first polite introduction, saying "わたしは [Name] です" is completely fine and clear. However, once you start chatting casually with friends, you will notice that Japanese speakers almost never say わたし (I) over and over.',
          'Because you are pointing to yourself or talking about your own name, everyone already knows you mean "I"! Dropping わたしは and simply saying "エマだよ" (I’m Emma!) sounds much warmer and more natural.',
          'Also remember the gentle bow: a small, relaxed nod of the head and shoulders when you say よろしくおねがいします shows friendliness and respect—no stiff 90-degree bow needed!'
        ],
        commonMistake: {
          wrong: 'Saying "わたしは よろしく おねがいします" or using "だよ" with a teacher you just met.',
          right: 'Keep "よろしく おねがいします" by itself, and save "だよ / よろしくね" for peers and friends.',
          why: 'Matching your ending to the listener shows thoughtful social awareness—and people will appreciate your effort!'
        }
      },
      {
        kind: 'dialogue',
        heading: 'Two Introductions in One Afternoon',
        setting: 'Maya meets her homestay mother, Mrs. Tanaka, and then meets Mrs. Tanaka’s teenage daughter, Yui.',
        lines: [
          {
            speaker: 'Maya',
            japanese: 'はじめまして。マヤと もうします。よろしく おねがいします。',
            romaji: 'Hajimemashite. Maya to mōshimasu. Yoroshiku onegaishimasu.',
            english: 'Nice to meet you. My name is Maya. Thank you for having me.'
          },
          {
            speaker: 'Mrs. Tanaka',
            japanese: 'ようこそ！たなかです。ゆっくり してね。こちらは むすめの ゆいです。',
            romaji: 'Yōkoso! Tanaka desu. Yukkuri shite ne. Kochira wa musume no Yui desu.',
            english: 'Welcome! I’m Tanaka. Make yourself at home. This is my daughter, Yui.'
          },
          {
            speaker: 'Yui',
            japanese: 'はじめまして！ゆいだよ。マヤちゃんって よんで いい？',
            romaji: 'Hajimemashite! Yui da yo. Maya-chan tte yonde ii?',
            english: 'Nice to meet you! I’m Yui. Can I call you Maya-chan?'
          },
          {
            speaker: 'Maya',
            japanese: 'うん、マヤって よんでね！よろしくね。',
            romaji: 'Un, Maya tte yonde ne! Yoroshiku ne.',
            english: 'Yes, please call me Maya! Nice to meet you!'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Choose the Right Tone',
        instructions: 'Pick the ending that fits the situation best.',
        exercises: [
          {
            prompt: 'You are introducing yourself to your new Japanese teacher in front of the class.',
            sentenceWithBlank: 'はじめまして。サムです。よろしく ___。',
            options: ['おねがいします', 'ね', 'だよ'],
            answer: 'おねがいします',
            explanation: 'With a teacher or in front of a class, polite よろしくおねがいします is the natural choice.'
          },
          {
            prompt: 'You are chatting with a friendly teammate your own age at a school club.',
            sentenceWithBlank: '「アレックス」___ よんでね！',
            options: ['って', 'ともうします', 'しゅっしん'],
            answer: 'って',
            explanation: '〜って よんでね means "Please call me ~" and sounds super friendly.'
          },
          {
            prompt: 'You want to tell your host family politely where you are from.',
            sentenceWithBlank: 'アメリカ ___ です。',
            options: ['しゅっしん', 'よろしく', 'はじめまして'],
            answer: 'しゅっしん',
            explanation: '[Place] + しゅっしんです means "I am from [Place]."'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which greeting is used in BOTH polite and casual first-time introductions?',
        audioText: 'はじめまして',
        options: [
          { label: 'はじめまして', isCorrect: true },
          { label: 'ともうします', isCorrect: false },
          { label: 'よろしくね', isCorrect: false }
        ],
        gentleTip: 'はじめまして works everywhere when meeting someone for the very first time!'
      },
      {
        prompt: 'How do you say "Please call me Leo" to a new friend?',
        audioText: 'レオってよんでね',
        options: [
          { label: 'レオって よんでね', isCorrect: true },
          { label: 'レオと もうします', isCorrect: false },
          { label: 'レオしゅっしんです', isCorrect: false }
        ],
        gentleTip: '〜って よんでね is a warm, friendly way to share your name or nickname.'
      },
      {
        prompt: 'What does 〜しゅっしんです mean?',
        audioText: 'しゅっしんです',
        options: [
          { label: 'I am from ~ (hometown/country)', isCorrect: true },
          { label: 'My hobby is ~', isCorrect: false },
          { label: 'I live in room ~', isCorrect: false }
        ],
        gentleTip: 'Put your city or country right before しゅっしんです.'
      },
      {
        prompt: 'Which closing is best when meeting your host mother for the first time?',
        audioText: 'よろしくおねがいします',
        options: [
          { label: 'よろしく おねがいします', isCorrect: true },
          { label: 'よろしくね', isCorrect: false },
          { label: 'おはよう', isCorrect: false }
        ],
        gentleTip: 'Save よろしくね for peers and friends; use よろしくおねがいします with adults and hosts.'
      }
    ]
  },
  {
    id: 'v1-ch222',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 222,
    title: 'Phone Numbers, Addresses & Room Numbers',
    subtitle: 'Read out phone digits with の, ask for room numbers, and talk about building floors.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'How Japanese Reads Phone Numbers & Rooms',
        body: [
          'Have you ever wondered how to say the little dash "-" in a phone number like 090-1234-5678? In Japanese, that dash is spoken out loud as the particle の (no)! It connects the groups of digits smoothly, just like a gentle comma for the ear.',
          'Also, when reading phone numbers, people almost always say ゼロ (zero) or れい (rei) for 0, and they prefer よん (4), なな (7), and きゅう (9) instead of し・しち・く so the digits never get mixed up over a noisy phone line.',
          'When talking about apartments, dorms, or hotels, you will also hear 〜かい (floor) and 〜ごうしつ (room number). Put them together and you can navigate any Japanese building!'
        ],
        comparison: {
          leftLabel: 'Written Phone Number',
          leftText: '090-1234-5678',
          rightLabel: 'Spoken Aloud',
          rightText: 'ゼロ・きゅう・ゼロ の いち・に・さん・よん の ご・ろく・なな・はち'
        },
        takeaway: 'Say の wherever you see a hyphen in a phone number, and use ゼロ, よん (4), なな (7), and きゅう (9) for crystal-clear digits.'
      },
      {
        kind: 'items',
        heading: 'Essential Words for Numbers & Places',
        intro: 'These five words help you ask for and share contact details, floors, and room numbers.',
        itemType: 'vocab',
        items: [
          {
            id: 'num-denwa',
            japanese: 'でんわばんごう',
            romaji: 'denwa bangō',
            english: 'phone number',
            whyAndHow: 'でんわ (telephone) + ばんごう (number). Ask politely with "でんわばんごうは なんばんですか？"',
            audioText: 'でんわばんごう'
          },
          {
            id: 'num-juusho',
            japanese: 'じゅうしょ',
            romaji: 'jūsho',
            english: 'address',
            whyAndHow: 'Your street or home address. In Japan, addresses go from largest area to smallest: Prefecture -> City -> District -> Block -> Building!',
            audioText: 'じゅうしょ'
          },
          {
            id: 'num-heya',
            japanese: 'へやばんごう',
            romaji: 'heya bangō',
            english: 'room number',
            whyAndHow: 'へや (room) + ばんごう (number). Useful at hotels, schools, and dormitories.',
            audioText: 'へやばんごう'
          },
          {
            id: 'num-nanban',
            japanese: 'なんばん',
            romaji: 'nanban',
            english: 'what number?',
            whyAndHow: 'Put なんばん before です to ask "What number is it?" (e.g., へやは なんばんですか).',
            audioText: 'なんばん'
          },
          {
            id: 'num-goushitsu',
            japanese: '〜ごうしつ',
            romaji: '~ gōshitsu',
            english: 'Room number ~',
            whyAndHow: 'Attach ごうしつ after a room number, like 205ごうしつ (にまるご ごうしつ). Note that 0 inside a room number is often read まる (round)!',
            audioText: 'ごうしつ'
          },
          {
            id: 'num-kai',
            japanese: '〜かい / なんがい',
            romaji: '~ kai / nangai',
            english: '~ floor / what floor?',
            whyAndHow: '1かい (いっかい), 2かい (にかい), 3がい (さんがい), and "What floor?" is なんがい!',
            audioText: 'なんがい'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Asking & Answering Clearly',
        formula: '[Topic] は なんばん ですか。 → [Digits] の [Digits] です。',
        formulaMeaning: 'What number is [topic]? -> It is [digits].',
        whyItWorks: 'Using なんばん (what number?) works for phone numbers, room numbers, locker numbers, and bus numbers. Just swap the topic before は!',
        examples: [
          {
            japanese: 'でんわばんごうは なんばんですか。',
            romaji: 'Denwa bangō wa nanban desu ka.',
            english: 'What is your phone number?',
            breakdown: 'でんわばんごう (phone number) + は + なんばん (what number) + ですか'
          },
          {
            japanese: 'ゼロはちゼロ の さんよんご の ななはちきゅう です。',
            romaji: 'Zero hachi zero no san yon go no nana hachi kyū desu.',
            english: 'It is 080-345-789.',
            breakdown: 'Each dash becomes の (no), and 4, 7, 9 are read よん, なな, きゅう.'
          },
          {
            japanese: 'へやは なんがいですか。 — さんがいの 302ごうしつです。',
            romaji: 'Heya wa nangai desu ka. — Sangai no san-maru-ni gōshitsu desu.',
            english: 'What floor is the room? — Room 302 on the 3rd floor.',
            breakdown: '3rd floor is さんがい (soft "g" sound), and 302 is read さん・まる・に.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Why Japanese Addresses Go "Backwards"',
        tipTitle: 'Zooming In Like a Satellite Map',
        body: [
          'In English, we write an address from tiny to huge: House Number -> Street -> City -> Country. Japanese does the exact opposite, zooming in like a satellite camera: Country -> Prefecture -> City -> Neighborhood -> Block -> Building -> Room!',
          'Even more interesting: most Japanese neighborhood streets do not have street names! Instead, neighborhoods are divided into numbered blocks (like 1-chōme 2-ban 3-gō, written 1-2-3 and read いちの にの さん).',
          'So when you hear someone say "の" inside an address or phone number, they are just stepping smoothly from one number group to the next.'
        ],
        commonMistake: {
          wrong: 'Saying "さんかい" for 3rd floor or "し・しち・く" in a phone number.',
          right: 'Say "さんがい" for 3rd floor, and "よん・なな・きゅう" in phone numbers.',
          why: 'Using さんがい and よん・なな・きゅう makes you sound clear and natural, and prevents mishearing!'
        }
      },
      {
        kind: 'dialogue',
        heading: 'Checking In at a Guesthouse',
        setting: 'Alex arrives at a cozy guesthouse in Kyoto and checks in at the front desk.',
        lines: [
          {
            speaker: 'Staff',
            japanese: 'いらっしゃいませ。おなまえと でんわばんごうを おねがいします。',
            romaji: 'Irasshaimase. Onamae to denwa bangō o onegaishimasu.',
            english: 'Welcome. Your name and phone number, please.'
          },
          {
            speaker: 'Alex',
            japanese: 'アレックスです。でんわばんごうは ゼロきゅうゼロ の いちにさんよん の ごろくななはち です。',
            romaji: 'Arekkusu desu. Denwa bangō wa zero-kyū-zero no ichi-ni-san-yon no go-roku-nana-hachi desu.',
            english: 'I’m Alex. My phone number is 090-1234-5678.'
          },
          {
            speaker: 'Staff',
            japanese: 'ありがとうございます。おへやは 205ごうしつです。にかいです。',
            romaji: 'Arigatō gozaimasu. Oheya wa ni-maru-go gōshitsu desu. Nikai desu.',
            english: 'Thank you very much. Your room is Room 205. It is on the 2nd floor.'
          },
          {
            speaker: 'Alex',
            japanese: 'にかいの 205ごうしつですね。ありがとうございます！',
            romaji: 'Nikai no ni-maru-go gōshitsu desu ne. Arigatō gozaimasu!',
            english: 'Room 205 on the 2nd floor, got it. Thank you!'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Question & Answer',
        instructions: 'Put the tiles in order to ask and answer about numbers and rooms.',
        exercises: [
          {
            englishPrompt: 'What is your phone number?',
            tiles: ['ですか', 'なんばん', 'でんわばんごうは'],
            correctSentence: 'でんわばんごうはなんばんですか',
            romaji: 'Denwa bangō wa nanban desu ka.',
            explanation: 'Topic (でんわばんごうは) + question word (なんばん) + ですか.'
          },
          {
            englishPrompt: 'What floor is the room on?',
            tiles: ['ですか', 'なんがい', 'へやは'],
            correctSentence: 'へやはなんがいですか',
            romaji: 'Heya wa nangai desu ka.',
            explanation: 'へやは (as for the room) + なんがい (what floor) + ですか.'
          },
          {
            englishPrompt: 'It is Room 302 on the 3rd floor.',
            tiles: ['302ごうしつです', 'の', 'さんがい'],
            correctSentence: 'さんがいの302ごうしつです',
            romaji: 'Sangai no san-maru-ni gōshitsu desu.',
            explanation: 'Use の to connect the floor (さんがい) to the room number (302ごうしつ).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'How do you say the dash "-" in a Japanese phone number?',
        audioText: 'の',
        options: [
          { label: 'の (no)', isCorrect: true },
          { label: 'は (wa)', isCorrect: false },
          { label: 'と (to)', isCorrect: false }
        ],
        gentleTip: 'The particle の smoothly links the number groups together.'
      },
      {
        prompt: 'Which readings are preferred for 4, 7, and 9 in phone numbers?',
        audioText: 'よん、なな、きゅう',
        options: [
          { label: 'よん・なな・きゅう', isCorrect: true },
          { label: 'し・しち・く', isCorrect: false },
          { label: 'よっつ・ななつ・ここのつ', isCorrect: false }
        ],
        gentleTip: 'よん, なな, and きゅう sound distinct and are never confused over the phone.'
      },
      {
        prompt: 'How do you say "3rd floor" in Japanese?',
        audioText: 'さんがい',
        options: [
          { label: 'さんがい', isCorrect: true },
          { label: 'さんかい', isCorrect: false },
          { label: 'さんばん', isCorrect: false }
        ],
        gentleTip: '3rd floor (さんがい) and "What floor?" (なんがい) both soften "kai" to "gai".'
      },
      {
        prompt: 'What does へやばんごう mean?',
        audioText: 'へやばんごう',
        options: [
          { label: 'room number', isCorrect: true },
          { label: 'phone number', isCorrect: false },
          { label: 'home address', isCorrect: false }
        ],
        gentleTip: 'へや means room, and ばんごう means number!'
      }
    ]
  },
  {
    id: 'v1-ch223',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 223,
    title: 'Counting Time Spans',
    subtitle: 'Talk about how long something lasts using hours (時間), days (日間), weeks (週間), months (か月), and years (年間).',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Clock Time vs. How Long Something Lasts',
        body: [
          'In English, we use the same numbers for telling time ("It is 3 o’clock") and measuring time ("I studied for 3 hours"). In Japanese, adding one friendly word—かん (間, span/interval)—turns a point in time into a length of time!',
          'For example, さんじ (3時) means "3 o’clock", while さんじかん (3時間) means "3 hours long". That little かん is like stretching your hands apart to show how much time passed.',
          'Once you learn the five time-span counters—じかん (hours), にちかん (days), しゅうかん (weeks), かげつ (months), and ねんかん (years)—you can talk about trips, study habits, and how long you have lived somewhere!'
        ],
        comparison: {
          leftLabel: 'Point on the Clock / Calendar',
          leftText: 'さんじ (3 o’clock) · さんがつ (March)',
          rightLabel: 'Length of Time (Span)',
          rightText: 'さんじかん (3 hours) · さんかげつ (3 months)'
        },
        takeaway: 'Adding かん (間) after hours, days, weeks, or years turns "when" into "how long"!'
      },
      {
        kind: 'items',
        heading: 'The Five Time-Span Counters',
        intro: 'Notice how most of them end with かん, while months uses かげつ (か月). Look out for tiny sound changes on 1, 6, 8, and 10!',
        itemType: 'vocab',
        items: [
          {
            id: 'span-jikan',
            japanese: '〜じかん (時間)',
            romaji: '~ jikan',
            english: '~ hours',
            whyAndHow: '1じかん, 2じかん, 3じかん, 4じかん (よじかん!), 5じかん... Watch out for 4: it is よじかん, not よんじかん!',
            audioText: 'さんじかん'
          },
          {
            id: 'span-nichikan',
            japanese: '〜にちかん (日間)',
            romaji: '~ nichikan',
            english: '~ days',
            whyAndHow: 'For 1 day, people usually say いちにち (without かん). For 2+ days, you can say ふつかかん (2 days), みっかかん (3 days), or ににちかん / さんにちかん.',
            audioText: 'みっかかん'
          },
          {
            id: 'span-shuukan',
            japanese: '〜しゅうかん (週間)',
            romaji: '~ shūkan',
            english: '~ weeks',
            whyAndHow: '1 week is いっしゅうかん (tiny っ!). 2 weeks is にしゅうかん, 3 weeks is さんしゅうかん.',
            audioText: 'いっしゅうかん'
          },
          {
            id: 'span-kagetsu',
            japanese: '〜かげつ (か月)',
            romaji: '~ kagetsu',
            english: '~ months',
            whyAndHow: '1 month is いっかげつ (tiny っ!), 2 months is にかげつ, 3 months is さんかげつ, 6 months is ろっかげつ.',
            audioText: 'いっかげつ'
          },
          {
            id: 'span-nenkan',
            japanese: '〜ねんかん (年間)',
            romaji: '~ nenkan',
            english: '~ years',
            whyAndHow: '1 year is いちねんかん, 2 years is にねんかん, 3 years is さんねんかん, 4 years is よねんかん!',
            audioText: 'いちねんかん'
          },
          {
            id: 'span-donokurai',
            japanese: 'どのくらい',
            romaji: 'dono kurai',
            english: 'how long? / about how much?',
            whyAndHow: 'Your magic question word for time spans! "どのくらい かかりますか？" means "How long does it take?"',
            audioText: 'どのくらい'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Talking About Duration in Sentences',
        formula: '[Activity] を／に [Time Span] します／かかります',
        formulaMeaning: 'Do [activity] for [time span] / It takes [time span]',
        whyItWorks: 'Notice a wonderful thing about Japanese time spans: you do NOT put a particle like に or で after さんじかん or いっしゅうかん! The time span sits right before the verb all by itself.',
        examples: [
          {
            japanese: 'まいにち いちじかん にほんごを べんきょうします。',
            romaji: 'Mainichi ichijikan nihongo o benkyō shimasu.',
            english: 'Every day I study Japanese for one hour.',
            breakdown: 'いちじかん (1 hour) sits cleanly before the object and verb with no particle!'
          },
          {
            japanese: 'とうきょうから きょうとまで にじかんはん かかります。',
            romaji: 'Tōkyō kara Kyōto made nijikan-han kakarimasu.',
            english: 'It takes two and a half hours from Tokyo to Kyoto.',
            breakdown: 'Add はん (half) right after じかん to say "half an hour": にじかんはん (2.5 hours).'
          },
          {
            japanese: '日本に いっかげつ いました。',
            romaji: 'Nihon ni ikkagetsu imashita.',
            english: 'I was in Japan for one month.',
            breakdown: 'いっかげつ (1 month) tells how long you stayed.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'No Particle Needed After Time Spans!',
        tipTitle: 'The "Free-Floating" Time Span',
        body: [
          'Beginners often want to put に (at/in) or で (for) after a time span like "two hours", because in English we say "for two hours". In Japanese, you can leave the space right after さんじかん or にしゅうかん completely blank!',
          'Saying "にじかん べんきょうしました" (studied for two hours) already has the "for" built right into the counter. Adding に after it would actually sound strange.',
          'Also, if you want to say "about" two hours, just pop ぐらい (gurai) right after the time span: "にじかんぐらい" (about two hours). It makes your Japanese sound relaxed and conversational!'
        ],
        commonMistake: {
          wrong: 'Saying "いちじかんに べんきょうします" (putting に after a duration).',
          right: 'Say "いちじかん べんきょうします" (no particle after the duration).',
          why: 'に marks a specific point on the clock (like 3時に, at 3 o’clock), whereas durations like 3時間 stand freely.'
        }
      },
      {
        kind: 'dialogue',
        heading: 'Planning a Trip to Hokkaido',
        setting: 'Kenji asks Sara about her upcoming summer trip.',
        lines: [
          {
            speaker: 'Kenji',
            japanese: 'サラさん、なつやすみに ほっかいどうへ いくんでしょう？',
            romaji: 'Sara-san, natsuyasumi ni Hokkaidō e iku n deshō?',
            english: 'Sara, you’re going to Hokkaido over summer break, right?'
          },
          {
            speaker: 'Sara',
            japanese: 'うん！いっしゅうかんぐらい いくよ。',
            romaji: 'Un! Isshūkan gurai iku yo.',
            english: 'Yes! I’m going for about one week.'
          },
          {
            speaker: 'Kenji',
            japanese: 'いいね！ひこうきで どのくらい かかる？',
            romaji: 'Ii ne! Hikōki de dono kurai kakaru?',
            english: 'Nice! How long does it take by plane?'
          },
          {
            speaker: 'Sara',
            japanese: 'いちじかんはんぐらい かかるよ。すごく たのしみ！',
            romaji: 'Ichijikan-han gurai kakaru yo. Sugoku tanoshimi!',
            english: 'It takes about an hour and a half. I’m really looking forward to it!'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Time-Span Counter Practice',
        instructions: 'Choose the right time-span expression for each sentence.',
        exercises: [
          {
            prompt: 'How do you say "1 week"?',
            sentenceWithBlank: 'ともだちと ___ りょこうします。',
            options: ['いっしゅうかん', 'いちしゅうかん', 'いっかげつ'],
            answer: 'いっしゅうかん',
            explanation: '1 week is いっしゅうかん with a small っ.'
          },
          {
            prompt: 'How do you say "4 hours"?',
            sentenceWithBlank: 'きょうは ___ ねました。',
            options: ['よじかん', 'よんじかん', 'しじかん'],
            answer: 'よじかん',
            explanation: '4 hours is よじかん (dropping the ん, just like 4 o’clock is よじ).'
          },
          {
            prompt: 'How do you ask "About how long does it take?"',
            sentenceWithBlank: 'えきまで ___ かかりますか。',
            options: ['どのくらい', 'なんばん', 'なんがい'],
            answer: 'どのくらい',
            explanation: 'どのくらい means "how long / about how much?"'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What is the difference between 3時 (さんじ) and 3時間 (さんじかん)?',
        audioText: 'さんじかん',
        options: [
          { label: 'さんじ is 3 o’clock; さんじかん is 3 hours long', isCorrect: true },
          { label: 'さんじ is 3 hours; さんじかん is 3 o’clock', isCorrect: false },
          { label: 'They mean the exact same thing', isCorrect: false }
        ],
        gentleTip: 'The かん at the end turns a clock time into a span of time!'
      },
      {
        prompt: 'How do you say "1 month" (duration)?',
        audioText: 'いっかげつ',
        options: [
          { label: 'いっかげつ', isCorrect: true },
          { label: 'いちがつ', isCorrect: false },
          { label: 'いっしゅうかん', isCorrect: false }
        ],
        gentleTip: 'いちがつ is January; いっかげつ is a span of one month.'
      },
      {
        prompt: 'Which particle do you put after にじかん in "にじかん べんきょうします"?',
        audioText: 'にじかんべんきょうします',
        options: [
          { label: 'No particle at all', isCorrect: true },
          { label: 'に', isCorrect: false },
          { label: 'を', isCorrect: false }
        ],
        gentleTip: 'Time spans float freely right before the rest of the sentence—no に needed!'
      },
      {
        prompt: 'How do you say "about 2 hours"?',
        audioText: 'にじかんぐらい',
        options: [
          { label: 'にじかん ぐらい', isCorrect: true },
          { label: 'にじかん はん', isCorrect: false },
          { label: 'どのくらい にじかん', isCorrect: false }
        ],
        gentleTip: 'Add ぐらい right after a time span to mean "about / approximately".'
      }
    ]
  },
  {
    id: 'v1-ch224',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 224,
    title: 'Likes, Dislikes & Favorites',
    subtitle: 'Share what you love, what you dislike politely, and your number-one favorite using すき・きらい・だいすき・いちばん.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Why "Suki" Uses the Particle が (Not を!)',
        body: [
          'In English, "like" is an action verb: "I like music." So it is super tempting to use the object marker を in Japanese. Here is a cool surprise: in Japanese, すき (like) and きらい (dislike) are actually descriptive words—almost like saying "Music is likable to me!"',
          'Because the thing you like is the star of that description, Japanese marks it with the particle が (ga): "おんがく が すきです。"',
          'Once you get used to "X が すきです", you can easily level up to だいすき (love), soften dislikes politely with あまり すきじゃない (don’t really like), and crown your favorite with いちばん (number one)!'
        ],
        comparison: {
          leftLabel: 'Action Verb (uses を)',
          leftText: 'コーヒー を のみます。(I drink coffee.)',
          rightLabel: 'Descriptive Word (uses が)',
          rightText: 'コーヒー が すきです。(I like coffee.)'
        },
        takeaway: 'Always pair すき, だいすき, and きらい with the particle が (not を)!'
      },
      {
        kind: 'items',
        heading: 'The Likes & Dislikes Scale',
        intro: 'From your absolute favorite all the way down to polite ways of saying "not my cup of tea".',
        itemType: 'vocab',
        items: [
          {
            id: 'like-daisuki',
            japanese: 'だいすき',
            romaji: 'daisuki',
            english: 'love / really like',
            whyAndHow: 'だいに (big) + すき (like). Use this for hobbies, foods, pets, and seasons you truly adore!',
            audioText: 'だいすきです'
          },
          {
            id: 'like-suki',
            japanese: 'すき',
            romaji: 'suki',
            english: 'like / fond of',
            whyAndHow: 'Warm and everyday. "いぬが すきです" = I like dogs.',
            audioText: 'すきです'
          },
          {
            id: 'like-amari',
            japanese: 'あまり すきじゃない',
            romaji: 'amari suki ja nai',
            english: 'don’t really like',
            whyAndHow: 'A gentle, polite way to say you are not crazy about something without sounding harsh.',
            audioText: 'あまりすきじゃないです'
          },
          {
            id: 'like-nigate',
            japanese: 'にがて',
            romaji: 'nigate',
            english: 'not good with / not fond of',
            whyAndHow: 'Soft and natural! Great for spicy food, waking up early, or math.',
            audioText: 'にがてです'
          },
          {
            id: 'like-kirai',
            japanese: 'きらい',
            romaji: 'kirai',
            english: 'dislike / hate',
            whyAndHow: 'Stronger than にがて. People often use it for bugs or chores, and avoid using it for people!',
            audioText: 'きらいです'
          },
          {
            id: 'like-ichiban',
            japanese: 'いちばん',
            romaji: 'ichiban',
            english: 'number one / the most / favorite',
            whyAndHow: 'Put いちばん right before すき: "いちばん すきです" = It’s my favorite!',
            audioText: 'いちばんすきです'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Asking & Sharing Favorites',
        formula: '[Category] の なかで なにが いちばん すきですか。',
        formulaMeaning: 'Among [category], what do you like the most?',
        whyItWorks: 'Putting "〜の なかで" (inside/among ~) lets you narrow down a topic like sports, Japanese food, or seasons, and then ask for someone’s number-one pick!',
        examples: [
          {
            japanese: 'にほんりょうりの なかで なにが いちばん すきですか。',
            romaji: 'Nihon ryōri no naka de nani ga ichiban suki desu ka.',
            english: 'Among Japanese foods, what do you like the most?',
            breakdown: 'にほんりょうりのなかで (among Japanese food) + なにが (what) + いちばんすきですか'
          },
          {
            japanese: 'すしが いちばん すきです！',
            romaji: 'Sushi ga ichiban suki desu!',
            english: 'I like sushi the best!',
            breakdown: 'すしが (sushi) + いちばん すきです (like the most)'
          },
          {
            japanese: 'ピーマンは あまり すきじゃないです。',
            romaji: 'Pīman wa amari suki ja nai desu.',
            english: 'I don’t really like green bell peppers.',
            breakdown: 'When making a negative statement, speakers often swap が for は (contrast).'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Softening Dislikes in Japan',
        tipTitle: 'Why "Nigate" Is Your Secret Politeness Tool',
        body: [
          'In Japanese conversation, saying "きらいです！" (I hate it!) about food someone cooked—or even about a subject—can feel a little sharp. That is why Japanese speakers love two gentle alternatives: あまり すきじゃない (I don’t really like it) and にがて (I’m not great with it / not fond of it).',
          'For example, if someone asks if you like natto (fermented soybeans) or super spicy curry, saying "ちょっと にがてです" (I’m a little weak with it) gets a warm smile and zero awkwardness.',
          'And when you DO love something, don’t be shy to use だいすき! People love hearing what makes you happy.'
        ],
        commonMistake: {
          wrong: 'Saying "すしを すきです" (using を with すき).',
          right: 'Say "すしが すきです" (using が with すき).',
          why: 'すき is an adjective-like word (a na-adjective), so the thing you like takes が.'
        }
      },
      {
        kind: 'dialogue',
        heading: 'Talking About Seasons & Food',
        setting: 'Hina and Leo are looking at seasonal postcards in a café.',
        lines: [
          {
            speaker: 'Hina',
            japanese: 'きせつの なかで いつが いちばん すき？',
            romaji: 'Kisetsu no naka de itsu ga ichiban suki?',
            english: 'Among the seasons, which time of year do you like best?'
          },
          {
            speaker: 'Leo',
            japanese: 'ぼくは あきが いちばん すきだよ。すずしいからね。ひなさんは？',
            romaji: 'Boku wa aki ga ichiban suki da yo. Suzushii kara ne. Hina-san wa?',
            english: 'I like autumn best. Because it’s cool! How about you, Hina?'
          },
          {
            speaker: 'Hina',
            japanese: 'わたしは はるが だいすき！でも、なつは あついから あまり すきじゃないな。',
            romaji: 'Watashi wa haru ga daisuki! Demo, natsu wa atsui kara amari suki ja nai na.',
            english: 'I love spring! But summer is hot, so I don’t really like it.'
          },
          {
            speaker: 'Leo',
            japanese: 'わかる！でも、なつの アイスは だいすきだよ。',
            romaji: 'Wakaru! Demo, natsu no aisu wa daisuki da yo.',
            english: 'I get that! Still, I love ice cream in the summer.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build Sentences About Likes & Favorites',
        instructions: 'Arrange the tiles to form natural Japanese sentences.',
        exercises: [
          {
            englishPrompt: 'I love cats.',
            tiles: ['だいすきです', 'ねこが', 'わたしは'],
            correctSentence: 'わたしはねこがだいすきです',
            romaji: 'Watashi wa neko ga daisuki desu.',
            explanation: 'Topic (わたしは) + thing you love (ねこが) + だいすきです.'
          },
          {
            englishPrompt: 'I like ramen the best.',
            tiles: ['すきです', 'ラーメンが', 'いちばん'],
            correctSentence: 'ラーメンがいちばんすきです',
            romaji: 'Rāmen ga ichiban suki desu.',
            explanation: 'Put いちばん right before すきです to mean "like the most".'
          },
          {
            englishPrompt: 'Among sports, what do you like?',
            tiles: ['すきですか', 'スポーツのなかで', 'なにが'],
            correctSentence: 'スポーツのなかでなにがすきですか',
            romaji: 'Supōtsu no naka de nani ga suki desu ka.',
            explanation: 'Category (スポーツのなかで) + なにが + すきですか.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which particle goes before すき (like) and だいすき (love)?',
        audioText: 'おんがくがすきです',
        options: [
          { label: 'が (ga)', isCorrect: true },
          { label: 'を (o)', isCorrect: false },
          { label: 'へ (e)', isCorrect: false }
        ],
        gentleTip: 'Remember: すき is a descriptive word, so use が!'
      },
      {
        prompt: 'How do you say "My favorite is ~ / I like ~ the most"?',
        audioText: 'いちばんすきです',
        options: [
          { label: 'いちばん すきです', isCorrect: true },
          { label: 'あまり すきです', isCorrect: false },
          { label: 'にがて です', isCorrect: false }
        ],
        gentleTip: 'いちばん means "number one / the most".'
      },
      {
        prompt: 'Which phrase is a gentle, polite way to say you are not fond of something?',
        audioText: 'にがてです',
        options: [
          { label: 'にがてです', isCorrect: true },
          { label: 'だいすきです', isCorrect: false },
          { label: 'いちばんです', isCorrect: false }
        ],
        gentleTip: 'にがてです and あまり すきじゃないです both soften dislikes politely.'
      },
      {
        prompt: 'What does スポーツの なかで mean?',
        audioText: 'スポーツのなかで',
        options: [
          { label: 'among sports', isCorrect: true },
          { label: 'after sports', isCorrect: false },
          { label: 'without sports', isCorrect: false }
        ],
        gentleTip: '〜の なかで means "among ~ / out of ~".'
      }
    ]
  },
  {
    id: 'v1-ch225',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 225,
    title: 'Simple Descriptions Around the House',
    subtitle: 'Name rooms, furniture, and everyday objects, and describe what your home is like.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Two Easy Ways to Describe Your Home',
        body: [
          'Whether you are giving a friend a tour of your room or describing your homestay house, you only need two simple sentence patterns to say a lot.',
          'First, you can describe what a room or object is like using an adjective: "わたしの へやは あかるいです" (My room is bright) or "おおきい つくえです" (It is a big desk).',
          'Second, you can say what is inside a room using あります (there is): "へやに ベッドと つくえが あります" (There is a bed and a desk in the room). Let’s stock your toolbox with cozy house vocabulary!'
        ],
        comparison: {
          leftLabel: 'Describing a Room',
          leftText: 'へやは ひろくて きれいです。(The room is spacious and clean.)',
          rightLabel: 'Saying What Is Inside',
          rightText: 'へやに ほんだなが あります。(There is a bookshelf in the room.)'
        },
        takeaway: 'Use です with adjectives to describe how a place feels, and に〜があります to list the furniture inside!'
      },
      {
        kind: 'items',
        heading: 'Rooms & Spaces in a Japanese Home',
        intro: 'Walk through the front door and explore the rooms you will hear about every day.',
        itemType: 'vocab',
        items: [
          {
            id: 'house-genkan',
            japanese: 'げんかん',
            romaji: 'genkan',
            english: 'entryway (where you take off shoes)',
            whyAndHow: 'Every Japanese home has a sunken entryway where you leave outdoor shoes and step up into house slippers.',
            audioText: 'げんかん'
          },
          {
            id: 'house-ima',
            japanese: 'いま / リビング',
            romaji: 'ima / ribingu',
            english: 'living room',
            whyAndHow: 'いま is the traditional Japanese word; リビング (living) is super common in modern homes and apartments.',
            audioText: 'リビング'
          },
          {
            id: 'house-daidokoro',
            japanese: 'だいどころ / キッチン',
            romaji: 'daidokoro / kitchin',
            english: 'kitchen',
            whyAndHow: 'だいどころ is the classic Japanese word for kitchen, and キッチン is also heard everywhere.',
            audioText: 'だいどころ'
          },
          {
            id: 'house-heya',
            japanese: 'へや',
            romaji: 'heya',
            english: 'room / bedroom',
            whyAndHow: 'Add わたしの before it to say "my room": わたしの へや.',
            audioText: 'へや'
          },
          {
            id: 'house-ofuro',
            japanese: 'おふろ',
            romaji: 'ofuro',
            english: 'bathtub / bath',
            whyAndHow: 'In Japan, the bath room (おふろ) and the toilet (トイレ) are usually in two separate little rooms!',
            audioText: 'おふろ'
          }
        ]
      },
      {
        kind: 'items',
        heading: 'Furniture & Cozy Adjectives',
        intro: 'Combine these everyday items with simple describing words to paint a clear picture.',
        itemType: 'vocab',
        items: [
          {
            id: 'furn-tsukue-isu',
            japanese: 'つくえ と いす',
            romaji: 'tsukue to isu',
            english: 'desk and chair',
            whyAndHow: 'つくえ is a study/work desk, while テーブル is a dining or coffee table.',
            audioText: 'つくえといす'
          },
          {
            id: 'furn-hondana',
            japanese: 'ほんだな',
            romaji: 'hondana',
            english: 'bookshelf',
            whyAndHow: 'ほん (book) + たな (shelf) = ほんだな!',
            audioText: 'ほんだな'
          },
          {
            id: 'furn-hiroi-semai',
            japanese: 'ひろい / せまい',
            romaji: 'hiroi / semai',
            english: 'spacious / cozy (narrow)',
            whyAndHow: 'Opposites! "リビングは ひろいです" (The living room is spacious).',
            audioText: 'ひろい、せまい'
          },
          {
            id: 'furn-akarui-kirei',
            japanese: 'あかるい / きれい',
            romaji: 'akarui / kirei',
            english: 'bright / clean & pretty',
            whyAndHow: 'Watch out: きれい ends in い, but it is a na-adjective, so before a noun it becomes きれいな へや (a clean room)!',
            audioText: 'あかるい、きれい'
          },
          {
            id: 'furn-shizuka',
            japanese: 'しずか',
            romaji: 'shizuka',
            english: 'quiet',
            whyAndHow: 'Also a na-adjective: "しずかな へや" (a quiet room) or "へやは しずかです" (the room is quiet).',
            audioText: 'しずかです'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Describing What Is in Your Room',
        formula: '[Room] に [Item] が あります。',
        formulaMeaning: 'There is [item] in [room].',
        whyItWorks: 'The particle に points to the location where the object sits, and が marks the object that is there. Use と (and) to list two items together!',
        examples: [
          {
            japanese: 'わたしの へやは ちいさいですが、あかるいです。',
            romaji: 'Watashi no heya wa chiisai desu ga, akarui desu.',
            english: 'My room is small, but it is bright.',
            breakdown: 'Adding が after です means "but"!'
          },
          {
            japanese: 'へやに ベッドと つくえが あります。',
            romaji: 'Heya ni beddo to tsukue ga arimasu.',
            english: 'There is a bed and a desk in the room.',
            breakdown: 'へやに (in the room) + ベッドとつくえが (bed and desk) + あります'
          },
          {
            japanese: 'つくえの うえに パソコンが あります。',
            romaji: 'Tsukue no ue ni pasokon ga arimasu.',
            english: 'There is a laptop on top of the desk.',
            breakdown: 'うえ (top/on) + に marks the exact spot!'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Showing a Friend Your New Room',
        setting: 'Kenji visits Leo’s new apartment for the first time.',
        lines: [
          {
            speaker: 'Leo',
            japanese: 'どうぞ！これが わたしの へやです。',
            romaji: 'Dōzo! Kore ga watashi no heya desu.',
            english: 'Come on in! This is my room.'
          },
          {
            speaker: 'Kenji',
            japanese: 'わあ、あかるくて きれいな へやですね！',
            romaji: 'Wā, akarukute kirei na heya desu ne!',
            english: 'Wow, it’s a bright and clean room!'
          },
          {
            speaker: 'Leo',
            japanese: 'ありがとう。ちょっと せまいですが、しずかですよ。',
            romaji: 'Arigatō. Chotto semai desu ga, shizuka desu yo.',
            english: 'Thanks. It’s a little small, but it’s quiet.'
          },
          {
            speaker: 'Kenji',
            japanese: 'ほんが たくさん ありますね！',
            romaji: 'Hon ga takusan arimasu ne!',
            english: 'You have lots of books!'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Home & Room Description Check',
        instructions: 'Choose the best word to complete each sentence.',
        exercises: [
          {
            prompt: 'Say "There is a bookshelf in the living room."',
            sentenceWithBlank: 'リビングに ___ が あります。',
            options: ['ほんだな', 'げんかん', 'おふろ'],
            answer: 'ほんだな',
            explanation: 'ほんだな means bookshelf!'
          },
          {
            prompt: 'Say "a clean room" using きれい.',
            sentenceWithBlank: '___ へやですね。',
            options: ['きれいな', 'きれいい', 'きれい'],
            answer: 'きれいな',
            explanation: 'きれい is a na-adjective, so it takes な before a noun: きれいな へや.'
          },
          {
            prompt: 'Which particle marks the location in "へや___ つくえが あります"?',
            sentenceWithBlank: 'へや ___ つくえが あります。',
            options: ['に', 'を', 'と'],
            answer: 'に',
            explanation: 'Use に after the place when saying something exists there with あります.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What is the げんかん in a Japanese home?',
        audioText: 'げんかん',
        options: [
          { label: 'The entryway where you take off your shoes', isCorrect: true },
          { label: 'The kitchen', isCorrect: false },
          { label: 'The bookshelf', isCorrect: false }
        ],
        gentleTip: 'You step out of your outdoor shoes in the げんかん before entering the house.'
      },
      {
        prompt: 'How do you say "a quiet room"?',
        audioText: 'しずかなへや',
        options: [
          { label: 'しずかな へや', isCorrect: true },
          { label: 'しずか へや', isCorrect: false },
          { label: 'しずかい へや', isCorrect: false }
        ],
        gentleTip: 'しずか is a na-adjective, so it needs な before a noun.'
      },
      {
        prompt: 'What is the opposite of ひろい (spacious)?',
        audioText: 'せまい',
        options: [
          { label: 'せまい', isCorrect: true },
          { label: 'あかるい', isCorrect: false },
          { label: 'きれい', isCorrect: false }
        ],
        gentleTip: 'ひろい = spacious/wide; せまい = narrow/small.'
      },
      {
        prompt: 'Which verb means "there is" for furniture and objects?',
        audioText: 'あります',
        options: [
          { label: 'あります', isCorrect: true },
          { label: 'のみます', isCorrect: false },
          { label: 'すきです', isCorrect: false }
        ],
        gentleTip: 'Use あります for non-living things like desks, books, and rooms!'
      }
    ]
  },
  {
    id: 'v1-ch226',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 226,
    title: 'Hiragana Story 5: Weekend at the Park with Friends',
    subtitle: 'Read a complete short story in gentle hiragana about Saturday morning in a sunny park.',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'Reading Real Stories One Beat at a Time',
        body: [
          'Reading a whole story in Japanese might sound big, but you already know all the tools you need! The trick is not to translate every word one by one in your head—instead, look for the little particles like は, が, に, で, and を. They act like road signs telling you who did what, where, and when.',
          'In this story, you will follow Maya, Kenji, and Yui on a sunny Saturday morning at Yoyogi Park. You will see time words, likes and dislikes, and simple actions you have practiced throughout Volume 1.',
          'Take your time, read the Japanese line out loud first, and enjoy watching the scene come to life!'
        ],
        takeaway: 'Use particles (は・に・で・を) as your road signs when reading a story—they break every sentence into friendly bite-sized chunks.'
      },
      {
        kind: 'items',
        heading: 'Story Vocabulary Preview',
        intro: 'Meet five handy words before you dive into the story.',
        itemType: 'vocab',
        items: [
          {
            id: 'st5-kouen',
            japanese: 'こうえん',
            romaji: 'kōen',
            english: 'park',
            whyAndHow: 'Notice the long "o" sound: こ-う-え-ん (4 beats).',
            audioText: 'こうえん'
          },
          {
            id: 'st5-tenki',
            japanese: 'てんき',
            romaji: 'tenki',
            english: 'weather',
            whyAndHow: '"いい てんき" means "nice weather!"',
            audioText: 'てんき'
          },
          {
            id: 'st5-obentou',
            japanese: 'おべんとう',
            romaji: 'obentō',
            english: 'boxed lunch',
            whyAndHow: 'A homemade or store-bought lunch box packed to eat outdoors.',
            audioText: 'おべんとう'
          },
          {
            id: 'st5-isshoni',
            japanese: 'いっしょに',
            romaji: 'issho ni',
            english: 'together',
            whyAndHow: 'Put いっしょに before a verb to say you did something together with friends.',
            audioText: 'いっしょに'
          },
          {
            id: 'st5-tanoshii',
            japanese: 'たのしい',
            romaji: 'tanoshii',
            english: 'fun / enjoyable',
            whyAndHow: 'Past tense is たのしかったです (it was fun!).',
            audioText: 'たのしい'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Story: どようびの こうえん (Saturday at the Park)',
        title: 'どようびの こうえん',
        paragraphs: [
          {
            japanese: 'きょうは どようびです。とても いい てんきです。わたしは ともだちの けんじさんと ゆいさんと こうえんへ いきました。',
            romaji: 'Kyō wa doyōbi desu. Totemo ii tenki desu. Watashi wa tomodachi no Kenji-san to Yui-san to kōen e ikimashita.',
            english: 'Today is Saturday. The weather is very nice. I went to the park with my friends Kenji and Yui.'
          },
          {
            japanese: 'こうえんは とても ひろいです。あおい そらと みどりの きが きれいです。いぬも たくさん いました。わたしは いぬが だいすきです。',
            romaji: 'Kōen wa totemo hiroi desu. Aoi sora to midori no ki ga kirei desu. Inu mo takusan imashita. Watashi wa inu ga daisuki desu.',
            english: 'The park is very spacious. The blue sky and green trees are pretty. There were also many dogs. I love dogs.'
          },
          {
            japanese: 'ひるごはんに、みんなで おべんとうを たべました。けんじさんは おにぎりが いちばん すきです。わたしは サンドイッチを たべました。',
            romaji: 'Hirugohan ni, minna de obentō o tabemashita. Kenji-san wa onigiri ga ichiban suki desu. Watashi wa sandoitchi o tabemashita.',
            english: 'For lunch, everyone ate boxed lunches together. Kenji likes rice balls the most. I ate a sandwich.'
          },
          {
            japanese: 'ごはんの あとで、にじかんぐらい しゃしんを とったり、おしゃべりを したり しました。とても たのしかったです。',
            romaji: 'Gohan no ato de, nijikan gurai shashin o tottari, oshaberi o shitari shimashita. Totemo tanoshikatta desu.',
            english: 'After lunch, we took photos and chatted for about two hours. It was really fun!'
          }
        ],
        questions: [
          {
            question: 'Who did the narrator go to the park with?',
            options: ['Kenji and Yui', 'Her host family', 'Her teacher'],
            answer: 'Kenji and Yui'
          },
          {
            question: 'What is Kenji’s favorite food in the story?',
            options: ['Onigiri (rice balls)', 'Sandwiches', 'Ice cream'],
            answer: 'Onigiri (rice balls)'
          },
          {
            question: 'About how long did they take photos and chat after lunch?',
            options: ['About 2 hours', 'About 30 minutes', 'About 5 hours'],
            answer: 'About 2 hours'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Picnics in Japanese Parks',
        tipTitle: 'Blue Tarps, Bento Boxes, and Taking Trash Home',
        body: [
          'Spending a sunny weekend in a Japanese park is a beloved tradition. Friends spread out a woven mat or a bright blue picnic sheet on the grass, take off their shoes before stepping onto the mat, and share homemade おべんとう or snacks from a convenience store.',
          'One thing visitors notice right away is how spotless Japanese parks are—even though you will rarely see public trash cans! Everyone brings a small plastic bag and happily carries their own wrappers and bottles home.',
          'It is a small, thoughtful habit that keeps the grass green and welcoming for the next group of friends.'
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Story Comprehension & Grammar',
        instructions: 'Fill in the missing particle or word from the story.',
        exercises: [
          {
            prompt: 'Say "went to the park" using the direction particle.',
            sentenceWithBlank: 'ともだちと こうえん ___ いきました。',
            options: ['へ', 'を', 'が'],
            answer: 'へ',
            explanation: 'Use へ (e) or に to show the destination you went to.'
          },
          {
            prompt: 'Say "I love dogs."',
            sentenceWithBlank: 'わたしは いぬ ___ だいすきです。',
            options: ['が', 'を', 'で'],
            answer: 'が',
            explanation: 'だいすき always pairs with が!'
          },
          {
            prompt: 'Say "It was fun!" in the past tense.',
            sentenceWithBlank: 'とても ___。',
            options: ['たのしかったです', 'たのしいです', 'たのしく'],
            answer: 'たのしかったです',
            explanation: 'For i-adjectives like たのしい, drop the final い and add かったです for past tense.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Rebuild a Line from the Story',
        instructions: 'Put the tiles in the right order.',
        exercises: [
          {
            englishPrompt: 'Everyone ate boxed lunches together.',
            tiles: ['たべました', 'みんなで', 'おべんとうを'],
            correctSentence: 'みんなでおべんとうをたべました',
            romaji: 'Minna de obentō o tabemashita.',
            explanation: 'みんなで (everyone together) + おべんとうを (boxed lunches) + たべました (ate).'
          },
          {
            englishPrompt: 'The park is very spacious.',
            tiles: ['ひろいです', 'とても', 'こうえんは'],
            correctSentence: 'こうえんはとてもひろいです',
            romaji: 'Kōen wa totemo hiroi desu.',
            explanation: 'Topic (こうえんは) + adverb (とても) + adjective (ひろいです).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What does みんなで mean?',
        audioText: 'みんなで',
        options: [
          { label: 'all together / everyone together', isCorrect: true },
          { label: 'all alone', isCorrect: false },
          { label: 'tomorrow morning', isCorrect: false }
        ],
        gentleTip: 'みんな (everyone) + で (together as a group) = everyone together!'
      },
      {
        prompt: 'What is the past tense of たのしいです (it is fun)?',
        audioText: 'たのしかったです',
        options: [
          { label: 'たのしかったです', isCorrect: true },
          { label: 'たのしいでした', isCorrect: false },
          { label: 'たのします', isCorrect: false }
        ],
        gentleTip: 'Drop the final い and add かったです for past tense of i-adjectives.'
      },
      {
        prompt: 'What does いい てんき mean?',
        audioText: 'いいてんき',
        options: [
          { label: 'nice weather', isCorrect: true },
          { label: 'delicious lunch', isCorrect: false },
          { label: 'big dog', isCorrect: false }
        ],
        gentleTip: 'てんき means weather, and いい means good/nice!'
      },
      {
        prompt: 'How did the narrator say "for about two hours" in the story?',
        audioText: 'にじかんぐらい',
        options: [
          { label: 'にじかん ぐらい', isCorrect: true },
          { label: 'にじ に', isCorrect: false },
          { label: 'ふつかかん', isCorrect: false }
        ],
        gentleTip: 'にじかん (2 hours) + ぐらい (about).'
      }
    ]
  },
  {
    id: 'v1-ch227',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 227,
    title: 'Hiragana Story 6: Visiting a Host Family for Dinner',
    subtitle: 'Experience warm Japanese home hospitality, table manners, and a cozy dinner conversation.',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'Stepping Inside a Japanese Home',
        body: [
          'Being invited to someone’s home for dinner in Japan is a special treat. Before you even sit down at the table, there are three golden phrases that make hosts smile every single time: おじゃまします when you step inside, いただきます before eating, and ごちそうさまでした when you finish.',
          'In this story, you will follow Sam as he visits the Sato family’s home for dinner. Notice how Sam introduces himself politely, admires their cozy living room, and talks about his favorite Japanese food.',
          'As you read, imagine yourself standing in the げんかん, slipping into guest slippers, and smelling warm curry or miso soup from the kitchen!'
        ],
        takeaway: 'Remember the three hospitality phrases: おじゃまします (excuse me for intruding), いただきます (thank you for the meal), and ごちそうさまでした (thank you for the wonderful meal).'
      },
      {
        kind: 'items',
        heading: 'Warm Hospitality Phrases',
        intro: 'Practice these five phrases—you will use them in every Japanese home and restaurant.',
        itemType: 'vocab',
        items: [
          {
            id: 'st6-ojamashimasu',
            japanese: 'おじゃまします',
            romaji: 'ojama shimasu',
            english: 'Excuse me for intruding (entering someone’s home)',
            whyAndHow: 'Say this right as you step into the entryway (げんかん) after being welcomed in.',
            audioText: 'おじゃまします'
          },
          {
            id: 'st6-douzo',
            japanese: 'どうぞ おあがりください',
            romaji: 'dōzo oagari kudasai',
            english: 'Please come on up / come inside',
            whyAndHow: 'Because you step UP from the sunken entryway into the living area, hosts say "please come up!"',
            audioText: 'どうぞおあがりください'
          },
          {
            id: 'st6-itadakimasu',
            japanese: 'いただきます',
            romaji: 'itadakimasu',
            english: 'Thank you for this meal (before eating)',
            whyAndHow: 'Put your palms together gently and say いただきます before picking up your chopsticks.',
            audioText: 'いただきます'
          },
          {
            id: 'st6-oishii',
            japanese: 'おいしい！',
            romaji: 'oishii!',
            english: 'Delicious!',
            whyAndHow: 'Saying おいしいです while eating makes whoever cooked the meal feel so happy.',
            audioText: 'おいしいです'
          },
          {
            id: 'st6-gochisousama',
            japanese: 'ごちそうさまでした',
            romaji: 'gochisōsama deshita',
            english: 'Thank you for the delicious meal (after eating)',
            whyAndHow: 'The warm closing phrase when everyone finishes eating.',
            audioText: 'ごちそうさまでした'
          }
        ]
      },
      {
        kind: 'reading',
        heading: 'Story: さとうさんの いえで ばんごはん (Dinner at the Satos’ House)',
        title: 'さとうさんの いえで ばんごはん',
        paragraphs: [
          {
            japanese: 'きんようびの よる、ぼくは さとうさんの いえに いきました。げんかんで くつを ぬいで、「おじゃまします」と いいました。さとうさんは 「ようこそ！どうぞ」と いいました。',
            romaji: 'Kinyōbi no yoru, boku wa Satō-san no ie ni ikimashita. Genkan de kutsu o nuide, "Ojama shimasu" to iimashita. Satō-san wa "Yōkoso! Dōzo" to iimashita.',
            english: 'On Friday evening, I went to the Sato family’s house. At the entryway, I took off my shoes and said, "Excuse me for intruding." Mrs. Sato said, "Welcome! Please come in."'
          },
          {
            japanese: 'リビングは あかるくて、とても きれいです。おおきい テーブルと テレビが あります。さとうさんの おかあさんが カレーと サラダを つくりました。',
            romaji: 'Ribingu wa akarukute, totemo kirei desu. Ōkii tēburu to terebi ga arimasu. Satō-san no okāsan ga karē to sarada o tsukurimashita.',
            english: 'The living room is bright and very clean. There is a big table and a TV. Mrs. Sato made curry and salad.'
          },
          {
            japanese: 'みんなで 「いただきます」と いって、たべました。カレーは すこし からいですが、とても おいしかったです。ぼくは カレーが だいすきです。',
            romaji: 'Minna de "Itadakimasu" to itte, tabemashita. Karē wa sukoshi karai desu ga, totemo oishikatta desu. Boku wa karē ga daisuki desu.',
            english: 'Everyone said "Itadakimasu" and ate. The curry was a little spicy, but it was very delicious. I love curry.'
          },
          {
            japanese: 'ばんごはんの あとで、おちゃを のみながら いちじかんぐらい はなしました。かえりに 「ごちそうさまでした。また あそびに きます」と いいました。',
            romaji: 'Bangohan no ato de, ocha o nominagara ichijikan gurai hanashimashita. Kaeri ni "Gochisōsama deshita. Mata asobi ni kimasu" to iimashita.',
            english: 'After dinner, we talked for about an hour while drinking tea. When leaving, I said, "Thank you for the meal. I’ll come visit again!"'
          }
        ],
        questions: [
          {
            question: 'Where did Sam take off his shoes?',
            options: ['In the げんかん (entryway)', 'In the living room', 'In the kitchen'],
            answer: 'In the げんかん (entryway)'
          },
          {
            question: 'What did Mrs. Sato cook for dinner?',
            options: ['Curry and salad', 'Sushi and miso soup', 'Ramen'],
            answer: 'Curry and salad'
          },
          {
            question: 'How long did they talk while drinking tea after dinner?',
            options: ['About 1 hour', 'About 3 hours', 'About 15 minutes'],
            answer: 'About 1 hour'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Shoes Off, Slippers On, and Bringing a Small Gift',
        tipTitle: 'Omiyage: A Sweet Thank-You',
        body: [
          'When visiting someone’s home in Japan, guests almost always bring a small gift called てみやげ (temiyage)—often a box of cookies, fruit, or local sweets from a bakery. It does not need to be expensive; it is simply a cheerful way to say "Thank you for inviting me!"',
          'At the front door, remember to point the toes of your shoes neatly toward the door after you step out of them (or turn them around once you step up). And if you use the restroom, look for special toilet slippers waiting inside the bathroom door—just remember to step back out of them when you return to the hallway!'
        ],
        commonMistake: {
          wrong: 'Saying "いただきます" after finishing the meal.',
          right: 'Say "いただきます" BEFORE eating, and "ごちそうさまでした" AFTER finishing.',
          why: 'They are a matched pair that bookends every meal in Japan!'
        }
      },
      {
        kind: 'workbook_fill',
        heading: 'Host Family Etiquette Check',
        instructions: 'Pick the best phrase for each moment during a home visit.',
        exercises: [
          {
            prompt: 'You just stepped into the entryway of your host family’s home.',
            sentenceWithBlank: '「___」と いいます。',
            options: ['おじゃまします', 'ごちそうさまでした', 'はじめまして'],
            answer: 'おじゃまします',
            explanation: 'おじゃまします is what you say when entering someone’s home.'
          },
          {
            prompt: 'Everyone is seated and ready to eat dinner.',
            sentenceWithBlank: 'みんなで「___」と いって、たべます。',
            options: ['いただきます', 'おじゃまします', 'さようなら'],
            answer: 'いただきます',
            explanation: 'いただきます is said right before eating.'
          },
          {
            prompt: 'You finished a wonderful meal and want to thank the cook.',
            sentenceWithBlank: 'おいしい ごはんでした。「___」！',
            options: ['ごちそうさまでした', 'いただきます', 'よろしくね'],
            answer: 'ごちそうさまでした',
            explanation: 'ごちそうさまでした thanks the host for preparing the meal.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Dinner Sentence',
        instructions: 'Arrange the tiles to form a smooth sentence from the story.',
        exercises: [
          {
            englishPrompt: 'I took off my shoes in the entryway.',
            tiles: ['ぬぎました', 'くつを', 'げんかんで'],
            correctSentence: 'げんかんでくつをぬぎました',
            romaji: 'Genkan de kutsu o nugimashita.',
            explanation: 'Place of action (げんかんで) + object (くつを) + verb (ぬぎました).'
          },
          {
            englishPrompt: 'The curry was very delicious.',
            tiles: ['おいしかったです', 'とても', 'カレーは'],
            correctSentence: 'カレーはとてもおいしかったです',
            romaji: 'Karē wa totemo oishikatta desu.',
            explanation: 'Topic (カレーは) + とても + past tense of おいしい (おいしかったです).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What do you say right as you step into someone’s home?',
        audioText: 'おじゃまします',
        options: [
          { label: 'おじゃまします', isCorrect: true },
          { label: 'いただきます', isCorrect: false },
          { label: 'ごちそうさまでした', isCorrect: false }
        ],
        gentleTip: 'おじゃまします politely means "Excuse me for intruding!"'
      },
      {
        prompt: 'What does くつを ぬぎました mean?',
        audioText: 'くつをぬぎました',
        options: [
          { label: 'I took off my shoes', isCorrect: true },
          { label: 'I washed my hands', isCorrect: false },
          { label: 'I cooked dinner', isCorrect: false }
        ],
        gentleTip: 'くつ = shoes, and ぬぎます = take off!'
      },
      {
        prompt: 'What do you say after finishing a meal?',
        audioText: 'ごちそうさまでした',
        options: [
          { label: 'ごちそうさまでした', isCorrect: true },
          { label: 'おじゃまします', isCorrect: false },
          { label: 'おねがいします', isCorrect: false }
        ],
        gentleTip: 'いただきます before eating, ごちそうさまでした after eating!'
      },
      {
        prompt: 'In the story, what does すこし からいですが mean?',
        audioText: 'すこしからいですが',
        options: [
          { label: 'It is a little spicy, but...', isCorrect: true },
          { label: 'It is very cold, so...', isCorrect: false },
          { label: 'It is really sweet, and...', isCorrect: false }
        ],
        gentleTip: 'すこし = a little, からい = spicy, です が = is, but...'
      }
    ]
  },
  {
    id: 'v1-ch228',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 228,
    title: 'Volume 1 Final Mastery Check & Reading Challenge',
    subtitle: 'Celebrate everything you learned in Volume 1 with a complete review and a real-world reading challenge!',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'Look How Far You Have Come!',
        body: [
          'Take a deep breath and look back at everything you can now do in Japanese! You understand why Japanese moves in calm, even beats and gentle pitch steps. You can read and write hiragana—even the tricky look-alike twins and different screen fonts.',
          'You can introduce yourself warmly to both teachers and new friends, share phone numbers and room numbers, count time spans from hours to years, talk about your favorite things, and describe the rooms in your home.',
          'In this final chapter of Volume 1, you will put all of those skills together in one big reading challenge and a victory lap of review exercises. You are ready for Volume 2!'
        ],
        takeaway: 'Volume 1 gave you the core rhythm, script, and everyday building blocks of Japanese—now let’s see them shine together!'
      },
      {
        kind: 'reading',
        heading: 'Final Reading Challenge: ミアさんの にほんせいかつ (Mia’s Life in Japan)',
        title: 'ミアさんの にほんせいかつ',
        paragraphs: [
          {
            japanese: 'はじめまして！わたしは ミアです。カナダしゅっしんです。いま、とうきょうに いっかげつ すんでいます。',
            romaji: 'Hajimemashite! Watashi wa Mia desu. Kanada shusshin desu. Ima, Tōkyō ni ikkagetsu sunde imasu.',
            english: 'Nice to meet you! I’m Mia. I’m from Canada. Right now, I have been living in Tokyo for one month.'
          },
          {
            japanese: 'わたしの へやは 3がいの 305ごうしつです。ちょっと せまいですが、あかるくて しずかです。へやに ベッドと つくえと ほんだなが あります。',
            romaji: 'Watashi no heya wa sangai no san-maru-go gōshitsu desu. Chotto semai desu ga, akarukute shizuka desu. Heya ni beddo to tsukue to hondana ga arimasu.',
            english: 'My room is Room 305 on the 3rd floor. It is a little small, but it is bright and quiet. There is a bed, a desk, and a bookshelf in the room.'
          },
          {
            japanese: 'まいにち にじかんぐらい にほんごを べんきょうします。にほんごは すこし むずかしいですが、とても たのしいです！',
            romaji: 'Mainichi nijikan gurai nihongo o benkyō shimasu. Nihongo wa sukoshi muzukashii desu ga, totemo tanoshii desu!',
            english: 'Every day I study Japanese for about two hours. Japanese is a little difficult, but it is really fun!'
          },
          {
            japanese: 'にほんりょうりの なかで ラーメンが いちばん すきです。でも、なっとうは ちょっと にがてです。これからも よろしく おねがいします！',
            romaji: 'Nihon ryōri no naka de rāmen ga ichiban suki desu. Demo, nattō wa chotto nigate desu. Kore kara mo yoroshiku onegaishimasu!',
            english: 'Among Japanese foods, I like ramen the best. However, I am a little weak with natto. Please continue to take care of me!'
          }
        ],
        questions: [
          {
            question: 'How long has Mia been living in Tokyo?',
            options: ['One month (いっかげつ)', 'One week (いっしゅうかん)', 'One year (いちねんかん)'],
            answer: 'One month (いっかげつ)'
          },
          {
            question: 'What floor and room number is Mia’s room?',
            options: ['3rd floor, Room 305', '2nd floor, Room 205', '3rd floor, Room 302'],
            answer: '3rd floor, Room 305'
          },
          {
            question: 'What is Mia’s favorite Japanese food, and what is she weak with?',
            options: ['Favorite: ramen · Weak with: natto', 'Favorite: sushi · Weak with: curry', 'Favorite: onigiri · Weak with: bell peppers'],
            answer: 'Favorite: ramen · Weak with: natto'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Volume 1 Master Formula Sheet',
        formula: 'Topic は + Time/Place + Object が/を + Verb/Adjective です',
        formulaMeaning: 'Your reliable blueprint for clear Japanese sentences.',
        whyItWorks: 'Notice how Japanese always puts the verb or です at the very end, while particles (は, が, を, に, で, の) tag each word before it so the meaning stays crystal clear.',
        examples: [
          {
            japanese: 'わたしの でんわばんごうは 080 の 1234 の 5678 です。',
            romaji: 'Watashi no denwa bangō wa zero-hachi-zero no ichi-ni-san-yon no go-roku-nana-hachi desu.',
            english: 'My phone number is 080-1234-5678.',
            breakdown: 'の links every group of phone digits.'
          },
          {
            japanese: 'まいにち いちじかん にほんごを べんきょうします。',
            romaji: 'Mainichi ichijikan nihongo o benkyō shimasu.',
            english: 'I study Japanese for one hour every day.',
            breakdown: 'Time spans like いちじかん need no particle!'
          },
          {
            japanese: 'わたしは おんがくが いちばん すきです。',
            romaji: 'Watashi wa ongaku ga ichiban suki desu.',
            english: 'I like music the best.',
            breakdown: 'すき always pairs with が!'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Grand Review: Pick the Right Piece',
        instructions: 'Test your Volume 1 instincts on these mixed questions.',
        exercises: [
          {
            prompt: 'Which word means "rain" (starting high and dropping down)?',
            sentenceWithBlank: 'そとは ___ (rain) です。',
            options: ['あめ (A-me)', 'あめ (a-ME)', 'はし (ha-SHI)'],
            answer: 'あめ (A-me)',
            explanation: 'あめ (rain) starts high on あ and drops down to め.'
          },
          {
            prompt: 'Choose the polite way to tell a teacher your name.',
            sentenceWithBlank: 'はじめまして。エマ ___。',
            options: ['と もうします', 'って よんでね', 'だよ'],
            answer: 'と もうします',
            explanation: '〜と もうします is polite and respectful.'
          },
          {
            prompt: 'How do you say "3 weeks"?',
            sentenceWithBlank: 'にほんに ___ います。',
            options: ['さんしゅうかん', 'さんかげつ', 'さんねんかん'],
            answer: 'さんしゅうかん',
            explanation: 'しゅうかん counts weeks; かげつ counts months; ねんかん counts years.'
          },
          {
            prompt: 'Which particle goes with すき and だいすき?',
            sentenceWithBlank: 'テニス ___ だいすきです。',
            options: ['が', 'を', 'に'],
            answer: 'が',
            explanation: 'Likes and dislikes take が!'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Grand Review: Sentence Builder',
        instructions: 'Arrange the tiles to build complete, natural Japanese sentences.',
        exercises: [
          {
            englishPrompt: 'There is a desk and a chair in my room.',
            tiles: ['あります', 'つくえといすが', 'へやに'],
            correctSentence: 'へやにつくえといすがあります',
            romaji: 'Heya ni tsukue to isu ga arimasu.',
            explanation: 'Location (へやに) + items (つくえといすが) + あります.'
          },
          {
            englishPrompt: 'I study for about two hours every day.',
            tiles: ['べんきょうします', 'にじかんぐらい', 'まいにち'],
            correctSentence: 'まいにちにじかんぐらいべんきょうします',
            romaji: 'Mainichi nijikan gurai benkyō shimasu.',
            explanation: 'まいにち (every day) + にじかんぐらい (about 2 hours) + べんきょうします.'
          },
          {
            englishPrompt: 'Among seasons, I like spring the most.',
            tiles: ['いちばんすきです', 'はるが', 'きせつのなかで'],
            correctSentence: 'きせつのなかではるがいちばんすきです',
            romaji: 'Kisetsu no naka de haru ga ichiban suki desu.',
            explanation: 'きせつのなかで (among seasons) + はるが + いちばんすきです.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Ready for Volume 2!',
        tipTitle: 'How to Keep Your Japanese Growing',
        body: [
          'Congratulations on finishing Volume 1! You have built a rock-solid foundation: clear hiragana, natural rhythm, polite and friendly introductions, numbers, time spans, likes, and home vocabulary.',
          'Before you jump into Volume 2—where you will unlock katakana, action verbs, and real conversations around town—try reading one short hiragana story out loud each day. Hearing your own voice speak smooth, even beats is the fastest way to feel at home in Japanese.',
          'これからも いっしょに がんばりましょう！(Let’s keep doing our best together from here on too!)'
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which sentence correctly says "I like sushi the best"?',
        audioText: 'すしがいちばんすきです',
        options: [
          { label: 'すしが いちばん すきです', isCorrect: true },
          { label: 'すしを いちばん すきです', isCorrect: false },
          { label: 'すしに いちばん すきです', isCorrect: false }
        ],
        gentleTip: 'Always use が before すき and いちばん すき!'
      },
      {
        prompt: 'How do you read the hyphen "-" in 090-1234-5678?',
        audioText: 'の',
        options: [
          { label: 'の (no)', isCorrect: true },
          { label: 'に (ni)', isCorrect: false },
          { label: 'で (de)', isCorrect: false }
        ],
        gentleTip: 'The particle の connects phone number groups smoothly.'
      },
      {
        prompt: 'Which counter means "months" (duration)?',
        audioText: 'いっかげつ',
        options: [
          { label: '〜かげつ', isCorrect: true },
          { label: '〜しゅうかん', isCorrect: false },
          { label: '〜じかん', isCorrect: false }
        ],
        gentleTip: 'かげつ = months, しゅうかん = weeks, じかん = hours.'
      },
      {
        prompt: 'What do you say right as you enter someone’s home?',
        audioText: 'おじゃまします',
        options: [
          { label: 'おじゃまします', isCorrect: true },
          { label: 'ごちそうさまでした', isCorrect: false },
          { label: 'はじめまして', isCorrect: false }
        ],
        gentleTip: 'おじゃまします is the warm greeting when stepping into a home.'
      },
      {
        prompt: 'Which hiragana has a cute loop at the tail to tell it apart from め?',
        audioText: 'ぬ',
        options: [
          { label: 'ぬ (nu)', isCorrect: true },
          { label: 'わ (wa)', isCorrect: false },
          { label: 'れ (re)', isCorrect: false }
        ],
        gentleTip: 'Remember: "nu" has a loop, while め (me) does not!'
      }
    ]
  }
];
