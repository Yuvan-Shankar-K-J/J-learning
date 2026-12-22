import { KanjiEntry } from '@/types';

export const KANJI_CATALOG: KanjiEntry[] = [
  {
    id: 'k_tree',
    literal: '木',
    jlpt: 'N5',
    grade: 1,
    strokeCount: 4,
    meanings: ['tree', 'wood', 'timber'],
    readings: {
      onyomi: [{ kana: 'ボク', romaji: 'boku' }, { kana: 'モク', romaji: 'moku' }],
      kunyomi: [{ kana: 'き', romaji: 'ki' }, { kana: 'こ-', romaji: 'ko-' }]
    },
    etymology: {
      ancientScriptType: 'Oracle Bone Script (甲骨文)',
      originStory: 'Originally an ancient pictograph of a natural living tree. The central vertical stroke represents the main trunk, the upper angled strokes are the branches reaching into the sky, and the lower angled strokes depict the deep roots anchoring into the ground.',
      visualMnemonic: 'Picture a tree: the trunk stands tall in the center with two upward branches and two downward roots spreading out.',
      radicals: [
        { radical: '木', name: 'き', meaning: 'tree / wood', role: 'semantic' }
      ]
    },
    compounds: [
      {
        word: '木曜日',
        kana: 'もくようび',
        romaji: 'mokuyoubi',
        english: 'Thursday (Wood Day)',
        exampleSentence: {
          japanese: '木曜日に日本語のクラスがあります。',
          furigana: 'もくようび に にほんご の クラス が あります。',
          romaji: 'Mokuyoubi ni nihongo no kurasu ga arimasu.',
          english: 'There is a Japanese class on Thursday.',
          literalBreakdown: 'Thursday [on] Japanese [of] class [subject] exists.'
        }
      },
      {
        word: '大木',
        kana: 'たいぼく',
        romaji: 'taiboku',
        english: 'giant tree / large tree',
        exampleSentence: {
          japanese: '公園には樹齢百年の大木があります。',
          furigana: 'こうえん に は じゅれい ひゃくねん の たいぼく が あります。',
          romaji: 'Kouen ni wa jurei hyakunen no taiboku ga arimasu.',
          english: 'There is a 100-year-old giant tree in the park.',
          literalBreakdown: 'Park [in/topic] 100-year [of] large-tree [subject] exists.'
        }
      },
      {
        word: '木材',
        kana: 'もくざい',
        romaji: 'mokuzai',
        english: 'lumber / timber / wood material',
        exampleSentence: {
          japanese: 'この家は良質な木材で作られています。',
          furigana: 'この いえ は りょうしつ な もくざい で つくられて います。',
          romaji: 'Kono ie wa ryoushitsu na mokuzai de tsukurarete imasu.',
          english: 'This house is constructed from high-quality timber.',
          literalBreakdown: 'This house [topic] good-quality [link] wood [by/with] made being.'
        }
      }
    ],
    frequencyRank: 317
  },
  {
    id: 'k_rest',
    literal: '休',
    jlpt: 'N5',
    grade: 1,
    strokeCount: 6,
    meanings: ['rest', 'day off', 'retire', 'sleep'],
    readings: {
      onyomi: [{ kana: 'キュウ', romaji: 'kyuu' }],
      kunyomi: [{ kana: 'やす.む', romaji: 'yasu.mu' }, { kana: 'やす.まる', romaji: 'yasu.maru' }]
    },
    etymology: {
      ancientScriptType: 'Oracle Bone & Bronze Script (甲骨文・金文)',
      originStory: 'An associative ideograph combining two distinct pictographs: on the left is 人 (亻, a person standing), and on the right is 木 (a tree). In ancient agrarian times, farmers rested in the cool shade of a tree during the heat of noon. Thus, a person next to a tree means "to rest".',
      visualMnemonic: 'A tired person (亻) leaning comfortably against the trunk of a shady tree (木) to take a break.',
      radicals: [
        { radical: '亻', name: 'にんべん', meaning: 'person', role: 'semantic' },
        { radical: '木', name: 'き', meaning: 'tree', role: 'semantic' }
      ]
    },
    compounds: [
      {
        word: '休日',
        kana: 'きゅうじつ',
        romaji: 'kyuujitsu',
        english: 'holiday / day off',
        exampleSentence: {
          japanese: '休日は家族と一緒にゆっくり過ごします。',
          furigana: 'きゅうじつ は かぞく と いっしょ に ゆっくり すごします。',
          romaji: 'Kyuujitsu wa kazoku to issho ni yukkuri sugoshimasu.',
          english: 'On days off, I spend relaxing time together with my family.',
          literalBreakdown: 'Day-off [topic] family [with] together [adverb] leisurely spend.'
        }
      },
      {
        word: '休憩',
        kana: 'きゅうけい',
        romaji: 'kyuukei',
        english: 'break / recess / intermission',
        exampleSentence: {
          japanese: 'ここで十分間の休憩を取りましょう。',
          furigana: 'ここで じゅっぷんかん の きゅうけい を とりましょう。',
          romaji: 'Koko de juppunkan no kyuukei o torimashou.',
          english: 'Let us take a ten-minute break here.',
          literalBreakdown: 'Here [location] 10-minutes [of] rest [object] let-us-take.'
        }
      },
      {
        word: '夏休み',
        kana: 'なつやすみ',
        romaji: 'natsuyasumi',
        english: 'summer vacation',
        exampleSentence: {
          japanese: '今年の夏休みは京都へ旅行に行きます。',
          furigana: 'ことし の なつやすみ は きょうと へ りょこう に いきます。',
          romaji: 'Kotoshi no natsuyasumi wa Kyouto e ryokou ni ikimasu.',
          english: 'This summer vacation, I am going on a trip to Kyoto.',
          literalBreakdown: 'This-year [of] summer-vacation [topic] Kyoto [direction] trip [purpose] go.'
        }
      }
    ],
    frequencyRank: 642
  },
  {
    id: 'k_sun_day',
    literal: '日',
    jlpt: 'N5',
    grade: 1,
    strokeCount: 4,
    meanings: ['sun', 'day', 'Japan', 'counter for days'],
    readings: {
      onyomi: [{ kana: 'ニチ', romaji: 'nichi' }, { kana: 'ジツ', romaji: 'jitsu' }],
      kunyomi: [{ kana: 'ひ', romaji: 'hi' }, { kana: '-び', romaji: '-bi' }, { kana: '-か', romaji: '-ka' }]
    },
    etymology: {
      ancientScriptType: 'Oracle Bone Script (甲骨文)',
      originStory: 'Originally drawn as a complete circle with a prominent dot or line in the middle. The circle represented the sun disk in the sky, and the center dot prevented confusion with other circular symbols. Over centuries of brush script, the circular curve straightened into a clear rectangular box with a central dividing ray.',
      visualMnemonic: 'A rectangular window framing the bright sun with a single warm beam cutting across the center.',
      radicals: [
        { radical: '日', name: 'ひ・にち', meaning: 'sun / day', role: 'semantic' }
      ]
    },
    compounds: [
      {
        word: '日本',
        kana: 'にほん',
        romaji: 'nihon',
        english: 'Japan (Origin of the Sun)',
        exampleSentence: {
          japanese: '日本は四季折々の美しい自然があります。',
          furigana: 'にほん は しきおりおり の うつくしい しぜん が あります。',
          romaji: 'Nihon wa shikioriori no utsukushii shizen ga arimasu.',
          english: 'Japan has beautiful nature throughout all four seasons.',
          literalBreakdown: 'Japan [topic] four-seasons [of] beautiful nature [subject] exists.'
        }
      },
      {
        word: '毎日',
        kana: 'まいにち',
        romaji: 'mainichi',
        english: 'every day / daily',
        exampleSentence: {
          japanese: '毎日新しい漢字を五つ覚えています。',
          furigana: 'まいにち あたらしい かんじ を いつつ おぼえて います。',
          romaji: 'Mainichi atarashii kanji o itsutsu oboete imasu.',
          english: 'I memorize five new kanji every single day.',
          literalBreakdown: 'Every-day new kanji [object] five [quantity] memorizing am.'
        }
      },
      {
        word: '日記',
        kana: 'にっき',
        romaji: 'nikki',
        english: 'diary / journal',
        exampleSentence: {
          japanese: '寝る前に日本語で日記を書く習慣があります。',
          furigana: 'ねる まえ に にほんご で にっき を かく しゅうかん が あります。',
          romaji: 'Neru mae ni nihongo de nikki o kaku shuukan ga arimasu.',
          english: 'I have a habit of writing a diary in Japanese before going to sleep.',
          literalBreakdown: 'Sleep before [time] Japanese [in/by] diary [object] write habit [subject] exists.'
        }
      }
    ],
    frequencyRank: 1
  },
  {
    id: 'k_bright',
    literal: '明',
    jlpt: 'N4',
    grade: 2,
    strokeCount: 8,
    meanings: ['bright', 'light', 'clear', 'clarify'],
    readings: {
      onyomi: [{ kana: 'メイ', romaji: 'mei' }, { kana: 'ミョウ', romaji: 'myou' }],
      kunyomi: [{ kana: 'あか.るい', romaji: 'aka.rui' }, { kana: 'あき.らか', romaji: 'aki.raka' }]
    },
    etymology: {
      ancientScriptType: 'Oracle Bone & Bronze Script (甲骨文・金文)',
      originStory: 'An associative ideograph bringing together the two brightest celestial bodies known to humankind: the Sun (日) on the left and the Moon (月) on the right. When the ruler of daytime and the ruler of night shine together, total illumination and supreme brightness is achieved.',
      visualMnemonic: 'Place the glowing Sun (日) next to the full Moon (月)—together they banish all darkness and make everything bright.',
      radicals: [
        { radical: '日', name: 'ひ・にち', meaning: 'sun', role: 'semantic' },
        { radical: '月', name: 'つき', meaning: 'moon', role: 'semantic' }
      ]
    },
    compounds: [
      {
        word: '明日',
        kana: 'あした',
        romaji: 'ashita',
        english: 'tomorrow (the bright day)',
        exampleSentence: {
          japanese: '明日の天気は晴れの予報です。',
          furigana: 'あした の てんき は はれ の よほう です。',
          romaji: 'Ashita no tenki wa hare no yohou desu.',
          english: 'Tomorrow\'s weather is forecast to be clear and sunny.',
          literalBreakdown: 'Tomorrow [of] weather [topic] clear-sky [of] forecast is.'
        }
      },
      {
        word: '説明',
        kana: 'せつめい',
        romaji: 'setsumei',
        english: 'explanation / clarification',
        exampleSentence: {
          japanese: '先生の説明はとても分かりやすかったです。',
          furigana: 'せんせい の せつめい は とても わかりやすかった です。',
          romaji: 'Sensei no setsumei wa totemo wakariyasukatta desu.',
          english: 'The teacher\'s explanation was very easy to understand.',
          literalBreakdown: 'Teacher [of] explanation [topic] very easy-to-understand was.'
        }
      },
      {
        word: '明白',
        kana: 'めいはく',
        romaji: 'meihaku',
        english: 'obvious / clear / evident',
        exampleSentence: {
          japanese: 'この結果から原因は明白である。',
          furigana: 'この けっか から げんいん は めいはく である。',
          romaji: 'Kono kekka kara gen\'in wa meihaku de aru.',
          english: 'From these results, the cause is abundantly clear.',
          literalBreakdown: 'This result [from] cause [topic] obvious is.'
        }
      }
    ],
    frequencyRank: 67
  },
  {
    id: 'k_spirit',
    literal: '気',
    jlpt: 'N5',
    grade: 1,
    strokeCount: 6,
    meanings: ['spirit', 'mind', 'air', 'atmosphere', 'mood'],
    readings: {
      onyomi: [{ kana: 'キ', romaji: 'ki' }, { kana: 'ケ', romaji: 'ke' }],
      kunyomi: [{ kana: 'いき', romaji: 'iki' }]
    },
    etymology: {
      ancientScriptType: 'Seal Script (篆書)',
      originStory: 'Originally represented rising vapors, atmospheric energy, and the aromatic steam wafting upward from boiling rice. The outer character 气 depicts floating wisps of vapor or air currents in the atmosphere, representing invisible living vital energy.',
      visualMnemonic: 'Vapor rising and swirling through the air, carrying life force and atmospheric energy.',
      radicals: [
        { radical: '气', name: 'きがまえ', meaning: 'steam / air / vapor', role: 'semantic' }
      ]
    },
    compounds: [
      {
        word: '元気',
        kana: 'げんき',
        romaji: 'genki',
        english: 'healthy / energetic / lively',
        exampleSentence: {
          japanese: 'お久しぶりです、お元気ですか？',
          furigana: 'おひさしぶり です、おげんき です か？',
          romaji: 'Ohisashiburi desu, ogenki desu ka?',
          english: 'Long time no see, how are you doing (are you healthy)?',
          literalBreakdown: 'Long-time-no-see is, [polite]healthy are [question]?'
        }
      },
      {
        word: '天気',
        kana: 'てんき',
        romaji: 'tenki',
        english: 'weather (heavens\' energy)',
        exampleSentence: {
          japanese: '今日はとても気持ちの良い天気ですね。',
          furigana: 'きょう は とても きもち の よい てんき です ね。',
          romaji: 'Kyou wa totemo kimochi no yoi tenki desu ne.',
          english: 'Today has very pleasant weather, doesn\'t it?',
          literalBreakdown: 'Today [topic] very feeling [of] good weather is [agreement].'
        }
      },
      {
        word: '気付く',
        kana: 'きづく',
        romaji: 'kidzuku',
        english: 'to notice / to realize',
        exampleSentence: {
          japanese: '途中で重要な間違いに気付きました。',
          furigana: 'とちゅう で じゅうよう な まちがい に きづきました。',
          romaji: 'Tochuu de juuyou na machigai ni kidzukimashita.',
          english: 'I noticed an important mistake halfway through.',
          literalBreakdown: 'Halfway [at] important mistake [to] noticed.'
        }
      }
    ],
    frequencyRank: 44
  },
  {
    id: 'k_fire',
    literal: '火',
    jlpt: 'N5',
    grade: 1,
    strokeCount: 4,
    meanings: ['fire', 'flame', 'Tuesday'],
    readings: {
      onyomi: [{ kana: 'カ', romaji: 'ka' }],
      kunyomi: [{ kana: 'ひ', romaji: 'hi' }, { kana: '-び', romaji: '-bi' }, { kana: 'ほ-', romaji: 'ho-' }]
    },
    etymology: {
      ancientScriptType: 'Oracle Bone Script (甲骨文)',
      originStory: 'An ancient pictograph depicting blazing tongues of fire leaping upwards from a campfire. The central tall stroke represents the roaring central column of heat, flanked by crackling sparks on both sides.',
      visualMnemonic: 'Flames dancing upward, sending sparks shooting out left and right.',
      radicals: [
        { radical: '火', name: 'ひ', meaning: 'fire', role: 'semantic' }
      ]
    },
    compounds: [
      {
        word: '火曜日',
        kana: 'かようび',
        romaji: 'kayoubi',
        english: 'Tuesday (Fire Day)',
        exampleSentence: {
          japanese: '毎週火曜日に図書館で勉強します。',
          furigana: 'まいしゅう かようび に としょかん で べんきょう します。',
          romaji: 'Maishuu kayoubi ni toshokan de benkyou shimasu.',
          english: 'I study at the library every Tuesday.',
          literalBreakdown: 'Every-week Tuesday [on] library [at] study do.'
        }
      },
      {
        word: '花火',
        kana: 'はなび',
        romaji: 'hanabi',
        english: 'fireworks (flower of fire)',
        exampleSentence: {
          japanese: '夏の夜空に色鮮やかな花火が打ち上がった。',
          furigana: 'なつ の よぞら に いろあざやか な はなび が うちあがった。',
          romaji: 'Natsu no yozora ni iroazayaka na hanabi ga uchiagatta.',
          english: 'Vivid fireworks launched into the summer night sky.',
          literalBreakdown: 'Summer [of] night-sky [in] vivid fireworks [subject] shot-up.'
        }
      }
    ],
    frequencyRank: 574
  },
  {
    id: 'k_water',
    literal: '水',
    jlpt: 'N5',
    grade: 1,
    strokeCount: 4,
    meanings: ['water', 'fluid', 'Wednesday'],
    readings: {
      onyomi: [{ kana: 'スイ', romaji: 'sui' }],
      kunyomi: [{ kana: 'みず', romaji: 'mizu' }]
    },
    etymology: {
      ancientScriptType: 'Oracle Bone Script (甲骨文)',
      originStory: 'An ancient pictograph of a meandering stream of water. The middle sinuous stroke represents the primary flowing current, surrounded by ripples, splashes, and water droplets on both flanks.',
      visualMnemonic: 'A river channel rushing through the center with ripples and splashes on either side.',
      radicals: [
        { radical: '水', name: 'みず', meaning: 'water', role: 'semantic' }
      ]
    },
    compounds: [
      {
        word: '水曜日',
        kana: 'すいようび',
        romaji: 'suiyoubi',
        english: 'Wednesday (Water Day)',
        exampleSentence: {
          japanese: '水曜日は定休日となっております。',
          furigana: 'すいようび は ていきゅうび と なって おります。',
          romaji: 'Suiyoubi wa teikyuubi to natte orimasu.',
          english: 'Wednesday is our regular scheduled closing day.',
          literalBreakdown: 'Wednesday [topic] regular-closing-day [as] becoming is.'
        }
      },
      {
        word: '水道',
        kana: 'すいどう',
        romaji: 'suidou',
        english: 'water supply / tap water',
        exampleSentence: {
          japanese: '日本の水道水は安全にそのまま飲めます。',
          furigana: 'にほん の すいどうすい は あんぜん に そのまま のめます。',
          romaji: 'Nihon no suidousui wa anzen ni sonomama nomemasu.',
          english: 'Tap water in Japan can be drank safely directly from the tap.',
          literalBreakdown: 'Japan [of] tap-water [topic] safely as-it-is drinkable.'
        }
      }
    ],
    frequencyRank: 223
  },
  {
    id: 'k_mountain',
    literal: '山',
    jlpt: 'N5',
    grade: 1,
    strokeCount: 3,
    meanings: ['mountain', 'hill'],
    readings: {
      onyomi: [{ kana: 'サン', romaji: 'san' }, { kana: 'ザン', romaji: 'zan' }],
      kunyomi: [{ kana: 'やま', romaji: 'yama' }]
    },
    etymology: {
      ancientScriptType: 'Oracle Bone Script (甲骨文)',
      originStory: 'A pure pictograph showing three mountain peaks rising against the horizon. The central vertical stroke represents the highest majestic peak, flanked by two lower neighboring peaks.',
      visualMnemonic: 'Three jagged mountain peaks linked together at their bases.',
      radicals: [
        { radical: '山', name: 'やま', meaning: 'mountain', role: 'semantic' }
      ]
    },
    compounds: [
      {
        word: '富士山',
        kana: 'ふじさん',
        romaji: 'Fujisan',
        english: 'Mount Fuji',
        exampleSentence: {
          japanese: '新幹線から美しい富士山が見えました。',
          furigana: 'しんかんせん から うつくしい ふじさん が みえました。',
          romaji: 'Shinkansen kara utsukushii Fujisan ga miemashita.',
          english: 'I was able to see beautiful Mount Fuji from the Shinkansen bullet train.',
          literalBreakdown: 'Bullet-train [from] beautiful Mt-Fuji [subject] was-visible.'
        }
      },
      {
        word: '登山',
        kana: 'とざん',
        romaji: 'tozan',
        english: 'mountain climbing / mountaineering',
        exampleSentence: {
          japanese: '週末は友人と一緒に登山を楽しみます。',
          furigana: 'しゅうまつ は ゆうじん と いっしょ に とざん を たのしみます。',
          romaji: 'Shuumatsu wa yuujin to issho ni tozan o tanoshimimasu.',
          english: 'On weekends, I enjoy mountain climbing together with friends.',
          literalBreakdown: 'Weekend [topic] friends [with] together mountain-climbing [object] enjoy.'
        }
      }
    ],
    frequencyRank: 131
  },
  {
    id: 'k_river',
    literal: '川',
    jlpt: 'N5',
    grade: 1,
    strokeCount: 3,
    meanings: ['river', 'stream'],
    readings: {
      onyomi: [{ kana: 'セン', romaji: 'sen' }],
      kunyomi: [{ kana: 'かわ', romaji: 'kawa' }, { kana: '-がわ', romaji: '-gawa' }]
    },
    etymology: {
      ancientScriptType: 'Oracle Bone Script (甲骨文)',
      originStory: 'A vivid pictograph representing riverbanks with surging water rushing between them. The outer two lines depict the left and right shorelines, while the middle vertical stroke captures the flowing current.',
      visualMnemonic: 'Three fluid vertical strokes showing water rushing downstream between two riverbanks.',
      radicals: [
        { radical: '川', name: 'かわ', meaning: 'river', role: 'semantic' }
      ]
    },
    compounds: [
      {
        word: '小川',
        kana: 'おがわ',
        romaji: 'ogawa',
        english: 'brook / creek / stream',
        exampleSentence: {
          japanese: '澄んだ小川に小さな魚が泳いでいる。',
          furigana: 'すんだ おがわ に ちいさな さかな が およいで いる。',
          romaji: 'Sunda ogawa ni chiisana sakana ga oyoide iru.',
          english: 'Small fish are swimming in the clear brook.',
          literalBreakdown: 'Clear brook [in] small fish [subject] swimming is.'
        }
      },
      {
        word: '河川',
        kana: 'かせん',
        romaji: 'kasen',
        english: 'rivers / waterways',
        exampleSentence: {
          japanese: '大雨で周辺の河川の水位が上昇しました。',
          furigana: 'おおあめ で しゅうへん の かせん の すいい が じょうしょう しました。',
          romaji: 'Ooame de shuuhen no kasen no sui\'i ga joushou shimashita.',
          english: 'Due to heavy rain, the water levels of surrounding rivers rose.',
          literalBreakdown: 'Heavy-rain [by] vicinity [of] rivers [of] water-level [subject] rise did.'
        }
      }
    ],
    frequencyRank: 181
  },
  {
    id: 'k_kagami',
    literal: '鑑',
    jlpt: 'N1',
    grade: 8,
    strokeCount: 23,
    meanings: ['specimen', 'take warning from', 'learn from', 'mirror', 'judge'],
    readings: {
      onyomi: [{ kana: 'カン', romaji: 'kan' }],
      kunyomi: [{ kana: 'かんが.みる', romaji: 'kanga.miru' }, { kana: 'かがみ', romaji: 'kagami' }]
    },
    etymology: {
      ancientScriptType: 'Bronze Script (金文)',
      originStory: 'Composed of 金 (metal/bronze) and 監 (to oversee / look down into a basin of water). In ancient antiquity before glass mirrors were invented, people looked down into water basins or polished bronze plates (金) to inspect their reflection and conduct self-examination. In modern Japanese, it means to look into the past or examples as a mirror to judge actions wisely.',
      visualMnemonic: 'A polished bronze metal mirror (金) that you look closely into (監) to reflect upon your character and make wise decisions.',
      radicals: [
        { radical: '金', name: 'かね', meaning: 'metal / gold', role: 'semantic' },
        { radical: '監', name: 'かん', meaning: 'inspect / oversee', role: 'phonetic & semantic' }
      ]
    },
    compounds: [
      {
        word: '鑑みる',
        kana: 'かんがみる',
        romaji: 'kangamiru',
        english: 'to take into account / in light of / to learn from',
        exampleSentence: {
          japanese: '過去の失敗に鑑みて、新たな対策を講じる必要がある。',
          furigana: 'かこ の しっぱい に かんがみて、あらた な たいさく を こうじる ひつよう が ある。',
          romaji: 'Kako no shippai ni kangamite, arata na taisaku o koujiru hitsuyou ga aru.',
          english: 'In light of past failures, it is necessary to take new countermeasures.',
          literalBreakdown: 'Past [of] failure [in light of], new measures [object] take necessity [subject] exists.'
        }
      },
      {
        word: '図鑑',
        kana: 'ずかん',
        romaji: 'zukan',
        english: 'illustrated encyclopedia / field guide',
        exampleSentence: {
          japanese: '子供の頃、植物の図鑑を熱心に読んでいました。',
          furigana: 'こども の ころ、しょくぶつ の ずかん を ねっしん に よんで いました。',
          romaji: 'Kodomo no koro, shokubutsu no zukan o nesshin ni yonde imashita.',
          english: 'When I was a child, I eagerly read botanical illustrated guides.',
          literalBreakdown: 'Child [of] time, plant [of] field-guide [object] eagerly reading was.'
        }
      },
      {
        word: '鑑定',
        kana: 'かんてい',
        romaji: 'kantei',
        english: 'expert appraisal / authentic judgment',
        exampleSentence: {
          japanese: '専門家にこの古美術品の鑑定を依頼した。',
          furigana: 'せんもんか に この こびじゅつひん の かんてい を いらい した。',
          romaji: 'Senmonka ni kono kobijutsuhin no kantei o irai shita.',
          english: 'We requested an expert appraisal of this antique artwork.',
          literalBreakdown: 'Specialist [to] this antique-art [of] appraisal [object] request did.'
        }
      }
    ],
    frequencyRank: 814
  }
];
