import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import { getRealExampleSentences, buildDynamicCombinedSentence, ExampleSentenceItem } from '@/shared/lib/sentence-engine';
import { getDatabaseFilePath } from '@/shared/lib/database-path';

interface RawWordItem {
  id: string;
  word: string;
  reading: string;
  romaji: string;
  meanings: string[];
  partOfSpeech: string;
  jlpt: string;
  commonRank?: number;
  exampleSentences?: Array<{
    japanese: string;
    reading?: string;
    furigana?: string;
    romaji?: string;
    english: string;
    literalBreakdown?: string;
    contextNote?: string;
  }>;
  categoryTitle?: string;
}

// In-memory cached dataset to ensure instantaneous response times
let cachedAllWords: RawWordItem[] | null = null;
let categorizedCache: {
  nouns: RawWordItem[];
  actions: RawWordItem[];
  adjectives: RawWordItem[];
  expressions: RawWordItem[];
} | null = null;

function loadDatabase(): { all: RawWordItem[]; categorized: typeof categorizedCache } {
  if (cachedAllWords && categorizedCache) {
    return { all: cachedAllWords, categorized: categorizedCache };
  }

  // Ultra-lightweight fast path: load pre-categorized catalog (1.69 MB vs 65 MB)
  const catalogPath = getDatabaseFilePath('words-catalog.json');
  const fastPath = getDatabaseFilePath('words-categorized.json');
  const pathCandidate = fs.existsSync(catalogPath) ? catalogPath : fastPath;
  if (fs.existsSync(pathCandidate)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(pathCandidate, 'utf-8'));
      const nouns = parsed.nouns || [];
      const actions = parsed.actions || [];
      const adjectives = parsed.adjectives || [];
      const expressions = parsed.expressions || [];
      const all = [...nouns, ...actions, ...adjectives, ...expressions];
      cachedAllWords = all;
      categorizedCache = { nouns, actions, adjectives, expressions };
      return { all, categorized: categorizedCache };
    } catch (e) {
      console.error('Failed reading words-catalog.json, falling back', e);
    }
  }

  const filePath = getDatabaseFilePath('vocabulary-all.json');
  if (!fs.existsSync(filePath)) {
    return { all: [], categorized: { nouns: [], actions: [], adjectives: [], expressions: [] } };
  }

  try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    const items: RawWordItem[] = JSON.parse(raw);

    const nouns: RawWordItem[] = [];
    const actions: RawWordItem[] = [];
    const adjectives: RawWordItem[] = [];
    const expressions: RawWordItem[] = [];

    for (const item of items) {
      const pos = (item.partOfSpeech || '').toLowerCase();
      if (pos.startsWith('n') && !pos.startsWith('num')) {
        nouns.push(item);
      } else if (pos.startsWith('v')) {
        actions.push(item);
      } else if (pos.startsWith('adj')) {
        adjectives.push(item);
      } else {
        expressions.push(item);
      }
    }

    cachedAllWords = items;
    categorizedCache = { nouns, actions, adjectives, expressions };
    return { all: items, categorized: categorizedCache };
  } catch (err) {
    console.error('Error loading vocabulary database:', err);
    return { all: [], categorized: { nouns: [], actions: [], adjectives: [], expressions: [] } };
  }
}

// =========================================================================
// 1. Curated collocations for action verbs (動詞)
// 100% bespoke, tailored example sentences matching real Japanese usage
// =========================================================================
const VERB_NOUN_COLLOCATIONS: Record<string, {
  noun: { word: string; reading: string; romaji: string; english: string; jlpt: string };
  particle: { symbol: string; romaji: string; role: string };
  altNouns: Array<{ word: string; reading: string; romaji: string; english: string }>;
  naturalSentence: { japanese: string; reading: string; romaji: string; english: string };
}> = {
  '食べる': {
    noun: { word: 'ご飯', reading: 'ごはん', romaji: 'gohan', english: 'meal / rice', jlpt: 'N5' },
    particle: { symbol: 'を', romaji: 'o', role: 'direct object' },
    altNouns: [
      { word: 'パン', reading: 'パン', romaji: 'pan', english: 'bread' },
      { word: '魚', reading: 'さかな', romaji: 'sakana', english: 'fish' },
      { word: '果物', reading: 'くだもの', romaji: 'kudamono', english: 'fruit' },
      { word: '料理', reading: 'りょうり', romaji: 'ryouri', english: 'cuisine' }
    ],
    naturalSentence: {
      japanese: '毎朝七時に起きて、家族と一緒に美味しい朝ご飯を食べます。',
      reading: 'まいあさ しちじ に おきて、かぞく と いっしょ に おいしい あさごはん を たべます。',
      romaji: 'Maiasa shichiji ni okite, kazoku to issho ni oishii asagohan o tabemasu.',
      english: 'I wake up at 7:00 every morning and eat a delicious breakfast together with my family.'
    }
  },
  '飲む': {
    noun: { word: '水', reading: 'みず', romaji: 'mizu', english: 'water', jlpt: 'N5' },
    particle: { symbol: 'を', romaji: 'o', role: 'direct object' },
    altNouns: [
      { word: 'お茶', reading: 'おちゃ', romaji: 'ocha', english: 'green tea' },
      { word: 'コーヒー', reading: 'コーヒー', romaji: 'koohii', english: 'coffee' },
      { word: '薬', reading: 'くすり', romaji: 'kusuri', english: 'medicine' },
      { word: '牛乳', reading: 'ぎゅうにゅう', romaji: 'gyuunyuu', english: 'milk' }
    ],
    naturalSentence: {
      japanese: '健康のために、毎朝起きたらコップ一杯の新鮮な水を飲みます。',
      reading: 'けんこう の ため に、まいあさ おきたら コップ いっぱい の しんせんな みず を のみます。',
      romaji: 'Kenkou no tame ni, maiasa okitara koppu ippai no shinsenna mizu o nomimasu.',
      english: 'For my health, I drink a fresh glass of water every morning upon waking up.'
    }
  },
  '読む': {
    noun: { word: '本', reading: 'ほん', romaji: 'hon', english: 'book', jlpt: 'N5' },
    particle: { symbol: 'を', romaji: 'o', role: 'direct object' },
    altNouns: [
      { word: '新聞', reading: 'しんぶん', romaji: 'shinbun', english: 'newspaper' },
      { word: '雑誌', reading: 'ざっし', romaji: 'zasshi', english: 'magazine' },
      { word: '手紙', reading: 'てがみ', romaji: 'tegami', english: 'letter' },
      { word: '小説', reading: 'しょうせつ', romaji: 'shousetsu', english: 'novel' }
    ],
    naturalSentence: {
      japanese: '静かな図書館で、興味深い日本語の本を読みました。',
      reading: 'しずかな としょかん で、きょうみぶかい にほんご の ほん を よみました。',
      romaji: 'Shizukana toshokan de, kyoumibukai nihongo no hon o yomimashita.',
      english: 'In the quiet library, I read an interesting Japanese book.'
    }
  },
  '書く': {
    noun: { word: '手紙', reading: 'てがみ', romaji: 'tegami', english: 'letter', jlpt: 'N5' },
    particle: { symbol: 'を', romaji: 'o', role: 'direct object' },
    altNouns: [
      { word: '日記', reading: 'にっき', romaji: 'nikki', english: 'diary' },
      { word: 'レポート', reading: 'レポート', romaji: 'repooto', english: 'report' },
      { word: '名前', reading: 'なまえ', romaji: 'namae', english: 'name' }
    ],
    naturalSentence: {
      japanese: 'お世話になった先生に、感謝の気持ちを込めて手紙を書きました。',
      reading: 'おせわ に なった せんせい に、かんしゃ の きもち を こめて てがみ を かきました。',
      romaji: 'Osewa ni natta sensei ni, kansha no kimochi o komete tegami o kakimashita.',
      english: 'I wrote a heartfelt letter of gratitude to the teacher who took care of me.'
    }
  },
  '乗る': {
    noun: { word: '電車', reading: 'でんしゃ', romaji: 'densha', english: 'train', jlpt: 'N5' },
    particle: { symbol: 'に', romaji: 'ni', role: 'vehicle destination' },
    altNouns: [
      { word: 'バス', reading: 'バス', romaji: 'basu', english: 'bus' },
      { word: '自転車', reading: 'じてんしゃ', romaji: 'jitensha', english: 'bicycle' },
      { word: '飛行機', reading: 'ひこうき', romaji: 'hikouki', english: 'airplane' }
    ],
    naturalSentence: {
      japanese: '毎朝八時に駅に行って、満員電車に乗ります。',
      reading: 'まいあさ はちじ に えき に いって、まんいん でんしゃ に のります。',
      romaji: 'Maiasa hachiji ni eki ni itte, man\'in densha ni norimasu.',
      english: 'Every morning at 8:00 I go to the station and board the crowded train.'
    }
  },
  '降りる': {
    noun: { word: '電車', reading: 'でんしゃ', romaji: 'densha', english: 'train', jlpt: 'N5' },
    particle: { symbol: 'を', romaji: 'o', role: 'point of departure' },
    altNouns: [
      { word: 'バス', reading: 'バス', romaji: 'basu', english: 'bus' },
      { word: 'タクシー', reading: 'タクシー', romaji: 'takushii', english: 'taxi' }
    ],
    naturalSentence: {
      japanese: '目的地に着いたので、忘れ物がないように気をつけて電車を降ります。',
      reading: 'もくてきち に ついた ので、わすれもの が ない ように きをつけて でんしゃ を おります。',
      romaji: 'Mokuteikichi ni tsuita node, wasuremono ga nai youni kiwotsukete densha o orimasu.',
      english: 'Having arrived at my destination, I carefully get off the train so as not to leave anything behind.'
    }
  },
  '行く': {
    noun: { word: '学校', reading: 'がっこう', romaji: 'gakkou', english: 'school', jlpt: 'N5' },
    particle: { symbol: 'に', romaji: 'ni', role: 'destination' },
    altNouns: [
      { word: '会社', reading: 'かいしゃ', romaji: 'kaisha', english: 'office / company' },
      { word: '駅', reading: 'えき', romaji: 'eki', english: 'station' },
      { word: '日本', reading: 'にほん', romaji: 'nihon', english: 'Japan' }
    ],
    naturalSentence: {
      japanese: '朝早く家を出て、友達と一緒に学校に行きます。',
      reading: 'あさ はやく いえ を でて、ともだち と いっしょ に がっこう に いきます。',
      romaji: 'Asa hayaku ie o dete, tomodachi to issho ni gakkou ni ikimasu.',
      english: 'I leave home early in the morning and go to school together with a friend.'
    }
  },
  '来る': {
    noun: { word: '日本', reading: 'にほん', romaji: 'nihon', english: 'Japan', jlpt: 'N5' },
    particle: { symbol: 'に', romaji: 'ni', role: 'destination' },
    altNouns: [
      { word: '学校', reading: 'がっこう', romaji: 'gakkou', english: 'school' },
      { word: '我が家', reading: 'わがや', romaji: 'wagaya', english: 'my home' }
    ],
    naturalSentence: {
      japanese: '日本語と日本の文化を学ぶために、去年日本に来ました。',
      reading: 'にほんご と にほん の ぶんか を まなぶ ため に、きょねん にほん に きました。',
      romaji: 'Nihongo to nihon no bunka o manabu tame ni, kyonen nihon ni kimashita.',
      english: 'I came to Japan last year to study the Japanese language and culture.'
    }
  },
  '帰る': {
    noun: { word: '家', reading: 'いえ', romaji: 'ie', english: 'home / house', jlpt: 'N5' },
    particle: { symbol: 'に', romaji: 'ni', role: 'destination' },
    altNouns: [
      { word: '国', reading: 'くに', romaji: 'kuni', english: 'home country' },
      { word: '故郷', reading: 'ふるさと', romaji: 'furusato', english: 'hometown' }
    ],
    naturalSentence: {
      japanese: '仕事が終わったら、寄り道をしないでまっすぐ家に帰ります。',
      reading: 'しごと が おわったら、よりみち を しないで まっすぐ いえ に かえります。',
      romaji: 'Shigoto ga owattara, yorimichi o shinaide massugu ie ni kaerimasu.',
      english: 'When work finishes, I go straight home without making any detours.'
    }
  },
  '会う': {
    noun: { word: '友達', reading: 'ともだち', romaji: 'tomodachi', english: 'friend', jlpt: 'N5' },
    particle: { symbol: 'に', romaji: 'ni', role: 'person targeted' },
    altNouns: [
      { word: '先生', reading: 'せんせい', romaji: 'sensei', english: 'teacher' },
      { word: '家族', reading: 'かぞく', romaji: 'kazoku', english: 'family' }
    ],
    naturalSentence: {
      japanese: '今度の週末、駅前の喫茶店で久しぶりに友達に会います。',
      reading: 'こんど の しゅうまつ、えきまえ の きっさてん で ひさしぶり に ともだち に あいます。',
      romaji: 'Kondo no shuumatsu, ekimae no kissaten de hisashiburi ni tomodachi ni aimasu.',
      english: 'This weekend, I will meet a friend for the first time in a while at a cafe in front of the station.'
    }
  },
  '話す': {
    noun: { word: '日本語', reading: 'にほんご', romaji: 'nihongo', english: 'Japanese language', jlpt: 'N5' },
    particle: { symbol: 'を', romaji: 'o', role: 'language object' },
    altNouns: [
      { word: '英語', reading: 'えいご', romaji: 'eigo', english: 'English' },
      { word: '秘密', reading: 'ひみつ', romaji: 'himitsu', english: 'secret' }
    ],
    naturalSentence: {
      japanese: '日本人の友達と自然な日本語を上手に話せるようになりたいです。',
      reading: 'にほんじん の ともだち と しぜんな にほんご を じょうず に はなせる ように なりたい です。',
      romaji: 'Nihonjin no tomodachi to shizenna nihongo o jouzu ni hanaseru youni naritai desu.',
      english: 'I want to become able to speak natural Japanese fluently with my Japanese friends.'
    }
  },
  '聞く': {
    noun: { word: '音楽', reading: 'おんがく', romaji: 'ongaku', english: 'music', jlpt: 'N5' },
    particle: { symbol: 'を', romaji: 'o', role: 'direct object' },
    altNouns: [
      { word: 'ラジオ', reading: 'ラジオ', romaji: 'rajio', english: 'radio' },
      { word: '先生の話', reading: 'せんせいのはなし', romaji: 'sensei no hanashi', english: 'teacher\'s talk' }
    ],
    naturalSentence: {
      japanese: 'リラックスしたいときは、部屋で静かな音楽を聞きます。',
      reading: 'リラックス したい とき は、へや で しずかな おんがく を ききます。',
      romaji: 'Rirakkusu shitai toki wa, heya de shizukana ongaku o kikimasu.',
      english: 'When I want to relax, I listen to calm music in my room.'
    }
  },
  '見る': {
    noun: { word: '映画', reading: 'えいが', romaji: 'eiga', english: 'movie', jlpt: 'N5' },
    particle: { symbol: 'を', romaji: 'o', role: 'direct object' },
    altNouns: [
      { word: 'テレビ', reading: 'テレビ', romaji: 'terebi', english: 'TV' },
      { word: '景色', reading: 'けしき', romaji: 'keshiki', english: 'scenery' },
      { word: '写真', reading: 'しゃしん', romaji: 'shashin', english: 'photo' }
    ],
    naturalSentence: {
      japanese: '休みの日の夜に、映画館で迫力のある映画を見ました。',
      reading: 'やすみ の ひ の よる に、えいがかん で はくりょく の ある えいが を みました。',
      romaji: 'Yasumi no hi no yoru ni, eigakan de hakuryoku no aru eiga o mimashita.',
      english: 'On the night of my day off, I watched a powerful movie at the theater.'
    }
  },
  '買う': {
    noun: { word: '本', reading: 'ほん', romaji: 'hon', english: 'book', jlpt: 'N5' },
    particle: { symbol: 'を', romaji: 'o', role: 'direct object' },
    altNouns: [
      { word: '服', reading: 'ふく', romaji: 'fuku', english: 'clothes' },
      { word: 'パン', reading: 'パン', romaji: 'pan', english: 'bread' },
      { word: 'お土産', reading: 'おみやげ', romaji: 'omiyage', english: 'souvenir' }
    ],
    naturalSentence: {
      japanese: '駅前の本屋に行って、欲しかった日本語の本を買いました。',
      reading: 'えきまえ の ほんや に いって、ほしかった にほんご の ほん を かいました。',
      romaji: 'Ekimae no honya ni itte, hoshikatta nihongo no hon o kaimashita.',
      english: 'I went to the bookstore in front of the station and bought the Japanese book I wanted.'
    }
  },
  '使う': {
    noun: { word: '洗濯機', reading: 'せんたくき', romaji: 'sentakuki', english: 'washing machine', jlpt: 'N5' },
    particle: { symbol: 'を', romaji: 'o', role: 'direct object' },
    altNouns: [
      { word: 'パソコン', reading: 'パソコン', romaji: 'pasokon', english: 'computer' },
      { word: 'スマホ', reading: 'スマホ', romaji: 'sumaho', english: 'smartphone' },
      { word: '箸', reading: 'はし', romaji: 'hashi', english: 'chopsticks' },
      { word: '包丁', reading: 'ほうちょう', romaji: 'houchou', english: 'kitchen knife' }
    ],
    naturalSentence: {
      japanese: 'たまった洗濯物をきれいに洗い上げるため、全自動洗濯機を使いました。',
      reading: 'たまった せんたくもの を きれい に あらいあげる ため、ぜんじどう せんたくき を つかいました。',
      romaji: 'Tamatta sentakumono o kirei ni araiageru tame, zenjidou sentakuki o tsukaimashita.',
      english: 'To cleanly wash the piled-up laundry, I used the fully automatic washing machine.'
    }
  },
  '勉強する': {
    noun: { word: '日本語', reading: 'にほんご', romaji: 'nihongo', english: 'Japanese language', jlpt: 'N5' },
    particle: { symbol: 'を', romaji: 'o', role: 'subject matter' },
    altNouns: [
      { word: '漢字', reading: 'かんじ', romaji: 'kanji', english: 'kanji' },
      { word: '文法', reading: 'ぶんぽう', romaji: 'bunpou', english: 'grammar' },
      { word: '英語', reading: 'えいご', romaji: 'eigo', english: 'English' }
    ],
    naturalSentence: {
      japanese: 'JLPT合格を目指して、毎日一生懸命日本語を勉強しています。',
      reading: 'JLPT ごうかく を めざして、まいにち いっしょうけんめい にほんご を べんきょう して います。',
      romaji: 'JLPT goukaku o mezashite, mainichi isshoukenmei nihongo o benkyou shite imasu.',
      english: 'Aiming to pass the JLPT, I am studying Japanese hard every day.'
    }
  },
  '着る': {
    noun: { word: '服', reading: 'ふく', romaji: 'fuku', english: 'clothes', jlpt: 'N5' },
    particle: { symbol: 'を', romaji: 'o', role: 'clothing direct object' },
    altNouns: [
      { word: 'シャツ', reading: 'シャツ', romaji: 'shatsu', english: 'shirt' },
      { word: 'コート', reading: 'コート', romaji: 'kooto', english: 'coat' },
      { word: 'セーター', reading: 'セーター', romaji: 'seetaa', english: 'sweater' }
    ],
    naturalSentence: {
      japanese: '季節の変わり目で肌寒くなってきたので、暖かくて着心地の良い服を着ました。',
      reading: 'きせつ の かわりめ で はだざむく なって きた ので、あたたかくて きごこち の よい ふく を きました。',
      romaji: 'Kisetsu no kawarime de hadazamuku natte kita node, atatakakute kigokochi no yoi fuku o kimashita.',
      english: 'Because the change of season brought a chill in the air, I wore warm and comfortable clothes.'
    }
  },
  '履く': {
    noun: { word: '靴', reading: 'くつ', romaji: 'kutsu', english: 'shoes', jlpt: 'N5' },
    particle: { symbol: 'を', romaji: 'o', role: 'lower wear direct object' },
    altNouns: [
      { word: '靴下', reading: 'くつした', romaji: 'kutsushita', english: 'socks' },
      { word: 'ズボン', reading: 'ズボン', romaji: 'zubon', english: 'pants / trousers' },
      { word: 'スニーカー', reading: 'スニーカー', romaji: 'suniikaa', english: 'sneakers' }
    ],
    naturalSentence: {
      japanese: '早朝のウォーキングを楽しむため、履き慣れたクッション性の高いスニーカーを履きました。',
      reading: 'そうちょう の ウォーキング を たのしむ ため、はきなれた クッションせい の たかい スニーカー を はきました。',
      romaji: 'Souchou no wookingu o tanoshimu tame, hakinareta kusshonsei no takai suniikaa o hakimashita.',
      english: 'To enjoy an early-morning walk, I put on well-broken-in, cushioned sneakers.'
    }
  },
  '洗う': {
    noun: { word: '手', reading: 'て', romaji: 'te', english: 'hands', jlpt: 'N5' },
    particle: { symbol: 'を', romaji: 'o', role: 'direct object' },
    altNouns: [
      { word: '皿', reading: 'さら', romaji: 'sara', english: 'dishes' },
      { word: '服', reading: 'ふく', romaji: 'fuku', english: 'clothes' },
      { word: '顔', reading: 'かお', romaji: 'kao', english: 'face' }
    ],
    naturalSentence: {
      japanese: '外出から戻った直後や食事の前には、石鹸をしっかり泡立てて両手を丁寧に洗います。',
      reading: 'がいしゅつ から もどった ちょくご や しょくじ の まえ に は、せっけん を しっかり あわだてて りょうて を ていねい に あらいます。',
      romaji: 'Gaishutsu kara modotta chokugo ya shokuji no mae ni wa, sekken o shikkari awadatete ryoute o teinei ni araimasu.',
      english: 'Immediately after returning from outside and before meals, I lather soap thoroughly and wash both hands carefully.'
    }
  },
  '掃除する': {
    noun: { word: '部屋', reading: 'へや', romaji: 'heya', english: 'room', jlpt: 'N5' },
    particle: { symbol: 'を', romaji: 'o', role: 'direct object' },
    altNouns: [
      { word: '家', reading: 'いえ', romaji: 'ie', english: 'house' },
      { word: '台所', reading: 'だいどころ', romaji: 'daidokoro', english: 'kitchen' },
      { word: '風呂', reading: 'ふろ', romaji: 'furo', english: 'bath' }
    ],
    naturalSentence: {
      japanese: '週末の朝に家族で協力しながら、掃除機をかけて部屋を隅々まできれいに掃除しました。',
      reading: 'しゅうまつ の あさ に かぞく で きょうりょく しながら、そうじき を かけて へや を すみずみ まで きれい に そうじ しました。',
      romaji: 'Shuumatsu no asa ni kazoku de kyouryoku shinagara, soujiki o kakete heya o sumizumi made kirei ni souji shimashita.',
      english: 'Cooperatively with my family on the weekend morning, I vacuumed and cleaned every corner of the room spotless.'
    }
  },
  '開ける': {
    noun: { word: '窓', reading: 'まど', romaji: 'mado', english: 'window', jlpt: 'N5' },
    particle: { symbol: 'を', romaji: 'o', role: 'direct object' },
    altNouns: [
      { word: 'ドア', reading: 'ドア', romaji: 'doa', english: 'door' },
      { word: '本', reading: 'ほん', romaji: 'hon', english: 'book' },
      { word: '箱', reading: 'はこ', romaji: 'hako', english: 'box' }
    ],
    naturalSentence: {
      japanese: '部屋の空気をすっきりと入れ替えるため、ベランダに面した大きな窓を開けました。',
      reading: 'へや の くうき を すっきり と いれかえる ため、ベランダ に めんした おおきな まど を あけました。',
      romaji: 'Heya no kuuki o sukkiri to irekaeru tame, beranda ni menshita ookina mado o akemashita.',
      english: 'To refresh the air in the room completely, I opened the large window facing the balcony.'
    }
  },
  '閉める': {
    noun: { word: 'ドア', reading: 'ドア', romaji: 'doa', english: 'door', jlpt: 'N5' },
    particle: { symbol: 'を', romaji: 'o', role: 'direct object' },
    altNouns: [
      { word: '窓', reading: 'まど', romaji: 'mado', english: 'window' },
      { word: 'カーテン', reading: 'カーテン', romaji: 'kaaten', english: 'curtain' }
    ],
    naturalSentence: {
      japanese: '冷房の涼しい風が逃げないように、部屋を出るときはドアを静かに閉めました。',
      reading: 'れいぼう の すずしい かぜ が にげない ように、へや を でる とき は ドア を しずか に しめました。',
      romaji: 'Reibou no suzushii kaze ga nigenai youni, heya o deru toki wa doa o shizuka ni shimemashita.',
      english: 'So that cool air-conditioned breeze would not escape, I closed the door quietly upon leaving the room.'
    }
  },
  '運転する': {
    noun: { word: '車', reading: 'くるま', romaji: 'kuruma', english: 'car', jlpt: 'N5' },
    particle: { symbol: 'を', romaji: 'o', role: 'direct object' },
    altNouns: [
      { word: 'バス', reading: 'バス', romaji: 'basu', english: 'bus' },
      { word: 'タクシー', reading: 'タクシー', romaji: 'takushii', english: 'taxi' }
    ],
    naturalSentence: {
      japanese: '週末のドライブ旅行を楽しむため、周囲の安全をしっかり確認しながら車を慎重に運転しました。',
      reading: 'しゅうまつ の ドライブ りょこう を たのしむ ため、しゅうい の あんぜん を しっかり かくにん しながら くるま を しんちょう に うんてん しました。',
      romaji: 'Shuumatsu no doraibu ryokou o tanoshimu tame, shuui no anzen o shikkari kakunin shinagara kuruma o shinchou ni unten shimashita.',
      english: 'To enjoy a weekend road trip, I drove the car cautiously while carefully checking surrounding safety.'
    }
  },
  '待つ': {
    noun: { word: '電車', reading: 'でんしゃ', romaji: 'densha', english: 'train', jlpt: 'N5' },
    particle: { symbol: 'を', romaji: 'o', role: 'object of waiting' },
    altNouns: [
      { word: '友達', reading: 'ともだち', romaji: 'tomodachi', english: 'friend' },
      { word: 'バス', reading: 'バス', romaji: 'basu', english: 'bus' }
    ],
    naturalSentence: {
      japanese: '冷え込む朝のホームに立ち、時間通りに来る次の快速電車を静かに待ちました。',
      reading: 'ひえこむ あさ の ホーム に たち、じかんどおり に くる つぎ の かいそく でんしゃ を しずか に まちました。',
      romaji: 'Hiekomu asa no hoomu ni tachi, jikandoori ni kuru tsugi no kaisoku densha o shizuka ni machimashita.',
      english: 'Standing on the chilly morning platform, I quietly waited for the next rapid train arriving on time.'
    }
  },
  '作る': {
    noun: { word: '料理', reading: 'りょうり', romaji: 'ryouri', english: 'cooking / dish', jlpt: 'N5' },
    particle: { symbol: 'を', romaji: 'o', role: 'direct object' },
    altNouns: [
      { word: 'ご飯', reading: 'ごはん', romaji: 'gohan', english: 'meal' },
      { word: 'ケーキ', reading: 'ケーキ', romaji: 'keeki', english: 'cake' }
    ],
    naturalSentence: {
      japanese: '旬の新鮮な野菜をたっぷり使って、家族のために体に優しい温かい料理を作りました。',
      reading: 'しゅん の しんせんな やさい を たっぷり つかって、かぞく の ため に からだ に やさしい あたたかい りょうり を つくりました。',
      romaji: 'Shun no shinsenna yasai o tappuri tsukatte, kazoku no tame ni karada ni yasashii atatakai ryouri o tsukurimashita.',
      english: 'Using plenty of fresh seasonal vegetables, I cooked a gentle, warm dish for my family.'
    }
  },
  '撮る': {
    noun: { word: '写真', reading: 'しゃしん', romaji: 'shashin', english: 'photograph', jlpt: 'N5' },
    particle: { symbol: 'を', romaji: 'o', role: 'direct object' },
    altNouns: [
      { word: '記念写真', reading: 'きねんしゃしん', romaji: 'kinenshashin', english: 'commemorative photo' },
      { word: '動画', reading: 'どうが', romaji: 'douga', english: 'video' }
    ],
    naturalSentence: {
      japanese: '満開の桜が美しく咲き誇る公園で、家族みんなの笑顔をカメラで記念写真に撮りました。',
      reading: 'まんかい の さくら が うつくしく さきほこる こうえん で、かぞく みんな の えがお を カメラ で きねんしゃしん に とりました。',
      romaji: 'Mankai no sakura ga utsukushiku sakihokoru kouen de, kazoku minna no egao o kamera de kinenshashin ni torimashita.',
      english: 'In the park where cherry blossoms were in full bloom, I took commemorative photos of everyone\'s smiles with my camera.'
    }
  },
  '教える': {
    noun: { word: '日本語', reading: 'にほんご', romaji: 'nihongo', english: 'Japanese language', jlpt: 'N5' },
    particle: { symbol: 'を', romaji: 'o', role: 'subject matter' },
    altNouns: [
      { word: '英語', reading: 'えいご', romaji: 'eigo', english: 'English' },
      { word: '道', reading: 'みち', romaji: 'michi', english: 'directions' }
    ],
    naturalSentence: {
      japanese: '日本に興味を持つ留学生に、日常会話でよく使われる自然な日本語を優しく教えました。',
      reading: 'にほん に きょうみ を もつ りゅうがくせい に、にちじょうかいわ で よく つかわれる しぜんな にほんご を やさしく おしえました。',
      romaji: 'Nihon ni kyoumi o motsu ryuugakusei ni, nichijoukaiwa de yoku tsukawareru shizenna nihongo o yasashiku oshiemashita.',
      english: 'To an international student interested in Japan, I gently taught natural Japanese frequently used in daily conversation.'
    }
  },
  '差す': {
    noun: { word: '傘', reading: 'かさ', romaji: 'kasa', english: 'umbrella', jlpt: 'N5' },
    particle: { symbol: 'を', romaji: 'o', role: 'direct object' },
    altNouns: [
      { word: '日傘', reading: 'ひがさ', romaji: 'higasa', english: 'parasol' }
    ],
    naturalSentence: {
      japanese: '急な夕立で激しい雨が降ってきたので、鞄から取り出した折りたたみ傘を差しました。',
      reading: 'きゅうな ゆうだち で はげしい あめ が ふって きた ので、かばん から とりだした おりたたみ がさ を さしました。',
      romaji: 'Kyuuna yuudachi de hageshii ame ga futte kita node, kaban kara toridashita oritatamigasa o sashimashita.',
      english: 'Because a sudden evening shower brought heavy rain, I opened and held up the folding umbrella from my bag.'
    }
  }
};

// =========================================================================
// 2. Curated collocations for adjectives (形容詞)
// Covers high-frequency -i and -na adjectives with vivid realistic sentences
// =========================================================================
const ADJECTIVE_NOUN_COLLOCATIONS: Record<string, {
  isNa: boolean;
  noun: { word: string; reading: string; romaji: string; english: string };
  altNouns: Array<{ word: string; reading: string; romaji: string; english: string }>;
  naturalSentence: { japanese: string; reading: string; romaji: string; english: string };
}> = {
  '美味しい': {
    isNa: false,
    noun: { word: 'ご飯', reading: 'ごはん', romaji: 'gohan', english: 'meal / rice' },
    altNouns: [
      { word: '料理', reading: 'りょうり', romaji: 'ryouri', english: 'cuisine' },
      { word: 'ラーメン', reading: 'ラーメン', romaji: 'raamen', english: 'ramen' },
      { word: '果物', reading: 'くだもの', romaji: 'kudamono', english: 'fruit' }
    ],
    naturalSentence: {
      japanese: '休みの日に家族と一緒に美味しいご飯を楽しく食べます。',
      reading: 'やすみ の ひ に かぞく と いっしょ に おいしい ごはん を たのしく たべます。',
      romaji: 'Yasumi no hi ni kazoku to issho ni oishii gohan o tanoshiku tabemasu.',
      english: 'On my days off, I enjoy eating delicious meals together with my family.'
    }
  },
  '新しい': {
    isNa: false,
    noun: { word: '車', reading: 'くるま', romaji: 'kuruma', english: 'car' },
    altNouns: [
      { word: '本', reading: 'ほん', romaji: 'hon', english: 'book' },
      { word: '服', reading: 'ふく', romaji: 'fuku', english: 'clothes' },
      { word: '靴', reading: 'くつ', romaji: 'kutsu', english: 'shoes' }
    ],
    naturalSentence: {
      japanese: '今度のドライブのために、安全性能の高い新しい車を買いました。',
      reading: 'こんど の ドライブ の ため に、あんぜん せいのう の たかい あたらしい くるま を かいました。',
      romaji: 'Kondo no doraibu no tame ni, anzen seinou no takai atarashii kuruma o kaimashita.',
      english: 'For our upcoming road trip, I bought a new car with high safety ratings.'
    }
  },
  '高い': {
    isNa: false,
    noun: { word: '山', reading: 'やま', romaji: 'yama', english: 'mountain' },
    altNouns: [
      { word: '建物', reading: 'たてもの', romaji: 'tatemono', english: 'building' },
      { word: '値段', reading: 'ねだん', romaji: 'nedan', english: 'price' }
    ],
    naturalSentence: {
      japanese: '窓の外には、白い雪をかぶった高い山が美しく見えます。',
      reading: 'まど の そと に は、しろい ゆき を かぶった たかい やま が うつくしく みえます。',
      romaji: 'Mado no soto ni wa, shiroi yuki o kabutta takai yama ga utsukushiku miemasu.',
      english: 'Outside the window, a tall mountain capped with white snow looks beautiful.'
    }
  },
  '安い': {
    isNa: false,
    noun: { word: 'スーパー', reading: 'スーパー', romaji: 'suupaa', english: 'supermarket' },
    altNouns: [
      { word: '切符', reading: 'きっぷ', romaji: 'kippu', english: 'ticket' },
      { word: '料理', reading: 'りょうり', romaji: 'ryouri', english: 'dish' }
    ],
    naturalSentence: {
      japanese: '駅の近くにある新鮮で値段の安いスーパーで、日用品をまとめ買いしました。',
      reading: 'えき の ちかく に ある しんせん で ねだん の やすい スーパー で、にちようひん を まとめがい しました。',
      romaji: 'Eki no chikaku ni aru shinsen de nedan no yasui suupaa de, nichiyouhin o matomegai shimashita.',
      english: 'At the supermarket near the station where items are fresh and prices are cheap, I bought daily goods in bulk.'
    }
  },
  '大きい': {
    isNa: false,
    noun: { word: '家', reading: 'いえ', romaji: 'ie', english: 'house' },
    altNouns: [
      { word: '声', reading: 'こえ', romaji: 'koe', english: 'voice' },
      { word: '木', reading: 'き', romaji: 'ki', english: 'tree' }
    ],
    naturalSentence: {
      japanese: '郊外の緑豊かな住宅地に、庭付きの広くて大きい家を建てました。',
      reading: 'こうがい の みどりゆたかな じゅうたくち に、にわつき の ひろくて おおきい いえ を たてました。',
      romaji: 'Kougai no midoriyutakana juutakuchi ni, niwatsuki no hirokute ookii ie o tatemashita.',
      english: 'In a lush suburban residential area, we built a spacious, large house with a garden.'
    }
  },
  '小さい': {
    isNa: false,
    noun: { word: '鳥', reading: 'とり', romaji: 'tori', english: 'bird' },
    altNouns: [
      { word: '魚', reading: 'さかな', romaji: 'sakana', english: 'fish' },
      { word: '部屋', reading: 'へや', romaji: 'heya', english: 'room' }
    ],
    naturalSentence: {
      japanese: 'ベランダの植木鉢のそばに、可愛らしい小さい鳥が止まって鳴いていました。',
      reading: 'ベランダ の うえきばち の そば に、かわいらしい ちいさい とり が とまって ないて いました。',
      romaji: 'Beranda no uekibachi no soba ni, kawairashii chiisai tori ga tomatte naite imashita.',
      english: 'Beside the potted plant on the veranda, a lovely small bird landed and was singing.'
    }
  },
  '早い': {
    isNa: false,
    noun: { word: '電車', reading: 'でんしゃ', romaji: 'densha', english: 'train' },
    altNouns: [
      { word: '返事', reading: 'へんじ', romaji: 'henji', english: 'reply' },
      { word: '出発', reading: 'しゅっぱつ', romaji: 'shuppatsu', english: 'departure' }
    ],
    naturalSentence: {
      japanese: '朝の混雑を避けるため、いつもより一本早い電車に乗って出勤しました。',
      reading: 'あさ の こんざつ を さける ため、いつも より いっぽん はやい でんしゃ に のって しゅっきん しました。',
      romaji: 'Asa no konzatsu o sakeru tame, itsumo yori ippon hayai densha ni notte shukkin shimashita.',
      english: 'To avoid morning rush-hour congestion, I took a train one departure earlier than usual to go to work.'
    }
  },
  '遅い': {
    isNa: false,
    noun: { word: '時間', reading: 'じかん', romaji: 'jikan', english: 'hour / time' },
    altNouns: [
      { word: 'バス', reading: 'バス', romaji: 'basu', english: 'bus' },
      { word: '帰宅', reading: 'きたく', romaji: 'kitaku', english: 'return home' }
    ],
    naturalSentence: {
      japanese: '残業が続いて夜遅い時間に帰宅したので、静かにお風呂に入ってすぐ寝ました。',
      reading: 'ざんぎょう が つづいて よる おそい じかん に きたく した ので、しずか に おふろ に はいって すぐ ねました。',
      romaji: 'Zangyou ga tsuzuite yoru osoi jikan ni kitaku shita node, shizuka ni ofuro ni haitte sugu nemashita.',
      english: 'Due to ongoing overtime, I arrived home at a late hour at night, so I took a quiet bath and went straight to sleep.'
    }
  },
  '暑い': {
    isNa: false,
    noun: { word: '夏', reading: 'なつ', romaji: 'natsu', english: 'summer' },
    altNouns: [
      { word: '日', reading: 'ひ', romaji: 'hi', english: 'day' },
      { word: '部屋', reading: 'へや', romaji: 'heya', english: 'room' }
    ],
    naturalSentence: {
      japanese: '日差しが照りつける暑い夏の日には、冷たい麦茶をこまめに飲むようにしています。',
      reading: 'ひざし が てりつける あつい なつ の ひ に は、つめたい むぎちゃ を こまめ に のむ ように して います。',
      romaji: 'Hizashi ga teritsukeru atsui natsu no hi ni wa, tsumetai mugicha o komame ni nomu youni shite imasu.',
      english: 'On hot summer days when the sun beats down, I make sure to drink chilled barley tea frequently.'
    }
  },
  '寒い': {
    isNa: false,
    noun: { word: '冬', reading: 'ふゆ', romaji: 'fuyu', english: 'winter' },
    altNouns: [
      { word: '朝', reading: 'あさ', romaji: 'asa', english: 'morning' },
      { word: '夜', reading: 'よる', romaji: 'yoru', english: 'night' }
    ],
    naturalSentence: {
      japanese: '厳しい木枯らしが吹きすさぶ寒い冬の夜は、温かいお鍋を囲むのが一番の楽しみです。',
      reading: 'きびしい こがらし が ふきすさぶ さむい ふゆ の よる は、あたたかい おなべ を かこむ の が いちばん の たのしみ です。',
      romaji: 'Kibishii kogarashi ga fukisusabu samui fuyu no yoru wa, atatakai onabe o kakomu no ga ichiban no tanoshimi desu.',
      english: 'On cold winter nights when freezing winds blow, gathering around a hot-pot meal is the greatest joy.'
    }
  },
  '熱い': {
    isNa: false,
    noun: { word: 'お茶', reading: 'おちゃ', romaji: 'ocha', english: 'tea' },
    altNouns: [
      { word: 'お湯', reading: 'おゆ', romaji: 'oyu', english: 'hot water' },
      { word: 'スープ', reading: 'スープ', romaji: 'suupu', english: 'soup' }
    ],
    naturalSentence: {
      japanese: '急須から淹れたばかりの熱いお茶をゆっくりすすって、ほっと一息つきました。',
      reading: 'きゅうす から いれた ばかり の あつい おちゃ を ゆっくり すすって、ほっと ひといき つきました。',
      romaji: 'Kyuusu kara ireta bakari no atsui ocha o yukkuri susutte, hotto hitoiki tsukimashita.',
      english: 'Sipping the piping hot tea freshly brewed from the teapot, I took a peaceful breath.'
    }
  },
  '冷たい': {
    isNa: false,
    noun: { word: '水', reading: 'みず', romaji: 'mizu', english: 'water' },
    altNouns: [
      { word: '風', reading: 'かぜ', romaji: 'kaze', english: 'wind' },
      { word: 'ジュース', reading: 'ジュース', romaji: 'juusu', english: 'juice' }
    ],
    naturalSentence: {
      japanese: '運動して汗をかいた後に飲む冷たい水は、体に染み渡る美味しさです。',
      reading: 'うんどう して あせ を かいた あと に のむ つめたい みず は、からだ に しみわたる おいしさ です。',
      romaji: 'Undou shite ase o kaita ato ni nomu tsumetai mizu wa, karada ni shimiwataru oishisa desu.',
      english: 'Chilled water drunk after working out and sweating permeates through the body with pure deliciousness.'
    }
  },
  '重い': {
    isNa: false,
    noun: { word: '荷物', reading: 'にもつ', romaji: 'nimotsu', english: 'luggage / package' },
    altNouns: [
      { word: '鞄', reading: 'かばん', romaji: 'kaban', english: 'bag' },
      { word: '扉', reading: 'とびら', romaji: 'tobira', english: 'door' }
    ],
    naturalSentence: {
      japanese: '旅行のお土産がたくさん入った重い荷物を、両手でしっかり抱えて運びました。',
      reading: 'りょこう の おみやげ が たくさん はいった おもい にもつ を、りょうて で しっかり かかえて はこびました。',
      romaji: 'Ryokou no omiyage ga takusan haitta omoi nimotsu o, ryoute de shikkari kakaete hakobimashita.',
      english: 'Holding the heavy luggage packed with travel souvenirs firmly with both hands, I carried it forward.'
    }
  },
  '軽い': {
    isNa: false,
    noun: { word: '傘', reading: 'かさ', romaji: 'kasa', english: 'umbrella' },
    altNouns: [
      { word: '靴', reading: 'くつ', romaji: 'kutsu', english: 'shoes' },
      { word: '鞄', reading: 'かばん', romaji: 'kaban', english: 'bag' }
    ],
    naturalSentence: {
      japanese: '毎日の通勤で持ち歩くため、アルミ製でとても軽い傘を鞄に入れておきました。',
      reading: 'まいにち の つうきん で もちあるく ため、アルミせい で とても かるい かさ を かばん に いれて おきました。',
      romaji: 'Mainichi no tsuukin de mochiaruku tame, arumisei de totemo karui kasa o kaban ni irete okimashita.',
      english: 'To carry on my daily commute, I kept an aluminum, extremely lightweight umbrella inside my bag.'
    }
  },
  '静か': {
    isNa: true,
    noun: { word: '部屋', reading: 'へや', romaji: 'heya', english: 'room' },
    altNouns: [
      { word: '図書館', reading: 'としょかん', romaji: 'toshokan', english: 'library' },
      { word: '町', reading: 'まち', romaji: 'machi', english: 'town' },
      { word: '夜', reading: 'よる', romaji: 'yoru', english: 'night' }
    ],
    naturalSentence: {
      japanese: '集中して日本語を勉強するために、静かな部屋に行きます。',
      reading: 'しゅうちゅう して にほんご を べんきょう する ため に、しずかな へや に いきます。',
      romaji: 'Shuuchuu shite nihongo o benkyou suru tame ni, shizukana heya ni ikimasu.',
      english: 'In order to concentrate on studying Japanese, I go to a quiet room.'
    }
  },
  'きれい': {
    isNa: true,
    noun: { word: '花', reading: 'はな', romaji: 'hana', english: 'flower' },
    altNouns: [
      { word: '景色', reading: 'けしき', romaji: 'keshiki', english: 'scenery' },
      { word: '部屋', reading: 'へや', romaji: 'heya', english: 'room' },
      { word: '海', reading: 'うみ', romaji: 'umi', english: 'sea' }
    ],
    naturalSentence: {
      japanese: '春の公園を散歩していると、きれいな花がたくさん咲いていました。',
      reading: 'はる の こうえん を さんぽ して いる と、きれいな はな が たくさん さいて いました。',
      romaji: 'Haru no kouen o sanpo shite iru to, kireina hana ga takusan saite imashita.',
      english: 'While walking in the spring park, many beautiful flowers were blooming.'
    }
  },
  '便利': {
    isNa: true,
    noun: { word: '道具', reading: 'どうぐ', romaji: 'dougu', english: 'tool / appliance' },
    altNouns: [
      { word: 'アプリ', reading: 'アプリ', romaji: 'apuri', english: 'app' },
      { word: '町', reading: 'まち', romaji: 'machi', english: 'town' }
    ],
    naturalSentence: {
      japanese: 'スマートフォンは現代の生活において、非常に便利な道具です。',
      reading: 'スマートフォン は げんだい の せいかつ において、ひじょう に べんりな どうぐ です。',
      romaji: 'Sumaatofon wa gendai no seikatsu ni oite, hijou ni benrina dougu desu.',
      english: 'Smartphones are extremely convenient tools in modern everyday life.'
    }
  },
  '親切': {
    isNa: true,
    noun: { word: '人', reading: 'ひと', romaji: 'hito', english: 'person' },
    altNouns: [
      { word: '先生', reading: 'せんせい', romaji: 'sensei', english: 'teacher' },
      { word: '店員', reading: 'てんいん', romaji: 'ten\'in', english: 'store clerk' }
    ],
    naturalSentence: {
      japanese: '駅で道に迷っていたとき、親切な人が丁寧に案内してくれました。',
      reading: 'えき で みち に まよって いた とき、しんせつな ひと が ていねい に あんない して くれました。',
      romaji: 'Eki de michi ni mayotte ita toki, shinsetsuna hito ga teinei ni annai shite kuremashita.',
      english: 'When I was lost at the station, a kind person politely guided me.'
    }
  },
  '有名': {
    isNa: true,
    noun: { word: '町', reading: 'まち', romaji: 'machi', english: 'town / city' },
    altNouns: [
      { word: '店', reading: 'みせ', romaji: 'mise', english: 'shop' },
      { word: '料理', reading: 'りょうり', romaji: 'ryouri', english: 'dish / cuisine' }
    ],
    naturalSentence: {
      japanese: '京都は古い寺院が多く、世界中から観光客が訪れる有名な町です。',
      reading: 'きょうと は ふるい じいん が おおく、せかいじゅう から かんこうきゃく が おとずれる ゆうめいな まち です。',
      romaji: 'Kyouto wa furui jiin ga ooku, sekaijuu kara kankoukyaku ga otozureru yuumeina machi desu.',
      english: 'Kyoto has many historic temples and is a famous city visited by tourists worldwide.'
    }
  },
  '明白': {
    isNa: true,
    noun: { word: '理由', reading: 'りゆう', romaji: 'riyuu', english: 'reason' },
    altNouns: [
      { word: '事実', reading: 'じじつ', romaji: 'jijitsu', english: 'fact' },
      { word: '証拠', reading: 'しょうこ', romaji: 'shouko', english: 'evidence' }
    ],
    naturalSentence: {
      japanese: 'この方針を選んだのには、誰の目にも明白な理由がありました。',
      reading: 'この ほうしん を えらんだ の に は、だれ の め に も めいはくな りゆう が ありました。',
      romaji: 'Kono houshin o eranda no ni wa, dare no me ni mo meihakuna riyuu ga arimashita.',
      english: 'There was an obvious reason clear to anyone why this approach was chosen.'
    }
  },
  'あべこべ': {
    isNa: false,
    noun: { word: '方向', reading: 'ほうこう', romaji: 'houkou', english: 'direction' },
    altNouns: [
      { word: '順序', reading: 'じゅんじょ', romaji: 'junjo', english: 'order / sequence' },
      { word: '組み合わせ', reading: 'くみあわせ', romaji: 'kumiawase', english: 'combination' }
    ],
    naturalSentence: {
      japanese: '急いで靴を履いたら、左右あべこべの方向になっていました。',
      reading: 'いそいで くつ を はいたら、さゆう あべこべ の ほうこう に なって いました。',
      romaji: 'Isoide kutsu o haitara, sayuu abekobe no houkou ni natte imashita.',
      english: 'When I hurriedly put on my shoes, left and right were in reverse directions.'
    }
  },
  '大切': {
    isNa: true,
    noun: { word: '友達', reading: 'ともだち', romaji: 'tomodachi', english: 'friend' },
    altNouns: [
      { word: '時間', reading: 'じかん', romaji: 'jikan', english: 'time' },
      { word: '家族', reading: 'かぞく', romaji: 'kazoku', english: 'family' }
    ],
    naturalSentence: {
      japanese: '辛いときにいつでも相談に乗って励ましてくれる、大切な友達と会いました。',
      reading: 'つらい とき に いつでも そうだん に のって はげまして くれる、たいせつな ともだち と あいました。',
      romaji: 'Tsurai toki ni itsudemo soudan ni notte hagemashite kureru, taisetsuna tomodachi to aimashita.',
      english: 'I met with my precious friend who is always there to consult with and encourage me through tough times.'
    }
  },
  '簡単': {
    isNa: true,
    noun: { word: '料理', reading: 'りょうり', romaji: 'ryouri', english: 'recipe / dish' },
    altNouns: [
      { word: '問題', reading: 'もんだい', romaji: 'mondai', english: 'question' },
      { word: '方法', reading: 'ほうほう', romaji: 'houhou', english: 'method' }
    ],
    naturalSentence: {
      japanese: '冷蔵庫にある余った食材を炒めるだけの、誰でも作れる簡単な料理を作りました。',
      reading: 'れいぞうこ に ある あまった しょくざい を いためる だけ の、だれ でも つくれる かんたんな りょうり を つくりました。',
      romaji: 'Reizouko ni aru amatta shokuzai o itameru dake no, dare demo tsukureru kantanna ryouri o tsukurimashita.',
      english: 'I cooked a simple dish anyone can make, simply stir-frying leftover ingredients found in the fridge.'
    }
  },
  '元気': {
    isNa: true,
    noun: { word: '子供', reading: 'こども', romaji: 'kodomo', english: 'child' },
    altNouns: [
      { word: '挨拶', reading: 'あいさつ', romaji: 'aisatsu', english: 'greeting' },
      { word: '声', reading: 'こえ', romaji: 'koe', english: 'voice' }
    ],
    naturalSentence: {
      japanese: '公園の広場で鬼ごっこをしながら駆け回る、元気な子供たちを見守りました。',
      reading: 'こうえん の ひろば で おにごっこ を しながら かけまわる、げんきな こどもたち を みまもりました。',
      romaji: 'Kouen no hiroba de onigokko o shinagara kakemawaru, genkina kodomotachi o mimamorimashita.',
      english: 'I watched over the energetic children running around playing tag in the park open square.'
    }
  },
  '好き': {
    isNa: true,
    noun: { word: '音楽', reading: 'おんがく', romaji: 'ongaku', english: 'music' },
    altNouns: [
      { word: '食べ物', reading: 'たべもの', romaji: 'tabemono', english: 'food' },
      { word: '本', reading: 'ほん', romaji: 'hon', english: 'book' }
    ],
    naturalSentence: {
      japanese: '通学中にお気に入りのイヤホンを耳につけ、大好きな音楽を聴きながら歩きました。',
      reading: 'つうがくちゅう に おきにいり の イヤホン を みみ に つけ、だいすきな おんがく を きき ながら あるきました。',
      romaji: 'Tsuugakuchuu ni okiniiri no iyahon o mimi ni tsuke, daisukina ongaku o kikinagara arukimashita.',
      english: 'Putting in my favorite earphones while commuting to school, I walked listening to the music I love.'
    }
  },
  '上手': {
    isNa: true,
    noun: { word: '日本語', reading: 'にほんご', romaji: 'nihongo', english: 'Japanese' },
    altNouns: [
      { word: '料理', reading: 'りょうり', romaji: 'ryouri', english: 'cooking' },
      { word: '運転', reading: 'うんてん', romaji: 'unten', english: 'driving' }
    ],
    naturalSentence: {
      japanese: '発音とイントネーションを毎日練習して、ネイティブのような上手な日本語を話したいです。',
      reading: 'はつおん と イントネーション を まいにち れんしゅう して、ネイティブ の ような じょうずな にほんご を はなしたい です。',
      romaji: 'Hatsuon to intoneeshon o mainichi renshuu shite, neitibu no youna jouzuna nihongo o hanashitai desu.',
      english: 'Practicing pronunciation and intonation every day, I want to speak skillful Japanese just like a native.'
    }
  }
};

// =========================================================================
// 3. Curated collocations for adverbs & expressions (副詞・オノマトペ)
// Authentic real-world situational sentences
// =========================================================================
const ADVERB_VERB_COLLOCATIONS: Record<string, {
  verb: { word: string; reading: string; romaji: string; english: string };
  altVerbs: Array<{ word: string; reading: string; romaji: string; english: string }>;
  naturalSentence: { japanese: string; reading: string; romaji: string; english: string };
}> = {
  'ゆっくり': {
    verb: { word: '話す', reading: 'はなす', romaji: 'hanasu', english: 'to speak' },
    altVerbs: [
      { word: '休む', reading: 'やすむ', romaji: 'yasumu', english: 'to rest' },
      { word: '歩く', reading: 'あるく', romaji: 'aruku', english: 'to walk' },
      { word: '過ごす', reading: 'すごす', romaji: 'sugosu', english: 'to spend time' }
    ],
    naturalSentence: {
      japanese: '留学生が理解しやすいように、先生は日本語をゆっくり話してくれました。',
      reading: 'りゅうがくせい が りかい しやすい ように、せんせい は にほんご を ゆっくり はなして くれました。',
      romaji: 'Ryuugakusei ga rikai shiyasui youni, sensei wa nihongo o yukkuri hanashite kuremashita.',
      english: 'So that international students could understand, the teacher spoke Japanese slowly.'
    }
  },
  'はっきり': {
    verb: { word: '言う', reading: 'いう', romaji: 'iu', english: 'to say' },
    altVerbs: [
      { word: '見える', reading: 'みえる', romaji: 'mieru', english: 'to be visible' },
      { word: '聞こえる', reading: 'きこえる', romaji: 'kikoeru', english: 'to be audible' }
    ],
    naturalSentence: {
      japanese: '自分の意見を誤解なく伝えるために、相手にはっきりと言います。',
      reading: 'じぶん の いけん を ごかい なく つたえる ため に、あいて に はっきり と いいます。',
      romaji: 'Jibun no iken o gokai naku tsutaeru tame ni, aite ni hakkiri to iimasu.',
      english: 'To convey my opinion without misunderstanding, I say it clearly to my counterpart.'
    }
  },
  'すっかり': {
    verb: { word: '忘れる', reading: 'わすれる', romaji: 'wasureru', english: 'to forget' },
    altVerbs: [
      { word: '治る', reading: 'なおる', romaji: 'naoru', english: 'to recover' },
      { word: '慣れる', reading: 'なれる', romaji: 'nareru', english: 'to get used to' }
    ],
    naturalSentence: {
      japanese: '仕事に夢中になっていて、友達との約束をすっかり忘れていました。',
      reading: 'しごと に むちゅう に なって いて、ともだち と の やくそく を すっかり わすれて いました。',
      romaji: 'Shigoto ni muchuu ni natte ite, tomodachi to no yakusoku o sukkari wasurete imashita.',
      english: 'Absorbed in my work, I had completely forgotten my appointment with my friend.'
    }
  },
  'うろうろ': {
    verb: { word: '歩く', reading: 'あるく', romaji: 'aruku', english: 'to walk' },
    altVerbs: [
      { word: '探す', reading: 'さがす', romaji: 'sagasu', english: 'to search' },
      { word: '迷う', reading: 'まよう', romaji: 'mayou', english: 'to get lost' }
    ],
    naturalSentence: {
      japanese: '初めて訪れた街で道に迷い、駅の周りをうろうろ歩いてしまいました。',
      reading: 'はじめて おとずれた まち で みち に まよい、えき の まわり を うろうろ あるいて しまいました。',
      romaji: 'Hajimete otozureta machi de michi ni mayoi, eki no mawari o urouro aruite shimaimashita.',
      english: 'Getting lost in a city visited for the first time, I walked aimlessly around the station.'
    }
  },
  'がっかり': {
    verb: { word: 'する', reading: 'する', romaji: 'suru', english: 'to feel / do' },
    altVerbs: [
      { word: '落ち込む', reading: 'おちこむ', romaji: 'ochikomu', english: 'to get downhearted' }
    ],
    naturalSentence: {
      japanese: '楽しみにしていた週末の旅行が雨で中止になり、とてもがっかりしました。',
      reading: 'たのしみに して いた しゅうまつ の りょこう が あめ で ちゅうし に なり、とても がっかり しました。',
      romaji: 'Tanoshimi ni shite ita shuumatsu no ryokou ga ame de chuushi ni nari, totemo gakkari shimashita.',
      english: 'The weekend trip I was looking forward to got cancelled due to rain, and I felt so disappointed.'
    }
  },
  'ぴったり': {
    verb: { word: '合う', reading: 'あう', romaji: 'au', english: 'to fit perfectly' },
    altVerbs: [
      { word: 'くっつく', reading: 'くっつく', romaji: 'kuttsuku', english: 'to stick closely' }
    ],
    naturalSentence: {
      japanese: 'お店で試着したスーツのサイズが、自分の体型にぴったり合いました。',
      reading: 'おみせ で しちゃく した スーツ の サイズ が、じぶん の たいけい に ぴったり あいました。',
      romaji: 'Omise de shichaku shita suutsu no saizu ga, jibun no taikei ni pittari aimashita.',
      english: 'The size of the suit I tried on at the store fitted my body shape perfectly.'
    }
  },
  'すっきり': {
    verb: { word: '目覚める', reading: 'めざめる', romaji: 'mezameru', english: 'to wake up refreshed' },
    altVerbs: [
      { word: '解決する', reading: 'かいけつする', romaji: 'kaiketsu suru', english: 'to be resolved' }
    ],
    naturalSentence: {
      japanese: '温かいお風呂に入ってぐっすり眠ったおかげで、今朝はすっきり目覚めました。',
      reading: 'あたたかい おふろ に はいって ぐっすり ねむった おかげ で、けさ は すっきり めざめました。',
      romaji: 'Thanks to taking a warm bath and sleeping soundly, I woke up feeling completely refreshed this morning.',
      english: 'Thanks to taking a warm bath and sleeping soundly, I woke up feeling completely refreshed this morning.'
    }
  },
  'しっかり': {
    verb: { word: '勉強する', reading: 'べんきょうする', romaji: 'benkyou suru', english: 'to study firmly' },
    altVerbs: [
      { word: '掴まる', reading: 'つかまる', romaji: 'tsukamaru', english: 'to hold on tight' },
      { word: '覚える', reading: 'おぼえる', romaji: 'oboeru', english: 'to remember firmly' }
    ],
    naturalSentence: {
      japanese: '将来の夢を叶えるため、基礎からしっかり勉強して実力をつけたいです。',
      reading: 'しょうらい の ゆめ を かなえる ため、きそ から しっかり べんきょう して じつりょく を つけたい です。',
      romaji: 'Shourai no yume o kanaeru tame, kiso kara shikkari benkyou shite jitsuryoku o tsuketai desu.',
      english: 'To make my future dream come true, I want to study firmly from the basics and build real capability.'
    }
  },
  'のんびり': {
    verb: { word: '過ごす', reading: 'すごす', romaji: 'sugosu', english: 'to spend leisurely' },
    altVerbs: [
      { word: '散歩する', reading: 'さんぽする', romaji: 'sanpo suru', english: 'to stroll' },
      { word: '休む', reading: 'やすむ', romaji: 'yasumu', english: 'to rest' }
    ],
    naturalSentence: {
      japanese: '天気の良い休日は、窓際で温かい紅茶を飲みながらのんびり過ごしました。',
      reading: 'てんき の よい きゅうじつ は、まどぎわ で あたたかい こうちゃ を のみ ながら のんびり すごしました。',
      romaji: 'Tenki no yoi kyuujitsu wa, madogiwa de atatakai koucha o nominagara nonbiri sugoshimashita.',
      english: 'On sunny days off, I spent time leisurely by the window drinking warm black tea.'
    }
  },
  'うっかり': {
    verb: { word: '忘れる', reading: 'わすれる', romaji: 'wasureru', english: 'to carelessly forget' },
    altVerbs: [
      { word: '落とす', reading: 'おとす', romaji: 'otosu', english: 'to drop' },
      { word: '間違える', reading: 'まちがえる', romaji: 'machigaeru', english: 'to mistake' }
    ],
    naturalSentence: {
      japanese: '急いで家を出たため、玄関に傘を置いたままうっかり忘れてしまいました。',
      reading: 'いそいで いえ を でた ため、げんかん に かさ を おいた まま うっかり わすれて しまいました。',
      romaji: 'Isoide ie o deta tame, genkan ni kasa o oita mama ukkari wasurete shimaimashita.',
      english: 'Leaving home in a rush, I carelessly forgot my umbrella at the entrance.'
    }
  }
};

function deriveSentenceCombo(item: RawWordItem) {
  const pos = (item.partOfSpeech || '').toLowerCase();
  const meaningsStr = (item.meanings || []).join(' ').toLowerCase();
  const tailoredSent = item.exampleSentences && item.exampleSentences.length > 0
    ? item.exampleSentences[0]
    : null;

  // ==========================================
  // SCENARIO -1: GREETINGS & SOCIAL EXPRESSIONS
  // Uses quotation particle 「と」 + 「言う」 / 「挨拶する」
  // ==========================================
  const isGreetingOrSocial =
    meaningsStr.includes('greeting') ||
    meaningsStr.includes('hello') ||
    meaningsStr.includes('good morning') ||
    meaningsStr.includes('good evening') ||
    meaningsStr.includes('goodbye') ||
    meaningsStr.includes('thank') ||
    meaningsStr.includes('pardon') ||
    meaningsStr.includes('welcome') ||
    meaningsStr.includes('courtesy') ||
    item.categoryTitle?.toLowerCase().includes('greeting') ||
    ['おはよう', 'お早う', 'こんにちは', '今日は', 'こんばんは', '今晩は', 'さようなら', 'ありがとう', '有難う', 'いただきます', 'ごちそうさま', 'ご馳走さま', 'すみません', 'どうぞ', 'どうも', 'じゃあ', 'また'].includes(item.word);

  if (isGreetingOrSocial) {
    const targetVerb = { word: '言う', reading: 'いう', romaji: 'iu', english: 'to say', jlpt: 'N5' };
    const altVerbs = [
      { word: '挨拶する', reading: 'あいさつする', romaji: 'aisatsu suru', english: 'to greet', jlpt: 'N5' },
      { word: '伝える', reading: 'つたえる', romaji: 'tsutaeru', english: 'to convey', jlpt: 'N4' }
    ];
    const cleanWord = item.word.replace(/^「|」$/g, '');
    const cleanReading = item.reading.replace(/^「|」$/g, '');
    const formedPhrase = `「${cleanWord}」と言う`;
    const formedPhraseReading = `「${cleanReading}」という`;
    const formedPhraseRomaji = `"${item.romaji}" to iu`;
    const formedPhraseEnglish = `say "${item.meanings[0] || item.word}"`;

    const customSentence = (tailoredSent?.japanese ? {
      japanese: tailoredSent.japanese,
      reading: tailoredSent.reading || tailoredSent.japanese,
      romaji: tailoredSent.romaji || '',
      english: tailoredSent.english,
      contextNote: tailoredSent.contextNote || 'Daily Greeting'
    } : {
      japanese: `朝起きて、家族みんなに笑顔で元気に「${cleanWord}」と言いました。`,
      reading: `あさ おきて、かぞく みんな に えがお で げんき に 「${cleanReading}」 と いいました。`,
      romaji: `Asa okite, egao de minna ni genki ni "${item.romaji}" to iimashita.`,
      english: `Waking up in the morning, I cheerfully said "${item.meanings[0] || cleanWord}" to everyone with a smile.`,
      contextNote: 'Daily Greeting'
    });

    return {
      comboType: 'adv-verb' as const,
      isVerbFocus: false,
      noun: {
        word: `「${cleanWord}」`,
        reading: `「${cleanReading}」`,
        romaji: item.romaji,
        english: item.meanings[0] || 'greeting',
        jlpt: item.jlpt
      },
      particle: {
        symbol: 'と',
        romaji: 'to',
        role: 'Quotation Particle'
      },
      verb: targetVerb,
      altVerbs: altVerbs.map(v => ({
        word: v.word,
        reading: v.reading,
        romaji: v.romaji,
        english: v.english,
        jlpt: 'N5',
        particle: 'と',
        particleRomaji: 'to',
        particleRole: 'Quotation Particle'
      })),
      leftItem: {
        label: 'Social Greeting (挨拶・定型表現)',
        word: `「${cleanWord}」`,
        reading: `「${cleanReading}」`,
        romaji: item.romaji,
        english: item.meanings[0] || 'greeting',
        jlpt: item.jlpt
      },
      connector: {
        symbol: 'と',
        romaji: 'to',
        role: 'Quotation Particle'
      },
      rightItem: {
        label: 'Action Verb (伝達・発話)',
        word: targetVerb.word,
        reading: targetVerb.reading,
        romaji: targetVerb.romaji,
        english: targetVerb.english,
        jlpt: 'N5'
      },
      alternatives: altVerbs.map(v => ({
        word: v.word,
        reading: v.reading,
        romaji: v.romaji,
        english: v.english,
        connectorSymbol: 'と',
        connectorRomaji: 'to',
        connectorRole: 'Quotation Particle'
      })),
      alternativesLabel: 'Express in Other Ways:',
      formedPhrase,
      formedPhraseReading,
      formedPhraseRomaji,
      formedPhraseEnglish,
      naturalSentence: customSentence
    };
  }

  // ==========================================
  // SCENARIO 0: EXPLICIT ADVERBS & ONOMATOPOEIA
  // ==========================================
  if (ADVERB_VERB_COLLOCATIONS[item.word] || (pos === 'vs' && !item.word.endsWith('する'))) {
    const explicit = ADVERB_VERB_COLLOCATIONS[item.word];
    const targetVerb = explicit?.verb || { word: 'する', reading: 'する', romaji: 'suru', english: 'to do / feel' };
    const altVerbs = explicit?.altVerbs || [
      { word: '歩く', reading: 'あるく', romaji: 'aruku', english: 'to walk' },
      { word: '過ごす', reading: 'すごす', romaji: 'sugosu', english: 'to spend time' }
    ];

    const formedPhrase = `${item.word} ${targetVerb.word}`;
    const formedPhraseReading = `${item.reading} ${targetVerb.reading}`;
    const formedPhraseRomaji = `${item.romaji} ${targetVerb.romaji}`;
    const formedPhraseEnglish = `${targetVerb.english} ${item.meanings[0] || ''}`;

    const customSentence = (tailoredSent?.japanese ? {
      japanese: tailoredSent.japanese,
      reading: tailoredSent.reading || tailoredSent.japanese,
      romaji: tailoredSent.romaji || '',
      english: tailoredSent.english,
      contextNote: tailoredSent.contextNote || 'Daily Example'
    } : explicit?.naturalSentence) || buildDynamicCombinedSentence(
      item.word,
      item.reading,
      '（修飾）',
      targetVerb.word,
      targetVerb.english
    );

    return {
      comboType: 'adv-verb' as const,
      isVerbFocus: false,
      noun: {
        word: item.word,
        reading: item.reading,
        romaji: item.romaji,
        english: item.meanings[0] || 'adverb',
        jlpt: item.jlpt
      },
      particle: {
        symbol: '（修飾）',
        romaji: 'direct',
        role: 'Adverbial Action Modifier'
      },
      verb: {
        word: targetVerb.word,
        reading: targetVerb.reading,
        romaji: targetVerb.romaji,
        english: targetVerb.english,
        jlpt: 'N5'
      },
      altVerbs: altVerbs.map(v => ({
        word: v.word,
        reading: v.reading,
        romaji: v.romaji,
        english: v.english,
        jlpt: 'N5',
        particle: '（修飾）',
        particleRomaji: 'direct',
        particleRole: 'Adverbial Action Modifier'
      })),
      leftItem: {
        label: 'Target Expression (副詞・オノマトペ)',
        word: item.word,
        reading: item.reading,
        romaji: item.romaji,
        english: item.meanings[0] || 'expression',
        jlpt: item.jlpt
      },
      connector: {
        symbol: '（修飾）',
        romaji: 'direct',
        role: 'Adverbial Modifier'
      },
      rightItem: {
        label: 'Action Verb (動作・状態)',
        word: targetVerb.word,
        reading: targetVerb.reading,
        romaji: targetVerb.romaji,
        english: targetVerb.english,
        jlpt: 'N5'
      },
      alternatives: altVerbs.map(v => ({
        word: v.word,
        reading: v.reading,
        romaji: v.romaji,
        english: v.english,
        connectorSymbol: '（修飾）',
        connectorRomaji: 'direct',
        connectorRole: 'Adverbial Modifier'
      })),
      alternativesLabel: 'Pair with Other Actions:',
      formedPhrase,
      formedPhraseReading,
      formedPhraseRomaji,
      formedPhraseEnglish,
      naturalSentence: customSentence
    };
  }

  // ==========================================
  // SCENARIO 1: ACTION VERBS (動詞)
  // ==========================================
  if (pos.startsWith('v')) {
    const explicit = VERB_NOUN_COLLOCATIONS[item.word];
    let matchedNoun = explicit?.noun;
    let matchedParticle = explicit?.particle || { symbol: 'を', romaji: 'o', role: 'direct object' };
    let altNouns = explicit?.altNouns || [];
    let customSentence: ExampleSentenceItem | undefined = tailoredSent?.japanese ? {
      japanese: tailoredSent.japanese,
      reading: tailoredSent.reading || tailoredSent.japanese,
      romaji: tailoredSent.romaji || '',
      english: tailoredSent.english,
      contextNote: tailoredSent.contextNote || 'Daily Action'
    } : explicit?.naturalSentence;

    if (!matchedNoun) {
      if (meaningsStr.includes('eat') || meaningsStr.includes('meal')) {
        matchedNoun = { word: 'ご飯', reading: 'ごはん', romaji: 'gohan', english: 'meal / rice', jlpt: 'N5' };
        altNouns = [
          { word: 'パン', reading: 'パン', romaji: 'pan', english: 'bread' },
          { word: '果物', reading: 'くだもの', romaji: 'kudamono', english: 'fruit' }
        ];
      } else if (meaningsStr.includes('drink')) {
        matchedNoun = { word: '水', reading: 'みず', romaji: 'mizu', english: 'water', jlpt: 'N5' };
        altNouns = [
          { word: 'お茶', reading: 'おちゃ', romaji: 'ocha', english: 'tea' },
          { word: 'コーヒー', reading: 'コーヒー', romaji: 'koohii', english: 'coffee' }
        ];
      } else if (meaningsStr.includes('sleep') || meaningsStr.includes('bed')) {
        matchedNoun = { word: 'ベッド', reading: 'ベッド', romaji: 'beddo', english: 'bed', jlpt: 'N5' };
        matchedParticle = { symbol: 'で', romaji: 'de', role: 'location of rest' };
        altNouns = [{ word: '布団', reading: 'ふとん', romaji: 'futon', english: 'futon' }];
      } else if (meaningsStr.includes('wake') || meaningsStr.includes('get up')) {
        matchedNoun = { word: '朝六時', reading: 'あさろくじ', romaji: 'asa roku-ji', english: '6:00 AM', jlpt: 'N5' };
        matchedParticle = { symbol: 'に', romaji: 'ni', role: 'time point' };
        altNouns = [{ word: '早朝', reading: 'そうちょう', romaji: 'souchou', english: 'early morning' }];
      } else if (meaningsStr.includes('run') || meaningsStr.includes('jog')) {
        matchedNoun = { word: '公園', reading: 'こうえん', romaji: 'kouen', english: 'park', jlpt: 'N5' };
        matchedParticle = { symbol: 'を', romaji: 'o', role: 'space traversed' };
        altNouns = [{ word: 'グラウンド', reading: 'グラウンド', romaji: 'guraundo', english: 'field' }];
      } else if (meaningsStr.includes('wash')) {
        matchedNoun = { word: '手', reading: 'て', romaji: 'te', english: 'hands', jlpt: 'N5' };
        matchedParticle = { symbol: 'を', romaji: 'o', role: 'direct object' };
        altNouns = [
          { word: '皿', reading: 'さら', romaji: 'sara', english: 'dishes' },
          { word: '顔', reading: 'かお', romaji: 'kao', english: 'face' }
        ];
      } else if (meaningsStr.includes('wear') || meaningsStr.includes('dress') || meaningsStr.includes('put on')) {
        matchedNoun = { word: '服', reading: 'ふく', romaji: 'fuku', english: 'clothes', jlpt: 'N5' };
        matchedParticle = { symbol: 'を', romaji: 'o', role: 'direct object' };
        altNouns = [
          { word: 'コート', reading: 'コート', romaji: 'kooto', english: 'coat' },
          { word: '靴', reading: 'くつ', romaji: 'kutsu', english: 'shoes' }
        ];
      } else if (meaningsStr.includes('read') || meaningsStr.includes('book')) {
        matchedNoun = { word: '本', reading: 'ほん', romaji: 'hon', english: 'book', jlpt: 'N5' };
        altNouns = [
          { word: '新聞', reading: 'しんぶん', romaji: 'shinbun', english: 'newspaper' },
          { word: '雑誌', reading: 'ざっし', romaji: 'zasshi', english: 'magazine' }
        ];
      } else if (meaningsStr.includes('write')) {
        matchedNoun = { word: '手紙', reading: 'てがみ', romaji: 'tegami', english: 'letter', jlpt: 'N5' };
        altNouns = [{ word: '日記', reading: 'にっき', romaji: 'nikki', english: 'diary' }];
      } else if (meaningsStr.includes('go') || meaningsStr.includes('come') || meaningsStr.includes('arrive')) {
        matchedNoun = { word: '学校', reading: 'がっこう', romaji: 'gakkou', english: 'school', jlpt: 'N5' };
        matchedParticle = { symbol: 'に', romaji: 'ni', role: 'destination' };
        altNouns = [
          { word: '駅', reading: 'えき', romaji: 'eki', english: 'station' },
          { word: '会社', reading: 'かいしゃ', romaji: 'kaisha', english: 'office' }
        ];
      } else if (meaningsStr.includes('ride') || meaningsStr.includes('board')) {
        matchedNoun = { word: '電車', reading: 'でんしゃ', romaji: 'densha', english: 'train', jlpt: 'N5' };
        matchedParticle = { symbol: 'に', romaji: 'ni', role: 'vehicle' };
        altNouns = [
          { word: 'バス', reading: 'バス', romaji: 'basu', english: 'bus' },
          { word: '自転車', reading: 'じてんしゃ', romaji: 'jitensha', english: 'bicycle' }
        ];
      } else if (meaningsStr.includes('meet')) {
        matchedNoun = { word: '友達', reading: 'ともだち', romaji: 'tomodachi', english: 'friend', jlpt: 'N5' };
        matchedParticle = { symbol: 'に', romaji: 'ni', role: 'person' };
        altNouns = [{ word: '先生', reading: 'せんせい', romaji: 'sensei', english: 'teacher' }];
      } else {
        matchedNoun = { word: '準備', reading: 'じゅんび', romaji: 'junbi', english: 'preparation', jlpt: 'N5' };
        matchedParticle = { symbol: 'を', romaji: 'o', role: 'direct object' };
        altNouns = [{ word: '計画', reading: 'けいかく', romaji: 'keikaku', english: 'plan' }];
      }

      if (!customSentence) {
        customSentence = buildDynamicCombinedSentence(
          matchedNoun.word,
          matchedNoun.reading,
          matchedParticle.symbol,
          item.word,
          item.meanings[0] || 'action',
          true
        );
      }
    }

    const formedPhrase = `${matchedNoun.word}${matchedParticle.symbol}${item.word}`;
    const formedPhraseReading = `${matchedNoun.reading}${matchedParticle.symbol}${item.reading}`;
    const formedPhraseRomaji = `${matchedNoun.romaji} ${matchedParticle.romaji} ${item.romaji}`;
    const formedPhraseEnglish = `${item.meanings[0]} ${matchedNoun.english}`;

    return {
      comboType: 'verb-noun' as const,
      isVerbFocus: true,
      noun: matchedNoun,
      particle: matchedParticle,
      verb: {
        word: item.word,
        reading: item.reading,
        romaji: item.romaji,
        english: item.meanings[0] || 'action',
        jlpt: item.jlpt
      },
      altVerbs: altNouns.map(n => ({
        word: n.word,
        reading: n.reading,
        romaji: n.romaji,
        english: n.english,
        jlpt: item.jlpt,
        particle: matchedParticle.symbol,
        particleRomaji: matchedParticle.romaji,
        particleRole: matchedParticle.role
      })),
      leftItem: {
        label: 'Object / Destination (目的語・対象)',
        word: matchedNoun.word,
        reading: matchedNoun.reading,
        romaji: matchedNoun.romaji,
        english: matchedNoun.english,
        jlpt: matchedNoun.jlpt
      },
      connector: matchedParticle,
      rightItem: {
        label: 'Target Verb (動詞)',
        word: item.word,
        reading: item.reading,
        romaji: item.romaji,
        english: item.meanings[0] || 'action',
        jlpt: item.jlpt
      },
      alternatives: altNouns.map(n => ({
        word: n.word,
        reading: n.reading,
        romaji: n.romaji,
        english: n.english,
        connectorSymbol: matchedParticle.symbol,
        connectorRomaji: matchedParticle.romaji,
        connectorRole: matchedParticle.role
      })),
      alternativesLabel: 'Pair with Other Objects:',
      formedPhrase,
      formedPhraseReading,
      formedPhraseRomaji,
      formedPhraseEnglish,
      naturalSentence: customSentence
    };
  }

  // ==========================================
  // SCENARIO 2: ADJECTIVES (形容詞)
  // ==========================================
  if (pos.includes('adj') || pos.includes('na')) {
    const isNa = pos.includes('na') || pos.includes('adj-na');
    const isNo = pos.includes('adj-no');
    const explicit = ADJECTIVE_NOUN_COLLOCATIONS[item.word];

    let targetNoun = explicit?.noun || { word: '物', reading: 'もの', romaji: 'mono', english: 'thing / object' };
    let altNouns = explicit?.altNouns || [
      { word: '人', reading: 'ひと', romaji: 'hito', english: 'person' },
      { word: '時間', reading: 'じかん', romaji: 'jikan', english: 'time' }
    ];

    if (!explicit) {
      if (meaningsStr.includes('delicious') || meaningsStr.includes('taste') || meaningsStr.includes('sweet') || meaningsStr.includes('spicy')) {
        targetNoun = { word: 'ご飯', reading: 'ごはん', romaji: 'gohan', english: 'meal / rice' };
        altNouns = [
          { word: '料理', reading: 'りょうり', romaji: 'ryouri', english: 'dish' },
          { word: '果物', reading: 'くだもの', romaji: 'kudamono', english: 'fruit' }
        ];
      } else if (meaningsStr.includes('quiet') || meaningsStr.includes('clean') || meaningsStr.includes('dirty') || meaningsStr.includes('room')) {
        targetNoun = { word: '部屋', reading: 'へや', romaji: 'heya', english: 'room' };
        altNouns = [
          { word: '町', reading: 'まち', romaji: 'machi', english: 'town' },
          { word: '図書館', reading: 'としょかん', romaji: 'toshokan', english: 'library' }
        ];
      } else if (meaningsStr.includes('kind') || meaningsStr.includes('gentle') || meaningsStr.includes('strict') || meaningsStr.includes('warm')) {
        targetNoun = { word: '人', reading: 'ひと', romaji: 'hito', english: 'person' };
        altNouns = [
          { word: '先生', reading: 'せんせい', romaji: 'sensei', english: 'teacher' },
          { word: '友達', reading: 'ともだち', romaji: 'tomodachi', english: 'friend' }
        ];
      } else if (meaningsStr.includes('big') || meaningsStr.includes('large') || meaningsStr.includes('huge')) {
        targetNoun = { word: '家', reading: 'いえ', romaji: 'ie', english: 'house' };
        altNouns = [{ word: '声', reading: 'こえ', romaji: 'koe', english: 'voice' }];
      } else if (meaningsStr.includes('small') || meaningsStr.includes('little')) {
        targetNoun = { word: '鳥', reading: 'とり', romaji: 'tori', english: 'bird' };
        altNouns = [{ word: '魚', reading: 'さかな', romaji: 'sakana', english: 'fish' }];
      }
    }

    const connectorSymbol = isNa ? 'な' : isNo ? 'の' : '';
    const connectorRomaji = isNa ? 'na' : isNo ? 'no' : '';
    const connectorRole = isNa ? 'Na-adjective connector' : isNo ? 'Genitive descriptor' : 'Direct modification';

    const formedPhrase = `${item.word}${connectorSymbol}${targetNoun.word}`;
    const formedPhraseReading = `${item.reading}${connectorSymbol}${targetNoun.reading}`;
    const formedPhraseRomaji = `${item.romaji}${connectorRomaji ? ' ' + connectorRomaji : ''} ${targetNoun.romaji}`;
    const formedPhraseEnglish = `${item.meanings[0]} ${targetNoun.english}`;

    const customSentence = (tailoredSent?.japanese ? {
      japanese: tailoredSent.japanese,
      reading: tailoredSent.reading || tailoredSent.japanese,
      romaji: tailoredSent.romaji || '',
      english: tailoredSent.english,
      contextNote: tailoredSent.contextNote || 'Daily Adjective'
    } : explicit?.naturalSentence) || buildDynamicCombinedSentence(
      item.word,
      item.reading,
      connectorSymbol || '（直接）',
      targetNoun.word,
      targetNoun.english
    );

    return {
      comboType: 'adj-noun' as const,
      isVerbFocus: false,
      noun: {
        word: targetNoun.word,
        reading: targetNoun.reading,
        romaji: targetNoun.romaji,
        english: targetNoun.english,
        jlpt: 'N5'
      },
      particle: {
        symbol: connectorSymbol || '（直接）',
        romaji: connectorRomaji || 'direct',
        role: connectorRole
      },
      verb: {
        word: targetNoun.word,
        reading: targetNoun.reading,
        romaji: targetNoun.romaji,
        english: targetNoun.english,
        jlpt: 'N5'
      },
      altVerbs: altNouns.map(n => ({
        word: n.word,
        reading: n.reading,
        romaji: n.romaji,
        english: n.english,
        jlpt: 'N5',
        particle: connectorSymbol || '（直接）',
        particleRomaji: connectorRomaji || 'direct',
        particleRole: connectorRole
      })),
      leftItem: {
        label: isNa ? 'Target Na-Adjective (な形容詞)' : 'Target I-Adjective (い形容詞)',
        word: item.word,
        reading: item.reading,
        romaji: item.romaji,
        english: item.meanings[0] || 'adjective',
        jlpt: item.jlpt
      },
      connector: {
        symbol: connectorSymbol || '（直接）',
        romaji: connectorRomaji || 'direct',
        role: connectorRole
      },
      rightItem: {
        label: 'Modified Noun (修飾される名詞)',
        word: targetNoun.word,
        reading: targetNoun.reading,
        romaji: targetNoun.romaji,
        english: targetNoun.english,
        jlpt: 'N5'
      },
      alternatives: altNouns.map(n => ({
        word: n.word,
        reading: n.reading,
        romaji: n.romaji,
        english: n.english,
        connectorSymbol: connectorSymbol || '（直接）',
        connectorRomaji: connectorRomaji || 'direct',
        connectorRole: connectorRole
      })),
      alternativesLabel: 'Modify Other Nouns:',
      formedPhrase,
      formedPhraseReading,
      formedPhraseRomaji,
      formedPhraseEnglish,
      naturalSentence: customSentence
    };
  }

  // ==========================================
  // SCENARIO 3: ADVERBS & EXPRESSIONS (副詞・表現)
  // ==========================================
  if (pos.includes('adv') || pos.includes('exp') || pos.includes('int') || pos.includes('conj')) {
    const explicit = ADVERB_VERB_COLLOCATIONS[item.word];
    const targetVerb = explicit?.verb || { word: '話す', reading: 'はなす', romaji: 'hanasu', english: 'to speak' };
    const altVerbs = explicit?.altVerbs || [
      { word: '行動する', reading: 'こうどうする', romaji: 'koudou suru', english: 'to act' },
      { word: '休む', reading: 'やすむ', romaji: 'yasumu', english: 'to rest' }
    ];

    const formedPhrase = `${item.word} ${targetVerb.word}`;
    const formedPhraseReading = `${item.reading} ${targetVerb.reading}`;
    const formedPhraseRomaji = `${item.romaji} ${targetVerb.romaji}`;
    const formedPhraseEnglish = `${targetVerb.english} ${item.meanings[0] || ''}`;

    const customSentence = (tailoredSent?.japanese ? {
      japanese: tailoredSent.japanese,
      reading: tailoredSent.reading || tailoredSent.japanese,
      romaji: tailoredSent.romaji || '',
      english: tailoredSent.english,
      contextNote: tailoredSent.contextNote || 'Daily Expression'
    } : explicit?.naturalSentence) || buildDynamicCombinedSentence(
      item.word,
      item.reading,
      '（修飾）',
      targetVerb.word,
      targetVerb.english
    );

    return {
      comboType: 'adv-verb' as const,
      isVerbFocus: false,
      noun: {
        word: item.word,
        reading: item.reading,
        romaji: item.romaji,
        english: item.meanings[0] || 'adverb',
        jlpt: item.jlpt
      },
      particle: {
        symbol: '（修飾）',
        romaji: 'direct',
        role: 'Adverbial Action Modifier'
      },
      verb: {
        word: targetVerb.word,
        reading: targetVerb.reading,
        romaji: targetVerb.romaji,
        english: targetVerb.english,
        jlpt: 'N5'
      },
      altVerbs: altVerbs.map(v => ({
        word: v.word,
        reading: v.reading,
        romaji: v.romaji,
        english: v.english,
        jlpt: 'N5',
        particle: '（修飾）',
        particleRomaji: 'direct',
        particleRole: 'Adverbial Action Modifier'
      })),
      leftItem: {
        label: 'Target Expression (副詞・表現)',
        word: item.word,
        reading: item.reading,
        romaji: item.romaji,
        english: item.meanings[0] || 'expression',
        jlpt: item.jlpt
      },
      connector: {
        symbol: '（修飾）',
        romaji: 'direct',
        role: 'Adverbial Action Modifier'
      },
      rightItem: {
        label: 'Action Verb (動作・状態)',
        word: targetVerb.word,
        reading: targetVerb.reading,
        romaji: targetVerb.romaji,
        english: targetVerb.english,
        jlpt: 'N5'
      },
      alternatives: altVerbs.map(v => ({
        word: v.word,
        reading: v.reading,
        romaji: v.romaji,
        english: v.english,
        connectorSymbol: '（修飾）',
        connectorRomaji: 'direct',
        connectorRole: 'Adverbial Action Modifier'
      })),
      alternativesLabel: 'Pair with Other Actions:',
      formedPhrase,
      formedPhraseReading,
      formedPhraseRomaji,
      formedPhraseEnglish,
      naturalSentence: customSentence
    };
  }

  // ==========================================
  // SCENARIO 4: NOUNS (名詞)
  // Deep situational matching - zero generic fallback skeletons
  // ==========================================
  let targetVerb = { word: '大切にする', reading: 'たいせつにする', romaji: 'taisetsu ni suru', english: 'to cherish', jlpt: 'N5' };
  let targetParticle = { symbol: 'を', romaji: 'o', role: 'direct object' };
  let validAltVerbs = [
    { word: '見る', reading: 'みる', romaji: 'miru', english: 'to look at', jlpt: 'N5', particle: 'を', particleRomaji: 'o', particleRole: 'direct object' },
    { word: '使う', reading: 'つかう', romaji: 'tsukau', english: 'to use', jlpt: 'N5', particle: 'を', particleRomaji: 'o', particleRole: 'direct object' }
  ];
  let customSentence: ExampleSentenceItem;

  // 1. Animals & Pets
  if (meaningsStr.includes('dog') || meaningsStr.includes('cat') || meaningsStr.includes('bird') || meaningsStr.includes('fish') || meaningsStr.includes('rabbit') || meaningsStr.includes('horse') || meaningsStr.includes('cow') || meaningsStr.includes('sheep') || meaningsStr.includes('bear') || meaningsStr.includes('monkey') || meaningsStr.includes('pig') || meaningsStr.includes('elephant') || meaningsStr.includes('mouse') || meaningsStr.includes('lion') || meaningsStr.includes('tiger') || meaningsStr.includes('animal') || meaningsStr.includes('pet')) {
    targetVerb = { word: '遊ぶ', reading: 'あそぶ', romaji: 'asobu', english: 'to play with', jlpt: 'N5' };
    targetParticle = { symbol: 'と', romaji: 'to', role: 'companion' };
    validAltVerbs = [
      { word: '撫でる', reading: 'なでる', romaji: 'naderu', english: 'to pet / stroke', jlpt: 'N4', particle: 'を', particleRomaji: 'o', particleRole: 'direct object' },
      { word: '見る', reading: 'みる', romaji: 'miru', english: 'to watch', jlpt: 'N5', particle: 'を', particleRomaji: 'o', particleRole: 'direct object' }
    ];
    customSentence = {
      japanese: `公園で可愛い${item.word}と一緒に楽しく遊びました。`,
      reading: `こうえん で かわいい ${item.reading} と いっしょ に たのしく あそびました。`,
      romaji: `Kouen de kawaii ${item.romaji} to issho ni tanoshiku asobimashita.`,
      english: `I played happily together with the cute ${item.meanings[0]} in the park.`,
      contextNote: 'Fun with Animals'
    };
  }
  // 2. Family, People, Social Roles
  else if (meaningsStr.includes('mother') || meaningsStr.includes('father') || meaningsStr.includes('parent') || meaningsStr.includes('brother') || meaningsStr.includes('sister') || meaningsStr.includes('friend') || meaningsStr.includes('teacher') || meaningsStr.includes('child') || meaningsStr.includes('baby') || meaningsStr.includes('family') || meaningsStr.includes('person') || meaningsStr.includes('people') || meaningsStr.includes('boy') || meaningsStr.includes('girl') || meaningsStr.includes('neighbor') || meaningsStr.includes('colleague') || meaningsStr.includes('student')) {
    targetVerb = { word: '話す', reading: 'はなす', romaji: 'hanasu', english: 'to talk with', jlpt: 'N5' };
    targetParticle = { symbol: 'と', romaji: 'to', role: 'companion / partner' };
    validAltVerbs = [
      { word: '遊ぶ', reading: 'あそぶ', romaji: 'asobu', english: 'to play with', jlpt: 'N5', particle: 'と', particleRomaji: 'to', particleRole: 'companion' },
      { word: '会う', reading: 'あう', romaji: 'au', english: 'to meet', jlpt: 'N5', particle: 'に', particleRomaji: 'ni', particleRole: 'target person' }
    ];
    customSentence = {
      japanese: `大好きな${item.word}と笑顔で楽しくお話ししました。`,
      reading: `だいすきな ${item.reading} と えがお で たのしく おはなし しました。`,
      romaji: `Daisukina ${item.romaji} to egao de tanoshiku ohanashi shimashita.`,
      english: `I chatted happily with a smile together with my beloved ${item.meanings[0]}.`,
      contextNote: 'Friendly Chat'
    };
  }
  // 3. Places, Facilities, Nature & Destinations
  else if (meaningsStr.includes('school') || meaningsStr.includes('park') || meaningsStr.includes('station') || meaningsStr.includes('hospital') || meaningsStr.includes('store') || meaningsStr.includes('shop') || meaningsStr.includes('library') || meaningsStr.includes('room') || meaningsStr.includes('house') || meaningsStr.includes('home') || meaningsStr.includes('zoo') || meaningsStr.includes('garden') || meaningsStr.includes('pool') || meaningsStr.includes('sea') || meaningsStr.includes('beach') || meaningsStr.includes('mountain') || meaningsStr.includes('river') || meaningsStr.includes('town') || meaningsStr.includes('city') || meaningsStr.includes('country') || meaningsStr.includes('bank') || meaningsStr.includes('post office')) {
    targetVerb = { word: '行く', reading: 'いく', romaji: 'iku', english: 'to go to', jlpt: 'N5' };
    targetParticle = { symbol: 'に', romaji: 'ni', role: 'destination' };
    validAltVerbs = [
      { word: '向かう', reading: 'むかう', romaji: 'mukau', english: 'to head to', jlpt: 'N4', particle: 'へ', particleRomaji: 'e', particleRole: 'direction' },
      { word: '見る', reading: 'みる', romaji: 'miru', english: 'to see', jlpt: 'N5', particle: 'を', particleRomaji: 'o', particleRole: 'direct object' }
    ];
    customSentence = {
      japanese: `天気の良い休日に、家族みんなで${item.word}へ楽しく行きました。`,
      reading: `てんき の よい きゅうじつ に、かぞく みんな で ${item.reading} へ たのしく いきました。`,
      romaji: `Tenki no yoi kyuujitsu ni, kazoku minna de ${item.romaji} e tanoshiku ikimashita.`,
      english: `On a holiday with great weather, the whole family happily went to the ${item.meanings[0]}.`,
      contextNote: 'Sunny Outing'
    };
  }
  // 4. Toys, Play, Music & Games
  else if (meaningsStr.includes('toy') || meaningsStr.includes('game') || meaningsStr.includes('ball') || meaningsStr.includes('doll') || meaningsStr.includes('puzzle') || meaningsStr.includes('piano') || meaningsStr.includes('guitar') || meaningsStr.includes('music') || meaningsStr.includes('song')) {
    targetVerb = { word: '遊ぶ', reading: 'あそぶ', romaji: 'asobu', english: 'to play with', jlpt: 'N5' };
    targetParticle = { symbol: 'で', romaji: 'de', role: 'means / toy' };
    validAltVerbs = [
      { word: '使う', reading: 'つかう', romaji: 'tsukau', english: 'to use', jlpt: 'N5', particle: 'を', particleRomaji: 'o', particleRole: 'direct object' }
    ];
    customSentence = {
      japanese: `お部屋の中で、お気に入りの${item.word}で夢中になって遊びました。`,
      reading: `おへや の なか で、おきにいり の ${item.reading} で むちゅう に なって あそびました。`,
      romaji: `Oheya no naka de, okiniiri no ${item.romaji} de muchuu ni natte asobimashita.`,
      english: `In my room, I got completely absorbed playing with my favorite ${item.meanings[0]}.`,
      contextNote: 'Playful Fun'
    };
  }
  // 5. Beverages, Drinks, Medicine
  else if (meaningsStr.includes('coffee') || meaningsStr.includes('tea') || meaningsStr.includes('water') || meaningsStr.includes('milk') || meaningsStr.includes('juice') || meaningsStr.includes('beer') || meaningsStr.includes('wine') || meaningsStr.includes('drink') || meaningsStr.includes('medicine')) {
    targetVerb = { word: '飲む', reading: 'のむ', romaji: 'nomu', english: 'to drink', jlpt: 'N5' };
    targetParticle = { symbol: 'を', romaji: 'o', role: 'direct object' };
    validAltVerbs = [
      { word: '淹れる', reading: 'いれる', romaji: 'ireru', english: 'to brew', jlpt: 'N4', particle: 'を', particleRomaji: 'o', particleRole: 'direct object' },
      { word: '買う', reading: 'かう', romaji: 'kau', english: 'to buy', jlpt: 'N5', particle: 'を', particleRomaji: 'o', particleRole: 'direct object' }
    ];
    if (meaningsStr.includes('medicine')) {
      customSentence = {
        japanese: `風邪を早く治すため、食後に白湯と一緒に${item.word}を飲みました。`,
        reading: `かぜ を はやく なおす ため、しょくご に さゆ と いっしょ に ${item.reading} を のみました。`,
        romaji: `Kaze o hayaku naosu tame, shokugo ni sayu to issho ni ${item.romaji} o nomimashita.`,
        english: `To recover from a cold quickly, I took ${item.meanings[0]} after meals with warm water.`,
        contextNote: 'Taking Medicine'
      };
    } else {
      customSentence = {
        japanese: `喉の渇きを潤すため、冷たい美味しい${item.word}をゴクゴク飲みました。`,
        reading: `のど の かわき を うるおす ため、つめたい おいしい ${item.reading} を ゴクゴク のみました。`,
        romaji: `Nodo no kawaki o uruosu tame, tsumetai oishii ${item.romaji} o gokugoku nomimashita.`,
        english: `To quench my thirst, I deliciously drank cold ${item.meanings[0]}.`,
        contextNote: 'Refreshing Drink'
      };
    }
  }
  // 6. Food, Meals, Dishes, Ingredients
  else if (meaningsStr.includes('food') || meaningsStr.includes('eat') || meaningsStr.includes('rice') || meaningsStr.includes('meal') || meaningsStr.includes('bread') || meaningsStr.includes('meat') || meaningsStr.includes('fish') || meaningsStr.includes('fruit') || meaningsStr.includes('apple') || meaningsStr.includes('dinner') || meaningsStr.includes('lunch') || meaningsStr.includes('cake') || meaningsStr.includes('noodle') || meaningsStr.includes('vegetable')) {
    targetVerb = { word: '食べる', reading: 'たべる', romaji: 'taberu', english: 'to eat', jlpt: 'N5' };
    targetParticle = { symbol: 'を', romaji: 'o', role: 'direct object' };
    validAltVerbs = [
      { word: '料理する', reading: 'りょうりする', romaji: 'ryouri suru', english: 'to cook', jlpt: 'N4', particle: 'を', particleRomaji: 'o', particleRole: 'direct object' },
      { word: '買う', reading: 'かう', romaji: 'kau', english: 'to buy', jlpt: 'N5', particle: 'を', particleRomaji: 'o', particleRole: 'direct object' }
    ];
    customSentence = {
      japanese: `「いただきます」と言って、できたての美味しい${item.word}をお腹いっぱい食べました。`,
      reading: `「いただきます」 と いって、できたて の おいしい ${item.reading} を おなか いっぱい たべました。`,
      romaji: `"Itadakimasu" to itte, dekitate no oishii ${item.romaji} o onaka ippai tabemashita.`,
      english: `Saying "Itadakimasu!", we ate the freshly prepared, delicious ${item.meanings[0]} until our bellies were full.`,
      contextNote: 'Delicious Meal'
    };
  }
  // 7. Books, Reading Material
  else if (meaningsStr.includes('book') || meaningsStr.includes('newspaper') || meaningsStr.includes('magazine') || meaningsStr.includes('letter') || meaningsStr.includes('novel') || meaningsStr.includes('manga')) {
    targetVerb = { word: '読む', reading: 'よむ', romaji: 'yomu', english: 'to read', jlpt: 'N5' };
    targetParticle = { symbol: 'を', romaji: 'o', role: 'direct object' };
    validAltVerbs = [
      { word: '買う', reading: 'かう', romaji: 'kau', english: 'to buy', jlpt: 'N5', particle: 'を', particleRomaji: 'o', particleRole: 'direct object' },
      { word: '借りる', reading: 'かりる', romaji: 'kariru', english: 'to borrow', jlpt: 'N5', particle: 'を', particleRomaji: 'o', particleRole: 'direct object' }
    ];
    customSentence = {
      japanese: `お部屋で静かに座って、大好きな${item.word}を楽しく読みました。`,
      reading: `おへや で しずか に すわって、だいすきな ${item.reading} を たのしく よみました。`,
      romaji: `Oheya de shizuka ni suwatte, daisukina ${item.romaji} o tanoshiku yomimashita.`,
      english: `Sitting quietly in my room, I happily read my favorite ${item.meanings[0]}.`,
      contextNote: 'Reading Quietly'
    };
  }
  // 8. Upper Wear, Coats, Shirts
  else if (meaningsStr.includes('coat') || meaningsStr.includes('shirt') || meaningsStr.includes('clothes') || meaningsStr.includes('jacket') || meaningsStr.includes('sweater') || meaningsStr.includes('suit')) {
    targetVerb = { word: '着る', reading: 'きる', romaji: 'kiru', english: 'to wear', jlpt: 'N5' };
    targetParticle = { symbol: 'を', romaji: 'o', role: 'direct object' };
    validAltVerbs = [
      { word: '脱ぐ', reading: 'ぬぐ', romaji: 'nugu', english: 'to take off', jlpt: 'N5', particle: 'を', particleRomaji: 'o', particleRole: 'direct object' },
      { word: '洗う', reading: 'あらう', romaji: 'arau', english: 'to wash', jlpt: 'N5', particle: 'を', particleRomaji: 'o', particleRole: 'direct object' }
    ];
    customSentence = {
      japanese: `お出かけする前に、お気に入りの可愛い${item.word}を着ました。`,
      reading: `おでかけ する まえ に、おきにいり の かわいい ${item.reading} を きました。`,
      romaji: `Odekake suru mae ni, okiniiri no kawaii ${item.romaji} o kimashita.`,
      english: `Before heading out, I put on my favorite cute ${item.meanings[0]}.`,
      contextNote: 'Wearing Attire'
    };
  }
  // 9. Lower Wear, Shoes, Socks, Pants
  else if (meaningsStr.includes('shoe') || meaningsStr.includes('sock') || meaningsStr.includes('pant') || meaningsStr.includes('trouser') || meaningsStr.includes('skirt') || meaningsStr.includes('boot')) {
    targetVerb = { word: '履く', reading: 'はく', romaji: 'haku', english: 'to put on', jlpt: 'N5' };
    targetParticle = { symbol: 'を', romaji: 'o', role: 'direct object' };
    validAltVerbs = [
      { word: '脱ぐ', reading: 'ぬぐ', romaji: 'nugu', english: 'to take off', jlpt: 'N5', particle: 'を', particleRomaji: 'o', particleRole: 'direct object' },
      { word: '買う', reading: 'かう', romaji: 'kau', english: 'to buy', jlpt: 'N5', particle: 'を', particleRomaji: 'o', particleRole: 'direct object' }
    ];
    customSentence = {
      japanese: `外へ元気に遊びに行くために、歩きやすい${item.word}を履きました。`,
      reading: `そと へ げんき に あそび に いく ため に、あるきやすい ${item.reading} を はきました。`,
      romaji: `Soto e genki ni asobi ni iku tame ni, arukiyasui ${item.romaji} o hakimashita.`,
      english: `To go play outside energetically, I put on comfortable ${item.meanings[0]}.`,
      contextNote: 'Footwear'
    };
  }
  // 10. Umbrella
  else if (meaningsStr.includes('umbrella') || item.word === '傘') {
    targetVerb = { word: '差す', reading: 'さす', romaji: 'sasu', english: 'to open / hold', jlpt: 'N5' };
    targetParticle = { symbol: 'を', romaji: 'o', role: 'direct object' };
    validAltVerbs = [
      { word: '畳む', reading: 'たたむ', romaji: 'tatamu', english: 'to fold', jlpt: 'N4', particle: 'を', particleRomaji: 'o', particleRole: 'direct object' }
    ];
    customSentence = {
      japanese: `急に雨が降ってきたので、濡れないように${item.word}を差しました。`,
      reading: `きゅう に あめ が ふって きた ので、ぬれない ように ${item.reading} を さしました。`,
      romaji: `Kyuu ni ame ga futte kita node, nurenai you ni ${item.romaji} o sashimashita.`,
      english: `Because rain suddenly began falling, I put up the ${item.meanings[0]} so as not to get wet.`,
      contextNote: 'Rainy Day'
    };
  }
  // 11. Wallet, Money, Bag
  else if (meaningsStr.includes('wallet') || meaningsStr.includes('purse') || meaningsStr.includes('bag') || meaningsStr.includes('money')) {
    targetVerb = { word: '取り出す', reading: 'とりだす', romaji: 'toridasu', english: 'to take out', jlpt: 'N4' };
    targetParticle = { symbol: 'を', romaji: 'o', role: 'direct object' };
    validAltVerbs = [
      { word: '確認する', reading: 'かくにんする', romaji: 'kakunin suru', english: 'to check', jlpt: 'N4', particle: 'を', particleRomaji: 'o', particleRole: 'direct object' }
    ];
    customSentence = {
      japanese: `お買い物をするために、カバンの中から${item.word}を取り出しました。`,
      reading: `おかいもの を する ため に、カバン の なか から ${item.reading} を とりだしました。`,
      romaji: `Okaimono o suru tame ni, kaban no naka kara ${item.romaji} o toridashimashita.`,
      english: `To do some shopping, I took the ${item.meanings[0]} out of my bag.`,
      contextNote: 'Shopping'
    };
  }
  // 12. Electronic Devices, Machines, Computers, Phones
  else if (meaningsStr.includes('computer') || meaningsStr.includes('phone') || meaningsStr.includes('camera') || meaningsStr.includes('machine') || meaningsStr.includes('washer') || meaningsStr.includes('clock') || meaningsStr.includes('player')) {
    targetVerb = { word: '使う', reading: 'つかう', romaji: 'tsukau', english: 'to use', jlpt: 'N5' };
    targetParticle = { symbol: 'を', romaji: 'o', role: 'direct object' };
    validAltVerbs = [
      { word: '操作する', reading: 'そうさする', romaji: 'sousa suru', english: 'to operate', jlpt: 'N3', particle: 'を', particleRomaji: 'o', particleRole: 'direct object' },
      { word: '買う', reading: 'かう', romaji: 'kau', english: 'to buy', jlpt: 'N5', particle: 'を', particleRomaji: 'o', particleRole: 'direct object' }
    ];
    customSentence = {
      japanese: `お母さんと一緒に、便利な${item.word}を楽しく使いました。`,
      reading: `おかあさん と いっしょ に、べんりな ${item.reading} を たのしく つかいました。`,
      romaji: `Okaasan to issho ni, benrina ${item.romaji} o tanoshiku tsukaimashita.`,
      english: `Together with mom, I happily used the handy ${item.meanings[0]}.`,
      contextNote: 'Using Tool'
    };
  }
  // 13. Vehicles, Public Transport
  else if (meaningsStr.includes('train') || meaningsStr.includes('bus') || meaningsStr.includes('bicycle') || meaningsStr.includes('plane') || meaningsStr.includes('subway') || meaningsStr.includes('taxi') || meaningsStr.includes('car')) {
    targetVerb = { word: '乗る', reading: 'のる', romaji: 'noru', english: 'to ride', jlpt: 'N5' };
    targetParticle = { symbol: 'に', romaji: 'ni', role: 'vehicle destination' };
    validAltVerbs = [
      { word: '待つ', reading: 'まつ', romaji: 'matsu', english: 'to wait for', jlpt: 'N5', particle: 'を', particleRomaji: 'o', particleRole: 'direct object' },
      { word: '降りる', reading: 'おりる', romaji: 'oriru', english: 'to get off', jlpt: 'N5', particle: 'を', particleRomaji: 'o', particleRole: 'departure' }
    ];
    customSentence = {
      japanese: `お父さんと一緒に、わくわくしながら${item.word}に乗りました。`,
      reading: `おとうさん と いっしょ に、わくわく しながら ${item.reading} に のりました。`,
      romaji: `Otousan to issho ni, wakuwaku shinagara ${item.romaji} ni norimashita.`,
      english: `Excitedly together with dad, I got on the ${item.meanings[0]}.`,
      contextNote: 'Vehicle Trip'
    };
  }
  // 14. Default General Noun
  else {
    targetVerb = { word: '大切にする', reading: 'たいせつにする', romaji: 'taisetsu ni suru', english: 'to cherish', jlpt: 'N5' };
    targetParticle = { symbol: 'を', romaji: 'o', role: 'direct object' };
    validAltVerbs = [
      { word: '確認する', reading: 'かくにんする', romaji: 'kakunin suru', english: 'to check', jlpt: 'N4', particle: 'を', particleRomaji: 'o', particleRole: 'direct object' }
    ];
    customSentence = {
      japanese: `お家でいつも使っている大好きな${item.word}を、大切にしています。`,
      reading: `おうち で いつも つかって いる だいすきな ${item.reading} を、たいせつ に して います。`,
      romaji: `Ouchi de itsumo tsukatte iru daisukina ${item.romaji} o, taisetsu ni shite imasu.`,
      english: `I cherish the beloved ${item.meanings[0]} that I always use at home.`,
      contextNote: 'Cherished Item'
    };
  }

  // If a tailored sentence was pre-authored for this word, ALWAYS prioritize it
  if (tailoredSent?.japanese) {
    customSentence = {
      japanese: tailoredSent.japanese,
      reading: tailoredSent.reading || tailoredSent.japanese,
      romaji: tailoredSent.romaji || '',
      english: tailoredSent.english,
      contextNote: tailoredSent.contextNote || 'Daily Example'
    };
  }

  const formedPhrase = `${item.word}${targetParticle.symbol}${targetVerb.word}`;
  const formedPhraseReading = `${item.reading}${targetParticle.symbol}${targetVerb.reading}`;
  const formedPhraseRomaji = `${item.romaji} ${targetParticle.romaji} ${targetVerb.romaji}`;
  const formedPhraseEnglish = `${targetVerb.english} ${item.meanings[0] || 'noun'}`;

  return {
    comboType: 'noun-verb' as const,
    isVerbFocus: false,
    noun: {
      word: item.word,
      reading: item.reading,
      romaji: item.romaji,
      english: item.meanings[0] || 'word',
      jlpt: item.jlpt
    },
    particle: targetParticle,
    verb: targetVerb,
    altVerbs: validAltVerbs,
    leftItem: {
      label: 'Target Noun (名詞)',
      word: item.word,
      reading: item.reading,
      romaji: item.romaji,
      english: item.meanings[0] || 'noun',
      jlpt: item.jlpt
    },
    connector: targetParticle,
    rightItem: {
      label: 'Action Verb (動詞)',
      word: targetVerb.word,
      reading: targetVerb.reading,
      romaji: targetVerb.romaji,
      english: targetVerb.english,
      jlpt: targetVerb.jlpt
    },
    alternatives: validAltVerbs.map(v => ({
      word: v.word,
      reading: v.reading,
      romaji: v.romaji,
      english: v.english,
      connectorSymbol: v.particle || 'を',
      connectorRomaji: v.particleRomaji || 'o',
      connectorRole: v.particleRole || 'direct object'
    })),
    alternativesLabel: 'Pair with Other Actions:',
    formedPhrase,
    formedPhraseReading,
    formedPhraseRomaji,
    formedPhraseEnglish,
    naturalSentence: customSentence
  };
}

function deriveSentenceFormula(item: RawWordItem, combo: ReturnType<typeof deriveSentenceCombo>): {
  formula: string;
  particles: string[];
  forgeTip: string;
} {
  const word = item.word;

  if (combo.comboType === 'noun-verb') {
    return {
      formula: `[Noun] ${combo.connector.symbol} [Action Verb] (例: ${combo.formedPhrase})`,
      particles: [combo.connector.symbol, 'に', 'で', 'が', 'は'],
      forgeTip: `Pair "${word}" with collocated verbs: "${combo.formedPhrase}" or state descriptors with "が".`
    };
  } else if (combo.comboType === 'verb-noun') {
    return {
      formula: `[Object] ${combo.connector.symbol} ${word} (例: ${combo.formedPhrase})`,
      particles: [combo.connector.symbol, 'に', 'で', 'と'],
      forgeTip: `Pair "${word}" with natural direct objects or destinations: "${combo.formedPhrase}".`
    };
  } else if (combo.comboType === 'adj-noun') {
    const isNa = combo.connector.symbol === 'な';
    return {
      formula: `[Adjective] ${isNa ? 'な ' : ''}[Noun] (例: ${combo.formedPhrase})`,
      particles: isNa ? ['な', 'に', 'で', 'は'] : ['は', 'が', 'とても'],
      forgeTip: isNa
        ? `Attach "な" when modifying nouns directly: "${combo.formedPhrase}".`
        : `Modify nouns directly without particles: "${combo.formedPhrase}".`
    };
  } else {
    return {
      formula: `[Adverb] [Action Verb] (例: ${combo.formedPhrase})`,
      particles: ['で', 'と', 'に'],
      forgeTip: `Use "${word}" directly before actions to add vivid nuance: "${combo.formedPhrase}".`
    };
  }
}

export async function GET(request: NextRequest) {
  try {
    const { all, categorized } = loadDatabase();
    if (!categorized || all.length === 0) {
      return NextResponse.json({ items: [], total: 0 });
    }

    const type = request.nextUrl.searchParams.get('type') || 'all'; // all, nouns, actions, adjectives, expressions
    const level = request.nextUrl.searchParams.get('level') || 'ALL'; // N5, N4, N3, N2, N1, ALL
    const shuffle = request.nextUrl.searchParams.get('shuffle') === 'true';
    const limit = Math.min(100, Math.max(1, parseInt(request.nextUrl.searchParams.get('limit') || '24', 10)));
    const search = (request.nextUrl.searchParams.get('search') || request.nextUrl.searchParams.get('q') || '').trim().toLowerCase();

    // 1. Select pool by type
    let pool: RawWordItem[] = all;
    if (type === 'nouns') pool = categorized.nouns;
    else if (type === 'actions' || type === 'verbs') pool = categorized.actions;
    else if (type === 'adjectives') pool = categorized.adjectives;
    else if (type === 'expressions') pool = categorized.expressions;

    // 2. Filter by JLPT level
    if (level !== 'ALL') {
      pool = pool.filter((w) => w.jlpt === level);
    }

    // 3. Search query filter
    if (search) {
      pool = pool.filter(
        (w) =>
          w.word.toLowerCase().includes(search) ||
          w.reading.toLowerCase().includes(search) ||
          w.romaji.toLowerCase().includes(search) ||
          w.meanings.some((m) => m.toLowerCase().includes(search))
      );
    }

    const totalMatches = pool.length;

    // 4. Sample items
    let selectedItems: RawWordItem[] = [];
    let startOffset = 0;
    if (shuffle) {
      const indices = new Set<number>();
      const sampleSize = Math.min(limit, pool.length);
      while (indices.size < sampleSize) {
        const randIdx = Math.floor(Math.random() * pool.length);
        indices.add(randIdx);
      }
      selectedItems = Array.from(indices).map((idx) => pool[idx]);
    } else {
      const offsetParam = request.nextUrl.searchParams.get('offset');
      const page = Math.max(1, parseInt(request.nextUrl.searchParams.get('page') || '1', 10));
      startOffset = offsetParam !== null ? parseInt(offsetParam, 10) : (page - 1) * limit;
      selectedItems = pool.slice(startOffset, startOffset + limit);
    }

    let cachedPartitionKey: string | null = null;
    let cachedPartitionData: any = null;
    const loadPartition = (lvl: string) => {
      const key = (lvl || 'N5').toLowerCase();
      if (cachedPartitionKey !== key) {
        cachedPartitionKey = key;
        const p = getDatabaseFilePath(`sentences-${key}.json`);
        if (fs.existsSync(p)) {
          try {
            cachedPartitionData = JSON.parse(fs.readFileSync(p, 'utf-8'));
          } catch (e) {
            cachedPartitionData = {};
          }
        } else {
          cachedPartitionData = {};
        }
      }
      return cachedPartitionData;
    };

    // 5. Enrich each item with sentence formulas and particle tips
    const enriched = selectedItems.map((item) => {
      if (!item.exampleSentences || item.exampleSentences.length === 0) {
        const sentMap = loadPartition(item.jlpt || 'N5');
        if (sentMap && sentMap[item.id]) {
          item.exampleSentences = sentMap[item.id];
        }
      }
      const combo = deriveSentenceCombo(item);
      const { formula, particles, forgeTip } = deriveSentenceFormula(item, combo);
      const primarySentence = combo.naturalSentence;
      const realSentences = getRealExampleSentences(item as any);

      return {
        id: item.id,
        word: item.word,
        reading: item.reading,
        romaji: item.romaji,
        meanings: item.meanings,
        partOfSpeech: item.partOfSpeech,
        jlpt: item.jlpt,
        category: item.categoryTitle || 'Daily Life',
        formula,
        particles,
        forgeTip,
        combo,
        exampleJapanese: primarySentence.japanese,
        exampleReading: primarySentence.reading,
        exampleRomaji: primarySentence.romaji,
        exampleEnglish: primarySentence.english,
        additionalSentences: realSentences.slice(1)
      };
    });

    return NextResponse.json({
      items: enriched,
      total: totalMatches,
      hasMore: startOffset + limit < totalMatches,
      counts: {
        total: all.length,
        nouns: categorized.nouns.length,
        actions: categorized.actions.length,
        adjectives: categorized.adjectives.length,
        expressions: categorized.expressions.length
      }
    });
  } catch (error) {
    if ((error as any)?.digest?.startsWith('NEXT_')) {
      throw error;
    }
    console.error('Error querying daily words API:', error);
    return NextResponse.json({ error: 'Failed to query words' }, { status: 500 });
  }
}
