import type { BookChapter } from './types';

export const VOLUME_1_PART4: BookChapter[] = [
  {
    id: 'vol1-ch279',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 279,
    title: 'Deep Dive: Why Japanese Sentences Work Backwards (And How to Think in Japanese Order)',
    subtitle: 'Stop translating word-by-word from English—learn to paint the background first and land the action at the very end.',
    tag: 'Orientation',
    pages: [
      {
        kind: 'concept',
        heading: 'The Movie-Director Brain: Setting the Stage Before the Action',
        body: [
          'If you have ever looked at a Japanese sentence and felt like someone scrambled the words on purpose, take a deep breath—nothing is scrambled at all! English and Japanese simply tell stories in opposite directions. In English, we blurt out the actor and the action right away ("I ate sushi at a restaurant with my friend yesterday"), and then we tack on the place, the company, and the time at the tail end like luggage being dragged behind a car.',
          'Japanese works like a patient movie director setting up a scene. First, the director puts the camera on the time ("Yesterday..."). Next, the director introduces the topic ("As for me..."). Then the director places the characters and props on the set ("...with my friend, at a restaurant, sushi..."). Only after the entire stage is built and lit does the director shout "Action!" and drop the verb at the very end ("...ate!").',
          'Why does this feel so natural once you get used to it? Because in real life, you cannot eat sushi before you are in the restaurant, and you cannot be in the restaurant before "yesterday" happened! Japanese puts the world in chronological, outside-in order: big frame first (time and topic), middle details next (who with, where, what), and the final punchline (the verb or state of being) last.',
          'Here is the golden edge case that catches almost every beginner off guard: because the verb lives at the very end, you do not know whether a sentence is positive, negative, past, or even a question until the final syllable! In English, "I did NOT eat" tells you "not" right in the middle. In Japanese, "Yesterday I sushi..." keeps you in suspense until the final word says tabemasen deshita (did not eat) or tabemashita ka (did you eat?). Training your ear to wait patiently for the end of the sentence is the single biggest superpower you can build in Volume 1.'
        ],
        comparison: {
          leftLabel: 'English Order (Action First)',
          leftText: 'I [ate] [sushi] [at a café] [with Ken] [yesterday].',
          rightLabel: 'Japanese Order (Stage First, Action Last)',
          rightText: 'Yesterday / I-topic / Ken-with / café-at / sushi-object / [ate].'
        },
        takeaway: 'Never panic when a Japanese sentence feels "backwards." Paint the time, topic, place, and object first, and save the verb for the grand finale.'
      },
      {
        kind: 'concept',
        heading: 'Particles Are Name Tags, Not Glue: Why Word Order Is Flexible',
        body: [
          'In English, word order is strict because position is the only way we know who did what. "The dog bit the man" and "The man bit the dog" use the exact same words, yet swapping them completely flips who needs a bandage! English relies on slot #1 being the doer and slot #3 being the receiver.',
          'Japanese solves this problem in a brilliantly different way: every noun wears a tiny one-syllable name tag called a particle right after it. は (wa) says "This is our topic." が (ga) says "This is the spotlight doer." を (o) says "This is the thing receiving the action." に (ni) or で (de) says "Here is the time or place."',
          'Picture a group of guests at a party wearing bright sticky name tags. Even if the guests walk around the room and stand in a different line, you still know who is who because you can read their name tags! In the same way, as long as the verb stays parked firmly at the end of the sentence, you can gently rearrange the earlier noun-plus-particle chunks for emphasis without breaking the grammar.',
          'Of course, Japanese still has a cozy "default" order—usually Time, Topic, Companion, Place, Object, Verb—just like guests usually stand near their friends. And remember one crucial rule: the particle always belongs to the word right BEFORE it, never the word after it. If you say きのう は (kinou wa), は is hugging きのう, not whatever comes next.'
        ],
        comparison: {
          leftLabel: 'English (Position = Meaning)',
          leftText: 'Only word order tells you who is the subject and who is the object.',
          rightLabel: 'Japanese (Particles = Name Tags)',
          rightText: 'Nouns carry particles (は, を, で, に) so their role stays crystal clear.'
        },
        takeaway: 'Every particle sticks to the word directly before it like a name tag, freeing you from rigid English word-order panic.'
      },
      {
        kind: 'builder',
        heading: 'Building a Scene Step by Step',
        formula: '[Time] + [Topic は] + [Place で] + [Object を] + [Verb]',
        formulaMeaning: 'Set the clock, introduce the topic, pick the stage, hold the prop, then perform the action.',
        whyItWorks: 'Each chunk adds one clean layer to the listener’s mental movie, so by the time the verb arrives, the meaning snaps into focus effortlessly.',
        examples: [
          {
            japanese: 'きょう わたしは カフェで コーヒーを のみます。',
            romaji: 'Kyou watashi wa kafe de koohii o nomimasu.',
            english: 'Today, I will drink coffee at a café.',
            breakdown: 'きょう (today) + わたしは (as for me) + カフェで (at a café) + コーヒーを (coffee [object]) + のみます (drink).'
          },
          {
            japanese: 'きのう ともだちと えいがを みました。',
            romaji: 'Kinou tomodachi to eiga o mimashita.',
            english: 'Yesterday, I watched a movie with my friend.',
            breakdown: 'きのう (yesterday) + ともだちと (with a friend) + えいがを (movie [object]) + みました (watched). Notice "I" is dropped because it is obvious!'
          },
          {
            japanese: 'あした うちで にほんごを べんきょうします。',
            romaji: 'Ashita uchi de nihongo o benkyou shimasu.',
            english: 'Tomorrow, I will study Japanese at home.',
            breakdown: 'あした (tomorrow) + うちで (at home) + にほんごを (Japanese [object]) + べんきょうします (will study).'
          }
        ]
      },
      {
        kind: 'items',
        heading: 'The Core Sentence-Building Blocks',
        intro: 'Meet six everyday words and particles that act as the skeleton for almost every beginner Japanese sentence.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch279-kyou',
            japanese: 'きょう',
            romaji: 'kyou',
            english: 'today',
            whyAndHow: 'Time words love to sit right at the front of the sentence, and they usually do not need any particle after them.',
            audioText: 'きょう'
          },
          {
            id: 'ch279-kinou',
            japanese: 'きのう',
            romaji: 'kinou',
            english: 'yesterday',
            whyAndHow: 'Signals right away that the camera is looking at the past, preparing the listener for a ~ました ending.',
            audioText: 'きのう'
          },
          {
            id: 'ch279-ashita',
            japanese: 'あした',
            romaji: 'ashita',
            english: 'tomorrow',
            whyAndHow: 'Japanese uses the same present/future ~ます form for tomorrow; the time word あした tells you it is future.',
            audioText: 'あした'
          },
          {
            id: 'ch279-de',
            japanese: '〜で',
            romaji: '~de',
            english: 'at / in (action place)',
            whyAndHow: 'Marks the stage where an action happens—like drinking coffee at a café or studying at home.',
            audioText: 'で'
          },
          {
            id: 'ch279-o',
            japanese: '〜を',
            romaji: '~o',
            english: '(direct object marker)',
            whyAndHow: 'Written を (wo) but pronounced smoothly as "o." It points at the thing being eaten, watched, or studied.',
            audioText: 'を'
          },
          {
            id: 'ch279-to',
            japanese: '〜と',
            romaji: '~to',
            english: 'with (a person)',
            whyAndHow: 'Means "together with" when placed after a person, such as ともだちと (with a friend).',
            audioText: 'と'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Why Japanese People Drop "I" and "You"',
        tipTitle: 'Invisible Pronouns Are Polite and Natural',
        body: [
          'If you translate "I ate breakfast. Then I went to school. Then I saw my friend" word-for-word using わたしは (watashi wa) every single time, a Japanese listener will feel like you are shining a giant spotlight on yourself over and over!',
          'In Japanese, once a topic is clear from the situation—like talking about your own day—you simply leave わたしは out. In fact, if you ask a question ("Did you eat lunch?"), it is already obvious you mean "you," so you do not need to say あなた (anata) either. Dropping obvious subjects is not lazy; it is how Japanese keeps conversations warm, smooth, and uncluttered.'
        ],
        commonMistake: {
          wrong: 'わたしは きのう わたしは すしを たべました。',
          right: 'きのう すしを たべました。',
          why: 'Repeating わたしは sounds robotic and overly self-centered when everyone already knows you are talking about yourself.'
        }
      },
      {
        kind: 'workbook_order',
        heading: 'Put the Scene in Japanese Order',
        instructions: 'Arrange the Japanese tiles from big frame (time/topic) to final action (verb).',
        exercises: [
          {
            englishPrompt: 'Today, I will drink coffee at a café.',
            tiles: ['のみます。', 'きょう', 'カフェで', 'コーヒーを'],
            correctSentence: 'きょう カフェで コーヒーを のみます。',
            romaji: 'Kyou kafe de koohii o nomimasu.',
            explanation: 'Start with time (きょう), then place of action (カフェで), then object (コーヒーを), and land the verb (のみます) last.'
          },
          {
            englishPrompt: 'Yesterday, I watched a movie with a friend.',
            tiles: ['えいがを', 'きのう', 'みました。', 'ともだちと'],
            correctSentence: 'きのう ともだちと えいがを みました。',
            romaji: 'Kinou tomodachi to eiga o mimashita.',
            explanation: 'Time (きのう) comes first, followed by companion (ともだちと), object (えいがを), and past-tense verb (みました).'
          },
          {
            englishPrompt: 'Tomorrow, I will study Japanese at home.',
            tiles: ['べんきょうします。', 'にほんごを', 'あした', 'うちで'],
            correctSentence: 'あした うちで にほんごを べんきょうします。',
            romaji: 'Ashita uchi de nihongo o benkyou shimasu.',
            explanation: 'Tomorrow (あした) sets the frame, at home (うちで) sets the stage, Japanese (にほんごを) is the object, and the verb closes the sentence.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Where does the main verb always live in a standard Japanese sentence?',
        audioText: 'きのう すしを たべました。',
        options: [
          { label: 'At the very end of the sentence', sublabel: 'After the time, place, and object', isCorrect: true },
          { label: 'Right after the topic', sublabel: 'Just like English', isCorrect: false },
          { label: 'At the very beginning', sublabel: 'Before the time word', isCorrect: false }
        ],
        gentleTip: 'Remember the movie director: set the time, place, and props first, and shout the verb at the very end!'
      },
      {
        prompt: 'Which chunk means "at a café" (where an action happens)?',
        audioText: 'カフェで',
        options: [
          { label: 'カフェで', sublabel: 'kafe de', isCorrect: true },
          { label: 'カフェを', sublabel: 'kafe o', isCorrect: false },
          { label: 'カフェと', sublabel: 'kafe to', isCorrect: false }
        ],
        gentleTip: 'The particle で marks the stage where you do an action, like drinking coffee or studying.'
      },
      {
        prompt: 'Why do Japanese speakers often skip saying わたしは (I)?',
        audioText: 'きょう コーヒーを のみます。',
        options: [
          { label: 'Because it is already obvious from context', sublabel: 'Skipping obvious subjects sounds natural', isCorrect: true },
          { label: 'Because わたし is an impolite word', sublabel: 'Never used in Japan', isCorrect: false },
          { label: 'Because verbs cannot follow わたしは', sublabel: 'Grammar rule', isCorrect: false }
        ],
        gentleTip: 'わたしは is polite and useful when introducing yourself or changing topics, but once everyone knows you mean yourself, leaving it out sounds smooth and natural.'
      }
    ]
  },

  {
    id: 'vol1-ch280',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 280,
    title: 'Deep Dive: All 46 Hiragana Sounds & Mouth Positions (How to Sound Native from Day 1)',
    subtitle: 'Master the five pure vowels, crisp consonants, and hidden mouth tricks that immediately erase a heavy English accent.',
    tag: 'Hiragana',
    pages: [
      {
        kind: 'concept',
        heading: 'The Five Pure Vowels: Why English Speakers Accidentally Slide',
        body: [
          'Every single one of the 46 basic hiragana characters is built on just five pure vowel sounds: あ (a), い (i), う (u), え (e), and お (o). If you master those five vowels cleanly, you have already unlocked 80% of sounding natural in Japanese! Here is why English speakers sometimes sound "foreign" even when they know the right words: in English, we love to glide our vowels into two sounds without noticing.',
          'Try saying the English word "no" slowly in front of a mirror. Watch your lips! They start open and then pucker tightly into an "o-w" at the end. Now try saying "say"—your tongue slides up into "e-y." Japanese vowels NEVER glide like that. Once your mouth takes the shape for あ, い, う, え, or お, freeze your lips and tongue like a statue until the sound stops!',
          'The trickiest vowel of all is う (u). In English "oo" (like "food"), you push your lips forward into a tight kissing circle. In Japanese う, keep your lips relaxed and flat—almost as if you were about to say "uh" or "oo" without puckering. Your tongue pulls slightly back, and the sound comes out soft, clean, and effortless.',
          'Also remember the Golden Rhythm Rule of Japanese: every hiragana character gets one equal beat, like steady drops of water from a tap. Ka-ra-o-ke has four even beats, not "ka-ra-OH-kee." And when you see two identical vowels in a row, like おかあさん (okaasan, mother) or せんせい (sensei, teacher), hold that vowel cleanly for two full beats instead of bouncing.'
        ],
        comparison: {
          leftLabel: 'English Vowel Habit',
          leftText: 'Glides and slides ("oh-w", "ay-y"), stressed vs. lazy syllables.',
          rightLabel: 'Japanese Vowel Habit',
          rightText: 'Pure, statue-still mouth shapes; every kana gets one equal beat.'
        },
        takeaway: 'Freeze your mouth on each of the five vowels—あ い う え お—and give every hiragana one clean, equal beat.'
      },
      {
        kind: 'concept',
        heading: 'The Three Consonant Secrets: R, F, and the Magical Moraic ん',
        body: [
          'Most Japanese consonants—like k, s, t, n, m, y, w—are friendly cousins of English sounds, though softer and lighter. However, three consonant families deserve your special attention because their mouth positions are different from English: the R-row (らりるれろ), the F sound (ふ), and the solo N (ん).',
          'First, the Japanese R (ら り る れ ろ) is NOT an English R (where your tongue curls back without touching anything) and NOT an English L (where your tongue presses firmly behind your top teeth). Instead, flick the very tip of your tongue lightly once against the bumpy ridge right behind your top front teeth—just like the quick "dd/tt" flap in American English "water" or "butter." One quick tap, and you are done!',
          'Second, look at ふ (fu). In English "fish," your top teeth bite your bottom lip. In Japanese ふ, your teeth NEVER touch your lip! Instead, bring your top and bottom lips close together as if you are gently blowing out a birthday candle, and let a soft puff of air slip through. That is why romaji writes it "fu" even though it lives in the H-row (は ひ ふ へ ほ).',
          'Third, meet ん (n), the only hiragana that stands alone without a vowel. It gets one full beat of its own! Even cooler: ん changes its hiding spot in your mouth depending on what comes next. Before p, b, or m (like てんぷら tenpura), your lips close so it sounds like "m." Before t, d, n, or r, your tongue touches behind your teeth like "n." At the end of a word (like にほん Nihon), the back of your tongue gently lifts so it rings softly through your nose.'
        ],
        comparison: {
          leftLabel: 'English Habit to Avoid',
          leftText: 'Biting bottom lip for F; curling tongue back for R; rushing past N.',
          rightLabel: 'Native Japanese Mouth Position',
          rightText: 'Candle-blow ふ; one-tap flap らりるれろ; full one-beat hum for ん.'
        },
        takeaway: 'Tap the ridge for R, blow a candle for ふ, and give ん its own full musical beat.'
      },
      {
        kind: 'items',
        heading: 'The Complete 46 Hiragana Sound Map (Grouped by Mouth Position)',
        intro: 'Instead of memorizing 46 random squiggles, explore the 10 rows by how your mouth makes each family of sounds.',
        itemType: 'kana',
        items: [
          {
            id: 'ch280-vowels',
            japanese: 'あ い う え お',
            romaji: 'a · i · u · e · o',
            english: 'Pure Vowels (Row 1)',
            whyAndHow: 'Open ah, bright ee, relaxed un-puckered u, crisp eh, round oh. Keep your lips still for each sound.',
            audioText: 'あ、い、う、え、お'
          },
          {
            id: 'ch280-k',
            japanese: 'か き く け こ',
            romaji: 'ka · ki · ku · ke · ko',
            english: 'K-Row (Soft Throat Stop)',
            whyAndHow: 'Gentle k sound with much less air burst than English "kite."',
            audioText: 'か、き、く、け、こ'
          },
          {
            id: 'ch280-s',
            japanese: 'さ し す せ そ',
            romaji: 'sa · shi · su · se · so',
            english: 'S-Row (Watch Out for し!)',
            whyAndHow: 'Notice there is no "si"—it naturally softens into "shi" (like "she," with tongue flat and light).',
            audioText: 'さ、し、す、せ、そ'
          },
          {
            id: 'ch280-t',
            japanese: 'た ち つ て と',
            romaji: 'ta · chi · tsu · te · to',
            english: 'T-Row (Watch ち & つ!)',
            whyAndHow: 'Two special shapes: ち is "chi" (cheese) and つ is "tsu" (like the end of "cats" + u).',
            audioText: 'た、ち、つ、て、と'
          },
          {
            id: 'ch280-n',
            japanese: 'な に ぬ ね の',
            romaji: 'na · ni · nu · ne · no',
            english: 'N-Row (Clean Nose Resonance)',
            whyAndHow: 'Tip of the tongue touches cleanly behind the upper teeth for all five.',
            audioText: 'な、に、ぬ、ね、の'
          },
          {
            id: 'ch280-h',
            japanese: 'は ひ ふ へ ほ',
            romaji: 'ha · hi · fu · he · ho',
            english: 'H-Row (Soft Breath + Candle ふ)',
            whyAndHow: 'Gentle breathy H, except ふ which blows softly between relaxed lips without teeth touching.',
            audioText: 'は、ひ、ふ、へ、ほ'
          },
          {
            id: 'ch280-m',
            japanese: 'ま み む め も',
            romaji: 'ma · mi · mu · me · mo',
            english: 'M-Row (Both Lips Together)',
            whyAndHow: 'Easy and warm—lips press lightly together and hum through the nose.',
            audioText: 'ま、み、む、め、も'
          },
          {
            id: 'ch280-y',
            japanese: 'や ゆ よ',
            romaji: 'ya · yu · yo',
            english: 'Y-Row (3 Glide Sounds)',
            whyAndHow: 'Only three characters! They also shrink down (ゃ ゅ ょ) to team up with i-row sounds like きゃ (kya).',
            audioText: 'や、ゆ、よ'
          },
          {
            id: 'ch280-r',
            japanese: 'ら り る れ ろ',
            romaji: 'ra · ri · ru · re · ro',
            english: 'R-Row (One-Tap Tongue Flap)',
            whyAndHow: 'Light single tap on the ridge behind your top teeth—never curl your tongue back like English R.',
            audioText: 'ら、り、る、れ、ろ'
          },
          {
            id: 'ch280-wn',
            japanese: 'わ を ん',
            romaji: 'wa · o(wo) · n',
            english: 'W-Row & Solo N (Final 3 = 46!)',
            whyAndHow: 'わ is soft "wa," を is only used as the object particle (pronounced "o"), and ん is the one-beat solo nasal sound.',
            audioText: 'わ、を、ん'
          }
        ]
      },
      {
        kind: 'concept',
        heading: 'Dakuten (゛), Handakuten (゜), Small っ, and Combo Sounds',
        body: [
          'Once you know the 46 base hiragana, Japanese gives you a brilliant shortcut to unlock dozens more sounds without learning new base shapes! First are the two little quote-mark dots called dakuten (゛), which turn on your vocal cords. Put your fingers lightly on your throat and say "s" then "z." Feel the buzz? That buzz turns か→が (ka→ga), さ→ざ (sa→za), た→だ (ta→da), and は→ば (ha→ba).',
          'Next is the tiny circle called handakuten (゜), which only visits the H-row to turn breathy sounds into crisp popping P-sounds: は→ぱ (ha→pa), ひ→ぴ (hi→pi), ふ→ぷ (fu→pu), へ→ぺ (he→pe), ほ→ぽ (ho→po).',
          'Then there is the tiny pause character っ (small tsu). When you see a small っ tucked before a consonant—like きって (kitte, postage stamp) or ざっし (zasshi, magazine)—do NOT say "tsu"! Instead, hold your breath for one silent beat right before the next consonant, like the brief catch in "bookkeeper." Dropping that tiny pause changes the word completely: きて (kite) means "come," while きって (kitte) means "stamp" or "cut!"',
          'Finally, small ゃ, ゅ, ょ attach to i-column characters to blend two sounds into ONE beat: き + ゃ = きゃ (kya), し + ゅ = しゅ (shu), ち + ょ = ちょ (cho). Notice the difference between きゅう (kyuu, 2 beats) and きゆう (kiyuu, 3 beats)!'
        ],
        comparison: {
          leftLabel: 'Without Small っ (1 Beat)',
          leftText: 'きて (ki-te) = Please come / いか (i-ka) = squid',
          rightLabel: 'With Small っ (Silent Hold Beat)',
          rightText: 'きって (ki-[hold]-te) = stamp / いっか (i-[hold]-ka) = one lesson'
        },
        takeaway: 'Two dots add voice-buzz, a small circle makes P, a tiny っ holds one silent beat, and tiny ゃゅょ blend into one beat.'
      },
      {
        kind: 'culture',
        heading: 'Whispered Vowels: Why "Desu" Sounds Like "Dess"',
        tipTitle: 'The Secret of Devoiced い and う',
        body: [
          'Have you ever listened to a Japanese speaker say ありがとうございます (arigatou gozaimasu) or です (desu) and noticed that it sounded like "arigatou gozaimass" and "dess"? Your ears are not playing tricks on you! In standard Japanese, when い (i) or う (u) sits between two voiceless consonants (like k, s, t, sh, ch, p, h) or at the very end of です / 〜ます, native speakers whisper the vowel so lightly that it almost disappears.',
          'The beat is still there in their head—they are not deleting the character—they just turn off their voice box for that quick vowel. Trying too hard to pronounce "de-SUUU" or "su-ki" with a loud, heavy "u" will actually make you sound less natural, while letting すき (suki, like) glide softly as "s-ki" makes you sound effortlessly native.'
        ],
        commonMistake: {
          wrong: 'わたしは がくせい で・すー (loudly stressing SU at the end)',
          right: 'わたしは がくせい です (softly whispering the final u: "dess")',
          why: 'In polite endings like です and 〜ます, the final う is naturally whispered in everyday speech.'
        }
      },
      {
        kind: 'workbook_fill',
        heading: 'Sound & Rhythm Diagnostic Check',
        instructions: 'Choose the right hiragana spelling or sound rule for each question.',
        exercises: [
          {
            prompt: 'Which word means "postage stamp" (with a one-beat silent hold before t)?',
            sentenceWithBlank: 'ゆうびんきょくで ＿＿＿ を かいました。',
            options: ['きって', 'きて', 'きいて'],
            answer: 'きって',
            explanation: 'きって (kitte) uses small っ for a silent one-beat pause before "te." きて (kite) means "come," and きいて (kiite) means "listen."'
          },
          {
            prompt: 'Which character in the H-row is pronounced like gently blowing out a candle (no teeth on lip)?',
            sentenceWithBlank: 'は・ひ・＿＿＿・へ・ほ',
            options: ['ふ', 'う', 'ぷ'],
            answer: 'ふ',
            explanation: 'ふ (fu) is made by bringing both lips close together and blowing softly—never biting your bottom lip.'
          },
          {
            prompt: 'How many beats does the word にほん (Japan) have?',
            sentenceWithBlank: 'に・ほ・ん ＝ ＿＿＿ beats',
            options: ['3 beats', '2 beats', '4 beats'],
            answer: '3 beats',
            explanation: 'Solo ん always gets its own full beat! に (1) + ほ (2) + ん (3) = 3 equal beats.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'How should your tongue move when pronouncing the Japanese R-row (ら り る れ ろ)?',
        audioText: 'ら、り、る、れ、ろ',
        options: [
          { label: 'One light tap behind the upper front teeth', sublabel: 'Like the quick flap in "water"', isCorrect: true },
          { label: 'Curl the tongue far back', sublabel: 'Like an English "R"', isCorrect: false },
          { label: 'Press firmly and hold', sublabel: 'Like a heavy "L"', isCorrect: false }
        ],
        gentleTip: 'A single quick tap against the bumpy ridge behind your top teeth gives you that crisp native らりるれろ.'
      },
      {
        prompt: 'What does a small っ (like in ざっし) tell your mouth to do?',
        audioText: 'ざっし',
        options: [
          { label: 'Pause for one silent beat before the next consonant', sublabel: 'Hold the consonant', isCorrect: true },
          { label: 'Say "tsu" very quietly', sublabel: 'Pronounce tsu', isCorrect: false },
          { label: 'Stretch the previous vowel', sublabel: 'Long vowel', isCorrect: false }
        ],
        gentleTip: 'Small っ is never pronounced as "tsu"—it is a one-beat silent catch before the following consonant.'
      },
      {
        prompt: 'Which vowel should be pronounced with flat, relaxed lips instead of puckering forward?',
        audioText: 'う',
        options: [
          { label: 'う (u)', sublabel: 'Relaxed lips', isCorrect: true },
          { label: 'お (o)', sublabel: 'Rounded lips', isCorrect: false },
          { label: 'あ (a)', sublabel: 'Wide open mouth', isCorrect: false }
        ],
        gentleTip: 'Unlike English "oo," Japanese う keeps your lips relaxed and un-puckered.'
      }
    ]
  },

  {
    id: 'vol1-ch281',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 281,
    title: 'Deep Dive: The Complete Guide to は vs. が (Every Situation Explained Slowly)',
    subtitle: 'End the #1 confusion in Japanese forever using the "Stage Frame vs. Camera Spotlight" picture.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'The Big Picture: Stage Frame (は) vs. Camera Spotlight (が)',
        body: [
          'If you ask ten Japanese learners what confuses them most, nine of them will sigh and say: "は (wa) versus が (ga)!" That is because English translates both of them into nothing at all, or lumps them both together as "the subject." In Japanese, however, は and が do two completely different jobs, and once you picture them visually, the fog clears right away.',
          'Think of は (pronounced "wa" when used as a particle) as a STAGE FRAME. It steps back and says: "Hey everyone, here is what we are talking about now—everything after this tells you about this topic." Think of が as a bright CAMERA SPOTLIGHT. It zooms in on one specific person or thing and says: "Look! THIS exact one is the doer or the answer!"',
          'Imagine walking into a room and saying, "As for Sakura, she is a doctor" (さくらさんは いしゃです). Both you and your listener already have Sakura in mind; the new, interesting information is at the end ("is a doctor"). So Sakura wears the calm stage-frame は.',
          'Now imagine the doorbell rings and someone asks, "Who came?" (だれが きましたか). You point at the door and say, "SAKURA came!" (さくらさんが きました). Here, "came" is old news—everyone heard the bell! The spotlight news is WHO did it: Sakura! Because Sakura is the spotlight answer, she wears が.'
        ],
        comparison: {
          leftLabel: 'は (wa) = Topic / Stage Frame',
          leftText: 'Old or shared topic; the important news comes AFTER は ("As for X, [here is the news]").',
          rightLabel: 'が (ga) = Spotlight / Identifier',
          rightText: 'New or spotlighted subject; the word BEFORE が is the star ("[THIS ONE] is what did it!").'
        },
        takeaway: 'With は, the star of the sentence is AFTER は. With が, the spotlight shines directly ON the word right before が.'
      },
      {
        kind: 'concept',
        heading: 'The Four Golden Situations Where You MUST Use が (Never は)',
        body: [
          'Even better than memorizing theory is knowing the exact real-life moments where Japanese always reaches for が. Situation 1: Question words! Words like だれ (who), なに (what), and どれ (which one) are pure mystery—you cannot put a stage frame around a mystery you do not even know yet! So "Who is a teacher?" is always だれが せんせいですか, and the answer keeps that same spotlight: わたしが せんせいです (I am the teacher!).',
          'Situation 2: First-time discoveries and things right in front of your eyes. When you look out the window and notice it is raining, you say あめが ふっています (Rain is falling!). You were not already having a conversation about rain; the rain just burst onto the scene as brand-new news, so it gets the が spotlight.',
          'Situation 3: Existence and feelings/abilities! Verbs like あります / います (there is), すきです (like), きらいです (dislike), じょうずです (good at), わかります (understand), and ほしいです (want) all mark the thing you have, like, or understand with が: ねこが います (There is a cat), おんがくが すきです (I like music). Why? Because in Japanese, music is the thing sparking the feeling of "likable" in you!',
          'Situation 4: Contrast! Wait—what if you see は used where you expected が? Sometimes は puts on a "contrast hat" to compare two things: "I like coffee, BUT tea I do not drink" (コーヒーは のみますが、おちゃは のみません). When は shows up in pairs or feels a little pointed, it means "as for THIS one (unlike that other one)..."'
        ],
        comparison: {
          leftLabel: 'Always が',
          leftText: 'Question words (だれが), sudden discoveries (あめが), likes/abilities/existence (すしが すきです).',
          rightLabel: 'Special Contrast は',
          rightText: 'Comparing two things: にくは たべます (Meat I eat, [though maybe not fish]).'
        },
        takeaway: 'Use が for question words, fresh discoveries, existence, and likes/abilities; use は for known topics and gentle contrasts.'
      },
      {
        kind: 'builder',
        heading: 'Seeing は and が Work Together in One Sentence',
        formula: '[Topic は] + [Target が] + [Feeling / Ability / Existence]',
        formulaMeaning: 'Set the person as the stage (は), then shine the spotlight (が) on what they like, know, or have.',
        whyItWorks: 'Japanese comfortably uses BOTH は and が in the same sentence because は names the person we are talking about, while が points at the object of their feeling or possession.',
        examples: [
          {
            japanese: 'わたしは にほんごが すきです。',
            romaji: 'Watashi wa nihongo ga suki desu.',
            english: 'As for me, Japanese is likable (I like Japanese).',
            breakdown: 'わたしは (Topic: as for me) + にほんごが (Spotlight: Japanese) + すきです (is likable).'
          },
          {
            japanese: 'けんさんは ピアノが じょうずです。',
            romaji: 'Ken-san wa piano ga jouzu desu.',
            english: 'Ken is good at piano.',
            breakdown: 'けんさんは (Topic: Ken) + ピアノが (Spotlight: piano) + じょうずです (is skilled).'
          },
          {
            japanese: 'きのうは あめが ふりました。',
            romaji: 'Kinou wa ame ga furimashita.',
            english: 'Yesterday, it rained.',
            breakdown: 'きのうは (Topic: as for yesterday) + あめが (Spotlight: rain) + ふりました (fell).'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'In the Classroom: Hearing は and が Naturally',
        setting: 'Two classmates, Mika and Leo, are chatting before Japanese class starts.',
        lines: [
          {
            speaker: 'Leo',
            japanese: 'みかさん、きょうは だれが せんせいですか。',
            romaji: 'Mika-san, kyou wa dare ga sensei desu ka.',
            english: 'Mika, as for today, who is the teacher?'
          },
          {
            speaker: 'Mika',
            japanese: 'きょうは やまだせんせいですよ。やまだせんせいは とても やさしいです。',
            romaji: 'Kyou wa Yamada-sensei desu yo. Yamada-sensei wa totemo yasashii desu.',
            english: 'Today it is Professor Yamada. Professor Yamada is very kind.'
          },
          {
            speaker: 'Leo',
            japanese: 'そうですか。みかさんは にほんごが じょうずですね。',
            romaji: 'Sou desu ka. Mika-san wa nihongo ga jouzu desu ne.',
            english: 'Oh, really? Mika, you are really good at Japanese!'
          },
          {
            speaker: 'Mika',
            japanese: 'いいえ、まだまだです。でも、かんじが すきです。',
            romaji: 'Iie, madamada desu. Demo, kanji ga suki desu.',
            english: 'No, I still have a long way to go. Still, I like kanji.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'The "Elephant Has a Long Nose" Secret',
        tipTitle: 'Why Japanese Loves "X は Y が Z"',
        body: [
          'There is a famous Japanese sentence every child knows: ぞうは はなが ながいです (Zou wa hana ga nagai desu) — literally "As for the elephant, the nose is long." In English we would say "Elephants have long noses," but Japanese splits the camera in two: は zooms out to show the elephant, and が zooms in on the nose!',
          'You can use this exact same elegant pattern for people, cities, and food: とうきょうは ひとが おおいです (As for Tokyo, people are many = Tokyo has many people), or このカフェは コーヒーが おいしいです (As for this café, the coffee is delicious!).'
        ],
        commonMistake: {
          wrong: 'だれは きましたか。',
          right: 'だれが きましたか。',
          why: 'Question words like だれ (who), なに (what), and どれ (which) NEVER take は—they always take が.'
        }
      },
      {
        kind: 'workbook_fill',
        heading: 'Choose は or が',
        instructions: 'Read the clue and pick whether the sentence needs the topic frame は or the spotlight が.',
        exercises: [
          {
            prompt: 'Asking a question with だれ (who):',
            sentenceWithBlank: 'だれ ＿＿＿ きましたか。',
            options: ['が', 'は'],
            answer: 'が',
            explanation: 'Question words like だれ always take が because you are asking to identify the mystery person.'
          },
          {
            prompt: 'Talking about what you like:',
            sentenceWithBlank: 'わたしは すし ＿＿＿ すきです。',
            options: ['が', 'は'],
            answer: 'が',
            explanation: 'Likes and dislikes (すき / きらい) mark the thing you like with が, while the person uses は.'
          },
          {
            prompt: 'Introducing a known topic (yourself) before giving new info (student):',
            sentenceWithBlank: 'わたし ＿＿＿ がくせいです。',
            options: ['は', 'が'],
            answer: 'は',
            explanation: 'When introducing yourself, わたし is the stage topic (は) and がくせいです is the new information.'
          },
          {
            prompt: 'Noticing a cat outside the window for the first time:',
            sentenceWithBlank: 'あ、しろい ねこ ＿＿＿ います！',
            options: ['が', 'は'],
            answer: 'が',
            explanation: 'Spotting something new in front of your eyes or using います/あります takes the spotlight particle が.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which particle MUST follow question words like だれ (who) and なに (what)?',
        audioText: 'だれが きましたか。',
        options: [
          { label: 'が (ga)', sublabel: 'Spotlight identifier', isCorrect: true },
          { label: 'は (wa)', sublabel: 'Topic marker', isCorrect: false },
          { label: 'を (o)', sublabel: 'Object marker', isCorrect: false }
        ],
        gentleTip: 'Question words are unknown spotlights, so they always pair with が!'
      },
      {
        prompt: 'How do you say "I like music" naturally in Japanese?',
        audioText: 'わたしは おんがくが すきです。',
        options: [
          { label: 'わたしは おんがくが すきです。', sublabel: 'Topic は + liked thing が', isCorrect: true },
          { label: 'わたしは おんがくは すきです。', sublabel: 'Double は', isCorrect: false },
          { label: 'わたしが おんがくを すきです。', sublabel: 'Using を', isCorrect: false }
        ],
        gentleTip: 'Remember: the person is the topic (は), and the thing you like gets the spotlight (が) before すきです.'
      },
      {
        prompt: 'In the sentence "ぞうは はなが ながいです" (Elephants have long noses), what is は doing?',
        audioText: 'ぞうは はなが ながいです。',
        options: [
          { label: 'Setting the broad topic ("As for elephants...")', sublabel: 'Stage frame', isCorrect: true },
          { label: 'Marking the direct object', sublabel: 'Object', isCorrect: false },
          { label: 'Asking a question', sublabel: 'Question', isCorrect: false }
        ],
        gentleTip: 'は sets the big frame (elephants), and が zooms in on the specific feature (noses).'
      }
    ]
  },

  {
    id: 'vol1-ch282',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 282,
    title: 'Deep Dive: Mastering の (Possession, Categories, Apposition & "The Red One")',
    subtitle: 'One tiny character, four everyday superpowers—learn how の connects nouns like Lego bricks.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'The Noun-Connector: Why の Works from Big to Small',
        body: [
          'If は and が are the stage and spotlight of a Japanese sentence, then の (no) is the super-glue that snaps two nouns together into one neat package. Beginners first learn that の means "’s" (like わたしの ほん = my book), and that is true—but thinking of の as ONLY possession will leave you puzzled when you hear にほんごの せんせい (Japanese teacher) or あかいの (the red one)!',
          'Instead, picture の as a funnel that goes from BIGGER/BROADER category on the left to SMALLER/MAIN noun on the right. The word on the right is always the core thing you are talking about, and the word on the left narrows it down or tells you whose/what kind it is.',
          'Let’s test this funnel! In わたしの かさ (my umbrella), かさ (umbrella) is the core object, and わたし narrows down which umbrella. In とうきょうの だいがく (a university in Tokyo), だいがく is the core thing, and とうきょう narrows down where it is. In にほんごの ほん (a Japanese-language book), ほん is the core thing, and にほんご tells you what kind of book!',
          'Notice how this is the exact opposite of English "of": English says "a teacher OF Japanese" (small then big), while Japanese says にほんごの せんせい (Japanese’s teacher = big modifier first, core noun last). You can even stack multiple のs like train cars: わたしの ともだちの さくらさんの いぬ (my friend Sakura’s dog)!'
        ],
        comparison: {
          leftLabel: 'English Order (Core First with "of")',
          leftText: 'the teacher [of] Japanese / the university [in] Tokyo',
          rightLabel: 'Japanese Order (Modifier の Core)',
          rightText: 'にほんご の せんせい / とうきょう の だいがく'
        },
        takeaway: 'In [A の B], B is always the main thing you are holding or talking about, and A narrows down which B it is.'
      },
      {
        kind: 'concept',
        heading: 'The Four Superpowers of の (Including "The Red One"!)',
        body: [
          'Power 1 is Possession: けんさんの スマホ (Ken’s smartphone) or がっこうの としょかん (the school’s library). Whenever something belongs to a person, place, or group, の acts just like English apostrophe-S.',
          'Power 2 is Category / Type / Origin: にほんの くるま (a Japanese car), コーヒーの カップ (a coffee cup), or えいごの えいが (an English-language movie). Here nothing is "owned"—the left noun simply describes the flavor, topic, or origin of the right noun.',
          'Power 3 is Apposition (Two Labels for the Same Person): ともだちの たなかさん (my friend, Tanaka-san) or いしゃの おとうさん (my father, who is a doctor). In English we pause with a comma; in Japanese we link the role and the name smoothly with の!',
          'Power 4 is the magic Pronoun "One": Imagine you are in a shop pointing at shirts. Once everyone knows you are talking about shirts, you do not have to keep repeating シャツ (shatsu)! You can drop the noun and let の stand in as "one": わたしの (mine), あおいの (the blue one), ちいさいの (the small one). Just remember one golden edge case: with な-adjectives like しずか (quiet), you keep な before の → しずかなの (the quiet one).'
        ],
        comparison: {
          leftLabel: 'Full Noun Phrase',
          leftText: 'あかい リンゴ (a red apple) / わたしの カバン (my bag)',
          rightLabel: 'Shortcut with の ("one")',
          rightText: 'あかいの (the red one) / わたしの (mine)'
        },
        takeaway: 'Use の for ownership, categories, role+name pairs, and as a sleek "one" replacement when the noun is already obvious.'
      },
      {
        kind: 'builder',
        heading: 'Snapping Nouns Together with の',
        formula: '[Modifier A] + の + [Core Noun B]   OR   [Adjective] + の ("one")',
        formulaMeaning: 'Narrow down a noun with AのB, or replace an obvious noun with の.',
        whyItWorks: 'Because the main noun always sits on the right, the listener knows how to categorize the phrase before reaching the core object.',
        examples: [
          {
            japanese: 'これは にほんの おちゃです。',
            romaji: 'Kore wa nihon no ocha desu.',
            english: 'This is Japanese tea (tea from Japan).',
            breakdown: 'にほん (Japan) + の + おちゃ (tea). Origin/category の.'
          },
          {
            japanese: 'ともだちの ゆみさんは がくせいです。',
            romaji: 'Tomodachi no Yumi-san wa gakusei desu.',
            english: 'My friend Yumi is a student.',
            breakdown: 'ともだち (friend) + の + ゆみさん (Yumi). Both words describe the same person (apposition).'
          },
          {
            japanese: 'その おおきいのを ください。',
            romaji: 'Sono ookii no o kudasai.',
            english: 'Please give me that big one.',
            breakdown: 'おおきい (big) + の (one) + を (object) + ください (please give me).'
          }
        ]
      },
      {
        kind: 'items',
        heading: 'Everyday Phrases Powered by の',
        intro: 'Hear how natural の sounds across ownership, categories, titles, and shopping shortcuts.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch282-nihongo-sensei',
            japanese: 'にほんごの せんせい',
            romaji: 'nihongo no sensei',
            english: 'Japanese language teacher',
            whyAndHow: 'Category の: tells you what subject the teacher teaches.',
            audioText: 'にほんごの せんせい'
          },
          {
            id: 'ch282-watashi-no',
            japanese: 'わたしの',
            romaji: 'watashi no',
            english: 'mine / my one',
            whyAndHow: 'When the object is already on the table, you can stop right at わたしの without repeating the noun.',
            audioText: 'わたしの'
          },
          {
            id: 'ch282-akai-no',
            japanese: 'あかいの',
            romaji: 'akai no',
            english: 'the red one',
            whyAndHow: 'Attach の directly to an い-adjective like あかい (red) to say "the red one."',
            audioText: 'あかいの'
          },
          {
            id: 'ch282-shizuka-nano',
            japanese: 'しずかなの',
            romaji: 'shizuka na no',
            english: 'the quiet one',
            whyAndHow: 'Edge case! な-adjectives keep their な before の: しずか + な + の.',
            audioText: 'しずかなの'
          },
          {
            id: 'ch282-tomodachi-no',
            japanese: 'ともだちの けんさん',
            romaji: 'tomodachi no Ken-san',
            english: 'my friend Ken',
            whyAndHow: 'Apposition の connects a relationship or job title directly to a person’s name.',
            audioText: 'ともだちの けんさん'
          },
          {
            id: 'ch282-nihon-no-hon',
            japanese: 'にほんの ほん',
            romaji: 'nihon no hon',
            english: 'a book from/about Japan',
            whyAndHow: 'Compare にほんの ほん (a Japanese book / book from Japan) with にほんごの ほん (a book written in Japanese).',
            audioText: 'にほんの ほん'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Watch Out: Don’t Put の After い-Adjectives Before a Noun!',
        tipTitle: 'The Classic Beginner Over-Glue Mistake',
        body: [
          'Once learners fall in love with の, they sometimes try to glue EVERYTHING together with it—even adjectives! In Japanese, い-adjectives (like おおきい big, あたらしい new, おいしい delicious) already have a built-in connector at the end, so they snap directly onto nouns without の.',
          'Saying おおきいの いぬ sounds unnatural—just say おおきい いぬ (a big dog). You ONLY add の to an adjective when you are replacing the noun ("the big one" = おおきいの).'
        ],
        commonMistake: {
          wrong: 'あかい の くるま (putting の between an い-adjective and a noun)',
          right: 'あかい くるま (a red car) / あかいの (the red one)',
          why: 'い-adjectives connect directly to nouns. Use の after an adjective only when the noun itself is dropped.'
        }
      },
      {
        kind: 'workbook_order',
        heading: 'Assemble the の Phrases',
        instructions: 'Put the tiles in the correct modifier-first, core-noun-last Japanese order.',
        exercises: [
          {
            englishPrompt: 'This is my friend Sakura’s umbrella.',
            tiles: ['かさです。', 'これは', 'さくらさんの', 'ともだちの'],
            correctSentence: 'これは ともだちの さくらさんの かさです。',
            romaji: 'Kore wa tomodachi no Sakura-san no kasa desu.',
            explanation: 'First apposition (ともだちの さくらさん = my friend Sakura), then possession (の かさ = ’s umbrella).'
          },
          {
            englishPrompt: 'Please give me that blue one.',
            tiles: ['ください。', 'あおい', 'のを', 'その'],
            correctSentence: 'その あおい のを ください。',
            romaji: 'Sono aoi no o kudasai.',
            explanation: 'その (that) + あおい の (blue one) + を (object) + ください (please give me).'
          },
          {
            englishPrompt: 'Mr. Tanaka is an English teacher.',
            tiles: ['せんせいです。', 'たなかさんは', 'えいごの'],
            correctSentence: 'たなかさんは えいごの せんせいです。',
            romaji: 'Tanaka-san wa eigo no sensei desu.',
            explanation: 'Category first (えいごの = English), then core noun (せんせい = teacher).'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'In the phrase "にほんごの ほん," which word is the core object you are holding?',
        audioText: 'にほんごの ほん',
        options: [
          { label: 'ほん (book)', sublabel: 'Core noun is on the right', isCorrect: true },
          { label: 'にほんご (Japanese)', sublabel: 'Modifier', isCorrect: false },
          { label: 'の', sublabel: 'Connector', isCorrect: false }
        ],
        gentleTip: 'In [A の B], the main thing is always B on the right; A on the left narrows it down.'
      },
      {
        prompt: 'How do you say "the red one" when pointing at an apple?',
        audioText: 'あかいの',
        options: [
          { label: 'あかいの', sublabel: 'akai no', isCorrect: true },
          { label: 'あかいの リンゴ', sublabel: 'Redundant の', isCorrect: false },
          { label: 'の あかい', sublabel: 'Wrong order', isCorrect: false }
        ],
        gentleTip: 'Attach の directly to あかい to replace the noun ("the red one").'
      },
      {
        prompt: 'What does "ともだちの けんさん" mean?',
        audioText: 'ともだちの けんさん',
        options: [
          { label: 'My friend Ken', sublabel: 'Apposition: same person', isCorrect: true },
          { label: 'Ken’s friend', sublabel: 'Different person', isCorrect: false },
          { label: 'Ken’s teacher', sublabel: 'Teacher', isCorrect: false }
        ],
        gentleTip: 'Careful! "Ken’s friend" is けんさんの ともだち, while "my friend Ken" is ともだちの けんさん.'
      }
    ]
  },

  {
    id: 'vol1-ch283',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 283,
    title: 'Deep Dive: Complete KO-SO-A-DO Psychology (Physical Space, Memory & Politeness)',
    subtitle: 'Go way beyond "this and that"—discover how Japanese maps space, shared memories, and even social warmth using four tiny prefixes.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Two Bubbles, Not One: Why Japanese Splits "That" into SO and A',
        body: [
          'In English, we divide the entire universe into just two zones: "this" (close to me) and "that" (everything else). Japanese, however, draws the map from a conversation-first point of view! Instead of two zones, Japanese draws THREE physical zones plus one question zone: こ (KO), そ (SO), あ (A), and ど (DO).',
          'Picture you and a friend standing a few feet apart talking. Everything inside YOUR personal bubble—your phone in your hand, the cup in front of you—belongs to こ (KO): これ (this thing), ここ (here), この (this ~). Everything inside YOUR LISTENER’S bubble—the book they are holding, the chair they are sitting in—belongs to そ (SO): それ (that near you), そこ (there by you), その (that ~ near you).',
          'Now look far away, outside BOTH of your bubbles—a mountain in the distance, a café across the street, or a bird in the sky that you both can see. That shared "far from both of us" zone belongs to あ (A): あれ (that over there), あそこ (over there), あの (that ~ over there).',
          'And what if you cannot find something or do not know which one it is? That is the question zone ど (DO): どれ (which one), どこ (where), どの (which ~). Notice the magical symmetry: every single word in the system swaps ONLY its first sound (ko-, so-, a-, do-) while keeping the rest identical!'
        ],
        comparison: {
          leftLabel: 'English 2-Way Split',
          leftText: 'This (near me) vs. That (everything else).',
          rightLabel: 'Japanese 3-Way + Question Split',
          rightText: 'こ (near speaker) · そ (near listener) · あ (far from both) · ど (question).'
        },
        takeaway: 'Ask yourself whose bubble the item is in: mine (こ), yours (そ), far from both of us (あ), or unknown (ど).'
      },
      {
        kind: 'concept',
        heading: 'Invisible Space: How KO-SO-A-DO Works in Stories, Memory, and Politeness',
        body: [
          'Here is the mind-blowing part that makes intermediate Japanese suddenly click early: KO-SO-A-DO is not just for physical rooms—it also maps TIME, MEMORY, and SOCIAL RESPECT! Suppose a friend tells you, "I went to a great ramen shop yesterday." You have never been there, so it lives only in your friend’s head (the listener’s bubble!). So you respond with そ: "What is THAT shop’s name?" (その おみせの なまえは なんですか).',
          'Now suppose BOTH you and your friend went to Kyoto together last summer. That memory belongs to both of you equally, sitting out in your shared mental space! When reminiscing about a shared memory, Japanese always uses あ: "THAT trip was fun, wasn’t it!" (あの りょこうは たのしかったですね). Using その for a shared memory sounds cold, as if you forgot you were there too!',
          'And what about politeness? Suppose a shop clerk points toward a fitting room or a restroom. Even if the restroom is right next to the clerk, saying ここ or そこ can feel a bit too blunt. Switching to the directional family—こちら (this way / this person), そちら (your way / you), あちら (that way), どちら (which way)—instantly softens your tone and sounds warm, respectful, and hospitable.',
          'That is why on the phone or in an office, people introduce themselves as こちらこそ (same here / on my side) or ask どちらさまですか (Who may I ask is calling?) instead of blunt だれですか. Learning こちら・そちら・あちら・どちら gives you instant polite polish!'
        ],
        comparison: {
          leftLabel: 'そ in Conversation (One-Sided Info)',
          leftText: 'Something only the listener knows, or something just mentioned.',
          rightLabel: 'あ in Conversation (Shared Memory)',
          rightText: 'Something both speaker and listener know and remember together.'
        },
        takeaway: 'Use そ for things only one person knows, あ for shared memories, and こちら/そちら/あちら/どちら for polite directions and people.'
      },
      {
        kind: 'items',
        heading: 'The Complete KO-SO-A-DO Matrix',
        intro: 'See how four prefixes unlock sixteen essential words in one clean pattern.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch283-kore-family',
            japanese: 'これ・それ・あれ・どれ',
            romaji: 'kore · sore · are · dore',
            english: 'this one · that one (near you) · that one (over there) · which one?',
            whyAndHow: 'Stand-alone pronouns! They NEVER sit directly before a noun—they replace the noun completely.',
            audioText: 'これ、それ、あれ、どれ'
          },
          {
            id: 'ch283-kono-family',
            japanese: 'この・その・あの・どの',
            romaji: 'kono · sono · ano · dono',
            english: 'this [noun] · that [noun] · that [noun] over there · which [noun]?',
            whyAndHow: 'Always glue directly onto a noun! Say この ほん (this book), NEVER これ ほん.',
            audioText: 'この、その、あの、どの'
          },
          {
            id: 'ch283-koko-family',
            japanese: 'ここ・そこ・あそこ・どこ',
            romaji: 'koko · soko · asoko · doko',
            english: 'here · there (near you) · over there · where?',
            whyAndHow: 'Place words! Watch the one tiny irregular spelling: あそこ (asoko), not "ako."',
            audioText: 'ここ、そこ、あそこ、どこ'
          },
          {
            id: 'ch283-kochira-family',
            japanese: 'こちら・そちら・あちら・どちら',
            romaji: 'kochira · sochira · achira · dochira',
            english: 'this way · that way · over that way · which way?',
            whyAndHow: 'Direction + extra-polite way to refer to places, options ("which of the two?"), or people.',
            audioText: 'こちら、そちら、あちら、どちら'
          },
          {
            id: 'ch283-kou-family',
            japanese: 'こう・そう・ああ・どう',
            romaji: 'kou · sou · aa · dou',
            english: 'like this · like that · like that (far/shared) · how?',
            whyAndHow: 'Manner words! You already know そうですか (Is that so?) and どうですか (How is it?).',
            audioText: 'こう、そう、ああ、どう'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Choosing これ vs. この in Half a Second',
        formula: '[これ/それ/あれ] + は ...   vs.   [この/その/あの] + [Noun] + は ...',
        formulaMeaning: 'Pronouns stand alone; modifiers must hug a noun.',
        whyItWorks: 'Thinking of の inside この as the noun-connector の makes it impossible to mix them up: この always needs a noun right after it!',
        examples: [
          {
            japanese: 'これは わたしの ペンです。',
            romaji: 'Kore wa watashi no pen desu.',
            english: 'This is my pen.',
            breakdown: 'これ stands alone before は because no noun follows it.'
          },
          {
            japanese: 'この ペンは わたしのです。',
            romaji: 'Kono pen wa watashi no desu.',
            english: 'This pen is mine.',
            breakdown: 'この hugs the noun ペン, and わたしの means "mine."'
          },
          {
            japanese: 'おてあらいは あちらです。',
            romaji: 'Otearai wa achira desu.',
            english: 'The restroom is that way (polite).',
            breakdown: 'あちら sounds gentler and more hospitable than あそこ.'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'At a Stationery Shop: KO-SO-A-DO in Real Time',
        setting: 'A customer is looking at fountain pens near the counter while the clerk helps.',
        lines: [
          {
            speaker: 'Customer',
            japanese: 'すみません。その あおい ペンを みせて ください。',
            romaji: 'Sumimasen. Sono aoi pen o misete kudasai.',
            english: 'Excuse me. Please show me that blue pen (near you).'
          },
          {
            speaker: 'Clerk',
            japanese: 'はい、こちらですね。どうぞ。',
            romaji: 'Hai, kochira desu ne. Douzo.',
            english: 'Yes, this one here, right? Here you go.'
          },
          {
            speaker: 'Customer',
            japanese: 'ありがとうございます。あ、あそこの くろいのも いいですか。',
            romaji: 'Arigatou gozaimasu. A, asoko no kuroi no mo ii desu ka.',
            english: 'Thank you. Oh, may I also see the black one over there?'
          },
          {
            speaker: 'Clerk',
            japanese: 'もちろんです。どちらが おすきですか。',
            romaji: 'Mochiron desu. Dochira ga o-suki desu ka.',
            english: 'Of course! Which one do you like?'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Why Pointing at People with あれ or あそこ Is Rude',
        tipTitle: 'Always Upgrade to あのかた / あちら',
        body: [
          'In casual English, people sometimes point and say "Who is that?" In Japanese, calling a person あれ (that thing) or これ (this thing) sounds like you are treating a human being like a piece of furniture! Even あの ひと (that person) can feel a bit casual when talking about a teacher, boss, or customer.',
          'Whenever you want to refer to someone politely, use あの かた (that person, polite) or こちら (this person right here, such as when introducing a colleague: こちらは たなかさんです = This is Tanaka-san).'
        ],
        commonMistake: {
          wrong: 'これは たなかさんです。',
          right: 'こちらは たなかさんです。',
          why: 'これ is only for objects; use こちら when introducing a person.'
        }
      },
      {
        kind: 'workbook_fill',
        heading: 'Pick the Right KO-SO-A-DO Word',
        instructions: 'Read the physical or social situation carefully and choose the best word.',
        exercises: [
          {
            prompt: 'You are holding a notebook in your own hand and naming it:',
            sentenceWithBlank: '＿＿＿ ノートは あたらしいです。',
            options: ['この', 'これ', 'その'],
            answer: 'この',
            explanation: 'Because ノート (notebook) follows right after, you need この (not これ), and because it is in your hand, use こ.'
          },
          {
            prompt: 'A friend tells you about a movie they saw alone yesterday. You ask about it:',
            sentenceWithBlank: '＿＿＿ えいがは おもしろかったですか。',
            options: ['その', 'あの', 'この'],
            answer: 'その',
            explanation: 'Only your friend knows the movie (it is in the listener’s mental bubble), so you use その.'
          },
          {
            prompt: 'You and a friend are looking at a tall building far across the park:',
            sentenceWithBlank: '＿＿＿は なんの ビルですか。',
            options: ['あれ', 'それ', 'あの'],
            answer: 'あれ',
            explanation: 'Far from both of you = あ, and since は follows directly with no noun, use あれ.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which word MUST be followed directly by a noun (like ほん or カバン)?',
        audioText: 'この ほん',
        options: [
          { label: 'この / その / あの', sublabel: 'Noun modifiers', isCorrect: true },
          { label: 'これ / それ / あれ', sublabel: 'Stand-alone pronouns', isCorrect: false },
          { label: 'ここ / そこ / あそこ', sublabel: 'Place words', isCorrect: false }
        ],
        gentleTip: 'Think of the の at the end of この・その・あの as reaching out to hold a noun!'
      },
      {
        prompt: 'How do you politely introduce your friend Tanaka-san to someone?',
        audioText: 'こちらは たなかさんです。',
        options: [
          { label: 'こちらは たなかさんです。', sublabel: 'Polite こちら', isCorrect: true },
          { label: 'これは たなかさんです。', sublabel: 'Object pronoun これ', isCorrect: false },
          { label: 'ここは たなかさんです。', sublabel: 'Place ここ', isCorrect: false }
        ],
        gentleTip: 'Never use これ for people—always use こちら when introducing someone!'
      },
      {
        prompt: 'Which prefix do you use when reminiscing about a trip you and your friend took TOGETHER?',
        audioText: 'あの りょこうは たのしかったですね。',
        options: [
          { label: 'あ〜 (あの)', sublabel: 'Shared memory', isCorrect: true },
          { label: 'そ〜 (その)', sublabel: 'Listener-only info', isCorrect: false },
          { label: 'ど〜 (どの)', sublabel: 'Question', isCorrect: false }
        ],
        gentleTip: 'Shared memories live in the あ zone because both speaker and listener know them well.'
      }
    ]
  },

  {
    id: 'vol1-ch284',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 284,
    title: 'Deep Dive: Numbers, Counters & Yen Prices in Real Japanese Shops',
    subtitle: 'Count smoothly up to 10,000+, master Japanese Yen prices without decimal panic, and learn why Japanese counts flat, round, and long objects differently.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'How Japanese Builds Big Numbers: The 10,000 (万) Shift',
        body: [
          'Numbers 1 through 10 in Japanese are cheerful and rhythmic: いち (1), に (2), さん (3), よん/し (4), ご (5), ろく (6), なな/しち (7), はち (8), きゅう/く (9), じゅう (10). Once you know 1–10, you already know 11–99! Why? Because Japanese builds numbers like Lego math: 11 is literally "10 + 1" (じゅういち), 20 is "2 × 10" (にじゅう), and 45 is "4 × 10 + 5" (よんじゅうご).',
          'Next come hundreds (ひゃく hyaku) and thousands (せん sen). Keep an eye on a few sound-smoothers that make fast speech easier on the tongue: 300 is さんびゃく (sanbyaku), 600 is ろっぴゃく (roppyaku), and 800 is はっぴゃく (happyaku). For thousands, 3,000 is さんぜん (sanzen) and 8,000 is はっせん (hassen).',
          'Now here is the biggest secret for reading Japanese price tags like a pro: English groups big numbers by THREE zeros (thousand → million → billion), while Japanese groups big numbers by FOUR zeros! The magic wall is 10,000 = いちまん (ichiman). So 20,000 yen is にまんえん (2 × 10,000), and 50,000 yen is ごまんえん.',
          'Why does this matter when you visit Japan? Because 100 yen is roughly like a dollar (or a small bill), so everyday prices in cafés, train stations, and electronics shops jump into the thousands and ten-thousands quickly! Once you train your eye to mentally put a comma after FOUR digits from the right (1,0000 = ichiman), reading ¥12,800 becomes effortless: いちまん にせん はっぴゃく えん!'
        ],
        comparison: {
          leftLabel: 'English Grouping (3 Zeros)',
          leftText: '10,000 = "ten thousand" (10 × 1,000)',
          rightLabel: 'Japanese Grouping (4 Zeros)',
          rightText: '1,0000 = いちまん (1 × 10,000)'
        },
        takeaway: 'Build 11–99 like simple math, learn the sound-smoothers (300, 600, 800, 3000, 8000), and remember that 10,000 is いちまん.'
      },
      {
        kind: 'concept',
        heading: 'Why Japanese Uses "Counters" (And the Universal Rescue Counter つ)',
        body: [
          'In English, you do not say "two papers" or "three breads" as easily as "two SHEETS of paper" or "three LOAVES of bread." Japanese takes that exact idea and turns it into a gentle, visual system called counters! Whenever you count objects in Japanese, you attach a tiny shape-tag to the number.',
          'For example, thin flat things (paper, tickets, shirts, plates) use 〜まい (mai): いちまい, にまい, さんまい. Long, cylindrical things (pens, bottles, umbrellas, bananas) use 〜ほん / 〜ぼん / 〜ぽん: いっぽん (1), にほん (2), さんぼん (3). Small machines and vehicles (cars, bikes, laptops) use 〜だい (dai), and small animals use 〜ひき / 〜びき / 〜ぴき.',
          'Wait—what if you are standing in a bakery or convenience store and your brain blanks on the exact counter for a rice ball or an apple? Do not freeze! Japanese has a wonderful universal native counter for general objects from 1 to 10: ひとつ (1), ふたつ (2), みっつ (3), よっつ (4), いつつ (5), むっつ (6), ななつ (7), やっつ (8), ここのつ (9), とお (10).',
          'Using ひとつ, ふたつ, みっつ works for apples, cakes, chairs, questions, and almost any everyday item when you are ordering or shopping. Plus, you will hear it at every restaurant when the host asks how many people are in your party—except for people, 1 and 2 are ひとり (1 person) and ふたり (2 people), and then さんにん (3 people), よにん (4 people)!'
        ],
        comparison: {
          leftLabel: 'Shape-Specific Counters',
          leftText: '〜まい (flat) · 〜ほん (long) · 〜ひき (small animals) · 〜だい (machines)',
          rightLabel: 'Universal Rescue Counter (1–10)',
          rightText: 'ひとつ, ふたつ, みっつ, よっつ... works for almost any everyday item!'
        },
        takeaway: 'Learn 〜まい, 〜ほん, and 〜にん for daily life, and keep ひとつ・ふたつ・みっつ in your pocket as your universal backup!'
      },
      {
        kind: 'items',
        heading: 'Essential Numbers, Yen & Shop Counters',
        intro: 'Practice these high-frequency numbers and counters out loud so prices and orders roll off your tongue.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch284-hyaku-sen-man',
            japanese: 'ひゃく・せん・いちまん',
            romaji: 'hyaku · sen · ichiman',
            english: '100 · 1,000 · 10,000',
            whyAndHow: 'The three big pillars of Japanese prices. Remember: 300 is さんびゃく, 600 is ろっぴゃく, 800 is はっぴゃく.',
            audioText: 'ひゃく、せん、いちまん'
          },
          {
            id: 'ch284-en',
            japanese: '〜えん',
            romaji: '~en',
            english: 'Japanese Yen',
            whyAndHow: 'Written 円, pronounced "en" (no Y sound in Japanese!). Example: ごひゃくえん = 500 yen.',
            audioText: 'ごひゃくえん'
          },
          {
            id: 'ch284-hitotsu',
            japanese: 'ひとつ・ふたつ・みっつ',
            romaji: 'hitotsu · futatsu · mittsu',
            english: '1 thing · 2 things · 3 things',
            whyAndHow: 'Your best friend at bakeries and cafés: これを ふたつ ください (Two of these, please).',
            audioText: 'ひとつ、ふたつ、みっつ'
          },
          {
            id: 'ch284-nin',
            japanese: 'ひとり・ふたり・さんにん',
            romaji: 'hitori · futari · sannin',
            english: '1 person · 2 people · 3 people',
            whyAndHow: '1 and 2 use special native words (ひとり, ふたり); from 3 upward, attach 〜にん.',
            audioText: 'ひとり、ふたり、さんにん'
          },
          {
            id: 'ch284-mai',
            japanese: 'いちまい・にまい・さんまい',
            romaji: 'ichimai · nimai · sanmai',
            english: '1, 2, 3 flat things (tickets, shirts, plates)',
            whyAndHow: 'Super clean—no sound changes! Just number + まい.',
            audioText: 'いちまい、にまい、さんまい'
          },
          {
            id: 'ch284-hon',
            japanese: 'いっぽん・にほん・さんぼん',
            romaji: 'ippon · nihon · sanbon',
            english: '1, 2, 3 long things (bottles, pens, umbrellas)',
            whyAndHow: 'Watch the 1-3-6-8-10 rhythm: いっぽん (p), にほん (h), さんぼん (b).',
            audioText: 'いっぽん、にほん、さんぼん'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Ordering and Asking Prices in Real Shops',
        formula: '[Item] を [Number + Counter] ください。   /   [Item] は いくらですか。',
        formulaMeaning: 'Notice that the counter sits AFTER the particle を, right before ください!',
        whyItWorks: 'In Japanese, counters act like adverbs describing "how many" right before the verb (ください = please give me).',
        examples: [
          {
            japanese: 'この コーヒーは いくらですか。',
            romaji: 'Kono koohii wa ikura desu ka.',
            english: 'How much is this coffee?',
            breakdown: 'いくら (how much money) is the magic shopping question word.'
          },
          {
            japanese: 'りんごを みっつ ください。',
            romaji: 'Ringo o mittsu kudasai.',
            english: 'Please give me three apples.',
            breakdown: 'りんごを (apples [object]) + みっつ (three) + ください (please give).'
          },
          {
            japanese: 'きっぷを にまい おねがいします。',
            romaji: 'Kippu o nimai onegai shimasu.',
            english: 'Two tickets, please.',
            breakdown: 'きっぷ (tickets) are flat, so they use 〜まい. おねがいします is slightly softer and politer than ください.'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'At a Bakery in Kyoto',
        setting: 'Ken is buying pastries and iced tea for himself and a friend.',
        lines: [
          {
            speaker: 'Ken',
            japanese: 'すみません。この メロンパンは いくらですか。',
            romaji: 'Sumimasen. Kono meronpan wa ikura desu ka.',
            english: 'Excuse me. How much is this melon bread?'
          },
          {
            speaker: 'Clerk',
            japanese: 'ひとつ にひゃくえん です。',
            romaji: 'Hitotsu nihyaku-en desu.',
            english: 'One is 200 yen.'
          },
          {
            speaker: 'Ken',
            japanese: 'じゃあ、メロンパンを ふたつと、おちゃを にほん ください。',
            romaji: 'Jaa, meronpan o futatsu to, ocha o nihon kudasai.',
            english: 'Well then, two melon breads and two bottles of tea, please.'
          },
          {
            speaker: 'Clerk',
            japanese: 'ぜんぶで ななひゃくえん に なります。',
            romaji: 'Zenbu de nanahyaku-en ni narimasu.',
            english: 'Altogether that comes to 700 yen.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Why 4 and 9 Have Two Names (And Skipping Floor 4)',
        tipTitle: 'Superstition and Sound Clarity',
        body: [
          'You may have noticed that 4 can be よん (yon) or し (shi), 7 can be なな (nana) or しち (shichi), and 9 can be きゅう (kyuu) or く (ku). Why keep two names? Because し sounds identical to the word for "death" (死), and く sounds like "suffering" (苦)! In hospitals and older apartment buildings, room numbers sometimes even skip 4 and 9.',
          'Also, しち (7) and いち (1) sound very close in a noisy room, so when counting money, phone numbers, or people, Japanese speakers strongly prefer よん, なな, and きゅう for crystal-clear communication.'
        ],
        commonMistake: {
          wrong: 'しにん (saying "four people" with し)',
          right: 'よにん (yonin — 4 people)',
          why: 'Using し with 〜にん sounds like "dead person" (死人)! Always use よにん for four people.'
        }
      },
      {
        kind: 'workbook_fill',
        heading: 'Price & Counter Practice',
        instructions: 'Choose the right reading or counter for each real-world situation.',
        exercises: [
          {
            prompt: 'How do you read ¥3,800 out loud?',
            sentenceWithBlank: '3,800円 ＝ ＿＿＿ えん',
            options: ['さんぜん はっぴゃく', 'さんせん はちひゃく', 'さんびゃく はっせん'],
            answer: 'さんぜん はっぴゃく',
            explanation: '3,000 is さんぜん (sanzen) and 800 is はっぴゃく (happyaku).'
          },
          {
            prompt: 'Telling a restaurant host "There are 2 of us":',
            sentenceWithBlank: '＿＿＿ です。',
            options: ['ふたり', 'ににん', 'ふたつ'],
            answer: 'ふたり',
            explanation: 'People use special words for 1 (ひとり) and 2 (ふたり).'
          },
          {
            prompt: 'Ordering 1 bottle of water (long cylindrical object):',
            sentenceWithBlank: 'おみずを ＿＿＿ ください。',
            options: ['いっぽん', 'いちまい', 'ひとり'],
            answer: 'いっぽん',
            explanation: 'Bottles are long and cylindrical, so 1 bottle is いっぽん.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What is 10,000 in Japanese?',
        audioText: 'いちまん',
        options: [
          { label: 'いちまん (ichiman)', sublabel: '1 × 10,000', isCorrect: true },
          { label: 'じゅうせん (juusen)', sublabel: '10 × 1,000', isCorrect: false },
          { label: 'ひゃくせん (hyakusen)', sublabel: '100 × 1,000', isCorrect: false }
        ],
        gentleTip: 'Japanese groups large numbers by 4 zeros, so 10,000 gets its own unit: いちまん.'
      },
      {
        prompt: 'Which counter is the safest universal backup for 1, 2, 3 everyday items?',
        audioText: 'ひとつ、ふたつ、みっつ',
        options: [
          { label: 'ひとつ・ふたつ・みっつ', sublabel: 'Universal native counter', isCorrect: true },
          { label: 'ひとり・ふたり・さんにん', sublabel: 'Only for people', isCorrect: false },
          { label: 'いちまい・にまい・さんまい', sublabel: 'Only for flat things', isCorrect: false }
        ],
        gentleTip: 'ひとつ, ふたつ, みっつ works for apples, cakes, chairs, and almost anything when you are unsure!'
      },
      {
        prompt: 'How do you ask "How much is this?" in a Japanese shop?',
        audioText: 'これは いくらですか。',
        options: [
          { label: 'これは いくらですか。', sublabel: 'ikura = how much', isCorrect: true },
          { label: 'これは いくつですか。', sublabel: 'ikutsu = how many / age', isCorrect: false },
          { label: 'これは どれですか。', sublabel: 'dore = which one', isCorrect: false }
        ],
        gentleTip: 'Remember いくら (how much money) vs. いくつ (how many things).'
      }
    ]
  },

  {
    id: 'vol1-ch285',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 285,
    title: 'Deep Dive: Telling Time, Dates, Days of Month & Japanese Calendars',
    subtitle: 'Tell the exact hour and minute, navigate the tricky days of the month, and read Japanese dates from biggest to smallest.',
    tag: 'Grammar',
    pages: [
      {
        kind: 'concept',
        heading: 'Big-to-Small Time: Why Japanese Dates Never Confuse Anyone',
        body: [
          'Have you ever looked at a date like "04/05/2026" and wondered whether it meant April 5th or May 4th? Japanese solves that headache completely by following the exact same "big frame first, small detail last" rule you learned in Chapter 279!',
          'A full Japanese date ALWAYS goes: YEAR (〜ねん) → MONTH (〜がつ) → DAY (〜にち) → DAY OF WEEK (〜ようび) → TIME (〜じ 〜ふん). Look how logical that is: you start with the giant bucket (the year), zoom into the month, zoom into the day, and finally land on the exact minute.',
          'Months are wonderfully easy! You do NOT have to memorize twelve random words like January, February, March. Instead, take numbers 1 through 12 and attach 〜がつ (gatsu): いちがつ (January), にがつ (February), さんがつ (March), and so on! Only watch three numbers for smooth pronunciation: April is しがつ (shigatsu, never "yongatsu"), July is しちがつ (shichigatsu), and September is くがつ (kugatsu, never "kyuugatsu").',
          'For telling clock time, attach 〜じ (ji) for the hour and 〜ふん / 〜ぷん (fun / pun) for the minutes. Watch the three special hours: 4 o’clock is よじ (yoji, not yonji), 7 o’clock is しちじ (shichiji), and 9 o’clock is くじ (kuji). Half past is simply はん (han = half), so 3:30 is さんじ はん!'
        ],
        comparison: {
          leftLabel: 'US / UK Date Confusion',
          leftText: 'MM/DD/YYYY vs. DD/MM/YYYY',
          rightLabel: 'Japanese Logical Order',
          rightText: 'YYYY年 MM月 DD日 (Big → Medium → Small)'
        },
        takeaway: 'Japanese dates always zoom from Year → Month → Day → Time, and months are just Number + がつ!'
      },
      {
        kind: 'concept',
        heading: 'The Secret of Days 1–10: Why the First Ten Days Sound Different',
        body: [
          'If months are effortless, why do learners stumble on the days of the month? Because the first TEN days of every month (plus the 14th, 20th, and 24th) use ancient native Japanese counting words instead of the regular 1-2-3 numbers!',
          'Picture ancient farmers looking up at the moon. The 1st day of the new month was ついたち (tsuitachi — literally "moon-standing"). Days 2 through 10 follow the old native counting rhythm you saw in ふたつ・みっつ, ending in 〜か (ka, meaning "day"): ふつか (2nd), みっか (3rd), よっか (4th), いつか (5th), むいか (6th), なのか (7th), ようか (8th), ここのか (9th), とおか (10th).',
          'From the 11th onward, almost every day switches back to easy regular numbers + にち: じゅういちにち (11th), じゅうににち (12th), じゅうさんにち (13th)... Only three outliers borrow the old rhythm: じゅうよっか (14th), はつか (20th — a special word!), and にじゅうよっか (24th).',
          'And here is a super handy bonus: those exact same words (ふつか, みっか, よっか...) also mean "2 days, 3 days, 4 days" when talking about how long a trip lasts! Only the 1st is different: ついたち is "the 1st of the month," while いちにち is "one whole day."'
        ],
        comparison: {
          leftLabel: 'Days 1–10 (Native 〜か Rhythm)',
          leftText: 'ついたち, ふつか, みっか, よっか, いつか, むいか, なのか, ようか, ここのか, とおか',
          rightLabel: 'Days 11–31 (Regular 〜にち)',
          rightText: 'じゅういちにち, じゅうににち... (watch 14th よっか, 20th はつか, 24th よっか)'
        },
        takeaway: 'Learn the rhythmic 1–10 chant (ついたち to とおか) plus 20th (はつか), and the rest of the calendar falls right into place.'
      },
      {
        kind: 'items',
        heading: 'Days of the Week & Key Time Words',
        intro: 'Each day of the week is named after an element of nature—sun, moon, fire, water, wood, gold, and earth!',
        itemType: 'vocab',
        items: [
          {
            id: 'ch285-nichiyoubi',
            japanese: 'にちようび',
            romaji: 'nichiyoubi',
            english: 'Sunday (Sun day)',
            whyAndHow: 'にち = sun. Easy to remember: Sun-day!',
            audioText: 'にちようび'
          },
          {
            id: 'ch285-getsuyoubi',
            japanese: 'げつようび',
            romaji: 'getsuyoubi',
            english: 'Monday (Moon day)',
            whyAndHow: 'げつ = moon. Just like "Moon-day" in English!',
            audioText: 'げつようび'
          },
          {
            id: 'ch285-kayoubi',
            japanese: 'かようび・すいようび・もくようび',
            romaji: 'kayoubi · suiyoubi · mokuyoubi',
            english: 'Tuesday (Fire) · Wednesday (Water) · Thursday (Wood)',
            whyAndHow: 'か (fire), すい (water), もく (wood/tree). Picture fire melting ice into water to grow a tree!',
            audioText: 'かようび、すいようび、もくようび'
          },
          {
            id: 'ch285-kinyoubi',
            japanese: 'きんようび・どようび',
            romaji: 'kinyoubi · doyoubi',
            english: 'Friday (Gold) · Saturday (Earth)',
            whyAndHow: 'きん (gold/payday!) and ど (earth/soil).',
            audioText: 'きんようび、どようび'
          },
          {
            id: 'ch285-gozen-gogo',
            japanese: 'ごぜん / ごご',
            romaji: 'gozen / gogo',
            english: 'AM (before noon) / PM (after noon)',
            whyAndHow: 'Unlike English, ごぜん and ごご sit BEFORE the hour: ごぜん くじ = 9:00 AM.',
            audioText: 'ごぜん くじ'
          },
          {
            id: 'ch285-nanji-nannichi',
            japanese: 'なんじ / なんにち',
            romaji: 'nanji / nannichi',
            english: 'What time? / What day of the month?',
            whyAndHow: 'Ask いま なんじですか (What time is it now?) and きょうは なんにちですか (What is today’s date?).',
            audioText: 'いま なんじですか。'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Pinning Events onto the Clock with に',
        formula: '[Specific Time / Day] + に + [Action Verb]',
        formulaMeaning: 'Specific clock times and calendar dates take the pin-point particle に; relative words like きょう and まいにち do NOT.',
        whyItWorks: 'Think of に as a thumbtack pinning an event onto a calendar square or clock face. Words like "today" or "every day" move with you, so you cannot thumbtack them!',
        examples: [
          {
            japanese: 'まいあさ しちじに おきます。',
            romaji: 'Maiasa shichiji ni okimasu.',
            english: 'Every morning, I wake up at 7:00.',
            breakdown: 'まいあさ (every morning — NO に) + しちじに (at 7:00 — thumbtack に) + おきます (wake up).'
          },
          {
            japanese: 'しがつ ついたちに にほんへ いきます。',
            romaji: 'Shigatsu tsuitachi ni Nihon e ikimasu.',
            english: 'I am going to Japan on April 1st.',
            breakdown: 'しがつ ついたち (April 1st) + に (on) + にほんへ (to Japan) + いきます (go).'
          },
          {
            japanese: 'ごご よじ はんに あいましょう。',
            romaji: 'Gogo yoji han ni aimashou.',
            english: 'Let’s meet at 4:30 PM.',
            breakdown: 'ごご (PM) + よじ はん (4:30) + に (at) + あいましょう (let’s meet).'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Making Weekend Plans',
        setting: 'Yuki and Tom are checking their calendars after class.',
        lines: [
          {
            speaker: 'Tom',
            japanese: 'ゆきさん、きょうは なんにちですか。',
            romaji: 'Yuki-san, kyou wa nannichi desu ka.',
            english: 'Yuki, what is today’s date?'
          },
          {
            speaker: 'Yuki',
            japanese: 'きょうは ごがつ なのか、もくようびですよ。',
            romaji: 'Kyou wa gogatsu nanoka, mokuyoubi desu yo.',
            english: 'Today is May 7th, Thursday.'
          },
          {
            speaker: 'Tom',
            japanese: 'じゃあ、あさっての どようびに えいがを みませんか。',
            romaji: 'Jaa, asatte no doyoubi ni eiga o mimasen ka.',
            english: 'Well then, won’t you watch a movie with me on Saturday, the day after tomorrow?'
          },
          {
            speaker: 'Yuki',
            japanese: 'いいですね！ごご にじに えきで あいましょう。',
            romaji: 'Ii desu ne! Gogo niji ni eki de aimashou.',
            english: 'Sounds great! Let’s meet at the station at 2:00 PM.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Why Japan Has Two Year Systems (2026 & Reiwa 8)',
        tipTitle: 'Imperial Eras on Official Forms and Coins',
        body: [
          'When you look at a Japanese coin, a train ticket, or a form at city hall, you might see a year like 令和8年 (Reiwa 8) instead of 2026! Japan uses both the international Western year (西暦 seireki) and the traditional Imperial Era name (元号 gengou), which resets to Year 1 whenever a new emperor takes the throne.',
          'The current era is Reiwa (令和), which began in 2019 (Reiwa 1). Before that was Heisei (1989–2019) and Showa (1926–1989). Knowing how to read both systems means you will never be surprised at a bank or post office!'
        ],
        commonMistake: {
          wrong: 'きょうに ともだちと あいます。',
          right: 'きょう ともだちと あいます。',
          why: 'Relative time words (きょう today, あした tomorrow, きのう yesterday, まいにち every day) NEVER take に.'
        }
      },
      {
        kind: 'workbook_order',
        heading: 'Build the Date & Time Sentences',
        instructions: 'Arrange the tiles from big time frame to final action.',
        exercises: [
          {
            englishPrompt: 'I wake up at 7:30 AM every morning.',
            tiles: ['おきます。', 'しちじ はんに', 'まいあさ', 'ごぜん'],
            correctSentence: 'まいあさ ごぜん しちじ はんに おきます。',
            romaji: 'Maiasa gozen shichiji han ni okimasu.',
            explanation: 'まいあさ (no に) + ごぜん (AM before hour) + しちじ はんに (7:30 + に) + おきます.'
          },
          {
            englishPrompt: 'My birthday is September 20th.',
            tiles: ['はつかです。', 'わたしの', 'くがつ', 'たんじょうびは'],
            correctSentence: 'わたしの たんじょうびは くがつ はつかです。',
            romaji: 'Watashi no tanjoubi wa kugatsu hatsuka desu.',
            explanation: 'September is くがつ (not kyuugatsu), and the 20th is the special word はつか.'
          },
          {
            englishPrompt: 'Let’s meet at the café on Sunday at 4:00.',
            tiles: ['あいましょう。', 'にちようびの', 'カフェで', 'よじに'],
            correctSentence: 'にちようびの よじに カフェで あいましょう。',
            romaji: 'Nichiyoubi no yoji ni kafe de aimashou.',
            explanation: 'にちようびの よじに (Sunday at 4:00) + カフェで (at the café) + あいましょう.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'How do you say "4:00" in Japanese?',
        audioText: 'よじ',
        options: [
          { label: 'よじ (yoji)', sublabel: 'Special short reading', isCorrect: true },
          { label: 'よんじ (yonji)', sublabel: 'Too long', isCorrect: false },
          { label: 'しじ (shiji)', sublabel: 'Sounds like another word', isCorrect: false }
        ],
        gentleTip: 'Watch the three special hours: 4 is よじ, 7 is しちじ, and 9 is くじ.'
      },
      {
        prompt: 'What is the 1st day of the month called?',
        audioText: 'ついたち',
        options: [
          { label: 'ついたち (tsuitachi)', sublabel: '1st of the month', isCorrect: true },
          { label: 'いちにち (ichinichi)', sublabel: 'One whole day (duration)', isCorrect: false },
          { label: 'いっか (ikka)', sublabel: 'One lesson', isCorrect: false }
        ],
        gentleTip: 'ついたち means the 1st of the month; いちにち means a duration of one day.'
      },
      {
        prompt: 'Which time word should NEVER have に after it?',
        audioText: 'あした いきます。',
        options: [
          { label: 'あした (tomorrow)', sublabel: 'Relative time word', isCorrect: true },
          { label: 'よじ (4 o’clock)', sublabel: 'Specific clock time', isCorrect: false },
          { label: 'どようび (Saturday)', sublabel: 'Day of week', isCorrect: false }
        ],
        gentleTip: 'Relative words like きょう, きのう, あした, and まいにち never take に!'
      }
    ]
  },

  {
    id: 'vol1-ch286',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 286,
    title: 'Deep Dive: Existence (あります vs. います) & Spatial Prepositions',
    subtitle: 'Say what is in the room, tell living beings from objects, and describe "on top of, under, next to, and inside" in natural Japanese.',
    tag: 'Verbs',
    pages: [
      {
        kind: 'concept',
        heading: 'Heartbeat vs. No Heartbeat: Why Japanese Has Two Verbs for "There Is"',
        body: [
          'In English, we use the exact same phrase—"There is..." or "There are..."—whether we are talking about a coffee cup on a table, a cat under a chair, or an appointment tomorrow. Japanese pauses for a split second and asks one warm, intuitive question: "Can this thing move on its own? Does it have a heartbeat or spirit?"',
          'If the answer is YES—people, dogs, cats, birds, fish, insects, and even friendly robots or ghosts—you use います (imasu). If the answer is NO—tables, books, trees, flowers, cars, buildings, and abstract things like time or money—you use あります (arimasu).',
          'Wait—what about plants and trees? Even though trees are biologically alive, they stay rooted in one spot like furniture, so Japanese uses あります for trees and flowers (こうえんに さくらが あります = There are cherry blossoms in the park). And what about a toy robot or a pet goldfish? If it moves on its own like a creature, use います!',
          'Here is the second superpower of あります and います: Japanese also uses them to say "I HAVE..."! Think about it: instead of saying "I own a sister," Japanese gently says "To me, a sister exists" (わたしには いもうとが います), or "As for me, time exists" (わたしは じかんが あります = I have time). Using あります/います for possession feels softer and much more natural.'
        ],
        comparison: {
          leftLabel: 'あります (arimasu)',
          leftText: 'Non-living things, plants, buildings, events, time, money.',
          rightLabel: 'います (imasu)',
          rightText: 'People, animals, fish, insects (things that move on their own).'
        },
        takeaway: 'Use います for people and animals, あります for objects, plants, and events—and mark the thing that exists with が.'
      },
      {
        kind: 'concept',
        heading: 'How Spatial Prepositions Work Backwards (Noun + の + Position + に)',
        body: [
          'In English, we put position words BEFORE the noun: "ON the desk," "UNDER the chair," "NEXT TO the station." As you already guessed from Chapter 279, Japanese flips that telescope around: first you name the big anchor object, then you glue の onto it, and THEN you name the exact spot!',
          'Picture looking for your keys. First your eyes land on the table (つくえ). Then your eyes zoom in on the top surface (うえ). Putting them together with our trusty connector の gives つくえの うえ (the table’s top = on the desk)!',
          'Next, how do you pin your keys onto that spot? With the location particle に (ni), NOT で! Why に and not で? Because で is for active action stages ("I ate at a café"), whereas に is for calm resting places ("The keys are sitting on the desk").',
          'There is also a handy word-order flip depending on what you want to spotlight! If you are describing what is in a place ("On the desk, there is a book"), start with the place: つくえの うえに ほんが あります. If you are answering WHERE something is ("Where is the book? The book is on the desk"), start with the book as your topic: ほんは つくえの うえに あります!'
        ],
        comparison: {
          leftLabel: 'English Preposition Order',
          leftText: '[on] [the desk] / [next to] [the bank]',
          rightLabel: 'Japanese Position Order',
          rightText: '[つくえ] の [うえ] に / [ぎんこう] の [となり] に'
        },
        takeaway: 'Build locations as [Anchor Noun + の + Position Word + に], and remember に (not で) pairs with あります and います.'
      },
      {
        kind: 'items',
        heading: 'The 8 Essential Japanese Position Words',
        intro: 'Combine any anchor noun + の + one of these eight position nouns to map out an entire room or street.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch286-ue',
            japanese: 'うえ',
            romaji: 'ue',
            english: 'on / above / top',
            whyAndHow: 'つくえの うえ = on top of the desk.',
            audioText: 'つくえの うえ'
          },
          {
            id: 'ch286-shita',
            japanese: 'した',
            romaji: 'shita',
            english: 'under / below',
            whyAndHow: 'いすの した = under the chair.',
            audioText: 'いすの した'
          },
          {
            id: 'ch286-naka',
            japanese: 'なか',
            romaji: 'naka',
            english: 'inside / in',
            whyAndHow: 'カバンの なか = inside the bag.',
            audioText: 'カバンの なか'
          },
          {
            id: 'ch286-mae',
            japanese: 'まえ',
            romaji: 'mae',
            english: 'in front of',
            whyAndHow: 'えきの まえ = in front of the station.',
            audioText: 'えきの まえ'
          },
          {
            id: 'ch286-ushiro',
            japanese: 'うしろ',
            romaji: 'ushiro',
            english: 'behind',
            whyAndHow: 'ぎんこうの うしろ = behind the bank.',
            audioText: 'ぎんこうの うしろ'
          },
          {
            id: 'ch286-tonari',
            japanese: 'となり / よこ',
            romaji: 'tonari / yoko',
            english: 'next to (same kind) / beside',
            whyAndHow: 'となり is next door (house next to house, friend next to friend); よこ is right beside.',
            audioText: 'となり、よこ'
          },
          {
            id: 'ch286-chikaku',
            japanese: 'ちかく',
            romaji: 'chikaku',
            english: 'near / nearby',
            whyAndHow: 'こうえんの ちかく = near the park.',
            audioText: 'こうえんの ちかく'
          },
          {
            id: 'ch286-aida',
            japanese: '〜と 〜の あいだ',
            romaji: '~to ~no aida',
            english: 'between A and B',
            whyAndHow: 'カフェと ほんやの あいだ = between the café and the bookstore.',
            audioText: 'カフェと ほんやの あいだ'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Two Ways to Frame Existence Sentences',
        formula: '[Place に] [Thing が] あります/います。  vs.  [Thing は] [Place に] あります/います。',
        formulaMeaning: 'Lead with the place to announce what is there; lead with the thing to answer where it is.',
        whyItWorks: 'Putting the known info first with は and the new info later keeps conversations flowing naturally.',
        examples: [
          {
            japanese: 'いすの したに ねこが います。',
            romaji: 'Isu no shita ni neko ga imasu.',
            english: 'There is a cat under the chair.',
            breakdown: 'いすの したに (under the chair) + ねこが (a cat [spotlight]) + います (exists, living).'
          },
          {
            japanese: 'ゆうびんきょくは えきの まえに あります。',
            romaji: 'Yuubinkyoku wa eki no mae ni arimasu.',
            english: 'The post office is in front of the station.',
            breakdown: 'ゆうびんきょくは (as for the post office) + えきの まえに (in front of the station) + あります (exists, non-living).'
          },
          {
            japanese: 'テーブルの うえに りんごが みっつ あります。',
            romaji: 'Teeburu no ue ni ringo ga mittsu arimasu.',
            english: 'There are three apples on the table.',
            breakdown: 'Notice the counter みっつ sits smoothly right before the verb あります!'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'Looking for Keys & Giving Directions',
        setting: 'Hana is getting ready to leave her apartment and cannot find her keys.',
        lines: [
          {
            speaker: 'Hana',
            japanese: 'あれ？わたしの かぎが ありません！どこに ありますか。',
            romaji: 'Are? Watashi no kagi ga arimasen! Doko ni arimasu ka.',
            english: 'Huh? My keys aren’t here! Where are they?'
          },
          {
            speaker: 'Ken',
            japanese: 'カバンの なかに ありませんか。',
            romaji: 'Kaban no naka ni arimasen ka.',
            english: 'Aren’t they inside your bag?'
          },
          {
            speaker: 'Hana',
            japanese: 'いいえ、カバンの なかには ありません。',
            romaji: 'Iie, kaban no naka ni wa arimasen.',
            english: 'No, they aren’t inside my bag.'
          },
          {
            speaker: 'Ken',
            japanese: 'あ、テレビの まえに ありますよ！ねこも となりに いますね。',
            romaji: 'A, terebi no mae ni arimasu yo! Neko mo tonari ni imasu ne.',
            english: 'Oh, they’re in front of the TV! And the cat is right next to them.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Why います / あります Also Mean "Stay" and "Happen"',
        tipTitle: 'Bonus Meanings You Will Hear Everywhere',
        body: [
          'Once you know あります and います, you will suddenly notice them doing extra jobs in daily conversation! When a friend asks, "Are you at home tomorrow?" (あした うちに いますか), they are literally asking "Will you exist at home?"—meaning "Will you be home?"',
          'And when someone says あした パーティーが あります (Tomorrow there is a party), あります means an event is taking place! Remember that even though a party has people in it, an EVENT itself is non-living, so events always take あります.'
        ],
        commonMistake: {
          wrong: 'きょうえんで ねこが います。 (using で with います)',
          right: 'こうえんに ねこが います。 (using に with います)',
          why: 'Existence verbs あります and います always mark their resting location with に, never で.'
        }
      },
      {
        kind: 'workbook_fill',
        heading: 'Choose あります/います and the Right Particle',
        instructions: 'Select the verb or particle that matches whether the subject is living, non-living, or an action.',
        exercises: [
          {
            prompt: 'Saying there is a dog in the park:',
            sentenceWithBlank: 'こうえんに いぬが ＿＿＿。',
            options: ['います', 'あります'],
            answer: 'います',
            explanation: 'A dog is a living creature that moves on its own, so use います.'
          },
          {
            prompt: 'Saying there are many cherry trees in the park:',
            sentenceWithBlank: 'こうえんに さくらの きが ＿＿＿。',
            options: ['あります', 'います'],
            answer: 'あります',
            explanation: 'Trees stay rooted in place and do not move around on their own, so Japanese uses あります.'
          },
          {
            prompt: 'Marking the location where the post office stands:',
            sentenceWithBlank: 'ゆうびんきょくは ぎんこうの となり ＿＿＿ あります。',
            options: ['に', 'で', 'を'],
            answer: 'に',
            explanation: 'Resting existence (あります / います) always takes に for the location.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'Which verb do you use for a friend, a cat, or a goldfish?',
        audioText: 'ねこが います。',
        options: [
          { label: 'います (imasu)', sublabel: 'Living beings', isCorrect: true },
          { label: 'あります (arimasu)', sublabel: 'Non-living things', isCorrect: false },
          { label: 'します (shimasu)', sublabel: 'To do', isCorrect: false }
        ],
        gentleTip: 'います is for people and animals; あります is for objects, plants, and events.'
      },
      {
        prompt: 'How do you say "under the table" in Japanese?',
        audioText: 'テーブルの した',
        options: [
          { label: 'テーブルの した', sublabel: 'Anchor + の + position', isCorrect: true },
          { label: 'したの テーブル', sublabel: 'English order', isCorrect: false },
          { label: 'テーブルで した', sublabel: 'Wrong particle', isCorrect: false }
        ],
        gentleTip: 'Always put the big anchor noun first, glue it with の, then add the position word!'
      },
      {
        prompt: 'Which particle marks the resting place with あります and います?',
        audioText: 'つくえの うえに ほんが あります。',
        options: [
          { label: 'に (ni)', sublabel: 'Location of existence', isCorrect: true },
          { label: 'で (de)', sublabel: 'Action stage', isCorrect: false },
          { label: 'へ (e)', sublabel: 'Direction of movement', isCorrect: false }
        ],
        gentleTip: 'Use に for where something sits or exists, and で for where an action takes place.'
      }
    ]
  },

  {
    id: 'vol1-ch287',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 287,
    title: 'Deep Dive: Real-World Greetings, Bowing, Names & First-Meeting Etiquette',
    subtitle: 'Sound warm, respectful, and effortlessly natural the moment you meet someone, enter a home, or start a meal.',
    tag: 'Orientation',
    pages: [
      {
        kind: 'concept',
        heading: 'More Than "Hello": Why Japanese Greetings Carry Gratitude',
        body: [
          'In English, greetings are often quick checks of the clock or mood: "Hi! How are you?" In Japanese, greetings—called あいさつ (aisatsu)—are tiny social bridges built on warmth, timing, and mutual care. You do not ask "How are you?" to strangers; instead, you acknowledge the shared moment together.',
          'Look at the classic first-meeting sandwich! Step 1: はじめまして (Hajimemashite) — literally "This is our first time!" Step 2: わたしは [Name] です (I am [Name]). Step 3: どうぞ よろしく おねがいします (Douzo yoroshiku onegai shimasu) — a warm, untranslatable gem that means "Please be kind to me / I look forward to a good relationship with you!"',
          'Notice how よろしく おねがいします shows up everywhere in Japan: when starting a new job, joining a club, asking a coworker for help, or meeting a host family. It is the ultimate goodwill phrase.',
          'Even better, when you part ways, Japanese rarely uses dramatic textbook "goodbyes" like さようなら (sayounara) with friends you will see tomorrow! さようなら carries a feeling of "farewell for a long time" (though schoolkids say it to teachers at the end of the day). With friends, say また あした (See you tomorrow!) or じゃあね (See ya!), and with coworkers leaving work, say おつかれさまでした (Thank you for your hard work today!).'
        ],
        comparison: {
          leftLabel: 'Overused Textbook Goodbye',
          leftText: 'さようなら (sounds final or formal to close friends)',
          rightLabel: 'Natural Everyday Partings',
          rightText: 'またね / また あした (friends) · おつかれさまでした (coworkers)'
        },
        takeaway: 'Open first meetings with はじめまして + [Name] + よろしく おねがいします, and save さようなら for formal or long partings.'
      },
      {
        kind: 'concept',
        heading: 'The Name Rule: Why You NEVER Call Yourself "-san" (And How Bowing Works)',
        body: [
          'This is one of the sweetest, most important cultural rules in Japanese: 〜さん (-san) is a polite honorific suffix you put after OTHER people’s names—like "Mr./Ms." without gender—to lift them up with respect. Because it lifts the other person up, you NEVER attach 〜さん to your own name! Calling yourself "Tanaka-san" sounds like calling yourself "the Honorable Mr. Tanaka" in the third person.',
          'When introducing yourself, simply give your plain name: たなかです (I am Tanaka) or レオです (I am Leo). Then, when addressing others, always add 〜さん (たなかさん), 〜せんせい for teachers and doctors (やまだせんせい), or 〜ちゃん / 〜くん affectionately for young children and close friends.',
          'Also, do not rush to call a brand-new acquaintance by their first name unless they invite you to! In Japan, using family name + 〜さん (like さとうさん) is warm, polite, and normal even among classmates and coworkers.',
          'And what about bowing (おじぎ ojigi)? You do not need to bow deeply at the waist like a samurai movie! A gentle, sincere 15-degree nod from the upper body (keeping your back straight and hands calmly at your sides) is perfect for everyday greetings, thank-yous, and "excuse me." Deep 30–45 degree bows are saved for formal apologies or high-level business welcomes.'
        ],
        comparison: {
          leftLabel: 'Your Own Name',
          leftText: 'Plain name only: わたしは アレックスです。',
          rightLabel: 'Everyone Else’s Name',
          rightText: 'Add honorific: さくらさん / やまだせんせい。'
        },
        takeaway: 'Never put 〜さん on your own name, use family name + 〜さん by default, and pair greetings with a gentle, straight-backed nod.'
      },
      {
        kind: 'items',
        heading: 'The 8 Everyday Etiquette Phrases That Win Hearts',
        intro: 'These phrases are used dozens of times a day across homes, schools, restaurants, and offices.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch287-hajimemashite',
            japanese: 'はじめまして',
            romaji: 'hajimemashite',
            english: 'Nice to meet you (first time)',
            whyAndHow: 'Only used the very first time you meet someone!',
            audioText: 'はじめまして'
          },
          {
            id: 'ch287-yoroshiku',
            japanese: 'よろしく おねがいします',
            romaji: 'yoroshiku onegai shimasu',
            english: 'Please treat me kindly / Nice to work with you',
            whyAndHow: 'Closes introductions and polite requests with warmth.',
            audioText: 'よろしく おねがいします'
          },
          {
            id: 'ch287-sumimasen',
            japanese: 'すみません',
            romaji: 'sumimasen',
            english: 'Excuse me / I’m sorry / Thank you for your trouble',
            whyAndHow: 'The Swiss-army knife of politeness: use it to get a waiter’s attention, squeeze past someone, or apologize lightly.',
            audioText: 'すみません'
          },
          {
            id: 'ch287-itadakimasu',
            japanese: 'いただきます',
            romaji: 'itadakimasu',
            english: 'Thank you for the meal (before eating)',
            whyAndHow: 'Literally "I humbly receive." Put your palms together lightly before picking up your chopsticks.',
            audioText: 'いただきます'
          },
          {
            id: 'ch287-gochisousama',
            japanese: 'ごちそうさまでした',
            romaji: 'gochisousama deshita',
            english: 'Thank you for the delicious meal (after eating)',
            whyAndHow: 'Say it to your host or to the restaurant staff as you walk out—it always brings a big smile!',
            audioText: 'ごちそうさまでした'
          },
          {
            id: 'ch287-itterasshai',
            japanese: 'いってきます / いってらっしゃい',
            romaji: 'ittekimasu / itterasshai',
            english: 'I’m heading out! / Have a good day, come back safely!',
            whyAndHow: 'The morning door-step exchange in every Japanese home.',
            audioText: 'いってきます、いってらっしゃい'
          },
          {
            id: 'ch287-tadaima',
            japanese: 'ただいま / おかえりなさい',
            romaji: 'tadaima / okaerinasai',
            english: 'I’m home! / Welcome home!',
            whyAndHow: 'Even small cafés and neighborhood shops sometimes warmly say おかえりなさい to regulars!',
            audioText: 'ただいま、おかえりなさい'
          },
          {
            id: 'ch287-otsukaresama',
            japanese: 'おつかれさまでした',
            romaji: 'otsukaresama deshita',
            english: 'Good work today / Thank you for your effort',
            whyAndHow: 'Said when finishing a shift, class, or group project.',
            audioText: 'おつかれさまでした'
          }
        ]
      },
      {
        kind: 'dialogue',
        heading: 'First Day at a Japanese Homestay',
        setting: 'Alex arrives at the Sato family’s home in Osaka for the first time.',
        lines: [
          {
            speaker: 'Alex',
            japanese: 'はじめまして。アレックスです。どうぞ よろしく おねがいします。',
            romaji: 'Hajimemashite. Arekkusu desu. Douzo yoroshiku onegai shimasu.',
            english: 'Nice to meet you. I’m Alex. Please treat me kindly!'
          },
          {
            speaker: 'Mrs. Sato',
            japanese: 'はじめまして、さとうです。ようこそ！こちらへ どうぞ。',
            romaji: 'Hajimemashite, Satou desu. Youkoso! Kochira e douzo.',
            english: 'Nice to meet you, I’m Sato. Welcome! Please come this way.'
          },
          {
            speaker: 'Alex',
            japanese: 'おじゃまします。わあ、すてきな おうちですね！',
            romaji: 'Ojama shimasu. Waa, suteki na o-uchi desu ne!',
            english: 'Excuse me for intruding. Wow, what a lovely home!'
          },
          {
            speaker: 'Mrs. Sato',
            japanese: 'ありがとうございます。ばんごはんが できましたよ。',
            romaji: 'Arigatou gozaimasu. Bangohan ga dekimashita yo.',
            english: 'Thank you. Dinner is ready!'
          },
          {
            speaker: 'Alex',
            japanese: 'ありがとうございます！いただきます！',
            romaji: 'Arigatou gozaimasu! Itadakimasu!',
            english: 'Thank you! Let’s eat (I humbly receive)!'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Entering a Japanese Home: Shoes Off & "Ojama Shimasu"',
        tipTitle: 'The Genkan (Entryway) Ritual',
        body: [
          'The moment you step inside a Japanese home—even before you walk onto the main floor—you stand in a slightly sunken tiled entryway called the げんかん (genkan). You ALWAYS take your shoes off here and step up into indoor slippers (and take slippers off again before stepping onto soft woven tatami mats!).',
          'As you step inside, say おじゃまします (Ojama shimasu — literally "I am going to intrude/disturb you"). It is a humble, charming phrase that every Japanese host expects and appreciates.'
        ],
        commonMistake: {
          wrong: 'はじめまして。わたしは アレックスさんです。',
          right: 'はじめまして。わたしは アレックスです。',
          why: 'Never attach 〜さん to your own name—save 〜さん for other people.'
        }
      },
      {
        kind: 'workbook_fill',
        heading: 'Pick the Right Social Phrase',
        instructions: 'Match each real-world moment to the natural Japanese greeting.',
        exercises: [
          {
            prompt: 'You are stepping into a friend’s house for the first time today:',
            sentenceWithBlank: '「＿＿＿！」',
            options: ['おじゃまします', 'いただきます', 'おつかれさまでした'],
            answer: 'おじゃまします',
            explanation: 'おじゃまします ("Excuse me for intruding") is always said when entering someone’s home or office.'
          },
          {
            prompt: 'You just finished a delicious bowl of ramen at a small shop and are leaving:',
            sentenceWithBlank: '「＿＿＿！おいしかったです。」',
            options: ['ごちそうさまでした', 'いただきます', 'はじめまして'],
            answer: 'ごちそうさまでした',
            explanation: 'いただきます is before eating; ごちそうさまでした is after eating!'
          },
          {
            prompt: 'You are leaving your host family’s house for school in the morning:',
            sentenceWithBlank: '「＿＿＿！」',
            options: ['いってきます', 'ただいま', 'おかえりなさい'],
            answer: 'いってきます',
            explanation: 'The person leaving says いってきます ("I’ll go and come back"), and the person at home replies いってらっしゃい.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Build a Polite Self-Introduction',
        instructions: 'Put the tiles in natural Japanese introduction order.',
        exercises: [
          {
            englishPrompt: 'Nice to meet you. I am Maya. Please treat me kindly.',
            tiles: ['よろしく おねがいします。', 'はじめまして。', 'マヤです。'],
            correctSentence: 'はじめまして。 マヤです。 よろしく おねがいします。',
            romaji: 'Hajimemashite. Maya desu. Yoroshiku onegai shimasu.',
            explanation: 'First-meeting greeting → plain name + です → goodwill closing.'
          },
          {
            englishPrompt: 'This is Mr. Tanaka. He is a Japanese teacher.',
            tiles: ['にほんごの せんせいです。', 'こちらは', 'たなかさんです。'],
            correctSentence: 'こちらは たなかさんです。 にほんごの せんせいです。',
            romaji: 'Kochira wa Tanaka-san desu. Nihongo no sensei desu.',
            explanation: 'Use polite こちら to introduce someone, add 〜さん to their name, then state their role.'
          }
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'What is wrong with saying "わたしは けんさんです" when introducing yourself?',
        audioText: 'わたしは けんです。',
        options: [
          { label: 'You should never add 〜さん to your own name', sublabel: 'Say けんです instead', isCorrect: true },
          { label: 'You forgot to add よろしく at the start', sublabel: 'Order issue', isCorrect: false },
          { label: 'わたし is only for teachers', sublabel: 'Pronoun issue', isCorrect: false }
        ],
        gentleTip: '〜さん is a respectful title for OTHER people—always drop it when saying your own name!'
      },
      {
        prompt: 'What do you say right BEFORE eating a meal?',
        audioText: 'いただきます',
        options: [
          { label: 'いただきます', sublabel: 'Before eating', isCorrect: true },
          { label: 'ごちそうさまでした', sublabel: 'After eating', isCorrect: false },
          { label: 'おじゃまします', sublabel: 'Entering a home', isCorrect: false }
        ],
        gentleTip: 'いただきます ("I humbly receive") before the meal; ごちそうさまでした after!'
      },
      {
        prompt: 'What does your host family say when you return home and say "ただいま"?',
        audioText: 'おかえりなさい',
        options: [
          { label: 'おかえりなさい', sublabel: 'Welcome home!', isCorrect: true },
          { label: 'いってらっしゃい', sublabel: 'Have a good day (leaving)', isCorrect: false },
          { label: 'はじめまして', sublabel: 'First meeting', isCorrect: false }
        ],
        gentleTip: 'ただいま ("I’m home") is always answered with おかえりなさい ("Welcome back!").'
      }
    ]
  },

  {
    id: 'vol1-ch288',
    partNumber: 1,
    partTitle: 'Volume 1 · From Zero to Your First Real Japanese (Chapters 1–20)',
    chapterNumber: 288,
    title: 'Volume 1 Deep Reading & Full Diagnostic Workbook',
    subtitle: 'Bring everything from Volume 1 together—read a full Japanese diary story, check every particle, and celebrate how far you have come!',
    tag: 'Reading',
    pages: [
      {
        kind: 'concept',
        heading: 'How to Read Real Japanese Without Translating Word-by-Word',
        body: [
          'Congratulations—you have made it to the grand finale of Volume 1! Before you dive into the full story below, let’s pause and learn the #1 reading habit that separates confident Japanese readers from frustrated ones: read in PARTICLE CHUNKS, not single words.',
          'When your eyes land on a Japanese sentence with no spaces, do not panic! Scan forward for the little particle signposts—は, が, を, に, で, の, と—and draw invisible slashes right AFTER each particle: きのう / わたしは / ともだちと / カフェで / コーヒーを / のみました。 Suddenly, one long ribbon of hiragana turns into six bite-sized pictures!',
          'Next, glance at the very end of the sentence first if you want a quick spoiler of the tense and mood: is it 〜ます (present/future), 〜ました (past), 〜ません (negative), or 〜か (question)? Knowing the ending lets your brain relax while reading the middle.',
          'Finally, trust your Volume 1 toolkit! You now understand backwards movie-director word order, all 46 hiragana mouth positions, は vs. が, all four superpowers of の, KO-SO-A-DO space and memory, numbers and Yen prices, dates and clocks, あります vs. います, and real-world etiquette. Let’s put every single piece to work right now!'
        ],
        comparison: {
          leftLabel: 'Word-by-Word Panic',
          leftText: 'きのうわたしはともだちとカフェで...',
          rightLabel: 'Particle-Chunk Reading',
          rightText: 'きのう / わたしは / ともだちと / カフェで / コーヒーを / のみました。'
        },
        takeaway: 'Chop every Japanese sentence right after each particle (は・が・を・に・で・の・と) to read smoothly and calmly.'
      },
      {
        kind: 'reading',
        heading: 'Deep Reading: Maya’s Saturday in Kyoto',
        title: 'マヤさんの どようび (Maya’s Saturday)',
        paragraphs: [
          {
            japanese: 'きょうは ごがつ じゅうよっか、どようびです。あさ、ごぜん はちじに おきました。そとは とても いい てんきでした。',
            romaji: 'Kyou wa gogatsu juuyokka, doyoubi desu. Asa, gozen hachiji ni okimashita. Soto wa totemo ii tenki deshita.',
            english: 'Today is Saturday, May 14th. In the morning, I woke up at 8:00 AM. Outside, the weather was very nice.'
          },
          {
            japanese: 'じゅうじに ともだちの けんさんと えきの まえで あいました。それから、ふたりで おおきい こうえんへ いきました。こうえんの なかに きれいな いけが あります。いけの ちかくに しろい ねこが にひき いました！',
            romaji: 'Juuji ni tomodachi no Ken-san to eki no mae de aimashita. Sorekara, futari de ookii kouen e ikimashita. Kouen no naka ni kirei na ike ga arimasu. Ike no chikaku ni shiroi neko ga nihiki imashita!',
            english: 'At 10:00, I met my friend Ken in front of the station. Then, the two of us went to a big park. Inside the park, there is a pretty pond. Near the pond, there were two white cats!'
          },
          {
            japanese: 'ひるごはんは こうえんの となりの ちいさい カフェで たべました。わたしは チーズケーキと おちゃを ひとつずつ たのみました。ぜんぶで せんにひゃくえん でした。けんさんは コーヒーが すきですから、おおきい コーヒーを のみました。',
            romaji: 'Hirugohan wa kouen no tonari no chiisai kafe de tabemashita. Watashi wa chiizukeeki to ocha o hitotsuzutsu tanomimashita. Zenbu de sen nihyaku-en deshita. Ken-san wa koohii ga suki desu kara, ookii koohii o nomimashita.',
            english: 'We ate lunch at a small café next to the park. I ordered one cheesecake and one tea. Altogether it was 1,200 yen. Because Ken likes coffee, he drank a large coffee.'
          },
          {
            japanese: 'ごご、ほんやで にほんごの ほんを いっさつ かいました。とても たのしい どようびでした！',
            romaji: 'Gogo, honya de nihongo no hon o issatsu kaimashita. Totemo tanoshii doyoubi deshita!',
            english: 'In the afternoon, I bought one Japanese book at the bookstore. It was a very fun Saturday!'
          }
        ],
        questions: [
          {
            question: 'What date and day of the week is Maya’s story set on?',
            options: ['Saturday, May 14th', 'Sunday, May 4th', 'Saturday, April 14th'],
            answer: 'Saturday, May 14th'
          },
          {
            question: 'What was near the pond inside the park?',
            options: ['Two white cats', 'Two brown dogs', 'A small café'],
            answer: 'Two white cats'
          },
          {
            question: 'How much was Maya’s cheesecake and tea altogether?',
            options: ['1,200 yen', '2,100 yen', '1,020 yen'],
            answer: '1,200 yen'
          }
        ]
      },
      {
        kind: 'items',
        heading: 'Volume 1 Quick-Recall Vocabulary Check',
        intro: 'Review six high-mileage words from Maya’s story so they stay locked in your long-term memory.',
        itemType: 'vocab',
        items: [
          {
            id: 'ch288-sorekara',
            japanese: 'それから',
            romaji: 'sorekara',
            english: 'and then / after that',
            whyAndHow: 'Connects events smoothly in stories: "I met Ken. And then we went to the park."',
            audioText: 'それから'
          },
          {
            id: 'ch288-hitotsuzutsu',
            japanese: 'ひとつずつ',
            romaji: 'hitotsuzutsu',
            english: 'one each',
            whyAndHow: 'Attach 〜ずつ to any counter to mean "each": ふたつずつ = two each.',
            audioText: 'ひとつずつ'
          },
          {
            id: 'ch288-zenbude',
            japanese: 'ぜんぶで',
            romaji: 'zenbu de',
            english: 'in total / altogether',
            whyAndHow: 'Heard at every cash register in Japan right before the total price!',
            audioText: 'ぜんぶで'
          },
          {
            id: 'ch288-kara',
            japanese: '〜ですから',
            romaji: '~desu kara',
            english: 'because ...',
            whyAndHow: 'Put your reason BEFORE から: コーヒーが すきですから (because he likes coffee...).',
            audioText: 'コーヒーが すきですから'
          },
          {
            id: 'ch288-issatsu',
            japanese: 'いっさつ',
            romaji: 'issatsu',
            english: 'one book (counter for bound volumes)',
            whyAndHow: 'Books, notebooks, and magazines use 〜さつ: いっさつ (1), にさつ (2), さんさつ (3).',
            audioText: 'いっさつ'
          },
          {
            id: 'ch288-tanoshii',
            japanese: 'たのしい / たのしかった',
            romaji: 'tanoshii / tanoshikatta',
            english: 'fun / was fun',
            whyAndHow: 'Preview of Volume 2: い-adjectives flip 〜い to 〜かった for past tense (たのしい → たのしかった)!',
            audioText: 'たのしい、たのしかった'
          }
        ]
      },
      {
        kind: 'builder',
        heading: 'Volume 1 Master Formula Cheat-Sheet',
        formula: '[Time (に)] + [Topic は] + [Companion と] + [Place で/に] + [Object を/が] + [Verb]',
        formulaMeaning: 'Every major Volume 1 grammar piece fits into one harmonious sentence.',
        whyItWorks: 'Time sets the clock, は sets the topic, と names your company, で/に marks action stage vs. existence, を/が marks object or spotlight, and the verb lands at the end.',
        examples: [
          {
            japanese: 'どようびに ともだちと えきで あいました。',
            romaji: 'Doyoubi ni tomodachi to eki de aimashita.',
            english: 'On Saturday, I met my friend at the station.',
            breakdown: 'Specific day (どようびに) + with friend (ともだちと) + action place (えきで) + past verb (あいました).'
          },
          {
            japanese: 'こうえんの なかに いけが あります。',
            romaji: 'Kouen no naka ni ike ga arimasu.',
            english: 'There is a pond inside the park.',
            breakdown: 'Location (こうえんの なかに) + spotlight thing (いけが) + non-living existence (あります).'
          }
        ]
      },
      {
        kind: 'workbook_fill',
        heading: 'Full Volume 1 Diagnostic: Particles & Verbs',
        instructions: 'Test every major rule from Volume 1—take your time and read the whole sentence to the verb!',
        exercises: [
          {
            prompt: 'Question words always take the spotlight particle:',
            sentenceWithBlank: 'だれ ＿＿＿ きましたか。',
            options: ['が', 'は', 'を'],
            answer: 'が',
            explanation: 'Question words like だれ (who) and なに (what) always take が.'
          },
          {
            prompt: 'Saying a cat is under the desk:',
            sentenceWithBlank: 'つくえの したに ねこが ＿＿＿。',
            options: ['います', 'あります', 'です'],
            answer: 'います',
            explanation: 'Cats are living creatures, so existence uses います.'
          },
          {
            prompt: 'Relative time words like あした (tomorrow) take:',
            sentenceWithBlank: 'あした ＿＿＿ にほんへ いきます。',
            options: ['(no particle)', 'に', 'で'],
            answer: '(no particle)',
            explanation: 'Relative time words (きょう, きのう, あした, まいにち) never take に.'
          },
          {
            prompt: 'Pointing to a book your friend is holding:',
            sentenceWithBlank: '＿＿＿ ほんは おもしろいですか。',
            options: ['その', 'それ', 'あの'],
            answer: 'その',
            explanation: 'Because ほん follows right after, use その (not それ), and near the listener = そ.'
          }
        ]
      },
      {
        kind: 'workbook_order',
        heading: 'Full Volume 1 Diagnostic: Sentence Builder',
        instructions: 'Assemble these complete Volume 1 sentences from scratch.',
        exercises: [
          {
            englishPrompt: 'Yesterday, I bought two apples at the supermarket.',
            tiles: ['かいました。', 'きのう', 'ふたつ', 'スーパーで', 'りんごを'],
            correctSentence: 'きのう スーパーで りんごを ふたつ かいました。',
            romaji: 'Kinou suupaa de ringo o futatsu kaimashita.',
            explanation: 'Time (きのう) + action place (スーパーで) + object (りんごを) + counter (ふたつ) + past verb (かいました).'
          },
          {
            englishPrompt: 'The bookstore is between the café and the bank.',
            tiles: ['あいだに あります。', 'ほんやは', 'ぎんこうの', 'カフェと'],
            correctSentence: 'ほんやは カフェと ぎんこうの あいだに あります。',
            romaji: 'Honya wa kafe to ginkou no aida ni arimasu.',
            explanation: 'Topic (ほんやは) + [A と B の あいだに] + non-living existence (あります).'
          },
          {
            englishPrompt: 'My friend Ken likes Japanese music.',
            tiles: ['すきです。', 'ともだちの', 'おんがくが', 'けんさんは', 'にほんの'],
            correctSentence: 'ともだちの けんさんは にほんの おんがくが すきです。',
            romaji: 'Tomodachi no Ken-san wa nihon no ongaku ga suki desu.',
            explanation: 'Apposition (ともだちの けんさん) + topic (は) + category (にほんの おんがく) + spotlight (が) + すきです.'
          }
        ]
      },
      {
        kind: 'culture',
        heading: 'Ready for Volume 2? Look How Much You Already Know!',
        tipTitle: 'Celebrating Your Volume 1 Milestone',
        body: [
          'Take a moment to look back at what you just read in Maya’s diary! Without a single English crutch, you understood dates, clock times, friend introductions, spatial prepositions, existence verbs, Yen prices, counters, and past-tense actions.',
          'In Volume 2, you will unlock Katakana for loanwords, verb conjugation magic (going from polite 〜ます to dictionary form, 〜て form, and casual speech), and expressive adjectives. Keep reading out loud in particle chunks—you are already thinking in Japanese!'
        ]
      }
    ],
    quickCheck: [
      {
        prompt: 'In Maya’s story, why did she write "ねこが にひき いました" instead of "ありました"?',
        audioText: 'しろい ねこが にひき いました。',
        options: [
          { label: 'Because cats are living creatures', sublabel: 'Living beings use います', isCorrect: true },
          { label: 'Because there were two of them', sublabel: 'Plural rule', isCorrect: false },
          { label: 'Because it was past tense', sublabel: 'Tense rule', isCorrect: false }
        ],
        gentleTip: 'People and animals always use います (past: いました), while non-living objects use あります.'
      },
      {
        prompt: 'How do you read ¥1,200 in Japanese?',
        audioText: 'せん にひゃくえん',
        options: [
          { label: 'せん にひゃくえん', sublabel: '1,000 + 200 yen', isCorrect: true },
          { label: 'いちまん にひゃくえん', sublabel: '10,200 yen', isCorrect: false },
          { label: 'ひゃく にじゅうえん', sublabel: '120 yen', isCorrect: false }
        ],
        gentleTip: 'せん = 1,000 and にひゃく = 200, so 1,200 yen is せん にひゃくえん!'
      },
      {
        prompt: 'What is the best strategy for reading long Japanese sentences without spaces?',
        audioText: 'きのう ともだちと カフェで コーヒーを のみました。',
        options: [
          { label: 'Break the sentence right after each particle (は・が・を・に・で・の)', sublabel: 'Particle-chunk reading', isCorrect: true },
          { label: 'Translate the first word into English and guess the rest', sublabel: 'Guessing', isCorrect: false },
          { label: 'Ignore all particles and only read nouns', sublabel: 'Skipping particles', isCorrect: false }
        ],
        gentleTip: 'Particles are your road signs—slicing after each particle turns any long sentence into clear, bite-sized pictures!'
      }
    ]
  }
];

