import { KanaCharacter } from '@/types';

export const KANA_CHARACTERS: KanaCharacter[] = [
  // ==========================================
  // HIRAGANA: MAIN 46 (GOJUON 五十音)
  // ==========================================
  // A row
  { id: 'h_a', kana: 'あ', romaji: 'a', type: 'hiragana', category: 'gojuon', row: 'a', column: 'a', strokeCount: 3, mnemonic: 'An Apple with a stem on top.', audioText: 'あ', exampleWord: { word: 'あさ', reading: 'あさ', romaji: 'asa', english: 'morning' } },
  { id: 'h_i', kana: 'い', romaji: 'i', type: 'hiragana', category: 'gojuon', row: 'a', column: 'i', strokeCount: 2, mnemonic: 'Two Eels swimming side by side.', audioText: 'い', exampleWord: { word: 'いぬ', reading: 'いぬ', romaji: 'inu', english: 'dog' } },
  { id: 'h_u', kana: 'う', romaji: 'u', type: 'hiragana', category: 'gojuon', row: 'a', column: 'u', strokeCount: 2, mnemonic: 'An acrobat bent over backwards into a "U".', audioText: 'う', exampleWord: { word: 'うみ', reading: 'うみ', romaji: 'umi', english: 'sea' } },
  { id: 'h_e', kana: 'え', romaji: 'e', type: 'hiragana', category: 'gojuon', row: 'a', column: 'e', strokeCount: 2, mnemonic: 'An Energetic ninja sprinting up a ramp.', audioText: 'え', exampleWord: { word: 'えき', reading: 'えき', romaji: 'eki', english: 'station' } },
  { id: 'h_o', kana: 'お', romaji: 'o', type: 'hiragana', category: 'gojuon', row: 'a', column: 'o', strokeCount: 3, mnemonic: 'A golfer swinging a ball Over the green.', audioText: 'お', exampleWord: { word: 'おちゃ', reading: 'おちゃ', romaji: 'ocha', english: 'green tea' } },

  // KA row
  { id: 'h_ka', kana: 'か', romaji: 'ka', type: 'hiragana', category: 'gojuon', row: 'ka', column: 'a', strokeCount: 3, mnemonic: 'A sharp blade cutting a Kite.', audioText: 'か', exampleWord: { word: 'かさ', reading: 'かさ', romaji: 'kasa', english: 'umbrella' } },
  { id: 'h_ki', kana: 'き', romaji: 'ki', type: 'hiragana', category: 'gojuon', row: 'ka', column: 'i', strokeCount: 4, mnemonic: 'A classic antique key with notches.', audioText: 'き', exampleWord: { word: 'き', reading: 'き', romaji: 'ki', english: 'tree' } },
  { id: 'h_ku', kana: 'く', romaji: 'ku', type: 'hiragana', category: 'gojuon', row: 'ka', column: 'u', strokeCount: 1, mnemonic: 'The curved open beak of a Cuckoo bird.', audioText: 'く', exampleWord: { word: 'くるま', reading: 'くるま', romaji: 'kuruma', english: 'car' } },
  { id: 'h_ke', kana: 'け', romaji: 'ke', type: 'hiragana', category: 'gojuon', row: 'ka', column: 'e', strokeCount: 3, mnemonic: 'A wooden Keg of cold drink on a shelf.', audioText: 'け', exampleWord: { word: 'けさ', reading: 'けさ', romaji: 'kesa', english: 'this morning' } },
  { id: 'h_ko', kana: 'こ', romaji: 'ko', type: 'hiragana', category: 'gojuon', row: 'ka', column: 'o', strokeCount: 2, mnemonic: 'Two Koi fish swimming together in a circle.', audioText: 'こ', exampleWord: { word: 'こども', reading: 'こども', romaji: 'kodomo', english: 'child' } },

  // SA row
  { id: 'h_sa', kana: 'さ', romaji: 'sa', type: 'hiragana', category: 'gojuon', row: 'sa', column: 'a', strokeCount: 3, mnemonic: 'A wooden cup of Japanese Sake.', audioText: 'さ', exampleWord: { word: 'さくら', reading: 'さくら', romaji: 'sakura', english: 'cherry blossom' } },
  { id: 'h_shi', kana: 'し', romaji: 'shi', type: 'hiragana', category: 'gojuon', row: 'sa', column: 'i', strokeCount: 1, mnemonic: 'A curved fishing hook sinking into the Sea.', audioText: 'し', exampleWord: { word: 'しろ', reading: 'しろ', romaji: 'shiro', english: 'white' } },
  { id: 'h_su', kana: 'す', romaji: 'su', type: 'hiragana', category: 'gojuon', row: 'sa', column: 'u', strokeCount: 2, mnemonic: 'A curly straw sipping warm Soup.', audioText: 'す', exampleWord: { word: 'すし', reading: 'すし', romaji: 'sushi', english: 'sushi' } },
  { id: 'h_se', kana: 'せ', romaji: 'se', type: 'hiragana', category: 'gojuon', row: 'sa', column: 'e', strokeCount: 3, mnemonic: 'A speaker standing on a stage Saying a speech.', audioText: 'せ', exampleWord: { word: 'せんせい', reading: 'せんせい', romaji: 'sensei', english: 'teacher' } },
  { id: 'h_so', kana: 'そ', romaji: 'so', type: 'hiragana', category: 'gojuon', row: 'sa', column: 'o', strokeCount: 1, mnemonic: 'A needle and zigzag thread Sewing fabric.', audioText: 'そ', exampleWord: { word: 'そら', reading: 'そら', romaji: 'sora', english: 'sky' } },

  // TA row
  { id: 'h_ta', kana: 'た', romaji: 'ta', type: 'hiragana', category: 'gojuon', row: 'ta', column: 'a', strokeCount: 4, mnemonic: 'Spells out the letters "ta" in cursive.', audioText: 'た', exampleWord: { word: 'たべる', reading: 'たべる', romaji: 'taberu', english: 'to eat' } },
  { id: 'h_chi', kana: 'ち', romaji: 'chi', type: 'hiragana', category: 'gojuon', row: 'ta', column: 'i', strokeCount: 2, mnemonic: 'A Cheerleader doing a high jump.', audioText: 'ち', exampleWord: { word: 'ちず', reading: 'ちず', romaji: 'chizu', english: 'map' } },
  { id: 'h_tsu', kana: 'つ', romaji: 'tsu', type: 'hiragana', category: 'gojuon', row: 'ta', column: 'u', strokeCount: 1, mnemonic: 'A giant crashing Tsunami wave curling over.', audioText: 'つ', exampleWord: { word: 'つき', reading: 'つき', romaji: 'tsuki', english: 'moon' } },
  { id: 'h_te', kana: 'て', romaji: 'te', type: 'hiragana', category: 'gojuon', row: 'ta', column: 'e', strokeCount: 1, mnemonic: 'A happy dog wagging its Tail.', audioText: 'て', exampleWord: { word: 'て', reading: 'て', romaji: 'te', english: 'hand' } },
  { id: 'h_to', kana: 'と', romaji: 'to', type: 'hiragana', category: 'gojuon', row: 'ta', column: 'o', strokeCount: 2, mnemonic: 'A thorn stuck in a large big Toe.', audioText: 'と', exampleWord: { word: 'ともだち', reading: 'ともだち', romaji: 'tomodachi', english: 'friend' } },

  // NA row
  { id: 'h_na', kana: 'な', romaji: 'na', type: 'hiragana', category: 'gojuon', row: 'na', column: 'a', strokeCount: 4, mnemonic: 'A nun kneeling before a cross praying.', audioText: 'な', exampleWord: { word: 'なつ', reading: 'なつ', romaji: 'natsu', english: 'summer' } },
  { id: 'h_ni', kana: 'に', romaji: 'ni', type: 'hiragana', category: 'gojuon', row: 'na', column: 'i', strokeCount: 3, mnemonic: 'A needle sewing through two stitches.', audioText: 'に', exampleWord: { word: 'にほん', reading: 'にほん', romaji: 'nihon', english: 'Japan' } },
  { id: 'h_nu', kana: 'ぬ', romaji: 'nu', type: 'hiragana', category: 'gojuon', row: 'na', column: 'u', strokeCount: 2, mnemonic: 'Chopsticks curling around delicious Noodles.', audioText: 'ぬ', exampleWord: { word: 'ぬいぐるみ', reading: 'ぬいぐるみ', romaji: 'nuigurumi', english: 'stuffed animal' } },
  { id: 'h_ne', kana: 'ね', romaji: 'ne', type: 'hiragana', category: 'gojuon', row: 'na', column: 'e', strokeCount: 2, mnemonic: 'A kitten with a curly tail (neko).', audioText: 'ね', exampleWord: { word: 'ねこ', reading: 'ねこ', romaji: 'neko', english: 'cat' } },
  { id: 'h_no', kana: 'の', romaji: 'no', type: 'hiragana', category: 'gojuon', row: 'na', column: 'o', strokeCount: 1, mnemonic: 'A round "No Entry" road sign.', audioText: 'の', exampleWord: { word: 'のみもの', reading: 'のみもの', romaji: 'nomimono', english: 'beverage' } },

  // HA row
  { id: 'h_ha', kana: 'は', romaji: 'ha', type: 'hiragana', category: 'gojuon', row: 'ha', column: 'a', strokeCount: 3, mnemonic: 'A hockey stick hitting a ball.', audioText: 'は', exampleWord: { word: 'はな', reading: 'はな', romaji: 'hana', english: 'flower' } },
  { id: 'h_hi', kana: 'ひ', romaji: 'hi', type: 'hiragana', category: 'gojuon', row: 'ha', column: 'i', strokeCount: 1, mnemonic: 'A big joyful smiling face (he-he).', audioText: 'ひ', exampleWord: { word: 'ひと', reading: 'ひと', romaji: 'hito', english: 'person' } },
  { id: 'h_fu', kana: 'ふ', romaji: 'fu', type: 'hiragana', category: 'gojuon', row: 'ha', column: 'u', strokeCount: 4, mnemonic: 'Mt. Fuji with snow blown on its slopes.', audioText: 'ふ', exampleWord: { word: 'ふゆ', reading: 'ふゆ', romaji: 'fuyu', english: 'winter' } },
  { id: 'h_he', kana: 'へ', romaji: 'he', type: 'hiragana', category: 'gojuon', row: 'ha', column: 'e', strokeCount: 1, mnemonic: 'A steep mountain ridge or Helmet.', audioText: 'へ', exampleWord: { word: 'へや', reading: 'へや', romaji: 'heya', english: 'room' } },
  { id: 'h_ho', kana: 'ほ', romaji: 'ho', type: 'hiragana', category: 'gojuon', row: 'ha', column: 'o', strokeCount: 4, mnemonic: 'A guard wearing a helmet standing at Home.', audioText: 'ほ', exampleWord: { word: 'ほん', reading: 'ほん', romaji: 'hon', english: 'book' } },

  // MA row
  { id: 'h_ma', kana: 'ま', romaji: 'ma', type: 'hiragana', category: 'gojuon', row: 'ma', column: 'a', strokeCount: 3, mnemonic: 'A smiling mask with ribbons.', audioText: 'ま', exampleWord: { word: 'まち', reading: 'まち', romaji: 'machi', english: 'town' } },
  { id: 'h_mi', kana: 'み', romaji: 'mi', type: 'hiragana', category: 'gojuon', row: 'ma', column: 'i', strokeCount: 2, mnemonic: 'Looks like the number 21.', audioText: 'み', exampleWord: { word: 'みず', reading: 'みず', romaji: 'mizu', english: 'water' } },
  { id: 'h_mu', kana: 'む', romaji: 'mu', type: 'hiragana', category: 'gojuon', row: 'ma', column: 'u', strokeCount: 3, mnemonic: 'A cow with horns saying "Mooo".', audioText: 'む', exampleWord: { word: 'むし', reading: 'むし', romaji: 'mushi', english: 'insect' } },
  { id: 'h_me', kana: 'め', romaji: 'me', type: 'hiragana', category: 'gojuon', row: 'ma', column: 'e', strokeCount: 2, mnemonic: 'An eyeball with lashes (me = eye in Japanese).', audioText: 'め', exampleWord: { word: 'めがね', reading: 'めがね', romaji: 'megane', english: 'glasses' } },
  { id: 'h_mo', kana: 'も', romaji: 'mo', type: 'hiragana', category: 'gojuon', row: 'ma', column: 'o', strokeCount: 3, mnemonic: 'A fishing hook holding More worms.', audioText: 'も', exampleWord: { word: 'もの', reading: 'もの', romaji: 'mono', english: 'thing' } },

  // YA row
  { id: 'h_ya', kana: 'や', romaji: 'ya', type: 'hiragana', category: 'gojuon', row: 'ya', column: 'a', strokeCount: 3, mnemonic: 'A yak with long horns.', audioText: 'や', exampleWord: { word: 'やま', reading: 'やま', romaji: 'yama', english: 'mountain' } },
  { id: 'h_yu', kana: 'ゆ', romaji: 'yu', type: 'hiragana', category: 'gojuon', row: 'ya', column: 'u', strokeCount: 2, mnemonic: 'A swimming fish or a hot spring steam bath.', audioText: 'ゆ', exampleWord: { word: 'ゆき', reading: 'ゆき', romaji: 'yuki', english: 'snow' } },
  { id: 'h_yo', kana: 'よ', romaji: 'yo', type: 'hiragana', category: 'gojuon', row: 'ya', column: 'o', strokeCount: 2, mnemonic: 'A yo-yo suspended on a loop.', audioText: 'よ', exampleWord: { word: 'よる', reading: 'よる', romaji: 'yoru', english: 'night' } },

  // RA row
  { id: 'h_ra', kana: 'ら', romaji: 'ra', type: 'hiragana', category: 'gojuon', row: 'ra', column: 'a', strokeCount: 2, mnemonic: 'A rabbit sitting up ears alert.', audioText: 'ら', exampleWord: { word: 'らいしゅう', reading: 'らいしゅう', romaji: 'raishuu', english: 'next week' } },
  { id: 'h_ri', kana: 'り', romaji: 'ri', type: 'hiragana', category: 'gojuon', row: 'ra', column: 'i', strokeCount: 2, mnemonic: 'Reeds swaying along a riverbank.', audioText: 'り', exampleWord: { word: 'りんご', reading: 'りんご', romaji: 'ringo', english: 'apple' } },
  { id: 'h_ru', kana: 'る', romaji: 'ru', type: 'hiragana', category: 'gojuon', row: 'ra', column: 'u', strokeCount: 1, mnemonic: 'Three with a loop at the bottom.', audioText: 'る', exampleWord: { word: 'るす', reading: 'るす', romaji: 'rusu', english: 'absence' } },
  { id: 'h_re', kana: 'れ', romaji: 're', type: 'hiragana', category: 'gojuon', row: 'ra', column: 'e', strokeCount: 2, mnemonic: 'A runner leaning over resting on a knee.', audioText: 'れ', exampleWord: { word: 'れきし', reading: 'れきし', romaji: 'rekishi', english: 'history' } },
  { id: 'h_ro', kana: 'ろ', romaji: 'ro', type: 'hiragana', category: 'gojuon', row: 'ra', column: 'o', strokeCount: 1, mnemonic: 'A road turning corners (like 3 without a loop).', audioText: 'ろ', exampleWord: { word: 'ろうそく', reading: 'ろうそく', romaji: 'rousoku', english: 'candle' } },

  // WA row & N
  { id: 'h_wa', kana: 'わ', romaji: 'wa', type: 'hiragana', category: 'gojuon', row: 'wa', column: 'a', strokeCount: 2, mnemonic: 'A wasp with a large curved abdomen.', audioText: 'わ', exampleWord: { word: 'わたし', reading: 'わたし', romaji: 'watashi', english: 'I / me' } },
  { id: 'h_wo', kana: 'を', romaji: 'o (typed: wo)', type: 'hiragana', category: 'gojuon', row: 'wa', column: 'o', strokeCount: 3, mnemonic: 'Pronounced "o" in modern Japanese (used exclusively as the object particle を); typed as "wo" on keyboards.', audioText: 'を', exampleWord: { word: 'みずをのむ', reading: 'みずをのむ', romaji: 'mizu o nomu', english: 'drink water' } },
  { id: 'h_n', kana: 'ん', romaji: 'n', type: 'hiragana', category: 'gojuon', row: 'wa', column: 'n', strokeCount: 1, mnemonic: 'Curving cursive letter "n".', audioText: 'ん', exampleWord: { word: 'にほん', reading: 'にほん', romaji: 'nihon', english: 'Japan' } },

  // ==========================================
  // HIRAGANA: DAKUTEN (VOICED SOUNDS 濁音)
  // ==========================================
  { id: 'h_ga', kana: 'が', romaji: 'ga', type: 'hiragana', category: 'dakuten', row: 'ga', column: 'a', strokeCount: 5, mnemonic: 'か (ka) with two voicing marks.', audioText: 'が', exampleWord: { word: 'がくせい', reading: 'がくせい', romaji: 'gakusei', english: 'student' } },
  { id: 'h_gi', kana: 'ぎ', romaji: 'gi', type: 'hiragana', category: 'dakuten', row: 'ga', column: 'i', strokeCount: 6, mnemonic: 'き (ki) with two voicing marks.', audioText: 'ぎ', exampleWord: { word: 'ぎんこう', reading: 'ぎんこう', romaji: 'ginkou', english: 'bank' } },
  { id: 'h_gu', kana: 'ぐ', romaji: 'gu', type: 'hiragana', category: 'dakuten', row: 'ga', column: 'u', strokeCount: 3, mnemonic: 'く (ku) with two voicing marks.', audioText: 'ぐ', exampleWord: { word: 'ぐらい', reading: 'ぐらい', romaji: 'gurai', english: 'approximately' } },
  { id: 'h_ge', kana: 'げ', romaji: 'ge', type: 'hiragana', category: 'dakuten', row: 'ga', column: 'e', strokeCount: 5, mnemonic: 'け (ke) with two voicing marks.', audioText: 'げ', exampleWord: { word: 'げんき', reading: 'げんき', romaji: 'genki', english: 'healthy' } },
  { id: 'h_go', kana: 'ご', romaji: 'go', type: 'hiragana', category: 'dakuten', row: 'ga', column: 'o', strokeCount: 4, mnemonic: 'こ (ko) with two voicing marks.', audioText: 'ご', exampleWord: { word: 'ごはん', reading: 'ごはん', romaji: 'gohan', english: 'cooked rice' } },

  { id: 'h_za', kana: 'ざ', romaji: 'za', type: 'hiragana', category: 'dakuten', row: 'za', column: 'a', strokeCount: 5, mnemonic: 'さ (sa) with two voicing marks.', audioText: 'ざ', exampleWord: { word: 'ざっし', reading: 'ざっし', romaji: 'zasshi', english: 'magazine' } },
  { id: 'h_ji', kana: 'じ', romaji: 'ji', type: 'hiragana', category: 'dakuten', row: 'za', column: 'i', strokeCount: 3, mnemonic: 'し (shi) with two voicing marks.', audioText: 'じ', exampleWord: { word: 'じかん', reading: 'じかん', romaji: 'jikan', english: 'time' } },
  { id: 'h_zu', kana: 'ず', romaji: 'zu', type: 'hiragana', category: 'dakuten', row: 'za', column: 'u', strokeCount: 4, mnemonic: 'す (su) with two voicing marks.', audioText: 'ず', exampleWord: { word: 'ずっと', reading: 'ずっと', romaji: 'zutto', english: 'all along' } },
  { id: 'h_ze', kana: 'ぜ', romaji: 'ze', type: 'hiragana', category: 'dakuten', row: 'za', column: 'e', strokeCount: 5, mnemonic: 'せ (se) with two voicing marks.', audioText: 'ぜ', exampleWord: { word: 'ぜんぶ', reading: 'ぜんぶ', romaji: 'zenbu', english: 'all / everything' } },
  { id: 'h_zo', kana: 'ぞ', romaji: 'zo', type: 'hiragana', category: 'dakuten', row: 'za', column: 'o', strokeCount: 3, mnemonic: 'そ (so) with two voicing marks.', audioText: 'ぞ', exampleWord: { word: 'ぞう', reading: 'ぞう', romaji: 'zou', english: 'elephant' } },

  { id: 'h_da', kana: 'だ', romaji: 'da', type: 'hiragana', category: 'dakuten', row: 'da', column: 'a', strokeCount: 6, mnemonic: 'た (ta) with two voicing marks.', audioText: 'だ', exampleWord: { word: 'だれ', reading: 'だれ', romaji: 'dare', english: 'who' } },
  { id: 'h_dji', kana: 'ぢ', romaji: 'dji (ji)', type: 'hiragana', category: 'dakuten', row: 'da', column: 'i', strokeCount: 4, mnemonic: 'ち (chi) with two voicing marks.', audioText: 'ぢ', exampleWord: { word: 'はなぢ', reading: 'はなぢ', romaji: 'hanaji', english: 'nosebleed' } },
  { id: 'h_dzu', kana: 'づ', romaji: 'dzu (zu)', type: 'hiragana', category: 'dakuten', row: 'da', column: 'u', strokeCount: 3, mnemonic: 'つ (tsu) with two voicing marks.', audioText: 'づ', exampleWord: { word: 'つづく', reading: 'つづく', romaji: 'tsudzuku', english: 'to continue' } },
  { id: 'h_de', kana: 'で', romaji: 'de', type: 'hiragana', category: 'dakuten', row: 'da', column: 'e', strokeCount: 3, mnemonic: 'て (te) with two voicing marks.', audioText: 'で', exampleWord: { word: 'でんしゃ', reading: 'でんしゃ', romaji: 'densha', english: 'train' } },
  { id: 'h_do', kana: 'ど', romaji: 'do', type: 'hiragana', category: 'dakuten', row: 'da', column: 'o', strokeCount: 4, mnemonic: 'と (to) with two voicing marks.', audioText: 'ど', exampleWord: { word: 'どこ', reading: 'どこ', romaji: 'doko', english: 'where' } },

  { id: 'h_ba', kana: 'ば', romaji: 'ba', type: 'hiragana', category: 'dakuten', row: 'ba', column: 'a', strokeCount: 5, mnemonic: 'は (ha) with two voicing marks.', audioText: 'ば', exampleWord: { word: 'ばんごう', reading: 'ばんごう', romaji: 'bangou', english: 'number' } },
  { id: 'h_bi', kana: 'び', romaji: 'bi', type: 'hiragana', category: 'dakuten', row: 'ba', column: 'i', strokeCount: 3, mnemonic: 'ひ (hi) with two voicing marks.', audioText: 'び', exampleWord: { word: 'びょういん', reading: 'びょういん', romaji: 'byouin', english: 'hospital' } },
  { id: 'h_bu', kana: 'ぶ', romaji: 'bu', type: 'hiragana', category: 'dakuten', row: 'ba', column: 'u', strokeCount: 6, mnemonic: 'ふ (fu) with two voicing marks.', audioText: 'ぶ', exampleWord: { word: 'ぶんぽう', reading: 'ぶんぽう', romaji: 'bunpou', english: 'grammar' } },
  { id: 'h_be', kana: 'べ', romaji: 'be', type: 'hiragana', category: 'dakuten', row: 'ba', column: 'e', strokeCount: 3, mnemonic: 'へ (he) with two voicing marks.', audioText: 'べ', exampleWord: { word: 'べんきょう', reading: 'べんきょう', romaji: 'benkyou', english: 'study' } },
  { id: 'h_bo', kana: 'ぼ', romaji: 'bo', type: 'hiragana', category: 'dakuten', row: 'ba', column: 'o', strokeCount: 6, mnemonic: 'ほ (ho) with two voicing marks.', audioText: 'ぼ', exampleWord: { word: 'ぼうし', reading: 'ぼうし', romaji: 'boushi', english: 'hat' } },

  // ==========================================
  // HIRAGANA: HANDAKUTEN (SEMI-VOICED 半濁音)
  // ==========================================
  { id: 'h_pa', kana: 'ぱ', romaji: 'pa', type: 'hiragana', category: 'handakuten', row: 'pa', column: 'a', strokeCount: 4, mnemonic: 'は (ha) with a circle maru.', audioText: 'ぱ', exampleWord: { word: 'はっぱ', reading: 'はっぱ', romaji: 'happa', english: 'leaf' } },
  { id: 'h_pi', kana: 'ぴ', romaji: 'pi', type: 'hiragana', category: 'handakuten', row: 'pa', column: 'i', strokeCount: 2, mnemonic: 'ひ (hi) with a circle maru.', audioText: 'ぴ', exampleWord: { word: 'ぴかぴか', reading: 'ぴかぴか', romaji: 'pikapika', english: 'sparkling' } },
  { id: 'h_pu', kana: 'ぷ', romaji: 'pu', type: 'hiragana', category: 'handakuten', row: 'pa', column: 'u', strokeCount: 5, mnemonic: 'ふ (fu) with a circle maru.', audioText: 'ぷ', exampleWord: { word: 'てんぷら', reading: 'てんぷら', romaji: 'tenpura', english: 'tempura' } },
  { id: 'h_pe', kana: 'ぺ', romaji: 'pe', type: 'hiragana', category: 'handakuten', row: 'pa', column: 'e', strokeCount: 2, mnemonic: 'へ (he) with a circle maru.', audioText: 'ぺ', exampleWord: { word: 'ぺこぺこ', reading: 'ぺこぺこ', romaji: 'pekopeko', english: 'very hungry / starving' } },
  { id: 'h_po', kana: 'ぽ', romaji: 'po', type: 'hiragana', category: 'handakuten', row: 'pa', column: 'o', strokeCount: 5, mnemonic: 'ほ (ho) with a circle maru.', audioText: 'ぽ', exampleWord: { word: 'さんぽ', reading: 'さんぽ', romaji: 'sanpo', english: 'a walk / stroll' } },

  // ==========================================
  // HIRAGANA: COMBINATION (YOON 拗音)
  // ==========================================
  { id: 'h_kya', kana: 'きゃ', romaji: 'kya', type: 'hiragana', category: 'yoon', row: 'kya', column: 'a', strokeCount: 7, mnemonic: 'き (ki) + small ゃ (ya)', audioText: 'きゃ', exampleWord: { word: 'きゃく', reading: 'きゃく', romaji: 'kyaku', english: 'guest / customer' } },
  { id: 'h_kyu', kana: 'きゅ', romaji: 'kyu', type: 'hiragana', category: 'yoon', row: 'kya', column: 'u', strokeCount: 6, mnemonic: 'き (ki) + small ゅ (yu)', audioText: 'きゅ', exampleWord: { word: 'きゅうり', reading: 'きゅうり', romaji: 'kyuuri', english: 'cucumber' } },
  { id: 'h_kyo', kana: 'きょ', romaji: 'kyo', type: 'hiragana', category: 'yoon', row: 'kya', column: 'o', strokeCount: 6, mnemonic: 'き (ki) + small ょ (yo)', audioText: 'きょ', exampleWord: { word: 'きょう', reading: 'きょう', romaji: 'kyou', english: 'today' } },

  { id: 'h_sha', kana: 'しゃ', romaji: 'sha', type: 'hiragana', category: 'yoon', row: 'sha', column: 'a', strokeCount: 4, mnemonic: 'し (shi) + small ゃ (ya)', audioText: 'しゃ', exampleWord: { word: 'しゃしん', reading: 'しゃしん', romaji: 'shashin', english: 'photograph' } },
  { id: 'h_shu', kana: 'しゅ', romaji: 'shu', type: 'hiragana', category: 'yoon', row: 'sha', column: 'u', strokeCount: 3, mnemonic: 'し (shi) + small ゅ (yu)', audioText: 'しゅ', exampleWord: { word: 'しゅくだい', reading: 'しゅくだい', romaji: 'shukudai', english: 'homework' } },
  { id: 'h_sho', kana: 'しょ', romaji: 'sho', type: 'hiragana', category: 'yoon', row: 'sha', column: 'o', strokeCount: 3, mnemonic: 'し (shi) + small ょ (yo)', audioText: 'しょ', exampleWord: { word: 'しょくどう', reading: 'しょくどう', romaji: 'shokudou', english: 'cafeteria' } },

  { id: 'h_cha', kana: 'ちゃ', romaji: 'cha', type: 'hiragana', category: 'yoon', row: 'cha', column: 'a', strokeCount: 5, mnemonic: 'ち (chi) + small ゃ (ya)', audioText: 'ちゃ', exampleWord: { word: 'おちゃ', reading: 'おちゃ', romaji: 'ocha', english: 'green tea' } },
  { id: 'h_chu', kana: 'ちゅ', romaji: 'chu', type: 'hiragana', category: 'yoon', row: 'cha', column: 'u', strokeCount: 4, mnemonic: 'ち (chi) + small ゅ (yu)', audioText: 'ちゅ', exampleWord: { word: 'ちゅうごく', reading: 'ちゅうごく', romaji: 'chuugoku', english: 'China' } },
  { id: 'h_cho', kana: 'ちょ', romaji: 'cho', type: 'hiragana', category: 'yoon', row: 'cha', column: 'o', strokeCount: 4, mnemonic: 'ち (chi) + small ょ (yo)', audioText: 'ちょ', exampleWord: { word: 'ちょっと', reading: 'ちょっと', romaji: 'chotto', english: 'a little' } },

  { id: 'h_nya', kana: 'にゃ', romaji: 'nya', type: 'hiragana', category: 'yoon', row: 'nya', column: 'a', strokeCount: 6, mnemonic: 'に (ni) + small ゃ (ya)', audioText: 'にゃ', exampleWord: { word: 'にゃー', reading: 'にゃー', romaji: 'nyaa', english: 'meow (cat sound)' } },
  { id: 'h_nyu', kana: 'にゅ', romaji: 'nyu', type: 'hiragana', category: 'yoon', row: 'nya', column: 'u', strokeCount: 5, mnemonic: 'に (ni) + small ゅ (yu)', audioText: 'にゅ', exampleWord: { word: 'ぎゅうにゅう', reading: 'ぎゅうにゅう', romaji: 'gyuunyuu', english: 'milk' } },
  { id: 'h_nyo', kana: 'にょ', romaji: 'nyo', type: 'hiragana', category: 'yoon', row: 'nya', column: 'o', strokeCount: 5, mnemonic: 'に (ni) + small ょ (yo)', audioText: 'にょ', exampleWord: { word: 'にょろにょろ', reading: 'にょろにょろ', romaji: 'nyoronyoro', english: 'slithering / wriggling' } },

  { id: 'h_hya', kana: 'ひゃ', romaji: 'hya', type: 'hiragana', category: 'yoon', row: 'hya', column: 'a', strokeCount: 4, mnemonic: 'ひ (hi) + small ゃ (ya)', audioText: 'ひゃ', exampleWord: { word: 'ひゃく', reading: 'ひゃく', romaji: 'hyaku', english: 'one hundred' } },
  { id: 'h_hyu', kana: 'ひゅ', romaji: 'hyu', type: 'hiragana', category: 'yoon', row: 'hya', column: 'u', strokeCount: 3, mnemonic: 'ひ (hi) + small ゅ (yu)', audioText: 'ひゅ', exampleWord: { word: 'ひゅうが', reading: 'ひゅうが', romaji: 'hyuuga', english: 'sunny place' } },
  { id: 'h_hyo', kana: 'ひょ', romaji: 'hyo', type: 'hiragana', category: 'yoon', row: 'hya', column: 'o', strokeCount: 3, mnemonic: 'ひ (hi) + small ょ (yo)', audioText: 'ひょ', exampleWord: { word: 'ひょう', reading: 'ひょう', romaji: 'hyou', english: 'chart / table' } },

  { id: 'h_mya', kana: 'みゃ', romaji: 'mya', type: 'hiragana', category: 'yoon', row: 'mya', column: 'a', strokeCount: 5, mnemonic: 'み (mi) + small ゃ (ya)', audioText: 'みゃ', exampleWord: { word: 'みゃく', reading: 'みゃく', romaji: 'myaku', english: 'pulse' } },
  { id: 'h_myu', kana: 'みゅ', romaji: 'myu', type: 'hiragana', category: 'yoon', row: 'mya', column: 'u', strokeCount: 4, mnemonic: 'み (mi) + small ゅ (yu)', audioText: 'みゅ', exampleWord: { word: 'みゅう', reading: 'みゅう', romaji: 'myuu', english: 'mew (sound)' } },
  { id: 'h_myo', kana: 'みょ', romaji: 'myo', type: 'hiragana', category: 'yoon', row: 'mya', column: 'o', strokeCount: 4, mnemonic: 'み (mi) + small ょ (yo)', audioText: 'みょ', exampleWord: { word: 'みょうじ', reading: 'みょうじ', romaji: 'myouji', english: 'surname / family name' } },

  { id: 'h_rya', kana: 'りゃ', romaji: 'rya', type: 'hiragana', category: 'yoon', row: 'rya', column: 'a', strokeCount: 5, mnemonic: 'り (ri) + small ゃ (ya)', audioText: 'りゃ', exampleWord: { word: 'りゃくご', reading: 'りゃくご', romaji: 'ryakugo', english: 'abbreviation' } },
  { id: 'h_ryu', kana: 'りゅ', romaji: 'ryu', type: 'hiragana', category: 'yoon', row: 'rya', column: 'u', strokeCount: 4, mnemonic: 'り (ri) + small ゅ (yu)', audioText: 'りゅ', exampleWord: { word: 'りゅうがくせい', reading: 'りゅうがくせい', romaji: 'ryuugakusei', english: 'exchange student' } },
  { id: 'h_ryo', kana: 'りょ', romaji: 'ryo', type: 'hiragana', category: 'yoon', row: 'rya', column: 'o', strokeCount: 4, mnemonic: 'り (ri) + small ょ (yo)', audioText: 'りょ', exampleWord: { word: 'りょこう', reading: 'りょこう', romaji: 'ryokou', english: 'travel / trip' } },

  { id: 'h_gya', kana: 'ぎゃ', romaji: 'gya', type: 'hiragana', category: 'yoon', row: 'gya', column: 'a', strokeCount: 9, mnemonic: 'ぎ (gi) + small ゃ (ya)', audioText: 'ぎゃ', exampleWord: { word: 'ぎゃく', reading: 'ぎゃく', romaji: 'gyaku', english: 'opposite / reverse' } },
  { id: 'h_gyu', kana: 'ぎゅ', romaji: 'gyu', type: 'hiragana', category: 'yoon', row: 'gya', column: 'u', strokeCount: 8, mnemonic: 'ぎ (gi) + small ゅ (yu)', audioText: 'ぎゅ', exampleWord: { word: 'ぎゅうにく', reading: 'ぎゅうにく', romaji: 'gyuuniku', english: 'beef' } },
  { id: 'h_gyo', kana: 'ぎょ', romaji: 'gyo', type: 'hiragana', category: 'yoon', row: 'gya', column: 'o', strokeCount: 8, mnemonic: 'ぎ (gi) + small ょ (yo)', audioText: 'ぎょ', exampleWord: { word: 'きんぎょ', reading: 'きんぎょ', romaji: 'kingyo', english: 'goldfish' } },

  { id: 'h_ja', kana: 'じゃ', romaji: 'ja', type: 'hiragana', category: 'yoon', row: 'ja', column: 'a', strokeCount: 6, mnemonic: 'じ (ji) + small ゃ (ya)', audioText: 'じゃ', exampleWord: { word: 'じゃあね', reading: 'じゃあね', romaji: 'jaa ne', english: 'see you later' } },
  { id: 'h_ju', kana: 'じゅ', romaji: 'ju', type: 'hiragana', category: 'yoon', row: 'ja', column: 'u', strokeCount: 5, mnemonic: 'じ (ji) + small ゅ (yu)', audioText: 'じゅ', exampleWord: { word: 'じゅぎょう', reading: 'じゅぎょう', romaji: 'jugyou', english: 'class / lesson' } },
  { id: 'h_jo', kana: 'じょ', romaji: 'jo', type: 'hiragana', category: 'yoon', row: 'ja', column: 'o', strokeCount: 5, mnemonic: 'じ (ji) + small ょ (yo)', audioText: 'じょ', exampleWord: { word: 'じょうず', reading: 'じょうず', romaji: 'jouzu', english: 'skilled / good at' } },

  { id: 'h_bya', kana: 'びゃ', romaji: 'bya', type: 'hiragana', category: 'yoon', row: 'bya', column: 'a', strokeCount: 6, mnemonic: 'び (bi) + small ゃ (ya)', audioText: 'びゃ', exampleWord: { word: 'さんびゃく', reading: 'さんびゃく', romaji: 'sanbyaku', english: 'three hundred' } },
  { id: 'h_byu', kana: 'びゅ', romaji: 'byu', type: 'hiragana', category: 'yoon', row: 'bya', column: 'u', strokeCount: 5, mnemonic: 'び (bi) + small ゅ (yu)', audioText: 'びゅ', exampleWord: { word: 'びゅうびゅう', reading: 'びゅうびゅう', romaji: 'byuubyuu', english: 'wind whistling' } },
  { id: 'h_byo', kana: 'びょ', romaji: 'byo', type: 'hiragana', category: 'yoon', row: 'bya', column: 'o', strokeCount: 5, mnemonic: 'び (bi) + small ょ (yo)', audioText: 'びょ', exampleWord: { word: 'びょういん', reading: 'びょういん', romaji: 'byouin', english: 'hospital' } },

  { id: 'h_pya', kana: 'ぴゃ', romaji: 'pya', type: 'hiragana', category: 'yoon', row: 'pya', column: 'a', strokeCount: 5, mnemonic: 'ぴ (pi) + small ゃ (ya)', audioText: 'ぴゃ', exampleWord: { word: 'ろっぴゃく', reading: 'ろっぴゃく', romaji: 'roppyaku', english: 'six hundred' } },
  { id: 'h_pyu', kana: 'ぴゅ', romaji: 'pyu', type: 'hiragana', category: 'yoon', row: 'pya', column: 'u', strokeCount: 4, mnemonic: 'ぴ (pi) + small ゅ (yu)', audioText: 'ぴゅ', exampleWord: { word: 'ぴゅうぴゅう', reading: 'ぴゅうぴゅう', romaji: 'pyuupyuu', english: 'whistling sound' } },
  { id: 'h_pyo', kana: 'ぴょ', romaji: 'pyo', type: 'hiragana', category: 'yoon', row: 'pya', column: 'o', strokeCount: 4, mnemonic: 'ぴ (pi) + small ょ (yo)', audioText: 'ぴょ', exampleWord: { word: 'ぴょんぴょん', reading: 'ぴょんぴょん', romaji: 'pyonpyon', english: 'hopping / bouncing' } },

  // ==========================================
  // HIRAGANA: SOKUON (SILENT BEAT 促音)
  // ==========================================
  { id: 'h_sokuon', kana: 'っ', romaji: 'っ (small tsu)', type: 'hiragana', category: 'sokuon', row: 'ta', column: 'u', strokeCount: 1, mnemonic: 'Half-sized つ that catches the breath for 1 silent beat before a double consonant.', audioText: 'っ', exampleWord: { word: 'きって', reading: 'きって', romaji: 'kitte', english: 'postage stamp' } },

  // ==========================================
  // KATAKANA: MAIN 46 (GOJUON 五十音)
  // ==========================================
  // A row
  { id: 'k_a', kana: 'ア', romaji: 'a', type: 'katakana', category: 'gojuon', row: 'a', column: 'a', strokeCount: 2, mnemonic: 'A sharp Axe blade.', audioText: 'ア', exampleWord: { word: 'アメリカ', reading: 'アメリカ', romaji: 'Amerika', english: 'America' } },
  { id: 'k_i', kana: 'イ', romaji: 'i', type: 'katakana', category: 'gojuon', row: 'a', column: 'i', strokeCount: 2, mnemonic: 'An Easel standing on two legs.', audioText: 'イ', exampleWord: { word: 'イギリス', reading: 'イギリス', romaji: 'Igirisu', english: 'United Kingdom' } },
  { id: 'k_u', kana: 'ウ', romaji: 'u', type: 'katakana', category: 'gojuon', row: 'a', column: 'u', strokeCount: 3, mnemonic: 'An antenna pointing Up.', audioText: 'ウ', exampleWord: { word: 'ウェブ', reading: 'ウェブ', romaji: 'webu', english: 'web' } },
  { id: 'k_e', kana: 'エ', romaji: 'e', type: 'katakana', category: 'gojuon', row: 'a', column: 'e', strokeCount: 3, mnemonic: 'An Elevator I-beam.', audioText: 'エ', exampleWord: { word: 'エアコン', reading: 'エアコン', romaji: 'eakon', english: 'air conditioner' } },
  { id: 'k_o', kana: 'オ', romaji: 'o', type: 'katakana', category: 'gojuon', row: 'a', column: 'o', strokeCount: 3, mnemonic: 'An Opera singer with arm outstretched.', audioText: 'オ', exampleWord: { word: 'オレンジ', reading: 'オレンジ', romaji: 'orenji', english: 'orange' } },

  // KA row
  { id: 'k_ka', kana: 'カ', romaji: 'ka', type: 'katakana', category: 'gojuon', row: 'ka', column: 'a', strokeCount: 2, mnemonic: 'Sharp blade like hiragana か without accent.', audioText: 'カ', exampleWord: { word: 'カメラ', reading: 'カメラ', romaji: 'kamera', english: 'camera' } },
  { id: 'k_ki', kana: 'キ', romaji: 'ki', type: 'katakana', category: 'gojuon', row: 'ka', column: 'i', strokeCount: 3, mnemonic: 'A Key with two bars.', audioText: 'キ', exampleWord: { word: 'キッチン', reading: 'キッチン', romaji: 'kicchin', english: 'kitchen' } },
  { id: 'k_ku', kana: 'ク', romaji: 'ku', type: 'katakana', category: 'gojuon', row: 'ka', column: 'u', strokeCount: 2, mnemonic: 'A Chef Cook hat silhouette.', audioText: 'ク', exampleWord: { word: 'クラス', reading: 'クラス', romaji: 'kurasu', english: 'class' } },
  { id: 'k_ke', kana: 'ケ', romaji: 'ke', type: 'katakana', category: 'gojuon', row: 'ka', column: 'e', strokeCount: 3, mnemonic: 'A Kettle with steam rising.', audioText: 'ケ', exampleWord: { word: 'ケーキ', reading: 'ケーキ', romaji: 'keeki', english: 'cake' } },
  { id: 'k_ko', kana: 'コ', romaji: 'ko', type: 'katakana', category: 'gojuon', row: 'ka', column: 'o', strokeCount: 2, mnemonic: 'A sharp 90-degree Corner of a box.', audioText: 'コ', exampleWord: { word: 'コーヒー', reading: 'コーヒー', romaji: 'koohii', english: 'coffee' } },

  // SA row
  { id: 'k_sa', kana: 'サ', romaji: 'sa', type: 'katakana', category: 'gojuon', row: 'sa', column: 'a', strokeCount: 3, mnemonic: 'Three Sardines on a cutting board.', audioText: 'サ', exampleWord: { word: 'サンドイッチ', reading: 'サンドイッチ', romaji: 'sandoicchi', english: 'sandwich' } },
  { id: 'k_shi', kana: 'シ', romaji: 'shi', type: 'katakana', category: 'gojuon', row: 'sa', column: 'i', strokeCount: 3, mnemonic: 'Tidal waves washing upward ashore.', audioText: 'シ', exampleWord: { word: 'シャツ', reading: 'シャツ', romaji: 'shatsu', english: 'shirt' } },
  { id: 'k_su', kana: 'ス', romaji: 'su', type: 'katakana', category: 'gojuon', row: 'sa', column: 'u', strokeCount: 2, mnemonic: 'A skier zooming downhill on Snow.', audioText: 'ス', exampleWord: { word: 'スポーツ', reading: 'スポーツ', romaji: 'supootsu', english: 'sports' } },
  { id: 'k_se', kana: 'セ', romaji: 'se', type: 'katakana', category: 'gojuon', row: 'sa', column: 'e', strokeCount: 2, mnemonic: 'A person standing at a Set podium.', audioText: 'セ', exampleWord: { word: 'セーター', reading: 'セーター', romaji: 'seetaa', english: 'sweater' } },
  { id: 'k_so', kana: 'ソ', romaji: 'so', type: 'katakana', category: 'gojuon', row: 'sa', column: 'o', strokeCount: 2, mnemonic: 'One needle stitching down from above.', audioText: 'ソ', exampleWord: { word: 'ソファ', reading: 'ソファ', romaji: 'sofa', english: 'sofa' } },

  // TA row
  { id: 'k_ta', kana: 'タ', romaji: 'ta', type: 'katakana', category: 'gojuon', row: 'ta', column: 'a', strokeCount: 3, mnemonic: 'A kite with a long Tail flapping.', audioText: 'タ', exampleWord: { word: 'タクシー', reading: 'タクシー', romaji: 'takushii', english: 'taxi' } },
  { id: 'k_chi', kana: 'チ', romaji: 'chi', type: 'katakana', category: 'gojuon', row: 'ta', column: 'i', strokeCount: 3, mnemonic: 'Cheerleader with pom-poms.', audioText: 'チ', exampleWord: { word: 'チーズ', reading: 'チーズ', romaji: 'chiizu', english: 'cheese' } },
  { id: 'k_tsu', kana: 'ツ', romaji: 'tsu', type: 'katakana', category: 'gojuon', row: 'ta', column: 'u', strokeCount: 3, mnemonic: 'Two drops dripping down into a Tsunami pool.', audioText: 'ツ', exampleWord: { word: 'ツアー', reading: 'ツアー', romaji: 'tsuaa', english: 'tour' } },
  { id: 'k_te', kana: 'テ', romaji: 'te', type: 'katakana', category: 'gojuon', row: 'ta', column: 'e', strokeCount: 3, mnemonic: 'A Television antenna on a pole.', audioText: 'テ', exampleWord: { word: 'テレビ', reading: 'テレビ', romaji: 'terebi', english: 'television' } },
  { id: 'k_to', kana: 'ト', romaji: 'to', type: 'katakana', category: 'gojuon', row: 'ta', column: 'o', strokeCount: 2, mnemonic: 'A Totem pole standing upright.', audioText: 'ト', exampleWord: { word: 'トマト', reading: 'トマト', romaji: 'tomato', english: 'tomato' } },

  // NA row
  { id: 'k_na', kana: 'ナ', romaji: 'na', type: 'katakana', category: 'gojuon', row: 'na', column: 'a', strokeCount: 2, mnemonic: 'A chef slicing with a sharp Knife.', audioText: 'ナ', exampleWord: { word: 'ナイフ', reading: 'ナイフ', romaji: 'naifu', english: 'knife' } },
  { id: 'k_ni', kana: 'ニ', romaji: 'ni', type: 'katakana', category: 'gojuon', row: 'na', column: 'i', strokeCount: 2, mnemonic: 'Two parallel Needle pins (also kanji for 2 二).', audioText: 'ニ', exampleWord: { word: 'ニュース', reading: 'ニュース', romaji: 'nyuusu', english: 'news' } },
  { id: 'k_nu', kana: 'ヌ', romaji: 'nu', type: 'katakana', category: 'gojuon', row: 'na', column: 'u', strokeCount: 2, mnemonic: 'Chopsticks holding a long Noodle.', audioText: 'ヌ', exampleWord: { word: 'カヌー', reading: 'カヌー', romaji: 'kanuu', english: 'canoe' } },
  { id: 'k_ne', kana: 'ネ', romaji: 'ne', type: 'katakana', category: 'gojuon', row: 'na', column: 'e', strokeCount: 4, mnemonic: 'A formal Necktie collar.', audioText: 'ネ', exampleWord: { word: 'ネクタイ', reading: 'ネクタイ', romaji: 'nekutai', english: 'necktie' } },
  { id: 'k_no', kana: 'ノ', romaji: 'no', type: 'katakana', category: 'gojuon', row: 'na', column: 'o', strokeCount: 1, mnemonic: 'A long straight slope with No turns.', audioText: 'ノ', exampleWord: { word: 'ノート', reading: 'ノート', romaji: 'nooto', english: 'notebook' } },

  // HA row
  { id: 'k_ha', kana: 'ハ', romaji: 'ha', type: 'katakana', category: 'gojuon', row: 'ha', column: 'a', strokeCount: 2, mnemonic: 'A straw Hat hanging down.', audioText: 'ハ', exampleWord: { word: 'ハンバーガー', reading: 'ハンバーガー', romaji: 'hanbaagaa', english: 'hamburger' } },
  { id: 'k_hi', kana: 'ヒ', romaji: 'hi', type: 'katakana', category: 'gojuon', row: 'ha', column: 'i', strokeCount: 2, mnemonic: 'A Hero pointing upwards to the sky.', audioText: 'ヒ', exampleWord: { word: 'ヒント', reading: 'ヒント', romaji: 'hinto', english: 'hint' } },
  { id: 'k_fu', kana: 'フ', romaji: 'fu', type: 'katakana', category: 'gojuon', row: 'ha', column: 'u', strokeCount: 1, mnemonic: 'An owl swooping down fast.', audioText: 'フ', exampleWord: { word: 'フォーク', reading: 'フォーク', romaji: 'fooku', english: 'fork' } },
  { id: 'k_he', kana: 'ヘ', romaji: 'he', type: 'katakana', category: 'gojuon', row: 'ha', column: 'e', strokeCount: 1, mnemonic: 'A sharp steep mountain peak (same as hiragana へ).', audioText: 'ヘ', exampleWord: { word: 'ヘルメット', reading: 'ヘルメット', romaji: 'herumetto', english: 'helmet' } },
  { id: 'k_ho', kana: 'ホ', romaji: 'ho', type: 'katakana', category: 'gojuon', row: 'ha', column: 'o', strokeCount: 4, mnemonic: 'A signpost pointing to a warm Home.', audioText: 'ホ', exampleWord: { word: 'ホテル', reading: 'ホテル', romaji: 'hoteru', english: 'hotel' } },

  // MA row
  { id: 'k_ma', kana: 'マ', romaji: 'ma', type: 'katakana', category: 'gojuon', row: 'ma', column: 'a', strokeCount: 2, mnemonic: 'A glass mug filled with drink.', audioText: 'マ', exampleWord: { word: 'マスク', reading: 'マスク', romaji: 'masuku', english: 'mask' } },
  { id: 'k_mi', kana: 'ミ', romaji: 'mi', type: 'katakana', category: 'gojuon', row: 'ma', column: 'i', strokeCount: 3, mnemonic: 'Three strings on a Mini musical instrument.', audioText: 'ミ', exampleWord: { word: 'ミルク', reading: 'ミルク', romaji: 'miruku', english: 'milk' } },
  { id: 'k_mu', kana: 'ム', romaji: 'mu', type: 'katakana', category: 'gojuon', row: 'ma', column: 'u', strokeCount: 2, mnemonic: 'A triangle shaped Music cow.', audioText: 'ム', exampleWord: { word: 'ムード', reading: 'ムード', romaji: 'muudo', english: 'mood' } },
  { id: 'k_me', kana: 'メ', romaji: 'me', type: 'katakana', category: 'gojuon', row: 'ma', column: 'e', strokeCount: 2, mnemonic: 'An "X" marking a treasure point.', audioText: 'メ', exampleWord: { word: 'メニュー', reading: 'メニュー', romaji: 'menyuu', english: 'menu' } },
  { id: 'k_mo', kana: 'モ', romaji: 'mo', type: 'katakana', category: 'gojuon', row: 'ma', column: 'o', strokeCount: 3, mnemonic: 'A metal monitor mount with More bars.', audioText: 'モ', exampleWord: { word: 'モデル', reading: 'モデル', romaji: 'moderu', english: 'model' } },

  // YA row
  { id: 'k_ya', kana: 'ヤ', romaji: 'ya', type: 'katakana', category: 'gojuon', row: 'ya', column: 'a', strokeCount: 2, mnemonic: 'A sailboat Yacht floating on open water.', audioText: 'ヤ', exampleWord: { word: 'ヤカン', reading: 'ヤカン', romaji: 'yakan', english: 'kettle' } },
  { id: 'k_yu', kana: 'ユ', romaji: 'yu', type: 'katakana', category: 'gojuon', row: 'ya', column: 'u', strokeCount: 2, mnemonic: 'A fishhook shaped like an open U.', audioText: 'ユ', exampleWord: { word: 'ユニフォーム', reading: 'ユニフォーム', romaji: 'yunifoomu', english: 'uniform' } },
  { id: 'k_yo', kana: 'ヨ', romaji: 'yo', type: 'katakana', category: 'gojuon', row: 'ya', column: 'o', strokeCount: 3, mnemonic: 'A yogurt carton shelf with three tiers.', audioText: 'ヨ', exampleWord: { word: 'ヨーグルト', reading: 'ヨーグルト', romaji: 'yooguruto', english: 'yogurt' } },

  // RA row
  { id: 'k_ra', kana: 'ラ', romaji: 'ra', type: 'katakana', category: 'gojuon', row: 'ra', column: 'a', strokeCount: 2, mnemonic: 'A Radio with an antenna sticking out.', audioText: 'ラ', exampleWord: { word: 'ラジオ', reading: 'ラジオ', romaji: 'rajio', english: 'radio' } },
  { id: 'k_ri', kana: 'リ', romaji: 'ri', type: 'katakana', category: 'gojuon', row: 'ra', column: 'i', strokeCount: 2, mnemonic: 'Two Ribbon stripes hanging straight.', audioText: 'リ', exampleWord: { word: 'リーダー', reading: 'リーダー', romaji: 'riidaa', english: 'leader' } },
  { id: 'k_ru', kana: 'ル', romaji: 'ru', type: 'katakana', category: 'gojuon', row: 'ra', column: 'u', strokeCount: 2, mnemonic: 'Roots curling down into the earth.', audioText: 'ル', exampleWord: { word: 'ルール', reading: 'ルール', romaji: 'ruuru', english: 'rule' } },
  { id: 'k_re', kana: 'レ', romaji: 're', type: 'katakana', category: 'gojuon', row: 'ra', column: 'e', strokeCount: 1, mnemonic: 'A straight Letter "L" flipped around.', audioText: 'レ', exampleWord: { word: 'レストラン', reading: 'レストラン', romaji: 'resutoran', english: 'restaurant' } },
  { id: 'k_ro', kana: 'ロ', romaji: 'ro', type: 'katakana', category: 'gojuon', row: 'ra', column: 'o', strokeCount: 3, mnemonic: 'A square Robot mouth.', audioText: 'ロ', exampleWord: { word: 'ロボット', reading: 'ロボット', romaji: 'robotto', english: 'robot' } },

  // WA row & N
  { id: 'k_wa', kana: 'ワ', romaji: 'wa', type: 'katakana', category: 'gojuon', row: 'wa', column: 'a', strokeCount: 2, mnemonic: 'A wine glass cup silhouette.', audioText: 'ワ', exampleWord: { word: 'ワイン', reading: 'ワイン', romaji: 'wain', english: 'wine' } },
  { id: 'k_wo', kana: 'ヲ', romaji: 'wo', type: 'katakana', category: 'gojuon', row: 'wa', column: 'o', strokeCount: 3, mnemonic: 'Rarely used in katakana except for stylistic titles.', audioText: 'ヲ', exampleWord: { word: 'ヲタク', reading: 'ヲタク', romaji: 'wotaku', english: 'otaku' } },
  { id: 'k_n', kana: 'ン', romaji: 'n', type: 'katakana', category: 'gojuon', row: 'wa', column: 'n', strokeCount: 2, mnemonic: 'A needle flicking up from the bottom.', audioText: 'ン', exampleWord: { word: 'パン', reading: 'パン', romaji: 'pan', english: 'bread' } },

  // ==========================================
  // KATAKANA: DAKUTEN (VOICED ガギグゲゴ etc.)
  // ==========================================
  { id: 'k_ga', kana: 'ガ', romaji: 'ga', type: 'katakana', category: 'dakuten', row: 'ga', column: 'a', strokeCount: 4, mnemonic: 'カ (ka) with voicing marks.', audioText: 'ガ', exampleWord: { word: 'ガラス', reading: 'ガラス', romaji: 'garasu', english: 'glass' } },
  { id: 'k_gi', kana: 'ギ', romaji: 'gi', type: 'katakana', category: 'dakuten', row: 'ga', column: 'i', strokeCount: 5, mnemonic: 'キ (ki) with voicing marks.', audioText: 'ギ', exampleWord: { word: 'ギター', reading: 'ギター', romaji: 'gitaa', english: 'guitar' } },
  { id: 'k_gu', kana: 'グ', romaji: 'gu', type: 'katakana', category: 'dakuten', row: 'ga', column: 'u', strokeCount: 4, mnemonic: 'ク (ku) with voicing marks.', audioText: 'グ', exampleWord: { word: 'グループ', reading: 'グループ', romaji: 'guruupu', english: 'group' } },
  { id: 'k_ge', kana: 'ゲ', romaji: 'ge', type: 'katakana', category: 'dakuten', row: 'ga', column: 'e', strokeCount: 5, mnemonic: 'ケ (ke) with voicing marks.', audioText: 'ゲ', exampleWord: { word: 'ゲーム', reading: 'ゲーム', romaji: 'geemu', english: 'game' } },
  { id: 'k_go', kana: 'ゴ', romaji: 'go', type: 'katakana', category: 'dakuten', row: 'ga', column: 'o', strokeCount: 4, mnemonic: 'コ (ko) with voicing marks.', audioText: 'ゴ', exampleWord: { word: 'ゴルフ', reading: 'ゴルフ', romaji: 'gorufu', english: 'golf' } },

  { id: 'k_za', kana: 'ザ', romaji: 'za', type: 'katakana', category: 'dakuten', row: 'za', column: 'a', strokeCount: 5, mnemonic: 'サ (sa) with voicing marks.', audioText: 'ザ', exampleWord: { word: 'デザート', reading: 'デザート', romaji: 'dezaato', english: 'dessert' } },
  { id: 'k_ji', kana: 'ジ', romaji: 'ji', type: 'katakana', category: 'dakuten', row: 'za', column: 'i', strokeCount: 5, mnemonic: 'シ (shi) with voicing marks.', audioText: 'ジ', exampleWord: { word: 'ジュース', reading: 'ジュース', romaji: 'juusu', english: 'juice' } },
  { id: 'k_zu', kana: 'ズ', romaji: 'zu', type: 'katakana', category: 'dakuten', row: 'za', column: 'u', strokeCount: 4, mnemonic: 'ス (su) with voicing marks.', audioText: 'ズ', exampleWord: { word: 'ズボン', reading: 'ズボン', romaji: 'zubon', english: 'trousers' } },
  { id: 'k_ze', kana: 'ゼ', romaji: 'ze', type: 'katakana', category: 'dakuten', row: 'za', column: 'e', strokeCount: 4, mnemonic: 'セ (se) with voicing marks.', audioText: 'ゼ', exampleWord: { word: 'ゼロ', reading: 'ゼロ', romaji: 'zero', english: 'zero' } },
  { id: 'k_zo', kana: 'ゾ', romaji: 'zo', type: 'katakana', category: 'dakuten', row: 'za', column: 'o', strokeCount: 4, mnemonic: 'ソ (so) with voicing marks.', audioText: 'ゾ', exampleWord: { word: 'ゾンビ', reading: 'ゾンビ', romaji: 'zonbi', english: 'zombie' } },

  { id: 'k_da', kana: 'ダ', romaji: 'da', type: 'katakana', category: 'dakuten', row: 'da', column: 'a', strokeCount: 5, mnemonic: 'タ (ta) with voicing marks.', audioText: 'ダ', exampleWord: { word: 'ダンス', reading: 'ダンス', romaji: 'dansu', english: 'dance' } },
  { id: 'k_de', kana: 'デ', romaji: 'de', type: 'katakana', category: 'dakuten', row: 'da', column: 'e', strokeCount: 5, mnemonic: 'テ (te) with voicing marks.', audioText: 'デ', exampleWord: { word: 'デパート', reading: 'デパート', romaji: 'depaato', english: 'department store' } },
  { id: 'k_do', kana: 'ド', romaji: 'do', type: 'katakana', category: 'dakuten', row: 'da', column: 'o', strokeCount: 4, mnemonic: 'ト (to) with voicing marks.', audioText: 'ド', exampleWord: { word: 'ドア', reading: 'ドア', romaji: 'doa', english: 'door' } },

  { id: 'k_ba', kana: 'バ', romaji: 'ba', type: 'katakana', category: 'dakuten', row: 'ba', column: 'a', strokeCount: 4, mnemonic: 'ハ (ha) with voicing marks.', audioText: 'バ', exampleWord: { word: 'バス', reading: 'バス', romaji: 'basu', english: 'bus' } },
  { id: 'k_bi', kana: 'ビ', romaji: 'bi', type: 'katakana', category: 'dakuten', row: 'ba', column: 'i', strokeCount: 4, mnemonic: 'ヒ (hi) with voicing marks.', audioText: 'ビ', exampleWord: { word: 'ビール', reading: 'ビール', romaji: 'biiru', english: 'beer' } },
  { id: 'k_bu', kana: 'ブ', romaji: 'bu', type: 'katakana', category: 'dakuten', row: 'ba', column: 'u', strokeCount: 3, mnemonic: 'フ (fu) with voicing marks.', audioText: 'ブ', exampleWord: { word: 'ベッド', reading: 'ベッド', romaji: 'beddo', english: 'bed' } },
  { id: 'k_be', kana: 'ベ', romaji: 'be', type: 'katakana', category: 'dakuten', row: 'ba', column: 'e', strokeCount: 3, mnemonic: 'ヘ (he) with voicing marks.', audioText: 'ベ', exampleWord: { word: 'ベル', reading: 'ベル', romaji: 'beru', english: 'bell' } },
  { id: 'k_bo', kana: 'ボ', romaji: 'bo', type: 'katakana', category: 'dakuten', row: 'ba', column: 'o', strokeCount: 6, mnemonic: 'ホ (ho) with voicing marks.', audioText: 'ボ', exampleWord: { word: 'ボールペン', reading: 'ボールペン', romaji: 'boorupen', english: 'ballpoint pen' } },

  // ==========================================
  // KATAKANA: HANDAKUTEN (パピプペポ)
  // ==========================================
  { id: 'k_pa', kana: 'パ', romaji: 'pa', type: 'katakana', category: 'handakuten', row: 'pa', column: 'a', strokeCount: 3, mnemonic: 'ハ (ha) with a circle maru.', audioText: 'パ', exampleWord: { word: 'パーティー', reading: 'パーティー', romaji: 'paatii', english: 'party' } },
  { id: 'k_pi', kana: 'ピ', romaji: 'pi', type: 'katakana', category: 'handakuten', row: 'pa', column: 'i', strokeCount: 3, mnemonic: 'ヒ (hi) with a circle maru.', audioText: 'ピ', exampleWord: { word: 'ピアノ', reading: 'ピアノ', romaji: 'piano', english: 'piano' } },
  { id: 'k_pu', kana: 'プ', romaji: 'pu', type: 'katakana', category: 'handakuten', row: 'pa', column: 'u', strokeCount: 2, mnemonic: 'フ (fu) with a circle maru.', audioText: 'プ', exampleWord: { word: 'プレゼント', reading: 'プレゼント', romaji: 'purezento', english: 'present / gift' } },
  { id: 'k_pe', kana: 'ペ', romaji: 'pe', type: 'katakana', category: 'handakuten', row: 'pa', column: 'e', strokeCount: 2, mnemonic: 'ヘ (he) with a circle maru.', audioText: 'ペ', exampleWord: { word: 'ページ', reading: 'ページ', romaji: 'peeji', english: 'page' } },
  { id: 'k_po', kana: 'ポ', romaji: 'po', type: 'katakana', category: 'handakuten', row: 'pa', column: 'o', strokeCount: 5, mnemonic: 'ホ (ho) with a circle maru.', audioText: 'ポ', exampleWord: { word: 'ポケット', reading: 'ポケット', romaji: 'poketto', english: 'pocket' } },

  // ==========================================
  // KATAKANA: COMBINATION (YOON 拗音)
  // ==========================================
  { id: 'k_kya', kana: 'キャ', romaji: 'kya', type: 'katakana', category: 'yoon', row: 'kya', column: 'a', strokeCount: 5, mnemonic: 'キ (ki) + small ャ (ya)', audioText: 'キャ', exampleWord: { word: 'キャンプ', reading: 'キャンプ', romaji: 'kyanpu', english: 'camp' } },
  { id: 'k_kyu', kana: 'キュ', romaji: 'kyu', type: 'katakana', category: 'yoon', row: 'kya', column: 'u', strokeCount: 5, mnemonic: 'キ (ki) + small ュ (yu)', audioText: 'キュ', exampleWord: { word: 'キュート', reading: 'キュート', romaji: 'kyuuto', english: 'cute' } },
  { id: 'k_kyo', kana: 'キョ', romaji: 'kyo', type: 'katakana', category: 'yoon', row: 'kya', column: 'o', strokeCount: 6, mnemonic: 'キ (ki) + small ョ (yo)', audioText: 'キョ', exampleWord: { word: 'キョロキョロ', reading: 'キョロキョロ', romaji: 'kyorokyoro', english: 'looking around restlessly' } },

  { id: 'k_sha', kana: 'シャ', romaji: 'sha', type: 'katakana', category: 'yoon', row: 'sha', column: 'a', strokeCount: 5, mnemonic: 'シ (shi) + small ャ (ya)', audioText: 'シャ', exampleWord: { word: 'シャツ', reading: 'シャツ', romaji: 'shatsu', english: 'shirt' } },
  { id: 'k_shu', kana: 'シュ', romaji: 'shu', type: 'katakana', category: 'yoon', row: 'sha', column: 'u', strokeCount: 5, mnemonic: 'シ (shi) + small ュ (yu)', audioText: 'シュ', exampleWord: { word: 'シューズ', reading: 'シューズ', romaji: 'shuuzu', english: 'shoes' } },
  { id: 'k_sho', kana: 'ショ', romaji: 'sho', type: 'katakana', category: 'yoon', row: 'sha', column: 'o', strokeCount: 6, mnemonic: 'シ (shi) + small ョ (yo)', audioText: 'ショ', exampleWord: { word: 'ショップ', reading: 'ショップ', romaji: 'shoppu', english: 'shop' } },

  { id: 'k_cha', kana: 'チャ', romaji: 'cha', type: 'katakana', category: 'yoon', row: 'cha', column: 'a', strokeCount: 5, mnemonic: 'チ (chi) + small ャ (ya)', audioText: 'チャ', exampleWord: { word: 'チャンス', reading: 'チャンス', romaji: 'chansu', english: 'chance' } },
  { id: 'k_chu', kana: 'チュ', romaji: 'chu', type: 'katakana', category: 'yoon', row: 'cha', column: 'u', strokeCount: 5, mnemonic: 'チ (chi) + small ュ (yu)', audioText: 'チュ', exampleWord: { word: 'チューリップ', reading: 'チューリップ', romaji: 'chuurippu', english: 'tulip' } },
  { id: 'k_cho', kana: 'チョ', romaji: 'cho', type: 'katakana', category: 'yoon', row: 'cha', column: 'o', strokeCount: 6, mnemonic: 'チ (chi) + small ョ (yo)', audioText: 'チョ', exampleWord: { word: 'チョコレート', reading: 'チョコレート', romaji: 'chokoreeto', english: 'chocolate' } },

  { id: 'k_nya', kana: 'ニャ', romaji: 'nya', type: 'katakana', category: 'yoon', row: 'nya', column: 'a', strokeCount: 4, mnemonic: 'ニ (ni) + small ャ (ya)', audioText: 'ニャ', exampleWord: { word: 'ニャー', reading: 'ニャー', romaji: 'nyaa', english: 'meow' } },
  { id: 'k_nyu', kana: 'ニュ', romaji: 'nyu', type: 'katakana', category: 'yoon', row: 'nya', column: 'u', strokeCount: 4, mnemonic: 'ニ (ni) + small ュ (yu)', audioText: 'ニュ', exampleWord: { word: 'ニュース', reading: 'ニュース', romaji: 'nyuusu', english: 'news' } },
  { id: 'k_nyo', kana: 'ニョ', romaji: 'nyo', type: 'katakana', category: 'yoon', row: 'nya', column: 'o', strokeCount: 5, mnemonic: 'ニ (ni) + small ョ (yo)', audioText: 'ニョ', exampleWord: { word: 'ニョキニョキ', reading: 'ニョキニョキ', romaji: 'nyokinyoki', english: 'sprouting up one after another' } },

  { id: 'k_hya', kana: 'ヒャ', romaji: 'hya', type: 'katakana', category: 'yoon', row: 'hya', column: 'a', strokeCount: 4, mnemonic: 'ヒ (hi) + small ャ (ya)', audioText: 'ヒャ', exampleWord: { word: 'ヒャク', reading: 'ヒャク', romaji: 'hyaku', english: 'hundred (katakana)' } },
  { id: 'k_hyu', kana: 'ヒュ', romaji: 'hyu', type: 'katakana', category: 'yoon', row: 'hya', column: 'u', strokeCount: 4, mnemonic: 'ヒ (hi) + small ュ (yu)', audioText: 'ヒュ', exampleWord: { word: 'ヒューズ', reading: 'ヒューズ', romaji: 'hyuuzu', english: 'fuse' } },
  { id: 'k_hyo', kana: 'ヒョ', romaji: 'hyo', type: 'katakana', category: 'yoon', row: 'hya', column: 'o', strokeCount: 5, mnemonic: 'ヒ (hi) + small ョ (yo)', audioText: 'ヒョ', exampleWord: { word: 'ヒョウ', reading: 'ヒョウ', romaji: 'hyou', english: 'leopard / hail' } },

  { id: 'k_mya', kana: 'ミャ', romaji: 'mya', type: 'katakana', category: 'yoon', row: 'mya', column: 'a', strokeCount: 5, mnemonic: 'ミ (mi) + small ャ (ya)', audioText: 'ミャ', exampleWord: { word: 'ミャンマー', reading: 'ミャンマー', romaji: 'myanmaa', english: 'Myanmar' } },
  { id: 'k_myu', kana: 'ミュ', romaji: 'myu', type: 'katakana', category: 'yoon', row: 'mya', column: 'u', strokeCount: 5, mnemonic: 'ミ (mi) + small ュ (yu)', audioText: 'ミュ', exampleWord: { word: 'ミュージアム', reading: 'ミュージアム', romaji: 'myuujiamu', english: 'museum' } },
  { id: 'k_myo', kana: 'ミョ', romaji: 'myo', type: 'katakana', category: 'yoon', row: 'mya', column: 'o', strokeCount: 6, mnemonic: 'ミ (mi) + small ョ (yo)', audioText: 'ミョ', exampleWord: { word: 'ミョウガ', reading: 'ミョウガ', romaji: 'myouga', english: 'Japanese ginger' } },

  { id: 'k_rya', kana: 'リャ', romaji: 'rya', type: 'katakana', category: 'yoon', row: 'rya', column: 'a', strokeCount: 4, mnemonic: 'リ (ri) + small ャ (ya)', audioText: 'リャ', exampleWord: { word: 'リャンメン', reading: 'リャンメン', romaji: 'ryanmen', english: 'two-sided' } },
  { id: 'k_ryu', kana: 'リュ', romaji: 'ryu', type: 'katakana', category: 'yoon', row: 'rya', column: 'u', strokeCount: 4, mnemonic: 'リ (ri) + small ュ (yu)', audioText: 'リュ', exampleWord: { word: 'リュック', reading: 'リュック', romaji: 'ryukku', english: 'backpack' } },
  { id: 'k_ryo', kana: 'リョ', romaji: 'ryo', type: 'katakana', category: 'yoon', row: 'rya', column: 'o', strokeCount: 5, mnemonic: 'リ (ri) + small ョ (yo)', audioText: 'リョ', exampleWord: { word: 'リョコウ', reading: 'リョコウ', romaji: 'ryokou', english: 'travel (katakana)' } },

  { id: 'k_gya', kana: 'ギャ', romaji: 'gya', type: 'katakana', category: 'yoon', row: 'gya', column: 'a', strokeCount: 7, mnemonic: 'ギ (gi) + small ャ (ya)', audioText: 'ギャ', exampleWord: { word: 'ギャラリー', reading: 'ギャラリー', romaji: 'gyararii', english: 'gallery' } },
  { id: 'k_gyu', kana: 'ギュ', romaji: 'gyu', type: 'katakana', category: 'yoon', row: 'gya', column: 'u', strokeCount: 7, mnemonic: 'ギ (gi) + small ュ (yu)', audioText: 'ギュ', exampleWord: { word: 'ギュッと', reading: 'ギュッと', romaji: 'gyutto', english: 'tightly' } },
  { id: 'k_gyo', kana: 'ギョ', romaji: 'gyo', type: 'katakana', category: 'yoon', row: 'gya', column: 'o', strokeCount: 8, mnemonic: 'ギ (gi) + small ョ (yo)', audioText: 'ギョ', exampleWord: { word: 'ギョーザ', reading: 'ギョーザ', romaji: 'gyooza', english: 'gyoza dumplings' } },

  { id: 'k_ja', kana: 'ジャ', romaji: 'ja', type: 'katakana', category: 'yoon', row: 'ja', column: 'a', strokeCount: 7, mnemonic: 'ジ (ji) + small ャ (ya)', audioText: 'ジャ', exampleWord: { word: 'ジャケット', reading: 'ジャケット', romaji: 'jaketto', english: 'jacket' } },
  { id: 'k_ju', kana: 'ジュ', romaji: 'ju', type: 'katakana', category: 'yoon', row: 'ja', column: 'u', strokeCount: 7, mnemonic: 'ジ (ji) + small ュ (yu)', audioText: 'ジュ', exampleWord: { word: 'ジュース', reading: 'ジュース', romaji: 'juusu', english: 'juice' } },
  { id: 'k_jo', kana: 'ジョ', romaji: 'jo', type: 'katakana', category: 'yoon', row: 'ja', column: 'o', strokeCount: 8, mnemonic: 'ジ (ji) + small ョ (yo)', audioText: 'ジョ', exampleWord: { word: 'ジョギング', reading: 'ジョギング', romaji: 'jogingu', english: 'jogging' } },

  { id: 'k_bya', kana: 'ビャ', romaji: 'bya', type: 'katakana', category: 'yoon', row: 'bya', column: 'a', strokeCount: 6, mnemonic: 'ビ (bi) + small ャ (ya)', audioText: 'ビャ', exampleWord: { word: 'ビャクヤ', reading: 'ビャクヤ', romaji: 'byakuya', english: 'white night' } },
  { id: 'k_byu', kana: 'ビュ', romaji: 'byu', type: 'katakana', category: 'yoon', row: 'bya', column: 'u', strokeCount: 6, mnemonic: 'ビ (bi) + small ュ (yu)', audioText: 'ビュ', exampleWord: { word: 'ビュー', reading: 'ビュー', romaji: 'byuu', english: 'view' } },
  { id: 'k_byo', kana: 'ビョ', romaji: 'byo', type: 'katakana', category: 'yoon', row: 'bya', column: 'o', strokeCount: 7, mnemonic: 'ビ (bi) + small ョ (yo)', audioText: 'ビョ', exampleWord: { word: 'ビョウイン', reading: 'ビョウイン', romaji: 'byouin', english: 'hospital (katakana)' } },

  { id: 'k_pya', kana: 'ピャ', romaji: 'pya', type: 'katakana', category: 'yoon', row: 'pya', column: 'a', strokeCount: 5, mnemonic: 'ピ (pi) + small ャ (ya)', audioText: 'ピャ', exampleWord: { word: 'ピャー', reading: 'ピャー', romaji: 'pyaa', english: 'squeak sound' } },
  { id: 'k_pyu', kana: 'ピュ', romaji: 'pyu', type: 'katakana', category: 'yoon', row: 'pya', column: 'u', strokeCount: 5, mnemonic: 'ピ (pi) + small ュ (yu)', audioText: 'ピュ', exampleWord: { word: 'ピューマ', reading: 'ピューマ', romaji: 'pyuuma', english: 'puma' } },
  { id: 'k_pyo', kana: 'ピョ', romaji: 'pyo', type: 'katakana', category: 'yoon', row: 'pya', column: 'o', strokeCount: 6, mnemonic: 'ピ (pi) + small ョ (yo)', audioText: 'ピョ', exampleWord: { word: 'ピョンピョン', reading: 'ピョンピョン', romaji: 'pyonpyon', english: 'hopping' } },

  // ==========================================
  // KATAKANA: SOKUON & CHOUON (促音・長音)
  // ==========================================
  { id: 'k_sokuon', kana: 'ッ', romaji: 'ッ (small tsu)', type: 'katakana', category: 'sokuon', row: 'ta', column: 'u', strokeCount: 3, mnemonic: 'Half-sized ツ that catches the breath for 1 silent beat before a double consonant.', audioText: 'ッ', exampleWord: { word: 'ベッド', reading: 'ベッド', romaji: 'beddo', english: 'bed' } },
  { id: 'k_chouon', kana: 'ー', romaji: 'ー (long vowel)', type: 'katakana', category: 'chouon', row: 'a', column: 'a', strokeCount: 1, mnemonic: 'A straight horizontal stick that stretches the preceding vowel for 1 extra beat like melted cheese.', audioText: 'ー', exampleWord: { word: 'コーヒー', reading: 'コーヒー', romaji: 'koohii', english: 'coffee' } }
];
