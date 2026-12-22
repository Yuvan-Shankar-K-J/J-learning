import { BookChapter } from './types';

export const VOLUME_1_PRE_N5: BookChapter[] = [
  {
    id: 'v1_l01_three_scripts',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 1,
    title: 'Welcome to Japanese: Why There Are Three Alphabets',
    subtitle: 'See how Hiragana, Katakana, and Kanji work together as a team—before memorizing a single letter.',
    tag: 'Orientation',
    pages: [
      {
        kind: 'concept',
        heading: 'No spaces between words—here is how your eyes read Japanese',
        body: [
          'Take a deep breath. If Japanese looks like a wall of mysterious symbols right now, here is a comforting secret: Japanese actually makes reading EASIER for your eyes once you know one simple trick.',
          'English puts blank spaces between words. Written Japanese does not use spaces at all. Instead, it dresses different kinds of words in three different outfits—Hiragana, Katakana, and Kanji—so your eyes instantly spot where one word ends and the next begins.',
          'Think of it like color-coding a sentence: Kanji carries the heavy meaning (nouns and core ideas), Katakana dresses up borrowed foreign words (like "coffee" or "hotel"), and Hiragana acts as the friendly grammar glue holding everything together.',
        ],
        comparison: {
          leftLabel: 'English (uses blank spaces)',
          leftText: 'I drink coffee.',
          rightLabel: 'Japanese (3 scripts separate words)',
          rightText: '私はコーヒーを飲みます。',
        },
        takeaway: 'You do not learn all three at once. Start with Hiragana—it can spell every single sound in Japanese.',
      },
      {
        kind: 'culture',
        heading: 'A Friendly Warning About Book Fonts vs. Handwriting',
        tipTitle: 'Why き, さ, and そ look slightly different in books vs. by hand',
        body: [
          'When you look at a printed book or phone screen, characters like き (ki), さ (sa), and そ (so) often connect their bottom curve into one smooth loop. When a Japanese person writes them with a pen, they lift the pen and leave a small gap.',
          'Both are 100% the same letter! Never panic if a textbook font looks slightly connected compared to handwriting. Also notice Japanese punctuation: a tiny circle `。` is a period, and at the end of a question, the syllable `か` (ka) acts like a spoken question mark.',
        ],
        commonMistake: {
          wrong: 'Trying to memorize 2,000 Kanji on Day 1',
          right: 'Learn the 46 Hiragana first—then add Kanji slowly inside words you already speak',
          why: 'Hiragana unlocks pronunciation, grammar, and the tiny reading guides (furigana) printed above Kanji in manga and children’s books.',
        },
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · Spot Each Script’s Job',
        instructions: 'Look at how the three scripts share the work in one sentence.',
        exercises: [
          {
            prompt: 'Which script is used for grammar glue like は and を?',
            sentenceWithBlank: '私 [ _ ] コーヒー [ _ ] 飲みます。',
            options: ['Hiragana (ひらがな)', 'Katakana (カタカナ)', 'Kanji (漢字)'],
            answer: 'Hiragana (ひらがな)',
            explanation: 'Particles and verb endings are always written in soft, curvy Hiragana.',
          },
          {
            prompt: 'Which script is used for borrowed foreign words like コーヒー (coffee)?',
            sentenceWithBlank: '[ コーヒー ] を飲みます。',
            options: ['Katakana (カタカナ)', 'Hiragana (ひらがな)', 'Kanji (漢字)'],
            answer: 'Katakana (カタカナ)',
            explanation: 'Sharp, angular Katakana highlights foreign loanwords, menus, and sound effects.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which script can write EVERY sound in Japanese and is always learned first?',
        audioText: 'ひらがな',
        options: [
          { label: 'Hiragana (ひらがな)', isCorrect: true },
          { label: 'Kanji (漢字)', isCorrect: false },
        ],
        gentleTip: 'Hiragana is your master key to all Japanese sounds and grammar.',
      },
    ],
  },
  {
    id: 'v1_l02_sounds_and_rhythm',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 2,
    title: 'How Japanese Sounds: 5 Pure Vowels & Steady Beats',
    subtitle: 'Why Japanese pronunciation is delightfully predictable—and how holding a sound changes meaning.',
    tag: 'Orientation',
    pages: [
      {
        kind: 'concept',
        heading: 'Five Vowels That Never Change Their Mind',
        body: [
          'English vowels are sneaky: the letter "a" sounds completely different in "cat", "car", "cake", and "about". Japanese has only 5 vowels—a, i, u, e, o—and they NEVER change. Once you learn them today, you can pronounce every Japanese word accurately forever.',
          'Even better, Japanese marches to a steady musical beat. Every single character gets ONE equal beat of time—just like tapping your foot to a metronome. Even `ん` (n) and the tiny silent pause `っ` get their own full beat!',
          'Because every beat counts, stretching a vowel for two beats instead of one creates a completely different word. Saying "oba-san" (4 beats) calls someone "auntie", while "obaa-san" (5 beats) calls someone "grandmother"!',
        ],
        comparison: {
          leftLabel: 'おばさん (4 beats)',
          leftText: 'o-ba-sa-n = aunt',
          rightLabel: 'おばあさん (5 beats)',
          rightText: 'o-ba-a-sa-n = grandmother',
        },
        takeaway: 'Never rush or swallow vowels—give every character one clean, steady beat.',
      },
      {
        kind: 'culture',
        heading: 'Two Natural Pronunciation Secrets',
        tipTitle: 'Why すきです sounds like "ski dess" & Long-Vowel Spelling Rules',
        body: [
          '1. Whispered Vowels: When "i" or "u" sits between quiet consonants (k, s, t, p, h, sh, ch) or at the very end of です (desu) and ます (masu), native speakers whisper it so softly it almost disappears. That is why すきです ("I like it") sounds like "s(u)ki des(u)".',
          '2. Spelling Long Vowels: To stretch "e" for 2 beats, Japanese usually writes `い` after it (えいが = eega, せんせい = sensee), with a few `え` words like おねえさん. To stretch "o", Japanese usually writes `う` (ありがとう), with a handful of `お` exceptions like おおきい (big), とおい (far), and おおい (many).',
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · Count the Musical Beats',
        instructions: 'Tap out each beat in your head.',
        exercises: [
          {
            prompt: 'How many beats are in にほん (ni-ho-n, Japan)?',
            sentenceWithBlank: 'に・ほ・ん = [ _ ] beats',
            options: ['3 beats (ん gets its own beat)', '2 beats'],
            answer: '3 beats (ん gets its own beat)',
            explanation: 'ん always receives 1 full beat of time.',
          },
          {
            prompt: 'How many beats are in きって (ki-[pause]-te, stamp)?',
            sentenceWithBlank: 'き・っ・て = [ _ ] beats',
            options: ['3 beats (small っ is 1 silent beat)', '2 beats'],
            answer: '3 beats (small っ is 1 silent beat)',
            explanation: 'Small っ holds a 1-beat silent pause before releasing the next consonant.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Why does vowel length matter in いえ (house) vs. いいえ (no)?',
        audioText: 'いいえ',
        options: [
          { label: 'Holding the vowel longer changes the word’s meaning', isCorrect: true },
          { label: 'It is only for emphasis', isCorrect: false },
        ],
        gentleTip: 'いえ = 2 beats (house); いいえ = 3 beats (no / you’re welcome).',
      },
    ],
  },
  {
    id: 'v1_l03_greetings_day_one',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 3,
    title: 'Speak on Day 1: Greetings, Bowing & Home/Meal Pairs',
    subtitle: 'Start speaking polite, natural Japanese immediately—and learn the social habits behind the words.',
    tag: 'Orientation',
    pages: [
      {
        kind: 'items',
        heading: 'Your Essential Day-One Phrases',
        intro: 'In modern Japanese, everyday greetings are almost always written in Hiragana.',
        itemType: 'vocab',
        items: [
          { id: 'v1_ohayou', japanese: 'おはようございます / こんにちは / こんばんは', romaji: 'ohayou gozaimasu / konnichiwa / konbanwa', english: 'Good morning / Hello / Good evening', whyAndHow: 'Drop ございます with close friends or family. Notice こんにちは and こんばんは end with は, pronounced "wa".' },
          { id: 'v1_sumimasen', japanese: 'すみません / ありがとうございます / いいえ', romaji: 'sumimasen / arigatou gozaimasu / iie', english: 'Excuse me・Sorry / Thank you / You’re welcome', whyAndHow: 'すみません is a Swiss-army knife: use it to get a waiter’s attention, apologize lightly, or thank someone who went out of their way for you. いいえ means both "No" and "Not at all / You’re welcome".' },
          { id: 'v1_home_pairs', japanese: 'いってきます ↔ いってらっしゃい / ただいま ↔ おかえりなさい', romaji: 'ittekimasu / tadaima', english: 'I’m off ↔ See you! / I’m home ↔ Welcome back', whyAndHow: 'Japanese households love call-and-response pairs whenever someone leaves or walks back through the front door.' },
          { id: 'v1_meal_pairs', japanese: 'いただきます ↔ ごちそうさまでした', romaji: 'itadakimasu / gochisousama deshita', english: 'Before eating ↔ After eating', whyAndHow: 'Put your palms together lightly before a meal to thank the food and cook—never use that gesture as a street greeting!' },
        ],
      },
      {
        kind: 'culture',
        heading: 'How to Sound Truly Natural (Bowing, "Sayoonara" & "You")',
        tipTitle: 'Why Japanese people rarely say さようなら or あなた',
        body: [
          '1. Bowing (Ojigi): A 30-degree bow shows respect on first meetings; a gentle 15-degree bow works for everyday hellos; a light head nod is plenty for store clerks.',
          '2. Don’t overuse さようなら: Saying "Sayoonara" to a friend sounds oddly final, like you won’t see them for a long time (mostly used between teachers and students). With friends and coworkers, say じゃあ、また ("See you later!") or しつれいします ("Excuse me for leaving").',
          '3. Avoid あなた ("you"): Calling someone あなた directly can feel distant or overly blunt. Instead, use their family name + さん (e.g., 田中さん = Tanaka-san). Never attach ～さん to your own name!',
          '4. Answer roll call with はい (not ええ), and listen for fun modern abbreviations (略語) like コンビニ (convenience store), スマホ (smartphone), and エアコン (air conditioner).',
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'What is the polite way to reply when someone thanks you?',
        audioText: 'いいえ',
        options: [
          { label: 'いいえ (Not at all / You’re welcome)', isCorrect: true },
          { label: 'さようなら', isCorrect: false },
        ],
        gentleTip: 'いいえ means both "No" and "You’re welcome / Don’t mention it".',
      },
    ],
  },
  {
    id: 'v1_l04_hiragana_vowels',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 4,
    title: 'Hiragana 1: The 5 Vowels (あ・い・う・え・お)',
    subtitle: 'Master the 5 building blocks of Japanese and read your very first real words today.',
    tag: 'Hiragana',
    pages: [
      {
        kind: 'items',
        heading: 'Meet the 5 Vowels',
        intro: 'Every character below is one pure vowel sound that never shifts.',
        itemType: 'kana',
        items: [
          { id: 'v1_a', japanese: 'あ', romaji: 'a', english: 'ah (as in "father")', whyAndHow: '3 strokes. Cross + big curved loop. Compare お, which has a floating dot on the top right.' },
          { id: 'v1_i', japanese: 'い', romaji: 'i', english: 'ee (as in "ski")', whyAndHow: '2 strokes. Two gentle vertical curves; the left stroke hooks slightly upward.' },
          { id: 'v1_u', japanese: 'う', romaji: 'u', english: 'oo (as in "spoon", relaxed lips)', whyAndHow: '2 strokes. A short top tick above a smooth curve.' },
          { id: 'v1_e', japanese: 'え', romaji: 'e', english: 'eh (as in "bet")', whyAndHow: '2 strokes. Top tick + a lively zig-zag sweep.' },
          { id: 'v1_o', japanese: 'お', romaji: 'o', english: 'oh (as in "or")', whyAndHow: '3 strokes. Cross + loop + a floating dot on the upper right.' },
        ],
      },
      {
        kind: 'items',
        heading: 'Words You Can Already Read!',
        intro: 'Just with these 5 letters, you can already read real Japanese words with zero romaji.',
        itemType: 'vocab',
        items: [
          { id: 'v1_ai', japanese: 'あい', romaji: 'ai', english: 'love', whyAndHow: 'あ (a) + い (i).' },
          { id: 'v1_ie', japanese: 'いえ', romaji: 'ie', english: 'house / home', whyAndHow: '2 beats: い・え. Stretch the い to 3 beats (いいえ) and it becomes "no / you’re welcome"!' },
          { id: 'v1_ue', japanese: 'うえ', romaji: 'ue', english: 'above / on top', whyAndHow: 'う (u) + え (e).' },
          { id: 'v1_aoi', japanese: 'あおい', romaji: 'aoi', english: 'blue (and green traffic lights!)', whyAndHow: 'あ・お・い. Fun cultural note: Japanese calls green traffic lights and unripe apples "aoi"!' },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which word means "house" (2 beats)?',
        audioText: 'いえ',
        options: [
          { label: 'いえ', isCorrect: true },
          { label: 'いいえ', isCorrect: false },
        ],
        gentleTip: 'いえ = house (2 beats); いいえ = no (3 beats).',
      },
    ],
  },
  {
    id: 'v1_l05_hiragana_k_row',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 5,
    title: 'Hiragana 2: K-Row (か〜こ) & G-Row (が〜ご)',
    subtitle: 'Add two tiny dots (dakuten) to turn crisp K-sounds into voiced G-sounds.',
    tag: 'Hiragana',
    pages: [
      {
        kind: 'items',
        heading: 'K-Row & Voiced G-Row',
        intro: 'Put your hand on your throat: K has no buzz; add two dots (゛) and your throat buzzes to make G!',
        itemType: 'kana',
        items: [
          { id: 'v1_ka', japanese: 'か / が', romaji: 'ka / ga', english: 'ka / ga', whyAndHow: '3 strokes. Curved hook + slash + short tick (keep the two dots smaller than the 3rd stroke).' },
          { id: 'v1_ki', japanese: 'き / ぎ', romaji: 'ki / gi', english: 'ki / gi', whyAndHow: '4 handwritten strokes (bottom curve detached); 3 connected strokes in print.' },
          { id: 'v1_ku', japanese: 'く / ぐ', romaji: 'ku / gu', english: 'ku / gu', whyAndHow: '1 stroke. Looks like a bird’s beak "<".' },
          { id: 'v1_ke', japanese: 'け / げ', romaji: 'ke / ge', english: 'ke / ge', whyAndHow: '3 strokes. Left curve + horizontal bar + right sweep.' },
          { id: 'v1_ko', japanese: 'こ / ご', romaji: 'ko / go', english: 'ko / go', whyAndHow: '2 horizontal curves.' },
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · Read Real Words',
        instructions: 'Sound out each Hiragana word.',
        exercises: [
          {
            prompt: 'What does えき mean?',
            sentenceWithBlank: 'えき = [ _ ]',
            options: ['train station', 'autumn', 'umbrella'],
            answer: 'train station',
            explanation: 'え (e) + き (ki) = えき (station).',
          },
          {
            prompt: 'What does かぎ mean?',
            sentenceWithBlank: 'かぎ = [ _ ]',
            options: ['key', 'red', 'pool'],
            answer: 'key',
            explanation: 'か (ka) + ぎ (gi) = かぎ (key).',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'What do the two little dots ゛ do to か?',
        audioText: 'が',
        options: [
          { label: 'Turn ka into ga (が)', isCorrect: true },
          { label: 'Stretch the vowel', isCorrect: false },
        ],
        gentleTip: 'Two dots (dakuten) voice K → G.',
      },
    ],
  },
  {
    id: 'v1_l06_hiragana_s_row',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 6,
    title: 'Hiragana 3: S-Row (さ〜そ) & Z-Row (ざ〜ぞ)',
    subtitle: 'Learn S and Z—and watch out for し ("shi") and じ ("ji").',
    tag: 'Hiragana',
    pages: [
      {
        kind: 'items',
        heading: 'S-Row & Voiced Z-Row',
        intro: 'There is no "si" or "zi" in native Japanese—し is always "shi" and じ is always "ji".',
        itemType: 'kana',
        items: [
          { id: 'v1_sa', japanese: 'さ / ざ', romaji: 'sa / za', english: 'sa / za', whyAndHow: '3 strokes by hand (disconnected bottom curve, just like き).' },
          { id: 'v1_shi', japanese: 'し / じ', romaji: 'shi / ji', english: 'shi / ji', whyAndHow: '1 stroke like a fishing hook or umbrella handle.' },
          { id: 'v1_su', japanese: 'す / ず', romaji: 'su / zu', english: 'su / zu', whyAndHow: '2 strokes. Cross + vertical loop that tails downward.' },
          { id: 'v1_se', japanese: 'せ / ぜ', romaji: 'se / ze', english: 'se / ze', whyAndHow: '3 strokes.' },
          { id: 'v1_so', japanese: 'そ / ぞ', romaji: 'so / zo', english: 'so / zo', whyAndHow: '1 zig-zag stroke (or 2 strokes in some handwriting).' },
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · Read Real Words',
        instructions: 'Match each word.',
        exercises: [
          {
            prompt: 'What does すし mean?',
            sentenceWithBlank: 'すし = [ _ ]',
            options: ['sushi', 'desk', 'umbrella'],
            answer: 'sushi',
            explanation: 'す (su) + し (shi) = すし.',
          },
          {
            prompt: 'What does かさ mean?',
            sentenceWithBlank: 'かさ = [ _ ]',
            options: ['umbrella', 'chair', 'morning'],
            answer: 'umbrella',
            explanation: 'か (ka) + さ (sa) = かさ.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'How is し pronounced?',
        audioText: 'し',
        options: [
          { label: 'shi', isCorrect: true },
          { label: 'si', isCorrect: false },
        ],
        gentleTip: 'し is always pronounced "shi".',
      },
    ],
  },
  {
    id: 'v1_l07_hiragana_t_row',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 7,
    title: 'Hiragana 4: T-Row (た〜と), D-Row & Small っ',
    subtitle: 'Meet ち ("chi") and つ ("tsu"), plus the tiny pause っ that doubles consonants.',
    tag: 'Hiragana',
    pages: [
      {
        kind: 'items',
        heading: 'T-Row, D-Row & Small っ',
        intro: 'Over 90% of words use じ/ず for "ji/zu"; ぢ/づ are rare.',
        itemType: 'kana',
        items: [
          { id: 'v1_ta', japanese: 'た / だ', romaji: 'ta / da', english: 'ta / da', whyAndHow: '4 strokes. Left cross + こ on the right.' },
          { id: 'v1_chi', japanese: 'ち / ぢ', romaji: 'chi / ji', english: 'chi / ji (rare)', whyAndHow: '2 strokes. Looks like the number "5".' },
          { id: 'v1_tsu', japanese: 'つ / づ', romaji: 'tsu / zu', english: 'tsu / zu (rare)', whyAndHow: '1 curving wave. Shrink it to っ to create a 1-beat silent pause before the next consonant (きって = kitte).' },
          { id: 'v1_te', japanese: 'て / で', romaji: 'te / de', english: 'te / de', whyAndHow: '1 stroke. Also an everyday grammar particle!' },
          { id: 'v1_to', japanese: 'と / ど', romaji: 'to / do', english: 'to / do', whyAndHow: '2 strokes. Short tick + curved "C".' },
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · Small っ Sound-Wave Pause',
        instructions: 'Spot the word with a double consonant.',
        exercises: [
          {
            prompt: 'Which word means "postage stamp" (ki-[pause]-te)?',
            sentenceWithBlank: '[ _ ] をください。',
            options: ['きって', 'きて'],
            answer: 'きって',
            explanation: 'きって = stamp; きて = "please come".',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'What does small っ do before a consonant?',
        audioText: 'きっぷ',
        options: [
          { label: 'Holds a 1-beat silent pause before the next consonant', isCorrect: true },
          { label: 'Stretches the vowel before it', isCorrect: false },
        ],
        gentleTip: 'Small っ holds a 1-beat pause (きっぷ = ki-[pause]-pu).',
      },
    ],
  },
  {
    id: 'v1_l08_hiragana_n_row',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 8,
    title: 'Hiragana 5: N-Row (な・に・ぬ・ね・の)',
    subtitle: 'Learn the N-row and の—the tiny "glue" character you will see in almost every sentence.',
    tag: 'Hiragana',
    pages: [
      {
        kind: 'items',
        heading: 'N-Row Characters',
        intro: 'Remember: double "n" (like さんねん) uses ん + N-row, never small っ.',
        itemType: 'kana',
        items: [
          { id: 'v1_na', japanese: 'な', romaji: 'na', english: 'na', whyAndHow: '4 strokes. Cross + floating dot + loop.' },
          { id: 'v1_ni', japanese: 'に', romaji: 'ni', english: 'ni', whyAndHow: '3 strokes. Left line + こ on right. Also a time/place particle.' },
          { id: 'v1_nu', japanese: 'ぬ', romaji: 'nu', english: 'nu', whyAndHow: '2 strokes. Ends in a loop (compare め later, which has no loop).' },
          { id: 'v1_ne', japanese: 'ね', romaji: 'ne', english: 'ne', whyAndHow: '2 strokes. Vertical line + zig-zag with loop.' },
          { id: 'v1_no', japanese: 'の', romaji: 'no', english: 'no', whyAndHow: '1 circular stroke. Means "\'s" or "of" (わたしのほん = my book).' },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'How do you write "cat" (neko)?',
        audioText: 'ねこ',
        options: [
          { label: 'ねこ', isCorrect: true },
          { label: 'ぬこ', isCorrect: false },
        ],
        gentleTip: 'ね (ne) + こ (ko) = ねこ (cat).',
      },
    ],
  },
  {
    id: 'v1_l09_hiragana_h_row',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 9,
    title: 'Hiragana 6: H-Row (は〜ほ), B-Row & P-Row',
    subtitle: 'Learn H, B (゛), and P (゜)—plus the famous topic marker は ("wa").',
    tag: 'Hiragana',
    pages: [
      {
        kind: 'items',
        heading: 'H-Row, B-Row & P-Row',
        intro: 'A tiny circle (゜) turns H into P! For ふ (fu), blow air gently without biting your lip.',
        itemType: 'kana',
        items: [
          { id: 'v1_ha', japanese: 'は / ば / ぱ', romaji: 'ha / ba / pa', english: 'ha / ba / pa', whyAndHow: '3 strokes. Pronounced "wa" ONLY when it acts as the topic tag after a word!' },
          { id: 'v1_hi', japanese: 'ひ / び / ぴ', romaji: 'hi / bi / pi', english: 'hi / bi / pi', whyAndHow: '1 smiling curve.' },
          { id: 'v1_fu', japanese: 'ふ / ぶ / ぷ', romaji: 'fu / bu / pu', english: 'fu / bu / pu', whyAndHow: '4 strokes. Gentle breath between "h" and "f".' },
          { id: 'v1_he', japanese: 'へ / べ / ぺ', romaji: 'he / be / pe', english: 'he / be / pe', whyAndHow: '1 mountain peak. Pronounced "e" when used as a direction arrow.' },
          { id: 'v1_ho', japanese: 'ほ / ぼ / ぽ', romaji: 'ho / bo / po', english: 'ho / bo / po', whyAndHow: '4 strokes. Like は, but with TWO top horizontal bars.' },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'What does the small circle ゜ do to は?',
        audioText: 'ぱ',
        options: [
          { label: 'Changes ha → pa (ぱ)', isCorrect: true },
          { label: 'Changes ha → ba (ば)', isCorrect: false },
        ],
        gentleTip: '゛ = B-row; ゜ = P-row.',
      },
    ],
  },
  {
    id: 'v1_l10_hiragana_m_y_rows',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 10,
    title: 'Hiragana 7: M-Row (ま〜も) & Y-Row (や・ゆ・よ)',
    subtitle: 'Distinguish ま vs. も and prepare for Y-row glide combinations.',
    tag: 'Hiragana',
    pages: [
      {
        kind: 'items',
        heading: 'M-Row & Y-Row',
        intro: 'Japanese only has 3 Y-sounds: や (ya), ゆ (yu), and よ (yo).',
        itemType: 'kana',
        items: [
          { id: 'v1_ma', japanese: 'ま', romaji: 'ma', english: 'ma', whyAndHow: '3 strokes. Top bar longer than bottom bar + loop.' },
          { id: 'v1_mi', japanese: 'み', romaji: 'mi', english: 'mi', whyAndHow: '2 strokes. Looks like a cursive "21".' },
          { id: 'v1_mu', japanese: 'む', romaji: 'mu', english: 'mu', whyAndHow: '3 strokes. Horizontal + loop + right dot.' },
          { id: 'v1_me', japanese: 'め', romaji: 'me', english: 'me', whyAndHow: '2 strokes. Like ぬ without the bottom loop.' },
          { id: 'v1_mo', japanese: 'も', romaji: 'mo', english: 'mo', whyAndHow: '3 strokes. Fishhook + two horizontal bars.' },
          { id: 'v1_yayuyo', japanese: 'や・ゆ・よ', romaji: 'ya · yu · yo', english: 'ya · yu · yo', whyAndHow: 'Full-size normally, or shrunk (ゃ/ゅ/ょ) to blend into other sounds.' },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which character has NO loop at the bottom?',
        audioText: 'め',
        options: [
          { label: 'め (me)', isCorrect: true },
          { label: 'ぬ (nu)', isCorrect: false },
        ],
        gentleTip: 'め = no loop; ぬ = loop.',
      },
    ],
  },
  {
    id: 'v1_l11_hiragana_r_w_n',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 11,
    title: 'Hiragana 8: R-Row, W-Row, ん, Compound Glides & Typing',
    subtitle: 'Complete all 46 Hiragana, learn how ん changes sound, and type Japanese on any keyboard.',
    tag: 'Hiragana',
    pages: [
      {
        kind: 'items',
        heading: 'R-Row, W-Row & ん',
        intro: 'Tap Japanese "r" lightly behind your upper teeth—halfway between "d" and "l".',
        itemType: 'kana',
        items: [
          { id: 'v1_ra_ro', japanese: 'ら・り・る・れ・ろ', romaji: 'ra · ri · ru · re · ro', english: 'ra–ro', whyAndHow: 'る has a loop; ろ has no loop. れ flicks up (compare わ curving inward and ね looping).' },
          { id: 'v1_wa_wo', japanese: 'わ・を', romaji: 'wa · o (typed: wo)', english: 'wa · object tag o', whyAndHow: 'を is ONLY used as the direct-object tag after a noun, and is pronounced "o".' },
          { id: 'v1_n', japanese: 'ん', romaji: 'n (typed: nn)', english: 'n (1 full beat)', whyAndHow: 'ん subtly adapts to its neighbor: like [m] before p/b/m (しんぶん = shimbun), [n] before t/d/n/s/z, and [ŋ] before k/g.' },
        ],
      },
      {
        kind: 'culture',
        heading: '33 Compound Glides (ゃ・ゅ・ょ) & Keyboard Typing',
        tipTitle: 'き + ゃ = きゃ (1 single beat!), plus typing tips',
        body: [
          '1. Any i-column kana (except い) + small ゃ/ゅ/ょ fuses into ONE beat: きゃ (kya), しゃ (sha), ちゃ (cha), りょ (ryo). Watch the beat difference: きょう (today, 2 beats) vs. きよう (skillful, 3 beats).',
          '2. Typing on a computer or phone: type "nn" for ん so it doesn’t turn into な/に/ぬ, type "wo" for を, and double any consonant for っ (typing "kitte" gives きって).',
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'How do you reliably type ん by itself or before a vowel?',
        audioText: 'ん',
        options: [
          { label: 'nn', isCorrect: true },
          { label: 'n + space', isCorrect: false },
        ],
        gentleTip: 'Typing "nn" guarantees ん.',
      },
    ],
  },
  {
    id: 'v1_l12_sentence_blueprint',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 12,
    title: 'Your First Sentences: Verb Last, です, か & なに vs. なん',
    subtitle: 'Now that you can read Hiragana, see how Japanese puts sentences together.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Sticky Name-Tags & Waiting for the End',
        body: [
          'In English, word order tells you who did what ("Dog bites man" vs. "Man bites dog"). In Japanese, tiny 1-character tags called particles stick AFTER each word to tell you its job—and the main action or です ("is/am/are") always waits at the VERY END.',
          'Japanese also skips "a/the" and plurals: ほん can mean "a book", "the book", or "books" depending on context.',
          'Want to ask a question? Do NOT scramble the word order like English does! Just add `か` (ka) at the very end of a statement.',
        ],
        comparison: {
          leftLabel: 'Statement',
          leftText: 'これはほん*です*。(This is a book.)',
          rightLabel: 'Question (+ か)',
          rightText: 'これはなん*ですか*。(What is this?)',
        },
        takeaway: 'Use なん ("what") before です, t/d/n sounds, and counters (なんですか, なんじ); use なに standalone or before を/が.',
      },
      {
        kind: 'workbook_order',
        heading: 'Practice · Build Japanese Word Order',
        instructions: 'Tap the tiles in natural Japanese order.',
        exercises: [
          {
            englishPrompt: 'I drink water.',
            tiles: ['のみます。', 'みずを', 'わたしは'],
            correctSentence: 'わたしはみずをのみます。',
            romaji: 'Watashi wa mizu o nomimasu.',
            explanation: 'Topic (わたしは) → Object (みずを) → Verb (のみます).',
          },
          {
            englishPrompt: 'What is this?',
            tiles: ['なんですか。', 'これは'],
            correctSentence: 'これはなんですか。',
            romaji: 'Kore wa nan desu ka.',
            explanation: 'Topic (これは) + なん (before です) + ですか.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which form of "what" goes directly before です?',
        audioText: 'なんですか',
        options: [
          { label: 'なん (なんですか)', isCorrect: true },
          { label: 'なに (なにですか)', isCorrect: false },
        ],
        gentleTip: 'なに shifts to なん before です, t/d/n, and counters.',
      },
    ],
  },
  {
    id: 'v1_l13_wa_vs_ga',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 13,
    title: 'は (Topic) vs. が (Subject) & Dropping "I" and "You"',
    subtitle: 'Finally understand the difference between は and が without confusing grammar jargon.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'The Stage Spotlight vs. The New Actor',
        body: [
          'Every beginner asks: "What is the difference between は and が?" Here is the easiest way to picture them:',
          '• Think of は ("wa") as setting the STAGE CURTAIN ("Speaking of X, here is what I want to say..."). Once everyone knows who we are talking about—like "me" or "you"—Japanese simply DROPS the topic! Repeating "watashi wa" in every sentence sounds stiff.',
          '• Think of が ("ga") as pointing a BRIGHT SPOTLIGHT at new information or an answer: "WHO is the teacher?" → "Tanaka-san is!" Because question words (だれ who, どれ which, なに what) ask for that spotlight, they ALWAYS take が and NEVER は.',
          '• が also pairs naturally with feelings and existence: すき (like), きらい (dislike), ほしい (want), わかる (understand), じょうず (good at), and ある/いる (exist).',
        ],
        comparison: {
          leftLabel: 'Setting the Stage (は)',
          leftText: 'わたしはがくせいです。(As for me, I’m a student.)',
          rightLabel: 'Spotlight on Question Word (が)',
          rightText: 'だれががくせいですか。(WHO is a student?)',
        },
        takeaway: 'Never put は directly after a question word (だれは ❌ → だれが ⭕).',
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · Choose は or が',
        instructions: 'Pick the natural particle.',
        exercises: [
          {
            prompt: '"Who is the teacher?"',
            sentenceWithBlank: 'だれ [ _ ] せんせいですか。',
            options: ['が', 'は', 'を'],
            answer: 'が',
            explanation: 'Question words like だれ, どれ, なに always take が, never は.',
          },
          {
            prompt: '"Speaking of me, I am a student."',
            sentenceWithBlank: 'わたし [ _ ] がくせいです。',
            options: ['は', 'を'],
            answer: 'は',
            explanation: 'は introduces the topic of the sentence.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which sentence is natural in Japanese?',
        audioText: 'どれがわたしのですか',
        options: [
          { label: 'どれがわたしのですか。', isCorrect: true },
          { label: 'どれはわたしのですか。', isCorrect: false },
        ],
        gentleTip: 'Question words (どれ, だれ, なに) take が, not は.',
      },
    ],
  },
  {
    id: 'v1_l14_kosoado_part1',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 14,
    title: 'The KO-SO-A-DO Compass (Part 1): Objects, Nouns & Places',
    subtitle: 'See how Japanese splits the world into three invisible distance bubbles—and never mix up これ vs. この.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Why Japanese Has Three Distances Instead of Two',
        body: [
          'Picture yourself sitting at a café table with a friend. In English, you only have two pointing words: "this" for things close by, and "that" for things farther away.',
          'Japanese is a little more thoughtful—it notices where BOTH people are sitting. Anything right beside you or in your own hand starts with こ (ko). Anything sitting closer to your friend across the table starts with そ (so). So if your friend picks up a menu and asks about it, they call it こ ("this one in my hand"), while you call the exact same menu そ ("that one in your hand")!',
          'What if you both look out the window at a mountain far down the street? Since it is far from both of you, it starts with あ (a). And whenever you want to ask "which?" or "where?", you simply swap in ど (do).',
        ],
        comparison: {
          leftLabel: 'I hold it → これ',
          leftText: 'これはわたしのです。(This [near me] is mine.)',
          rightLabel: 'You hold it → それ',
          rightText: 'それはなんですか。(What is that [near you]?)',
        },
        takeaway: 'When someone asks "これはなんですか" ("What is this in my hand?"), you answer "それは…" ("That in your hand is...").',
      },
      {
        kind: 'items',
        heading: 'The First Three KO-SO-A-DO Families',
        intro: 'Every row follows the exact same こ・そ・あ・ど rhythm—watch the one irregular word あそこ!',
        itemType: 'vocab',
        items: [
          { id: 'v1_kore_dore', japanese: 'これ・それ・あれ・どれ', romaji: 'kore · sore · are · dore', english: 'this one · that one · that one over there · which one?', whyAndHow: 'Standalone nouns! They replace the object’s name completely. Never put another noun right after これ (say これです, NOT これほんです).' },
          { id: 'v1_kono_dono', japanese: 'この・その・あの・どの ＋ [Noun]', romaji: 'kono · sono · ano · dono', english: 'this [noun] · that [noun] · that [noun] over there · which [noun]?', whyAndHow: 'Always glued before a noun! このほん (this book), そのペン (that pen), あのひと (that person over there). Fun bonus: "あのう…" ("Um...") comes from あの while searching your memory!' },
          { id: 'v1_koko_doko', japanese: 'ここ・そこ・あそこ・どこ', romaji: 'koko · soko · asoko · doko', english: 'here · there · over there · where?', whyAndHow: 'Place words! Notice the one irregularity: it is あそこ (NOT あこ!). Example: トイレはどこですか (Where is the restroom?).' },
        ],
      },
      {
        kind: 'culture',
        heading: 'Two Classic Beginner Traps in KO-SO-A-DO',
        tipTitle: 'Trap 1: これほん ❌ vs. このほん ⭕ · Trap 2: どれは ❌ vs. どれが ⭕',
        body: [
          '• Trap 1: Because English uses "this" for both "this is mine" and "this book", beginners often say これほん. Remember: れ stands alone (これです); の needs a noun partner (このほん).',
          '• Trap 2: Question words like どれ ("which one?") and どのひと ("which person?") NEVER take は! Always use が: どれがあなたのですか ("Which one is yours?").',
        ],
        commonMistake: {
          wrong: 'どれはわたしのですか / これほんはいくらですか',
          right: 'どれがわたしのですか / このほんはいくらですか',
          why: 'Use が after question words, and use この (not これ) directly before a noun.',
        },
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · Master これ, この, ここ & どれ',
        instructions: 'Choose the exact KO-SO-A-DO word for each situation.',
        exercises: [
          {
            prompt: '"This book (in my hand) is interesting."',
            sentenceWithBlank: '[ _ ] ほんはおもしろいです。',
            options: ['この', 'これ', 'ここ'],
            answer: 'この',
            explanation: 'Directly before a noun (ほん), always use この.',
          },
          {
            prompt: '"Where is the station?"',
            sentenceWithBlank: 'えきは [ _ ] ですか。',
            options: ['どこ', 'どれ', 'どの'],
            answer: 'どこ',
            explanation: 'どこ asks "where?".',
          },
          {
            prompt: '"Which one (out of 3+ bags) is yours?"',
            sentenceWithBlank: '[ _ ] があなたのかばんですか。',
            options: ['どれ', 'どの', 'どこ'],
            answer: 'どれ',
            explanation: 'Standing alone without a noun right after it, use どれ + が.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which word means "over there" (far from both speaker and listener)?',
        audioText: 'あそこ',
        options: [
          { label: 'あそこ', isCorrect: true },
          { label: 'あこ', isCorrect: false },
        ],
        gentleTip: 'あそこ is the one irregular place word in the こ・そ・あ・ど grid.',
      },
    ],
  },
  {
    id: 'v1_l15_kosoado_part2',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 15,
    title: 'The KO-SO-A-DO Compass (Part 2): Polite Choices, Manner & Kind',
    subtitle: 'Choose between two items (どっち/どちら), point politely, and ask "how?" and "what kind?".',
    tag: 'Grammar',
    pages: [
      {
        kind: 'items',
        heading: 'Three More Families That Complete the Compass',
        intro: 'The exact same こ・そ・あ・ど pattern works for directions, manners, and types!',
        itemType: 'vocab',
        items: [
          { id: 'v1_kochira', japanese: 'こちら・そちら・あちら・どちら (casual: こっち・そっち・あっち・どっち)', romaji: 'kochira · sochira · achira · dochira', english: 'this way / polite "here" / which of two?', whyAndHow: 'Used for: (1) directions ("this way"), (2) choosing between TWO options ("coffee or tea, which?"), and (3) polite introductions ("This is Tanaka-san" = こちらはたなかさんです).' },
          { id: 'v1_kou', japanese: 'こう・そう・ああ・どう', romaji: 'kou · sou · aa · dou', english: 'like this · like that · that way · how?', whyAndHow: 'Used for actions and feelings! そうです ("That’s right!"), どうですか ("How is it?").' },
          { id: 'v1_konna', japanese: 'こんな・そんな・あんな・どんな ＋ [Noun]', romaji: 'konna · sonna · anna · donna', english: 'this kind of · that kind of · what kind of?', whyAndHow: 'Always before a noun! どんなおんがくがすきですか ("What kind of music do you like?").' },
        ],
      },
      {
        kind: 'dialogue',
        heading: 'Real-Life Dialogue · Ordering at a Café',
        setting: 'Ken and Maya are ordering pastries and drinks at the counter.',
        lines: [
          { speaker: 'Staff', japanese: 'いらっしゃいませ。コーヒーとおちゃ、どちらがよろしいですか。', romaji: 'Irasshaimase. Koohii to ocha, dochira ga yoroshii desu ka.', english: 'Welcome. Between coffee and tea, which would you prefer?' },
          { speaker: 'Maya', japanese: 'わたしはコーヒーにします。あ、このケーキもください。', romaji: 'Watashi wa koohii ni shimasu. A, kono keeki mo kudasai.', english: 'I’ll have coffee. Oh, this cake too, please.' },
          { speaker: 'Ken', japanese: 'えっと、それはなんですか。', romaji: 'Etto, sore wa nan desu ka.', english: 'Um, what is that (you’re pointing at)?' },
          { speaker: 'Staff', japanese: 'こちらはまっちゃのケーキです。あそこにおてあらいもございますよ。', romaji: 'Kochira wa maccha no keeki desu. Asoko ni otearai mo gozaimasu yo.', english: 'This is matcha cake. There is also a restroom over there.' },
        ],
      },
      {
        kind: 'workbook_order',
        heading: 'Practice · Build KO-SO-A-DO Sentences',
        instructions: 'Tap the tiles in natural Japanese order.',
        exercises: [
          {
            englishPrompt: 'Which one (of two) do you like?',
            tiles: ['すきですか。', 'どちらが'],
            correctSentence: 'どちらがすきですか。',
            romaji: 'Dochira ga suki desu ka.',
            explanation: 'どちら (or casual どっち) + が + すきですか.',
          },
          {
            englishPrompt: 'What kind of movie is this?',
            tiles: ['えいがですか。', 'どんな', 'これは'],
            correctSentence: 'これはどんなえいがですか。',
            romaji: 'Kore wa donna eiga desu ka.',
            explanation: 'Topic (これは) + どんな (what kind of) + noun (えいがですか).',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'You are choosing between TWO shirts (red or blue). Which question word fits?',
        audioText: 'どちらがいいですか',
        options: [
          { label: 'どちら / どっち (which of two)', isCorrect: true },
          { label: 'どれ (which of 3+)', isCorrect: false },
        ],
        gentleTip: 'Use どちら (polite) or どっち (casual) for two choices; どれ for three or more.',
      },
    ],
  },
  {
    id: 'v1_l16_no_to_mo',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 16,
    title: 'Connecting Ideas: の ("of / one"), と ("and") & も ("also")',
    subtitle: 'Build descriptive phrases and avoid the sneaky compliment trap.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'builder',
        heading: 'Three Multi-Tasking Connectors',
        formula: '[A] の [B] · [A] と [B] · [Topic] も',
        formulaMeaning: 'A’s B / A-type B · A and B · [Topic] too',
        whyItWorks:
          'の connects an owner to an item (わたしのペン = my pen), describes categories (にほんごのほん = Japanese book), and even replaces a repeated noun ("the red one" = あかいの). と links nouns in a complete list (never full sentences!). も means "also" and replaces は or が.',
        examples: [
          { japanese: 'これはわたしのペンです。', romaji: 'Kore wa watashi no pen desu.', english: 'This is my pen.', breakdown: 'わたし + の + ペン.' },
          { japanese: 'あかいのをください。', romaji: 'Akai no o kudasai.', english: 'Please give me the red one.', breakdown: 'あかい + の ("one").' },
          { japanese: 'きょうもきれいですね。', romaji: 'Kyou mo kirei desu ne.', english: 'You look lovely today too!', breakdown: 'Always use も, never は ("today, unlike other days")!' },
        ],
      },
      {
        kind: 'workbook_order',
        heading: 'Practice · Build Sentences with と and が',
        instructions: 'Assemble the sentence.',
        exercises: [
          {
            englishPrompt: 'I want coffee and tea.',
            tiles: ['ほしいです。', 'おちゃが', 'コーヒーと'],
            correctSentence: 'コーヒーとおちゃがほしいです。',
            romaji: 'Koohii to ocha ga hoshii desu.',
            explanation: 'と links the two nouns; ほしい takes が.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Why should you say きょうもきれいですね instead of きょうは…?',
        audioText: 'きょうもきれいですね',
        options: [
          { label: 'は implies "today (unlike other days)"; も means "today too!"', isCorrect: true },
          { label: 'は cannot be used with adjectives', isCorrect: false },
        ],
        gentleTip: 'Always use も when complimenting someone today!',
      },
    ],
  },
  {
    id: 'v1_l17_numbers_age_money',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 17,
    title: 'Numbers 0–9,999, Sound Changes, Money & Age',
    subtitle: 'Count cleanly, spot lucky/unlucky numbers, and ask prices in Yen.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'How Japanese Counts Past Ten—and Why 300 Sounds Different',
        body: [
          'Counting from 11 to 99 in Japanese is delightfully logical: ten-one (じゅういち) is 11, two-ten (にじゅう) is 20, and two-ten-five (にじゅうご) is 25. There are no strange words like "eleven", "twelve", or "fifty" to memorize!',
          'When you reach the hundreds and thousands, your mouth naturally smooths out a few hard combinations: 300 softens to さんびゃく, 600 becomes ろっぴゃく, and 800 becomes はっぴゃく. Think of it as your tongue taking the smoothest shortcut.',
        ],
        takeaway: 'Every yen price tag (〜えん) and age (〜さい) builds straight onto these same numbers.',
      },
      {
        kind: 'items',
        heading: 'Numbers & Sound Changes',
        intro: 'Watch the smooth sound shifts in 300, 600, 800, 3,000, and 8,000.',
        itemType: 'vocab',
        items: [
          { id: 'v1_1_10', japanese: 'いち・に・さん・よん(し)・ご・ろく・なな(しち)・はち・きゅう(く)・じゅう', romaji: '1–10', english: '1 to 10', whyAndHow: 'Use よん/なな/きゅう as defaults. し sounds like "death" and く sounds like "suffering", so buildings often skip room 4 and 9.' },
          { id: 'v1_100_1000', japanese: 'ひゃく・さんびゃく・ろっぴゃく・はっぴゃく / せん・さんぜん・はっせん', romaji: 'hyaku / sen', english: '100s & 1,000s', whyAndHow: '300=さんびゃく, 600=ろっぴゃく, 800=はっぴゃく; 3,000=さんぜん, 8,000=はっせん.' },
          { id: 'v1_age_money', japanese: '〜さい（はたち = 20） / 〜えん / いくらですか', romaji: '-sai / -en / ikura desu ka', english: 'years old / yen / How much?', whyAndHow: 'Say きゅうさい for 9 years old—never くさい (which means "smelly"!). Age 20 has a special word: はたち.' },
        ],
      },
      {
        kind: 'dialogue',
        heading: 'At a Stationary Shop · Asking Prices',
        setting: 'Maya picks out a notebook and a pen at a neighborhood shop.',
        lines: [
          { speaker: 'Maya', japanese: 'すみません、このノートはいくらですか。', romaji: 'Sumimasen, kono nooto wa ikura desu ka.', english: 'Excuse me, how much is this notebook?' },
          { speaker: 'Clerk', japanese: 'それはさんびゃくえんです。', romaji: 'Sore wa sanbyaku-en desu.', english: 'That one is 300 yen.' },
          { speaker: 'Maya', japanese: 'じゃあ、このノートとあかいペンをください。', romaji: 'Jaa, kono nooto to akai pen o kudasai.', english: 'Well then, please give me this notebook and the red pen.' },
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Practice · Prices & Age',
        instructions: 'Pick the accurate reading.',
        exercises: [
          {
            prompt: 'How do you read 300 yen?',
            sentenceWithBlank: '300円 = [ _ ] えん',
            options: ['さんびゃく', 'さんひゃく', 'さんぴゃく'],
            answer: 'さんびゃく',
            explanation: '300 voices h → b: さんびゃく.',
          },
          {
            prompt: 'How do you say "20 years old"?',
            sentenceWithBlank: '20歳 = [ _ ]',
            options: ['はたち', 'にじゅうさい'],
            answer: 'はたち',
            explanation: '20 years old uses the traditional reading はたち.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'How do you ask "How much is this?"',
        audioText: 'これはいくらですか',
        options: [
          { label: 'これはいくらですか。', isCorrect: true },
          { label: 'これはなんさいですか。', isCorrect: false },
        ],
        gentleTip: 'いくら = how much; なんさい = how old.',
      },
    ],
  },
  {
    id: 'v1_l18_time_calendar_approx',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 18,
    title: 'Clock Time, Calendar Dates & ごろ vs. ぐらい',
    subtitle: 'Tell time, master よっか vs. ようか, and say "around" vs. "about".',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Going From Big to Small on the Calendar',
        body: [
          'When writing a date, Japanese always zooms in from the biggest picture to the smallest detail: Year first, then Month, then Day, and finally the Hour. It is like zooming in on a map from country → city → street.',
          'When telling time, remember two handy words: ごろ means "around" a specific point on the clock ("around 3:00"), while ぐらい means "about" a length of time ("about 30 minutes").',
        ],
        takeaway: 'Months are super easy: just say the number + がつ (いちがつ January, にがつ February, さんがつ March...).',
      },
      {
        kind: 'items',
        heading: 'Time, Dates & Approximation',
        intro: 'Japanese dates always go from largest to smallest: Year → Month → Day.',
        itemType: 'vocab',
        items: [
          { id: 'v1_hours', japanese: '〜じ（よじ・しちじ・くじ）・はん（:30）', romaji: '-ji · han', english: 'o’clock · half past', whyAndHow: '4:00=よじ, 7:00=しちじ, 9:00=くじ. ごぜん (AM) and ごご (PM) go BEFORE the time.' },
          { id: 'v1_days', japanese: 'ついたち・ふつか・みっか・よっか(4th)・ようか(8th)・はつか(20th)', romaji: 'calendar days', english: 'irregular days of month', whyAndHow: 'Easy trick: 8 is double 4, so the 8th (ようか) has the double-long vowel compared to the 4th (よっか)!' },
          { id: 'v1_goro_gurai', japanese: '〜ごろ (time point) vs. 〜ぐらい (duration / amount)', romaji: '-goro vs. -gurai', english: 'around [3:00] vs. about [30 mins]', whyAndHow: 'さんじごろ (around 3 o’clock) vs. さんじゅっぷんぐらい (about 30 minutes).' },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which phrase means "around 7 o’clock" (a point on the clock)?',
        audioText: 'しちじごろ',
        options: [
          { label: 'しちじごろ', isCorrect: true },
          { label: 'しちじかんごろ', isCorrect: false },
        ],
        gentleTip: 'ごろ attaches to clock times; ぐらい attaches to durations and amounts.',
      },
    ],
  },
  {
    id: 'v1_l19_existence_and_locations',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 19,
    title: 'Existence (あります vs. います), Events & Exact Locations',
    subtitle: 'Say where people, things, and events are—and tell となり apart from よこ.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Living vs. Non-Living + Static に vs. Event で',
        body: [
          'Easy memory trick: Aru = Inanimate (A-I) for non-living things and plants (ほんがあります). Iru = Animate (I-A) for people and animals (ねこがいます).',
          'Static things sitting in a spot use に (へやにテレビがあります). EVENTS happening at a venue (concerts, parties, classes) use で (こうえんでコンサートがあります).',
        ],
        comparison: {
          leftLabel: 'Static Object (に)',
          leftText: 'えきのまえにコンビニがあります。',
          rightLabel: 'Event Happening (で)',
          rightText: 'えきのまえでおまつりがあります。',
        },
        takeaway: 'Watch two lookalike verbs: います ("exist", neg. いません) vs. いります ("need", neg. いりません).',
      },
      {
        kind: 'items',
        heading: 'Spatial Blueprint: となり vs. よこ',
        intro: 'Pattern: [Landmark] の [Location] に [Thing] があります/います.',
        itemType: 'vocab',
        items: [
          { id: 'v1_loc_basic', japanese: 'うえ・した・なか・そと・まえ・うしろ・みぎ・ひだり', romaji: 'ue · shita · naka · soto · mae · ushiro · migi · hidari', english: 'on · under · inside · outside · front · behind · right · left', whyAndHow: 'You can combine them too: みぎうえ (top right), ひだりした (bottom left).' },
          { id: 'v1_tonari_yoko', japanese: 'となり vs. よこ / あいだ', romaji: 'tonari vs. yoko / aida', english: 'next to (same kind) vs. beside / between', whyAndHow: 'となり links two things of the SAME kind (bank next to post office, person next to person). よこ works for anything sitting beside something (a pen beside a book). あいだ = [A] と [B] の あいだ.' },
        ],
      },
      {
        kind: 'workbook_order',
        heading: 'Practice · Describe Where Things Are',
        instructions: 'Tap the tiles in natural Japanese order.',
        exercises: [
          {
            englishPrompt: 'There is a cat under the chair.',
            tiles: ['います。', 'ねこが', 'いすのしたに'],
            correctSentence: 'いすのしたにねこがいます。',
            romaji: 'Isu no shita ni neko ga imasu.',
            explanation: 'Location (いすのしたに) + Subject (ねこが) + います (living).',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which particle marks the location of an EVENT with あります ("There is a party at school")?',
        audioText: 'がっこうでパーティーがあります',
        options: [
          { label: 'で (がっこうで)', isCorrect: true },
          { label: 'を', isCorrect: false },
        ],
        gentleTip: 'Events taking place at a venue use で + あります.',
      },
    ],
  },
  {
    id: 'v1_l20_capstone',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 20,
    title: 'Volume 1 Capstone: First Full Conversation & Reading',
    subtitle: 'Read a complete Hiragana conversation and story using everything in Volume 1.',
    tag: 'Reading',
    pages: [
      {
        kind: 'dialogue',
        heading: 'First Meeting at a Café',
        setting: 'Ken meets Maya for the first time at a neighborhood café.',
        lines: [
          { speaker: 'Ken', japanese: 'はじめまして。たなかともうします。よろしくおねがいします。', romaji: 'Hajimemashite. Tanaka to moushimasu. Yoroshiku onegai shimasu.', english: 'Nice to meet you. My name is Tanaka. Pleased to meet you.' },
          { speaker: 'Maya', japanese: 'マヤです。よろしくおねがいします。あのう、トイレはどこですか。', romaji: 'Maya desu. Yoroshiku onegai shimasu. Anou, toire wa doko desu ka.', english: 'I’m Maya. Nice to meet you. Um, where is the restroom?' },
          { speaker: 'Ken', japanese: 'あそこのドアのとなりにありますよ。', romaji: 'Asoko no doa no tonari ni arimasu yo.', english: 'It’s right next to that door over there.' },
        ],
      },
      {
        kind: 'reading',
        heading: 'Volume 1 Reading · わたしのへや',
        title: 'My Room',
        paragraphs: [
          {
            japanese: 'わたしのへやに、つくえといすがあります。つくえのうえに、あかいほんとにほんごのほんがあります。',
            romaji: 'Watashi no heya ni, tsukue to isu ga arimasu. Tsukue no ue ni, akai hon to nihongo no hon ga arimasu.',
            english: 'In my room, there is a desk and a chair. On the desk, there is a red book and a Japanese book.',
          },
          {
            japanese: 'いすのしたに、しろいねこがいます。いま、ごごさんじごろです。',
            romaji: 'Isu no shita ni, shiroi neko ga imasu. Ima, gogo sanji goro desu.',
            english: 'Under the chair, there is a white cat. Right now, it is around 3:00 PM.',
          },
        ],
        questions: [
          {
            question: 'Where is the white cat?',
            options: ['Under the chair (いすのした)', 'On the desk (つくえのうえ)'],
            answer: 'Under the chair (いすのした)',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'What is a natural way to introduce your name in Japanese?',
        audioText: 'たなかともうします',
        options: [
          { label: '[Name] ともうします。', isCorrect: true },
          { label: 'あなたは [Name] です。', isCorrect: false },
        ],
        gentleTip: '[Name] ともうします or [Name] です sounds much more natural than わたしのなまえは…',
      },
    ],
  },
];
