import { VerbEntry } from '@/types';
import { ExampleSentenceItem } from '@/shared/lib/sentence-engine';

/**
 * Personalized Kid-Friendly Verb Sentence Generator
 * Replaces generic templates ("毎日、これを食べます") with personalized,
 * authentic everyday scenarios tailored specifically to each verb's meaning.
 */

interface VerbScenarioContext {
  naturalObjectJa: string;
  naturalObjectReading: string;
  naturalObjectRomaji: string;
  naturalObjectEn: string;
  actionEn: string;
  pastEn: string;
}

const IRREGULAR_PAST: Record<string, string> = {
  'go': 'went', 'come': 'came', 'run': 'ran', 'swim': 'swam', 'meet': 'met',
  'see': 'saw', 'eat': 'ate', 'drink': 'drank', 'sleep': 'slept', 'wake': 'woke',
  'read': 'read', 'write': 'wrote', 'sing': 'sang', 'buy': 'bought', 'sell': 'sold',
  'speak': 'spoke', 'tell': 'told', 'stand': 'stood', 'sit': 'sat', 'bring': 'brought',
  'take': 'took', 'make': 'made', 'hear': 'heard', 'find': 'found', 'give': 'gave',
  'know': 'knew', 'think': 'thought', 'fly': 'flew', 'fall': 'fell', 'draw': 'drew',
  'cut': 'cut', 'put': 'put', 'teach': 'taught', 'learn': 'learned', 'feel': 'felt',
  'leave': 'left', 'wear': 'wore', 'ride': 'rode', 'drive': 'drove', 'hold': 'held',
  'say': 'said', 'get': 'got', 'forget': 'forgot', 'understand': 'understood',
  'wake up': 'woke up', 'listen': 'listened', 'look': 'looked', 'watch': 'watched'
};

function getEnglishPast(verb: string): string {
  const v = verb.toLowerCase().trim();
  if (IRREGULAR_PAST[v]) return IRREGULAR_PAST[v];
  if (v.endsWith('e')) return `${verb}d`;
  if (v.endsWith('y') && !/[aeiou]y$/.test(v)) return `${verb.slice(0, -1)}ied`;
  return `${verb}ed`;
}

function getVerbScenario(verb: VerbEntry): VerbScenarioContext {
  const k = verb.kanji;
  const m = verb.meaning.toLowerCase();

  // 1. Eating / Food
  if (k === '食べる' || m.includes('eat')) {
    return {
      naturalObjectJa: 'あかい りんご を ',
      naturalObjectReading: 'あかい りんご を ',
      naturalObjectRomaji: 'akai ringo o ',
      naturalObjectEn: 'a sweet red apple',
      actionEn: 'eat',
      pastEn: 'ate'
    };
  }

  // 2. Drinking / Liquids
  if (k === '飲む' || m.includes('drink')) {
    return {
      naturalObjectJa: 'つめたい ぎゅうにゅう を ',
      naturalObjectReading: 'つめたい ぎゅうにゅう を ',
      naturalObjectRomaji: 'tsumetai gyuunyuu o ',
      naturalObjectEn: 'cold milk',
      actionEn: 'drink',
      pastEn: 'drank'
    };
  }

  // 3. Sleeping & Rest
  if (k === '寝る' || m.includes('sleep') || m.includes('bed')) {
    return {
      naturalObjectJa: 'あたたかい ベッド で ',
      naturalObjectReading: 'あたたかい ベッド で ',
      naturalObjectRomaji: 'atatakai beddo de ',
      naturalObjectEn: 'in the cozy bed',
      actionEn: 'sleep',
      pastEn: 'slept'
    };
  }

  // 4. Waking up
  if (k === '起きる' || m.includes('wake')) {
    return {
      naturalObjectJa: 'あさ 七時 に ',
      naturalObjectReading: 'あさ しちじ に ',
      naturalObjectRomaji: 'asa shichi-ji ni ',
      naturalObjectEn: 'at seven in the morning',
      actionEn: 'wake up',
      pastEn: 'woke up'
    };
  }

  // 5. Seeing / Watching
  if (k === '見る' || m.includes('see') || m.includes('watch') || m.includes('look')) {
    return {
      naturalObjectJa: 'きれいな にじ を ',
      naturalObjectReading: 'きれいな にじ を ',
      naturalObjectRomaji: 'kireina niji o ',
      naturalObjectEn: 'the pretty rainbow',
      actionEn: 'look at',
      pastEn: 'looked at'
    };
  }

  // 6. Hearing / Listening
  if (k === '聞く' || m.includes('hear') || m.includes('listen')) {
    return {
      naturalObjectJa: 'たのしい おんがく を ',
      naturalObjectReading: 'たのしい おんがく を ',
      naturalObjectRomaji: 'tanoshii ongaku o ',
      naturalObjectEn: 'cheerful music',
      actionEn: 'listen to',
      pastEn: 'listened to'
    };
  }

  // 7. Speaking / Talking
  if (k === '話す' || m.includes('speak') || m.includes('talk')) {
    return {
      naturalObjectJa: 'ともだち と にほんご で ',
      naturalObjectReading: 'ともだち と にほんご で ',
      naturalObjectRomaji: 'tomodachi to nihongo de ',
      naturalObjectEn: 'with friends in Japanese',
      actionEn: 'talk',
      pastEn: 'talked'
    };
  }

  // 8. Saying
  if (k === '言う' || m.includes('say')) {
    return {
      naturalObjectJa: '「おはよう」と えがお で ',
      naturalObjectReading: '「おはよう」と えがお で ',
      naturalObjectRomaji: '"ohayou" to egao de ',
      naturalObjectEn: '"good morning" with a smile',
      actionEn: 'say',
      pastEn: 'said'
    };
  }

  // 9. Reading
  if (k === '読む' || m.includes('read')) {
    return {
      naturalObjectJa: 'どうぶつ の えほん を ',
      naturalObjectReading: 'どうぶつ の えほん を ',
      naturalObjectRomaji: 'doubutsu no ehon o ',
      naturalObjectEn: 'an animal picture book',
      actionEn: 'read',
      pastEn: 'read'
    };
  }

  // 10. Writing / Drawing
  if (k === '書く' || k === '描く' || m.includes('write') || m.includes('draw')) {
    return {
      naturalObjectJa: 'クレヨン で なまえ を ',
      naturalObjectReading: 'クレヨン で なまえ を ',
      naturalObjectRomaji: 'kureyon de namae o ',
      naturalObjectEn: 'my name with crayons',
      actionEn: 'write',
      pastEn: 'wrote'
    };
  }

  // 11. Going / Walking / Running
  if (k === '行く' || m.includes('go')) {
    return {
      naturalObjectJa: 'みどりの こうえん へ ',
      naturalObjectReading: 'みどりの こうえん へ ',
      naturalObjectRomaji: 'midori no kouen e ',
      naturalObjectEn: 'to the green park',
      actionEn: 'go',
      pastEn: 'went'
    };
  }
  if (k === '来る' || m.includes('come')) {
    return {
      naturalObjectJa: 'かわいい こいぬ が ',
      naturalObjectReading: 'かわいい こいぬ が ',
      naturalObjectRomaji: 'kawaii koinu ga ',
      naturalObjectEn: 'a cute puppy',
      actionEn: 'come over',
      pastEn: 'came over'
    };
  }
  if (k === '走る' || m.includes('run')) {
    return {
      naturalObjectJa: 'ひろい しばふ を ',
      naturalObjectReading: 'ひろい しばふ を ',
      naturalObjectRomaji: 'hiroi shibafu o ',
      naturalObjectEn: 'across the wide grassy lawn',
      actionEn: 'run',
      pastEn: 'ran'
    };
  }
  if (k === '歩く' || m.includes('walk')) {
    return {
      naturalObjectJa: 'おかあさん と て を つないで ',
      naturalObjectReading: 'おかあさん と て を つないで ',
      naturalObjectRomaji: 'okaasan to te o tsunaide ',
      naturalObjectEn: 'holding hands with mom',
      actionEn: 'walk',
      pastEn: 'walked'
    };
  }

  // 12. Playing
  if (k === '遊ぶ' || m.includes('play')) {
    return {
      naturalObjectJa: 'みんな で ブロック で ',
      naturalObjectReading: 'みんな で ブロック で ',
      naturalObjectRomaji: 'minna de burokku de ',
      naturalObjectEn: 'with blocks together with everyone',
      actionEn: 'play',
      pastEn: 'played'
    };
  }

  // 13. Buying
  if (k === '買う' || m.includes('buy')) {
    return {
      naturalObjectJa: 'すきな おかし を ',
      naturalObjectReading: 'すきな おかし を ',
      naturalObjectRomaji: 'sukina okashi o ',
      naturalObjectEn: 'my favorite snack',
      actionEn: 'buy',
      pastEn: 'bought'
    };
  }

  // 14. Washing
  if (k === '洗う' || m.includes('wash')) {
    return {
      naturalObjectJa: 'ごはん の まえ に て を ',
      naturalObjectReading: 'ごはん の まえ に て を ',
      naturalObjectRomaji: 'gohan no mae ni te o ',
      naturalObjectEn: 'hands clean before dinner',
      actionEn: 'wash',
      pastEn: 'washed'
    };
  }

  // 15. Smiling / Laughing
  if (k === '笑う' || m.includes('laugh') || m.includes('smile')) {
    return {
      naturalObjectJa: 'たのしい おはなし で ニコニコ ',
      naturalObjectReading: 'たのしい おはなし で ニコニコ ',
      naturalObjectRomaji: 'tanoshii ohanashi de nikoniko ',
      naturalObjectEn: 'happily with a big smile at the funny story',
      actionEn: 'laugh',
      pastEn: 'laughed'
    };
  }

  // 16. Opening / Closing
  if (k === '開ける' || m.includes('open')) {
    return {
      naturalObjectJa: 'プレゼント の はこ を ',
      naturalObjectReading: 'プレゼント の はこ を ',
      naturalObjectRomaji: 'purezento no hako o ',
      naturalObjectEn: 'the birthday present box',
      actionEn: 'open',
      pastEn: 'opened'
    };
  }
  if (k === '閉める' || m.includes('close') || m.includes('shut')) {
    return {
      naturalObjectJa: 'さむい ので まど を ',
      naturalObjectReading: 'さむい ので まど を ',
      naturalObjectRomaji: 'samui node mado o ',
      naturalObjectEn: 'the window because it is chilly',
      actionEn: 'shut',
      pastEn: 'shut'
    };
  }

  // 17. Waiting
  if (k === '待つ' || m.includes('wait')) {
    return {
      naturalObjectJa: 'ブランコ の じゅんばん を ',
      naturalObjectReading: 'ブランコ の じゅんばん を ',
      naturalObjectRomaji: 'buranko no junban o ',
      naturalObjectEn: 'for my turn at the playground swing',
      actionEn: 'wait',
      pastEn: 'waited'
    };
  }

  // 18. Meeting Friends
  if (k === '会う' || m.includes('meet')) {
    return {
      naturalObjectJa: 'えき の まえ で ともだち に ',
      naturalObjectReading: 'えき の まえ で ともだち に ',
      naturalObjectRomaji: 'eki no mae de tomodachi ni ',
      naturalObjectEn: 'my friend in front of the station',
      actionEn: 'meet',
      pastEn: 'met'
    };
  }

  // 19. Singing
  if (k === '歌う' || m.includes('sing')) {
    return {
      naturalObjectJa: 'げんき に たのしい うた を ',
      naturalObjectReading: 'げんき に たのしい うた を ',
      naturalObjectRomaji: 'genki ni tanoshii uta o ',
      naturalObjectEn: 'a cheerful song happily',
      actionEn: 'sing',
      pastEn: 'sang'
    };
  }

  // 20. Dancing
  if (k === '踊る' || m.includes('dance')) {
    return {
      naturalObjectJa: 'リズム に あわせて たのしく ',
      naturalObjectReading: 'リズム に あわせて たのしく ',
      naturalObjectRomaji: 'rizumu ni awasete tanoshiku ',
      naturalObjectEn: 'to the happy musical rhythm',
      actionEn: 'dance',
      pastEn: 'danced'
    };
  }

  // 21. Swimming
  if (k === '泳ぐ' || m.includes('swim')) {
    return {
      naturalObjectJa: 'あたたかい プール で すいすい ',
      naturalObjectReading: 'あたたかい プール で すいすい ',
      naturalObjectRomaji: 'atatakai puuru de suisui ',
      naturalObjectEn: 'smoothly in the warm pool',
      actionEn: 'swim',
      pastEn: 'swam'
    };
  }

  // 22. Flying
  if (k === '飛ぶ' || m.includes('fly')) {
    return {
      naturalObjectJa: 'あおい そら を たかく ',
      naturalObjectReading: 'あおい そら を たかく ',
      naturalObjectRomaji: 'aoi sora o takaku ',
      naturalObjectEn: 'high in the blue sky',
      actionEn: 'fly',
      pastEn: 'flew'
    };
  }

  // 23. Standing / Sitting
  if (k === '立つ' || m.includes('stand')) {
    return {
      naturalObjectJa: 'あさ の あいさつ で ピッ と ',
      naturalObjectReading: 'あさ の あいさつ で ピッ と ',
      naturalObjectRomaji: 'asa no aisatsu de pit to ',
      naturalObjectEn: 'up straight for morning greeting',
      actionEn: 'stand',
      pastEn: 'stood'
    };
  }
  if (k === '座る' || m.includes('sit')) {
    return {
      naturalObjectJa: 'ふかふか の イス に ',
      naturalObjectReading: 'ふかふか の イス に ',
      naturalObjectRomaji: 'fukafuka no isu ni ',
      naturalObjectEn: 'on the soft comfy chair',
      actionEn: 'sit',
      pastEn: 'sat'
    };
  }

  // 24. Cooking / Making
  if (k === '作る' || m.includes('make') || m.includes('cook')) {
    return {
      naturalObjectJa: 'おいしい おべんとう を ',
      naturalObjectReading: 'おいしい おべんとう を ',
      naturalObjectRomaji: 'oishii obentou o ',
      naturalObjectEn: 'a delicious lunchbox',
      actionEn: 'make',
      pastEn: 'made'
    };
  }

  // 25. Helping
  if (k === '手伝う' || m.includes('help')) {
    return {
      naturalObjectJa: 'おかあさん の おそうじ を ',
      naturalObjectReading: 'おかあさん の おそうじ を ',
      naturalObjectRomaji: 'okaasan no osouji o ',
      naturalObjectEn: 'mom with tidy-up time',
      actionEn: 'help',
      pastEn: 'helped'
    };
  }

  // 26. Remembering / Forgetting
  if (k === '覚える' || m.includes('remember') || m.includes('memorize')) {
    return {
      naturalObjectJa: 'あたらしい ひらがな を ',
      naturalObjectReading: 'あたらしい ひらがな を ',
      naturalObjectRomaji: 'atarashii hiragana o ',
      naturalObjectEn: 'the new hiragana letter',
      actionEn: 'remember',
      pastEn: 'remembered'
    };
  }
  if (k === '忘れる' || m.includes('forget')) {
    return {
      naturalObjectJa: 'だいじな かさ を ',
      naturalObjectReading: 'だいじな かさ を ',
      naturalObjectRomaji: 'daijina kasa o ',
      naturalObjectEn: 'my umbrella by mistake',
      actionEn: 'forget',
      pastEn: 'forgot'
    };
  }

  // 27. Teaching / Learning
  if (k === '教える' || m.includes('teach')) {
    return {
      naturalObjectJa: 'ともだち に おりがみ を ',
      naturalObjectReading: 'ともだち に おりがみ を ',
      naturalObjectRomaji: 'tomodachi ni origami o ',
      naturalObjectEn: 'how to fold origami to my friend',
      actionEn: 'teach',
      pastEn: 'taught'
    };
  }
  if (k === '習う' || m.includes('learn')) {
    return {
      naturalObjectJa: 'せんせい から ピアノ を ',
      naturalObjectReading: 'せんせい から ピアノ を ',
      naturalObjectRomaji: 'sensei kara piano o ',
      naturalObjectEn: 'piano songs from the teacher',
      actionEn: 'learn',
      pastEn: 'learned'
    };
  }

  // 28. Resting
  if (k === '休む' || m.includes('rest')) {
    return {
      naturalObjectJa: 'き の こかげ で ゆっくり ',
      naturalObjectReading: 'き の こかげ で ゆっくり ',
      naturalObjectRomaji: 'ki no kokage de yukkuri ',
      naturalObjectEn: 'in the cool tree shade',
      actionEn: 'rest',
      pastEn: 'rested'
    };
  }

  // 29. Returning Home
  if (k === '帰る' || m.includes('return') || m.includes('go home')) {
    return {
      naturalObjectJa: 'ゆうがた に おうち へ ',
      naturalObjectReading: 'ゆうがた に おうち へ ',
      naturalObjectRomaji: 'yuugata ni ouchi e ',
      naturalObjectEn: 'home in the evening',
      actionEn: 'return',
      pastEn: 'returned'
    };
  }

  // Default intelligent fallback based on transitivity
  const actionClean = verb.meaning.replace(/^to\s+/i, '').split('/')[0].trim();
  const isTrans = verb.transitivity.includes('Transitive');
  const pastClean = getEnglishPast(actionClean);

  if (isTrans) {
    return {
      naturalObjectJa: 'これ を たいせつ に ',
      naturalObjectReading: 'これ を たいせつ に ',
      naturalObjectRomaji: 'kore o taisetsu ni ',
      naturalObjectEn: 'this carefully',
      actionEn: actionClean,
      pastEn: pastClean
    };
  } else {
    return {
      naturalObjectJa: 'こうえん で たのしく ',
      naturalObjectReading: 'こうえん で たのしく ',
      naturalObjectRomaji: 'kouen de tanoshiku ',
      naturalObjectEn: 'happily in the park',
      actionEn: actionClean,
      pastEn: pastClean
    };
  }
}

/**
 * Generates 10 personalized, easy-to-read, authentic everyday sentences for any verb.
 */
export function getPersonalizedVerbExamples(verb: VerbEntry): ExampleSentenceItem[] {
  const sc = getVerbScenario(verb);
  const c = verb.conjugations;

  return [
    {
      contextNote: 'Everyday Routine (Polite Present)',
      japanese: `まいあさ、${sc.naturalObjectJa}${c.polite.japanese}。`,
      reading: `まいあさ、${sc.naturalObjectReading}${c.polite.japanese}。`,
      romaji: `Maiasa, ${sc.naturalObjectRomaji}${c.polite.romaji}.`,
      english: `Every morning, I ${sc.actionEn} ${sc.naturalObjectEn}.`
    },
    {
      contextNote: 'Yesterday Memory (Polite Past)',
      japanese: `きのう、${sc.naturalObjectJa}${c.pastPolite.japanese}。`,
      reading: `きのう、${sc.naturalObjectReading}${c.pastPolite.japanese}。`,
      romaji: `Kinou, ${sc.naturalObjectRomaji}${c.pastPolite.romaji}.`,
      english: `Yesterday, I ${sc.pastEn} ${sc.naturalObjectEn}.`
    },
    {
      contextNote: 'Polite Choice (Polite Negative)',
      japanese: `きょう は ${sc.naturalObjectJa}${c.negativePolite.japanese}。`,
      reading: `きょう は ${sc.naturalObjectReading}${c.negativePolite.japanese}。`,
      romaji: `Kyou wa ${sc.naturalObjectRomaji}${c.negativePolite.romaji}.`,
      english: `Today, I will not ${sc.actionEn} ${sc.naturalObjectEn}.`
    },
    {
      contextNote: 'Kind Request (Te-Form)',
      japanese: `いっしょ に ${sc.naturalObjectJa}${c.teForm.japanese} ください。`,
      reading: `いっしょ に ${sc.naturalObjectReading}${c.teForm.japanese} ください。`,
      romaji: `Issho ni ${sc.naturalObjectRomaji}${c.teForm.romaji} kudasai.`,
      english: `Please ${sc.actionEn} ${sc.naturalObjectEn} with me.`
    },
    {
      contextNote: 'Exciting Invitation (Volitional)',
      japanese: `あした、${sc.naturalObjectJa}${c.volitional.japanese}！`,
      reading: `あした、${sc.naturalObjectReading}${c.volitional.japanese}！`,
      romaji: `Ashita, ${sc.naturalObjectRomaji}${c.volitional.romaji}!`,
      english: `Let's ${sc.actionEn} ${sc.naturalObjectEn} tomorrow!`
    },
    {
      contextNote: 'Can Do! (Potential)',
      japanese: `わたし は じょうず に ${sc.naturalObjectJa}${c.potential.japanese}。`,
      reading: `わたし は じょうず に ${sc.naturalObjectReading}${c.potential.japanese}。`,
      romaji: `Watashi wa jouzu ni ${sc.naturalObjectRomaji}${c.potential.romaji}.`,
      english: `I can ${sc.actionEn} ${sc.naturalObjectEn} very nicely!`
    },
    {
      contextNote: 'Happy Timing (Conditional -tara)',
      japanese: `${sc.naturalObjectJa}${c.conditionalTara.japanese}、えがお に なります。`,
      reading: `${sc.naturalObjectReading}${c.conditionalTara.japanese}、えがお に なります。`,
      romaji: `${sc.naturalObjectRomaji}${c.conditionalTara.romaji}, egao ni narimasu.`,
      english: `When I ${sc.actionEn} ${sc.naturalObjectEn}, everyone smiles!`
    },
    {
      contextNote: 'Gentle Tip (Negative Advice)',
      japanese: `あわてないで、ゆっくり ${sc.naturalObjectJa}${c.teForm.japanese} ね。`,
      reading: `あわてないで、ゆっくり ${sc.naturalObjectReading}${c.teForm.japanese} ね。`,
      romaji: `Awatenaide, yukkuri ${sc.naturalObjectRomaji}${c.teForm.romaji} ne.`,
      english: `Take your time and ${sc.actionEn} ${sc.naturalObjectEn} calmly.`
    },
    {
      contextNote: 'Good Feeling (Conditional -ba)',
      japanese: `みんな で ${sc.naturalObjectJa}${c.conditionalBa.japanese}、とても たのしい です。`,
      reading: `みんな で ${sc.naturalObjectReading}${c.conditionalBa.japanese}、とても たのしい です。`,
      romaji: `Minna de ${sc.naturalObjectRomaji}${c.conditionalBa.romaji}, totemo tanoshii desu.`,
      english: `If we ${sc.actionEn} ${sc.naturalObjectEn} together, it is so much fun.`
    },
    {
      contextNote: 'Fun Habit (Dictionary Form)',
      japanese: `やすみ の ひ に ${sc.naturalObjectJa}${c.dictionary.japanese} の が すき です。`,
      reading: `やすみ の ひ に ${sc.naturalObjectReading}${c.dictionary.japanese} の が すき です。`,
      romaji: `Yasumi no hi ni ${sc.naturalObjectRomaji}${c.dictionary.romaji} no ga suki desu.`,
      english: `I love to ${sc.actionEn} ${sc.naturalObjectEn} on holidays!`
    }
  ];
}
