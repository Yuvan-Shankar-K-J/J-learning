/**
 * Beginner-Friendly Japanese Learning Pillars Engine
 * Formulates the 3 core questions for every word, verb, and kanji:
 * 1. Why is it there? (Origin, reason for being, or visual story)
 * 2. Where should we use it? (Real-life everyday situation or place)
 * 3. What is its purpose? (The communicative job this word does)
 * 
 * Formatted in clear, respectful, plain English for beginners.
 */

export interface LearningPillars {
  whyIsItThere: string;
  whereToUse: string;
  whatIsPurpose: string;
  simpleExplanation: string;
  actionTypeExplanation?: string;
  puzzleParts?: Array<{
    glyph: string;
    name: string;
    meaning: string;
    icon?: string;
  }>;
  puzzleStory?: string;
}

// ---------------------------------------------------------------------------
// 1. BESPOKE PILLARS FOR COMMON VERBS
// ---------------------------------------------------------------------------
const VERB_PILLARS: Record<string, Partial<LearningPillars>> = {
  '起きる': {
    whyIsItThere: 'When morning arrives and the warm sun shines, humans and animals open their eyes to start a brand new day of play!',
    whereToUse: 'Use it in the morning when getting out of bed, waking up a friend, or talking about what time you open your eyes.',
    whatIsPurpose: 'It tells someone that sleep is over and an exciting day is beginning.',
    actionTypeExplanation: 'This happens on its own! When morning comes, you wake up naturally.'
  },
  '寝る': {
    whyIsItThere: 'Our bodies and brains run and think all day long! We need a cozy, quiet rest so we can grow tall, healthy, and strong.',
    whereToUse: 'Use it at night when getting ready for bed or talking about your sleep schedule.',
    whatIsPurpose: 'It tells someone you are tired and going to sleep.',
    actionTypeExplanation: 'This is getting cozy and resting your body so you have energy tomorrow.'
  },
  '食べる': {
    whyIsItThere: 'This is the everyday verb for eating meals, snacks, or anything solid.',
    whereToUse: 'Use it at the dining table, at a restaurant, or when asking someone if they have eaten.',
    whatIsPurpose: 'It expresses eating a meal or enjoying a specific food.',
    actionTypeExplanation: 'You do this action to food! (Like biting into a crunchy apple 🍎 or pancake 🥞).'
  },
  '飲む': {
    whyIsItThere: 'When we run around, our throats get dry and thirsty! We drink water, juice, or milk to stay cool, fresh, and happy.',
    whereToUse: 'Use it after playing outside, having a cup of warm milk before bed, or pouring juice at breakfast.',
    whatIsPurpose: 'It tells someone what liquid you want to sip to quench your thirst.',
    actionTypeExplanation: 'You do this action to drinks! (Like sipping cool water 💧 or warm cocoa ☕).'
  },
  '行く': {
    whyIsItThere: 'The world is full of fun places! We use this word whenever our feet carry us from where we are right now to somewhere new.',
    whereToUse: 'Use it when walking to school, riding a bicycle to the playground, or visiting grandma’s house.',
    whatIsPurpose: 'It tells someone where you are heading next.',
    actionTypeExplanation: 'You move yourself from here to a fun destination!'
  },
  '来る': {
    whyIsItThere: 'When someone or something travels toward you, this word welcomes them to where you are standing.',
    whereToUse: 'Use it when a puppy runs over to you, when your friend arrives at your house, or when the school bus pulls up.',
    whatIsPurpose: 'It tells that someone is arriving right here.',
    actionTypeExplanation: 'Someone or something is moving closer to you!'
  },
  '見る': {
    whyIsItThere: 'Our two eyes are like cameras! This word is there so we can talk about all the colors, animals, and smiles we notice.',
    whereToUse: 'Use it when pointing at a rainbow in the sky, watching a cartoon, or looking at a pretty picture book.',
    whatIsPurpose: 'It tells someone what interesting thing your eyes are looking at.',
    actionTypeExplanation: 'You point your eyes at something to enjoy seeing it!'
  },
  '聞く': {
    whyIsItThere: 'The world is full of cool sounds: birds chirping, rain tapping on windows, and music playing! This word lets you share what your ears hear.',
    whereToUse: 'Use it when listening to a bedtime story, enjoying your favorite song, or paying attention to teacher’s instructions.',
    whatIsPurpose: 'It tells that your ears are catching words, music, or nature sounds.',
    actionTypeExplanation: 'You tune your ears to listen carefully!'
  },
  '話す': {
    whyIsItThere: 'We have big feelings and fun thoughts in our head! Talking lets us share our ideas with words so others can understand us.',
    whereToUse: 'Use it when chatting with friends at recess, telling mom about your day, or sharing a funny story.',
    whatIsPurpose: 'It helps you connect with people by sharing words from your heart and mind.',
    actionTypeExplanation: 'You speak words to share what you think and feel!'
  },
  '読む': {
    whyIsItThere: 'Letters on a page hold exciting adventures! Reading lets you discover magical stories about dragons, animals, and space.',
    whereToUse: 'Use it in the library, in cozy bed reading a picture book, or looking at street signs.',
    whatIsPurpose: 'It tells that you are turning written letters into an exciting story in your head.',
    actionTypeExplanation: 'You look at words in a book and understand their secret meaning!'
  },
  '書く': {
    whyIsItThere: 'When we have an idea, a pencil helps us put it onto paper so it stays there forever!',
    whereToUse: 'Use it when writing your name, drawing a birthday card for dad, or practicing hiragana.',
    whatIsPurpose: 'It tells that your hand is moving a pencil or crayon to create letters and words.',
    actionTypeExplanation: 'You use a pencil or crayon to put words onto paper!'
  },
  '遊ぶ': {
    whyIsItThere: 'Play is the best way to learn, make friends, and have fun! This word is all about joy, games, and laughter.',
    whereToUse: 'Use it at the playground, playing with building blocks, or playing tag with your friends.',
    whatIsPurpose: 'It invites friends to join in fun games or describes having a great time.',
    actionTypeExplanation: 'You have joyful fun with friends, toys, and games!'
  },
  '走る': {
    whyIsItThere: 'Sometimes our legs have so much energy that walking is too slow! Running lets us zoom like a fast cheetah or racecar.',
    whereToUse: 'Use it on the grass at the park, during PE class, or chasing after a bouncing soccer ball.',
    whatIsPurpose: 'It tells that your feet are moving as fast as lightning!',
    actionTypeExplanation: 'You use your strong legs to move super fast across the ground!'
  },
  '歩く': {
    whyIsItThere: 'Step by step, walking helps us explore our neighborhood safely, look at pretty flowers, and enjoy the fresh air.',
    whereToUse: 'Use it when walking to the supermarket with mom, going for a stroll in the park, or walking down the hallway.',
    whatIsPurpose: 'It describes calm, steady movement with your feet.',
    actionTypeExplanation: 'You take calm, steady steps one foot in front of the other.'
  },
  '笑う': {
    whyIsItThere: 'This verb covers both smiling and laughing out loud when something is funny or joyful.',
    whereToUse: 'Use it when hearing a funny joke, watching a comedy, or talking about someone smiling.',
    whatIsPurpose: 'It expresses laughter, amusement, or a warm smile.',
    actionTypeExplanation: 'Your face lights up and you smile or laugh!'
  },
  '買う': {
    whyIsItThere: 'When we need fresh fruit, a new toy, or school crayons, we trade coins at the store to bring them home.',
    whereToUse: 'Use it at the bakery for warm bread, at the toy shop, or at the fruit market.',
    whatIsPurpose: 'It explains that you are picking something you want and paying coins for it.',
    actionTypeExplanation: 'You trade shiny coins for something you want to take home!'
  },
  '洗う': {
    whyIsItThere: 'After playing with mud or before eating food, water and bubbly soap wash away dirt to keep us healthy and fresh!',
    whereToUse: 'Use it at the sink before meals, when washing your face in the morning, or helping wash apples.',
    whatIsPurpose: 'It tells that you are using water and soap to make something sparkle clean.',
    actionTypeExplanation: 'You use water and bubbly soap to make something clean and fresh!'
  },
  '開ける': {
    whyIsItThere: 'Doors, windows, and treasure boxes are closed to keep things safe. When we want to see inside or let fresh air in, we open them!',
    whereToUse: 'Use it when opening a birthday present, opening the front door, or opening your favorite snack box.',
    whatIsPurpose: 'It tells that a barrier is being moved aside so you can peek or step inside.',
    actionTypeExplanation: 'You move something open (like a door 🚪 or a present 🎁)!'
  },
  '閉める': {
    whyIsItThere: 'When it is cold outside, or when bedtime comes, closing things keeps warmth and safety inside our room.',
    whereToUse: 'Use it when closing the refrigerator door, closing the window when it rains, or shutting your school bag.',
    whatIsPurpose: 'It tells that you are bringing parts together to seal or shut something securely.',
    actionTypeExplanation: 'You pull a door, window, or lid shut to keep things safe!'
  },
  '待つ': {
    whyIsItThere: 'Good things take a little time! Waiting teaches us patience while our turn comes or until our friend arrives.',
    whereToUse: 'Use it while waiting in line at the playground swing, waiting for the bus, or waiting for cookies to bake.',
    whatIsPurpose: 'It asks someone to stay calm and pause for just a little while.',
    actionTypeExplanation: 'You pause calmly and wait for the right moment!'
  }
};

// ---------------------------------------------------------------------------
// 2. BESPOKE PILLARS FOR COMMON KANJI (Clear Explanations for Beginners)
// ---------------------------------------------------------------------------
const KANJI_PILLARS: Record<string, Partial<LearningPillars>> = {
  '一': {
    whyIsItThere: 'Ancient people held up one finger or made a single straight scratch in the dirt to count "one" object.',
    whereToUse: 'On calendars for the 1st day of the month, on price tags, and whenever counting your very first item.',
    whatIsPurpose: 'It shows the number 1 and represents a single solid starting point.',
    puzzleParts: [
      { glyph: '一', name: 'One Line', meaning: 'A single flat horizon line', icon: '➖' }
    ],
    puzzleStory: 'A single straight stroke drawn across the page—just like one finger pointing straight!'
  },
  '二': {
    whyIsItThere: 'To count "two", ancient people drew two fingers or two flat sticks lying side by side.',
    whereToUse: 'On clocks for 2 o’clock, on coins, and when you have a pair of shoes or two hands.',
    whatIsPurpose: 'It counts two items (a pair).',
    puzzleParts: [
      { glyph: '一', name: 'Top line', meaning: 'The sky above', icon: '☁️' },
      { glyph: '一', name: 'Bottom line', meaning: 'The ground below', icon: '🌱' }
    ],
    puzzleStory: 'Two parallel lines: one representing the sky above and one representing the ground below!'
  },
  '三': {
    whyIsItThere: 'Three horizontal sticks laid together to represent three objects or three fingers.',
    whereToUse: 'On calendars, when counting 1-2-3, and in street addresses.',
    whatIsPurpose: 'It counts three items.',
    puzzleParts: [
      { glyph: '一', name: 'Sky', meaning: 'Heaven / top level', icon: '⛅' },
      { glyph: '一', name: 'People', meaning: 'Living beings in the middle', icon: '🧍' },
      { glyph: '一', name: 'Earth', meaning: 'The solid ground at the bottom', icon: '🌍' }
    ],
    puzzleStory: 'Three layers stacked together: Heaven at top, Earth at bottom, and all of us living happily in the middle!'
  },
  '四': {
    whyIsItThere: 'Ancient people drew an open window with curtains parting on both sides, letting cool air breathe into the room.',
    whereToUse: 'On clocks for 4 o’clock, counting 4 seasons (spring, summer, fall, winter), and for 4 legs on a puppy.',
    whatIsPurpose: 'It counts four items.',
    puzzleParts: [
      { glyph: '囗', name: 'Window Frame', meaning: 'A square room or window box', icon: '🪟' },
      { glyph: '八', name: 'Open Curtains', meaning: 'Curtains blowing aside in the breeze', icon: '💨' }
    ],
    puzzleStory: 'A square window box (囗) with two curtains (八) opening up to welcome fresh air: Number Four!'
  },
  '五': {
    whyIsItThere: 'Ancient people laid two flat sticks (sky and earth) and crossed two angled sticks in the middle to count five.',
    whereToUse: 'On coins (5-yen coin), counting 5 fingers on your hand, and on calendars for May (5th month).',
    whatIsPurpose: 'It represents the number 5.',
    puzzleParts: [
      { glyph: '一', name: 'Sky', meaning: 'Top horizon', icon: '☁️' },
      { glyph: '乂', name: 'Crossed Sticks', meaning: 'Connecting the world together', icon: '✨' },
      { glyph: '一', name: 'Earth', meaning: 'Bottom ground', icon: '🌱' }
    ],
    puzzleStory: 'Sky above, ground below, and crossed lines joining them together in the middle: Five!'
  },
  '六': {
    whyIsItThere: 'Ancient people drew the pointed triangular roof of a cozy wooden shelter with two supporting posts below.',
    whereToUse: 'On clocks for 6 o’clock, counting 6 crayons, and for June (6th month).',
    whatIsPurpose: 'It represents the number 6.',
    puzzleParts: [
      { glyph: '亠', name: 'Pointed Roof', meaning: 'A triangular roof cap', icon: '🏠' },
      { glyph: '八', name: 'Shelter Posts', meaning: 'Two strong wooden legs holding it up', icon: '🪵' }
    ],
    puzzleStory: 'A cozy house with a pointed roof (亠) and two sturdy legs (八) holding it high: Six!'
  },
  '七': {
    whyIsItThere: 'Ancient people made a bold horizontal cut and slashed a curved blade down across it to mean seven.',
    whereToUse: 'On calendars for July (7th month), 7 days in a week, and counting 7 rainbow colors.',
    whatIsPurpose: 'It represents the number 7.',
    puzzleParts: [
      { glyph: '一', name: 'Horizon', meaning: 'Straight horizontal line', icon: '➖' },
      { glyph: '乚', name: 'Curved Hook', meaning: 'A sweeping curved hook', icon: '🪝' }
    ],
    puzzleStory: 'A straight line with a playful sweeping curve diving down below: Seven!'
  },
  '八': {
    whyIsItThere: 'Two curved strokes that open wider and wider at the bottom, like a mountain spreading out toward prosperity.',
    whereToUse: 'For August (8th month), counting 8 octopus tentacles, and for good luck.',
    whatIsPurpose: 'It represents the number 8 and the idea of dividing or opening wide.',
    puzzleParts: [
      { glyph: '八', name: 'Spreading Slopes', meaning: 'Two slopes parting open', icon: '⛰️' }
    ],
    puzzleStory: 'Two gentle slopes opening wide toward the earth, representing good luck and number Eight!'
  },
  '九': {
    whyIsItThere: 'Ancient people drew a strong arm bending at the elbow with the fist curled, showing the highest single-digit number.',
    whereToUse: 'On calendars for September (9th month), on clocks for 9 o’clock, and counting nine stars.',
    whatIsPurpose: 'It represents the number 9.',
    puzzleParts: [
      { glyph: '丿', name: 'Curving Arm', meaning: 'Arm stretching out', icon: '💪' },
      { glyph: '乙', name: 'Curled Hand', meaning: 'Hand flexing with energy', icon: '✊' }
    ],
    puzzleStory: 'A strong arm bending into a hook with full strength: Nine!'
  },
  '十': {
    whyIsItThere: 'A horizontal stroke meets a vertical stroke at a perfect center cross, symbolizing completeness and counting all 10 fingers.',
    whereToUse: 'On calendars for October (10th month), counting to 10, and on 10-yen coins.',
    whatIsPurpose: 'It represents the number 10 and perfect completeness.',
    puzzleParts: [
      { glyph: '一', name: 'Horizontal line', meaning: 'Spreading across all directions', icon: '↔️' },
      { glyph: '丨', name: 'Vertical line', meaning: 'Standing tall and complete', icon: '↕️' }
    ],
    puzzleStory: 'A perfect cross joining north, south, east, and west: Ten complete fingers!'
  },
  '木': {
    whyIsItThere: 'Ancient people drew a picture of a lovely green tree standing tall with branches stretching up and roots digging down.',
    whereToUse: 'In nature parks, on wood furniture, and on calendars for Thursday (木曜日 / Tree Day).',
    whatIsPurpose: 'It stands for trees, forests, plants, and natural wood.',
    puzzleParts: [
      { glyph: '十', name: 'Trunk & Branches', meaning: 'The strong upright trunk and wide branches', icon: '🌿' },
      { glyph: '八', name: 'Roots', meaning: 'Roots branching deep into the dirt', icon: '🌱' }
    ],
    puzzleStory: 'Look closely at the lines: the top parts are branches reaching for the sun, and the bottom strokes are roots drinking water from the soil!'
  },
  '休': {
    whyIsItThere: 'After walking or working in the hot sunshine, a person walks over to a tall tree and leans against its trunk in the cool shade to take a break.',
    whereToUse: 'On school calendar days off, at recess time (休憩 / kyuukei), and when telling someone to rest well.',
    whatIsPurpose: 'It tells everyone it is time to take a break, relax, and regain energy.',
    puzzleParts: [
      { glyph: '亻', name: 'Person (Ninben)', meaning: 'A person standing or walking', icon: '🚶' },
      { glyph: '木', name: 'Tree (Ki)', meaning: 'A shady green tree in nature', icon: '🌳' }
    ],
    puzzleStory: 'A person (亻) leaning comfortably against the trunk of a tree (木) to rest in the cool shade! Person + Tree = Rest!'
  },
  '秋': {
    whyIsItThere: 'When autumn comes, stalks of golden grain (禾) ripen in the fields, and farmers dry them under the fiery red autumn heat (火)!',
    whereToUse: 'When talking about the fall season, seeing orange and red autumn leaves, and eating delicious harvest treats.',
    whatIsPurpose: 'It represents the harvest season of Autumn (fall), when the weather gets crisp and cool.',
    puzzleParts: [
      { glyph: '禾', name: 'Grain (Nogi)', meaning: 'Ripe cereal grain plant', icon: '🌾' },
      { glyph: '火', name: 'Fire (Hi)', meaning: 'Fiery heat & red harvest glow', icon: '🔥' }
    ],
    puzzleStory: 'Ripe golden grain (禾) and fiery red harvest heat (火) join together to represent the season of "Autumn" (秋)!'
  },
  '海': {
    whyIsItThere: 'When standing on the seashore, blue water (氵) stretches out in every (毎) direction as far as you can see! Ancient people combined water with the sign for "every" (and the mother of all waters) to name the great ocean.',
    whereToUse: 'At the beach, swimming in summer, watching waves, looking at fish and dolphins, and talking about the ocean.',
    whatIsPurpose: 'It represents the great blue sea and ocean that covers most of our planet Earth.',
    puzzleParts: [
      { glyph: '氵', name: 'Water (Sanzui)', meaning: 'Splashes of ocean waves & water drops', icon: '🌊' },
      { glyph: '毎', name: 'Every / Mother (Mai)', meaning: 'Stretching out in every direction', icon: '🌍' }
    ],
    puzzleStory: 'Water (氵) that stretches out in every (毎) direction makes the vast blue Sea (海)!'
  },
  '半': {
    whyIsItThere: 'In ancient village times, farmers shared food equally by dividing (八) an ox (牛) right down the middle into two exact equal halves.',
    whereToUse: 'When telling time (like 2:30 / 2時半), cutting an apple in half, or sharing a cookie.',
    whatIsPurpose: 'It represents "half" (1/2) or the exact middle of something.',
    puzzleParts: [
      { glyph: '八', name: 'Divide', meaning: 'Splitting into two equal pieces', icon: '✂️' },
      { glyph: '牛', name: 'Ox / Cow', meaning: 'The large working farm animal', icon: '🐂' }
    ],
    puzzleStory: 'Dividing (八) an ox (牛) down the center makes two equal halves: "Half" (半)!'
  },
  '年': {
    whyIsItThere: 'In ancient farming, grain was planted in spring and harvested in autumn. A person carrying the full harvest of golden grain on their back marked the completion of one full year!',
    whereToUse: 'For calendar years (like 2026年), school grades (1st year, 2nd year), and birthdays.',
    whatIsPurpose: 'It counts the passage of whole years.',
    puzzleParts: [
      { glyph: '禾', name: 'Grain Stalk', meaning: 'Ripe golden stalks of grain', icon: '🌾' },
      { glyph: '人', name: 'Farmer', meaning: 'A hardworking person carrying the harvest', icon: '🧍' }
    ],
    puzzleStory: 'A farmer carrying the annual golden harvest of grain: One full Year (年) has passed!'
  },
  '毎': {
    whyIsItThere: 'An ancient drawing of a loving mother wearing a traditional crested headdress, taking gentle care of her family every single day without fail.',
    whereToUse: 'In words like every day (毎日), every morning (毎朝), and every month (毎月).',
    whatIsPurpose: 'It expresses doing something "every" time or without skipping a beat.',
    puzzleParts: [
      { glyph: '𠂉', name: 'Crest / Headdress', meaning: 'A graceful mother’s headdress', icon: '👑' },
      { glyph: '母', name: 'Mother', meaning: 'A loving mother caring for her children', icon: '🤱' }
    ],
    puzzleStory: 'A mother (母) wearing a neat headdress (𠂉) who provides love and warm meals "Every" (毎) single day!'
  },
  '後': {
    whyIsItThere: 'A picture of someone taking small, steady footsteps (彳) along a path, following behind someone else who is leading the way.',
    whereToUse: 'When saying "after" (食べた後), looking behind you, or in "afternoon" (午後 / gogo).',
    whatIsPurpose: 'It shows following behind in space or coming later in time.',
    puzzleParts: [
      { glyph: '彳', name: 'Footsteps', meaning: 'Walking step by step along a path', icon: '👣' },
      { glyph: '幺', name: 'Small / Thread', meaning: 'Taking small careful steps', icon: '🧵' },
      { glyph: '夂', name: 'Following Foot', meaning: 'A foot following comfortably behind', icon: '👟' }
    ],
    puzzleStory: 'Walking step by step (彳) with small footsteps (幺) following behind (夂): "Behind / After" (後)!'
  },
  '左': {
    whyIsItThere: 'An ancient picture of a person’s left hand (𠂇) holding a carpenter’s measuring square (工) to make sure tables and walls are straight.',
    whereToUse: 'When giving directions (turn left!), raising your left hand, or looking to the left side of the street.',
    whatIsPurpose: 'It points to the left direction.',
    puzzleParts: [
      { glyph: '𠂇', name: 'Left Hand', meaning: 'Hand reaching out to hold a tool', icon: '✋' },
      { glyph: '工', name: 'Carpenter Square', meaning: 'An L-shaped measuring tool', icon: '📐' }
    ],
    puzzleStory: 'Your left hand (𠂇) holding a straight carpenter’s tool (工) to build things squarely: Left (左)!'
  },
  '右': {
    whyIsItThere: 'An ancient picture of a right hand (𠂇) bringing food up to an open mouth (口).',
    whereToUse: 'When turning right, writing with your right hand, or looking to the right.',
    whatIsPurpose: 'It points to the right direction.',
    puzzleParts: [
      { glyph: '𠂇', name: 'Right Hand', meaning: 'Hand lifting delicious food', icon: '✋' },
      { glyph: '口', name: 'Mouth', meaning: 'Open mouth ready for a tasty bite', icon: '👄' }
    ],
    puzzleStory: 'Your right hand (𠂇) bringing food to your mouth (口): Right (右)!'
  },
  '友': {
    whyIsItThere: 'Ancient people drew two right hands (又 and 又) reaching out and clasping together warmly to greet each other in kindness.',
    whereToUse: 'When talking about your best friend (友達 / tomodachi), making friends, and playing games together.',
    whatIsPurpose: 'It represents friendship, kindness, and companions.',
    puzzleParts: [
      { glyph: '𠂇', name: 'First Hand', meaning: 'Your hand reaching out in kindness', icon: '🤝' },
      { glyph: '又', name: 'Second Hand', meaning: 'Your buddy’s hand clasping yours back', icon: '✨' }
    ],
    puzzleStory: 'Two friendly hands joining together in a warm handshake: Best Friend (友)!'
  },
  '学': {
    whyIsItThere: 'Two hands passing bright sparks of knowledge (⺌) under the cozy roof of a school building (冖) to an eager young child (子) sitting below.',
    whereToUse: 'In words like school (学校), student (学生), and studying (学習).',
    whatIsPurpose: 'It represents learning, curiosity, and discovering new things.',
    puzzleParts: [
      { glyph: '⺌', name: 'Sparks of Knowledge', meaning: 'Two hands sharing bright ideas', icon: '✨' },
      { glyph: '冖', name: 'School Roof', meaning: 'A cozy building shelter', icon: '🏫' },
      { glyph: '子', name: 'Child', meaning: 'A happy child learning new wonders', icon: '🧒' }
    ],
    puzzleStory: 'Bright sparks of ideas (⺌) falling gently under the school roof (冖) into the mind of a child (子): Study & Learn (学)!'
  },
  '校': {
    whyIsItThere: 'A sturdy schoolhouse built with solid wooden timbers (木) where friendly children gather together to mingle and share (交).',
    whereToUse: 'In words like elementary school (小学校), schoolyard (校庭), and principal (校長).',
    whatIsPurpose: 'It stands for the school campus and building where children learn together.',
    puzzleParts: [
      { glyph: '木', name: 'Wood / Timber', meaning: 'Strong wooden pillars of the building', icon: '🪵' },
      { glyph: '交', name: 'Gather / Mingle', meaning: 'People meeting and making friends', icon: '🤝' }
    ],
    puzzleStory: 'A sturdy wooden building (木) where friends gather to learn and play (交): School (校)!'
  },
  '本': {
    whyIsItThere: 'Ancient people drew a tall tree (木) and placed a horizontal mark across the bottom to point right at its roots—the foundation of everything!',
    whereToUse: 'When reading a storybook, in the name of Japan (日本 / Origin of the Sun), and for bookshops.',
    whatIsPurpose: 'It stands for books, original roots, and true beginnings.',
    puzzleParts: [
      { glyph: '木', name: 'Tree', meaning: 'A living tree with trunk and branches', icon: '🌳' },
      { glyph: '一', name: 'Root Line', meaning: 'A marker pointing right at the origin roots', icon: '🌱' }
    ],
    puzzleStory: 'A tall tree (木) with a line pointing to its roots: the origin and foundation—Book / Origin (本)!'
  },
  '日': {
    whyIsItThere: 'Ancient people looked up at the daytime sky and drew a round circle with a dot inside to represent the warm, glowing sun.',
    whereToUse: 'On calendars for Sunday (日曜日 / Sun Day), on dates, and for the country of Japan (日本 / Origin of the Sun).',
    whatIsPurpose: 'It represents the sun, day, light, and each calendar day.',
    puzzleParts: [
      { glyph: '日', name: 'Sun (Hi)', meaning: 'The glowing sun in the sky', icon: '☀️' }
    ],
    puzzleStory: 'Originally drawn as a bright round sun with a sunspot in the middle, chiseled into a clean box over time!'
  },
  '月': {
    whyIsItThere: 'At night when the stars twinkle, ancient people drew the graceful curve of a crescent moon in the dark sky.',
    whereToUse: 'On calendars for Monday (月曜日 / Moon Day), for the 12 months of the year, and looking up at the night sky.',
    whatIsPurpose: 'It represents the moon in the night sky and the passage of months.',
    puzzleParts: [
      { glyph: '月', name: 'Moon (Tsuki)', meaning: 'The glowing crescent moon', icon: '🌙' }
    ],
    puzzleStory: 'A crescent moon shining softly in the starry night, showing clouds gently floating across its face!'
  },
  '明': {
    whyIsItThere: 'What are the two brightest things in our entire world? The glowing Sun during daytime and the shining Moon at night! Together, they make the world bright.',
    whereToUse: 'When a room is bright with sunshine, when someone is cheerful, and in the word "tomorrow" (明日 / Ashita - the bright next day).',
    whatIsPurpose: 'It describes bright light, clear understanding, and cheerful hope.',
    puzzleParts: [
      { glyph: '日', name: 'Sun (Hi)', meaning: 'The bright golden daytime sun', icon: '☀️' },
      { glyph: '月', name: 'Moon (Tsuki)', meaning: 'The silvery night moon', icon: '🌙' }
    ],
    puzzleStory: 'When the Sun (日) and Moon (月) unite their light, darkness disappears and everything becomes crystal bright and clear! Sun + Moon = Bright!'
  },
  '山': {
    whyIsItThere: 'Ancient travelers looked at the horizon and saw three majestic mountain peaks rising into the clouds, so they drew three rocky points!',
    whereToUse: 'In geography books, on maps, and in famous names like Mount Fuji (富士山 / Fujisan).',
    whatIsPurpose: 'It represents mountains, hills, and high nature peaks.',
    puzzleParts: [
      { glyph: '山', name: 'Mountain', meaning: 'Three rocky mountain peaks', icon: '⛰️' }
    ],
    puzzleStory: 'The tall center line is the highest mountain peak, and the two side strokes are the flanking hills on either side!'
  },
  '川': {
    whyIsItThere: 'Ancient people watched blue water ripple and stream between riverbanks, drawing three wavy flowing lines.',
    whereToUse: 'In nature, on maps, and in Japanese family names (like Nakagawa or Kawamura).',
    whatIsPurpose: 'It represents rivers, fresh water streams, and flowing currents.',
    puzzleParts: [
      { glyph: '川', name: 'River', meaning: 'Water flowing between two banks', icon: '🌊' }
    ],
    puzzleStory: 'Three lines depicting fresh water streaming smoothly between two grassy riverbanks!'
  },
  '人': {
    whyIsItThere: 'A picture of a human being standing proudly on two strong legs, ready to walk forward into the world.',
    whereToUse: 'Everywhere! Counting people (hitori, futari), naming nationalities (Nihon-jin), and describing friends.',
    whatIsPurpose: 'It represents humans, people, and kindness.',
    puzzleParts: [
      { glyph: '人', name: 'Person', meaning: 'A human walking on two legs', icon: '🧍' }
    ],
    puzzleStory: 'Two simple strokes that lean against each other for balance—just like people help each other in life!'
  },
  '水': {
    whyIsItThere: 'A drawing of a center jet of cool water splashing out with little droplets flying on both sides!',
    whereToUse: 'At water fountains, on drinking bottles, and on calendars for Wednesday (水曜日 / Water Day).',
    whatIsPurpose: 'It represents clean drinking water, splashes, and rain.',
    puzzleParts: [
      { glyph: '水', name: 'Water', meaning: 'Splashing liquid water', icon: '💧' }
    ],
    puzzleStory: 'A main stream of water shooting straight down, with two cheerful drops of splash bouncing to the left and right!'
  },
  '火': {
    whyIsItThere: 'Ancient campfires had dancing flames leaping into the air with sparks jumping off the wood!',
    whereToUse: 'On calendars for Tuesday (火曜日 / Fire Day), on fire safety signs, and for hot campfires.',
    whatIsPurpose: 'It represents warm fire, bright flames, and energy.',
    puzzleParts: [
      { glyph: '火', name: 'Fire', meaning: 'Flickering flames and sparks', icon: '🔥' }
    ],
    puzzleStory: 'A crackling campfire with two little sparks jumping off to the sides while the main flame stretches high!'
  },
  '土': {
    whyIsItThere: 'A drawing of a small green sprout popping up from the rich brown soil of the earth.',
    whereToUse: 'On calendars for Saturday (土曜日 / Earth Day), gardening in dirt, and in land plots.',
    whatIsPurpose: 'It stands for soil, earth, dirt, and ground.',
    puzzleParts: [
      { glyph: '十', name: 'Sprout', meaning: 'A seedling standing upright', icon: '🌱' },
      { glyph: '一', name: 'Soil', meaning: 'The fertile ground below', icon: '🌍' }
    ],
    puzzleStory: 'A little plant sprouting tall out of the solid earth: Soil / Earth (土)!'
  },
  '金': {
    whyIsItThere: 'Ancient prospectors mined shiny golden nuggets hidden deep under the soil and mountain rocks.',
    whereToUse: 'On calendars for Friday (金曜日 / Gold Day), for money (お金 / o-kane), and gold medals.',
    whatIsPurpose: 'It stands for gold, shiny metal, and money.',
    puzzleParts: [
      { glyph: '人', name: 'Mountain Mine', meaning: 'A peaked mine covering the treasures', icon: '⛏️' },
      { glyph: '王', name: 'Precious King', meaning: 'Treasures worthy of a king', icon: '👑' },
      { glyph: '八', name: 'Golden Nuggets', meaning: 'Two shining nuggets glowing in the dirt', icon: '✨' }
    ],
    puzzleStory: 'Precious gold nuggets glowing deep inside a mountain mine: Gold / Money (金)!'
  },
  '雨': {
    whyIsItThere: 'Ancient people looked up at the grey sky and saw heavy storm clouds dripping fresh water drops down upon the flowers.',
    whereToUse: 'On rainy days, on weather reports, and looking out the window with your umbrella.',
    whatIsPurpose: 'It represents rain, droplets, and storm clouds.',
    puzzleParts: [
      { glyph: '一', name: 'Sky', meaning: 'The high ceiling of the atmosphere', icon: '☁️' },
      { glyph: '巾', name: 'Cloud Cover', meaning: 'Thick storm clouds gathering', icon: '🌧️' },
      { glyph: '丶', name: 'Raindrops', meaning: 'Four clean raindrops falling down', icon: '💧' }
    ],
    puzzleStory: 'A stormy sky with clouds pouring four clear drops of fresh rainwater: Rain (雨)!'
  },
  '子': {
    whyIsItThere: 'A sweet drawing of a baby wrapped cozily in swaddling clothes with two tiny arms waving hello in excitement!',
    whereToUse: 'When talking about children (子供 / kodomo), puppies, kittens, and happy students.',
    whatIsPurpose: 'It stands for children, babies, and offspring.',
    puzzleParts: [
      { glyph: '子', name: 'Baby Swaddle', meaning: 'A baby smiling with open arms', icon: '👶' }
    ],
    puzzleStory: 'A round baby head, two outstretched arms, and swaddled legs waving with pure joy: Child (子)!'
  },
  '女': {
    whyIsItThere: 'An ancient drawing of a graceful woman sitting peacefully with her arms folded gently across her lap.',
    whereToUse: 'In words like girl (女の子), mother (お母さん), and women.',
    whatIsPurpose: 'It stands for female, woman, and gentle grace.',
    puzzleParts: [
      { glyph: '女', name: 'Graceful Pose', meaning: 'A woman kneeling peacefully with folded hands', icon: '👩' }
    ],
    puzzleStory: 'A graceful silhouette kneeling peacefully with hands crossed in gentle elegance: Woman (女)!'
  },
  '男': {
    whyIsItThere: 'In ancient villages, strong people worked hard in the rice field (田) putting their physical muscle power (力) into growing food.',
    whereToUse: 'In words like boy (男の子), father (お父さん), and men.',
    whatIsPurpose: 'It stands for male, boy, and man.',
    puzzleParts: [
      { glyph: '田', name: 'Rice Field', meaning: 'The family farmland', icon: '🌾' },
      { glyph: '力', name: 'Muscle Power', meaning: 'Strong arms working hard', icon: '💪' }
    ],
    puzzleStory: 'Putting strong muscle power (力) into farming the green rice fields (田): Man / Boy (男)!'
  },
  '好': {
    whyIsItThere: 'What is the warmest, most loving sight in the whole world? A smiling mother (女) holding her happy child (子) in a warm hug!',
    whereToUse: 'When saying "I like you!" (好き / suki), talking about your favorite toy, or enjoying good food.',
    whatIsPurpose: 'It expresses fondness, love, and liking something very much.',
    puzzleParts: [
      { glyph: '女', name: 'Mother / Woman', meaning: 'A loving mother', icon: '👩' },
      { glyph: '子', name: 'Child', meaning: 'Her happy baby', icon: '👶' }
    ],
    puzzleStory: 'A mother (女) embracing her beloved child (子)—the purest feeling of love: "To Like / Fond" (好)!'
  },
  '目': {
    whyIsItThere: 'Ancient people drew an open eye with two iris lines in the center, showing the wonderful tool that lets us see color and light.',
    whereToUse: 'For your eyes, looking at eye doctors, in words like "objective" or "first" (1番目).',
    whatIsPurpose: 'It represents the human eye, sight, and looking.',
    puzzleParts: [
      { glyph: '目', name: 'Open Eye', meaning: 'Eye socket with iris and pupil', icon: '👁️' }
    ],
    puzzleStory: 'A wide open eye with two pupils observing the colorful world around us: Eye (目)!'
  },
  '耳': {
    whyIsItThere: 'A picture of the outer curve and delicate folds of a human ear catching quiet whispers and loud laughter.',
    whereToUse: 'For your ears, listening to music, and whispering secrets.',
    whatIsPurpose: 'It represents ears and hearing.',
    puzzleParts: [
      { glyph: '耳', name: 'Listening Ear', meaning: 'Curving ear rim and earlobe', icon: '👂' }
    ],
    puzzleStory: 'The curvy outer rim and folds of a human ear tuned in to hear birds and music: Ear (耳)!'
  },
  '口': {
    whyIsItThere: 'A simple, cheerful drawing of an open mouth ready to speak friendly words, sing songs, or bite into a tasty snack.',
    whereToUse: 'For mouth, doorways/exits (出口 / deguchi), and counting mouthfuls.',
    whatIsPurpose: 'It represents an open mouth, speech, and openings.',
    puzzleParts: [
      { glyph: '口', name: 'Open Mouth', meaning: 'A square open mouth or doorway', icon: '👄' }
    ],
    puzzleStory: 'A square open mouth representing speech, eating, or an entrance: Mouth (口)!'
  },
  '手': {
    whyIsItThere: 'A drawing of a palm with five outstretched fingers ready to wave, hold hands, or draw a picture.',
    whereToUse: 'For your hands, playing hand games (jankenpon), and in words like letter (手紙 / tegami).',
    whatIsPurpose: 'It represents human hands and dexterity.',
    puzzleParts: [
      { glyph: '手', name: 'Open Palm', meaning: 'Palm and five outstretched fingers', icon: '🖐️' }
    ],
    puzzleStory: 'Five fingers outstretched from a strong palm ready to give a high five: Hand (手)!'
  },
  '足': {
    whyIsItThere: 'A picture of a knee, leg, and foot stepping firmly onto the solid ground ready to kick a soccer ball or run fast.',
    whereToUse: 'For your feet and legs, in words like soccer (フットボール), and when saying something is "enough" (足りる).',
    whatIsPurpose: 'It represents feet, legs, and standing securely.',
    puzzleParts: [
      { glyph: '口', name: 'Knee joint', meaning: 'The upper leg and knee', icon: '🦵' },
      { glyph: '止', name: 'Footprint', meaning: 'A foot resting firmly on the ground', icon: '🦶' }
    ],
    puzzleStory: 'A strong leg stepping down with toes planted firmly on the path: Foot / Leg (足)!'
  },
  '上': {
    whyIsItThere: 'Ancient people drew a flat baseline for the ground, and drew a marker pointing straight up into the sky.',
    whereToUse: 'When looking up at the ceiling, climbing upstairs, and in words like superior (上手 / jouzu).',
    whatIsPurpose: 'It points to the upward direction or higher position.',
    puzzleParts: [
      { glyph: '一', name: 'Baseline', meaning: 'The ground level', icon: '➖' },
      { glyph: '卜', name: 'Upward Marker', meaning: 'Pointing straight up into the air', icon: '⬆️' }
    ],
    puzzleStory: 'Standing on the floor line and pointing your finger straight up into the clouds: Up / Above (上)!'
  },
  '下': {
    whyIsItThere: 'Ancient people drew a flat ceiling line, and placed a marker pointing down toward the ground below.',
    whereToUse: 'When looking under the bed, going downstairs, or in words like below (地下 / underground).',
    whatIsPurpose: 'It points to the downward direction or lower position.',
    puzzleParts: [
      { glyph: '一', name: 'Ceiling Line', meaning: 'The top level', icon: '➖' },
      { glyph: '卜', name: 'Downward Marker', meaning: 'Pointing down toward the floor', icon: '⬇️' }
    ],
    puzzleStory: 'Starting from the top ceiling line and pointing straight down to the carpet: Down / Below (下)!'
  },
  '中': {
    whyIsItThere: 'Ancient archers drew a target box and an arrow shooting straight through the exact center bullseye!',
    whereToUse: 'For middle school (中学校), during the day (一日中), and inside a box.',
    whatIsPurpose: 'It represents the exact middle, inside, or center.',
    puzzleParts: [
      { glyph: '口', name: 'Target Box', meaning: 'The target area', icon: '🎯' },
      { glyph: '丨', name: 'Arrow Shaft', meaning: 'An arrow piercing straight through the center', icon: '🏹' }
    ],
    puzzleStory: 'An arrow shooting straight through the exact center of a target box: Middle / Center (中)!'
  },
  '大': {
    whyIsItThere: 'A happy person standing tall with both arms and both legs stretched out as wide as possible to show how HUGE something is!',
    whereToUse: 'For big dogs, university (大学), and giant slices of pizza (大盛 / oomori).',
    whatIsPurpose: 'It represents big, grand, and enormous size.',
    puzzleParts: [
      { glyph: '大', name: 'Stretched Arms & Legs', meaning: 'A person stretching wide', icon: '🙆' }
    ],
    puzzleStory: 'A person stretching out arms and legs as wide as the sky to say: "It’s this BIG!" (大)!'
  },
  '小': {
    whyIsItThere: 'Ancient people drew three tiny little specks or a tiny sprout dividing into miniature drops to show something small and cute.',
    whereToUse: 'For small puppies, elementary school (小学校), and little baby spoons.',
    whatIsPurpose: 'It represents small, tiny, and cute things.',
    puzzleParts: [
      { glyph: '亅', name: 'Center Sprout', meaning: 'A tiny vertical stem', icon: '🌱' },
      { glyph: '八', name: 'Tiny Droplets', meaning: 'Two little specks on the side', icon: '✨' }
    ],
    puzzleStory: 'A tiny little center stem with two miniature specks dancing beside it: Small / Little (小)!'
  },
  '車': {
    whyIsItThere: 'Ancient people looked down from above at a two-wheeled cart: two round wheels on the sides, an axle in the middle, and a seat for travelers.',
    whereToUse: 'For cars (車 / kuruma), trains (電車 / densha), and bicycles (自転車).',
    whatIsPurpose: 'It represents cars, carts, wheels, and vehicles.',
    puzzleParts: [
      { glyph: '車', name: 'Two-Wheeled Cart', meaning: 'Cart with wheels and axle seen from above', icon: '🚗' }
    ],
    puzzleStory: 'Two wheels on the sides, a sturdy axle through the middle, and a cozy seat for travelers: Car (車)!'
  },
  '花': {
    whyIsItThere: 'A little green plant (艹) that magically transforms and changes (化) into a colorful, sweet-smelling blossom in the spring sunshine!',
    whereToUse: 'In gardens, for flower viewing (花見 / hanami), and fireworks (花火 / fire flowers).',
    whatIsPurpose: 'It stands for flowers and colorful blooms in nature.',
    puzzleParts: [
      { glyph: '艹', name: 'Grass / Plant', meaning: 'Green stem and leaves in the garden', icon: '🌿' },
      { glyph: '化', name: 'Magical Change', meaning: 'Transforming into something gorgeous', icon: '✨' }
    ],
    puzzleStory: 'A green garden plant (艹) that transforms (化) into a sweet-smelling, colorful bloom: Flower (花)!'
  },
  '魚': {
    whyIsItThere: 'A picture of a swimming fish: a pointed snout at the top, a scaly body in the middle, and a tail fin splashing in the water below!',
    whereToUse: 'At the aquarium, on sushi menus, and watching goldfish swim in a pond.',
    whatIsPurpose: 'It represents fish and swimming sea creatures.',
    puzzleParts: [
      { glyph: '⺈', name: 'Fish Snout', meaning: 'Pointed nose cutting through water', icon: '🐟' },
      { glyph: '田', name: 'Scaly Body', meaning: 'Shiny scales along the belly', icon: '✨' },
      { glyph: '灬', name: 'Tail Fins', meaning: 'Tail fin swishing water to swim fast', icon: '🌊' }
    ],
    puzzleStory: 'A pointed nose (⺈), shiny scaly body (田), and four splashing tail fins (灬) swimming in the cool stream: Fish (魚)!'
  },
  '鳥': {
    whyIsItThere: 'A drawing of a sweet little bird perching on a branch: a head with a bright eye, layered feathers, and little claws clutching the wood.',
    whereToUse: 'Watching birds at the park, eating grilled chicken (焼き鳥), and hearing morning chirping.',
    whatIsPurpose: 'It represents birds, feathers, and flying friends.',
    puzzleParts: [
      { glyph: '白', name: 'Bird Head & Eye', meaning: 'Head with a shiny dot for the eye', icon: '👁️' },
      { glyph: '鳥', name: 'Wings & Tail', meaning: 'Wings folded and tail feathers spreading', icon: '🪶' }
    ],
    puzzleStory: 'A little head with a bright eye, soft folded wings, and claws gripping a leafy tree branch: Bird (鳥)!'
  },
  '犬': {
    whyIsItThere: 'A big strong dog standing proudly on all four legs, with a perky little dot representing a wagging ear or energetic tail!',
    whereToUse: 'For pet puppies, playing fetch at the park, and walking your dog.',
    whatIsPurpose: 'It represents dogs, puppies, and loyal pets.',
    puzzleParts: [
      { glyph: '大', name: 'Four-Legged Body', meaning: 'A dog standing tall on strong legs', icon: '🐕' },
      { glyph: '丶', name: 'Perky Ear Dot', meaning: 'A perky ear listening for treats', icon: '🦴' }
    ],
    puzzleStory: 'A big happy dog standing on four legs with an ear dot (丶) perked up to hear footsteps: Dog (犬)!'
  },
  '食': {
    whyIsItThere: 'Ancient people drew a picture of a covered bowl filled with warm, delicious food and a lid on top to keep it tasty.',
    whereToUse: 'On restaurant menus, cafeteria signs, and in words like meal (食事) and eat (食べる).',
    whatIsPurpose: 'It stands for food, meals, eating, and nourishment.',
    puzzleParts: [
      { glyph: '人', name: 'Lid / Roof', meaning: 'A triangular lid covering the bowl', icon: '🥣' },
      { glyph: '艮', name: 'Food Vessel', meaning: 'The bowl holding the delicious meal', icon: '🍚' }
    ],
    puzzleStory: 'A special dining bowl with a pointed lid on top, keeping a delicious meal hot and ready to enjoy: Food / Meal (食)!'
  }
};

// ---------------------------------------------------------------------------
// 3. UNIVERSAL KID-FRIENDLY PILLARS GENERATOR FOR VERBS
// ---------------------------------------------------------------------------
export function getKidFriendlyVerbPillars(verb: {
  kanji: string;
  reading: string;
  meaning: string;
  group?: string;
  transitivity?: string;
}): LearningPillars {
  const bespoke = VERB_PILLARS[verb.kanji];
  const cleanMeaning = verb.meaning.replace(/^to\s+/i, '').split('/')[0].trim();
  const isTrans = verb.transitivity?.includes('Transitive');

  const actionExplanation = isTrans
    ? `You do this action to something! (Like when you ${cleanMeaning} a specific thing).`
    : `This happens on its own! (An action or state that happens naturally).`;

  if (bespoke) {
    return {
      whyIsItThere: bespoke.whyIsItThere || `We use this word so we can talk about doing the action of "${cleanMeaning}".`,
      whereToUse: bespoke.whereToUse || `Use this in daily life whenever you want to say you ${cleanMeaning} or ask someone about it.`,
      whatIsPurpose: bespoke.whatIsPurpose || `It tells someone what action is taking place right now.`,
      simpleExplanation: `This word means to ${cleanMeaning}. It is an action word!`,
      actionTypeExplanation: bespoke.actionTypeExplanation || actionExplanation
    };
  }

  return {
    whyIsItThere: `People created this word so they could share the action of "${cleanMeaning}" with family and friends.`,
    whereToUse: `Use this word in everyday conversations whenever you are doing this, seeing it, or talking about plans.`,
    whatIsPurpose: `It tells others what action is happening, who is doing it, and when.`,
    simpleExplanation: `An action word that means: to ${cleanMeaning}.`,
    actionTypeExplanation: actionExplanation
  };
}

// ---------------------------------------------------------------------------
// 4. RADICAL NAME TO AUTHENTIC JAPANESE GLYPH MAPPING (214 Radicals & Components)
// ---------------------------------------------------------------------------
export const RADICAL_GLYPH_MAP: Record<string, string> = {
  // Common Nature & Elements
  'grain': '禾', 'fire': '火', 'water': '水', 'tsunami': '氵', 'tree': '木', 'wood': '木',
  'forest': '森', 'ground': '一', 'earth': '土', 'dirt': '土', 'sun': '日', 'day': '日',
  'moon': '月', 'month': '月', 'gold': '金', 'metal': '金', 'stone': '石', 'rock': '石',
  'mountain': '山', 'river': '川', 'rain': '雨', 'ice': '冫', 'frostbite': '冫', 'rice': '米',
  'rice paddy': '田', 'field': '田', 'grass': '艹', 'flowers': '艹', 'flower': '花',
  'bamboo': '⺮', 'cloud': '云', 'wind': '風', 'sky': '空', 'fountain': '泉', 'spring': '泉',
  'dawn': '旦', 'evening': '夕', 'night': '夜', 'winter': '夂', 'summer': '夏',
  'autumn': '秋', 'cliff': '厂', 'tent': '厂', 'cave': '穴', 'hole': '穴', 'window': '穴',
  'wave': '波', 'valley': '谷', 'landslide': '厂', 'flame': '炎', 'spark': '丶',

  // Living Creatures & Animals
  'person': '人', 'leader': '亻', 'man': '男', 'woman': '女', 'child': '子', 'father': '父',
  'mother': '母', 'mama': '毋', 'parent': '親', 'dog': '犬', 'puppy': '犭', 'animal': '犭',
  'cat': '猫', 'cow': '牛', 'ox': '牛', 'horse': '馬', 'fish': '魚', 'bird': '鳥',
  'turkey': '隹', 'small bird': '隹', 'insect': '虫', 'worm': '虫', 'bug': '虫',
  'shellfish': '貝', 'clam': '貝', 'pig': '豕', 'sheep': '羊', 'triceratops': '羊',
  'tiger': '虍', 'bear': '㠯', 'lion': '豸', 'alligator': '也', 'snake': '巳', 'feathers': '羽',
  'wing': '羽', 'horns': '丷', 'horn': '角', 'mustache': '彡', 'hair': '彡', 'tooth': '歯',
  'teeth': '歯', 'blood': '血', 'skin': '皮', 'face': '面', 'ego': '己', 'oneself': '自',
  'self': '己', 'fang': '牙',

  // Body Parts
  'mouth': '口', 'lip ring': '口', 'eye': '目', 'ear': '耳', 'nose': '鼻', 'tongue': '舌',
  'hand': '手', 'fingers': '扌', 'foot': '足', 'legs': '儿', 'leg': '儿', 'toe': '止',
  'toes': '止', 'head': '首', 'forehead': '頁', 'neck': '首', 'heart': '心', 'feeling': '忄',
  'meat': '肉', 'body': '身', 'bone': '骨',

  // Tools, Objects & Structures
  'roof': '宀', 'canopy': '广', 'house': '家', 'building': '舍', 'gate': '門', 'door': '戸',
  'box': '匚', 'coffin': '匚', 'cage': '冊', 'car': '車', 'vehicle': '車', 'boat': '舟',
  'ship': '舟', 'sword': '刀', 'knife': '刂', 'blade': '刃', 'axe': '斤', 'arrow': '矢',
  'bow': '弓', 'gun': '𠂉', 'dynamite': '匕', 'viking': '匕', 'spoon': '匕', 'spear': '矛',
  'shield': '干', 'needle': '十', 'brush': '聿', 'book': '本', 'thread': '糸', 'silk': '糸',
  'hat': '亠', 'top hat': '亠', 'lid': '亠', 'towel': '巾', 'umbrella': '傘', 'table': '几',
  'stool': '几', 'chair': '几', 'plate': '皿', 'dish': '皿', 'ladle': '斗', 'drum': '鼓',
  'stamp': '卩', 'lantern': '肖', 'package': '勹', 'wrap': '勹', 'net': '罒', 'drop': '丶',
  'slide': '丿', 'stick': '丨', 'hook': '亅', 'bar': '戋', 'cross': '十', 'road': '辶',
  'scooter': '辶', 'movement': '辶', 'walk': '彳', 'loiter': '彳', 'street': '行', 'go': '行',
  'stop': '止', 'run': '走', 'cleat': '夂', 'jackhammer': '刂', 'saw': '刀', 'rake': '爪',
  'scarecrow': '禾', 'weapon': '戈', 'alcohol': '酉', 'sake': '酉', 'beans': '豆', 'tofu': '豆',
  'geoduck': '匀', 'suit': '貝', 'blackjack': '廿', 'death star': '鹵', 'barracks': '广',
  'clothes': '衣', 'dress': '衤', 'bathtub': '皿', 'cactus': '木', 'cape': '巾',

  // Society, Concepts & Numbers
  'king': '王', 'samurai': '士', 'master': '主', 'teacher': '師', 'pope': '㠯', 'priest': '僧',
  'angel': '示', 'spirit': '気', 'energy': '気', 'power': '力', 'temple': '寺', 'city': '阝',
  'village': '里', 'town': '町', 'say': '言', 'word': '言', 'talk': '話', 'see': '見',
  'eat': '食', 'food': '食', 'sick': '疒', 'sickness': '疒', 'life': '生', 'death': '歹',
  'old': '古', 'young': '若', 'new': '新', 'enter': '入', 'exit': '出', 'stand': '立',
  'correct': '正', 'direction': '方', 'color': '色', 'sound': '音', 'music': '音',
  'fortune': '卜', 'ceremony': '弋', 'task': '務', 'construction': '工', 'history': '史',
  'products': '品', 'treasure': '貝', 'money': '金', 'center': '央', 'middle': '中',
  'now': '今', 'time': '時', 'long ago': '昔', 'big': '大', 'small': '小', 'white': '白',
  'black': '黒', 'red': '赤', 'blue': '青', 'yellow': '黄', 'one': '一', 'two': '二',
  'three': '三', 'four': '四', 'five': '五', 'six': '六', 'seven': '七', 'eight': '八',
  'nine': '九', 'ten': '十', 'thousand': '千', 'fins': '八', 'dry': '干', 'not': '不',
  'lack': '欠', 'wolverine': '彑', 'world': '世', 'writing': '文', 'yakuza': '勹',
  'yoga': '乙', 'heaven': '天', 'west': '西', 'flag': '方', 'poop': '尸',

  // Extended Components
  'helicopter': '覀', 'together': '共', 'greenhouse': '莫', 'compare': '比',
  'branch': '支', 'few': '少', 'guard': '兌', 'surplus': '余', 'crab': '其',
  'trash': '㐬', 'pool': '勺', 'bundle': '束', 'fruit': '果', 'clown': '咅',
  'mole': '至', 'circle': '丸', 'sweet': '甘', 'comb': '叚', 'coat rack': '疋',
  'spicy': '辛', 'tombstone': '圣', 'stairs': '乃', 'mona lisa': '兼',
  'charcoal': '尞', 'same': '同', 'anti': '反', 'become': '成', 'sock': '享',
  'simple': '単', 'public': '公', 'morning': '龺', 'slice': '亥', 'nurse': '襄',
  'righteousness': '義', 'mix': '交', 'football': '爰', 'specialty': '専',
  'district': '区', 'syrup': '喿', 'certain': '必', 'simultaneous': '斉',
  'hundred': '百', 'hill': '岡', 'mysterious': '玄', 'every': '毎', 'bookshelf': '冊',
  'splinter': '禺', 'explosion': '聶', 'mohawk': '啇', 'lineage': '系',
  'lifeguard': '冓', 'fix': '直', 'spider': '夋', 'treasure chest': '凶',
  'humble': '申', 'womb': '坴', 'prison': '冂', 'turtle shell': '甲',
  'allocate': '充', 'hills': '之', 'number': '番', 'commander': '将',
  'hot pepper': '辟', 'cottage': '舎', 'catapult': '呉', 'crab trap': '甚',
  'eternity': '永', 'right': '若', 'creeper': '厾', 'festival': '祭',
  'oversee': '監', 'poem': '敬', 'blame': '責', 'attach': '付', 'plow': '耒',
  'signpost': '夆', 'angle': '角', 'change': '化', 'bed': '巴', 'bully': '鬲',
  'fur': '毛', 'bright': '明', 'chapter': '章', 'doubt': '疑', 'flood': '巛',
  'guy': '郷', 'former': '舀', 'business': '業', 'dragon': '竜', 'sickle': '釆',
  'turtle': '亀', 'times': '稟', 'line up': '並', 'conflict': '争', 'buddy': '君',
  'announce': '告', 'rocket': '离', 'boot': '菫', 'spikes': '业',
  'storehouse': '蔵', 'dollar': '弗', 'boil': '灬', 'clan': '氏', 'nothing': '無',
  'pirate': '冗', 'friend': '友', 'height': '丈', 'below': '下', 'shop': '屋',
  'south': '南', 'courage': '勇', 'cheap': '安', 'preserve': '保', 'convex': '凸',
  'scroll': '巻', 'belt': '帯', 'name': '名', 'sunlight': '光', 'prefecture': '県',
  'lovely': '麗', 'control': '制', 'concave': '凹', 'protect': '守', 'prize': '賞',
  'circumference': '周', 'form': '容', 'substitute': '代', 'stomach': '胃',
  'beforehand': '予', 'coral': '丞', 'claw': '爪', 'skewer': '串', 'guest': '客',
  'farming': '農', 'root': '艮', 'psychopath': '鬯', 'shuriken': '互',
  'north': '北', 'fly': '飛', 'both': '両', 'previous': '先', 'comfort': '楽'
};

export function resolveRadicalGlyph(
  radicalVal: string | undefined,
  name: string | undefined,
  meaning: string | undefined,
  fallbackLiteral: string
): string {
  // If radicalVal is already a Japanese character (not a single ASCII letter)
  if (radicalVal && radicalVal.trim().length > 0 && !/^[A-Za-z0-9]$/.test(radicalVal.trim())) {
    return radicalVal.trim();
  }

  // 1. Direct name lookup
  if (name) {
    const key = name.toLowerCase().trim();
    if (RADICAL_GLYPH_MAP[key]) return RADICAL_GLYPH_MAP[key];
  }

  // 2. Direct meaning lookup
  if (meaning) {
    const key = meaning.toLowerCase().trim();
    if (RADICAL_GLYPH_MAP[key]) return RADICAL_GLYPH_MAP[key];

    // Try first token if meaning contains comma or slashes (e.g. "grain, cereal plant")
    const firstPart = meaning.toLowerCase().split(/[,;\/]+/)[0]?.trim();
    if (firstPart && RADICAL_GLYPH_MAP[firstPart]) return RADICAL_GLYPH_MAP[firstPart];
  }

  // Fallback
  return fallbackLiteral;
}

// ---------------------------------------------------------------------------
// 5. KID-FRIENDLY RADICAL NAME CLEANER
// Replaces wacky adult meme mnemonics like "Gun", "Poop", "Tsunami" with real meanings
// ---------------------------------------------------------------------------
export function sanitizeRadicalName(rawName: string | undefined, glyph: string): { name: string; meaning: string } {
  const norm = (rawName || '').toLowerCase().trim();
  const cleanMap: Record<string, { name: string; meaning: string }> = {
    'tsunami': { name: 'Water (Sanzui)', meaning: 'Splashes of ocean waves & water' },
    'gun': { name: 'Top Crest', meaning: 'Top stroke / headdress crest' },
    'poop': { name: 'Shelter / Banner', meaning: 'Shelter roof / flowing banner' },
    'narwhal': { name: 'Reaching Hand', meaning: 'Hand reaching forward' },
    'triceratops': { name: 'Sheep Horns', meaning: 'Gentle curving horns of a lamb' },
    'alligator': { name: 'Earth Basin', meaning: 'Natural basin holding water & soil' },
    'viking': { name: 'Sparks of Light', meaning: 'Sparks of wisdom & crown of light' },
    'dynamite': { name: 'Little Spoon', meaning: 'Small ladle / curved spoon' },
    'yakuza': { name: 'Wrap / Frame', meaning: 'Protective border enclosing things' },
    'beggar': { name: 'Skillful Bend', meaning: 'Curving hand stroke / granting sign' },
    'drunkard': { name: 'Halberd / Shield', meaning: 'Spear / protective tool' },
    'coffin': { name: 'Storage Box', meaning: 'Sturdy wooden box / chest' },
    'cage': { name: 'Bamboo Scrolls', meaning: 'Bookshelf of bound bamboo scrolls' },
    'zombie': { name: 'Bare Bone', meaning: 'Ancient bone / origin stroke' },
    'blackjack': { name: 'Two Hands', meaning: 'Two hands offering something / twenty' },
    'death star': { name: 'Salt Crystal', meaning: 'Precious crystal of rock salt' },
    'barracks': { name: 'Lean-to Shelter', meaning: 'Protective roof shelter' },
    'pope': { name: 'Plow / Shuttle', meaning: 'Ancient farming tool / shuttle' },
    'wolverine': { name: 'Hand / Broom', meaning: 'Hand sweeping or holding a tool' },
    'geoduck': { name: 'Even Measure', meaning: 'Balanced scoop / wrapping shape' },
    'suit': { name: 'Treasure Shell', meaning: 'Precious shiny sea shell / coin' },
    'window': { name: 'Window Opening', meaning: 'Cozy opening letting light in' },
    'cleat': { name: 'Following Feet', meaning: 'Steps walking forward' },
    'jackhammer': { name: 'Crafting Knife', meaning: 'Sharp chisel or knife tool' },
    'helicopter': { name: 'Bird Crest', meaning: 'High resting wings / headdress' },
    'greenhouse': { name: 'Sunlit Canopy', meaning: 'Grand covering roof' },
    'trash': { name: 'Water Stream', meaning: 'Flowing current of water' },
    'pool': { name: 'Water Scoop', meaning: 'Ladle dipping into clear water' },
    'clown': { name: 'Spoken Sound', meaning: 'Vessel making clear notes' },
    'mole': { name: 'Arrival Mark', meaning: 'Stepping onto solid ground' },
    'comb': { name: 'Smooth Frame', meaning: 'Neat comb or carving tool' },
    'coat rack': { name: 'Walking Measure', meaning: 'Steady walking footsteps' },
    'tombstone': { name: 'Solid Pillar', meaning: 'Upright stone pillar' },
    'stairs': { name: 'Rising Steps', meaning: 'Ascending staircase steps' },
    'mona lisa': { name: 'Holding Hands', meaning: 'Two hands working together' },
    'charcoal': { name: 'Warm Glow', meaning: 'Deep warm embers and heat' },
    'sock': { name: 'Warm Hearth', meaning: 'Comfortable shelter & hearth' },
    'football': { name: 'Gentle Clasp', meaning: 'Hands clasping together gently' },
    'syrup': { name: 'Sweet Droplets', meaning: 'Sweet syrup dripping from fruit' },
    'splinter': { name: 'Corner Angle', meaning: 'Neat corner joint' },
    'explosion': { name: 'Triple Harmony', meaning: 'Three parts joining together' },
    'mohawk': { name: 'High Crest', meaning: 'Pointed decorative crown' },
    'lifeguard': { name: 'Strong Timber', meaning: 'Timber frame of a tall hall' },
    'spider': { name: 'Swift Paws', meaning: 'Quick paws dancing lightly' },
    'treasure chest': { name: 'Deep Container', meaning: 'Protective hollow keeping things safe' },
    'turtle shell': { name: 'Protective Armor', meaning: 'Strong shield protecting life' },
    'hot pepper': { name: 'Wall Gate', meaning: 'Sturdy palace perimeter wall' },
    'catapult': { name: 'Spoken Song', meaning: 'Clear voice singing words' },
    'crab trap': { name: 'Deep Vessel', meaning: 'Large round clay container' },
    'creeper': { name: 'Winding Vine', meaning: 'Graceful vine wrapping around' },
    'boot': { name: 'Clay Jar', meaning: 'Clay pot holding seeds' },
    'dollar': { name: 'Tied Bundle', meaning: 'Rope binding wooden poles' },
    'pirate': { name: 'Open Crown', meaning: 'Wide hat protecting from sun' },
    'shuriken': { name: 'Interlocking Joint', meaning: 'Two pieces sliding together perfectly' },
    'psychopath': { name: 'Herbal Incense', meaning: 'Fragrant herbs brewing in a pot' }
  };

  if (cleanMap[norm]) {
    return cleanMap[norm];
  }

  const formatted = rawName ? rawName.charAt(0).toUpperCase() + rawName.slice(1) : 'Component';
  return { name: formatted, meaning: formatted };
}

// ---------------------------------------------------------------------------
// 6. UNIVERSAL KID-FRIENDLY PILLARS GENERATOR FOR KANJI
// ---------------------------------------------------------------------------
export function getKidFriendlyKanjiPillars(kanji: {
  literal: string;
  meanings: string[];
  strokeCount?: number;
  etymology?: {
    originStory?: string;
    visualMnemonic?: string;
    radicals?: Array<{ radical: string; name: string; meaning: string; role?: string }>;
  };
}): LearningPillars {
  const bespoke = KANJI_PILLARS[kanji.literal];
  const primaryMeaning = kanji.meanings?.[0] || kanji.literal;

  // Extract or build puzzle parts
  const puzzleParts: Array<{ glyph: string; name: string; meaning: string; icon?: string }> = [];
  if (bespoke?.puzzleParts && bespoke.puzzleParts.length > 0) {
    puzzleParts.push(...bespoke.puzzleParts);
  } else if (kanji.etymology?.radicals && kanji.etymology.radicals.length > 0) {
    for (const r of kanji.etymology.radicals) {
      const glyph = resolveRadicalGlyph(r.radical, r.name, r.meaning, kanji.literal);
      const clean = sanitizeRadicalName(r.name, glyph);
      puzzleParts.push({
        glyph,
        name: clean.name,
        meaning: r.meaning && r.meaning.toLowerCase() !== r.name.toLowerCase() ? r.meaning : clean.meaning,
        icon: '🧩'
      });
    }
  } else {
    puzzleParts.push({
      glyph: kanji.literal,
      name: 'Single Character',
      meaning: primaryMeaning,
      icon: '✨'
    });
  }

  // Format simple puzzle story
  let puzzleStory = bespoke?.puzzleStory;
  if (!puzzleStory) {
    if (puzzleParts.length > 1) {
      const names = puzzleParts.map(p => `"${p.meaning || p.name}" (${p.glyph})`).join(' and ');
      puzzleStory = `This sign is made of puzzle pieces: ${names} join together to represent "${primaryMeaning}"!`;
    } else {
      puzzleStory = `This is a single foundation sign representing "${primaryMeaning}" with ${kanji.strokeCount || 1} brush strokes.`;
    }
  }

  // Visual story / why is it there
  let whyIsItThere = bespoke?.whyIsItThere;
  if (!whyIsItThere) {
    if (kanji.etymology?.originStory && kanji.etymology.originStory.length > 10) {
      const rawStory = kanji.etymology.originStory;
      // If still robotic, convert to friendly building block explanation
      if (
        rawStory.includes('ideographic composition') || 
        rawStory.toLowerCase().includes('ancient scribes') ||
        rawStory.includes('chiseled into')
      ) {
        if (puzzleParts.length >= 2) {
          whyIsItThere = `Look at how the pieces fit together: "${puzzleParts[0].name}" (${puzzleParts[0].glyph}) and "${puzzleParts[1].name}" (${puzzleParts[1].glyph}) join like building blocks to represent "${primaryMeaning}"!`;
        } else {
          whyIsItThere = `Ancient people drew this sign to clearly show the everyday concept of "${primaryMeaning}".`;
        }
      } else {
        whyIsItThere = rawStory
          .replace(/originally an ancient pictographic depiction representing the physical form and essence of/gi, 'Ancient people drew a picture showing the shape of')
          .replace(/chiseled into \d+ geometric strokes/gi, 'drawn with neat brush strokes')
          .replace(/oracle bone script/gi, 'ancient drawings on stone')
          .replace(/small seal/gi, 'ancient picture writing');
      }
    } else {
      whyIsItThere = `Ancient people drew a picture of "${primaryMeaning}" so everyone could recognize it without speaking.`;
    }
  }

  const whereToUse = bespoke?.whereToUse || 
    `You can spot this kanji in storybooks, signs, school posters, and whenever talking about "${primaryMeaning}".`;

  const whatIsPurpose = bespoke?.whatIsPurpose || 
    `Its job is to show the idea of "${primaryMeaning}" clearly and quickly with a single written sign.`;

  return {
    whyIsItThere,
    whereToUse,
    whatIsPurpose,
    simpleExplanation: `This kanji represents "${primaryMeaning}".`,
    puzzleParts,
    puzzleStory
  };
}

// ---------------------------------------------------------------------------
// 7. UNIVERSAL KID-FRIENDLY PILLARS GENERATOR FOR WORDS & VOCABULARY
// ---------------------------------------------------------------------------
export function getKidFriendlyWordPillars(word: {
  word: string;
  reading?: string;
  meanings: string[];
  partOfSpeech?: string;
  nuanceNotes?: string;
}): LearningPillars {
  const cleanMeaning = word.meanings[0] || word.word;
  const isAction = word.partOfSpeech?.toLowerCase().includes('verb');

  return {
    whyIsItThere: isAction
      ? `People use this word whenever they want to talk about the action of "${cleanMeaning}".`
      : `People have this word so they can easily name and talk about "${cleanMeaning}" with friends.`,
    whereToUse: `Use this word in everyday chats with family, at school, or when pointing things out in a picture book.`,
    whatIsPurpose: `It gives you a clear Japanese word to talk about "${cleanMeaning}".`,
    simpleExplanation: `A friendly Japanese word for: ${cleanMeaning}.`
  };
}

// ---------------------------------------------------------------------------
// 8. UNIVERSAL KID-FRIENDLY PILLARS GENERATOR FOR GRAMMAR RULES
// ---------------------------------------------------------------------------
export function getKidFriendlyGrammarPillars(grammar: {
  id?: string;
  title: string;
  meaning: string;
  structure: string;
  explanation?: string | string[];
  whenToUse?: string[];
  linguisticOrigin?: string;
  nativeMentalModel?: string;
  category?: string;
}): LearningPillars {
  const cleanMeaning = grammar.meaning || grammar.title;
  const title = grammar.title || '';
  const struct = grammar.structure || '';

  // 1. Why is it there?
  let whyIsItThere = '';
  if (grammar.linguisticOrigin && grammar.linguisticOrigin.length > 15 && !grammar.linguisticOrigin.includes('complex')) {
    whyIsItThere = grammar.linguisticOrigin;
  } else if (title.includes('は') || title.includes('が') || title.includes('を') || title.includes('に') || title.includes('で')) {
    whyIsItThere = 'Particles are like colorful signposts in a sentence! They tag each word to tell your listener exactly what job that word is doing—who is talking, where they are going, or what toy they are playing with.';
  } else if (title.includes('ている') || title.includes('てある')) {
    whyIsItThere = "Actions in life aren't always quick snapshots! This pattern gives verbs a continuous heartbeat so you can talk about things you are doing right now or cool things that stay changed.";
  } else if (title.includes('ことができる') || title.includes('可能') || struct.includes('可能')) {
    whyIsItThere = 'Everyone has special talents and abilities! This rule lets you proudly share all the wonderful things you know how to do or have permission to try.';
  } else if (title.includes('てください') || title.includes('てもいい') || title.includes('てはいけない')) {
    whyIsItThere = 'Being friendly, kind, and polite is super important! This pattern wraps your words in polite respect so people know when it is okay to do something or when you are asking for help.';
  } else if (title.includes('たい') || title.includes('ほしい')) {
    whyIsItThere = "When you want to express a personal desire or wish to do something, this pattern states it clearly!";
  } else if (title.includes('たら') || title.includes('ば') || title.includes('なら') || title.includes('と')) {
    whyIsItThere = "Life is full of fun choices! This pattern connects 'If this happens' with 'Then that will happen', like following steps on a treasure map.";
  } else if (title.includes('から') || title.includes('ので')) {
    whyIsItThere = 'Everything happens for a good reason! This pattern acts like a bridge connecting your reason directly to your action so people understand why.';
  } else {
    whyIsItThere = `Japanese speakers use this pattern so they can smoothly say "${cleanMeaning}". Without it, words would just bump into each other like loose Lego blocks!`;
  }

  // 2. Where to use it?
  let whereToUse = '';
  if (grammar.whenToUse && grammar.whenToUse.length > 0) {
    whereToUse = grammar.whenToUse.slice(0, 2).join(' • ');
  } else if (grammar.nativeMentalModel) {
    whereToUse = grammar.nativeMentalModel;
  } else {
    whereToUse = `Use this in conversation whenever you want to express "${cleanMeaning}".`;
  }

  // 3. What is its purpose?
  const whatIsPurpose = `Its job is to shape your sentence so the listener understands "${cleanMeaning}" with crystal clarity.`;

  return {
    whyIsItThere,
    whereToUse,
    whatIsPurpose,
    simpleExplanation: `${grammar.title}: ${cleanMeaning}`
  };
}

// ---------------------------------------------------------------------------
// 5. KID-FRIENDLY PILLARS FOR PARTICLES (ELI5)
// ---------------------------------------------------------------------------
export function getKidFriendlyParticlePillars(particle: {
  id?: string;
  particle: string;
  romaji?: string;
  primaryFunction?: string;
  childAnalogy?: string;
  detailedExplanation?: string;
  threeWs?: {
    whyIsItThere: string;
    whereToUse: string;
    whatIsPurpose: string;
  };
}): LearningPillars & { childAnalogy: string } {
  const threeWs = particle.threeWs;
  const childAnalogy = particle.childAnalogy || `Think of ${particle.particle} as a friendly little signpost that helps guide your sentence!`;

  const whyIsItThere = threeWs?.whyIsItThere || 
    `In Japanese, words need little helpers to show who is doing what. ${particle.particle} is there to make the sentence meaning instantly clear!`;
  
  const whereToUse = threeWs?.whereToUse || 
    `Use ${particle.particle} right after the word it belongs to whenever you want to express ${particle.primaryFunction || 'this relationship'}.`;
  
  const whatIsPurpose = threeWs?.whatIsPurpose || 
    particle.primaryFunction || 
    `Its job is to connect words together like colorful snap-fit puzzle pieces.`;

  const simpleExplanation = particle.detailedExplanation || 
    `${particle.particle}: ${particle.primaryFunction || 'A helpful Japanese particle'}`;

  return {
    whyIsItThere,
    whereToUse,
    whatIsPurpose,
    simpleExplanation,
    childAnalogy
  };
}

