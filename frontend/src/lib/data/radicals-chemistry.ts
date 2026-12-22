import { JLPTLevel } from '@/types';

export interface RadicalDef {
  number: number;
  radical: string;
  variants: string[];
  strokes: number;
  nameKana: string;
  nameRomaji: string;
  meaning: string;
  position: 'hen' | 'tsukuri' | 'kanmuri' | 'ashi' | 'kamae' | 'tare' | 'nyou' | 'omni';
  positionName: string;
  isHighYield: boolean;
  mnemonic: string;
  sampleKanji: string[];
}

export interface KanjiSynthesisReaction {
  id: string;
  resultKanji: string;
  english: string;
  jlpt: JLPTLevel;
  strokeCount: number;
  onyomi: string[];
  kunyomi: string[];
  theme: 'nature' | 'human' | 'sound-twins' | 'actions' | 'structures';
  formationType: 'kaii' | 'keisei'; // kaii = compound ideograph (meaning + meaning), keisei = phono-semantic (semantic + sound)
  components: {
    radical: string;
    name: string;
    meaning: string;
    position: 'hen' | 'tsukuri' | 'kanmuri' | 'ashi' | 'kamae' | 'tare' | 'nyou' | 'center';
    role: 'semantic' | 'phonetic' | 'structural';
    soundCue?: string;
  }[];
  equation: string;
  synthesisStory: string;
  phoneticInsight?: string;
  vocabulary: {
    word: string;
    kana: string;
    romaji: string;
    meaning: string;
  }[];
}

/**
 * 214 Standard Kangxi Radicals (部首 Bushu)
 * With Japanese names, positions, English meanings, stroke counts, and high-yield flags.
 */
export const ALL_214_RADICALS: RadicalDef[] = [
  // 1 STROKE
  { number: 1, radical: '一', variants: [], strokes: 1, nameKana: 'いち', nameRomaji: 'ichi', meaning: 'one, horizontal line', position: 'omni', positionName: 'Independent / Anywhere', isHighYield: true, mnemonic: 'A single straight horizontal stroke representing unity or the ground.', sampleKanji: ['一', '二', '三', '丁', '天'] },
  { number: 2, radical: '丨', variants: [], strokes: 1, nameKana: 'ぼう', nameRomaji: 'bou', meaning: 'vertical line, stick', position: 'omni', positionName: 'Independent / Anywhere', isHighYield: false, mnemonic: 'A straight vertical stick thrusting upwards.', sampleKanji: ['中', '十', '旧'] },
  { number: 3, radical: '丶', variants: [], strokes: 1, nameKana: 'てん', nameRomaji: 'ten', meaning: 'dot, droplet', position: 'omni', positionName: 'Top / Accent', isHighYield: true, mnemonic: 'A single ink droplet or punctuation spark.', sampleKanji: ['丸', '主', '丹'] },
  { number: 4, radical: '丿', variants: [], strokes: 1, nameKana: 'の', nameRomaji: 'no', meaning: 'slash, bend, sweep', position: 'omni', positionName: 'Left sweep', isHighYield: true, mnemonic: 'A brush sweep curving downward to the left.', sampleKanji: ['久', '千', '乏'] },
  { number: 5, radical: '乙', variants: ['⺄', '乚'], strokes: 1, nameKana: 'おつ', nameRomaji: 'otsu', meaning: 'second, bent hook', position: 'omni', positionName: 'Hook / Bottom', isHighYield: false, mnemonic: 'A winding river or an energetic sprouting seed.', sampleKanji: ['乙', '乞', '乾'] },
  { number: 6, radical: '亅', variants: [], strokes: 1, nameKana: 'はねぼう', nameRomaji: 'hanebou', meaning: 'barb, hook', position: 'omni', positionName: 'Barb hook', isHighYield: false, mnemonic: 'A fishing hook barbed at the end.', sampleKanji: ['了', '争', '事'] },

  // 2 STROKES
  { number: 7, radical: '二', variants: [], strokes: 2, nameKana: 'に', nameRomaji: 'ni', meaning: 'two', position: 'omni', positionName: 'Two lines', isHighYield: true, mnemonic: 'Two parallel horizontal lines symbolizing heaven above and earth below.', sampleKanji: ['二', '云', '五', '井'] },
  { number: 8, radical: '亠', variants: [], strokes: 2, nameKana: 'なべぶた', nameRomaji: 'nabebuta', meaning: 'lid, pot top', position: 'kanmuri', positionName: 'Crown (Kanmuri)', isHighYield: true, mnemonic: 'A handle on top of a cooking pot lid.', sampleKanji: ['亡', '交', '京', '夜'] },
  { number: 9, radical: '人', variants: ['亻', '𠆢'], strokes: 2, nameKana: 'にんべん / ひと', nameRomaji: 'ninben', meaning: 'person, human activity', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'A human standing tall. When on the left, it compresses to 亻 (ninben).', sampleKanji: ['休', '体', '作', '使', '信', '化'] },
  { number: 10, radical: '儿', variants: [], strokes: 2, nameKana: 'ひとあし', nameRomaji: 'hitoashi', meaning: 'human legs', position: 'ashi', positionName: 'Bottom (Ashi)', isHighYield: true, mnemonic: 'Two human legs walking forward.', sampleKanji: ['兄', '元', '光', '先', '児'] },
  { number: 11, radical: '入', variants: [], strokes: 2, nameKana: 'いる', nameRomaji: 'iru', meaning: 'enter, insert', position: 'omni', positionName: 'Independent', isHighYield: false, mnemonic: 'An arrow or wedges sliding into an opening.', sampleKanji: ['入', '内', '全'] },
  { number: 12, radical: '八', variants: ['丷'], strokes: 2, nameKana: 'はちがしら', nameRomaji: 'hachigashira', meaning: 'eight, split open', position: 'kanmuri', positionName: 'Crown / Top', isHighYield: true, mnemonic: 'Two lines dividing outward, splitting into parts.', sampleKanji: ['八', '公', '共', '分', '兵'] },
  { number: 13, radical: '冂', variants: [], strokes: 2, nameKana: 'まきがまえ', nameRomaji: 'makigamae', meaning: 'open border, wilderness', position: 'kamae', positionName: 'Enclosure (Kamae)', isHighYield: false, mnemonic: 'An open gate framing distant territory.', sampleKanji: ['円', '冊', '再', '同'] },
  { number: 14, radical: '冖', variants: [], strokes: 2, nameKana: 'わかんむり', nameRomaji: 'wakanmuri', meaning: 'cover, crown cloth', position: 'kanmuri', positionName: 'Crown (Kanmuri)', isHighYield: true, mnemonic: 'A cloth mantle covering an object.', sampleKanji: ['冠', '写', '軍'] },
  { number: 15, radical: '冫', variants: [], strokes: 2, nameKana: 'にすい', nameRomaji: 'nisui', meaning: 'ice, freezing cold', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'Two droplets of water frozen into solid icicles.', sampleKanji: ['冬', '冷', '凍', '次', '准'] },
  { number: 16, radical: '几', variants: [], strokes: 2, nameKana: 'きにょう / つくえ', nameRomaji: 'tsukue', meaning: 'table, stool, desk', position: 'kamae', positionName: 'Enclosure / Base', isHighYield: false, mnemonic: 'A low wooden desk or side stool.', sampleKanji: ['凡', '処', '凧'] },
  { number: 17, radical: '凵', variants: [], strokes: 2, nameKana: 'かんにょう', nameRomaji: 'kannyou', meaning: 'open box, pit, container', position: 'ashi', positionName: 'Bottom / Basin', isHighYield: false, mnemonic: 'A hole or trench in the ground waiting to catch things.', sampleKanji: ['凶', '出', '函'] },
  { number: 18, radical: '刀', variants: ['刂'], strokes: 2, nameKana: 'りっとう / かたな', nameRomaji: 'rittou', meaning: 'knife, sword, cut', position: 'tsukuri', positionName: 'Right (Tsukuri)', isHighYield: true, mnemonic: 'A sharp katana blade. On the right, compressed as 刂 (rittou).', sampleKanji: ['切', '分', '初', '利', '別', '判', '割'] },
  { number: 19, radical: '力', variants: [], strokes: 2, nameKana: 'ちから', nameRomaji: 'chikara', meaning: 'power, muscle, strength', position: 'tsukuri', positionName: 'Right (Tsukuri)', isHighYield: true, mnemonic: 'A flexed forearm muscle showing raw physical strength.', sampleKanji: ['加', '助', '動', '効', '勝', '男'] },
  { number: 20, radical: '勹', variants: [], strokes: 2, nameKana: 'つつみがまえ', nameRomaji: 'tsutsumigamae', meaning: 'wrap, embrace, envelope', position: 'kamae', positionName: 'Enclosure (Kamae)', isHighYield: true, mnemonic: 'Arms wrapped around someone in a protective embrace.', sampleKanji: ['包', '句', '旬', '勾'] },
  { number: 21, radical: '匕', variants: [], strokes: 2, nameKana: 'ひ', nameRomaji: 'hi', meaning: 'spoon, ladle', position: 'omni', positionName: 'Anywhere', isHighYield: false, mnemonic: 'A small ceremonial spoon or tasting ladle.', sampleKanji: ['化', '北', '匙'] },
  { number: 22, radical: '匚', variants: [], strokes: 2, nameKana: 'はこがまえ', nameRomaji: 'hakogamae', meaning: 'box, sidewall chest', position: 'kamae', positionName: 'Enclosure (Kamae)', isHighYield: false, mnemonic: 'A chest turned sideways with an opening to store goods.', sampleKanji: ['匠', '匡', '匣'] },
  { number: 23, radical: '匸', variants: [], strokes: 2, nameKana: 'かくしがまえ', nameRomaji: 'kakushigamae', meaning: 'hiding enclosure', position: 'kamae', positionName: 'Enclosure (Kamae)', isHighYield: false, mnemonic: 'A secret wall compartment used to hide valuables.', sampleKanji: ['区', '匿', '匹'] },
  { number: 24, radical: '十', variants: [], strokes: 2, nameKana: 'じゅう', nameRomaji: 'juu', meaning: 'ten, complete cross', position: 'omni', positionName: 'Cross / Center', isHighYield: true, mnemonic: 'A cross representing ten cardinal directions and completeness.', sampleKanji: ['十', '千', '午', '協', '博'] },
  { number: 25, radical: '卜', variants: [], strokes: 2, nameKana: 'ぼく / うらない', nameRomaji: 'uranai', meaning: 'divination, oracle bone crack', position: 'omni', positionName: 'Right / Top', isHighYield: false, mnemonic: 'The heat cracks appearing on burned oracle bones in divination.', sampleKanji: ['占', '卦', '訃'] },
  { number: 26, radical: '卩', variants: ['⺋'], strokes: 2, nameKana: 'ふしづくり', nameRomaji: 'fushizukuri', meaning: 'kneeling person, seal, joint', position: 'tsukuri', positionName: 'Right (Tsukuri)', isHighYield: false, mnemonic: 'A person kneeling down politely in submission or greeting.', sampleKanji: ['印', '危', '卵', '却'] },
  { number: 27, radical: '厂', variants: [], strokes: 2, nameKana: 'がんだれ', nameRomaji: 'gandare', meaning: 'cliff, rocky overhang', position: 'tare', positionName: 'Hanging (Tare)', isHighYield: true, mnemonic: 'A jagged overhanging mountain cliff shelter.', sampleKanji: ['原', '厚', '歴', '厄'] },
  { number: 28, radical: '厶', variants: [], strokes: 2, nameKana: 'む', nameRomaji: 'mu', meaning: 'private, self, triangular secret', position: 'omni', positionName: 'Anywhere', isHighYield: false, mnemonic: 'Arms folded inward keeping something private to oneself.', sampleKanji: ['去', '参', '弁'] },
  { number: 29, radical: '又', variants: [], strokes: 2, nameKana: 'また', nameRomaji: 'mata', meaning: 'again, right hand', position: 'tsukuri', positionName: 'Right (Tsukuri)', isHighYield: true, mnemonic: 'A right hand grasping an object repeatedly (again).', sampleKanji: ['友', '反', '取', '受', '双'] },

  // 3 STROKES
  { number: 30, radical: '口', variants: [], strokes: 3, nameKana: 'くち / くちへん', nameRomaji: 'kuchi', meaning: 'mouth, speech, opening', position: 'hen', positionName: 'Left (Hen) / Center', isHighYield: true, mnemonic: 'An open mouth speaking, singing, tasting, or an entrance.', sampleKanji: ['味', '呼', '吸', '名', '古', '品', '問'] },
  { number: 31, radical: '囗', variants: [], strokes: 3, nameKana: 'くにがまえ', nameRomaji: 'kunigamae', meaning: 'full border, country enclosure', position: 'kamae', positionName: 'Enclosure (Kamae)', isHighYield: true, mnemonic: 'A fully enclosed border wall guarding an entire kingdom.', sampleKanji: ['国', '四', '回', '団', '図', '園', '困'] },
  { number: 32, radical: '土', variants: [], strokes: 3, nameKana: 'つち / つちへん', nameRomaji: 'tsuchi', meaning: 'earth, soil, ground', position: 'hen', positionName: 'Left (Hen) / Bottom', isHighYield: true, mnemonic: 'A mound of rich earth resting on top of the bedrock.', sampleKanji: ['地', '坂', '城', '域', '基', '場', '塩'] },
  { number: 33, radical: '士', variants: [], strokes: 3, nameKana: 'さむらい', nameRomaji: 'samurai', meaning: 'scholar, samurai, warrior', position: 'kanmuri', positionName: 'Crown / Anywhere', isHighYield: false, mnemonic: 'A scholar-warrior with broad shoulders standing tall.', sampleKanji: ['壮', '声', '売', '壱'] },
  { number: 34, radical: '夂', variants: [], strokes: 3, nameKana: 'ふゆがしら', nameRomaji: 'fuyugashira', meaning: 'winter, slow walk', position: 'kanmuri', positionName: 'Crown (Kanmuri)', isHighYield: false, mnemonic: 'Feet dragging slowly in deep winter snow.', sampleKanji: ['冬', '処', '条'] },
  { number: 35, radical: '夊', variants: [], strokes: 3, nameKana: 'すいにょう', nameRomaji: 'suinyou', meaning: 'trailing walk, slow footsteps', position: 'nyou', positionName: 'Wrapping (Nyou)', isHighYield: false, mnemonic: 'Footsteps dragging slowly behind.', sampleKanji: ['変', '夏', '複'] },
  { number: 36, radical: '夕', variants: [], strokes: 3, nameKana: 'ゆうべ', nameRomaji: 'yuube', meaning: 'evening, dusk, crescent moon', position: 'hen', positionName: 'Left / Top', isHighYield: true, mnemonic: 'A crescent moon rising just as daylight fades into evening.', sampleKanji: ['多', '夜', '夢', '外'] },
  { number: 37, radical: '大', variants: [], strokes: 3, nameKana: 'だい / おおきい', nameRomaji: 'dai', meaning: 'big, great, grand', position: 'omni', positionName: 'Crown / Center', isHighYield: true, mnemonic: 'A person standing with arms and legs outstretched as wide as possible.', sampleKanji: ['大', '天', '太', '央', '奇'] },
  { number: 38, radical: '女', variants: [], strokes: 3, nameKana: 'おんな / おんなへん', nameRomaji: 'onna', meaning: 'woman, female', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'A graceful woman seated or dancing.', sampleKanji: ['好', '妹', '姉', '始', '妻', '娘', '安'] },
  { number: 39, radical: '子', variants: [], strokes: 3, nameKana: 'こ / こへん', nameRomaji: 'ko', meaning: 'child, infant, seed', position: 'hen', positionName: 'Left / Bottom', isHighYield: true, mnemonic: 'An infant with open arms wrapped in swaddling clothes.', sampleKanji: ['学', '字', '季', '孫', '孤', '好'] },
  { number: 40, radical: '宀', variants: [], strokes: 3, nameKana: 'うかんむり', nameRomaji: 'ukanmuri', meaning: 'roof, household shelter', position: 'kanmuri', positionName: 'Crown (Kanmuri)', isHighYield: true, mnemonic: 'A pitched roof with a chimney safeguarding the home.', sampleKanji: ['安', '家', '宿', '客', '室', '宅', '守'] },
  { number: 41, radical: '寸', variants: [], strokes: 3, nameKana: 'すん', nameRomaji: 'sun', meaning: 'inch, measurement, thumb', position: 'tsukuri', positionName: 'Right (Tsukuri)', isHighYield: true, mnemonic: 'A pulse point on the wrist measured by one thumb length.', sampleKanji: ['寺', '対', '封', '専', '射'] },
  { number: 42, radical: '小', variants: ['⺌'], strokes: 3, nameKana: 'しょう / こ', nameRomaji: 'shou', meaning: 'small, tiny, minor', position: 'kanmuri', positionName: 'Crown / Anywhere', isHighYield: true, mnemonic: 'Splitting an object into tiny, fine fractions.', sampleKanji: ['少', '尖', '当', '光'] },
  { number: 43, radical: '尢', variants: ['尣'], strokes: 3, nameKana: 'まげあし', nameRomaji: 'mageashi', meaning: 'crooked leg, lame', position: 'omni', positionName: 'Anywhere', isHighYield: false, mnemonic: 'A bent knee limping along.', sampleKanji: ['就', '尤'] },
  { number: 44, radical: '尸', variants: [], strokes: 3, nameKana: 'しかばね', nameRomaji: 'shikabane', meaning: 'corpse, resting body, flag', position: 'tare', positionName: 'Hanging (Tare)', isHighYield: true, mnemonic: 'A reclining or sleeping body under a shelter.', sampleKanji: ['屋', '居', '展', '局', '届'] },
  { number: 45, radical: '屮', variants: [], strokes: 3, nameKana: 'てつ', nameRomaji: 'tetsu', meaning: 'sprout, young blade of grass', position: 'omni', positionName: 'Top', isHighYield: false, mnemonic: 'A green shoot pushing through the soil.', sampleKanji: ['屯'] },
  { number: 46, radical: '山', variants: [], strokes: 3, nameKana: 'やま / やまへん', nameRomaji: 'yama', meaning: 'mountain, peak', position: 'omni', positionName: 'Left / Crown', isHighYield: true, mnemonic: 'Three jagged mountain peaks rising into the sky.', sampleKanji: ['岩', '島', '岸', '峰', '峡', '炭'] },
  { number: 47, radical: '川', variants: ['巛'], strokes: 3, nameKana: 'かわ', nameRomaji: 'kawa', meaning: 'river, flowing stream', position: 'omni', positionName: 'Anywhere', isHighYield: true, mnemonic: 'Three streams of freshwater rippling downstream.', sampleKanji: ['川', '州', '巡', '順'] },
  { number: 48, radical: '工', variants: [], strokes: 3, nameKana: 'こう / たくみ', nameRomaji: 'kou', meaning: 'construction, craft, work', position: 'omni', positionName: 'Anywhere', isHighYield: true, mnemonic: 'A carpenter’s steel square ruler used to forge structures.', sampleKanji: ['左', '巧', '功', '江', '空'] },
  { number: 49, radical: '己', variants: ['已', '巳'], strokes: 3, nameKana: 'おのれ', nameRomaji: 'onore', meaning: 'oneself, snake, coiled string', position: 'omni', positionName: 'Anywhere', isHighYield: true, mnemonic: 'A string or snake coiled back upon itself.', sampleKanji: ['己', '記', '改', '配'] },
  { number: 50, radical: '巾', variants: [], strokes: 3, nameKana: 'はば / はばへん', nameRomaji: 'haba', meaning: 'cloth, towel, fabric', position: 'hen', positionName: 'Left / Bottom', isHighYield: true, mnemonic: 'A hanging cloth banner or woven towel.', sampleKanji: ['布', '帳', '帆', '席', '常'] },
  { number: 51, radical: '干', variants: [], strokes: 3, nameKana: 'かん / ほす', nameRomaji: 'kan', meaning: 'dry, shield, invade', position: 'omni', positionName: 'Anywhere', isHighYield: false, mnemonic: 'A wooden drying rack drying grain under the sun.', sampleKanji: ['平', '年', '幹', '幸'] },
  { number: 52, radical: '幺', variants: [], strokes: 3, nameKana: 'いとがしら', nameRomaji: 'itogashira', meaning: 'short thread, infant fine line', position: 'kanmuri', positionName: 'Crown / Left', isHighYield: false, mnemonic: 'A delicate single fiber spun from a cocoon.', sampleKanji: ['幼', '幻', '幽'] },
  { number: 53, radical: '广', variants: [], strokes: 3, nameKana: 'まだれ', nameRomaji: 'madare', meaning: 'building on cliff, spacious hall', position: 'tare', positionName: 'Hanging (Tare)', isHighYield: true, mnemonic: 'A spacious storehouse or hall built against a rocky wall.', sampleKanji: ['広', '店', '席', '府', '度', '庫', '庭'] },
  { number: 54, radical: '廴', variants: [], strokes: 3, nameKana: 'えんにょう', nameRomaji: 'ennyou', meaning: 'long stride, stretched movement', position: 'nyou', positionName: 'Wrapping (Nyou)', isHighYield: false, mnemonic: 'Taking long, deliberate strides down a broad boulevard.', sampleKanji: ['延', '建', '廻'] },
  { number: 55, radical: '廾', variants: [], strokes: 3, nameKana: 'にじゅうあし', nameRomaji: 'nijuuashi', meaning: 'two hands held up together', position: 'ashi', positionName: 'Bottom (Ashi)', isHighYield: false, mnemonic: 'Two cupped hands raised respectfully offering a gift.', sampleKanji: ['弁', '弊'] },
  { number: 56, radical: '弋', variants: [], strokes: 3, nameKana: 'しきがまえ', nameRomaji: 'shikigamae', meaning: 'stake, pegged arrow', position: 'kamae', positionName: 'Top-Right Hook', isHighYield: false, mnemonic: 'A tethered arrow staked to target quarry.', sampleKanji: ['式', '弐'] },
  { number: 57, radical: '弓', variants: [], strokes: 3, nameKana: 'ゆみ / ゆみへん', nameRomaji: 'yumi', meaning: 'archery bow', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'A curved tension bow strung for shooting arrows.', sampleKanji: ['引', '強', '張', '弾', '弟', '弱'] },
  { number: 58, radical: '彐', variants: ['彑'], strokes: 3, nameKana: 'けいがしら', nameRomaji: 'keigashira', meaning: 'pig snout, broom head', position: 'kanmuri', positionName: 'Crown (Kanmuri)', isHighYield: false, mnemonic: 'The bristles of a hand broom or an animal snout.', sampleKanji: ['当', '彗', '彙'] },
  { number: 59, radical: '彡', variants: [], strokes: 3, nameKana: 'さんづくり', nameRomaji: 'sanzukuri', meaning: 'flowing hair, pattern, brushstrokes', position: 'tsukuri', positionName: 'Right (Tsukuri)', isHighYield: true, mnemonic: 'Three flowing wisps of silky hair or fine brush strokes.', sampleKanji: ['形', '影', '彩', '彫', '杉'] },
  { number: 60, radical: '彳', variants: [], strokes: 3, nameKana: 'ぎょうにんべん', nameRomaji: 'gyouninben', meaning: 'step, walk, crossroads', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'The left half of a crossroads (行), signifying walking along a path.', sampleKanji: ['行', '待', '律', '後', '徒', '得', '微'] },

  // 4 STROKES
  { number: 61, radical: '心', variants: ['忄', '⺗'], strokes: 4, nameKana: 'こころ / りっしんべん', nameRomaji: 'kokoro / risshinben', meaning: 'heart, mind, emotion', position: 'hen', positionName: 'Left (Hen) / Bottom', isHighYield: true, mnemonic: 'The beating heart and pumping chambers. As 忄 on left, it drives feelings.', sampleKanji: ['思', '情', '性', '快', '忘', '忙', '怒', '感'] },
  { number: 62, radical: '戈', variants: [], strokes: 4, nameKana: 'ほこ / ほこづくり', nameRomaji: 'hoko', meaning: 'halberd, spear, weapon', position: 'tsukuri', positionName: 'Right (Tsukuri)', isHighYield: true, mnemonic: 'A bladed spear ready to defend or conquer.', sampleKanji: ['戦', '成', '武', '戒', '我'] },
  { number: 63, radical: '戸', variants: [], strokes: 4, nameKana: 'と / とびらのと', nameRomaji: 'to', meaning: 'door, single wooden leaf', position: 'tare', positionName: 'Hanging (Tare)', isHighYield: true, mnemonic: 'A single swinging wooden tavern or hut door.', sampleKanji: ['所', '房', '扇', '扉'] },
  { number: 64, radical: '手', variants: ['扌'], strokes: 4, nameKana: 'て / てへん', nameRomaji: 'te / tehen', meaning: 'hand, manual action', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'A hand with five fingers. As 扌 on the left, it drives physical verbs.', sampleKanji: ['持', '指', '打', '拾', '投', '押', '払', '抱'] },
  { number: 65, radical: '支', variants: [], strokes: 4, nameKana: 'しにょう', nameRomaji: 'shinyou', meaning: 'branch, support, prop', position: 'tsukuri', positionName: 'Right (Tsukuri)', isHighYield: false, mnemonic: 'A hand holding a bamboo cane supporting weight.', sampleKanji: ['支', '枝', '肢'] },
  { number: 66, radical: '攴', variants: ['攵'], strokes: 4, nameKana: 'のぶん / ぼくづくり', nameRomaji: 'nobun', meaning: 'strike, tap, action, whip', position: 'tsukuri', positionName: 'Right (Tsukuri)', isHighYield: true, mnemonic: 'A hand holding a stylus or stick tapping down with purpose.', sampleKanji: ['政', '改', '教', '数', '救', '敗', '敬'] },
  { number: 67, radical: '文', variants: [], strokes: 4, nameKana: 'ぶん / ぶんにょう', nameRomaji: 'bun', meaning: 'literature, writing, pattern', position: 'omni', positionName: 'Anywhere', isHighYield: true, mnemonic: 'Intertwined chest tattoo patterns or literary scrolls.', sampleKanji: ['文', '対', '斉', '斑'] },
  { number: 68, radical: '斗', variants: [], strokes: 4, nameKana: 'ます / とます', nameRomaji: 'masu', meaning: 'dipper, measuring scoop', position: 'tsukuri', positionName: 'Right (Tsukuri)', isHighYield: false, mnemonic: 'A ladling scoop measuring volume of sake or grain.', sampleKanji: ['料', '斜', '科'] },
  { number: 69, radical: '斤', variants: [], strokes: 4, nameKana: 'おの / おのづくり', nameRomaji: 'ono', meaning: 'axe, hatchet, pound weight', position: 'tsukuri', positionName: 'Right (Tsukuri)', isHighYield: true, mnemonic: 'A sharp woodchopper’s axe.', sampleKanji: ['新', '断', '斧', '近', '斬'] },
  { number: 70, radical: '方', variants: [], strokes: 4, nameKana: 'ほう / ほうへん', nameRomaji: 'hou', meaning: 'direction, square, raft', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'Two square rafts lashed together facing a direction.', sampleKanji: ['旅', '族', '施', '放', '旗'] },
  { number: 71, radical: '无', variants: ['旡'], strokes: 4, nameKana: 'なし', nameRomaji: 'nashi', meaning: 'nothingness, without', position: 'omni', positionName: 'Anywhere', isHighYield: false, mnemonic: 'Complete emptiness and non-being.', sampleKanji: ['既'] },
  { number: 72, radical: '日', variants: [], strokes: 4, nameKana: 'ひ / ひへん', nameRomaji: 'hi', meaning: 'sun, day, time, brightness', position: 'hen', positionName: 'Left (Hen) / Crown', isHighYield: true, mnemonic: 'The bright round sun with a sunspot in its core.', sampleKanji: ['明', '晴', '春', '早', '昨', '時', '暗', '映'] },
  { number: 73, radical: '曰', variants: [], strokes: 4, nameKana: 'いわく', nameRomaji: 'iwaku', meaning: 'say, utter, declare', position: 'omni', positionName: 'Enclosed', isHighYield: false, mnemonic: 'Breath expanding from open lips declaring words.', sampleKanji: ['書', '替', '曽'] },
  { number: 74, radical: '月', variants: [], strokes: 4, nameKana: 'つき / つきへん', nameRomaji: 'tsuki', meaning: 'moon, month (also flesh/body as 肉)', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'A glowing crescent moon. When on the left, it often represents flesh (肉)!', sampleKanji: ['朝', '期', '服', '脳', '腕', '胸', '肌', '明'] },
  { number: 75, radical: '木', variants: [], strokes: 4, nameKana: 'き / きへん', nameRomaji: 'ki', meaning: 'tree, wood, timber', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'A tall tree with spreading branches above and deep roots below.', sampleKanji: ['林', '森', '本', '机', '村', '校', '板', '休'] },
  { number: 76, radical: '欠', variants: [], strokes: 4, nameKana: 'あくび / かける', nameRomaji: 'akubi', meaning: 'yawn, lack, open mouth exhale', position: 'tsukuri', positionName: 'Right (Tsukuri)', isHighYield: true, mnemonic: 'A kneeling person yawning wide with mouth gaping.', sampleKanji: ['次', '欲', '歌', '歓', '欺'] },
  { number: 77, radical: '止', variants: [], strokes: 4, nameKana: 'とめる', nameRomaji: 'tomeru', meaning: 'stop, halt, footprint', position: 'omni', positionName: 'Anywhere', isHighYield: true, mnemonic: 'A human footprint halting firmly in place.', sampleKanji: ['歩', '正', '歴', '歳'] },
  { number: 78, radical: '歹', variants: ['歺'], strokes: 4, nameKana: 'がつへん / かばねへん', nameRomaji: 'gatsuhen', meaning: 'decay, bone, death, evil', position: 'hen', positionName: 'Left (Hen)', isHighYield: false, mnemonic: 'Bleached skeletal remains or broken ribs.', sampleKanji: ['死', '残', '列', '殉'] },
  { number: 79, radical: '殳', variants: [], strokes: 4, nameKana: 'ほこづくり / るまた', nameRomaji: 'hokozukuri', meaning: 'staff, beat, wooden club', position: 'tsukuri', positionName: 'Right (Tsukuri)', isHighYield: false, mnemonic: 'A hand swinging an octagonal wooden stave.', sampleKanji: ['段', '殺', '殿', '殴'] },
  { number: 80, radical: '毋', variants: ['母'], strokes: 4, nameKana: 'なかれ / はは', nameRomaji: 'haha', meaning: 'mother, do not, breasts', position: 'omni', positionName: 'Center', isHighYield: true, mnemonic: 'A loving mother nursing an infant with two milk droplets.', sampleKanji: ['母', '毎', '毒'] },
  { number: 81, radical: '比', variants: [], strokes: 4, nameKana: 'くらべる', nameRomaji: 'kuraberu', meaning: 'compare, parallel, side by side', position: 'omni', positionName: 'Anywhere', isHighYield: false, mnemonic: 'Two people standing back to back comparing heights.', sampleKanji: ['皆', '昆', '批'] },
  { number: 82, radical: '毛', variants: [], strokes: 4, nameKana: 'け', nameRomaji: 'ke', meaning: 'hair, fur, feather', position: 'omni', positionName: 'Bottom / Right', isHighYield: false, mnemonic: 'Fine hairs or tufts of animal fur waving in wind.', sampleKanji: ['毛', '毫', '尾'] },
  { number: 83, radical: '氏', variants: [], strokes: 4, nameKana: 'うじ', nameRomaji: 'uji', meaning: 'clan, family name', position: 'omni', positionName: 'Anywhere', isHighYield: false, mnemonic: 'An ancient clan family totem pole.', sampleKanji: ['氏', '民', '紙'] },
  { number: 84, radical: '气', variants: [], strokes: 4, nameKana: 'きがまえ', nameRomaji: 'kigamae', meaning: 'steam, vapor, air, breath', position: 'kamae', positionName: 'Enclosure (Kamae)', isHighYield: true, mnemonic: 'Curling ribbons of hot vapor or vital spiritual energy (Qi).', sampleKanji: ['気', '氛', '汽'] },
  { number: 85, radical: '水', variants: ['氵', '氺'], strokes: 4, nameKana: 'みず / さんずい', nameRomaji: 'sanzui', meaning: 'water, liquid, flow', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'Splashing droplets of freshwater. As 氵 on left, it anchors all water verbs.', sampleKanji: ['海', '泳', '清', '洗', '池', '湖', '波', '酒'] },
  { number: 86, radical: '火', variants: ['灬'], strokes: 4, nameKana: 'ひ / れっか', nameRomaji: 'rekka', meaning: 'fire, flame, heat', position: 'hen', positionName: 'Left / Bottom (Ashi)', isHighYield: true, mnemonic: 'Flaring campfire tongues. At the bottom as 灬, it represents cooking flames.', sampleKanji: ['炎', '点', '熱', '黒', '照', '焼', '焦'] },
  { number: 87, radical: '爪', variants: ['爫'], strokes: 4, nameKana: 'つめ / つめかんむり', nameRomaji: 'tsumekanmuri', meaning: 'claw, fingernail, talon', position: 'kanmuri', positionName: 'Crown (Kanmuri)', isHighYield: false, mnemonic: 'Sharp eagle or cat claws scratching downward.', sampleKanji: ['争', '妥', '受'] },
  { number: 88, radical: '父', variants: [], strokes: 4, nameKana: 'ちち', nameRomaji: 'chichi', meaning: 'father, patriarch', position: 'kanmuri', positionName: 'Crown (Kanmuri)', isHighYield: true, mnemonic: 'A father figure holding an authoritative staff of guidance.', sampleKanji: ['父', '斧', '釜'] },
  { number: 89, radical: '爻', variants: [], strokes: 4, nameKana: 'こう', nameRomaji: 'kou', meaning: 'intertwine, crossed lines', position: 'omni', positionName: 'Anywhere', isHighYield: false, mnemonic: 'Divination lines crossing like woven cords.', sampleKanji: ['爽', '爾'] },
  { number: 90, radical: '爿', variants: ['丬'], strokes: 4, nameKana: 'しょうへん', nameRomaji: 'shouhen', meaning: 'wooden bench, split wood', position: 'hen', positionName: 'Left (Hen)', isHighYield: false, mnemonic: 'A split wooden bed plank standing on end.', sampleKanji: ['状', '壮', '将'] },
  { number: 91, radical: '片', variants: [], strokes: 4, nameKana: 'かた / かたへん', nameRomaji: 'kata', meaning: 'splinter, one-sided slice', position: 'hen', positionName: 'Left (Hen)', isHighYield: false, mnemonic: 'The right half of a split wooden board.', sampleKanji: ['版', '牌', '牒'] },
  { number: 92, radical: '牙', variants: [], strokes: 4, nameKana: 'きば / きばへん', nameRomaji: 'kiba', meaning: 'fang, tusk', position: 'omni', positionName: 'Anywhere', isHighYield: false, mnemonic: 'Interlocking predatory animal teeth.', sampleKanji: ['牙', '邪', '雅'] },
  { number: 93, radical: '牛', variants: ['牜'], strokes: 4, nameKana: 'うし / うしへん', nameRomaji: 'ushi', meaning: 'ox, cow, cattle', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'A bull’s head with two sweeping horns.', sampleKanji: ['牧', '物', '特', '告', '解'] },
  { number: 94, radical: '犬', variants: ['犭'], strokes: 4, nameKana: 'いぬ / けものへん', nameRomaji: 'kemonohen', meaning: 'dog, beast, animal', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'A dog with perked ears and wagging tail. As 犭, represents wild animals.', sampleKanji: ['犯', '狂', '猫', '狙', '獲', '狩'] },

  // 5 STROKES
  { number: 95, radical: '玄', variants: [], strokes: 5, nameKana: 'げん', nameRomaji: 'gen', meaning: 'mysterious, deep dark black', position: 'kanmuri', positionName: 'Top', isHighYield: false, mnemonic: 'Twisted threads submerged into deep black dye.', sampleKanji: ['率', '弦'] },
  { number: 96, radical: '玉', variants: ['王', '⺩'], strokes: 5, nameKana: 'たま / おうへん', nameRomaji: 'ouhen', meaning: 'jade, jewel, king', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'Three jade stones strung together with an imperial jewel dot.', sampleKanji: ['珍', '理', '環', '球', '宝'] },
  { number: 97, radical: '瓜', variants: [], strokes: 5, nameKana: 'うり', nameRomaji: 'uri', meaning: 'melon, gourd', position: 'omni', positionName: 'Anywhere', isHighYield: false, mnemonic: 'A ripe melon hanging from a curling vine.', sampleKanji: ['瓢', '瓣'] },
  { number: 98, radical: '瓦', variants: [], strokes: 5, nameKana: 'かわら', nameRomaji: 'kawara', meaning: 'earthenware tile', position: 'tsukuri', positionName: 'Right / Bottom', isHighYield: false, mnemonic: 'Curved terracotta baked roof tiles interlocking.', sampleKanji: ['瓶', '甄'] },
  { number: 99, radical: '甘', variants: [], strokes: 5, nameKana: 'あまい', nameRomaji: 'amai', meaning: 'sweet, savor', position: 'omni', positionName: 'Anywhere', isHighYield: false, mnemonic: 'Holding a delicious sweet confection on the tongue.', sampleKanji: ['甚', '甜'] },
  { number: 100, radical: '生', variants: [], strokes: 5, nameKana: 'せい / うまれる', nameRomaji: 'sei', meaning: 'life, birth, sprout', position: 'omni', positionName: 'Anywhere', isHighYield: true, mnemonic: 'A living green plant sprouting vibrantly from the soil.', sampleKanji: ['産', '隆', '甥'] },
  { number: 101, radical: '用', variants: [], strokes: 5, nameKana: 'もちいる', nameRomaji: 'mochiiru', meaning: 'use, utilize, bucket', position: 'omni', positionName: 'Anywhere', isHighYield: false, mnemonic: 'A utilitarian bucket ready to perform daily work.', sampleKanji: ['用', '甫'] },
  { number: 102, radical: '田', variants: [], strokes: 5, nameKana: 'た / たへん', nameRomaji: 'ta', meaning: 'rice field, paddock', position: 'omni', positionName: 'Anywhere', isHighYield: true, mnemonic: 'A bird’s eye view of four irrigated rice paddies.', sampleKanji: ['町', '画', '畑', '界', '男', '留', '略'] },
  { number: 103, radical: '疋', variants: ['⺪'], strokes: 5, nameKana: 'ひき / ひきへん', nameRomaji: 'hiki', meaning: 'bolt of cloth, foot measure', position: 'hen', positionName: 'Left / Bottom', isHighYield: false, mnemonic: 'A calf and foot striding across a bolt of fabric.', sampleKanji: ['疎', '疑'] },
  { number: 104, radical: '疒', variants: [], strokes: 5, nameKana: 'やまいだれ', nameRomaji: 'yamaidare', meaning: 'illness, sickness, hospital', position: 'tare', positionName: 'Hanging (Tare)', isHighYield: true, mnemonic: 'A sick patient sweating with fever while confined to a hospital bed.', sampleKanji: ['病', '痛', '疲', '症', '療', '痴', '痕'] },
  { number: 105, radical: '癶', variants: [], strokes: 5, nameKana: 'はつがしら', nameRomaji: 'hatsugashira', meaning: 'footsteps, splay out', position: 'kanmuri', positionName: 'Crown (Kanmuri)', isHighYield: false, mnemonic: 'Two feet splayed outward marching in opposite directions.', sampleKanji: ['発', '登'] },
  { number: 106, radical: '白', variants: [], strokes: 5, nameKana: 'しろ / しろへん', nameRomaji: 'shiro', meaning: 'white, bright, clear', position: 'hen', positionName: 'Left / Anywhere', isHighYield: true, mnemonic: 'A single brilliant ray of pure white light emerging.', sampleKanji: ['的', '皆', '皇', '泉', '百'] },
  { number: 107, radical: '皮', variants: [], strokes: 5, nameKana: 'けがわ / ひ', nameRomaji: 'kegawa', meaning: 'skin, pelt, leather', position: 'tsukuri', positionName: 'Right / Anywhere', isHighYield: true, mnemonic: 'A hand carefully peeling the hide or skin from game.', sampleKanji: ['破', '波', '彼', '被'] },
  { number: 108, radical: '皿', variants: [], strokes: 5, nameKana: 'さら', nameRomaji: 'sara', meaning: 'plate, dish, shallow bowl', position: 'ashi', positionName: 'Bottom (Ashi)', isHighYield: true, mnemonic: 'A wide ceramic dinner plate or basin ready for food.', sampleKanji: ['盆', '盛', '盟', '監', '盗', '益'] },
  { number: 109, radical: '目', variants: ['⺫'], strokes: 5, nameKana: 'め / めへん', nameRomaji: 'me', meaning: 'eye, look, insight', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'An eyeball with its pupil, rotated vertically for calligraphy balance.', sampleKanji: ['看', '眼', '眠', '着', '盲', '督', '省'] },
  { number: 110, radical: '矛', variants: [], strokes: 5, nameKana: 'むのほこ', nameRomaji: 'munohoko', meaning: 'spear, pike', position: 'hen', positionName: 'Left (Hen)', isHighYield: false, mnemonic: 'A barbed speartip attached to a long wooden shaft.', sampleKanji: ['矛', '柔', '務'] },
  { number: 111, radical: '矢', variants: [], strokes: 5, nameKana: 'や / やへん', nameRomaji: 'ya', meaning: 'arrow, dart, straightness', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'An arrow with its arrowhead, straight shaft, and fletching.', sampleKanji: ['知', '短', '矯', '族'] },
  { number: 112, radical: '石', variants: [], strokes: 5, nameKana: 'いし / いしへん', nameRomaji: 'ishi', meaning: 'stone, rock, mineral', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'A rock fallen beneath a sheer cliff face.', sampleKanji: ['岩', '砂', '破', '硬', '研', '確', '磁'] },
  { number: 113, radical: '示', variants: ['礻'], strokes: 5, nameKana: 'しめす / しめすへん', nameRomaji: 'shimesuhen', meaning: 'altar, ritual, gods, blessing', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'A sacred stone sacrificial altar dripping holy wine for spirits.', sampleKanji: ['社', '神', '祝', '福', '礼', '祈', '票'] },
  { number: 114, radical: '禸', variants: [], strokes: 5, nameKana: 'ぐうのあし', nameRomaji: 'guunoashi', meaning: 'beast footprint, rump', position: 'ashi', positionName: 'Bottom', isHighYield: false, mnemonic: 'The heavy footprint left by a wandering beast.', sampleKanji: ['禹', '禽'] },
  { number: 115, radical: '禾', variants: [], strokes: 5, nameKana: 'のぎ / のぎへん', nameRomaji: 'nogihen', meaning: 'grain, cereal plant, wheat', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'A stalk of rice heavy with ripe grain drooping gracefully.', sampleKanji: ['秋', '私', '科', '利', '種', '移', '税', '程'] },
  { number: 116, radical: '穴', variants: [], strokes: 5, nameKana: 'あな / あなかんむり', nameRomaji: 'anakanmuri', meaning: 'cave, hole, hollow', position: 'kanmuri', positionName: 'Crown (Kanmuri)', isHighYield: true, mnemonic: 'A cave shelter dug into the mountain under a roof.', sampleKanji: ['空', '究', '突', '窓', '窟'] },
  { number: 117, radical: '立', variants: [], strokes: 5, nameKana: 'たつ / たつへん', nameRomaji: 'tatsu', meaning: 'stand, establish, erect', position: 'hen', positionName: 'Left / Top', isHighYield: true, mnemonic: 'A person standing proudly planted firmly on the ground.', sampleKanji: ['親', '端', '競', '音', '産', '章'] },

  // 6 STROKES
  { number: 118, radical: '竹', variants: ['⺮'], strokes: 6, nameKana: 'たけ / たけかんむり', nameRomaji: 'takekanmuri', meaning: 'bamboo, bamboo crafts', position: 'kanmuri', positionName: 'Crown (Kanmuri)', isHighYield: true, mnemonic: 'Two clusters of slender bamboo leaves waving in the breeze.', sampleKanji: ['答', '第', '簡', '管', '算', '箱', '筆', '節'] },
  { number: 119, radical: '米', variants: [], strokes: 6, nameKana: 'こめ / こめへん', nameRomaji: 'kome', meaning: 'rice, grain seeds', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'Grains of harvested rice radiating outward.', sampleKanji: ['糖', '粗', '精', '粉', '料', '粋'] },
  { number: 120, radical: '糸', variants: ['糹'], strokes: 6, nameKana: 'いと / いとへん', nameRomaji: 'itohen', meaning: 'thread, string, connection', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'Spun silk threads twisted into a strong connecting cord.', sampleKanji: ['絵', '結', '終', '組', '細', '紙', '線', '経', '続'] },
  { number: 121, radical: '缶', variants: [], strokes: 6, nameKana: 'かん', nameRomaji: 'kan', meaning: 'earthen jar, tin can', position: 'hen', positionName: 'Left / Anywhere', isHighYield: false, mnemonic: 'A sealed clay amphora or modern canned container.', sampleKanji: ['缶', '缺'] },
  { number: 122, radical: '网', variants: ['罒', '⺲', '⺳'], strokes: 6, nameKana: 'あみがしら', nameRomaji: 'amigashira', meaning: 'fishing net, web, trap', position: 'kanmuri', positionName: 'Crown (Kanmuri)', isHighYield: true, mnemonic: 'A wide mesh net cast to catch fish or game.', sampleKanji: ['罪', '置', '署', '罰'] },
  { number: 123, radical: '羊', variants: ['⺶'], strokes: 6, nameKana: 'ひつじ / ひつじへん', nameRomaji: 'hitsuji', meaning: 'sheep, ram, goodness', position: 'hen', positionName: 'Left / Crown', isHighYield: true, mnemonic: 'A sheep’s gentle face with curving woolly horns.', sampleKanji: ['美', '着', '群', '義', '善', '養'] },
  { number: 124, radical: '羽', variants: [], strokes: 6, nameKana: 'はね', nameRomaji: 'hane', meaning: 'feather, wing', position: 'omni', positionName: 'Top / Right', isHighYield: true, mnemonic: 'A pair of flight feathers or bird wings spread wide.', sampleKanji: ['習', '翼', '翌', '翻'] },
  { number: 125, radical: '老', variants: ['耂'], strokes: 6, nameKana: 'おいかんむり', nameRomaji: 'oikanmuri', meaning: 'elderly, wisdom, old age', position: 'kanmuri', positionName: 'Crown (Kanmuri)', isHighYield: true, mnemonic: 'An elderly sage with long flowing hair walking with a cane.', sampleKanji: ['者', '考', '老'] },
  { number: 126, radical: '而', variants: [], strokes: 6, nameKana: 'しこうして', nameRomaji: 'shikoushite', meaning: 'and yet, beard, whisker', position: 'omni', positionName: 'Anywhere', isHighYield: false, mnemonic: 'A flowing beard hanging beneath a chin.', sampleKanji: ['耐'] },
  { number: 127, radical: '耒', variants: [], strokes: 6, nameKana: 'らいすき', nameRomaji: 'raisuki', meaning: 'plow, agricultural fork', position: 'hen', positionName: 'Left (Hen)', isHighYield: false, mnemonic: 'A farmer’s wooden plow turning soil.', sampleKanji: ['耕', '耗'] },
  { number: 128, radical: '耳', variants: [], strokes: 6, nameKana: 'みみ / みみへん', nameRomaji: 'mimi', meaning: 'ear, hearing, sound', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'An outer ear listening attentively to whispers.', sampleKanji: ['聞', '職', '聖', '聡', '恥'] },
  { number: 129, radical: '聿', variants: [], strokes: 6, nameKana: 'ふでづくり', nameRomaji: 'fudezukuri', meaning: 'calligraphy brush held upright', position: 'tsukuri', positionName: 'Right (Tsukuri)', isHighYield: false, mnemonic: 'A hand holding an ink brush vertically over parchment.', sampleKanji: ['津', '肆', '肇'] },
  { number: 130, radical: '肉', variants: ['⺼'], strokes: 6, nameKana: 'にくづき', nameRomaji: 'nikuzuki', meaning: 'flesh, muscle, body part', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'Slices of rib meat. Written like 月 (nikuzuki) on left for anatomy.', sampleKanji: ['脳', '腕', '腹', '肩', '背', '胸', '肌', '胃'] },
  { number: 131, radical: '臣', variants: [], strokes: 6, nameKana: 'しん', nameRomaji: 'shin', meaning: 'court official, minister, retainer', position: 'hen', positionName: 'Left / Center', isHighYield: false, mnemonic: 'An official bowing so low his eye looks up toward the emperor.', sampleKanji: ['蔵', '臨', '監'] },
  { number: 132, radical: '自', variants: [], strokes: 6, nameKana: 'みずから', nameRomaji: 'mizukara', meaning: 'oneself, nose, auto', position: 'omni', positionName: 'Anywhere', isHighYield: true, mnemonic: 'Pointing one’s finger at one’s nose to indicate "me / myself".', sampleKanji: ['自', '臭', '息'] },
  { number: 133, radical: '至', variants: [], strokes: 6, nameKana: 'いたる', nameRomaji: 'itaru', meaning: 'arrive, reach, climax', position: 'hen', positionName: 'Left / Bottom', isHighYield: false, mnemonic: 'An arrow shot into the ground arriving right on target.', sampleKanji: ['到', '致', '室'] },
  { number: 134, radical: '臼', variants: [], strokes: 6, nameKana: 'うす', nameRomaji: 'usu', meaning: 'mortar, rice grinder', position: 'omni', positionName: 'Anywhere', isHighYield: false, mnemonic: 'A deep stone mortar used to pound rice grains.', sampleKanji: ['臼', '興'] },
  { number: 135, radical: '舌', variants: [], strokes: 6, nameKana: 'した / したへん', nameRomaji: 'shita', meaning: 'tongue, taste', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'A tongue extending from an open mouth to taste flavors.', sampleKanji: ['話', '乱', '辞'] },
  { number: 136, radical: '舛', variants: [], strokes: 6, nameKana: 'ます', nameRomaji: 'masu', meaning: 'dancing feet, contradiction', position: 'tsukuri', positionName: 'Right / Bottom', isHighYield: false, mnemonic: 'Two feet pointing in opposite directions doing a dynamic dance.', sampleKanji: ['舞'] },
  { number: 137, radical: '舟', variants: [], strokes: 6, nameKana: 'ふね / ふねへん', nameRomaji: 'fune', meaning: 'boat, watercraft', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'A narrow wooden canoe with oars crossing water.', sampleKanji: ['船', '航', '般', '舶'] },
  { number: 138, radical: '艮', variants: [], strokes: 6, nameKana: 'うしとら / こん', nameRomaji: 'ushitora', meaning: 'stopping, northeast, tough', position: 'tsukuri', positionName: 'Right (Tsukuri)', isHighYield: false, mnemonic: 'An eye turning back over the shoulder looking behind.', sampleKanji: ['良', '銀', '根', '退', '限'] },
  { number: 139, radical: '色', variants: [], strokes: 6, nameKana: 'いろ', nameRomaji: 'iro', meaning: 'color, facial hue, passion', position: 'tsukuri', positionName: 'Right / Bottom', isHighYield: false, mnemonic: 'A person blushing showing vivid color on their cheeks.', sampleKanji: ['色', '艶'] },
  { number: 140, radical: '艸', variants: ['艹'], strokes: 6, nameKana: 'くさかんむり', nameRomaji: 'kusakanmuri', meaning: 'grass, plants, vegetation, herbs', position: 'kanmuri', positionName: 'Crown (Kanmuri)', isHighYield: true, mnemonic: 'Lush green grass and flowers sprouting in spring.', sampleKanji: ['花', '茶', '草', '英', '苦', '若', '葉', '落'] },
  { number: 141, radical: '虍', variants: [], strokes: 6, nameKana: 'とらかんむり', nameRomaji: 'torakanmuri', meaning: 'tiger stripes, ferocious', position: 'tare', positionName: 'Hanging (Tare)', isHighYield: true, mnemonic: 'The fearsome striped head of a roaring Bengal tiger.', sampleKanji: ['虎', '虚', '虐', '慮'] },
  { number: 142, radical: '虫', variants: [], strokes: 6, nameKana: 'むし / むしへん', nameRomaji: 'mushi', meaning: 'insect, bug, creeping reptile', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'A creeping coiled insect or worm with antennae.', sampleKanji: ['蜂', '蚊', '虹', '蛇', '蚕', '蛍'] },
  { number: 143, radical: '血', variants: [], strokes: 6, nameKana: 'ち', nameRomaji: 'chi', meaning: 'blood, life essence', position: 'hen', positionName: 'Left / Anywhere', isHighYield: false, mnemonic: 'A sacrificial chalice catching fresh drops of blood.', sampleKanji: ['衆'] },
  { number: 144, radical: '行', variants: [], strokes: 6, nameKana: 'ぎょうがまえ / ゆき', nameRomaji: 'gyougamae', meaning: 'go, walk, boulevard', position: 'kamae', positionName: 'Enclosure / Split', isHighYield: true, mnemonic: 'A bustling 4-way traffic crossroads.', sampleKanji: ['術', '街', '衝', '衛'] },
  { number: 145, radical: '衣', variants: ['衤'], strokes: 6, nameKana: 'ころも / ころもへん', nameRomaji: 'koromohen', meaning: 'clothing, garment, robe', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'A folded silk kimono collar. On the left as 衤 with two top dots.', sampleKanji: ['初', '袋', '被', '複', '装', '裕', '補'] },
  { number: 146, radical: '襾', variants: ['西', '覀'], strokes: 6, nameKana: 'にし', nameRomaji: 'nishi', meaning: 'west, woven basket cover', position: 'kanmuri', positionName: 'Crown (Kanmuri)', isHighYield: true, mnemonic: 'A woven wicker cover placed over jars at sunset.', sampleKanji: ['要', '票', '覆'] },

  // 7 STROKES
  { number: 147, radical: '見', variants: [], strokes: 7, nameKana: 'みる', nameRomaji: 'miru', meaning: 'see, observe, watch', position: 'tsukuri', positionName: 'Right / Bottom', isHighYield: true, mnemonic: 'An oversized eye (目) walking atop human legs (儿) actively looking.', sampleKanji: ['規', '親', '覚', '観', '視'] },
  { number: 148, radical: '角', variants: [], strokes: 7, nameKana: 'つの / つのへん', nameRomaji: 'tsuno', meaning: 'horn, corner, angle', position: 'hen', positionName: 'Left (Hen)', isHighYield: false, mnemonic: 'An animal’s sharp pointed horn used to measure angles.', sampleKanji: ['触', '解'] },
  { number: 149, radical: '言', variants: ['訁'], strokes: 7, nameKana: 'ことば / ごんべん', nameRomaji: 'gonben', meaning: 'speech, word, language', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'Sound waves emanating from an open mouth. Drives speech & communication.', sampleKanji: ['語', '話', '詩', '論', '記', '読', '調', '謝', '訳'] },
  { number: 150, radical: '谷', variants: [], strokes: 7, nameKana: 'たに / たにへん', nameRomaji: 'tani', meaning: 'valley, gorge, mouth of river', position: 'hen', positionName: 'Left / Center', isHighYield: false, mnemonic: 'Water trickling down between two towering cliff walls.', sampleKanji: ['欲', '豁'] },
  { number: 151, radical: '豆', variants: [], strokes: 7, nameKana: 'まめ / まめへん', nameRomaji: 'mame', meaning: 'bean, small offering goblet', position: 'hen', positionName: 'Left / Bottom', isHighYield: false, mnemonic: 'A ceremonial pediment stand bearing nutritious beans.', sampleKanji: ['頭', '豊', '短'] },
  { number: 152, radical: '豕', variants: [], strokes: 7, nameKana: 'いのこ / ぶた', nameRomaji: 'inoko', meaning: 'pig, boar', position: 'hen', positionName: 'Left / Bottom', isHighYield: false, mnemonic: 'A fat wild boar with a bristly spine and curly tail.', sampleKanji: ['家', '象', '豚'] },
  { number: 153, radical: '豸', variants: [], strokes: 7, nameKana: 'むじなへん', nameRomaji: 'mujinahen', meaning: 'badger, long-bodied beast', position: 'hen', positionName: 'Left (Hen)', isHighYield: false, mnemonic: 'A stalking predator creeping silently low to the earth.', sampleKanji: ['貌', '豹'] },
  { number: 154, radical: '貝', variants: [], strokes: 7, nameKana: 'かい / かいへん', nameRomaji: 'kai', meaning: 'cowrie shell, money, wealth', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'Ancient cowrie shells used as legal tender. Anchors finance and commerce.', sampleKanji: ['買', '財', '貧', '費', '資', '質', '貸', '賞'] },
  { number: 155, radical: '赤', variants: [], strokes: 7, nameKana: 'あか', nameRomaji: 'aka', meaning: 'red, crimson, pure', position: 'hen', positionName: 'Left / Anywhere', isHighYield: true, mnemonic: 'A brilliant red flame roaring above a blazing fire.', sampleKanji: ['赦', '赫'] },
  { number: 156, radical: '走', variants: ['赱'], strokes: 7, nameKana: 'はしる / そうにょう', nameRomaji: 'sounyou', meaning: 'run, race, sprint', position: 'nyou', positionName: 'Wrapping (Nyou)', isHighYield: true, mnemonic: 'A person swinging arms sprinting forward at top speed.', sampleKanji: ['起', '越', '超', '趣'] },
  { number: 157, radical: '足', variants: ['⻊'], strokes: 7, nameKana: 'あし / あしへん', nameRomaji: 'ashihen', meaning: 'foot, leg, walk, kick', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'A human knee, shin, and foot planted firmly.', sampleKanji: ['路', '踊', '踏', '跳', '距', '跡'] },
  { number: 158, radical: '身', variants: [], strokes: 7, nameKana: 'み / みへん', nameRomaji: 'mi', meaning: 'body, torso, pregnancy', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'A pregnant mother’s profile showing the sacred body.', sampleKanji: ['射', '軀'] },
  { number: 159, radical: '車', variants: [], strokes: 7, nameKana: 'くるま / くるまへん', nameRomaji: 'kuruma', meaning: 'cart, vehicle, chariot, wheel', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'An ancient horse-drawn war carriage with two spoked wheels.', sampleKanji: ['軍', '輸', '転', '軽', '輪', '軌', '載'] },
  { number: 160, radical: '辛', variants: [], strokes: 7, nameKana: 'からい', nameRomaji: 'karai', meaning: 'spicy, bitter, painful punishment', position: 'tsukuri', positionName: 'Right / Anywhere', isHighYield: true, mnemonic: 'A sharp needle used to tattoo convicts or spicy chili biting the tongue.', sampleKanji: ['辞', '辯', '辣'] },
  { number: 161, radical: '辰', variants: [], strokes: 7, nameKana: 'しんのたつ', nameRomaji: 'shinnotatsu', meaning: 'dragon, zodiac morning, clam hoe', position: 'tare', positionName: 'Hanging / Anywhere', isHighYield: false, mnemonic: 'An agricultural clam shell blade hoeing morning fields.', sampleKanji: ['農', '辱'] },
  { number: 162, radical: '辵', variants: ['辶'], strokes: 7, nameKana: 'しんにょう', nameRomaji: 'shinnyou', meaning: 'road, movement, journey', position: 'nyou', positionName: 'Wrapping (Nyou)', isHighYield: true, mnemonic: 'Footprints advancing smoothly along a winding road.', sampleKanji: ['道', '進', '近', '通', '連', '返', '運', '送', '過', '選'] },
  { number: 163, radical: '邑', variants: ['阝'], strokes: 7, nameKana: 'おおざと', nameRomaji: 'oozato', meaning: 'village, settlement, city (Right side)', position: 'tsukuri', positionName: 'Right (Tsukuri)', isHighYield: true, mnemonic: 'A walled community with a pavilion. Must be on the RIGHT side!', sampleKanji: ['都', '部', '郷', '郡', '郊'] },
  { number: 164, radical: '酉', variants: [], strokes: 7, nameKana: 'とり / とりへん', nameRomaji: 'torihen', meaning: 'wine jug, fermentation, alcohol', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'A sealed ceramic amphora aging fine fermenting wine.', sampleKanji: ['酒', '配', '酸', '酵', '酢', '酔'] },
  { number: 165, radical: '釆', variants: [], strokes: 7, nameKana: 'のごめ', nameRomaji: 'nogome', meaning: 'distinguish, sort out', position: 'omni', positionName: 'Top', isHighYield: false, mnemonic: 'Claws sorting out animal tracks from plant debris.', sampleKanji: ['釈', '番'] },
  { number: 166, radical: '里', variants: [], strokes: 7, nameKana: 'さと / さとへん', nameRomaji: 'sato', meaning: 'village, rustic mile', position: 'hen', positionName: 'Left / Bottom', isHighYield: true, mnemonic: 'A rice paddy (田) planted on rich soil (土) forming a rural village.', sampleKanji: ['野', '重', '量', '理'] },

  // 8 STROKES & HIGHER HIGH-YIELD RADICALS
  { number: 167, radical: '金', variants: ['釒'], strokes: 8, nameKana: 'かね / かねへん', nameRomaji: 'kanehen', meaning: 'metal, gold, iron, minerals', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'Gold nuggets buried deep inside a mountain shaft.', sampleKanji: ['銀', '鉄', '針', '鏡', '銅', '鈴', '鋼', '銭'] },
  { number: 168, radical: '長', variants: [], strokes: 8, nameKana: 'ながい', nameRomaji: 'nagai', meaning: 'long, elder, leader', position: 'hen', positionName: 'Left / Anywhere', isHighYield: true, mnemonic: 'An elder with long flowing hair and high standing.', sampleKanji: ['張'] },
  { number: 169, radical: '門', variants: [], strokes: 8, nameKana: 'もん / もんがまえ', nameRomaji: 'mongamae', meaning: 'double gate, courtyard portal', position: 'kamae', positionName: 'Enclosure (Kamae)', isHighYield: true, mnemonic: 'Grand wooden double doors opening into an inner courtyard.', sampleKanji: ['間', '開', '閉', '問', '関', '聞', '閥'] },
  { number: 170, radical: '阜', variants: ['阝'], strokes: 8, nameKana: 'こざとへん', nameRomaji: 'kozatohen', meaning: 'hill, mound, barrier (Left side)', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'Terraced stone steps leading up an earthen hill. Must be on the LEFT side!', sampleKanji: ['防', '陽', '限', '院', '陰', '降', '階', '陣'] },
  { number: 171, radical: '隶', variants: [], strokes: 8, nameKana: 'れいづくり', nameRomaji: 'reizukuri', meaning: 'slave, capture', position: 'tsukuri', positionName: 'Right', isHighYield: false, mnemonic: 'A hand seizing an escaping captive by the belt.', sampleKanji: ['隷'] },
  { number: 172, radical: '隹', variants: [], strokes: 8, nameKana: 'ふるとり', nameRomaji: 'furutori', meaning: 'small short-tailed bird', position: 'tsukuri', positionName: 'Right / Crown', isHighYield: true, mnemonic: 'A plump little sparrow perched calmly on a twig.', sampleKanji: ['雀', '雄', '雅', '雇', '集', '難'] },
  { number: 173, radical: '雨', variants: ['⻗'], strokes: 8, nameKana: 'あめ / あめかんむり', nameRomaji: 'amekanmuri', meaning: 'rain, sky weather, precipitation', position: 'kanmuri', positionName: 'Crown (Kanmuri)', isHighYield: true, mnemonic: 'Raindrops falling from clouds under the overarching sky.', sampleKanji: ['雲', '電', '雪', '雷', '霧', '露', '霜'] },
  { number: 174, radical: '靑', variants: ['青'], strokes: 8, nameKana: 'あお', nameRomaji: 'ao', meaning: 'blue, green, fresh youth', position: 'tsukuri', positionName: 'Right / Bottom', isHighYield: true, mnemonic: 'New sprouts growing verdant and clear under open blue skies.', sampleKanji: ['清', '晴', '静', '精'] },
  { number: 175, radical: '非', variants: [], strokes: 8, nameKana: 'あらず', nameRomaji: 'arazu', meaning: 'wrong, non-, injustice', position: 'omni', positionName: 'Anywhere', isHighYield: false, mnemonic: 'Two opposing wings beating in disagreement against each other.', sampleKanji: ['悲', '罪', '輩'] },
  { number: 176, radical: '面', variants: [], strokes: 9, nameKana: 'めん', nameRomaji: 'men', meaning: 'face, surface, mask', position: 'omni', positionName: 'Independent', isHighYield: true, mnemonic: 'A front-facing view of a human countenance with nose and forehead lines.', sampleKanji: ['面', '頁'] },
  { number: 177, radical: '革', variants: [], strokes: 9, nameKana: 'かわへん / つくりがわ', nameRomaji: 'kawahen', meaning: 'leather, raw hide, reform', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'An animal hide stretched taut on stakes to be cured and reformed.', sampleKanji: ['靴', '鞍', '革', '鞋'] },
  { number: 178, radical: '韋', variants: [], strokes: 9, nameKana: 'なめしがわ', nameRomaji: 'nameshigawa', meaning: 'tanned leather, soft hide', position: 'tsukuri', positionName: 'Right / Enclosure', isHighYield: false, mnemonic: 'Guards patrolling around a leather-curtain fortress perimeter.', sampleKanji: ['韓', '韋'] },
  { number: 179, radical: '韭', variants: [], strokes: 9, nameKana: 'にら', nameRomaji: 'nira', meaning: 'leek, scallion, chives', position: 'omni', positionName: 'Anywhere', isHighYield: false, mnemonic: 'Pungent leeks growing leafy stalks above garden soil.', sampleKanji: ['韮', '韭'] },
  { number: 180, radical: '音', variants: [], strokes: 9, nameKana: 'おと / おとへん', nameRomaji: 'oto / otohen', meaning: 'sound, tone, music, rhythm', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'Sweet sound notes rising from an open mouth into the atmosphere.', sampleKanji: ['暗', '韻', '響', '章'] },
  { number: 181, radical: '頁', variants: [], strokes: 9, nameKana: 'おおがい / ぺーじ', nameRomaji: 'oogai', meaning: 'page, head, skull, countenance', position: 'tsukuri', positionName: 'Right (Tsukuri)', isHighYield: true, mnemonic: 'A prominent human face and skull perched atop shoulders.', sampleKanji: ['頭', '顔', '願', '順', '領', '額', '預'] },
  { number: 182, radical: '風', variants: [], strokes: 9, nameKana: 'かぜ', nameRomaji: 'kaze', meaning: 'wind, gust, atmosphere', position: 'kamae', positionName: 'Enclosure', isHighYield: true, mnemonic: 'A powerful gust of wind sweeping through an open gate.', sampleKanji: ['嵐', '颯'] },
  { number: 183, radical: '飛', variants: [], strokes: 9, nameKana: 'とぶ', nameRomaji: 'tobu', meaning: 'fly, flutter, soar', position: 'omni', positionName: 'Anywhere', isHighYield: true, mnemonic: 'A bird spreading paired wings flapping swiftly in the sky.', sampleKanji: ['飛', '飜'] },
  { number: 184, radical: '食', variants: ['飠'], strokes: 9, nameKana: 'しょく / しょくへん', nameRomaji: 'shokuhen', meaning: 'food, eat, meal, dining', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'A covered bowl of steaming hot nutritious food ready to eat.', sampleKanji: ['飲', '飯', '館', '飼', '餓', '飽'] },
  { number: 185, radical: '首', variants: [], strokes: 9, nameKana: 'くび', nameRomaji: 'kubi', meaning: 'neck, head, leader, chief', position: 'omni', positionName: 'Independent / Top', isHighYield: true, mnemonic: 'A crowned head and neck turned proudly.', sampleKanji: ['首', '道'] },
  { number: 186, radical: '香', variants: [], strokes: 9, nameKana: 'かおり', nameRomaji: 'kaori', meaning: 'fragrance, aroma, incense', position: 'hen', positionName: 'Left / Bottom', isHighYield: false, mnemonic: 'Ripe sweet grain (禾) releasing an appetizing aroma when sun-baked (日).', sampleKanji: ['香', '馥', '馨'] },
  { number: 187, radical: '馬', variants: [], strokes: 10, nameKana: 'うま / うまへん', nameRomaji: 'uma', meaning: 'horse, equine power', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'A noble steed with flowing mane and galloping hooves.', sampleKanji: ['駅', '駐', '騰', '騒', '驚'] },
  { number: 188, radical: '骨', variants: [], strokes: 10, nameKana: 'ほね / ほねへん', nameRomaji: 'hone / honehen', meaning: 'bone, skeleton, structural frame', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'Interlocking skull bones resting above flesh rib meat (月).', sampleKanji: ['髄', '骸', '骰', '髑'] },
  { number: 189, radical: '高', variants: [], strokes: 10, nameKana: 'たかい', nameRomaji: 'takai', meaning: 'tall, high, lofty tower', position: 'omni', positionName: 'Independent', isHighYield: true, mnemonic: 'A multi-story pagoda tower reaching high into the sky.', sampleKanji: ['高', '喬'] },
  { number: 190, radical: '髟', variants: [], strokes: 10, nameKana: 'かみがしら', nameRomaji: 'kamigashira', meaning: 'long hair, locks, mane', position: 'kanmuri', positionName: 'Crown (Kanmuri)', isHighYield: false, mnemonic: 'Wisps of long flowing hair cascading down.', sampleKanji: ['髪', '髭', '鬚', '髯'] },
  { number: 191, radical: '鬥', variants: [], strokes: 10, nameKana: 'とうがまえ', nameRomaji: 'tougamae', meaning: 'fight, battle, struggle, clash', position: 'kamae', positionName: 'Enclosure (Kamae)', isHighYield: false, mnemonic: 'Two combatants standing toe-to-toe facing each other in battle.', sampleKanji: ['闘', '鬧'] },
  { number: 192, radical: '鬯', variants: [], strokes: 10, nameKana: 'ちょう', nameRomaji: 'chou', meaning: 'sacrificial herb wine', position: 'omni', positionName: 'Anywhere', isHighYield: false, mnemonic: 'A ceremonial chalice blending fragrant ritual herbs into wine.', sampleKanji: ['鬯', '鬱'] },
  { number: 193, radical: '鬲', variants: [], strokes: 10, nameKana: 'かなえ / れき', nameRomaji: 'kanae', meaning: 'tripod cooking cauldron', position: 'hen', positionName: 'Left / Bottom', isHighYield: false, mnemonic: 'A hollow three-legged earthenware cooking vessel.', sampleKanji: ['鬲', '融'] },
  { number: 194, radical: '鬼', variants: [], strokes: 10, nameKana: 'おに / きにょう', nameRomaji: 'oni', meaning: 'ghost, demon, ogre, spirit', position: 'nyou', positionName: 'Wrapping / Bottom', isHighYield: true, mnemonic: 'A horned specter or demon with curled ghostly tail.', sampleKanji: ['魂', '魅', '魔', '醜', '魄'] },
  { number: 195, radical: '魚', variants: [], strokes: 11, nameKana: 'うお / さかなへん', nameRomaji: 'sakanahen', meaning: 'fish, marine life', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'A swimming fish with scales, head, and tail fin.', sampleKanji: ['鮮', '鯨', '魯', '鯉', '鯛'] },
  { number: 196, radical: '鳥', variants: [], strokes: 11, nameKana: 'とり / とりへん', nameRomaji: 'tori', meaning: 'bird, fowl', position: 'tsukuri', positionName: 'Right (Tsukuri)', isHighYield: true, mnemonic: 'A long-tailed majestic bird with perched claws.', sampleKanji: ['鳴', '島', '鴨', '鶴'] },
  { number: 197, radical: '鹵', variants: [], strokes: 11, nameKana: 'ろ', nameRomaji: 'ro', meaning: 'salt land, rock salt, brine', position: 'hen', positionName: 'Left / Anywhere', isHighYield: false, mnemonic: 'Cubes of raw mineral rock salt dried in shallow pans.', sampleKanji: ['鹵', '鹹'] },
  { number: 198, radical: '鹿', variants: [], strokes: 11, nameKana: 'しか', nameRomaji: 'shika', meaning: 'deer, stag, graceful horns', position: 'tare', positionName: 'Hanging (Tare)', isHighYield: true, mnemonic: 'A graceful forest stag with sweeping branched antlers.', sampleKanji: ['麗', '塵', '麒', '麟'] },
  { number: 199, radical: '麥', variants: ['麦'], strokes: 11, nameKana: 'むぎ / むぎへん', nameRomaji: 'mugi / mugihen', meaning: 'wheat, barley, rye', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'Tall stalks of golden wheat with ripe drooping awns.', sampleKanji: ['麺', '麹', '麩', '麭'] },
  { number: 200, radical: '麻', variants: [], strokes: 11, nameKana: 'あさ / あさかんむり', nameRomaji: 'asa', meaning: 'hemp, flax, fiber', position: 'tare', positionName: 'Hanging (Tare)', isHighYield: true, mnemonic: 'Hemp fibers hanging to dry under a spacious roof shelter.', sampleKanji: ['磨', '摩', '魔'] },
  { number: 201, radical: '黄', variants: [], strokes: 12, nameKana: 'きいろ', nameRomaji: 'kiiro', meaning: 'yellow, golden, sulfur', position: 'omni', positionName: 'Independent', isHighYield: true, mnemonic: 'A jade disc dyed in brilliant imperial golden yellow.', sampleKanji: ['黄', '横'] },
  { number: 202, radical: '黍', variants: [], strokes: 12, nameKana: 'きび', nameRomaji: 'kibi', meaning: 'millet, broomcorn', position: 'hen', positionName: 'Left / Bottom', isHighYield: false, mnemonic: 'Sticky harvested grains of sweet yellow millet.', sampleKanji: ['黍', '黎'] },
  { number: 203, radical: '黒', variants: [], strokes: 12, nameKana: 'くろ', nameRomaji: 'kuro', meaning: 'black, dark soot', position: 'omni', positionName: 'Independent / Bottom', isHighYield: true, mnemonic: 'Soot from cooking fire flames (灬) rising through a chimney vent.', sampleKanji: ['黙', '墨', '黛'] },
  { number: 204, radical: '黹', variants: [], strokes: 12, nameKana: 'ぬいとり', nameRomaji: 'nuitori', meaning: 'embroidery, needlework, stitch', position: 'hen', positionName: 'Left / Bottom', isHighYield: false, mnemonic: 'Fine decorative stitches embroidered onto ceremonial robes.', sampleKanji: ['黹', '黼', '黻'] },
  { number: 205, radical: '黽', variants: [], strokes: 13, nameKana: 'べん / かえる', nameRomaji: 'kaeru', meaning: 'frog, toad, strive', position: 'ashi', positionName: 'Bottom', isHighYield: false, mnemonic: 'A webbed amphibious frog squatting ready to leap.', sampleKanji: ['黽', '鼈', '鼇'] },
  { number: 206, radical: '鼎', variants: [], strokes: 13, nameKana: 'かなえ', nameRomaji: 'kanae', meaning: 'tripod bronze vessel, state pillar', position: 'omni', positionName: 'Independent', isHighYield: false, mnemonic: 'A sacred cast-bronze three-legged state vessel.', sampleKanji: ['鼎'] },
  { number: 207, radical: '鼓', variants: [], strokes: 13, nameKana: 'つづみ', nameRomaji: 'tsudzumi', meaning: 'drum, beat rhythm', position: 'tsukuri', positionName: 'Right / Left', isHighYield: true, mnemonic: 'A drum mounted on a wooden stand being struck with a mallet.', sampleKanji: ['鼓', '鼕'] },
  { number: 208, radical: '鼠', variants: [], strokes: 13, nameKana: 'ねずみ', nameRomaji: 'nezumi', meaning: 'mouse, rat, rodent', position: 'hen', positionName: 'Left / Anywhere', isHighYield: true, mnemonic: 'A tiny rodent with pointed nose, whiskers, and gnawing teeth.', sampleKanji: ['鼠', '鼬'] },
  { number: 209, radical: '鼻', variants: [], strokes: 14, nameKana: 'はな / はなへん', nameRomaji: 'hana / hanahen', meaning: 'nose, snout, breathing', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'One’s nose (自) and nostrils inhaling vital breath.', sampleKanji: ['鼻', '鼾'] },
  { number: 210, radical: '齊', variants: ['斉'], strokes: 14, nameKana: 'せい', nameRomaji: 'sei', meaning: 'alike, equal, orderly, uniform', position: 'omni', positionName: 'Independent', isHighYield: false, mnemonic: 'Ears of ripe wheat standing at perfectly equal, uniform height.', sampleKanji: ['齋', '齎'] },
  { number: 211, radical: '齒', variants: ['歯'], strokes: 15, nameKana: 'は / はへん', nameRomaji: 'ha / hahen', meaning: 'tooth, teeth, dental, age', position: 'hen', positionName: 'Left (Hen)', isHighYield: true, mnemonic: 'Rows of teeth lined inside an open jaw chewing grain.', sampleKanji: ['齢', '齧', '齟', '齬'] },
  { number: 212, radical: '龍', variants: ['竜'], strokes: 16, nameKana: 'りゅう', nameRomaji: 'ryuu', meaning: 'dragon, imperial power, majesty', position: 'omni', positionName: 'Independent', isHighYield: true, mnemonic: 'A celestial scaled dragon soaring through clouds.', sampleKanji: ['襲', '聾'] },
  { number: 213, radical: '龜', variants: ['亀'], strokes: 16, nameKana: 'かめ', nameRomaji: 'kame', meaning: 'turtle, tortoise, longevity', position: 'omni', positionName: 'Independent', isHighYield: true, mnemonic: 'A venerable sacred sea turtle with armored shell and tail.', sampleKanji: ['亀', '鼈'] },
  { number: 214, radical: '龠', variants: [], strokes: 17, nameKana: 'やく / ふえ', nameRomaji: 'fue', meaning: 'flute, panpipe, pitch pipe', position: 'omni', positionName: 'Independent', isHighYield: false, mnemonic: 'Bamboo panpipes with mouthpieces used to set musical pitch.', sampleKanji: ['龠', '籲'] },
];

/**
 * High-Yield Reaction Grimoire:
 * Real-world combinatorial recipes demonstrating how Radicals form Kanji.
 */
export const KANJI_REACTIONS: KanjiSynthesisReaction[] = [
  {
    id: 'rx_rest',
    resultKanji: '休',
    english: 'Rest / Day Off',
    jlpt: 'N5',
    strokeCount: 6,
    onyomi: ['KYUU'],
    kunyomi: ['yasu.mu', 'yasu.maru'],
    theme: 'human',
    formationType: 'kaii',
    components: [
      { radical: '亻', name: 'にんべん (Person)', meaning: 'Human being', position: 'hen', role: 'semantic' },
      { radical: '木', name: 'き (Tree)', meaning: 'Shady living tree', position: 'tsukuri', role: 'semantic' },
    ],
    equation: '亻 (Person) + 木 (Tree) ➔ 休 (Rest)',
    synthesisStory: 'An associative ideograph (会意 Kaii): A weary farmer (亻) leans comfortably against the trunk of a leafy, cool shade tree (木) to take a midday break. Two natural concepts unite to create the action of resting.',
    vocabulary: [
      { word: '休日', kana: 'きゅうじつ', romaji: 'kyuujitsu', meaning: 'Holiday / Day off' },
      { word: '休憩', kana: 'きゅうけい', romaji: 'kyuukei', meaning: 'Intermission / Short break' },
      { word: '夏休み', kana: 'なつやすみ', romaji: 'natsuyasumi', meaning: 'Summer vacation' },
    ]
  },
  {
    id: 'rx_bright',
    resultKanji: '明',
    english: 'Bright / Clear / Tomorrow',
    jlpt: 'N5',
    strokeCount: 8,
    onyomi: ['MEI', 'MYOU'],
    kunyomi: ['aka.rui', 'aki.raka'],
    theme: 'nature',
    formationType: 'kaii',
    components: [
      { radical: '日', name: 'ひ (Sun)', meaning: 'Radiant Sun', position: 'hen', role: 'semantic' },
      { radical: '月', name: 'つき (Moon)', meaning: 'Luminous Moon', position: 'tsukuri', role: 'semantic' },
    ],
    equation: '日 (Sun) + 月 (Moon) ➔ 明 (Bright / Clarity)',
    synthesisStory: 'When the two brightest celestial orbs in the cosmos—the Sun by day and the Moon by night—shine together side by side, total darkness is banished and the universe turns bright and clear.',
    vocabulary: [
      { word: '明日', kana: 'あした / みょうにち', romaji: 'ashita', meaning: 'Tomorrow' },
      { word: '説明', kana: 'せつめい', romaji: 'setsumei', meaning: 'Explanation / Clarification' },
      { word: '文明', kana: 'ぶんめい', romaji: 'bunmei', meaning: 'Civilization / Enlightenment' },
    ]
  },
  {
    id: 'rx_grove',
    resultKanji: '林',
    english: 'Grove / Small Forest',
    jlpt: 'N5',
    strokeCount: 8,
    onyomi: ['RIN'],
    kunyomi: ['hayashi'],
    theme: 'nature',
    formationType: 'kaii',
    components: [
      { radical: '木', name: 'き (Tree)', meaning: 'Tree', position: 'hen', role: 'semantic' },
      { radical: '木', name: 'き (Tree)', meaning: 'Tree', position: 'tsukuri', role: 'semantic' },
    ],
    equation: '木 (Tree) + 木 (Tree) ➔ 林 (Grove)',
    synthesisStory: 'Two trees standing together symbolize a gathering of timber: a grove or small wooded thicket.',
    vocabulary: [
      { word: '林道', kana: 'りんどう', romaji: 'rindou', meaning: 'Woodland path' },
      { word: '山林', kana: 'さんりん', romaji: 'sanrin', meaning: 'Mountain forest' },
      { word: '林業', kana: 'りんぎょう', romaji: 'ringyou', meaning: 'Forestry industry' },
    ]
  },
  {
    id: 'rx_forest',
    resultKanji: '森',
    english: 'Deep Forest / Dense Woods',
    jlpt: 'N5',
    strokeCount: 12,
    onyomi: ['SHIN'],
    kunyomi: ['mori'],
    theme: 'nature',
    formationType: 'kaii',
    components: [
      { radical: '木', name: 'き (Tree)', meaning: 'Crown tree', position: 'kanmuri', role: 'semantic' },
      { radical: '木', name: 'き (Tree)', meaning: 'Left foundation tree', position: 'hen', role: 'semantic' },
      { radical: '木', name: 'き (Tree)', meaning: 'Right foundation tree', position: 'tsukuri', role: 'semantic' },
    ],
    equation: '木 + 木 + 木 ➔ 森 (Dense Forest)',
    synthesisStory: 'Three trees stacked in a pyramid structure represent trees multiplying in every direction: a boundless, deep primeval forest.',
    vocabulary: [
      { word: '森林', kana: 'しんりん', romaji: 'shinrin', meaning: 'Deep forest / Woodland' },
      { word: '青森', kana: 'あおもり', romaji: 'aomori', meaning: 'Aomori prefecture ("Blue forest")' },
    ]
  },
  {
    id: 'rx_clear_pure',
    resultKanji: '清',
    english: 'Pure / Clean / Crystal Clear',
    jlpt: 'N3',
    strokeCount: 11,
    onyomi: ['SEI', 'SHOU'],
    kunyomi: ['kiyo.raka', 'kiyo.i'],
    theme: 'sound-twins',
    formationType: 'keisei',
    components: [
      { radical: '氵', name: 'さんずい (Water)', meaning: 'Water/liquid category', position: 'hen', role: 'semantic' },
      { radical: '青', name: 'あお (Blue/SEI)', meaning: 'Purity & sound cue "SEI"', position: 'tsukuri', role: 'phonetic', soundCue: 'SEI' },
    ],
    equation: '氵 (Water) + 青 (Blue/SEI) ➔ 清 (Pure Water / SEI)',
    synthesisStory: 'Phono-Semantic Compound (形声 Keisei): The water radical 氵 tells you the meaning domain (liquid), while the right component 青 (read SEI) anchors both the visual image of clear azure sky and dictates the exact On-yomi sound SEI!',
    phoneticInsight: 'Family of 青 (SEI): 清 (water + SEI = pure), 晴 (sun + SEI = sunny), 静 (SEI = quiet), 精 (rice + SEI = essence). Notice they all share the sound SEI!',
    vocabulary: [
      { word: '清潔', kana: 'せいけつ', romaji: 'seiketsu', meaning: 'Clean / Sanitary' },
      { word: '清流', kana: 'せいりゅう', romaji: 'seiryuu', meaning: 'Crystal clear river stream' },
      { word: '清掃', kana: 'せいそう', romaji: 'seisou', meaning: 'Cleaning / Sweeping' },
    ]
  },
  {
    id: 'rx_sunny_clear',
    resultKanji: '晴',
    english: 'Clear Sky / Sunny Weather',
    jlpt: 'N4',
    strokeCount: 12,
    onyomi: ['SEI'],
    kunyomi: ['ha.reru', 'ha.re'],
    theme: 'sound-twins',
    formationType: 'keisei',
    components: [
      { radical: '日', name: 'ひ (Sun)', meaning: 'Sun / Weather realm', position: 'hen', role: 'semantic' },
      { radical: '青', name: 'あお (Blue/SEI)', meaning: 'Azure sky & sound cue "SEI"', position: 'tsukuri', role: 'phonetic', soundCue: 'SEI' },
    ],
    equation: '日 (Sun) + 青 (Blue/SEI) ➔ 晴 (Sunny / SEI)',
    synthesisStory: 'The sun (日) shining through pure azure blue skies (青) gives the meaning "sunny weather", and borrows the exact phonetic sound SEI from 青!',
    phoneticInsight: 'Shares the phonetic twin SEI with 清 and 静.',
    vocabulary: [
      { word: '晴天', kana: 'せいてん', romaji: 'seiten', meaning: 'Fine clear sunny weather' },
      { word: '秋晴れ', kana: 'あきばれ', romaji: 'akibare', meaning: 'Clear autumn weather' },
      { word: '見晴らし', kana: 'みはらし', romaji: 'miharashi', meaning: 'Panoramic view / Lookout' },
    ]
  },
  {
    id: 'rx_like_fond',
    resultKanji: '好',
    english: 'Like / Fond Of / Good',
    jlpt: 'N5',
    strokeCount: 6,
    onyomi: ['KOU'],
    kunyomi: ['su.ki', 'kono.mu'],
    theme: 'human',
    formationType: 'kaii',
    components: [
      { radical: '女', name: 'おんな (Woman)', meaning: 'Mother / Woman', position: 'hen', role: 'semantic' },
      { radical: '子', name: 'こ (Child)', meaning: 'Beloved child', position: 'tsukuri', role: 'semantic' },
    ],
    equation: '女 (Woman) + 子 (Child) ➔ 好 (Love / Like)',
    synthesisStory: 'A mother (女) holding and embracing her tender infant child (子) is the purest, most universal image of affection, liking, and tenderness.',
    vocabulary: [
      { word: '大好き', kana: 'だいすき', romaji: 'daisuki', meaning: 'Love / Adore' },
      { word: '好意', kana: 'こうい', romaji: 'koui', meaning: 'Goodwill / Favor' },
      { word: '格好', kana: 'かっこう', romaji: 'kakkou', meaning: 'Appearance / Style' },
    ]
  },
  {
    id: 'rx_man_male',
    resultKanji: '男',
    english: 'Man / Male',
    jlpt: 'N5',
    strokeCount: 7,
    onyomi: ['DAN', 'NAN'],
    kunyomi: ['otoko'],
    theme: 'human',
    formationType: 'kaii',
    components: [
      { radical: '田', name: 'た (Rice Field)', meaning: 'Agricultural land', position: 'kanmuri', role: 'semantic' },
      { radical: '力', name: 'ちから (Power)', meaning: 'Physical muscle', position: 'ashi', role: 'semantic' },
    ],
    equation: '田 (Rice Field) + 力 (Power) ➔ 男 (Man)',
    synthesisStory: 'In ancient agricultural times, the person supplying physical muscle power (力) to till the rice fields (田) was the man.',
    vocabulary: [
      { word: '男性', kana: 'だんせい', romaji: 'dansei', meaning: 'Male / Gentleman' },
      { word: '長男', kana: 'ちょうなん', romaji: 'chounan', meaning: 'Eldest son' },
      { word: '男の子', kana: 'おとこのこ', romaji: 'otokonoko', meaning: 'Boy' },
    ]
  },
  {
    id: 'rx_space_interval',
    resultKanji: '間',
    english: 'Interval / Space / Between / Room',
    jlpt: 'N5',
    strokeCount: 12,
    onyomi: ['KAN', 'KEN'],
    kunyomi: ['aida', 'ma'],
    theme: 'structures',
    formationType: 'kaii',
    components: [
      { radical: '門', name: 'もん (Gate)', meaning: 'Courtyard gate doors', position: 'kamae', role: 'semantic' },
      { radical: '日', name: 'ひ (Sun)', meaning: 'Sunlight shining through', position: 'center', role: 'semantic' },
    ],
    equation: '門 (Gate) + 日 (Sunlight) ➔ 間 (Gap / Interval)',
    synthesisStory: 'Peer at a grand courtyard gate (門): through the narrow gap between the closed double doors, a golden beam of sunlight (日) gleams through. The space between the doors is the interval!',
    vocabulary: [
      { word: '時間', kana: 'じかん', romaji: 'jikan', meaning: 'Time / Hours' },
      { word: '空間', kana: 'くうかん', romaji: 'kuukan', meaning: 'Space / Room' },
      { word: '仲間', kana: 'なかま', romaji: 'nakama', meaning: 'Comrade / Companion' },
    ]
  },
  {
    id: 'rx_sing_cry_bird',
    resultKanji: '鳴',
    english: 'Chirp / Cry / Ring',
    jlpt: 'N4',
    strokeCount: 14,
    onyomi: ['MEI'],
    kunyomi: ['na.ku', 'na.ru'],
    theme: 'nature',
    formationType: 'kaii',
    components: [
      { radical: '口', name: 'くち (Mouth)', meaning: 'Mouth / Voice', position: 'hen', role: 'semantic' },
      { radical: '鳥', name: 'とり (Bird)', meaning: 'Bird / Fowl', position: 'tsukuri', role: 'semantic' },
    ],
    equation: '口 (Mouth) + 鳥 (Bird) ➔ 鳴 (Bird Chirping / Ringing)',
    synthesisStory: 'The mouth (口) of a feathered bird (鳥) opening wide at sunrise to produce a melodious chirp or cry.',
    vocabulary: [
      { word: '悲鳴', kana: 'ひめい', romaji: 'himei', meaning: 'Scream / Shriek' },
      { word: '共鳴', kana: 'きょうめい', romaji: 'kyoumei', meaning: 'Resonance / Sympathy' },
    ]
  },
  {
    id: 'rx_rock_crag',
    resultKanji: '岩',
    english: 'Rock / Boulder / Crag',
    jlpt: 'N3',
    strokeCount: 8,
    onyomi: ['GAN'],
    kunyomi: ['iwa'],
    theme: 'nature',
    formationType: 'kaii',
    components: [
      { radical: '山', name: 'やま (Mountain)', meaning: 'High mountain', position: 'kanmuri', role: 'semantic' },
      { radical: '石', name: 'いし (Stone)', meaning: 'Solid stone', position: 'ashi', role: 'semantic' },
    ],
    equation: '山 (Mountain) + 石 (Stone) ➔ 岩 (Rock / Crag)',
    synthesisStory: 'The immense stones (石) that make up a jagged mountain cliff (山) are giant crags and boulders.',
    vocabulary: [
      { word: '岩石', kana: 'がんせき', romaji: 'ganseki', meaning: 'Rock / Bedrock' },
      { word: '溶岩', kana: 'ようがん', romaji: 'yougan', meaning: 'Lava' },
    ]
  },
  {
    id: 'rx_time_hour',
    resultKanji: '時',
    english: 'Time / Hour',
    jlpt: 'N5',
    strokeCount: 10,
    onyomi: ['JI'],
    kunyomi: ['toki'],
    theme: 'sound-twins',
    formationType: 'keisei',
    components: [
      { radical: '日', name: 'ひ (Sun)', meaning: 'Sun tracking daylight', position: 'hen', role: 'semantic' },
      { radical: '寺', name: 'てら (Temple/JI)', meaning: 'Sound cue "JI"', position: 'tsukuri', role: 'phonetic', soundCue: 'JI' },
    ],
    equation: '日 (Sun) + 寺 (Temple/JI) ➔ 時 (Time / JI)',
    synthesisStory: 'The sun (日) marks the passing hours of the day, while the ancient temple 寺 (which sounded like JI and rang the hour bell) gives the phonetic reading JI!',
    phoneticInsight: 'Family of 寺 (JI): 時 (sun + JI = time), 待 (step + JI = wait/TAI), 持 (hand + JI = hold/JI), 詩 (word + JI = poetry/SHI).',
    vocabulary: [
      { word: '時計', kana: 'とけい', romaji: 'tokei', meaning: 'Clock / Watch' },
      { word: '時代', kana: 'じだい', romaji: 'jidai', meaning: 'Era / Age' },
      { word: '同時', kana: 'どうじ', romaji: 'douji', meaning: 'Simultaneous' },
    ]
  },
  {
    id: 'rx_hold_possess',
    resultKanji: '持',
    english: 'Hold / Carry / Possess',
    jlpt: 'N5',
    strokeCount: 9,
    onyomi: ['JI'],
    kunyomi: ['mo.tsu'],
    theme: 'actions',
    formationType: 'keisei',
    components: [
      { radical: '扌', name: 'てへん (Hand)', meaning: 'Manual hand grip', position: 'hen', role: 'semantic' },
      { radical: '寺', name: 'てら (Temple/JI)', meaning: 'Sound cue "JI"', position: 'tsukuri', role: 'phonetic', soundCue: 'JI' },
    ],
    equation: '扌 (Hand) + 寺 (Temple/JI) ➔ 持 (Hold / JI)',
    synthesisStory: 'The hand radical 扌 conveys physical holding or grasping, while 寺 contributes the sound JI.',
    vocabulary: [
      { word: '気持ち', kana: 'きもち', romaji: 'kimochi', meaning: 'Feeling / Mood' },
      { word: '支持', kana: 'しじ', romaji: 'shiji', meaning: 'Support / Backing' },
      { word: '持続', kana: 'じぞく', romaji: 'jizoku', meaning: 'Continuation / Persistence' },
    ]
  },
  {
    id: 'rx_advance_road',
    resultKanji: '進',
    english: 'Advance / Move Forward / Progress',
    jlpt: 'N4',
    strokeCount: 11,
    onyomi: ['SHIN'],
    kunyomi: ['susu.mu', 'susu.meru'],
    theme: 'actions',
    formationType: 'kaii',
    components: [
      { radical: '辶', name: 'しんにょう (Road/Motion)', meaning: 'Journey / Striding movement', position: 'nyou', role: 'semantic' },
      { radical: '隹', name: 'ふるとり (Bird)', meaning: 'Bird that can only fly forward', position: 'tsukuri', role: 'semantic' },
    ],
    equation: '辶 (Road) + 隹 (Bird) ➔ 進 (Advance)',
    synthesisStory: 'A small bird (隹) is biologically incapable of flying backward; it always darts forward. When it embarks along a road (辶), it can only advance and make progress!',
    vocabulary: [
      { word: '進歩', kana: 'しんぽ', romaji: 'shinpo', meaning: 'Progress / Advancement' },
      { word: '進化', kana: 'しんか', romaji: 'shinka', meaning: 'Evolution' },
      { word: '前進', kana: 'ぜんしん', romaji: 'zenshin', meaning: 'Forward march' },
    ]
  },
  {
    id: 'rx_country_nation',
    resultKanji: '国',
    english: 'Country / Nation',
    jlpt: 'N5',
    strokeCount: 8,
    onyomi: ['KOKU'],
    kunyomi: ['kuni'],
    theme: 'structures',
    formationType: 'kaii',
    components: [
      { radical: '囗', name: 'くにがまえ (Outer Enclosure)', meaning: 'Border fortress wall', position: 'kamae', role: 'semantic' },
      { radical: '玉', name: 'たま (Jade/Jewel)', meaning: 'Precious imperial treasure', position: 'center', role: 'semantic' },
    ],
    equation: '囗 (Border Wall) + 玉 (Jade Jewel) ➔ 国 (Country)',
    synthesisStory: 'A great nation is formed when the sovereign treasure and people (玉) are securely safeguarded inside high, defensive perimeter border walls (囗).',
    vocabulary: [
      { word: '外国', kana: 'がいこく', romaji: 'gaikoku', meaning: 'Foreign country' },
      { word: '国民', kana: 'こくみん', romaji: 'kokumin', meaning: 'Citizens / National population' },
      { word: '国際', kana: 'こくさい', romaji: 'kokusai', meaning: 'International' },
    ]
  },
  {
    id: 'rx_picture_drawing',
    resultKanji: '絵',
    english: 'Picture / Painting / Drawing',
    jlpt: 'N4',
    strokeCount: 12,
    onyomi: ['KAI', 'E'],
    kunyomi: [],
    theme: 'structures',
    formationType: 'kaii',
    components: [
      { radical: '糸', name: 'いとへん (Silk Thread)', meaning: 'Colored embroidery thread', position: 'hen', role: 'semantic' },
      { radical: '会', name: 'かい (Assemble)', meaning: 'Meeting / Harmonizing colors', position: 'tsukuri', role: 'semantic' },
    ],
    equation: '糸 (Silk Threads) + 会 (Assemble) ➔ 絵 (Painting / Tapestry)',
    synthesisStory: 'Ancient pictures were tapestries created by bringing together (会) thousands of vividly dyed silk threads (糸) into a harmonious visual image.',
    vocabulary: [
      { word: '絵画', kana: 'かいが', romaji: 'kaiga', meaning: 'Painting / Fine art' },
      { word: '絵本', kana: 'えほん', romaji: 'ehon', meaning: 'Picture book' },
      { word: '浮世絵', kana: 'うきよえ', romaji: 'ukiyoe', meaning: 'Ukiyo-e woodblock print' },
    ]
  },
  {
    id: 'rx_language_words',
    resultKanji: '語',
    english: 'Language / Speech / Word',
    jlpt: 'N5',
    strokeCount: 14,
    onyomi: ['GO'],
    kunyomi: ['kata.ru', 'kata.rau'],
    theme: 'human',
    formationType: 'keisei',
    components: [
      { radical: '言', name: 'ごんべん (Words)', meaning: 'Speech / Utterance', position: 'hen', role: 'semantic' },
      { radical: '吾', name: 'われ (Self/GO)', meaning: 'I/My thoughts & sound cue "GO"', position: 'tsukuri', role: 'phonetic', soundCue: 'GO' },
    ],
    equation: '言 (Words) + 吾 (Self/My thoughts) ➔ 語 (Language / GO)',
    synthesisStory: 'Words (言) used to give voice to one’s inner self (吾 = 五 five + 口 mouth) compose human language. The component 吾 also provides the exact sound cue GO!',
    vocabulary: [
      { word: '日本語', kana: 'にほんご', romaji: 'nihongo', meaning: 'Japanese language' },
      { word: '単語', kana: 'たんご', romaji: 'tango', meaning: 'Vocabulary word' },
      { word: '物語', kana: 'ものがたり', romaji: 'monogatari', meaning: 'Story / Tale' },
    ]
  },
  {
    id: 'rx_flame_blaze',
    resultKanji: '炎',
    english: 'Flame / Blaze / Inflammation',
    jlpt: 'N2',
    strokeCount: 8,
    onyomi: ['EN'],
    kunyomi: ['honoo'],
    theme: 'nature',
    formationType: 'kaii',
    components: [
      { radical: '火', name: 'ひ (Fire)', meaning: 'Top leaping fire', position: 'kanmuri', role: 'semantic' },
      { radical: '火', name: 'ひ (Fire)', meaning: 'Bottom burning fire', position: 'ashi', role: 'semantic' },
    ],
    equation: '火 (Fire) + 火 (Fire) ➔ 炎 (Roaring Flame)',
    synthesisStory: 'One fire stacked directly on top of another fire creates an intense, roaring inferno: a blazing flame.',
    vocabulary: [
      { word: '炎症', kana: 'えんしょう', romaji: 'enshou', meaning: 'Inflammation' },
      { word: '炎上', kana: 'えんじょう', romaji: 'enjou', meaning: 'Going up in flames / Viral outrage' },
    ]
  },
  {
    id: 'rx_listen_hear',
    resultKanji: '聞',
    english: 'Listen / Hear / Inquire',
    jlpt: 'N5',
    strokeCount: 14,
    onyomi: ['BUN', 'MON'],
    kunyomi: ['ki.ku', 'ki.koeru'],
    theme: 'human',
    formationType: 'kaii',
    components: [
      { radical: '門', name: 'もん (Gate)', meaning: 'Courtyard gate', position: 'kamae', role: 'structural' },
      { radical: '耳', name: 'みみ (Ear)', meaning: 'Listening ear', position: 'center', role: 'semantic' },
    ],
    equation: '門 (Gate) + 耳 (Ear) ➔ 聞 (Listen / Hear)',
    synthesisStory: 'Pressing your ear (耳) closely against the closed gate (門) of a manor to eavesdrop on the news and sounds from within.',
    vocabulary: [
      { word: '新聞', kana: 'しんぶん', romaji: 'shinbun', meaning: 'Newspaper' },
      { word: '聞き手', kana: 'ききて', romaji: 'kikite', meaning: 'Listener / Audience' },
    ]
  },
  {
    id: 'rx_peace_tranquility',
    resultKanji: '安',
    english: 'Peaceful / Cheap / Safe / Content',
    jlpt: 'N5',
    strokeCount: 6,
    onyomi: ['AN'],
    kunyomi: ['yasu.i'],
    theme: 'structures',
    formationType: 'kaii',
    components: [
      { radical: '宀', name: 'うかんむり (Roof)', meaning: 'Safe shelter / Roof', position: 'kanmuri', role: 'semantic' },
      { radical: '女', name: 'おんな (Woman)', meaning: 'Serene woman', position: 'ashi', role: 'semantic' },
    ],
    equation: '宀 (Roof) + 女 (Woman) ➔ 安 (Peace / Tranquil Safety)',
    synthesisStory: 'A woman (女) resting calmly and safely under the protective roof (宀) of her home symbolizes peace, safety, and tranquility.',
    vocabulary: [
      { word: '安心', kana: 'あんしん', romaji: 'anshin', meaning: 'Peace of mind / Relief' },
      { word: '安全', kana: 'あんぜん', romaji: 'anzen', meaning: 'Safety / Security' },
      { word: '安定', kana: 'あんてい', romaji: 'antei', meaning: 'Stability' },
    ]
  }
];
