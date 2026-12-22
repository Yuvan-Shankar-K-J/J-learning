import { SpecialSoundCategory } from '@/types';

export const SPECIAL_SOUND_CATEGORIES: SpecialSoundCategory[] = [
  // =========================================================================
  // 1. SMALL っ / ッ (SOKUON 促音) - THE SILENT BEAT & DOUBLE CONSONANT
  // =========================================================================
  {
    id: 'sokuon',
    title: 'The Small "tsu" (っ / ッ)',
    japaneseTitle: '促音 (そくおん - 小さい「つ」)',
    badge: 'Silent Beat • Stop & Pop',
    emoji: '⏸️',
    tagline: 'A tiny jump in sound that pauses for 1 silent beat before a mini pop!',
    childAnalogy: 'Imagine you are running and you take a tiny little jump over a puddle! You pause for just one beat without speaking, then say the next sound with a little pop. Like a quick musical hiccup! 🎵',
    threeWs: {
      whyIsItThere: 'Japanese words are made of little musical beats. If two sounds run together too fast without a pause, the word can mean something completely different! The little っ is there like a red traffic light, telling your voice: "Pause for 1 tiny beat before the next letter!"',
      whereToUse: 'Use it whenever you hear a double consonant sound in words like きって (postage stamp), ちょっと (just a little), or まって (wait!). You will see it in storybooks, manga action scenes, and whenever someone calls out excitedly!',
      whatIsPurpose: 'Its superpower is protecting word meanings! Without the little っ, きって (stamp) accidentally turns into きて (come here!), and さっか (author) turns into さか (a hill)!'
    },
    goldenRule: 'Stop the airflow in your throat for 1 beat. If the next sound starts with K, S, T, or P, get your mouth ready for that sound while staying completely silent for a blink!',
    tipsForKids: [
      'Look at its size: It is drawn half the size of normal letters (っ vs つ)!',
      'Count 1-2: Say "ki" (beat 1), pause silently (beat 2), then say "te" (beat 3) $\\rightarrow$ "kit-te"!',
      'In English books and romaji, it doubles the next letter (like "tt", "kk", "pp", "ss").'
    ],
    examples: [
      {
        japanese: 'きって',
        romaji: 'kitte',
        english: 'Postage stamp / cute letter sticker',
        audioText: 'きって',
        kidFriendlyNote: 'Notice the double "t"! Pause for 1 beat before saying "te".',
        contrastPair: {
          japanese: 'きて',
          romaji: 'kite',
          english: 'Please come here!'
        }
      },
      {
        japanese: 'さっか',
        romaji: 'sakka',
        english: 'Storybook author / writer',
        audioText: 'さっか',
        kidFriendlyNote: 'A writer who writes cool stories! Pause before "ka".',
        contrastPair: {
          japanese: 'さか',
          romaji: 'saka',
          english: 'Steep hill / road slope'
        }
      },
      {
        japanese: 'おっと',
        romaji: 'otto',
        english: 'Husband / dad in a family',
        audioText: 'おっと',
        kidFriendlyNote: 'Hold your breath for one beat after "o" before saying "to"!',
        contrastPair: {
          japanese: 'おと',
          romaji: 'oto',
          english: 'Sound / musical note'
        }
      },
      {
        japanese: 'かっこ',
        romaji: 'kakko',
        english: 'Brackets [ ] / parentheses',
        audioText: 'かっこ',
        kidFriendlyNote: 'Two little arms hugging words in books!',
        contrastPair: {
          japanese: 'かこ',
          romaji: 'kako',
          english: 'The past / days gone by'
        }
      },
      {
        japanese: 'ちょっと',
        romaji: 'chotto',
        english: 'Just a little bit / a tiny moment',
        audioText: 'ちょっと',
        kidFriendlyNote: 'One of the most famous everyday words in Japan! "Wait just a tiny bit!"'
      },
      {
        japanese: 'まって',
        romaji: 'matte',
        english: 'Wait for me! / hold on!',
        audioText: 'まって',
        kidFriendlyNote: 'When your friend walks too fast: "Chotto matte!"'
      },
      {
        japanese: 'がっこう',
        romaji: 'gakkou',
        english: 'Elementary school / big school',
        audioText: 'がっこう',
        kidFriendlyNote: 'Where we go to learn with teacher and classmates! "gak-kou".'
      },
      {
        japanese: 'ざっし',
        romaji: 'zasshi',
        english: 'Colorful picture magazine',
        audioText: 'ざっし',
        kidFriendlyNote: 'A fun booklet with cartoons, comics, and colorful photos.'
      },
      {
        japanese: 'きっぷ',
        romaji: 'kippu',
        english: 'Train ticket / subway pass',
        audioText: 'きっぷ',
        kidFriendlyNote: 'The little ticket you tap at the train station gate!'
      },
      {
        japanese: 'いっしょ',
        romaji: 'issho',
        english: 'Together with your best buddy',
        audioText: 'いっしょ',
        kidFriendlyNote: '"Issho ni asobou!" means "Let\'s play games together!"'
      },
      {
        japanese: 'しっぽ',
        romaji: 'shippo',
        english: 'A fluffy puppy or kitty tail',
        audioText: 'しっぽ',
        kidFriendlyNote: 'The wagging tail of a happy puppy or kitten!'
      },
      {
        japanese: 'ベッド',
        romaji: 'beddo',
        english: 'Cozy sleeping bed (Katakana)',
        audioText: 'ベッド',
        kidFriendlyNote: 'Written with Katakana baby ッ! Soft bed with pillows and blanket.'
      }
    ]
  },

  // =========================================================================
  // 2. HIRAGANA LONG VOWELS (CHOUON 長音) - HOLDING THE MUSICAL NOTE
  // =========================================================================
  {
    id: 'chouon_hiragana',
    title: 'Hiragana Long Vowels (長音)',
    japaneseTitle: 'ひらがなの長音 (ちょうおん)',
    badge: 'Hold the Note • 2 Beats',
    emoji: '🎶',
    tagline: 'Holding a vowel sound for two full beats, just like singing a long note!',
    childAnalogy: 'When you sing "Happy Birthday", you hold the long notes! In Japanese, some words like to stretch out their vowels for two full beats instead of one. Like stretching a rainbow across the sky! 🌈',
    threeWs: {
      whyIsItThere: 'Japanese has short words and long words. If you don\'t hold the sound, you might call your sweet grandma an auntie by mistake! The second letter is there as an invitation: "Sing this sound twice as long!"',
      whereToUse: 'Use it when talking about family members (おばあさん grandma), exciting movies (えいが), school teachers (せんせい), and saying big thank-yous (ありがとう)!',
      whatIsPurpose: 'Its job is giving rhythm, respect, and melody to speech so words sound clear, polite, and musical.'
    },
    goldenRule: 'Count 2 full beats in your head. For "aa", "ii", "uu", "ee", and "oo", keep your mouth in the exact same shape while letting your voice continue.',
    tipsForKids: [
      'Rule for A: Add あ (おばあさん = grandma).',
      'Rule for I: Add い (おじいさん = grandpa).',
      'Rule for U: Add う (ゆうき = courage).',
      'Rule for E: Usually add い! (せんせい is written se-n-se-i, but pronounced "sensee"!).',
      'Rule for O: Usually add う! (とうきょう is written to-u-kyo-u, but pronounced "Too-kyoo"!).'
    ],
    examples: [
      {
        japanese: 'おばあさん',
        romaji: 'obaasan',
        english: 'Grandmother / sweet grandma (2 beats)',
        audioText: 'おばあさん',
        kidFriendlyNote: 'Hold the "baa" for 2 beats! If you say it short, it means "aunt"!',
        contrastPair: {
          japanese: 'おばさん',
          romaji: 'obasan',
          english: 'Aunt / lady (1 short beat)'
        }
      },
      {
        japanese: 'おじいさん',
        romaji: 'ojiisan',
        english: 'Grandfather / grandpa (2 beats)',
        audioText: 'おじいさん',
        kidFriendlyNote: 'Hold the "jii" for 2 beats! If you say it short, it means "uncle"!',
        contrastPair: {
          japanese: 'おじさん',
          romaji: 'ojisan',
          english: 'Uncle / gentleman (1 short beat)'
        }
      },
      {
        japanese: 'ゆうき',
        romaji: 'yuuki',
        english: 'Brave courage / bravery (long)',
        audioText: 'ゆうき',
        kidFriendlyNote: 'Strong lion courage! Hold the "yuu" long.',
        contrastPair: {
          japanese: 'ゆき',
          romaji: 'yuki',
          english: 'Cold falling snow (short)'
        }
      },
      {
        japanese: 'ええ',
        romaji: 'ee',
        english: 'Yes! / enthusiastic agreement',
        audioText: 'ええ',
        kidFriendlyNote: 'A friendly, warm "Yes!" when talking with friends.',
        contrastPair: {
          japanese: 'え',
          romaji: 'e',
          english: 'Picture / drawing on paper'
        }
      },
      {
        japanese: 'へいや',
        romaji: 'heiya',
        english: 'Wide open grassy plain (long)',
        audioText: 'へいや',
        kidFriendlyNote: 'A giant grassy field where wild horses run!',
        contrastPair: {
          japanese: 'へや',
          romaji: 'heya',
          english: 'Cozy bedroom / room (short)'
        }
      },
      {
        japanese: 'せんせい',
        romaji: 'sensei',
        english: 'Teacher / school master',
        audioText: 'せんせい',
        kidFriendlyNote: 'Written with "い" at the end, but pronounced like a long "ee" (sensee)!'
      },
      {
        japanese: 'えいが',
        romaji: 'eiga',
        english: 'Exciting cinema movie / film',
        audioText: 'えいが',
        kidFriendlyNote: 'Watching superheroes on a giant cinema screen! Pronounced "eega".'
      },
      {
        japanese: 'とうきょう',
        romaji: 'toukyou',
        english: 'Tokyo capital city',
        audioText: 'とうきょう',
        kidFriendlyNote: 'Both syllables are stretched: "Too-kyoo"! Written with う after each.'
      },
      {
        japanese: 'ありがとう',
        romaji: 'arigatou',
        english: 'Thank you very much!',
        audioText: 'ありがとう',
        kidFriendlyNote: 'The most beautiful word in Japanese! The "tou" at the end stretches long.'
      },
      {
        japanese: 'さようなら',
        romaji: 'sayounara',
        english: 'Goodbye until tomorrow!',
        audioText: 'さようなら',
        kidFriendlyNote: 'Waving goodbye to friends at school! The "you" is stretched long.'
      },
      {
        japanese: 'おおきい',
        romaji: 'ookii',
        english: 'Giant big / enormous size',
        audioText: 'おおきい',
        kidFriendlyNote: 'Both the "oo" and the "ii" are stretched long like a giant elephant!'
      },
      {
        japanese: 'とおい',
        romaji: 'tooi',
        english: 'Far away in the distance',
        audioText: 'とおい',
        kidFriendlyNote: 'Far away across the mountains! The "too" stretches for 2 beats.'
      }
    ]
  },

  // =========================================================================
  // 3. KATAKANA LONG VOWELS (CHOUONPU ー) - THE STRETCHY CHEESE STICK
  // =========================================================================
  {
    id: 'chouon_katakana',
    title: 'The Katakana Dash (ー)',
    japaneseTitle: 'カタカナの長音符 (ー)',
    badge: 'Stretchy Cheese • Foreign Words',
    emoji: '📏',
    tagline: 'A straight horizontal stick that stretches foreign loanwords like gooey pizza cheese!',
    childAnalogy: 'When you pull warm gooey cheese from a slice of pizza, it stretches long! Whenever you see this straight line ー in Katakana, it means: "Stretch out this sound!" 🍕',
    threeWs: {
      whyIsItThere: 'English and foreign words have long vowels like "caaaake" and "teeeeam". Japanese scribes didn\'t want to write clumsy double vowels in Katakana, so they invented this super neat straight line ー to mean "keep holding the sound!"',
      whereToUse: 'You will see this everywhere on food menus (cakes, coffee, ice cream), toy stores, tech gadgets, and signs across Japan!',
      whatIsPurpose: 'Its job is making foreign loanwords sound natural and instantly recognizable in Japanese, while preventing hilarious mix-ups like ordering a skyscraper building when you wanted a cold drink!'
    },
    goldenRule: 'The stick ー always stretches whatever vowel sound came right before it for 1 extra beat. If reading vertically down a book, the line turns vertical (|)!',
    tipsForKids: [
      'It looks like a minus sign or a flat stick: ー.',
      'Always pronounce it with double length: ビール is "Bee-ru", not "Bi-ru".',
      'Watch out for ビル (tall skyscraper building) vs ビール (drink)!'
    ],
    examples: [
      {
        japanese: 'ビール',
        romaji: 'biiru',
        english: 'Bubbly drink / beer (long 2 beats)',
        audioText: 'ビール',
        kidFriendlyNote: 'Stretch the "bee" long! If you say it short, you are saying "building"!',
        contrastPair: {
          japanese: 'ビル',
          romaji: 'biru',
          english: 'Tall skyscraper building (short 1 beat)'
        }
      },
      {
        japanese: 'ケーキ',
        romaji: 'keeki',
        english: 'Delicious birthday cake 🎂',
        audioText: 'ケーキ',
        kidFriendlyNote: 'Sweet cake with cream and strawberries! "Kee-ki".'
      },
      {
        japanese: 'コーヒー',
        romaji: 'koohii',
        english: 'Warm morning coffee ☕',
        audioText: 'コーヒー',
        kidFriendlyNote: 'Has two stretch lines! "Koo-hee".'
      },
      {
        japanese: 'アイスクリーム',
        romaji: 'aisukuriimu',
        english: 'Cold sweet ice cream cone 🍦',
        audioText: 'アイスクリーム',
        kidFriendlyNote: 'The "rii" stretches long: "ai-su-ku-ree-mu"!'
      },
      {
        japanese: 'スーパー',
        romaji: 'suupaa',
        english: 'Giant supermarket with snacks 🛒',
        audioText: 'スーパー',
        kidFriendlyNote: 'Both the "suu" and the "paa" stretch long: "Soo-paa"!'
      },
      {
        japanese: 'タクシー',
        romaji: 'takushii',
        english: 'Yellow taxi cab car 🚕',
        audioText: 'タクシー',
        kidFriendlyNote: 'Hold the "shii" at the end when hailing a cab!'
      },
      {
        japanese: 'チーズ',
        romaji: 'chiizu',
        english: 'Yummy yellow cheese slice 🧀',
        audioText: 'チーズ',
        kidFriendlyNote: 'Say "Cheeeze" like smiling for a photo!'
      },
      {
        japanese: 'ノート',
        romaji: 'nooto',
        english: 'School study notebook 📓',
        audioText: 'ノート',
        kidFriendlyNote: 'Writing letters neatly on paper: "Noo-to".'
      },
      {
        japanese: 'シャワー',
        romaji: 'shawaa',
        english: 'Warm morning shower bath 🚿',
        audioText: 'シャワー',
        kidFriendlyNote: 'Warm water splashing over your hair: "Sha-waa".'
      },
      {
        japanese: 'ゲーム',
        romaji: 'geemu',
        english: 'Fun video game 🎮',
        audioText: 'ゲーム',
        kidFriendlyNote: 'Playing Mario, Pokémon, or Zelda: "Gee-mu"!'
      },
      {
        japanese: 'パーティー',
        romaji: 'paatii',
        english: 'Fun birthday party with balloons 🎈',
        audioText: 'パーティー',
        kidFriendlyNote: 'Singing, games, and friends: "Paa-tee"!'
      },
      {
        japanese: 'ギター',
        romaji: 'gitaa',
        english: 'Rock and roll musical guitar 🎸',
        audioText: 'ギター',
        kidFriendlyNote: 'Strumming strings to make loud rock music: "Gi-taa"!'
      }
    ]
  },

  // =========================================================================
  // 4. MODERN FOREIGN KATAKANA COMBINATIONS (外来語 特殊音)
  // =========================================================================
  {
    id: 'foreign_katakana',
    title: 'Modern World Katakana (外来語)',
    japaneseTitle: '外来語の特殊音 (ティ・ディ・ファ・ウィ・シェ...)',
    badge: 'Secret Agents • World Words',
    emoji: '🌍',
    tagline: 'Clever two-letter combos invented so Japanese speakers can pronounce modern global words!',
    childAnalogy: 'Japanese letters were invented hundreds of years ago! But modern kids love Disneyland, cafes, and wifi. To say these foreign words, big letters team up with baby letters (like テ + baby ィ = ティ) to make brand-new sounds! 🌍',
    threeWs: {
      whyIsItThere: 'Traditional Japanese didn\'t have sounds like "Ti", "Di", "Fa", or "We". Rather than changing the English word completely, Japanese created mini-pairings using a standard Katakana followed by a small vowel.',
      whereToUse: 'Use it when talking about international food, theme parks, modern technology, internet websites, and foreign names!',
      whatIsPurpose: 'It allows Japanese speakers to pronounce any modern global word accurately with standard Japanese kana!'
    },
    goldenRule: 'Read the big letter and tiny baby vowel together as one single modern sound. The big letter changes its vowel to match the tiny baby letter!',
    tipsForKids: [
      'Notice the baby vowels: ァ, ィ, ゥ, ェ, ォ are written half-size!',
      'テ (te) + ィ (i) $\\rightarrow$ "Ti" (like in "Party" = パーティー).',
      'フ (fu) + ェ (e) $\\rightarrow$ "Fe" (like in "Cafe" = カフェ).'
    ],
    examples: [
      {
        japanese: 'パーティー',
        romaji: 'paatii',
        english: 'Birthday party with friends 🎈',
        audioText: 'パーティー',
        kidFriendlyNote: 'Uses ティ (ti): テ (te) + baby ィ (i) = "ti"!'
      },
      {
        japanese: 'ディズニー',
        romaji: 'Dizunii',
        english: 'Disneyland / Walt Disney 🏰',
        audioText: 'ディズニー',
        kidFriendlyNote: 'Uses ディ (di): デ (de) + baby ィ (i) = "di"!'
      },
      {
        japanese: 'ファミリー',
        romaji: 'famirii',
        english: 'Loving family / family restaurant 👨‍👩‍👧',
        audioText: 'ファミリー',
        kidFriendlyNote: 'Uses ファ (fa): フ (fu) + baby ァ (a) = "fa"!'
      },
      {
        japanese: 'フィギュア',
        romaji: 'figyua',
        english: 'Toy action figure / superhero figurine 🦸',
        audioText: 'フィギュア',
        kidFriendlyNote: 'Uses フィ (fi): フ (fu) + baby ィ (i) = "fi"!'
      },
      {
        japanese: 'カフェ',
        romaji: 'kafe',
        english: 'Cozy coffee cafe ☕',
        audioText: 'カフェ',
        kidFriendlyNote: 'Uses フェ (fe): フ (fu) + baby ェ (e) = "fe"!'
      },
      {
        japanese: 'フォーク',
        romaji: 'fooku',
        english: 'Dinner fork for eating pasta 🍴',
        audioText: 'フォーク',
        kidFriendlyNote: 'Uses フォ (fo): フ (fu) + baby ォ (o) = "fo"!'
      },
      {
        japanese: 'ウィキペディア',
        romaji: 'Wikipedia',
        english: 'Wikipedia online encyclopedia 🌐',
        audioText: 'ウィキペディア',
        kidFriendlyNote: 'Uses ウィ (wi): ウ (u) + baby ィ (i) = "wi"!'
      },
      {
        japanese: 'ウェブ',
        romaji: 'webu',
        english: 'Web / internet website 💻',
        audioText: 'ウェブ',
        kidFriendlyNote: 'Uses ウェ (we): ウ (u) + baby ェ (e) = "we"!'
      },
      {
        japanese: 'ウォーター',
        romaji: 'wootaa',
        english: 'Cool fresh drinking water 💧',
        audioText: 'ウォーター',
        kidFriendlyNote: 'Uses ウォ (wo): ウ (u) + baby ォ (o) = "wo"!'
      },
      {
        japanese: 'シェフ',
        romaji: 'shefu',
        english: 'Master cooking chef in tall white hat 👨‍🍳',
        audioText: 'シェフ',
        kidFriendlyNote: 'Uses シェ (she): シ (shi) + baby ェ (e) = "she"!'
      },
      {
        japanese: 'ジェット',
        romaji: 'jetto',
        english: 'Fast flying jet airplane ✈️',
        audioText: 'ジェット',
        kidFriendlyNote: 'Uses ジェ (je): ジ (ji) + baby ェ (e) = "je"!'
      },
      {
        japanese: 'チェック',
        romaji: 'chekku',
        english: 'Inspection checkmark / check in ✔️',
        audioText: 'チェック',
        kidFriendlyNote: 'Uses チェ (che): チ (chi) + baby ェ (e) = "che"!'
      },
      {
        japanese: 'ヴァイオリン',
        romaji: 'vaiorin',
        english: 'Violin musical instrument 🎻',
        audioText: 'ヴァイオリン',
        kidFriendlyNote: 'Uses ヴァ (va): ヴ (vu) + baby ァ (a) = "va"!'
      }
    ]
  },

  // =========================================================================
  // 5. VOICED & SEMI-VOICED (DAKUTEN ゛ & HANDAKUTEN ゜)
  // =========================================================================
  {
    id: 'dakuten_handakuten',
    title: 'Buzzing Bees & Popcorn (゛ & ゜)',
    japaneseTitle: '濁音と半濁音 (だくおん・はんだくおん)',
    badge: 'Throat Buzz • Lip Pop',
    emoji: '🐝',
    tagline: 'Two dots make your throat buzz like a bee; one circle makes your lips pop like popcorn!',
    childAnalogy: 'Two dots (゛ Tenten) mean a friendly bumblebee landed on top! Put your hand on your throat—it vibrates and buzzes! (Ka $\\rightarrow$ Ga, Sa $\\rightarrow$ Za, Ta $\\rightarrow$ Da, Ha $\\rightarrow$ Ba) 🐝. One circle (゜ Maru) is a shiny bubble or popcorn! Your lips pop open with a happy P sound! (Ha $\\rightarrow$ Pa) 🍿',
    threeWs: {
      whyIsItThere: 'Instead of drawing completely new letters for G, Z, D, B, and P, smart Japanese scribes added two dots or a bubble so one letter could make two different sounds!',
      whereToUse: 'Everywhere in daily words like students (がくせい), time (じかん), maps (ちず), and bread (パン)!',
      whatIsPurpose: 'It doubles the power of the alphabet with tiny markings, making Japanese writing neat and compact.'
    },
    goldenRule: 'Two dots ゛ always turn K $\\rightarrow$ G, S $\\rightarrow$ Z, T $\\rightarrow$ D, and H $\\rightarrow$ B. The single circle ゜ only attaches to the H-row to make P!',
    tipsForKids: [
      'Tenten (゛) looks like two little footsteps or quotation marks.',
      'Maru (゜) looks like a tiny soap bubble.',
      'Touch your throat when saying か vs が. You will feel が buzz!'
    ],
    examples: [
      {
        japanese: 'がくせい',
        romaji: 'gakusei',
        english: 'School student / learner 🎒',
        audioText: 'がくせい',
        kidFriendlyNote: 'Uses が (ga): か (ka) + ゛ = "ga"!'
      },
      {
        japanese: 'ぎんこう',
        romaji: 'ginkou',
        english: 'Bank with coins and savings 🏦',
        audioText: 'ぎんこう',
        kidFriendlyNote: 'Uses ぎ (gi): き (ki) + ゛ = "gi"!'
      },
      {
        japanese: 'ざっし',
        romaji: 'zasshi',
        english: 'Picture magazine 📰',
        audioText: 'ざっし',
        kidFriendlyNote: 'Uses ざ (za): さ (sa) + ゛ = "za"!'
      },
      {
        japanese: 'じかん',
        romaji: 'jikan',
        english: 'Time on the clock ⏰',
        audioText: 'じかん',
        kidFriendlyNote: 'Uses じ (ji): し (shi) + ゛ = "ji"!'
      },
      {
        japanese: 'だれ',
        romaji: 'dare',
        english: 'Who is that person? ❓',
        audioText: 'だれ',
        kidFriendlyNote: 'Uses だ (da): た (ta) + ゛ = "da"!'
      },
      {
        japanese: 'でんしゃ',
        romaji: 'densha',
        english: 'Electric railway train 🚆',
        audioText: 'でんしゃ',
        kidFriendlyNote: 'Uses で (de): て (te) + ゛ = "de"!'
      },
      {
        japanese: 'ばんごう',
        romaji: 'bangou',
        english: 'Number / code digits 🔢',
        audioText: 'ばんごう',
        kidFriendlyNote: 'Uses ば (ba): は (ha) + ゛ = "ba"!'
      },
      {
        japanese: 'パン',
        romaji: 'pan',
        english: 'Fresh baked bakery bread 🍞',
        audioText: 'パン',
        kidFriendlyNote: 'Uses パ (pa): ハ (ha) + ゜ circle = "pa"! Lip pop!'
      },
      {
        japanese: 'ぴかぴか',
        romaji: 'pikapika',
        english: 'Sparkling clean / shiny bright ✨',
        audioText: 'ぴかぴか',
        kidFriendlyNote: 'Uses ぴ (pi): ひ (hi) + ゜ circle = "pi"! Pops twice!'
      },
      {
        japanese: 'プレゼント',
        romaji: 'purezento',
        english: 'Birthday present / surprise gift 🎁',
        audioText: 'プレゼント',
        kidFriendlyNote: 'Uses プ (pu): フ (fu) + ゜ circle = "pu"!'
      },
      {
        japanese: 'みず',
        romaji: 'mizu',
        english: 'Fresh cold drinking water 💧',
        audioText: 'みず',
        kidFriendlyNote: 'Uses ず (zu): す (su) + ゛ = "zu" with throat buzz.'
      },
      {
        japanese: 'ぽけっと',
        romaji: 'poketto',
        english: 'Clothes pocket for carrying treasures 👖',
        audioText: 'ぽけっと',
        kidFriendlyNote: 'Uses ぽ (po): ほ (ho) + ゜ circle = "po"! Lip pop!'
      }
    ]
  },

  // =========================================================================
  // 6. CONTRACTED BLENDS (YOON 拗音 - SMALL ゃ, ゅ, ょ)
  // =========================================================================
  {
    id: 'yoon_blends',
    title: 'Playground Slide Blends (ゃ・ゅ・ょ)',
    japaneseTitle: '拗音 (ようおん - きゃ・しゃ・ちゃ...)',
    badge: 'Playground Slide • 1 Beat',
    emoji: '🛝',
    tagline: 'When a big letter meets baby ya, yu, or yo, they slide together into one single smooth sound!',
    childAnalogy: 'When a big letter meets baby ゃ, ゅ, or ょ, they slide down together on a playground slide and blend into one single happy sound! Like ki + ya = kya! 🛝',
    threeWs: {
      whyIsItThere: 'Saying ki-ya-ku takes three whole mouthfuls! Blending them into kyaku makes your Japanese smooth, fast, and natural.',
      whereToUse: 'In words like today (きょう), green tea (おちゃ), photos (しゃしん), and cat meows (にゃー)!',
      whatIsPurpose: 'It creates compact syllables that take up only 1 beat of time instead of 2.'
    },
    goldenRule: 'Always blend the consonant with "y" and the vowel in one breath. Never pronounce them as two separate words!',
    tipsForKids: [
      'The baby letters ゃ, ゅ, ょ are written small in the lower corner.',
      'き (ki) + ゃ (ya) = "kya" (like jumping into a pool!).',
      'し (shi) + ゃ (ya) = "sha" (like a camera snap!).',
      'ち (chi) + ゃ (ya) = "cha" (like a cup of ocha tea!).'
    ],
    examples: [
      {
        japanese: 'きゃく',
        romaji: 'kyaku',
        english: 'Store customer / welcome guest 🛍️',
        audioText: 'きゃく',
        kidFriendlyNote: 'き (ki) + baby ゃ (ya) $\\rightarrow$ "kya" in one breath!'
      },
      {
        japanese: 'きゅうり',
        romaji: 'kyuuri',
        english: 'Crunchy green cucumber 🥒',
        audioText: 'きゅうり',
        kidFriendlyNote: 'き (ki) + baby ゅ (yu) $\\rightarrow$ "kyuu" (held long)!'
      },
      {
        japanese: 'きょう',
        romaji: 'kyou',
        english: 'Today! This very day ☀️',
        audioText: 'きょう',
        kidFriendlyNote: 'き (ki) + baby ょ (yo) $\\rightarrow$ "kyo" (stretched to kyou)!'
      },
      {
        japanese: 'しゃしん',
        romaji: 'shashin',
        english: 'Camera photograph / snapshot 📷',
        audioText: 'しゃしん',
        kidFriendlyNote: 'し (shi) + baby ゃ (ya) $\\rightarrow$ "sha"!'
      },
      {
        japanese: 'しゅくだい',
        romaji: 'shukudai',
        english: 'School homework assignment ✏️',
        audioText: 'しゅくだい',
        kidFriendlyNote: 'し (shi) + baby ゅ (yu) $\\rightarrow$ "shu"!'
      },
      {
        japanese: 'しょくどう',
        romaji: 'shokudou',
        english: 'Cafeteria / school dining room 🍱',
        audioText: 'しょくどう',
        kidFriendlyNote: 'し (shi) + baby ょ (yo) $\\rightarrow$ "sho"!'
      },
      {
        japanese: 'おちゃ',
        romaji: 'ocha',
        english: 'Warm Japanese green tea 🍵',
        audioText: 'おちゃ',
        kidFriendlyNote: 'ち (chi) + baby ゃ (ya) $\\rightarrow$ "cha"!'
      },
      {
        japanese: 'ちゅうごく',
        romaji: 'chuugoku',
        english: 'China / neighboring country 🐼',
        audioText: 'ちゅうごく',
        kidFriendlyNote: 'ち (chi) + baby ゅ (yu) $\\rightarrow$ "chuu"!'
      },
      {
        japanese: 'ちょっと',
        romaji: 'chotto',
        english: 'Just a tiny moment! ⏳',
        audioText: 'ちょっと',
        kidFriendlyNote: 'ち (chi) + baby ょ (yo) + small っ = "chotto"!'
      },
      {
        japanese: 'にゃー',
        romaji: 'nyaa',
        english: 'Cat meowing sound 🐱',
        audioText: 'にゃー',
        kidFriendlyNote: 'に (ni) + baby ゃ (ya) $\\rightarrow$ "nya"!'
      },
      {
        japanese: 'ぎゅうにゅう',
        romaji: 'gyuunyuu',
        english: 'Fresh cold cow milk 🥛',
        audioText: 'ぎゅうにゅう',
        kidFriendlyNote: 'Two blends in one word: "gyuu" + "nyuu"!'
      },
      {
        japanese: 'びょういん',
        romaji: 'byouin',
        english: 'Hospital where caring doctors work 🏥',
        audioText: 'びょういん',
        kidFriendlyNote: 'び (bi) + baby ょ (yo) $\\rightarrow$ "byo"!'
      }
    ]
  }
];

