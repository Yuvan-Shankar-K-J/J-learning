import { BookChapter } from './types';

export const VOLUME_1_PART2: BookChapter[] = [
  // =========================================================================
  // CHAPTER 159: Hiragana Reading Fluency: Signs, Labels & Everyday Packaging
  // =========================================================================
  {
    id: 'v1_c159_hiragana_signs_labels',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 159,
    title: 'Hiragana Reading Fluency: Signs, Labels & Everyday Packaging',
    subtitle:
      'Step off the textbook page and read real doors, train signs, shop banners, and everyday bottles in Hiragana.',
    tag: 'Hiragana',
    pages: [
      {
        kind: 'concept',
        heading: 'Why Real-World Hiragana Feels Different at First',
        body: [
          'When you first walk down a street in Japan, Hiragana is everywhere—on sliding glass doors, train station maps, rice ball wrappers, and cozy café chalkboards. Yet at first, even characters you already know can feel shy and hard to recognize in the wild.',
          'Why? Because real-world signs use playful rounded fonts, bold blocky fonts, or vertical columns instead of neat textbook rows. Plus, words are written without spaces between them, so your eyes have to learn where one word ends and the next begins.',
          'The secret to instant fluency is spotting familiar chunks. Once you recognize common sign words like いりぐち (entrance) or おてあらい (restroom) as whole shapes, your brain stops sounding out one letter at a time and starts reading at walking speed!',
        ],
        comparison: {
          leftLabel: 'Letter-by-letter',
          leftText: 'い ・ り ・ ぐ ・ ち (slow, tiring)',
          rightLabel: 'Chunk reading',
          rightText: 'いり + ぐち = entrance (instant!)',
        },
        takeaway:
          'Do not panic when there are no spaces. Look for familiar little chunks like ぐち (mouth/exit) or お (polite prefix) to split any sign in half.',
      },
      {
        kind: 'items',
        heading: 'Eight Everyday Signs You Will See Everywhere',
        intro:
          'Tap each sign to hear how it sounds, and picture the exact door, shop window, or train platform where you would spot it.',
        itemType: 'vocab',
        items: [
          {
            id: 'sign_iriguchi',
            japanese: 'いりぐち',
            romaji: 'iriguchi',
            english: 'Entrance',
            whyAndHow:
              'いり comes from はいる (to enter), and ぐち means mouth or opening. Literally the "enter-mouth" of a building or station!',
            audioText: 'いりぐち',
          },
          {
            id: 'sign_deguchi',
            japanese: 'でぐち',
            romaji: 'deguchi',
            english: 'Exit',
            whyAndHow:
              'で comes from でる (to go out), paired with ぐち (opening). Look for this glowing green sign whenever you want to leave a train station.',
            audioText: 'でぐち',
          },
          {
            id: 'sign_otearai',
            japanese: 'おてあらい',
            romaji: 'otearai',
            english: 'Restroom / Washroom',
            whyAndHow:
              'Literally "polite hand-washing place" (お + て + あらい). It is the gentlest, most common Hiragana sign for a bathroom in restaurants and parks.',
            audioText: 'おてあらい',
          },
          {
            id: 'sign_oshi',
            japanese: 'おし / おす',
            romaji: 'oshi / osu',
            english: 'Push (on a door)',
            whyAndHow:
              'You will see おす or おし on glass doors. Imagine pushing a button that goes "oh-shhh!" so you never pull a push door by mistake.',
            audioText: 'おす',
          },
          {
            id: 'sign_hiki',
            japanese: 'ひき / ひく',
            romaji: 'hiki / hiku',
            english: 'Pull (on a door)',
            whyAndHow:
              'ひく means to pull toward yourself. Notice that ひく has a sharp K sound, like a quick tug on a handle.',
            audioText: 'ひく',
          },
          {
            id: 'sign_kinen',
            japanese: 'きんえん',
            romaji: 'kin’en',
            english: 'No Smoking',
            whyAndHow:
              'Commonly printed in Hiragana on café tables, hotel rooms, and park benches so everyone can read it at a glance.',
            audioText: 'きんえん',
          },
          {
            id: 'sign_eigyouchuu',
            japanese: 'えいぎょうちゅう',
            romaji: 'eigyōchū',
            english: 'Open for Business',
            whyAndHow:
              'Wooden plaques hanging on ramen shops say えいぎょうちゅう when the kitchen is open and welcoming customers inside.',
            audioText: 'えいぎょうちゅう',
          },
          {
            id: 'sign_junbichuu',
            japanese: 'じゅんびちゅう',
            romaji: 'junbichū',
            english: 'Preparing / Closed for Now',
            whyAndHow:
              'The flip side of the shop plaque! When a restaurant is getting ready for dinner service, they flip the sign to じゅんびちゅう.',
            audioText: 'じゅんびちゅう',
          },
        ],
      },
      {
        kind: 'builder',
        heading: 'How Sign Chunks Snap Together',
        formula: '[Action / Place] + ぐち  OR  [State] + ちゅう',
        formulaMeaning: '"...opening/gate" or "currently in the middle of..."',
        whyItWorks:
          'Japanese signs love reusable endings. Once you know that ぐち means a gate or opening, and ちゅう means "currently happening," you can suddenly read dozens of signs you have never studied before!',
        examples: [
          {
            japanese: 'きたぐち',
            romaji: 'kitaguchi',
            english: 'North Exit',
            breakdown: 'きた (north) + ぐち (exit/opening)',
          },
          {
            japanese: 'みなみぐち',
            romaji: 'minamiguchi',
            english: 'South Exit',
            breakdown: 'みなみ (south) + ぐち (exit/opening)',
          },
          {
            japanese: 'そうじちゅう',
            romaji: 'sōjichū',
            english: 'Cleaning in Progress',
            breakdown: 'そうじ (cleaning) + ちゅう (in progress)',
          },
          {
            japanese: 'べんきょうちゅう',
            romaji: 'benkyōchū',
            english: 'Currently Studying',
            breakdown: 'べんきょう (study) + ちゅう (in progress)',
          },
        ],
      },
      {
        kind: 'culture',
        heading: 'Why Everyday Packaging Loves Polite "お"',
        tipTitle: 'The Friendly "お" on Bottles and Signs',
        body: [
          'Pick up a bottle of water at a Japanese convenience store or glance at a restaurant sign, and you will notice a little お (o) sitting at the front of many words: おみず (water), おちゃ (green tea), おべんとう (boxed lunch), and おてあらい (restroom).',
          'That お is not part of the root word—it is a gentle, polite cushion. Japanese speakers add お to everyday things we eat, drink, and care about to make the word sound softer and warmer.',
          'You do not need to memorize a strict rule right now. Just remember that whenever you see お in front of a short Hiragana word on a menu or label, your brain can peel it off to find the core word underneath!',
        ],
        commonMistake: {
          wrong: 'Reading おてあらい as one long mysterious 5-syllable word.',
          right: 'Peel off お → て (hand) + あらい (wash) = restroom!',
          why: 'Spotting the polite prefix お instantly shrinks long Hiragana signs into bite-sized pieces.',
        },
      },
      {
        kind: 'workbook_fill',
        heading: 'Sign Spotting Practice',
        instructions: 'Choose the Hiragana sign that fits each real-life moment.',
        exercises: [
          {
            prompt: 'You arrive at a cozy curry shop at 4:30 PM, and the lights are dim while the chef chops onions.',
            sentenceWithBlank: 'ドアに「＿＿＿」とかいてあります。',
            options: ['じゅんびちゅう', 'えいぎょうちゅう', 'いりぐち'],
            answer: 'じゅんびちゅう',
            explanation: 'じゅんびちゅう means "preparing / getting ready," so the shop is not open yet.',
          },
          {
            prompt: 'You finished lunch and want to wash your hands before catching the train.',
            sentenceWithBlank: 'すみません、「＿＿＿」はどこですか。',
            options: ['おてあらい', 'きんえん', 'おし'],
            answer: 'おてあらい',
            explanation: 'おてあらい is the polite, everyday word for the restroom or washroom.',
          },
          {
            prompt: 'You are standing in front of a heavy glass café door with a handle.',
            sentenceWithBlank: 'ドアに「＿＿＿」とあります。てまえにあけます。',
            options: ['ひく', 'おす', 'でぐち'],
            answer: 'ひく',
            explanation: 'ひく means "pull," which matches opening the door toward yourself.',
          },
          {
            prompt: 'You want to leave the subway platform and head out to the street.',
            sentenceWithBlank: 'あそこに「＿＿＿」のサインがあります。',
            options: ['でぐち', 'いりぐち', 'じゅんびちゅう'],
            answer: 'でぐち',
            explanation: 'でぐち means "exit"—the opening where you go out.',
          },
        ],
      },
      {
        kind: 'reading',
        heading: 'Reading Practice: A Morning Walk in Town',
        title: 'まちの あさ (Morning in Town)',
        paragraphs: [
          {
            japanese: 'あさ はちじです。えきの でぐちから まちへ でます。',
            romaji: 'Asa hachiji desu. Eki no deguchi kara machi e demasu.',
            english: 'It is eight in the morning. I step out from the station exit into town.',
          },
          {
            japanese: 'パンやさんの ドアに 「じゅんびちゅう」 と あります。いい においが します。',
            romaji: 'Pan-ya-san no doa ni "junbichū" to arimasu. Ii nioi ga shimasu.',
            english: 'On the bakery door it says "Preparing." It smells wonderful.',
          },
          {
            japanese: 'となりの カフェは 「えいぎょうちゅう」 です。おす ドアを あけて、なかへ はいります。',
            romaji: 'Tonari no kafe wa "eigyōchū" desu. Osu doa o akete, naka e hairimasu.',
            english: 'The café next door is "Open for Business." I open the push door and go inside.',
          },
        ],
        questions: [
          {
            question: 'Where does the narrator start the morning walk?',
            options: ['At the station exit (えきの でぐち)', 'Inside the bakery', 'At the restroom'],
            answer: 'At the station exit (えきの でぐち)',
          },
          {
            question: 'Why does the narrator not go into the bakery yet?',
            options: ['The sign says じゅんびちゅう (preparing)', 'It is no smoking', 'The door is locked forever'],
            answer: 'The sign says じゅんびちゅう (preparing)',
          },
          {
            question: 'How do you open the café door?',
            options: ['Push it (おす)', 'Pull it (ひく)', 'Slide it'],
            answer: 'Push it (おす)',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'You see「えいぎょうちゅう」hanging on a noodle shop door. What does it mean?',
        audioText: 'えいぎょうちゅう',
        options: [
          { label: 'Open for business', sublabel: 'You can go in and eat!', isCorrect: true },
          { label: 'Closed for cleaning', isCorrect: false },
          { label: 'No smoking', isCorrect: false },
        ],
        gentleTip: 'えいぎょうちゅう means the shop is actively open. Look for ちゅう at the end!',
      },
      {
        prompt: 'Which sign means "Exit"?',
        audioText: 'でぐち',
        options: [
          { label: 'でぐち', sublabel: 'deguchi', isCorrect: true },
          { label: 'いりぐち', sublabel: 'iriguchi', isCorrect: false },
          { label: 'おてあらい', sublabel: 'otearai', isCorrect: false },
        ],
        gentleTip: 'Think of で (deru = go out) + ぐち (opening) = Exit!',
      },
      {
        prompt: 'A hotel room door has a small label reading「きんえん」. What is the rule?',
        audioText: 'きんえん',
        options: [
          { label: 'No smoking', isCorrect: true },
          { label: 'Pull the door', isCorrect: false },
          { label: 'Restroom inside', isCorrect: false },
        ],
        gentleTip: 'きんえん (kin’en) means no smoking—very handy when booking hotel rooms!',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 160: Asking Polite Questions in Shops, Stations & Hotels
  // =========================================================================
  {
    id: 'v1_c160_polite_questions_shops_stations',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 160,
    title: 'Asking Polite Questions in Shops, Stations & Hotels',
    subtitle:
      'Master the gentle opener すみません and three everyday question patterns that work everywhere in Japan.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Three Polite Keys That Unlock Every Counter',
        body: [
          'Imagine stepping into a busy Tokyo train station, a cozy stationery shop, or a hotel lobby. You do not need complicated grammar to ask for help. In fact, Japanese staff love it when you start with one warm word—すみません (sumimasen)—and follow it with a simple question.',
          'Almost every practical travel question uses one of three friendly endings: どこですか (Where is it?), ありますか (Do you have it?), or いくらですか (How much is it?).',
          'Notice how calm and predictable Japanese questions are! You simply put the thing you are looking for at the front, add the topic marker は (wa), and finish with the question ending.',
        ],
        comparison: {
          leftLabel: 'Asking location',
          leftText: 'トイレは どこですか。(Where is the restroom?)',
          rightLabel: 'Asking availability',
          rightText: 'かさは ありますか。(Do you have umbrellas?)',
        },
        takeaway:
          'Always lead with a smile and すみません. After that, just name the item + は + どこですか / ありますか / いくらですか.',
      },
      {
        kind: 'items',
        heading: 'Your Everyday Help-Desk Toolkit',
        intro: 'Tap each phrase to practice the smooth, polite rhythm.',
        itemType: 'vocab',
        items: [
          {
            id: 'q_sumimasen',
            japanese: 'すみません',
            romaji: 'sumimasen',
            english: 'Excuse me (polite opener)',
            whyAndHow:
              'Say this gently to catch a clerk’s or station attendant’s attention before asking your question.',
            audioText: 'すみません',
          },
          {
            id: 'q_dokodesuka',
            japanese: 'どこですか',
            romaji: 'doko desu ka',
            english: 'Where is it?',
            whyAndHow:
              'どこ means "where." Adding ですか turns it into a polite question.',
            audioText: 'どこですか',
          },
          {
            id: 'q_arimasuka',
            japanese: 'ありますか',
            romaji: 'arimasu ka',
            english: 'Do you have...? / Is there...?',
            whyAndHow:
              'あります is used for non-living things like umbrellas, Wi-Fi, or train tickets.',
            audioText: 'ありますか',
          },
          {
            id: 'q_ikuradesuka',
            japanese: 'いくらですか',
            romaji: 'ikura desu ka',
            english: 'How much is it?',
            whyAndHow:
              'Point at an item in a shop and ask これ、いくらですか (How much is this?).',
            audioText: 'いくらですか',
          },
          {
            id: 'q_nanjimade',
            japanese: 'なんじまでですか',
            romaji: 'nanji made desu ka',
            english: 'Until what time is it open?',
            whyAndHow:
              'なんじ (what time) + まで (until) + ですか. Super useful for hotel breakfast or museum hours!',
            audioText: 'なんじまでですか',
          },
          {
            id: 'q_chikai',
            japanese: 'ちかい',
            romaji: 'chikai',
            english: 'Near / Close by',
            whyAndHow:
              'If someone says ここから ちかいです (It is close from here), you know it is an easy walk.',
            audioText: 'ちかい',
          },
          {
            id: 'q_migi',
            japanese: 'みぎ',
            romaji: 'migi',
            english: 'Right (direction)',
            whyAndHow:
              'Look for a pointer toward the right side: みぎに まがります (turn right).',
            audioText: 'みぎ',
          },
          {
            id: 'q_hidari',
            japanese: 'ひだり',
            romaji: 'hidari',
            english: 'Left (direction)',
            whyAndHow:
              'The opposite of みぎ! Remember that ひだり has three syllables, just like "left side" has a little extra rhythm.',
            audioText: 'ひだり',
          },
        ],
      },
      {
        kind: 'builder',
        heading: 'Building Polite Questions in Two Seconds',
        formula: 'すみません、[Noun] + は + [どこ / あり / いくら] + ですか。',
        formulaMeaning: '"Excuse me, [where / do you have / how much] is [Noun]?"',
        whyItWorks:
          'Putting the noun first tells the listener what you care about right away, even if they are busy. The particle は (pronounced "wa") spotlights that noun like a gentle finger tap.',
        examples: [
          {
            japanese: 'すみません、エレベーターは どこですか。',
            romaji: 'Sumimasen, erebētā wa doko desu ka.',
            english: 'Excuse me, where is the elevator?',
            breakdown: 'すみません + エレベーター (elevator) + は + どこですか',
          },
          {
            japanese: 'すみません、えいごの ちずは ありますか。',
            romaji: 'Sumimasen, eigo no chizu wa arimasu ka.',
            english: 'Excuse me, do you have an English map?',
            breakdown: 'えいごの ちず (English map) + は + ありますか',
          },
          {
            japanese: 'この キーホルダーは いくらですか。',
            romaji: 'Kono kīhorudā wa ikura desu ka.',
            english: 'How much is this keychain?',
            breakdown: 'この キーホルダー (this keychain) + は + いくらですか',
          },
          {
            japanese: 'あさごはんは なんじまでですか。',
            romaji: 'Asagohan wa nanji made desu ka.',
            english: 'Until what time is breakfast?',
            breakdown: 'あさごはん (breakfast) + は + なんじまでですか',
          },
        ],
      },
      {
        kind: 'dialogue',
        heading: 'At the Hotel Front Desk',
        setting: 'Maya checks into a small hotel in Kyoto and asks two quick questions.',
        lines: [
          {
            speaker: 'Maya',
            japanese: 'すみません、エレベーターは どこですか。',
            romaji: 'Sumimasen, erebētā wa doko desu ka.',
            english: 'Excuse me, where is the elevator?',
          },
          {
            speaker: 'Staff',
            japanese: 'あちらの みぎです。とても ちかいですよ。',
            romaji: 'Achira no migi desu. Totemo chikai desu yo.',
            english: 'It is over there on the right. It is very close!',
          },
          {
            speaker: 'Maya',
            japanese: 'ありがとうございます。あの、かさは ありますか。',
            romaji: 'Arigatō gozaimasu. Ano, kasa wa arimasu ka.',
            english: 'Thank you. Um, do you have umbrellas?',
          },
          {
            speaker: 'Staff',
            japanese: 'はい、ありますよ。どうぞ。',
            romaji: 'Hai, arimasu yo. Dōzo.',
            english: 'Yes, we do! Here you go.',
          },
        ],
      },
      {
        kind: 'culture',
        heading: 'The Swiss Army Knife of Politeness',
        tipTitle: 'Why すみません Works Almost Everywhere',
        body: [
          'In English, we use different phrases for "excuse me," "I’m sorry," and "thank you." In Japanese, すみません gently covers all three!',
          'When you step up to a shop counter, saying すみません means "Excuse me, may I bother you for a moment?" When someone holds an elevator door for you, saying すみません means "Thank you for going out of your way!"',
          'Because it feels so natural and respectful, you never have to worry about sounding pushy. Even a quiet, slightly shy すみません will make staff immediately turn and help with a warm smile.',
        ],
        commonMistake: {
          wrong: 'Saying あなた (you) or tapping someone’s shoulder without speaking.',
          right: 'Make gentle eye contact and say すみません。',
          why: 'Japanese avoids direct tapping or saying "you." すみません is the polite, friendly bell that opens any conversation.',
        },
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Polite Question',
        instructions: 'Put the tiles in order to form a natural Japanese question.',
        exercises: [
          {
            englishPrompt: 'Excuse me, where is the restroom?',
            tiles: ['どこですか。', 'すみません、', 'おてあらいは'],
            correctSentence: 'すみません、おてあらいは どこですか。',
            romaji: 'Sumimasen, otearai wa doko desu ka.',
            explanation: 'Start with すみません, name the topic (おてあらいは), and end with どこですか.',
          },
          {
            englishPrompt: 'Do you have Wi-Fi?',
            tiles: ['ありますか。', 'Wi-Fiは'],
            correctSentence: 'Wi-Fiは ありますか。',
            romaji: 'Waifai wa arimasu ka.',
            explanation: 'Put the item first with は, then ask ありますか (is there / do you have).',
          },
          {
            englishPrompt: 'How much is this bag?',
            tiles: ['いくらですか。', 'この', 'かばんは'],
            correctSentence: 'この かばんは いくらですか。',
            romaji: 'Kono kaban wa ikura desu ka.',
            explanation: 'この (this) + かばんは (bag) + いくらですか (how much is it?).',
          },
          {
            englishPrompt: 'Until what time is the shop open?',
            tiles: ['なんじまでですか。', 'おみせは'],
            correctSentence: 'おみせは なんじまでですか。',
            romaji: 'Omise wa nanji made desu ka.',
            explanation: 'おみせは (the shop) + なんじまでですか (until what time is it?).',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'You want to ask a clerk if they have plastic bags (ふくろ). Which ending do you use?',
        audioText: 'ふくろは ありますか',
        options: [
          { label: 'ふくろは ありますか。', sublabel: 'Do you have bags?', isCorrect: true },
          { label: 'ふくろは いくらですか。', sublabel: 'How much is a bag?', isCorrect: false },
          { label: 'ふくろは どこですか。', sublabel: 'Where is a bag?', isCorrect: false },
        ],
        gentleTip: 'Use ありますか whenever you want to ask "Do you have...?"',
      },
      {
        prompt: 'Listen to the direction word. Which way should you turn?',
        audioText: 'ひだり',
        options: [
          { label: 'Left', sublabel: 'ひだり (hidari)', isCorrect: true },
          { label: 'Right', sublabel: 'みぎ (migi)', isCorrect: false },
          { label: 'Close by', sublabel: 'ちかい (chikai)', isCorrect: false },
        ],
        gentleTip: 'ひだり means left, and みぎ means right.',
      },
      {
        prompt: 'What is the best polite word to say before asking a stranger or shop clerk a question?',
        audioText: 'すみません',
        options: [
          { label: 'すみません', sublabel: 'Excuse me', isCorrect: true },
          { label: 'さようなら', sublabel: 'Goodbye', isCorrect: false },
          { label: 'おやすみ', sublabel: 'Good night', isCorrect: false },
        ],
        gentleTip: 'すみません is your friendly green light for any polite question.',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 161: Talking About Your Hometown, Hobbies & Family
  // =========================================================================
  {
    id: 'v1_c161_hometown_hobbies_family',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 161,
    title: 'Talking About Your Hometown, Hobbies & Family',
    subtitle:
      'Go beyond "Nice to meet you" and share where you grew up, what you love doing, and who is in your family.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Sharing Your Story in Three Warm Sentences',
        body: [
          'Once you say はじめまして (Nice to meet you) and your name, people naturally want to know a little more about you! Where are you from? What do you like to do on weekends? Do you have siblings or pets?',
          'In Japanese, you can share all three with the same cozy pattern: [Topic] + は + [Detail] + です. You do not have to squeeze everything into one giant sentence—short, warm sentences sound completely natural.',
          'Best of all, you can use the particle の (no) to connect "my" (わたしの) to your hometown, hobby, or family members.',
        ],
        comparison: {
          leftLabel: 'Your hometown',
          leftText: 'しゅっしんは シアトルです。(I’m from Seattle.)',
          rightLabel: 'Your hobby',
          rightText: 'しゅみは しゃしんです。(My hobby is photography.)',
        },
        takeaway:
          'You only need three nouns—しゅっしん (hometown), しゅみ (hobby), and かぞく (family)—to have a real, heartwarming first chat.',
      },
      {
        kind: 'items',
        heading: 'Words for Your Roots, Passions & Family',
        intro: 'Tap each word to hear it clearly, and think about which ones describe your own life.',
        itemType: 'vocab',
        items: [
          {
            id: 'fam_shusshin',
            japanese: 'しゅっしん',
            romaji: 'shusshin',
            english: 'Hometown / Where you are from',
            whyAndHow:
              'Used for the city, state, or country you grew up in: しゅっしんは どこですか (Where are you from?).',
            audioText: 'しゅっしん',
          },
          {
            id: 'fam_shumi',
            japanese: 'しゅみ',
            romaji: 'shumi',
            english: 'Hobby / Pastime',
            whyAndHow:
              'One of the friendliest conversation starters in Japan! しゅみは なんですか (What are your hobbies?).',
            audioText: 'しゅみ',
          },
          {
            id: 'fam_kazoku',
            japanese: 'かぞく',
            romaji: 'kazoku',
            english: 'Family',
            whyAndHow:
              'Refers to your family as a whole: わたしの かぞくは よにんです (There are four people in my family).',
            audioText: 'かぞく',
          },
          {
            id: 'fam_chichi',
            japanese: 'ちち / おとうさん',
            romaji: 'chichi / otōsan',
            english: 'My father / Someone else’s father',
            whyAndHow:
              'Use ちち when talking about your own dad to others, and おとうさん when talking about your friend’s dad.',
            audioText: 'ちち',
          },
          {
            id: 'fam_haha',
            japanese: 'はは / おかあさん',
            romaji: 'haha / okāsan',
            english: 'My mother / Someone else’s mother',
            whyAndHow:
              'Use はは for your own mom when introducing your family, and おかあさん for someone else’s mom.',
            audioText: 'はは',
          },
          {
            id: 'fam_ani',
            japanese: 'あに / おにいさん',
            romaji: 'ani / oniisan',
            english: 'My older brother / Someone else’s older brother',
            whyAndHow:
              'Short humble word あに for your own big brother; polite おにいさん for your friend’s big brother.',
            audioText: 'あに',
          },
          {
            id: 'fam_ane',
            japanese: 'あね / おねえさん',
            romaji: 'ane / onēsan',
            english: 'My older sister / Someone else’s older sister',
            whyAndHow:
              'あね is your own older sister; おねえさん is someone else’s older sister (or even a friendly way to call a young woman at a shop!).',
            audioText: 'あね',
          },
          {
            id: 'fam_petto',
            japanese: 'ペット',
            romaji: 'petto',
            english: 'Pet',
            whyAndHow:
              'Everyone loves talking about pets! いぬ (dog) or ねこ (cat) are instant smile-makers.',
            audioText: 'ペット',
          },
        ],
      },
      {
        kind: 'builder',
        heading: 'Putting Your Mini-Intro Together',
        formula: '[しゅっしん / しゅみ / かぞく] + は + [Answer] + です。',
        formulaMeaning: '"My [hometown / hobby / family] is [Answer]."',
        whyItWorks:
          'In Japanese, once you name the topic with は, you do not even need to keep repeating わたしの ("my"). Your listener already knows you are talking about yourself!',
        examples: [
          {
            japanese: 'しゅっしんは カナダの トロントです。',
            romaji: 'Shusshin wa Kanada no Toronto desu.',
            english: 'My hometown is Toronto, Canada.',
            breakdown: 'しゅっしんは + カナダの (Canada’s) + トロントです',
          },
          {
            japanese: 'しゅみは りょうりと おんがくです。',
            romaji: 'Shumi wa ryōri to ongaku desu.',
            english: 'My hobbies are cooking and music.',
            breakdown: 'しゅみは + りょうり (cooking) + と (and) + おんがく (music) + です',
          },
          {
            japanese: 'かぞくは ちちと ははと あにが います。',
            romaji: 'Kazoku wa chichi to haha to ani ga imasu.',
            english: 'In my family, I have my dad, my mom, and my older brother.',
            breakdown: 'ちち + と + はは + と + あに + が います (exist/are)',
          },
          {
            japanese: 'しろい ねこが います。',
            romaji: 'Shiroi neko ga imasu.',
            english: 'I have a white cat.',
            breakdown: 'しろい (white) + ねこ (cat) + が います (have/exists)',
          },
        ],
      },
      {
        kind: 'dialogue',
        heading: 'Getting to Know a New Friend',
        setting: 'Ken and Sofia are chatting at a university welcome mixer.',
        lines: [
          {
            speaker: 'Ken',
            japanese: 'ソフィアさんの しゅっしんは どこですか。',
            romaji: 'Sofia-san no shusshin wa doko desu ka.',
            english: 'Sofia, where are you from?',
          },
          {
            speaker: 'Sofia',
            japanese: 'しゅっしんは メルボルンです。けんさんは？',
            romaji: 'Shusshin wa Meruborun desu. Ken-san wa?',
            english: 'I am from Melbourne. How about you, Ken?',
          },
          {
            speaker: 'Ken',
            japanese: 'ぼくは おおさかです。しゅみは なんですか。',
            romaji: 'Boku wa Ōsaka desu. Shumi wa nan desu ka.',
            english: 'I am from Osaka. What are your hobbies?',
          },
          {
            speaker: 'Sofia',
            japanese: 'しゅみは コーヒーと ハイキングです。かぞくは にほんに いませんが、オーストラリアに いぬが います！',
            romaji: 'Shumi wa kōhī to haikingu desu. Kazoku wa Nihon ni imasen ga, Ōsutoraria ni inu ga imasu!',
            english: 'My hobbies are coffee and hiking. My family isn’t in Japan, but I have a dog in Australia!',
          },
        ],
      },
      {
        kind: 'culture',
        heading: 'The Humble vs. Polite Family Secret',
        tipTitle: 'Why You Call Your Own Mom はは, Not おかあさん',
        body: [
          'One of the sweetest quirks of Japanese is that family words come in pairs. When you talk *to* your mom at the breakfast table, you call her おかあさん (Mom).',
          'However, when you talk *about* your mom to a friend or teacher outside your family, you switch to the humble word はは. Meanwhile, when you ask about your friend’s mom, you lift them up with the polite word おかあさん!',
          'Do not stress if you mix them up at first—everyone will still understand you and appreciate your effort. Just remember: short words (ちち, はは, あに, あね) are for *my* team, and お〜さん words are for *your* team!',
        ],
        commonMistake: {
          wrong: 'Saying わたしのおとうさんは いしゃです to a stranger (sounds like bragging).',
          right: 'Say ちちは いしゃです ("My father is a doctor").',
          why: 'Using the humble form ちち shows gentle modesty when talking about your own family to others.',
        },
      },
      {
        kind: 'workbook_fill',
        heading: 'Choose the Right Family or Intro Word',
        instructions: 'Pick the best word to complete each natural sentence.',
        exercises: [
          {
            prompt: 'You want to tell a new coworker where you grew up.',
            sentenceWithBlank: 'わたしの「＿＿＿」は シカゴです。',
            options: ['しゅっしん', 'しゅみ', 'かぞく'],
            answer: 'しゅっしん',
            explanation: 'しゅっしん means hometown or birthplace.',
          },
          {
            prompt: 'You are telling a classmate about your own father.',
            sentenceWithBlank: '「＿＿＿」は せんせいです。',
            options: ['ちち', 'おとうさん', 'あね'],
            answer: 'ちち',
            explanation: 'Use the humble word ちち when talking about your own father to someone else.',
          },
          {
            prompt: 'You are asking your friend how their mother is doing.',
            sentenceWithBlank: 'ユミさんの「＿＿＿」は おげんきですか。',
            options: ['おかあさん', 'はは', 'ちち'],
            answer: 'おかあさん',
            explanation: 'Always use the polite おかあさん when referring to someone else’s mother.',
          },
          {
            prompt: 'You want to tell someone that your hobby is reading.',
            sentenceWithBlank: '「＿＿＿」は どくしょです。',
            options: ['しゅみ', 'しゅっしん', 'ペット'],
            answer: 'しゅみ',
            explanation: 'しゅみ means hobby!',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Someone asks you「しゅみは なんですか。」What are they asking?',
        audioText: 'しゅみは なんですか',
        options: [
          { label: 'What are your hobbies?', isCorrect: true },
          { label: 'Where is your hometown?', isCorrect: false },
          { label: 'How many people are in your family?', isCorrect: false },
        ],
        gentleTip: 'しゅみ (shumi) means hobby!',
      },
      {
        prompt: 'Which word do you use when talking about your OWN older sister to a new friend?',
        audioText: 'あね',
        options: [
          { label: 'あね', sublabel: 'ane (my older sister)', isCorrect: true },
          { label: 'おねえさん', sublabel: 'onēsan (someone else’s older sister)', isCorrect: false },
          { label: 'あに', sublabel: 'ani (my older brother)', isCorrect: false },
        ],
        gentleTip: 'Short words (ちち, はは, あに, あね) are for your own family when speaking to others.',
      },
      {
        prompt: 'Listen to the sentence. What pet does the speaker have?',
        audioText: 'ねこが います',
        options: [
          { label: 'A cat (ねこ)', isCorrect: true },
          { label: 'A dog (いぬ)', isCorrect: false },
          { label: 'A bird (とり)', isCorrect: false },
        ],
        gentleTip: 'ねこ (neko) is cat, and いぬ (inu) is dog.',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 162: Food, Drinks & Ordering at a Japanese Café
  // =========================================================================
  {
    id: 'v1_c162_food_drinks_cafe',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 162,
    title: 'Food, Drinks & Ordering at a Japanese Café',
    subtitle:
      'Order hot tea, iced coffee, and fluffy sandwiches smoothly—and answer "for here or to go?" with confidence.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Ordering Like a Regular at Any Café',
        body: [
          'Walking into a cozy Japanese café (called a きっさてん or カフェ) is one of the best feelings in the world. The smell of roasted coffee beans and toasted bread fills the air, and the menu is full of comforting classics.',
          'To order, you only need one golden ending: 〜を おねがいします (onegaishimasu), which means "Please give me..." or "I would like..." You can also use 〜を ください (kudasai), which means the same thing!',
          'If you want a specific number of items, simply tuck the counter right before おねがいします: ひとつ (one), ふたつ (two), みっつ (three).',
        ],
        comparison: {
          leftLabel: 'Ordering one item',
          leftText: 'コーヒーを おねがいします。',
          rightLabel: 'Adding a count',
          rightText: 'コーヒーを ふたつ おねがいします。',
        },
        takeaway:
          'Pointing politely and saying [Item] + を おねがいします works at every café, bakery, and ramen counter in Japan.',
      },
      {
        kind: 'items',
        heading: 'Café Menu Favorites',
        intro: 'Tap each item to hear how to pronounce it at the counter.',
        itemType: 'vocab',
        items: [
          {
            id: 'cafe_koucha',
            japanese: 'こうちゃ',
            romaji: 'kōcha',
            english: 'Black tea',
            whyAndHow:
              'おちゃ usually means green tea, while こうちゃ (literally "red tea") is black tea like Earl Grey or English Breakfast.',
            audioText: 'こうちゃ',
          },
          {
            id: 'cafe_ocha',
            japanese: 'おちゃ',
            romaji: 'ocha',
            english: 'Green tea',
            whyAndHow:
              'Served hot or iced everywhere in Japan, often for free with meals!',
            audioText: 'おちゃ',
          },
          {
            id: 'cafe_omizu',
            japanese: 'おみず',
            romaji: 'omizu',
            english: 'Water',
            whyAndHow:
              'Need a glass of water? Ask おみずを おねがいします.',
            audioText: 'おみず',
          },
          {
            id: 'cafe_satou',
            japanese: 'さとう',
            romaji: 'satō',
            english: 'Sugar',
            whyAndHow:
              'If you like your tea or coffee sweet, ask for さとう!',
            audioText: 'さとう',
          },
          {
            id: 'cafe_gyuunyuu',
            japanese: 'ぎゅうにゅう / ミルク',
            romaji: 'gyūnyū / miruku',
            english: 'Milk',
            whyAndHow:
              'ぎゅうにゅう is fresh cow’s milk in the fridge, while ミルク is often used for coffee creamer or steamed milk.',
            audioText: 'ぎゅうにゅう',
          },
          {
            id: 'cafe_tamagosando',
            japanese: 'たまごサンド',
            romaji: 'tamago sando',
            english: 'Egg salad sandwich',
            whyAndHow:
              'たまご (egg) + サンド (sandwich). Fluffy crustless Japanese milk bread filled with creamy egg salad—a must-try!',
            audioText: 'たまごサンド',
          },
          {
            id: 'cafe_hotto',
            japanese: 'ホット',
            romaji: 'hotto',
            english: 'Hot (drink)',
            whyAndHow:
              'Baristas will ask ホットですか、アイスですか (Hot or iced?). Just reply ホットで おねがいします!',
            audioText: 'ホット',
          },
          {
            id: 'cafe_aisu',
            japanese: 'アイス',
            romaji: 'aisu',
            english: 'Iced (drink)',
            whyAndHow:
              'Short for "iced" (like アイスコーヒー = iced coffee). Careful: by itself at a convenience store, アイス can also mean ice cream!',
            audioText: 'アイス',
          },
        ],
      },
      {
        kind: 'builder',
        heading: 'Ordering with Counters',
        formula: '[Food / Drink] + を + [ひとつ / ふたつ] + おねがいします。',
        formulaMeaning: '"[One / Two] [Food / Drink], please."',
        whyItWorks:
          'The particle を (pronounced "o") marks the thing you are asking for. Putting the counter right after を sounds crisp, clear, and natural.',
        examples: [
          {
            japanese: 'ホットコーヒーを ひとつ おねがいします。',
            romaji: 'Hotto kōhī o hitotsu onegaishimasu.',
            english: 'One hot coffee, please.',
            breakdown: 'ホットコーヒー + を + ひとつ (one) + おねがいします',
          },
          {
            japanese: 'アイスの こうちゃを ふたつ ください。',
            romaji: 'Aisu no kōcha o futatsu kudasai.',
            english: 'Two iced black teas, please.',
            breakdown: 'アイスの こうちゃ (iced black tea) + を + ふたつ (two) + ください',
          },
          {
            japanese: 'たまごサンドも ひとつ おねがいします。',
            romaji: 'Tamago sando mo hitotsu onegaishimasu.',
            english: 'And one egg sandwich too, please.',
            breakdown: 'たまごサンド + も ("also") + ひとつ + おねがいします',
          },
          {
            japanese: 'てんないで おねがいします。',
            romaji: 'Tennai de onegaishimasu.',
            english: 'For here, please (in the café).',
            breakdown: 'てんない (inside the shop) + で + おねがいします',
          },
        ],
      },
      {
        kind: 'dialogue',
        heading: 'Ordering at a Cozy Tokyo Café',
        setting: 'Leo steps up to the counter on a sunny afternoon.',
        lines: [
          {
            speaker: 'Barista',
            japanese: 'いらっしゃいませ！ご注文を どうぞ。',
            romaji: 'Irasshaimase! Gochūmon o dōzo.',
            english: 'Welcome! Whenever you are ready to order.',
          },
          {
            speaker: 'Leo',
            japanese: 'こうちゃを ひとつ おねがいします。',
            romaji: 'Kōcha o hitotsu onegaishimasu.',
            english: 'One black tea, please.',
          },
          {
            speaker: 'Barista',
            japanese: 'ホットですか、アイスですか。',
            romaji: 'Hotto desu ka, aisu desu ka.',
            english: 'Hot or iced?',
          },
          {
            speaker: 'Leo',
            japanese: 'ホットで おねがいします。あと、たまごサンドも ひとつ ください。',
            romaji: 'Hotto de onegaishimasu. Ato, tamago sando mo hitotsu kudasai.',
            english: 'Hot, please. Also, one egg sandwich, please.',
          },
          {
            speaker: 'Barista',
            japanese: 'てんないで おめしあがりですか。おもちかえりですか。',
            romaji: 'Tennai de omeshiagari desu ka. Omochi-kaeri desu ka.',
            english: 'Is that for here, or to go?',
          },
          {
            speaker: 'Leo',
            japanese: 'てんないで おねがいします！',
            romaji: 'Tennai de onegaishimasu!',
            english: 'For here, please!',
          },
        ],
      },
      {
        kind: 'culture',
        heading: 'No Tipping—Just Two Warm Phrases',
        tipTitle: 'いただきます and ごちそうさまでした',
        body: [
          'In Japan, you never leave a tip on the table—in fact, if you leave extra coins behind, a café worker might chase you down the street thinking you forgot your change!',
          'Instead, gratitude is shown with words. Before you take your first sip or bite, you can quietly say いただきます ("I humbly receive this").',
          'And as you walk out the door, calling out a friendly ごちそうさまでした ("Thank you for the wonderful meal!") will make the barista or chef beam with pride.',
        ],
        commonMistake: {
          wrong: 'Leaving 10% or 15% extra cash on the table as a tip.',
          right: 'Pay the exact bill at the register and say ごちそうさまでした！',
          why: 'Great service is included in the price, and verbal thanks is the warmest compliment you can give.',
        },
      },
      {
        kind: 'workbook_order',
        heading: 'Build Your Café Order',
        instructions: 'Arrange the tiles to place each order smoothly.',
        exercises: [
          {
            englishPrompt: 'One green tea, please.',
            tiles: ['ひとつ', 'おねがいします。', 'おちゃを'],
            correctSentence: 'おちゃを ひとつ おねがいします。',
            romaji: 'Ocha o hitotsu onegaishimasu.',
            explanation: 'Item (おちゃ) + を + count (ひとつ) + おねがいします.',
          },
          {
            englishPrompt: 'Two iced coffees, please.',
            tiles: ['ください。', 'ふたつ', 'アイスコーヒーを'],
            correctSentence: 'アイスコーヒーを ふたつ ください。',
            romaji: 'Aisu kōhī o futatsu kudasai.',
            explanation: 'アイスコーヒーを + ふたつ (two) + ください.',
          },
          {
            englishPrompt: 'Water, please.',
            tiles: ['おねがいします。', 'おみずを'],
            correctSentence: 'おみずを おねがいします。',
            romaji: 'Omizu o onegaishimasu.',
            explanation: 'When you do not need a number, just say [Item] + を おねがいします.',
          },
          {
            englishPrompt: 'For here, please.',
            tiles: ['おねがいします。', 'てんないで'],
            correctSentence: 'てんないで おねがいします。',
            romaji: 'Tennai de onegaishimasu.',
            explanation: 'てんない means "inside the shop." Use で to say "for here."',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'The barista asks「ホットですか、アイスですか。」You want a hot drink. What do you say?',
        audioText: 'ホットで おねがいします',
        options: [
          { label: 'ホットで おねがいします。', sublabel: 'Hot, please.', isCorrect: true },
          { label: 'おもちかえりで おねがいします。', sublabel: 'To go, please.', isCorrect: false },
          { label: 'さとうを ください。', sublabel: 'Sugar, please.', isCorrect: false },
        ],
        gentleTip: 'ホット = hot, アイス = iced.',
      },
      {
        prompt: 'Which word means "egg salad sandwich"?',
        audioText: 'たまごサンド',
        options: [
          { label: 'たまごサンド', sublabel: 'tamago sando', isCorrect: true },
          { label: 'こうちゃ', sublabel: 'kōcha', isCorrect: false },
          { label: 'ぎゅうにゅう', sublabel: 'gyūnyū', isCorrect: false },
        ],
        gentleTip: 'たまご means egg, and サンド is short for sandwich!',
      },
      {
        prompt: 'You want to say "Thank you for the meal!" as you leave the café. Which phrase do you use?',
        audioText: 'ごちそうさまでした',
        options: [
          { label: 'ごちそうさまでした', isCorrect: true },
          { label: 'おやすみなさい', isCorrect: false },
          { label: 'はじめまして', isCorrect: false },
        ],
        gentleTip: 'Say いただきます before eating, and ごちそうさまでした when you finish!',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 163: Days of the Week, Months & Birthdays
  // =========================================================================
  {
    id: 'v1_c163_days_months_birthdays',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 163,
    title: 'Days of the Week, Months & Birthdays',
    subtitle:
      'Learn the seven nature-themed days of the week, effortless numbered months, and how to celebrate birthdays.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Why Months Are Easy and Days Are Poetic',
        body: [
          'Good news first: you do not have to memorize twelve random month names in Japanese! Instead of "January, February, March," Japanese simply says "Month 1, Month 2, Month 3" using the number + がつ (gatsu). So January is いちがつ, February is にがつ, and December is じゅうにがつ!',
          'The seven days of the week are even cooler: every single one ends with ようび (yōbi, "day of the week") and starts with a tiny nature element—moon, fire, water, wood, gold, earth, and sun.',
          'Once you know the months and days, you can immediately talk about your schedule, plan weekend hangouts, and tell friends when your birthday (たんじょうび) is!',
        ],
        comparison: {
          leftLabel: 'Months (Number + がつ)',
          leftText: '1がつ (Jan), 2がつ (Feb), 3がつ (Mar)...',
          rightLabel: 'Days (Element + ようび)',
          rightText: 'げつ (Moon), か (Fire), すい (Water)...',
        },
        takeaway:
          'Months are just numbers 1–12 + がつ, and every day of the week ends in ようび.',
      },
      {
        kind: 'items',
        heading: 'The Seven Days & Birthdays',
        intro: 'Tap each day to hear the rhythm, and picture its nature element.',
        itemType: 'vocab',
        items: [
          {
            id: 'day_getsu',
            japanese: 'げつようび',
            romaji: 'getsuyōbi',
            english: 'Monday (Moon day)',
            whyAndHow: 'Just like English "Moon-day"! げつ means moon.',
            audioText: 'げつようび',
          },
          {
            id: 'day_ka',
            japanese: 'かようび',
            romaji: 'kayōbi',
            english: 'Tuesday (Fire day)',
            whyAndHow: 'か means fire—imagine Tuesday firing up the week!',
            audioText: 'かようび',
          },
          {
            id: 'day_sui',
            japanese: 'すいようび',
            romaji: 'suiyōbi',
            english: 'Wednesday (Water day)',
            whyAndHow: 'すい means water—a refreshing splash right in the middle of the week.',
            audioText: 'すいようび',
          },
          {
            id: 'day_moku',
            japanese: 'もくようび',
            romaji: 'mokuyōbi',
            english: 'Thursday (Wood/Tree day)',
            whyAndHow: 'もく means tree/wood—almost the weekend!',
            audioText: 'もくようび',
          },
          {
            id: 'day_kin',
            japanese: 'きんようび',
            romaji: 'kin’yōbi',
            english: 'Friday (Gold day)',
            whyAndHow: 'きん means gold! Friday is golden because the weekend is here.',
            audioText: 'きんようび',
          },
          {
            id: 'day_do',
            japanese: 'どようび',
            romaji: 'doyōbi',
            english: 'Saturday (Earth/Soil day)',
            whyAndHow: 'ど means earth—great for gardening, sports, or relaxing outdoors.',
            audioText: 'どようび',
          },
          {
            id: 'day_nichi',
            japanese: 'にちようび',
            romaji: 'nichiyōbi',
            english: 'Sunday (Sun day)',
            whyAndHow: 'Just like English "Sun-day"! にち means sun.',
            audioText: 'にちようび',
          },
          {
            id: 'day_tanjoubi',
            japanese: 'たんじょうび',
            romaji: 'tanjōbi',
            english: 'Birthday',
            whyAndHow:
              'おたんじょうび おめでとう！(Happy Birthday!) is one of the happiest phrases you can learn.',
            audioText: 'たんじょうび',
          },
        ],
      },
      {
        kind: 'builder',
        heading: 'Talking About Dates & Birthdays',
        formula: '[Person] + の + たんじょうびは + [Month] + [Day] + です。',
        formulaMeaning: '"[Person]’s birthday is [Month] [Day]."',
        whyItWorks:
          'Japanese dates always go from the biggest piece to the smallest piece: Year → Month → Day. Notice how logical that is!',
        examples: [
          {
            japanese: 'きょうは きんようびです。',
            romaji: 'Kyō wa kin’yōbi desu.',
            english: 'Today is Friday.',
            breakdown: 'きょう (today) + は + きんようび + です',
          },
          {
            japanese: 'あしたは どようびです。',
            romaji: 'Ashita wa doyōbi desu.',
            english: 'Tomorrow is Saturday.',
            breakdown: 'あした (tomorrow) + は + どようび + です',
          },
          {
            japanese: 'わたしの たんじょうびは さんがつ とおかです。',
            romaji: 'Watashi no tanjōbi wa sangatsu tōka desu.',
            english: 'My birthday is March 10th.',
            breakdown: 'わたしの たんじょうびは + さんがつ (March) + とおか (10th) + です',
          },
          {
            japanese: 'たんじょうびは いつですか。',
            romaji: 'Tanjōbi wa itsu desu ka.',
            english: 'When is your birthday?',
            breakdown: 'たんじょうびは + いつ (when) + ですか',
          },
        ],
      },
      {
        kind: 'dialogue',
        heading: 'Making Weekend Plans & Sharing Birthdays',
        setting: 'Hana and Tom are looking at a calendar at school.',
        lines: [
          {
            speaker: 'Hana',
            japanese: 'トムさん、きょうは もくようびですね。',
            romaji: 'Tomu-san, kyō wa mokuyōbi desu ne.',
            english: 'Tom, today is Thursday, isn’t it?',
          },
          {
            speaker: 'Tom',
            japanese: 'はい！あしたは きんようびで、どようびは わたしの たんじょうびです。',
            romaji: 'Hai! Ashita wa kin’yōbi de, doyōbi wa watashi no tanjōbi desu.',
            english: 'Yes! Tomorrow is Friday, and Saturday is my birthday.',
          },
          {
            speaker: 'Hana',
            japanese: 'えっ、ほんとうですか！おたんじょうび おめでとうございます！',
            romaji: 'E’, hontō desu ka! Otanjōbi omedetō gozaimasu!',
            english: 'Oh, really?! Happy birthday in advance!',
          },
          {
            speaker: 'Tom',
            japanese: 'ありがとうございます！はなさんの たんじょうびは いつですか。',
            romaji: 'Arigatō gozaimasu! Hana-san no tanjōbi wa itsu desu ka.',
            english: 'Thank you! When is your birthday, Hana?',
          },
          {
            speaker: 'Hana',
            japanese: 'わたしのは しちがつ じゅうごにちです。',
            romaji: 'Watashi no wa shichigatsu jūgonichi desu.',
            english: 'Mine is July 15th.',
          },
        ],
      },
      {
        kind: 'culture',
        heading: 'Watch Out for the Three Special Months!',
        tipTitle: 'April (しがつ), July (しちがつ), and September (くがつ)',
        body: [
          'Even though months follow the super easy "Number + がつ" rule, three months prefer their classic, traditional pronunciations so they roll off the tongue smoothly.',
          'April is しがつ (shigatsu, not yongatsu). July is しちがつ (shichigatsu, not nanagatsu). And September is くがつ (kugatsu, not kyūgatsu).',
          'You will hear those three every single day on weather reports and school announcements, so give them an extra two seconds of love when you practice!',
        ],
        commonMistake: {
          wrong: 'Saying よんがつ for April or きゅうがつ for September.',
          right: 'Say しがつ (April), しちがつ (July), and くがつ (September).',
          why: 'Those three months always use their shorter, traditional readings in Japanese.',
        },
      },
      {
        kind: 'workbook_fill',
        heading: 'Calendar & Birthday Practice',
        instructions: 'Choose the right day, month, or question word for each blank.',
        exercises: [
          {
            prompt: 'Today is Thursday, so tomorrow is...',
            sentenceWithBlank: 'きょうは もくようびです。あしたは「＿＿＿」です。',
            options: ['きんようび', 'すいようび', 'げつようび'],
            answer: 'きんようび',
            explanation: 'Friday (きんようび, gold day) comes right after Thursday (もくようび).',
          },
          {
            prompt: 'You want to ask a friend when their birthday is.',
            sentenceWithBlank: 'たんじょうびは「＿＿＿」ですか。',
            options: ['いつ', 'いくら', 'どこ'],
            answer: 'いつ',
            explanation: 'いつ means "when."',
          },
          {
            prompt: 'Which one is the correct Japanese name for April (Month 4)?',
            sentenceWithBlank: 'さくらは「＿＿＿」に さきます。',
            options: ['しがつ', 'よんがつ', 'くがつ'],
            answer: 'しがつ',
            explanation: 'April is always しがつ (shigatsu).',
          },
          {
            prompt: 'Sunday is named after the sun!',
            sentenceWithBlank: '「＿＿＿」は やすみです。',
            options: ['にちようび', 'どようび', 'かようび'],
            answer: 'にちようび',
            explanation: 'にちようび is Sunday.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Which day of the week is "Gold day" (Friday)?',
        audioText: 'きんようび',
        options: [
          { label: 'きんようび', sublabel: 'Friday', isCorrect: true },
          { label: 'かようび', sublabel: 'Tuesday', isCorrect: false },
          { label: 'すいようび', sublabel: 'Wednesday', isCorrect: false },
        ],
        gentleTip: 'きん means gold—Friday is the golden gateway to the weekend!',
      },
      {
        prompt: 'How do you say September (Month 9) in Japanese?',
        audioText: 'くがつ',
        options: [
          { label: 'くがつ', sublabel: 'kugatsu', isCorrect: true },
          { label: 'きゅうがつ', isCorrect: false },
          { label: 'しがつ', isCorrect: false },
        ],
        gentleTip: 'Remember the big three special months: しがつ (4), しちがつ (7), and くがつ (9).',
      },
      {
        prompt: 'What does「たんじょうび」mean?',
        audioText: 'たんじょうび',
        options: [
          { label: 'Birthday', isCorrect: true },
          { label: 'Today', isCorrect: false },
          { label: 'Weekend', isCorrect: false },
        ],
        gentleTip: 'たんじょうび means birthday!',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 164: Weather, Seasons & Simple Small Talk
  // =========================================================================
  {
    id: 'v1_c164_weather_seasons_small_talk',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 164,
    title: 'Weather, Seasons & Simple Small Talk',
    subtitle:
      'Break the ice with neighbors, coworkers, and shopkeepers using friendly weather comments and the warm particle ね.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'The Warmest Icebreaker in Japan',
        body: [
          'In Japan, talking about the weather is like sharing a smile. Whether you step into an elevator with a neighbor, sit down at a hairdresser, or pay at a neighborhood bakery, commenting on the sky or the temperature is the easiest way to feel connected.',
          'The secret ingredient is one tiny syllable at the very end of the sentence: ね (ne). Adding ね turns a plain statement into a friendly "isn’t it?" or "right?" that invites the other person to nod along with you.',
          'Just say きょうは あついですね ("It is hot today, isn’t it?") or いい てんきですね ("Nice weather today, isn’t it?"), and you will instantly sound warm and natural!',
        ],
        comparison: {
          leftLabel: 'Plain statement',
          leftText: 'きょうは さむいです。(Today is cold.)',
          rightLabel: 'Friendly small talk',
          rightText: 'きょうは さむいですね。(Cold today, isn’t it?)',
        },
        takeaway:
          'Add ね to the end of any weather or season sentence to turn a dry fact into warm, friendly small talk.',
      },
      {
        kind: 'items',
        heading: 'Sky, Temperature & Weather Words',
        intro: 'Tap each word to hear it, and imagine looking out your window this morning.',
        itemType: 'vocab',
        items: [
          {
            id: 'wx_tenki',
            japanese: 'てんき',
            romaji: 'tenki',
            english: 'Weather',
            whyAndHow:
              'いい てんきですね (It’s nice weather, isn’t it?) is the #1 morning greeting after おはようございます.',
            audioText: 'てんき',
          },
          {
            id: 'wx_hare',
            japanese: 'はれ',
            romaji: 'hare',
            english: 'Sunny / Clear sky',
            whyAndHow:
              'きょうは はれです means "Today is sunny."',
            audioText: 'はれ',
          },
          {
            id: 'wx_ame',
            japanese: 'あめ',
            romaji: 'ame',
            english: 'Rain',
            whyAndHow:
              'きょうは あめですね (It’s raining today, isn’t it?)—perfect when holding an umbrella.',
            audioText: 'あめ',
          },
          {
            id: 'wx_yuki',
            japanese: 'ゆき',
            romaji: 'yuki',
            english: 'Snow',
            whyAndHow:
              'In northern Japan and the mountains, ゆき falls softly all winter long.',
            audioText: 'ゆき',
          },
          {
            id: 'wx_atsui',
            japanese: 'あつい',
            romaji: 'atsui',
            english: 'Hot (weather)',
            whyAndHow:
              'Used for hot summer days or a warm cup of tea!',
            audioText: 'あつい',
          },
          {
            id: 'wx_samui',
            japanese: 'さむい',
            romaji: 'samui',
            english: 'Cold (weather)',
            whyAndHow:
              'Used for chilly air, winter mornings, or an overly air-conditioned room.',
            audioText: 'さむい',
          },
          {
            id: 'wx_suzushii',
            japanese: 'すずしい',
            romaji: 'suzushii',
            english: 'Cool and refreshing',
            whyAndHow:
              'That lovely autumn breeze after a hot summer! Much pleasanter than さむい.',
            audioText: 'すずしい',
          },
          {
            id: 'wx_atatakai',
            japanese: 'あたたかい',
            romaji: 'atatakai',
            english: 'Warm and cozy',
            whyAndHow:
              'Used for gentle spring sunshine or a warm bowl of soup.',
            audioText: 'あたたかい',
          },
        ],
      },
      {
        kind: 'builder',
        heading: 'Friendly Weather Small Talk',
        formula: '[Time] + は + [Weather / Temperature] + ですね。',
        formulaMeaning: '"[Today / This morning] is [sunny / cold / warm], isn’t it?"',
        whyItWorks:
          'You can drop the time word completely if you want! Simply saying さむいですね ("Brr, it’s cold!") while zipping up your coat is 100% natural Japanese.',
        examples: [
          {
            japanese: 'きょうは いい てんきですね。',
            romaji: 'Kyō wa ii tenki desu ne.',
            english: 'Nice weather today, isn’t it?',
            breakdown: 'きょうは + いい (good) + てんき (weather) + ですね',
          },
          {
            japanese: 'けさは さむいですね。',
            romaji: 'Kesa wa samui desu ne.',
            english: 'It is cold this morning, isn’t it?',
            breakdown: 'けさ (this morning) + は + さむい + ですね',
          },
          {
            japanese: 'あしたは あめですよ。',
            romaji: 'Ashita wa ame desu yo.',
            english: 'Tomorrow will be rainy, just so you know.',
            breakdown: 'あしたは + あめ + ですよ (helpful heads-up!)',
          },
          {
            japanese: 'あきは すずしくて きもちがいいですね。',
            romaji: 'Aki wa suzushikute kimochi ga ii desu ne.',
            english: 'Autumn is cool and feels so nice, doesn’t it?',
            breakdown: 'あき (autumn) + は + すずしくて (cool and) + きもちがいい (feels good) + ですね',
          },
        ],
      },
      {
        kind: 'dialogue',
        heading: 'Morning Chat in the Apartment Elevator',
        setting: 'Yuki meets her neighbor Tanaka-san on the way to work.',
        lines: [
          {
            speaker: 'Yuki',
            japanese: 'おはようございます。きょうは いい てんきですね。',
            romaji: 'Ohayō gozaimasu. Kyō wa ii tenki desu ne.',
            english: 'Good morning! Lovely weather today, isn’t it?',
          },
          {
            speaker: 'Tanaka',
            japanese: 'おはようございます！ほんとうに あたたかいですね。',
            romaji: 'Ohayō gozaimasu! Hontō ni atatakai desu ne.',
            english: 'Good morning! It really is warm, isn’t it?',
          },
          {
            speaker: 'Yuki',
            japanese: 'でも、あしたは あめですよ。',
            romaji: 'Demo, ashita wa ame desu yo.',
            english: 'Though tomorrow is supposed to rain, just so you know.',
          },
          {
            speaker: 'Tanaka',
            japanese: 'あ、そうですか！ありがとうございます。いってきます！',
            romaji: 'A, sō desu ka! Arigatō gozaimasu. Itte kimasu!',
            english: 'Oh, really? Thank you! I’m heading out!',
          },
        ],
      },
      {
        kind: 'culture',
        heading: 'The Four Seasons in Everyday Life',
        tipTitle: 'はる (Spring), なつ (Summer), あき (Autumn), ふゆ (Winter)',
        body: [
          'In Japan, the four seasons are not just dates on a calendar—they show up in greetings, convenience store snacks, and even train station posters.',
          'In はる (spring), everything turns cherry-blossom pink. In なつ (summer), shaved ice and fireworks take over. In あき (autumn), roasted sweet potatoes and maple leaves appear, and in ふゆ (winter), warm canned corn soup pops up in street vending machines!',
          'Noticing the season and saying あたたかいですね in spring or すずしいですね in autumn is one of the easiest ways to share a moment with anyone around you.',
        ],
        commonMistake: {
          wrong: 'Using さむい (chilly) when you mean すずしい (pleasantly cool).',
          right: 'Use さむい when you want a jacket, and すずしい when the breeze feels refreshing.',
          why: 'さむい feels uncomfortable, while すずしい is always a happy compliment!',
        },
      },
      {
        kind: 'workbook_order',
        heading: 'Build Friendly Weather Small Talk',
        instructions: 'Put the tiles in order to make each natural weather comment.',
        exercises: [
          {
            englishPrompt: 'Nice weather today, isn’t it?',
            tiles: ['てんきですね。', 'きょうは', 'いい'],
            correctSentence: 'きょうは いい てんきですね。',
            romaji: 'Kyō wa ii tenki desu ne.',
            explanation: 'きょうは (today) + いい (good) + てんきですね (weather, isn’t it?).',
          },
          {
            englishPrompt: 'It is hot today, isn’t it?',
            tiles: ['あついですね。', 'きょうは'],
            correctSentence: 'きょうは あついですね。',
            romaji: 'Kyō wa atsui desu ne.',
            explanation: 'Topic (きょうは) + adjective (あつい) + ですね.',
          },
          {
            englishPrompt: 'Tomorrow is snow.',
            tiles: ['ゆきです。', 'あしたは'],
            correctSentence: 'あしたは ゆきです。',
            romaji: 'Ashita wa yuki desu.',
            explanation: 'あしたは (tomorrow) + ゆきです (it is snow).',
          },
          {
            englishPrompt: 'Spring is warm, isn’t it?',
            tiles: ['あたたかいですね。', 'はるは'],
            correctSentence: 'はるは あたたかいですね。',
            romaji: 'Haru wa atatakai desu ne.',
            explanation: 'はるは (spring) + あたたかいですね (warm, isn’t it?).',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Why do Japanese speakers add「ね」to the end of「さむいですね」?',
        audioText: 'さむいですね',
        options: [
          { label: 'To make it friendly ("isn’t it?") and invite agreement', isCorrect: true },
          { label: 'To make it a past-tense verb', isCorrect: false },
          { label: 'To ask where something is', isCorrect: false },
        ],
        gentleTip: 'Think of ね as a warm smile at the end of a sentence.',
      },
      {
        prompt: 'Which word means "pleasantly cool and refreshing" (like an autumn breeze)?',
        audioText: 'すずしい',
        options: [
          { label: 'すずしい', sublabel: 'suzushii', isCorrect: true },
          { label: 'さむい', sublabel: 'samui', isCorrect: false },
          { label: 'あつい', sublabel: 'atsui', isCorrect: false },
        ],
        gentleTip: 'すずしい is a happy, refreshing cool; さむい is chilly cold.',
      },
      {
        prompt: 'Listen to the weather word. What is falling outside?',
        audioText: 'あめ',
        options: [
          { label: 'Rain (あめ)', isCorrect: true },
          { label: 'Snow (ゆき)', isCorrect: false },
          { label: 'Sunshine (はれ)', isCorrect: false },
        ],
        gentleTip: 'あめ = rain, ゆき = snow, はれ = sunny.',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 165: Numbers Beyond 10,000 (万・億) & Real Yen Shopping Math
  // =========================================================================
  {
    id: 'v1_c165_large_numbers_yen_math',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 165,
    title: 'Numbers Beyond 10,000 (万・億) & Real Yen Shopping Math',
    subtitle:
      'Crack the 4-zero Japanese number secret (万・億) so price tags, train passes, and yen bills make instant sense.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'The 4-Zero Secret That Makes Big Numbers Easy',
        body: [
          'In English, we group big numbers in threes: 1,000 (thousand), 1,000,000 (million). That is why 10,000 is called "ten thousand" in English.',
          'Japanese groups big numbers in fours instead! Every four zeros gets a brand-new unit name. Four zeros (10,000) is いちまん (1万). Eight zeros (100,000,000) is いちおく (1億).',
          'Here is the trick: whenever you see a big price tag in yen, count four digits from the right and draw an imaginary line! Everything to the left of that line is just a normal small number followed by まん. So 25,000 becomes "2 | 5000" → にまん ごせん!',
        ],
        comparison: {
          leftLabel: 'English (groups of 3 zeros)',
          leftText: '25,000 = twenty-five thousand',
          rightLabel: 'Japanese (groups of 4 zeros)',
          rightText: '2 | 5000 = にまん ごせん (2万 5千)',
        },
        takeaway:
          'Count 4 digits from the right! Everything in front of those 4 digits is simply "[Number] + まん."',
      },
      {
        kind: 'items',
        heading: 'Big Numbers & Shopping Price-Tag Words',
        intro: 'Tap each word to hear it clearly and practice your real-life yen vocabulary.',
        itemType: 'vocab',
        items: [
          {
            id: 'num_senen',
            japanese: 'せんえん',
            romaji: 'sen’en',
            english: '1,000 yen',
            whyAndHow:
              'The blue 1,000-yen bill is the everyday hero of your wallet for ramen, cafés, and train tickets.',
            audioText: 'せんえん',
          },
          {
            id: 'num_ichiman',
            japanese: 'いちまんえん',
            romaji: 'ichiman’en',
            english: '10,000 yen',
            whyAndHow:
              'Note that you DO say いち in front of まん (unlike 100 ひゃく or 1,000 せん). This is the largest Japanese banknote!',
            audioText: 'いちまんえん',
          },
          {
            id: 'num_juuman',
            japanese: 'じゅうまんえん',
            romaji: 'jūman’en',
            english: '100,000 yen',
            whyAndHow:
              '10 | 0000 = 10 × まん = じゅうまん! About the price of a nice laptop or domestic flight.',
            audioText: 'じゅうまんえん',
          },
          {
            id: 'num_hyakuman',
            japanese: 'ひゃくまんえん',
            romaji: 'hyakuman’en',
            english: '1,000,000 yen (1 million yen)',
            whyAndHow:
              '100 | 0000 = 100 × まん = ひゃくまん! Just put 100 (ひゃく) in front of まん.',
            audioText: 'ひゃくまんえん',
          },
          {
            id: 'num_ichioku',
            japanese: 'いちおく',
            romaji: 'ichioku',
            english: '100,000,000 (100 million)',
            whyAndHow:
              'Eight zeros! Used for populations—like Japan’s population of about 1億2000万人 (120 million).',
            audioText: 'いちおく',
          },
          {
            id: 'num_otsuri',
            japanese: 'おつり',
            romaji: 'otsuri',
            english: 'Change (money back)',
            whyAndHow:
              'When you pay with a 10,000-yen bill, the cashier hands back your coins saying おつりです.',
            audioText: 'おつり',
          },
          {
            id: 'num_waribiki',
            japanese: 'わりびき',
            romaji: 'waribiki',
            english: 'Discount',
            whyAndHow:
              'Look for わりびき stickers on evening bento boxes at supermarkets!',
            audioText: 'わりびき',
          },
          {
            id: 'num_zeikomi',
            japanese: 'ぜいこみ',
            romaji: 'zeikomi',
            english: 'Tax included',
            whyAndHow:
              'If a price tag says ぜいこみ 3,300えん, the tax is already inside—no surprises at the register!',
            audioText: 'ぜいこみ',
          },
        ],
      },
      {
        kind: 'builder',
        heading: 'Reading Real Price Tags in Seconds',
        formula: '[Digits before last 4] + まん + [Remaining 4 digits] + えんです。',
        formulaMeaning: '"It is [X]-ten-thousand [Y] yen."',
        whyItWorks:
          'Even huge numbers like 48,500 become effortless when you split off the last four digits: 4 | 8500 → よんまん はっせん ごひゃくえんです!',
        examples: [
          {
            japanese: 'にまん ごせんえんです。',
            romaji: 'Niman gosen’en desu.',
            english: 'It is 25,000 yen.',
            breakdown: '2 | 5000 → にまん (20,000) + ごせん (5,000) + えんです',
          },
          {
            japanese: 'さんまん にひゃくえんです。',
            romaji: 'Sanman nihyakuen desu.',
            english: 'It is 30,200 yen.',
            breakdown: '3 | 0200 → さんまん (30,000) + にひゃく (200) + えんです',
          },
          {
            japanese: 'じゅうごまんえんです。',
            romaji: 'Jūgoman’en desu.',
            english: 'It is 150,000 yen.',
            breakdown: '15 | 0000 → じゅうご (15) + まん (10,000) + えんです',
          },
          {
            japanese: 'ぜんぶで いちまん せんえんです。',
            romaji: 'Zenbu de ichiman sen’en desu.',
            english: 'Altogether it is 11,000 yen.',
            breakdown: 'ぜんぶで (all together) + 1 | 1000 → いちまん せんえんです',
          },
        ],
      },
      {
        kind: 'dialogue',
        heading: 'Buying a Camera in Akihabara',
        setting: 'Sam checks the price of a compact camera at an electronics shop.',
        lines: [
          {
            speaker: 'Sam',
            japanese: 'すみません、この カメラは いくらですか。',
            romaji: 'Sumimasen, kono kamera wa ikura desu ka.',
            english: 'Excuse me, how much is this camera?',
          },
          {
            speaker: 'Clerk',
            japanese: 'そちらは ぜいこみで さんまん ごせんえんです。',
            romaji: 'Sochira wa zeikomi de sanman gosen’en desu.',
            english: 'That one is 35,000 yen, tax included.',
          },
          {
            speaker: 'Sam',
            japanese: 'わかりました。これを ください。よんまんえんで おねがいします。',
            romaji: 'Wakarimashita. Kore o kudasai. Yonman’en de onegaishimasu.',
            english: 'Got it. I’ll take this one. Here is 40,000 yen.',
          },
          {
            speaker: 'Clerk',
            japanese: 'ありがとうございます。ごせんえんの おつりです。',
            romaji: 'Arigatō gozaimasu. Gosen’en no otsuri desu.',
            english: 'Thank you very much. Here is your 5,000 yen change.',
          },
        ],
      },
      {
        kind: 'culture',
        heading: 'How to Think in Yen Without Headaches',
        tipTitle: 'Drop Two Zeros for a Quick Mental Estimate',
        body: [
          'Because Japanese yen does not use cents (there is no ".99" at the end of prices), prices look two zeros longer than dollars or euros.',
          'A quick, friendly rule of thumb is to cover up the last two zeros in your head! For example, 500 yen is roughly like $5, 1,000 yen is roughly like $10, and 10,000 yen (いちまんえん) feels like a $100 bill.',
          'Of course exchange rates wiggle up and down, so check the live rate before big purchases—but dropping two zeros keeps your shopping math light and stress-free!',
        ],
        commonMistake: {
          wrong: 'Saying まんえん without いち for 10,000 yen.',
          right: 'Always say いちまんえん for 10,000 yen!',
          why: 'While 100 is ひゃく and 1,000 is せん (no いち), 10,000 (いちまん) and 100,000,000 (いちおく) always keep いち in front.',
        },
      },
      {
        kind: 'workbook_fill',
        heading: 'Real Yen Price-Tag Math',
        instructions: 'Solve each shopping price tag using the 4-zero rule.',
        exercises: [
          {
            prompt: 'A train pass costs 12,000 yen (1 | 2000). How do you say it?',
            sentenceWithBlank: 'ていきけんは「＿＿＿」えんです。',
            options: ['いちまん にせん', 'じゅうにせん', 'にまん いっせん'],
            answer: 'いちまん にせん',
            explanation: 'Split 1 | 2000 → いちまん (10,000) + にせん (2,000).',
          },
          {
            prompt: 'A jacket is 24,000 yen (2 | 4000). Choose the right reading.',
            sentenceWithBlank: 'この ジャケットは「＿＿＿」えんです。',
            options: ['にまん よんせん', 'にじゅうよんせん', 'よんまん にせん'],
            answer: 'にまん よんせん',
            explanation: 'Split 2 | 4000 → にまん (20,000) + よんせん (4,000).',
          },
          {
            prompt: 'You buy a 1,500-yen book and pay with a 2,000-yen bill (or two 1,000s). What do you get back?',
            sentenceWithBlank: 'ごひゃくえんの「＿＿＿」を もらいます。',
            options: ['おつり', 'わりびき', 'ぜいこみ'],
            answer: 'おつり',
            explanation: 'おつり means change!',
          },
          {
            prompt: '100,000 yen is 10 | 0000. How do you say it?',
            sentenceWithBlank: 'パソコンは「＿＿＿」えんです。',
            options: ['じゅうまん', 'ひゃくまん', 'いちまん'],
            answer: 'じゅうまん',
            explanation: '10 × まん = じゅうまん (100,000).',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'How do you say 10,000 yen in Japanese?',
        audioText: 'いちまんえん',
        options: [
          { label: 'いちまんえん', sublabel: '10,000 yen', isCorrect: true },
          { label: 'せんえん', sublabel: '1,000 yen', isCorrect: false },
          { label: 'ひゃくえん', sublabel: '100 yen', isCorrect: false },
        ],
        gentleTip: 'Always include いち in front of まん: いちまんえん!',
      },
      {
        prompt: 'A suitcase costs 38,000 yen (3 | 8000). Which is correct?',
        audioText: 'さんまん はっせんえん',
        options: [
          { label: 'さんまん はっせんえん', isCorrect: true },
          { label: 'さんじゅう はっせんえん', isCorrect: false },
          { label: 'はちまん さんぜんえん', isCorrect: false },
        ],
        gentleTip: 'Draw a line 4 digits from the right: 3 | 8000 = さんまん はっせん.',
      },
      {
        prompt: 'What does「ぜいこみ」on a price tag tell you?',
        audioText: 'ぜいこみ',
        options: [
          { label: 'Tax is already included in the price', isCorrect: true },
          { label: 'Cash only, no cards', isCorrect: false },
          { label: 'Half-price discount', isCorrect: false },
        ],
        gentleTip: 'ぜいこみ means tax included—what you see is what you pay!',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 166: Hiragana Story 3: Lost at Shinjuku Station
  // =========================================================================
  {
    id: 'v1_c166_story3_lost_at_shinjuku',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 166,
    title: 'Hiragana Story 3: Lost at Shinjuku Station',
    subtitle:
      'Read a complete, heartwarming station adventure in Hiragana using context clues and particle anchors.',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'How to Read a Whole Story Without Stopping',
        body: [
          'Reading a story in Japanese is a completely different skill from memorizing flashcards—and it is much more fun! Instead of translating every single word into English one by one, let your eyes ride along the little particle signposts: は (topic), を (object), に (destination), and で (location of action).',
          'When you hit a word you have never seen before, do not freeze! Read the rest of the sentence first. Your brain is amazing at guessing meaning from the situation.',
          'In today’s story, Kenji arrives at giant Shinjuku Station in Tokyo and cannot find the South Exit. Let’s read along with him!',
        ],
        comparison: {
          leftLabel: 'Word-by-word trap',
          leftText: 'Stopping at every unknown word to check a dictionary.',
          rightLabel: 'Storyteller flow',
          rightText: 'Using は・を・に・で to picture the scene and keep moving!',
        },
        takeaway:
          'Read each paragraph aloud once for rhythm, then read the English only after you have tried picturing the scene yourself.',
      },
      {
        kind: 'items',
        heading: 'Story Vocabulary Preview',
        intro: 'Meet the eight key words before you dive into Kenji’s station adventure.',
        itemType: 'vocab',
        items: [
          {
            id: 'st3_shinjuku',
            japanese: 'しんじゅくえき',
            romaji: 'Shinjuku-eki',
            english: 'Shinjuku Station',
            whyAndHow: 'The busiest train station in the world, right in the heart of Tokyo!',
            audioText: 'しんじゅくえき',
          },
          {
            id: 'st3_maigo',
            japanese: 'まいご',
            romaji: 'maigo',
            english: 'Lost (person)',
            whyAndHow: 'まいごに なる means to get lost—it happens to everyone in Tokyo at least once!',
            audioText: 'まいご',
          },
          {
            id: 'st3_ekiin',
            japanese: 'えきいん',
            romaji: 'ekiin',
            english: 'Station attendant',
            whyAndHow: 'えき (station) + いん (staff member). They stand by the ticket gates in crisp uniforms.',
            audioText: 'えきいん',
          },
          {
            id: 'st3_kaisatsu',
            japanese: 'かいさつ',
            romaji: 'kaisatsu',
            english: 'Ticket gate',
            whyAndHow: 'Where you tap your IC card (like Suica or Pasmo) to enter or exit the platforms.',
            audioText: 'かいさつ',
          },
          {
            id: 'st3_minamiguchi',
            japanese: 'みなみぐち',
            romaji: 'minamiguchi',
            english: 'South Exit',
            whyAndHow: 'Remember ぐち (exit/opening) from Chapter 159? Here it is paired with みなみ (south)!',
            audioText: 'みなみぐち',
          },
          {
            id: 'st3_chizu',
            japanese: 'ちず',
            romaji: 'chizu',
            english: 'Map',
            whyAndHow: 'Station attendants always keep a helpful station map right at the counter.',
            audioText: 'ちず',
          },
          {
            id: 'st3_massugu',
            japanese: 'まっすぐ',
            romaji: 'massugu',
            english: 'Straight ahead',
            whyAndHow: 'まっすぐ いって ください means "Please go straight ahead."',
            audioText: 'まっすぐ',
          },
          {
            id: 'st3_anshin',
            japanese: 'あんしん',
            romaji: 'anshin',
            english: 'Relief / Peace of mind',
            whyAndHow: 'あんしんしました means "What a relief!"',
            audioText: 'あんしん',
          },
        ],
      },
      {
        kind: 'reading',
        heading: 'Story: Lost at Shinjuku Station',
        title: 'しんじゅくえきで まいご',
        paragraphs: [
          {
            japanese: 'けんじさんは しんじゅくえきに つきました。えきは とても おおきくて、ひとが おおいです。',
            romaji: 'Kenji-san wa Shinjuku-eki ni tsukimashita. Eki wa totemo ōkikute, hito ga ōi desu.',
            english: 'Kenji arrived at Shinjuku Station. The station is huge, and there are lots of people.',
          },
          {
            japanese: 'けんじさんは みなみぐちへ いきたいですが、みちが わかりません。すこし まいごに なりました。',
            romaji: 'Kenji-san wa minamiguchi e ikitai desu ga, michi ga wakarimasen. Sukoshi maigo ni narimashita.',
            english: 'Kenji wants to go to the South Exit, but he does not know the way. He got a little lost.',
          },
          {
            japanese: 'かいさつの ちかくに やさしい えきいんさんが います。けんじさんは ちずを みせて ききました。',
            romaji: 'Kaisatsu no chikaku ni yasashii ekiin-san ga imasu. Kenji-san wa chizu o misete kikimashita.',
            english: 'Near the ticket gate, there is a kind station attendant. Kenji showed his map and asked.',
          },
          {
            japanese: '「まっすぐ いって、みぎに まがりますよ。」と えきいんさんが いいました。けんじさんは ほっとして、あんしんしました。',
            romaji: '"Massugu itte, migi ni magarimasu yo," to ekiin-san ga iimashita. Kenji-san wa hotto shite, anshin shimashita.',
            english: '"Go straight ahead, and turn right," the attendant said. Kenji breathed a sigh of relief.',
          },
        ],
        questions: [
          {
            question: 'Where did Kenji want to go?',
            options: ['The South Exit (みなみぐち)', 'The North Exit (きたぐち)', 'A café'],
            answer: 'The South Exit (みなみぐち)',
          },
          {
            question: 'Who helped Kenji find the way?',
            options: ['A kind station attendant (えきいんさん)', 'A taxi driver', 'His older brother'],
            answer: 'A kind station attendant (えきいんさん)',
          },
          {
            question: 'What directions did Kenji receive?',
            options: ['Go straight, then turn right', 'Turn left, then go back', 'Take the elevator down'],
            answer: 'Go straight, then turn right',
          },
        ],
      },
      {
        kind: 'dialogue',
        heading: 'At the Ticket Gate',
        setting: 'Hear the exact conversation between Kenji and the station attendant.',
        lines: [
          {
            speaker: 'Kenji',
            japanese: 'すみません、みなみぐちは どこですか。',
            romaji: 'Sumimasen, minamiguchi wa doko desu ka.',
            english: 'Excuse me, where is the South Exit?',
          },
          {
            speaker: 'Attendant',
            japanese: 'みなみぐちですね。ここを まっすぐ いってください。',
            romaji: 'Minamiguchi desu ne. Koko o massugu itte kudasai.',
            english: 'The South Exit, right? Please go straight through here.',
          },
          {
            speaker: 'Kenji',
            japanese: 'まっすぐですね。それから？',
            romaji: 'Massugu desu ne. Sore kara?',
            english: 'Straight ahead, got it. And then?',
          },
          {
            speaker: 'Attendant',
            japanese: 'みぎに まがると、すぐ みなみぐちですよ。',
            romaji: 'Migi ni magaru to, sugu minamiguchi desu yo.',
            english: 'When you turn right, the South Exit is right there!',
          },
        ],
      },
      {
        kind: 'culture',
        heading: 'Over 200 Exits—Even Locals Ask!',
        tipTitle: 'Why Getting Lost in Shinjuku Is a Rite of Passage',
        body: [
          'Shinjuku Station has more than 200 exits and connects over a dozen train and subway lines. Even Tokyo residents who have lived in the city for ten years occasionally pause at a wall map and scratch their heads!',
          'That is why every ticket gate has friendly えきいんさん (station staff) standing right beside it. Asking すみません、みなみぐちは どこですか is never embarrassing—it is the smartest, fastest way to navigate.',
          'Look up at the yellow and green overhead signs too: they always show the exit name in both Hiragana/Kanji and English.',
        ],
        commonMistake: {
          wrong: 'Walking through the ticket gate before checking which exit you need.',
          right: 'Pause near the かいさつ (ticket gate) and ask the えきいんさん first!',
          why: 'Some exits are easier to reach from inside the gates, while others are outside—staff will point you the fastest way.',
        },
      },
      {
        kind: 'workbook_order',
        heading: 'Retell Kenji’s Adventure',
        instructions: 'Arrange the tiles to rebuild key sentences from the story.',
        exercises: [
          {
            englishPrompt: 'Kenji arrived at Shinjuku Station.',
            tiles: ['つきました。', 'けんじさんは', 'しんじゅくえきに'],
            correctSentence: 'けんじさんは しんじゅくえきに つきました。',
            romaji: 'Kenji-san wa Shinjuku-eki ni tsukimashita.',
            explanation: 'Subject (けんじさんは) + destination (しんじゅくえきに) + verb (つきました).',
          },
          {
            englishPrompt: 'There is a kind station attendant.',
            tiles: ['います。', 'えきいんさんが', 'やさしい'],
            correctSentence: 'やさしい えきいんさんが います。',
            romaji: 'Yasashii ekiin-san ga imasu.',
            explanation: 'Adjective (やさしい) + noun (えきいんさんが) + います.',
          },
          {
            englishPrompt: 'Excuse me, where is the South Exit?',
            tiles: ['どこですか。', 'すみません、', 'みなみぐちは'],
            correctSentence: 'すみません、みなみぐちは どこですか。',
            romaji: 'Sumimasen, minamiguchi wa doko desu ka.',
            explanation: 'Polite opener + topic + どこですか.',
          },
          {
            englishPrompt: 'Please go straight ahead.',
            tiles: ['いってください。', 'まっすぐ'],
            correctSentence: 'まっすぐ いってください。',
            romaji: 'Massugu itte kudasai.',
            explanation: 'まっすぐ (straight) + いってください (please go).',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'What does「まっすぐ」mean when someone gives you directions?',
        audioText: 'まっすぐ',
        options: [
          { label: 'Straight ahead', isCorrect: true },
          { label: 'Turn left', isCorrect: false },
          { label: 'Go upstairs', isCorrect: false },
        ],
        gentleTip: 'まっすぐ means straight ahead!',
      },
      {
        prompt: 'Who is an「えきいん」?',
        audioText: 'えきいん',
        options: [
          { label: 'A train station staff member / attendant', isCorrect: true },
          { label: 'A café barista', isCorrect: false },
          { label: 'A lost traveler', isCorrect: false },
        ],
        gentleTip: 'えき (station) + いん (member) = station attendant.',
      },
      {
        prompt: 'Listen to the word. How did Kenji feel at the end of the story?',
        audioText: 'あんしん',
        options: [
          { label: 'Relieved (あんしん)', isCorrect: true },
          { label: 'Hungry (おなかがすいた)', isCorrect: false },
          { label: 'Sleepy (ねむい)', isCorrect: false },
        ],
        gentleTip: 'あんしん means relief or peace of mind.',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 167: Hiragana Story 4: A Rainy Sunday at Home
  // =========================================================================
  {
    id: 'v1_c167_story4_rainy_sunday',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 167,
    title: 'Hiragana Story 4: A Rainy Sunday at Home',
    subtitle:
      'Enjoy a cozy Hiragana story about a slow, rainy Sunday—and learn how to connect daily activities smoothly.',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'Reading Cozy Everyday Japanese',
        body: [
          'Not every Japanese story happens in a busy train station! Sometimes the nicest stories are quiet ones about a rainy Sunday morning at home, a warm breakfast, and a good book.',
          'As you read today’s story, notice how time words like あさ (morning), ごご (afternoon), and よる (evening) act like gentle chapter markers inside the story.',
          'Also keep an eye out for それから ("and then"), which links one cozy activity to the next so the whole day flows smoothly.',
        ],
        comparison: {
          leftLabel: 'Choppy sentences',
          leftText: 'コーヒーを のみます。ほんを よみます。',
          rightLabel: 'Smooth flow',
          rightText: 'コーヒーを のみます。それから、ほんを よみます。',
        },
        takeaway:
          'Time words (あさ, ごご, よる) and connectors like それから ("and then") make daily-life stories effortless to follow.',
      },
      {
        kind: 'items',
        heading: 'Cozy Sunday Vocabulary',
        intro: 'Tap each word to hear its gentle sound before reading Mika’s Sunday story.',
        itemType: 'vocab',
        items: [
          {
            id: 'st4_nichiyoubi',
            japanese: 'にちようび',
            romaji: 'nichiyōbi',
            english: 'Sunday',
            whyAndHow: 'The day of the week for resting and recharging.',
            audioText: 'にちようび',
          },
          {
            id: 'st4_ameoto',
            japanese: 'あめの おと',
            romaji: 'ame no oto',
            english: 'Sound of rain',
            whyAndHow: 'あめ (rain) + の + おと (sound). So peaceful to listen to from under a blanket!',
            audioText: 'あめのおと',
          },
          {
            id: 'st4_asagohan',
            japanese: 'あさごはん',
            romaji: 'asagohan',
            english: 'Breakfast',
            whyAndHow: 'あさ (morning) + ごはん (meal/rice).',
            audioText: 'あさごはん',
          },
          {
            id: 'st4_ongaku',
            japanese: 'おんがく',
            romaji: 'ongaku',
            english: 'Music',
            whyAndHow: 'おんがくを ききます means "to listen to music."',
            audioText: 'おんがく',
          },
          {
            id: 'st4_hon',
            japanese: 'ほん',
            romaji: 'hon',
            english: 'Book',
            whyAndHow: 'ほんを よみます means "to read a book."',
            audioText: 'ほん',
          },
          {
            id: 'st4_yukkuri',
            japanese: 'ゆっくり',
            romaji: 'yukkuri',
            english: 'Slowly / Relaxed',
            whyAndHow: 'One of the best words in Japanese: ゆっくり やすみます (rest and take it easy).',
            audioText: 'ゆっくり',
          },
          {
            id: 'st4_hirune',
            japanese: 'ひるね',
            romaji: 'hirune',
            english: 'Afternoon nap',
            whyAndHow: 'ひる (daytime) + ね (sleep). A rainy Sunday classic!',
            audioText: 'ひるね',
          },
          {
            id: 'st4_bangohan',
            japanese: 'ばんごはん',
            romaji: 'bangohan',
            english: 'Dinner / Evening meal',
            whyAndHow: 'ばん (evening) + ごはん (meal). Pairs with あさごはん (breakfast)!',
            audioText: 'ばんごはん',
          },
        ],
      },
      {
        kind: 'reading',
        heading: 'Story: A Rainy Sunday at Home',
        title: 'あめの にちようび',
        paragraphs: [
          {
            japanese: 'きょうは にちようびです。あさから しずかな あめが ふっています。',
            romaji: 'Kyō wa nichiyōbi desu. Asa kara shizuka na ame ga futte imasu.',
            english: 'Today is Sunday. Since morning, a quiet rain has been falling.',
          },
          {
            japanese: 'みかさんは あさごはんに あたたかい パンケーキと こうちゃを つくりました。とても おいしいです。',
            romaji: 'Mika-san wa asagohan ni atatakai pankēki to kōcha o tsukurimashita. Totemo oishii desu.',
            english: 'For breakfast, Mika made warm pancakes and black tea. It is very delicious.',
          },
          {
            japanese: 'それから、ソファで おんがくを ききながら ほんを よみました。あめの おとが きもちいいです。',
            romaji: 'Sore kara, sofa de ongaku o kikinagara hon o yomimashita. Ame no oto ga kimochi ii desu.',
            english: 'After that, she read a book on the sofa while listening to music. The sound of the rain feels soothing.',
          },
          {
            japanese: 'ごごは すこし ひるねを して、よるは ゆっくり ばんごはんを たべました。すてきな いちにちでした。',
            romaji: 'Gogo wa sukoshi hirune o shite, yoru wa yukkuri bangohan o tabemashita. Suteki na ichinichi deshita.',
            english: 'In the afternoon she took a short nap, and in the evening she ate dinner slowly. It was a lovely day.',
          },
        ],
        questions: [
          {
            question: 'What did Mika make for breakfast?',
            options: ['Warm pancakes and black tea', 'Rice and miso soup', 'Egg sandwiches and iced coffee'],
            answer: 'Warm pancakes and black tea',
          },
          {
            question: 'What did Mika do on the sofa?',
            options: ['Read a book while listening to music', 'Called her friend', 'Watched a baseball game'],
            answer: 'Read a book while listening to music',
          },
          {
            question: 'What did Mika do in the afternoon (ごご)?',
            options: ['Took a short nap (ひるね)', 'Went shopping', 'Went to Shinjuku Station'],
            answer: 'Took a short nap (ひるね)',
          },
        ],
      },
      {
        kind: 'builder',
        heading: 'Connecting Your Day with それから',
        formula: '[Activity 1]。それから、[Activity 2]。',
        formulaMeaning: '"[Activity 1]. And then / After that, [Activity 2]."',
        whyItWorks:
          'You do not need advanced grammar to tell a whole story about your weekend! Just finish one simple sentence, say それから, and add the next thing you did.',
        examples: [
          {
            japanese: 'あさごはんを たべました。それから、さんぽしました。',
            romaji: 'Asagohan o tabemashita. Sore kara, sanpo shimashita.',
            english: 'I ate breakfast. And then, I took a walk.',
            breakdown: 'あさごはんを たべました + それから + さんぽしました',
          },
          {
            japanese: 'おんがくを ききました。それから、ひるねを しました。',
            romaji: 'Ongaku o kikimashita. Sore kara, hirune o shimashita.',
            english: 'I listened to music. After that, I took a nap.',
            breakdown: 'おんがくを ききました + それから + ひるねを しました',
          },
          {
            japanese: 'ほんを よみました。それから、ばんごはんを つくりました。',
            romaji: 'Hon o yomimashita. Sore kara, bangohan o tsukurimashita.',
            english: 'I read a book. And then, I made dinner.',
            breakdown: 'ほんを よみました + それから + ばんごはんを つくりました',
          },
        ],
      },
      {
        kind: 'culture',
        heading: 'The Joy of おうちじかん (At-Home Time)',
        tipTitle: 'Why Rainy Sundays Are Treasured',
        body: [
          'In Japanese, people have a warm phrase for days like Mika’s: おうちじかん (ouchi jikan), literally "at-home time."',
          'Instead of feeling annoyed by rain, people use a rainy Sunday as the perfect excuse to brew good tea, cook something comforting, read, or take a ゆっくり (unhurried) nap.',
          'Next time someone asks what you did on the weekend, try saying うちで ゆっくり しました ("I relaxed at home")—it sounds natural, cozy, and very Japanese!',
        ],
        commonMistake: {
          wrong: 'Translating "have a good rest" literally word for word.',
          right: 'Use ゆっくり やすんでください ("Please rest comfortably / take it easy").',
          why: 'ゆっくり captures both "slowly" and "peacefully without rushing."',
        },
      },
      {
        kind: 'workbook_fill',
        heading: 'Mika’s Sunday Review',
        instructions: 'Choose the word that completes each sentence from the story.',
        exercises: [
          {
            prompt: 'Mika made warm pancakes for her morning meal.',
            sentenceWithBlank: 'みかさんは「＿＿＿」に パンケーキを つくりました。',
            options: ['あさごはん', 'ばんごはん', 'ひるね'],
            answer: 'あさごはん',
            explanation: 'あさごはん is breakfast.',
          },
          {
            prompt: 'She listened to music while reading a book.',
            sentenceWithBlank: 'おんがくを ききながら「＿＿＿」を よみました。',
            options: ['ほん', 'ちず', 'おと'],
            answer: 'ほん',
            explanation: 'ほんを よみました means "read a book."',
          },
          {
            prompt: 'She relaxed and took a short nap in the afternoon.',
            sentenceWithBlank: 'ごごは すこし「＿＿＿」を しました。',
            options: ['ひるね', 'あめ', 'かいさつ'],
            answer: 'ひるね',
            explanation: 'ひるね is an afternoon nap.',
          },
          {
            prompt: 'She ate dinner slowly without rushing.',
            sentenceWithBlank: 'よるは「＿＿＿」ばんごはんを たべました。',
            options: ['ゆっくり', 'まっすぐ', 'ちかい'],
            answer: 'ゆっくり',
            explanation: 'ゆっくり means slowly or in a relaxed way.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'What does「ゆっくり」mean?',
        audioText: 'ゆっくり',
        options: [
          { label: 'Slowly / in a relaxed way', isCorrect: true },
          { label: 'Very fast', isCorrect: false },
          { label: 'Noisy', isCorrect: false },
        ],
        gentleTip: 'ゆっくり is your go-to word for taking it easy and not rushing.',
      },
      {
        prompt: 'Which word means "dinner" (evening meal)?',
        audioText: 'ばんごはん',
        options: [
          { label: 'ばんごはん', sublabel: 'bangohan', isCorrect: true },
          { label: 'あさごはん', sublabel: 'asagohan', isCorrect: false },
          { label: 'ひるね', sublabel: 'hirune', isCorrect: false },
        ],
        gentleTip: 'あさ (morning) + ごはん = breakfast; ばん (evening) + ごはん = dinner.',
      },
      {
        prompt: 'What is the connector「それから」used for?',
        audioText: 'それから',
        options: [
          { label: '"And then / After that" to link two actions', isCorrect: true },
          { label: '"How much?" when shopping', isCorrect: false },
          { label: '"Where?" when lost', isCorrect: false },
        ],
        gentleTip: 'Use それから between sentences to tell a smooth story of your day.',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 168: Volume 1 Cumulative Tile-Order & Listening Workbook
  // =========================================================================
  {
    id: 'v1_c168_volume1_cumulative_workbook',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 168,
    title: 'Volume 1 Cumulative Tile-Order & Listening Workbook',
    subtitle:
      'Put everything from Volume 1 together—greetings, signs, cafés, directions, weather, prices, and stories!',
    tag: 'Orientation',
    pages: [
      {
        kind: 'concept',
        heading: 'Look How Far You Have Come!',
        body: [
          'Take a deep breath and look back at where you started: at the beginning of Volume 1, Hiragana looked like mysterious squiggles, and ordering a cup of tea or asking for the restroom felt worlds away.',
          'Now, you can read everyday signs like いりぐち and おてあらい, introduce your hometown and hobbies, order food and drinks at a café, talk about dates and weather, read 10,000-yen price tags, and follow whole Hiragana stories!',
          'This final Volume 1 workbook mixes all of those skills together in tile-order puzzles, particle checkups, and one full real-world dialogue so you step into Volume 2 feeling proud and ready.',
        ],
        comparison: {
          leftLabel: 'Day 1',
          leftText: 'Sounding out one Hiragana character at a time.',
          rightLabel: 'Today',
          rightText: 'Building full polite sentences and reading real stories!',
        },
        takeaway:
          'You already have the core building blocks of real Japanese. Everything from here on simply adds new colors to this same solid frame.',
      },
      {
        kind: 'builder',
        heading: 'Your Volume 1 Master Sentence Blueprint',
        formula: '[Topic / Time] + は + [Place / Item] + [に / で / を] + [Polite Ending]。',
        formulaMeaning: '"Everything important comes first, and the action or polite ending wraps it up!"',
        whyItWorks:
          'Whether you are asking where the elevator is, ordering a hot tea, or sharing your birthday, Japanese always puts the big picture up front and lands softly on a polite verb or です at the end.',
        examples: [
          {
            japanese: 'すみません、おてあらいは どこですか。',
            romaji: 'Sumimasen, otearai wa doko desu ka.',
            english: 'Excuse me, where is the restroom?',
            breakdown: 'Opener + Topic (おてあらいは) + Question ending (どこですか)',
          },
          {
            japanese: 'カフェで ホットこうちゃを ひとつ おねがいします。',
            romaji: 'Kafe de hotto kōcha o hitotsu onegaishimasu.',
            english: 'At the café: one hot black tea, please.',
            breakdown: 'Location (カフェで) + Object (ホットこうちゃを) + Count + Request',
          },
          {
            japanese: 'わたしの たんじょうびは しがつ とおかです。',
            romaji: 'Watashi no tanjōbi wa shigatsu tōka desu.',
            english: 'My birthday is April 10th.',
            breakdown: 'Topic (わたしの たんじょうびは) + Date + です',
          },
          {
            japanese: 'きょうは すずしくて いい てんきですね。',
            romaji: 'Kyō wa suzushikute ii tenki desu ne.',
            english: 'Today is cool and lovely weather, isn’t it?',
            breakdown: 'Time (きょうは) + Description + ですね',
          },
        ],
      },
      {
        kind: 'workbook_order',
        heading: 'Cumulative Tile-Order Challenge',
        instructions: 'Snap the tiles into the right order across five real-life situations.',
        exercises: [
          {
            englishPrompt: 'Excuse me, do you have an English menu?',
            tiles: ['ありますか。', 'すみません、', 'メニューは', 'えいごの'],
            correctSentence: 'すみません、えいごの メニューは ありますか。',
            romaji: 'Sumimasen, eigo no menyū wa arimasu ka.',
            explanation: 'Start with すみません, connect えいごの メニュー (English menu), then ask ありますか.',
          },
          {
            englishPrompt: 'My hobby is cooking and music.',
            tiles: ['おんがくです。', 'しゅみは', 'りょうりと'],
            correctSentence: 'しゅみは りょうりと おんがくです。',
            romaji: 'Shumi wa ryōri to ongaku desu.',
            explanation: 'Topic (しゅみは) + item 1 (りょうり) + と (and) + item 2 (おんがくです).',
          },
          {
            englishPrompt: 'One egg sandwich, please.',
            tiles: ['おねがいします。', 'たまごサンドを', 'ひとつ'],
            correctSentence: 'たまごサンドを ひとつ おねがいします。',
            romaji: 'Tamago sando o hitotsu onegaishimasu.',
            explanation: 'Item (たまごサンド) + を + count (ひとつ) + おねがいします.',
          },
          {
            englishPrompt: 'Please go straight and turn left.',
            tiles: ['まがってください。', 'まっすぐ', 'ひだりに', 'いって、'],
            correctSentence: 'まっすぐ いって、ひだりに まがってください。',
            romaji: 'Massugu itte, hidari ni magatte kudasai.',
            explanation: 'まっすぐ いって (go straight and) + ひだりに まがってください (turn left).',
          },
          {
            englishPrompt: 'This bag is 25,000 yen.',
            tiles: ['ごせんえんです。', 'この', 'にまん', 'かばんは'],
            correctSentence: 'この かばんは にまん ごせんえんです。',
            romaji: 'Kono kaban wa niman gosen’en desu.',
            explanation: 'この かばんは (this bag) + にまん ごせんえんです (is 25,000 yen).',
          },
        ],
      },
      {
        kind: 'workbook_fill',
        heading: 'Cumulative Particle & Word Checkup',
        instructions: 'Choose the missing particle or key word that makes each sentence shine.',
        exercises: [
          {
            prompt: 'Ordering iced tea at a café counter.',
            sentenceWithBlank: 'アイスの こうちゃ「＿＿＿」ひとつ ください。',
            options: ['を', 'は', 'に'],
            answer: 'を',
            explanation: 'を marks the item you are ordering!',
          },
          {
            prompt: 'Asking where the South Exit is.',
            sentenceWithBlank: 'すみません、みなみぐち「＿＿＿」どこですか。',
            options: ['は', 'を', 'で'],
            answer: 'は',
            explanation: 'は marks the topic you are asking about.',
          },
          {
            prompt: 'Saying "for here" (inside the café).',
            sentenceWithBlank: 'てんない「＿＿＿」おねがいします。',
            options: ['で', 'を', 'の'],
            answer: 'で',
            explanation: 'Use で to mark the place where you will eat or drink.',
          },
          {
            prompt: 'Talking about your own mother to a new friend.',
            sentenceWithBlank: 'わたしの「＿＿＿」は りょうりが じょうずです。',
            options: ['はは', 'おかあさん', 'ちち'],
            answer: 'はは',
            explanation: 'Use the humble word はは when talking about your own mother to others.',
          },
          {
            prompt: 'Friendly small talk about a chilly winter morning.',
            sentenceWithBlank: 'けさは さむいです「＿＿＿」。',
            options: ['ね', 'か', 'を'],
            answer: 'ね',
            explanation: 'ね adds a warm "isn’t it?" to invite agreement.',
          },
        ],
      },
      {
        kind: 'dialogue',
        heading: 'Putting It All Together: Your First Day in Tokyo',
        setting: 'You stop by a neighborhood café near Shinjuku Station on a crisp Saturday morning.',
        lines: [
          {
            speaker: 'You',
            japanese: 'おはようございます！きょうは いい てんきですね。',
            romaji: 'Ohayō gozaimasu! Kyō wa ii tenki desu ne.',
            english: 'Good morning! Lovely weather today, isn’t it?',
          },
          {
            speaker: 'Barista',
            japanese: 'おはようございます！ほんとうに あたたかいですね。ご注文は？',
            romaji: 'Ohayō gozaimasu! Hontō ni atatakai desu ne. Gochūmon wa?',
            english: 'Good morning! It really is warm. What can I get for you?',
          },
          {
            speaker: 'You',
            japanese: 'ホットコーヒーと たまごサンドを ひとつ おねがいします。てんないで！',
            romaji: 'Hotto kōhī to tamago sando o hitotsu onegaishimasu. Tennai de!',
            english: 'One hot coffee and one egg sandwich, please. For here!',
          },
          {
            speaker: 'Barista',
            japanese: 'ありがとうございます。ぜんぶで せんえんです。',
            romaji: 'Arigatō gozaimasu. Zenbu de sen’en desu.',
            english: 'Thank you very much. Altogether that is 1,000 yen.',
          },
          {
            speaker: 'You',
            japanese: 'はい、どうぞ。あの、おてあらいは どこですか。',
            romaji: 'Hai, dōzo. Ano, otearai wa doko desu ka.',
            english: 'Here you go. Um, where is the restroom?',
          },
          {
            speaker: 'Barista',
            japanese: 'まっすぐ いって、ひだりですよ。ごゆっくり どうぞ！',
            romaji: 'Massugu itte, hidari desu yo. Goyukkuri dōzo!',
            english: 'Go straight ahead, and it is on the left. Please take your time and enjoy!',
          },
        ],
      },
      {
        kind: 'culture',
        heading: 'Your Next Step into Volume 2',
        tipTitle: 'Five Minutes a Day Beats Two Hours Once a Month',
        body: [
          'You have officially completed Volume 1! Before you jump into Volume 2—where Katakana, real verb conjugations, and your very first Kanji await—remember one golden habit: read a little Japanese out loud every single day.',
          'Even five minutes of reading signs, ordering imaginary coffee, or re-reading your favorite Hiragana story keeps your brain warm and happy.',
          'Never worry about making mistakes when you speak. In Japan, even a single polite word like すみません or ありがとうございます opens doors and brings out genuine kindness everywhere you go. Otsukaresama deshita—great job!',
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'Listen carefully. What is the speaker asking for?',
        audioText: 'おてあらいは どこですか',
        options: [
          { label: 'Where is the restroom?', isCorrect: true },
          { label: 'How much is the coffee?', isCorrect: false },
          { label: 'Do you have an umbrella?', isCorrect: false },
        ],
        gentleTip: 'おてあらい = restroom, どこですか = where is it?',
      },
      {
        prompt: 'Listen to the price. How much does it cost?',
        audioText: 'にまん ごせんえんです',
        options: [
          { label: '25,000 yen', isCorrect: true },
          { label: '2,500 yen', isCorrect: false },
          { label: '52,000 yen', isCorrect: false },
        ],
        gentleTip: 'にまん (20,000) + ごせん (5,000) = 25,000 yen!',
      },
      {
        prompt: 'Listen to the sign. Can you go inside and eat right now?',
        audioText: 'じゅんびちゅう',
        options: [
          { label: 'Not yet—they are still preparing (じゅんびちゅう)', isCorrect: true },
          { label: 'Yes—they are open for business (えいぎょうちゅう)', isCorrect: false },
          { label: 'No—this is the exit (でぐち)', isCorrect: false },
        ],
        gentleTip: 'じゅんびちゅう means preparing/closed for now.',
      },
      {
        prompt: 'Listen to the friendly greeting. Which season is it?',
        audioText: 'はるは あたたかいですね',
        options: [
          { label: 'Spring (はる)', isCorrect: true },
          { label: 'Winter (ふゆ)', isCorrect: false },
          { label: 'Autumn (あき)', isCorrect: false },
        ],
        gentleTip: 'はる = spring, あたたかい = warm!',
      },
    ],
  },
];
