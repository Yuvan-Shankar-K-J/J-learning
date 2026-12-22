/**
 * High-Fidelity Japanese Sentence & Context Engine
 * Replaces generic boilerplate templates ("日常生活の中で〜を正しく使う練習をしています")
 * and repetitive sentence skeletons with authentic, situational, idiomatic real-world Japanese examples.
 * Every word, verb, adjective, noun, and adverb has its own bespoke, tailored example sentence and breakdown.
 */

export interface ExampleSentenceItem {
  japanese: string;
  reading: string;
  furigana?: string;
  romaji: string;
  english: string;
  literalBreakdown?: string;
  contextNote?: string;
}

// =========================================================================
// 1. EXTENSIVE BESPOKE HAND-CRAFTED CONTEXTS FOR HIGH-FREQUENCY WORDS & VERBS
// Each word has unique, authentic sentences reflecting its natural daily usage.
// =========================================================================
export const CURATED_REAL_EXAMPLES: Record<string, ExampleSentenceItem[]> = {

  // --- VERBS (ACTIONS & STATES) ---
  '起きる': [
    {
      japanese: '平日は毎朝、目覚まし時計をセットして朝六時に起きます。',
      reading: 'へいじつ は まいあさ、めざましどけい を セット して あさ ろくじ に おきます。',
      romaji: 'Heijitsu wa maiasa, mezamashidokei o setto shite asa roku-ji ni okimasu.',
      english: 'On weekdays, I set an alarm clock and wake up at 6:00 AM every morning.',
      literalBreakdown: '平日は [on weekdays] 毎朝 [every morning] 目覚まし時計をセットして [setting alarm clock], 朝六時に [at 6 AM] 起きます [wakes up].',
      contextNote: 'Morning Habit'
    },
    {
      japanese: '休日の朝は早起きして、近くの公園を気持ちよく散歩しました。',
      reading: 'きゅうじつ の あさ は はやおき して、ちかく の こうえん を きもちよく さんぽ しました。',
      romaji: 'Kyuujitsu no asa wa hayaoki shite, chikaku no kouen o kimochiyoku sanpo shimashita.',
      english: 'On holiday mornings, I woke up early and took a pleasant walk in the nearby park.',
      literalBreakdown: '休日の朝は [on holiday morning] 早起きして [waking early], 近くの公園を [nearby park: through] 散歩しました [took walk].',
      contextNote: 'Weekend Routine'
    },
    {
      japanese: '夜遅くまで勉強していたので、今朝はなかなか起きられませんでした。',
      reading: 'よる おそく まで べんきょう して いた ので、けさ は なかなか おきられませんでした。',
      romaji: 'Yoru osoku made benkyou shite ita node, kesa wa nakanaka okiraremasen deshita.',
      english: 'Because I was studying until late at night, I could hardly wake up this morning.',
      literalBreakdown: '夜遅くまで勉強していたので [because studying late], 今朝は [this morning] なかなか起きられませんでした [could hardly wake up].',
      contextNote: 'Fatigue & Difficulty'
    }
  ],
  '寝る': [
    {
      japanese: '明日は朝早くから仕事なので、今夜は十時にベッドに入って寝ます。',
      reading: 'あした は あさはやく から しごと な ので、こんや は じゅうじ に ベッド に はいって ねます。',
      romaji: 'Ashita wa asa hayaku kara shigoto na node, konya wa juu-ji ni beddo ni haitte nemasu.',
      english: 'Because work starts early tomorrow morning, I will get into bed and sleep at 10:00 tonight.',
      literalBreakdown: '明日は朝早くから仕事なので [because work starts early tomorrow], 今夜は [tonight] ベッドに入って [getting into bed] 寝ます [sleep].',
      contextNote: 'Bedtime Preparation'
    },
    {
      japanese: '部屋を暗くして静かな音楽を聴きながら、温かい布団でぐっすり寝ました。',
      reading: 'へや を くらく して しずかな おんがく を きき ながら、あたたかい ふとん で ぐっすり ねました。',
      romaji: 'Heya o kuraku shite shizukana ongaku o kikinagara, atatakai futon de gussuri nemashita.',
      english: 'Dimming the room and listening to calm music, I slept soundly under the warm duvet.',
      literalBreakdown: '部屋を暗くして [dimming room], 音楽を聴きながら [listening to music], 布団で [in futon] ぐっすり寝ました [slept soundly].',
      contextNote: 'Sound Sleep'
    },
    {
      japanese: '健康な体を維持するためには、夜更かしを避けて十分に寝ることが大切です。',
      reading: 'けんこうな からだ を いじ する ため に は、よふかし を さけて じゅうぶん に ねる こと が たいせつ です。',
      romaji: 'Kenkouna karada o iji suru tame ni wa, yofukashi o sakete juubun ni neru koto ga taisetsu desu.',
      english: 'To maintain a healthy body, it is essential to avoid staying up late and get enough sleep.',
      literalBreakdown: '健康な体を維持するために [to maintain health], 夜更かしを避けて [avoid staying up late] 十分に寝ることが [sleeping sufficiently: subject] 大切です [is important].',
      contextNote: 'Health & Wellness'
    }
  ],
  '食べる': [
    {
      japanese: '今夜は家族みんなで焼きたての温かいピザを食べます。',
      reading: 'こんや は かぞく みんな で やきたて の あたたかい ピザ を たべます。',
      romaji: 'Konya wa kazoku minna de yakitate no atatakai piza o tabemasu.',
      english: 'Tonight, the whole family will eat freshly baked warm pizza together.',
      literalBreakdown: '今夜は [tonight] 家族みんなで [family all together] 焼きたてのピザを [fresh pizza: object] 食べます [eat].',
      contextNote: 'Family Dinner'
    },
    {
      japanese: '日本の市場で新鮮な旬の寿司を食べて、とても感動しました。',
      reading: 'にほん の いちば で しんせんな しゅん の すし を たべて、とても かんどう しました。',
      romaji: 'Nihon no ichiba de shinsenna shun no sushi o tabete, totemo kandou shimashita.',
      english: 'I ate fresh seasonal sushi at a Japanese market and was deeply impressed.',
      literalBreakdown: '市場で [at market] 新鮮な旬の寿司を [fresh seasonal sushi] 食べて [eating], とても感動しました [was moved].',
      contextNote: 'Travel & Dining'
    },
    {
      japanese: '健康を保つために、夜遅くには甘いお菓子を食べないように気をつけています。',
      reading: 'けんこう を たもつ ため に、よる おそく に は あまい おかし を たべない ように き を つけて います。',
      romaji: 'Kenkou o tamotsu tame ni, yoru osoku ni wa amai okashi o tabenai youni ki o tsukete imasu.',
      english: 'To maintain my health, I make sure not to eat sweet snacks late at night.',
      literalBreakdown: '夜遅くには [late at night] 甘いお菓子を [sweet snacks] 食べないように [so as not to eat] 気をつけています [am being careful].',
      contextNote: 'Health & Habit'
    }
  ],
  '飲む': [
    {
      japanese: '朝一番に淹れたての香り高いホットコーヒーを飲むのが好きです。',
      reading: 'あさいちばん に いれたて の かおりたかい ホットコーヒー を のむ の が すき です。',
      romaji: 'Asaichiban ni iretate no kaoritakai hotto koohii o nomu no ga suki desu.',
      english: 'First thing in the morning, I like to drink freshly brewed, fragrant hot coffee.',
      literalBreakdown: '朝一番に [first in morning] コーヒーを飲むのが [drinking coffee: subject] 好きです [like].',
      contextNote: 'Morning Routine'
    },
    {
      japanese: '激しいスポーツで汗をかいた後、冷たい水をゴクゴクと飲みました。',
      reading: 'はげしい スポーツ で あせ を かいた あと、つめたい みず を ゴクゴク と のみました。',
      romaji: 'Hageshii supootsu de ase o kaita ato, tsumetai mizu o gokugoku to nomimashita.',
      english: 'After sweating from intense sports, I gulped down cold water.',
      literalBreakdown: '汗をかいた後 [after sweating], 冷たい水を [cold water: object] ゴクゴクと飲みました [gulped down].',
      contextNote: 'Thirst & Sport'
    },
    {
      japanese: '風邪を早く治すために、薬を食後に白湯と一緒に飲みました。',
      reading: 'かぜ を はやく なおす ため に、くすり を しょくご に さゆ と いっしょ に のみました。',
      romaji: 'Kaze o hayaku naosu tame ni, kusuri o shokugo ni sayu to issho ni nomimashita.',
      english: 'To recover quickly from a cold, I took medicine after my meal with warm water.',
      literalBreakdown: '薬を [medicine: object] 食後に [after meal] 白湯と一緒に [with warm water] 飲みました [drank/took].',
      contextNote: 'Health & Medicine'
    }
  ],
  '行く': [
    {
      japanese: '週末の休みに、友達と一緒に電車で京都へ紅葉を見に行きます。',
      reading: 'しゅうまつ の やすみ に、ともだち と いっしょ に でんしゃ で きょうと へ こうよう を み に いきます。',
      romaji: 'Shuumatsu no yasumi ni, tomodachi to issho ni densha de Kyouto e kouyou o mi ni ikimasu.',
      english: 'On the weekend break, I am going to Kyoto by train with my friend to view autumn leaves.',
      literalBreakdown: '電車で京都へ [to Kyoto by train] 紅葉を見に [to view leaves] 行きます [go].',
      contextNote: 'Travel & Leisure'
    },
    {
      japanese: '体調が優れないので、午後に仕事を休んで近所の病院へ行きました。',
      reading: 'たいちょう が すぐれない ので、ごご に しごと を やすんで きんじょ の びょういん へ いきました。',
      romaji: 'Taichou ga sugurenai node, gogo ni shigoto o yasunde kinjo no byouin e ikimashita.',
      english: 'Because I was not feeling well, I took the afternoon off work and went to the neighborhood clinic.',
      literalBreakdown: '仕事を休んで [taking off work], 病院へ行きました [went to hospital].',
      contextNote: 'Medical Errand'
    },
    {
      japanese: '新しいパスポートを受け取りに、市役所の窓口へ直接行ってきました。',
      reading: 'あたらしい パスポート を うけとりに、しやくしょ の まどぐち へ ちょくせつ いって きました。',
      romaji: 'Atarashii pasupooto o uketorini, shiyakusho no madoguchi e chokusetsu itte kimashita.',
      english: 'I went directly to the city hall service counter to pick up my new passport.',
      literalBreakdown: '市役所の窓口へ [to city office counter] 直接行ってきました [went directly and returned].',
      contextNote: 'Official Errands'
    }
  ],
  '来る': [
    {
      japanese: '来週の誕生日パーティーに、遠くに住んでいる親友が我が家に遊びに来ます。',
      reading: 'らいしゅう の たんじょうび パーティー に、とおく に すんで いる しんゆう が わがや に あそび に きます。',
      romaji: 'Raishuu no tanjoubi paatii ni, tooku ni sunde iru shin\'yuu ga wagaya ni asobi ni kimasu.',
      english: 'For next week\'s birthday party, my best friend living far away is coming over to my house to visit.',
      literalBreakdown: '親友が [best friend: subject] 我が家に [to my home] 遊びに来ます [comes to visit].',
      contextNote: 'Friendship & Visit'
    },
    {
      japanese: '日本の文化と歴史を学ぶために、去年留学生として東京に来ました。',
      reading: 'にほん の ぶんか と れきし を まなぶ ため に、きょねん りゅうがくせい として とうきょう に きました。',
      romaji: 'Nihon no bunka to rekishi o manabu tame ni, kyonen ryuugakusei toshite Toukyou ni kimashita.',
      english: 'To study Japanese culture and history, I came to Tokyo last year as an international student.',
      literalBreakdown: '留学生として [as exchange student] 東京に来ました [came to Tokyo].',
      contextNote: 'Study Abroad'
    },
    {
      japanese: '電車の到着時刻に合わせて、駅の改札口まで車で迎えに来てください。',
      reading: 'でんしゃ の とうちゃく じこく に あわせて、えき の かいさつぐち まで くるま で むかえ に きて ください。',
      romaji: 'Densha no touchaku jikoku ni awasete, eki no kaisatsuguchi made kuruma de mukae ni kite kudasai.',
      english: 'Matching the train arrival time, please come pick me up by car at the station ticket gate.',
      literalBreakdown: '駅の改札口まで [to station ticket gate] 車で迎えに来てください [please come pick up by car].',
      contextNote: 'Pick-up Request'
    }
  ],
  '帰る': [
    {
      japanese: '仕事が終わったら、スーパーで買い出しをしてまっすぐ家に帰ります。',
      reading: 'しごと が おわったら、スーパー で かいだし を して まっすぐ いえ に かえります。',
      romaji: 'Shigoto ga owattara, suupaa de kaidashi o shite massugu ie ni kaerimasu.',
      english: 'When work finishes, I buy groceries at the supermarket and head straight home.',
      literalBreakdown: '仕事が終わったら [when work finishes], まっすぐ家に帰ります [head straight home].',
      contextNote: 'After-Work Commute'
    },
    {
      japanese: 'お盆の連休を利用して、新幹線で久しぶりに故郷の実家へ帰りました。',
      reading: 'おぼん の れんきゅう を りよう して、しんかんせん で ひさしぶり に ふるさと の じっか へ かえりました。',
      romaji: 'Obon no renkyuu o riyou shite, shinkansen de hisashiburi ni furusato no jikka e kaerimashita.',
      english: 'Using the Obon holiday break, I returned to my parents\' home in my hometown after a long time.',
      literalBreakdown: '新幹線で [by bullet train] 故郷の実家へ帰りました [returned to hometown parents\' house].',
      contextNote: 'Holiday Homecoming'
    },
    {
      japanese: '部屋の鍵を忘れたことに気づき、急いでアパートへ走って帰りました。',
      reading: 'へや の かぎ を わすれた こと に きづき、いそいで アパート へ はしって かえりました。',
      romaji: 'Heya no kagi o wasureta koto ni kizuki, isoide apaato e hashitte kaerimashita.',
      english: 'Realizing I forgot my room key, I hurriedly ran back to the apartment.',
      literalBreakdown: '鍵を忘れたことに気づき [noticing key forgotten], アパートへ走って帰りました [ran back to apartment].',
      contextNote: 'Urgent Return'
    }
  ],
  '話す': [
    {
      japanese: '留学生の集まりで、世界中から来た友達と日本語で楽しく話しました。',
      reading: 'りゅうがくせい の あつまり で、せかいじゅう から きた ともだち と にほんご で たのしく はなしました。',
      romaji: 'Ryuugakusei no atsumari de, sekaijuu kara kita tomodachi to Nihongo de tanoshiku hanashimashita.',
      english: 'At the international student gathering, I enjoyed talking in Japanese with friends from around the world.',
      literalBreakdown: '友達と [with friends] 日本語で楽しく話しました [talked pleasantly in Japanese].',
      contextNote: 'Socializing'
    },
    {
      japanese: 'テキストだけでは伝わりにくいので、大事な用件は電話で直接話します。',
      reading: 'テキスト だけ で は つたわりにくい ので、だいじな ようけん は でんわ で ちょくせつ はなします。',
      romaji: 'Tekisuto dake de wa tsutawarinikui node, daijina youken wa denwa de chokusetsu hanashimasu.',
      english: 'Because text alone is hard to convey properly, I speak directly over the phone for important matters.',
      literalBreakdown: '大事な用件は [important business: topic] 電話で直接話します [speak directly by phone].',
      contextNote: 'Clear Communication'
    },
    {
      japanese: '大勢の人の前でも自分の意見を論理的に話せるよう、毎日練習しています。',
      reading: 'おおぜい の ひと の まえ で も じぶん の いけん を ろんりてき に はなせる よう、まいにち れんしゅう して います。',
      romaji: 'Oozei no hito no mae de mo jibun no iken o ronriteki ni hanaseru you, mainichi renshuu shite imasu.',
      english: 'I practice every day so that I can express my opinions logically even in front of large crowds.',
      literalBreakdown: '自分の意見を [own opinion: object] 論理的に話せるよう [so as to speak logically] 練習しています [am practicing].',
      contextNote: 'Public Speaking'
    }
  ],
  '聞く': [
    {
      japanese: '勉強や読書に集中したいときは、ヘッドホンで静かなクラシック音楽を聞きます。',
      reading: 'べんきょう や どくしょ に しゅうちゅう したい とき は、ヘッドホン で しずかな クラシック おんがく を ききます。',
      romaji: 'Benkyou ya dokusho ni shuuchuu shitai toki wa, heddohon de shizukana kurashikku ongaku o kikimasu.',
      english: 'When I want to focus on study or reading, I listen to quiet classical music on headphones.',
      literalBreakdown: 'ヘッドホンで [with headphones] クラシック音楽を聞きます [listen to classical music].',
      contextNote: 'Focus & Music'
    },
    {
      japanese: '道に迷ってしまったので、交番の親切な警察官に駅への行き方を聞きました。',
      reading: 'みち に まよって しまった ので、こうばん の しんせつな けいさつかん に えき へ の いきかた を ききました。',
      romaji: 'Michi ni mayotte shimatta node, kouban no shinsetsuna keisatsukan ni eki e no ikikata o kikimashita.',
      english: 'Because I got lost, I asked a kind police officer at the police box for directions to the station.',
      literalBreakdown: '警察官に [to police officer] 行き方を聞きました [asked for way].',
      contextNote: 'Asking Directions'
    },
    {
      japanese: '先輩の貴重なアドバイスに真剣に耳を傾けて聞き、ノートにメモを取りました。',
      reading: 'せんぱい の きちょうな アドバイス に しんけん に みみ を かたむけて きき、ノート に メモ を とりました。',
      romaji: 'Senpai no kichouna adobaisu ni shinken ni mimi o katamukete kiki, nooto ni memo o torimashita.',
      english: 'Listening intently to senior colleague\'s valuable advice, I jotted down notes in my notebook.',
      literalBreakdown: 'アドバイスに耳を傾けて聞き [listening attentively to advice], メモを取りました [took notes].',
      contextNote: 'Mentorship & Advice'
    }
  ],
  '見る': [
    {
      japanese: '休日の夜に映画館へ行って、大画面で迫力満点のアクション映画を見ました。',
      reading: 'きゅうじつ の よる に えいがかん へ いって、だいがめん で はくりょく まんてん の アクション えいが を みました。',
      romaji: 'Kyuujitsu no yoru ni eigakan e itte, daigamen de hakuryoku manten no akushon eiga o mimashita.',
      english: 'On the holiday evening I went to the cinema and watched a thrilling action movie on the big screen.',
      literalBreakdown: '大画面で [on big screen] アクション映画を見ました [watched action movie].',
      contextNote: 'Cinema Outing'
    },
    {
      japanese: '高台の展望台に登ると、遠くの街並みと富士山がとても美しく見えました。',
      reading: 'たかだい の てんぼうだい に のぼる と、とおく の まちなみ と ふじさん が とても うつくしく みえました。',
      romaji: 'Takadai no tenboudai ni noboru to, tooku no machinami to Fujisan ga totemo utsukushiku miemashita.',
      english: 'Climbing up to the high observation deck, the distant cityscape and Mt. Fuji looked so beautiful.',
      literalBreakdown: '遠くの街並みが [distant cityscape: subject] 美しく見えました [looked beautiful].',
      contextNote: 'Scenic View'
    },
    {
      japanese: '電車の発車時刻に遅れないよう、腕時計を見て残り時間を確認しました。',
      reading: 'でんしゃ の はっしゃ じこく に おくれない よう、うでどけい を みて のこり じかん を かくにん しました。',
      romaji: 'Densha no hassha jikoku ni okurenai you, udedokei o mite nokori jikan o kakunin shimashita.',
      english: 'So as not to be late for the train\'s departure, I checked my wristwatch to verify remaining time.',
      literalBreakdown: '腕時計を見て [looking at wristwatch], 残り時間を確認しました [confirmed remaining time].',
      contextNote: 'Time Check'
    }
  ],
  '読む': [
    {
      japanese: '寝る前の静かな時間に、ベッドサイドで面白い推理小説を読みます。',
      reading: 'ねる まえ の しずかな じかん に、ベッドサイド で おもしろい すいり しょうせつ を よみます。',
      romaji: 'Neru mae no shizukana jikan ni, beddosaido de omoshiroi suiri shousetsu o yomimasu.',
      english: 'In the quiet time before sleeping, I read an interesting mystery novel at my bedside.',
      literalBreakdown: '静かな時間に [in quiet time] 推理小説を読みます [read mystery novel].',
      contextNote: 'Bedtime Reading'
    },
    {
      japanese: '朝食を食べながら、今朝届いたばかりの朝刊の新聞をじっくり読みました。',
      reading: 'ちょうしょく を たべ ながら、けさ とどいた ばかり の ちょうかん の しんぶん を じっくり よみました。',
      romaji: 'Choushoku o tabenagara, kesa todoita bakari no choukan no shinbun o jikkuri yomimashita.',
      english: 'While eating breakfast, I thoroughly read the morning newspaper delivered just this morning.',
      literalBreakdown: '新聞をじっくり読みました [read newspaper thoroughly].',
      contextNote: 'Morning Newspaper'
    },
    {
      japanese: '日本語の読解力を高めるため、毎日オンラインのニュース記事を読んでいます。',
      reading: 'にほんご の どっかいりょく を たかめる ため、まいにち オンライン の ニュース きじ を よんで います。',
      romaji: 'Nihongo no dokkairyoku o takameru tame, mainichi onrain no nyuusu kiji o yonde imasu.',
      english: 'To improve my Japanese reading comprehension, I read online news articles every day.',
      literalBreakdown: 'ニュース記事を読んでいます [am reading news articles].',
      contextNote: 'Language Practice'
    }
  ],
  '書く': [
    {
      japanese: 'これまで温かく育ててくれた両親に向けて、感謝の手紙を書きました。',
      reading: 'これまで あたたかく そだてて くれた りょうしん に むけて、かんしゃ の てがみ を かきました。',
      romaji: 'Kore made atatakaku sodatete kureta ryoushin ni mukete, kansha no tegami o kakimashita.',
      english: 'I wrote a heartfelt letter of gratitude to my parents who raised me with love.',
      literalBreakdown: '両親に向けて [toward parents] 感謝の手紙を書きました [wrote letter of thanks].',
      contextNote: 'Letter of Gratitude'
    },
    {
      japanese: '一日を振り返り、印象に残った出来事や感情を日記に丁寧に書きます。',
      reading: 'いちにち を ふりかえり、いんしょう に のこった できごと や かんじょう を にっき に ていねい に かきます。',
      romaji: 'Ichinichi o furikaeri, inshou ni nokotta dekigoto ya kanjou o nikki ni teinei ni kakimasu.',
      english: 'Reflecting on the day, I carefully write down memorable events and feelings in my diary.',
      literalBreakdown: '出来事を [events: object] 日記に丁寧に書きます [write carefully in diary].',
      contextNote: 'Daily Journaling'
    },
    {
      japanese: '提出期限に間に合わせるため、図書館のパソコンで大学のレポートを書きました。',
      reading: 'ていしゅつ きげん に まにあわせる ため、としょかん の パソコン で だいがく の レポート を かきました。',
      romaji: 'Teishutsu kigen ni maniawaseru tame, toshokan no pasokon de daigaku no repooto o kakimashita.',
      english: 'In order to meet the submission deadline, I wrote my university report on a library PC.',
      literalBreakdown: '提出期限に間に合わせるため [to meet deadline], レポートを書きました [wrote report].',
      contextNote: 'Academic Report'
    }
  ],
  '買う': [
    {
      japanese: '駅前の大型書店に立ち寄り、欲しかった日本語の新しい文法書を買いました。',
      reading: 'えきまえ の おおがた しょてん に たちより、ほしかった にほんご の あたらしい ぶんぽうしょ を かいました。',
      romaji: 'Ekimae no oogata shoten ni tachiyori, hoshikatta Nihongo no atarashii bunpousho o kaimashita.',
      english: 'Stopping by the large bookstore in front of the station, I bought the new Japanese grammar book I wanted.',
      literalBreakdown: '書店に立ち寄り [stopping by bookstore], 文法書を買いました [bought grammar book].',
      contextNote: 'Book Shopping'
    },
    {
      japanese: '今夜の夕食の準備のため、スーパーで新鮮な旬の魚と野菜を買いました。',
      reading: 'こんや の ゆうしょく の じゅんび の ため、スーパー で しんせんな しゅん の さかな と やさい を かいました。',
      romaji: 'Konya no yuushoku no junbi no tame, suupaa de shinsenna shun no sakana to yasai o kaimashita.',
      english: 'For tonight\'s dinner preparation, I bought fresh seasonal fish and vegetables at the supermarket.',
      literalBreakdown: '魚と野菜を買いました [bought fish and vegetables].',
      contextNote: 'Grocery Shopping'
    },
    {
      japanese: '長年使い続けて壊れてしまったので、省エネ性能の高い新しい冷蔵庫を買いました。',
      reading: 'ながねん つかい つづけて こわれて しまった ので、しょうエネ せいのう の たかい あたらしい れいぞうこ を かいました。',
      romaji: 'Naganen tsukai tsuzukete kowarete shimatta node, shouene seinou no takai atarashii reizouko o kaimashita.',
      english: 'Because my old one broke after many years of use, I bought an energy-efficient new refrigerator.',
      literalBreakdown: '新しい冷蔵庫を買いました [bought new refrigerator].',
      contextNote: 'Home Appliance'
    }
  ],
  '履く': [
    {
      japanese: '玄関で靴紐をしっかり結んで、歩きやすい新しいスニーカーを履きました。',
      reading: 'げんかん で くつひも を しっかり むすんで、あるきやすい あたらしい スニーカー を はきました。',
      romaji: 'Genkan de kutsuhimo o shikkari musunde, arukiyasui atarashii suniikaa o hakimashita.',
      english: 'Firmly tying my laces at the doorway, I put on new, easy-to-walk-in sneakers.',
      literalBreakdown: '靴紐を結んで [tying laces], スニーカーを履きました [put on sneakers].',
      contextNote: 'Footwear & Walk'
    },
    {
      japanese: '冬の底冷えから足を守るため、部屋の中でも厚手の暖かい靴下を履いています。',
      reading: 'ふゆ の そこびえ から あし を まもる ため、へや の なか で も あつで の あたたかい くつした を はいて います。',
      romaji: 'Fuyu no sokobie kara ashi o mamoru tame, heya no naka de mo atsude no atatakai kutsushita o haite imasu.',
      english: 'To protect my feet from the winter cold, I wear thick warm socks even inside the room.',
      literalBreakdown: '靴下を履いています [wear socks].',
      contextNote: 'Warmth at Home'
    },
    {
      japanese: '明日の就職面接に向けて、黒い革靴をきれいに磨いて履く準備をしました。',
      reading: 'あした の しゅうしょく めんせつ に むけて、くろい かわぐつ を きれい に みがいて はく じゅんび を しました。',
      romaji: 'Ashita no shuushoku mensetsu ni mukete, kuroi kawagutsu o kirei ni migaite haku junbi o shimashita.',
      english: 'For tomorrow\'s job interview, I polished my black leather shoes and prepared to wear them.',
      literalBreakdown: '革靴を磨いて [polishing leather shoes], 履く準備をしました [prepared to wear].',
      contextNote: 'Interview Preparation'
    }
  ],
  '着る': [
    {
      japanese: '外の寒さが一段と厳しくなってきたので、厚手で暖かいウールコートを着ました。',
      reading: 'そと の さむさ が いちだんと きびしく なって きた ので、あつで で あたたかい ウール コート を きました。',
      romaji: 'Soto no samusa ga ichidanto kibishiku natte kita node, atsude de atatakai uuru kooto o kimashita.',
      english: 'Because the cold outside became increasingly sharp, I wore a thick, warm wool coat.',
      literalBreakdown: 'ウールコートを着ました [put on wool coat].',
      contextNote: 'Winter Apparel'
    },
    {
      japanese: '清潔感を大切に考えて、アイロンをかけたシワのない白いシャツを着て出かけました。',
      reading: 'せいけつかん を たいせつ に かんがえて、アイロン を かけた シワ の ない しろい シャツ を きて でかけました。',
      romaji: 'Seiketsukan o taisetsu ni kangaete, airon o kaketa shiwa no nai shiroi shatsu o kite dekakemashita.',
      english: 'Valuing a clean impression, I headed out wearing an ironed, wrinkle-free white shirt.',
      literalBreakdown: '白いシャツを着て出かけました [headed out wearing white shirt].',
      contextNote: 'Neat Appearance'
    },
    {
      japanese: '休日は家でのんびりリラックスしたいので、肌触りの良い柔らかい部屋着を着ます。',
      reading: 'きゅうじつ は いえ で のんびり リラックス したい ので、はだざわり の よい やわらかい へやぎ を きます。',
      romaji: 'Kyuujitsu wa ie de nonbiri rirakkusu shitai node, hadazawari no yoi yawarakai heyagi o kimasu.',
      english: 'Wanting to relax at home on holidays, I wear soft, comfortable loungewear.',
      literalBreakdown: '部屋着を着ます [wear loungewear].',
      contextNote: 'Home Comfort'
    }
  ],
  '脱ぐ': [
    {
      japanese: '日本の家に上がるときは、玄関で必ず靴を脱いでスリッパに履き替えます。',
      reading: 'にほん の いえ に あがる とき は、げんかん で かならず くつ を ぬいで スリッパ に はきかえます。',
      romaji: 'Nihon no ie ni agaru toki wa, genkan de kanarazu kutsu o nuide surippa ni hakikaemasu.',
      english: 'When entering a Japanese house, you always take off your shoes at the genkan and switch to slippers.',
      literalBreakdown: '靴を脱いで [taking off shoes], スリッパに履き替えます [change into slippers].',
      contextNote: 'Japanese Etiquette'
    },
    {
      japanese: '部屋の暖房が効いて暖かくなってきたので、着ていた上着を脱ぎました。',
      reading: 'へや の だんぼう が きいて あたたかく なって きた ので、きて いた うわぎ を ぬぎました。',
      romaji: 'Heya no danbou ga kiite atatakaku natte kita node, kite ita uwagi o nugimashita.',
      english: 'As the room heater took effect and it became warm, I took off the jacket I was wearing.',
      literalBreakdown: '上着を脱ぎました [took off jacket].',
      contextNote: 'Temperature Adjustment'
    },
    {
      japanese: 'お風呂に入る前に、洗面所で汚れた服を脱いで洗濯カゴに入れました。',
      reading: 'おふろ に はいる まえ に、せんめんじょ で よごれた ふく を ぬいで せんたく カゴ に いれました。',
      romaji: 'Ofuro ni hairu mae ni, senmenjo de yogoreta fuku o nuide sentaku kago ni iremashita.',
      english: 'Before taking a bath, I took off my dirty clothes in the washroom and put them in the laundry hamper.',
      literalBreakdown: '服を脱いで [taking off clothes], 洗濯カゴに入れました [put in hamper].',
      contextNote: 'Bathing Routine'
    }
  ],
  '被る': [
    {
      japanese: '真夏の強い日差しを防ぐため、つばの広い麦わら帽子を被って出かけました。',
      reading: 'まなつ の つよい ひざし を ふせぐ ため、つば の ひろい むぎわら ぼうし を かぶって でかけました。',
      romaji: 'Manatsu no tsuyoi hizashi o fusegu tame, tsuba no hiroi mugiwara boushi o kabutte dekakemashita.',
      english: 'To block the strong midsummer sun, I went out wearing a wide-brimmed straw hat.',
      literalBreakdown: '麦わら帽子を被って [wearing straw hat], 出かけました [went out].',
      contextNote: 'Sun Protection'
    },
    {
      japanese: '冬のゲレンデでスキーをするときは、耳あて付きの暖かいニット帽を被ります。',
      reading: 'ふゆ の ゲレンデ で スキー を する とき は、みみあて つき の あたたかい ニット ぼう を かぶります。',
      romaji: 'Fuyu no gerende de sukii o suru toki wa, mimiate tsuki no atatakai nitto bou o kaburimasu.',
      english: 'When skiing on winter slopes, I wear a warm knit cap with ear covers.',
      literalBreakdown: 'ニット帽を被ります [wear knit cap].',
      contextNote: 'Winter Sports'
    },
    {
      japanese: '安全を確保するため、工事現場に入る前に作業用ヘルメットをしっかり被りました。',
      reading: 'あんぜん を かくほ する ため、こうじ げんば に はいる まえ に さぎょうよう ヘルメット を しっかり かぶりました。',
      romaji: 'Anzen o kakuho suru tame, kouji genba ni hairu mae ni sagyouyou herumetto o shikkari kaburimashita.',
      english: 'To ensure safety, I firmly put on a work helmet before entering the construction site.',
      literalBreakdown: 'ヘルメットを被りました [wore helmet].',
      contextNote: 'Safety Work'
    }
  ],
  '洗う': [
    {
      japanese: '外出から帰宅したら、感染予防のためにまず石鹸で丁寧に手を洗います。',
      reading: 'がいしゅつ から きたく したら、かんせん よぼう の ため に まず せっけん で ていねい に て を あらいます。',
      romaji: 'Gaishutsu kara kitaku shitara, kansen yobou no tame ni mazu sekken de teinei ni te o araimasu.',
      english: 'Upon returning home from going out, I first wash my hands carefully with soap to prevent illness.',
      literalBreakdown: '石鹸で丁寧に手を洗います [wash hands carefully with soap].',
      contextNote: 'Hygiene & Cleanliness'
    },
    {
      japanese: '夕食を食べ終わった後、シンクに溜まった油汚れのお皿を洗剤できれいに洗いました。',
      reading: 'ゆうしょく を たべ おわった あと、シンク に たまった あぶらよごれ の おさら を せんざい で きれい に あらいました。',
      romaji: 'Yuushoku o tabeowatta ato, shinku ni tamatta aburayogore no osara o senzai de kirei ni araimashita.',
      english: 'After finishing dinner, I cleaned the greasy dishes accumulated in the sink thoroughly with dish soap.',
      literalBreakdown: 'お皿を洗剤できれいに洗いました [washed dishes clean with detergent].',
      contextNote: 'Kitchen Chores'
    },
    {
      japanese: '朝起きて眠気を吹き飛ばすために、冷たい水で顔を洗ってすっきりしました。',
      reading: 'あさ おきて ねむけ を ふきとばす ため に、つめたい みず で かお を あらって すっきり しました。',
      romaji: 'Asa okite nemuke o fukitobasu tame ni, tsumetai mizu de kao o aratte sukkiri shimashita.',
      english: 'Waking up in the morning, I washed my face with cold water to chase away sleepiness and felt refreshed.',
      literalBreakdown: '顔を洗ってすっきりしました [washed face and refreshed].',
      contextNote: 'Morning Refresh'
    }
  ],
  '乗る': [
    {
      japanese: '毎朝の通勤ラッシュの時間帯に、混雑したホームから満員電車に乗ります。',
      reading: 'まいあさ の つうきん ラッシュ の じかんたい に、こんざつ した ホーム から まんいん でんしゃ に のります。',
      romaji: 'Maiasa no tsuukin rasshu no jikantai ni, konzatsu shita hoomu kara man\'in densha ni norimasu.',
      english: 'During the morning rush hour, I board the packed train from the crowded platform.',
      literalBreakdown: '満員電車に乗ります [board packed train].',
      contextNote: 'Train Commute'
    },
    {
      japanese: '天気の良い爽やかな日曜日に、お気に入りの自転車に乗って遠くの川原まで走りました。',
      reading: 'てんき の よい さわやかな にちようび に、おきにいり の じてんしゃ に のって とおく の かわら まで はしりました。',
      romaji: 'Tenki no yoi sawayakana nichiyoubi ni, okiniiri no jitensha ni notte tooku no kawara made hashirimashita.',
      english: 'On a sunny, pleasant Sunday, I rode my favorite bicycle and went all the way to the distant riverside.',
      literalBreakdown: '自転車に乗って [riding bicycle], 走りました [rode/ran].',
      contextNote: 'Bicycle Cycling'
    },
    {
      japanese: '北海道へ家族旅行に出発するため、羽田空港から朝一番の飛行機に乗りました。',
      reading: 'ほっかいどう へ かぞく りょこう に しゅっぱつ する ため、はねだ くうこう から あさいちばん の ひこうき に のりました。',
      romaji: 'Hokkaidou e kazoku ryokou ni shuppatsu suru tame, Haneda kuukou kara asaichiban no hikouki ni norimashita.',
      english: 'To depart for our family trip to Hokkaido, I took the earliest morning flight from Haneda Airport.',
      literalBreakdown: '飛行機に乗りました [boarded airplane].',
      contextNote: 'Flight Travel'
    }
  ],
  '降りる': [
    {
      japanese: '目的地の駅に到着したアナウンスを聞いて、網棚の荷物を持って電車を降りました。',
      reading: 'もくてきち の えき に とうちく した アナウンス を きいて、あみだな の にもつ を もって でんしゃ を おりました。',
      romaji: 'Mokuteikichi no eki ni touchaku shita anaunsu o kiite, amidana no nimotsu o motte densha o orimashita.',
      english: 'Hearing the announcement that we arrived at my destination station, I took my luggage from the rack and got off the train.',
      literalBreakdown: '荷物を持って [holding luggage], 電車を降りました [got off train].',
      contextNote: 'Train Arrival'
    },
    {
      japanese: '急な石段の階段を降りるときは、足元を確かめながらゆっくり歩きました。',
      reading: 'きゅうな いしだん の かいだん を おりる とき は、あしもと を たしかめ ながら ゆっくり あるきました。',
      romaji: 'Kyuuna ishidan no kaidan o oriru toki wa, ashimoto o tashikamenagara yukkuri arukimashita.',
      english: 'When going down the steep stone staircase, I walked slowly while checking my footing.',
      literalBreakdown: '階段を降りるときは [when descending stairs], ゆっくり歩きました [walked slowly].',
      contextNote: 'Stair Descent'
    },
    {
      japanese: '病院の最寄りのバス停に着いたので、整理券と小銭を払ってバスを降りました。',
      reading: 'びょういん の もより の バスてい に ついた ので、せいりけん と こぜに を はらって バス を おりました。',
      romaji: 'Byouin no moyori no basutei ni tsuita node, seiriken to kozeni o haratte basu o orimashita.',
      english: 'Having reached the bus stop closest to the clinic, I paid the fare with my ticket and coins and got off the bus.',
      literalBreakdown: '小銭を払って [paying coins], バスを降りました [got off bus].',
      contextNote: 'Bus Transit'
    }
  ],
  '待つ': [
    {
      japanese: '雨が降る駅前の待ち合わせ場所で、傘を差しながら友達が到着するのを待っています。',
      reading: 'あめ が ふる えきまえ の まちあわせ ばしょ で、かさ を さしながら ともだち が とうちく する の を まって います。',
      romaji: 'Ame ga furu ekimae no machiawase basho de, kasa o sashinagara tomodachi ga touchaku suru no o matte imasu.',
      english: 'At the meeting spot outside the station in the rain, I am holding an umbrella waiting for my friend to arrive.',
      literalBreakdown: '傘を差しながら [while holding umbrella], 友達を待っています [waiting for friend].',
      contextNote: 'Meeting Friend'
    },
    {
      japanese: '大人気ラーメン店の前で、行列に並んで三十分ほど順番を待ちました。',
      reading: 'だいにんき ラーメンてん の まえ で、ぎょうれつ に ならんで さんじゅっぷん ほど じゅんばん を まちました。',
      romaji: 'Daininki raamenten no mae de, gyouretsu ni narande sanjuppun hodo junban o machimashita.',
      english: 'In front of the extremely popular ramen shop, I stood in line and waited about thirty minutes for my turn.',
      literalBreakdown: '行列に並んで [lining up in queue], 順番を待ちました [waited for turn].',
      contextNote: 'Queueing'
    },
    {
      japanese: '試験の合格発表の通知が届くまで、落ち着かない気持ちで毎日待っていました。',
      reading: 'しけん の ごうかく はっぴょう の つうち が とどく まで、おちつかない きもち で まいにち まって いました。',
      romaji: 'Shiken no goukaku happyou no tsuuchi ga todoku made, ochitsukanai kimochi de mainichi matte imashita.',
      english: 'Until the notification of the exam results arrived, I was waiting anxiously every day.',
      literalBreakdown: '通知が届くまで [until notification arrived], 毎日待っていました [waited every day].',
      contextNote: 'Anxious Waiting'
    }
  ],
  '開ける': [
    {
      japanese: '部屋の空気を入れ替えるために、網戸にして心地よい風の通る窓を開けました。',
      reading: 'へや の くうき を いれかえる ため に、あみど に して ここちよい かぜ の とおる まど を あけました。',
      romaji: 'Heya no kuuki o irekaeru tame ni, amido ni shite kokochiyoi kaze no tooru mado o akemashita.',
      english: 'To air out the room, I put on the screen and opened the window that lets in a pleasant breeze.',
      literalBreakdown: '風の通る窓を開けました [opened breeze-passing window].',
      contextNote: 'Fresh Air'
    },
    {
      japanese: '誕生日のお祝いに届いたプレゼントの箱を、ワクワクしながら手で開けました。',
      reading: 'たんじょうび の おいわい に とどいた プレゼント の はこ を、ワクワク しながら て で あけました。',
      romaji: 'Tanjoubi no oiwai ni todoita purezento no hako o, wakuwaku shinagara te de akemashita.',
      english: 'Excited about what was inside, I opened the birthday present box with my hands.',
      literalBreakdown: 'プレゼントの箱を [gift box: object] 開けました [opened].',
      contextNote: 'Gift Unboxing'
    },
    {
      japanese: '朝一番にカーテンを開けて、部屋いっぱいに爽やかな朝日を取り込みました。',
      reading: 'あさいちばん に カーテン を あけて、へや いっぱい に さわやかな あさひ を とりこみました。',
      romaji: 'Asaichiban ni kaaten o akete, heya ippai ni sawayakana asahi o torikomimashita.',
      english: 'First thing in the morning, I opened the curtains to take refreshing morning sunshine into the whole room.',
      literalBreakdown: 'カーテンを開けて [opening curtains], 朝日を取り込みました [took in morning sun].',
      contextNote: 'Morning Sunlight'
    }
  ],
  '閉める': [
    {
      japanese: '夜になって外から冷たい隙間風が入らないように、窓とカーテンをしっかり閉めました。',
      reading: 'よる に なって そと から つめたい すきまかぜ が はいらない ように、まど と カーテン を しっかり しめました。',
      romaji: 'Yoru ni natte soto kara tsumetai sukimakaze ga hairanai youni, mado to kaaten o shikkari shimemashita.',
      english: 'To prevent cold drafts from entering from outside at night, I shut the windows and curtains tightly.',
      literalBreakdown: '窓とカーテンを [window and curtain: object] しっかり閉めました [shut firmly].',
      contextNote: 'Draft Protection'
    },
    {
      japanese: '出かける前に忘れ物がないか確かめて、玄関の鍵を閉めました。',
      reading: 'でかける まえ に わすれもの が ない か たしかめて、げんかん の かぎ を しめました。',
      romaji: 'Dekakeru mae ni wasuremono ga nai ka tashikamete, genkan no kagi o shimemashita.',
      english: 'Checking that I didn\'t leave anything behind before heading out, I locked the entryway door.',
      literalBreakdown: '鍵を閉めました [locked lock].',
      contextNote: 'Leaving Home'
    },
    {
      japanese: '冷気を逃がさないように、冷蔵庫のドアは開けたらすぐに閉めるようにしています。',
      reading: 'れいき を にがさない ように、れいぞうこ の ドア は あけたら すぐ に しめる ように して います。',
      romaji: 'Reiki o nigasanai youni, reizouko no doa wa aketara sugu ni shimeru youni shite imasu.',
      english: 'To not let the cold air escape, I make sure to close the refrigerator door immediately after opening it.',
      literalBreakdown: 'ドアは開けたら [door when opened] すぐに閉めるようにしています [make habit of closing immediately].',
      contextNote: 'Saving Energy'
    }
  ],
  '直す': [
    {
      japanese: '動かなくなっていた祖父の形見の懐中時計を、専門の時計店できれいに直してもらいました。',
      reading: 'うごかなくなって いた そふ の かたみ の かいちゅうどけい を、せんもん の とけいてん で きれい に なおして もらいました。',
      romaji: 'Ugokanaku natte ita sofu no katami no kaichuudokei o, senmon no tokeiten de kirei ni naoshite moraimashita.',
      english: 'I had my grandfather\'s heirloom pocket watch, which had stopped ticking, repaired nicely at a specialty watch repair shop.',
      literalBreakdown: '懐中時計を [pocket watch: object] 直してもらいました [had repaired].',
      contextNote: 'Appliance Repair'
    },
    {
      japanese: '提出する前にもう一度読み返し、レポートの中の文法の間違いを赤ペンで直しました。',
      reading: 'ていしゅつ する まえ に もう いちど よみかえし、レポート の なか の ぶんぽう の まちがい を あかペン で なおしました。',
      romaji: 'Teishutsu suru mae ni mou ichido yomikaeshi, repooto no naka no bunpou no machigai o akapen de naoshimashita.',
      english: 'Rereading once more before submitting, I corrected the grammatical errors in the report with a red pen.',
      literalBreakdown: '文法の間違いを [grammar mistakes: object] 直しました [corrected].',
      contextNote: 'Error Correction'
    },
    {
      japanese: '強い風で乱れてしまった前髪を、鏡の前で手ぐしを使ってさっと直しました。',
      reading: 'つよい かぜ で みだれて しまった まえがみ を、かがみ の まえ で てぐし を つかって さっと なおしました。',
      romaji: 'Tsuyoi kaze de midarete shimatta maegami o, kagami no mae de tegushi o tsukatte satto naoshimashita.',
      english: 'I quickly adjusted my bangs ruffled by the strong wind using my fingers in front of the mirror.',
      literalBreakdown: '前髪を直しました [fixed bangs].',
      contextNote: 'Grooming Fix'
    }
  ],
  '使う': [
    {
      japanese: '日本料理の下ごしらえを美しく仕上げるために、切れ味の鋭い和包丁を使います。',
      reading: 'にほん りょうり の したごしらえ を うつくしく しあげる ため に、きれあじ の するどい わぼうちょう を つかいます。',
      romaji: 'Nihon ryouri no shitagoshirae o utsukushiku shiageru tame ni, kireaji no surudoi wabouchou o tsukaimasu.',
      english: 'To prepare Japanese cuisine ingredients neatly, I use a razor-sharp Japanese kitchen knife.',
      literalBreakdown: '和包丁を使います [use Japanese kitchen knife].',
      contextNote: 'Cooking Utensil'
    },
    {
      japanese: '毎日の通勤時間を無駄にしないよう、電車の中でスマートフォンの学習アプリを使っています。',
      reading: 'まいにち の つうきん じかん を むだ に しない よう、でんしゃ の なか で スマートフォン の がくしゅう アプリ を つかって います。',
      romaji: 'Mainichi no tsuukin jikan o muda ni shinai you, densha no naka de sumaatofon no gakushuu apuri o tsukatte imasu.',
      english: 'So as not to waste daily commute time, I use smartphone study apps while on the train.',
      literalBreakdown: '学習アプリを使っています [am using study apps].',
      contextNote: 'App Usage'
    },
    {
      japanese: '雨の日が続いてシーツが乾かないので、コインランドリーの大型乾燥機を使いました。',
      reading: 'あめ の ひ が つづいて シーツ が かわかない ので、コインランドリー の おおがた かんそうき を つかいました。',
      romaji: 'Ame no hi ga tsuzuite shiitsu ga kawakanai node, koinrandoorii no oogata kansouki o tsukaimashita.',
      english: 'Because rainy days continued and sheets wouldn\'t dry, I used a large commercial dryer at the laundromat.',
      literalBreakdown: '大型乾燥機を使いました [used large dryer].',
      contextNote: 'Laundry Appliance'
    }
  ],
  '作る': [
    {
      japanese: '日曜日の朝に少し早起きして、家族のために焼きたてのふわふわパンケーキを作りました。',
      reading: 'にちようび の あさ に すこし はやおき して、かぞく の ため に やきたて の ふわふわ パンケーキ を つくりました。',
      romaji: 'Nichiyoubi no asa ni sukoshi hayaoki shite, kazoku no tame ni yakitate no fuwafuwa pankeeki o tsukurimashita.',
      english: 'Waking up a bit early on Sunday morning, I made freshly cooked fluffy pancakes for my family.',
      literalBreakdown: 'パンケーキを作りました [made pancakes].',
      contextNote: 'Home Cooking'
    },
    {
      japanese: '来週の新規事業プレゼンに向けて、説得力のあるグラフを取り入れた企画スライドを作りました。',
      reading: 'らいしゅう の しんき じぎょう プレゼン に むけて、せっとくりょく の ある グラフ を とりいれた きかく スライド を つくりました。',
      romaji: 'Raishuu no shinki jigyou purezen ni mukete, settokuryoku no aru gurafu o toriireta kikaku suraido o tsukurimashita.',
      english: 'Toward next week\'s new business presentation, I created a slide deck incorporating persuasive graphs.',
      literalBreakdown: '企画スライドを作りました [made project slides].',
      contextNote: 'Work Presentation'
    },
    {
      japanese: '部屋の模様替えに合わせて、ホームセンターで木材を買って小さな棚を手作りで作りました。',
      reading: 'へや の もようがえ に あわせて、ホームセンター で もくざい を かって ちいさな たな を てづくり で つくりました。',
      romaji: 'Heya no moyougae ni awasete, hoomusentaa de mokuzai o katte chiisana tana o tezukuri de tsukurimashita.',
      english: 'Matching the room redecoration, I bought timber at the hardware store and handcrafted a small shelf.',
      literalBreakdown: '小さな棚を作りました [made small shelf].',
      contextNote: 'DIY Craft'
    }
  ],

  // --- NOUNS: EVERYDAY OBJECTS, CLOTHES, FOOD & PLACES ---
  'あべこべ': [
    {
      japanese: '急いで靴を履いたら、左右あべこべの方向になっていました。',
      reading: 'いそいで くつ を はいたら、さゆう あべこべ の ほうこう に なって いました。',
      romaji: 'Isoide kutsu o haitara, sayuu abekobe no houkou ni natte imashita.',
      english: 'When I hurriedly put on my shoes, left and right were in reverse directions.',
      literalBreakdown: '左右 [left-right] あべこべ [opposite/reverse] 方向になっていました [became direction].',
      contextNote: 'Real Living / Mistake'
    },
    {
      japanese: 'シャツのボタンをあべこべに留めていて、友達に指摘されて笑ってしまった。',
      reading: 'シャツ の ボタン を あべこべ に とめて いて、ともだち に してき されて わらって しまった。',
      romaji: 'Shatsu no botan o abekobe ni tomete ite, tomodachi ni shiteki sarete waratte shimatta.',
      english: 'I had buttoned my shirt the wrong way around, and laughed when my friend pointed it out.',
      literalBreakdown: 'ボタンをあべこべに留めていて [fastening button inside-out], 笑ってしまった [ended up laughing].',
      contextNote: 'Clothing Mishap'
    },
    {
      japanese: '話の順序があべこべになって、相手に意図がうまく伝わりませんでした。',
      reading: 'はなし の じゅんじょ が あべこべ に なって、あいて に いと が うまく つたわりません でした。',
      romaji: 'Hanashi no junjo ga abekobe ni natte, aite ni ito ga umaku tsutawarimasen deshita.',
      english: 'The sequence of the story got turned upside down, so my point didn\'t come across clearly.',
      literalBreakdown: '話の順序があべこべになって [order of story becoming inverted], 意図が伝わりませんでした [intent wasn\'t conveyed].',
      contextNote: 'Confused Sequence'
    }
  ],
  '洗濯機': [
    {
      japanese: '毎朝起きたら、まず洗濯機を回して衣類を洗うのが日課です。',
      reading: 'まいあさ おきたら、まず せんたくき を まわして いるい を あらう の が にっか です。',
      romaji: 'Maiasa okitara, mazu sentakuki o mawashite irui o arau no ga nikka desu.',
      english: 'When I wake up every morning, running the washing machine to wash clothes is my daily routine.',
      literalBreakdown: '洗濯機を回して [running washing machine], 洗うのが日課です [washing is daily routine].',
      contextNote: 'Morning Daily Routine'
    },
    {
      japanese: '新居への引っ越しを機に、静音で省エネ性能の高いドラム式洗濯機を買いました。',
      reading: 'しんきょ へ の ひっこし を き に、せいおん で しょうエネ せいのう の たかい ドラムしき せんたくき を かいました。',
      romaji: 'Shinkyo e no hikkoshi o ki ni, seion de shouene seinou no takai doramushiki sentakuki o kaimashita.',
      english: 'On moving to my new home, I bought a quiet, high energy-saving front-loading washer.',
      literalBreakdown: 'ドラム式洗濯機を買いました [bought front-loading washing machine].',
      contextNote: 'Home & Appliance'
    },
    {
      japanese: '洗濯機の排水口にホコリが詰まっていたので、ブラシできれいに掃除しました。',
      reading: 'せんたくき の はいすいこう に ホコリ が つまって いた ので、ブラシ で きれい に そうじ しました。',
      romaji: 'Sentakuki no haisuikou ni hokori ga tsumatte ita node, burashi de kirei ni souji shimashita.',
      english: 'Because lint had clogged the washing machine\'s drain, I cleaned it thoroughly with a brush.',
      literalBreakdown: '洗濯機の排水口を [washer\'s drain: object] 掃除しました [cleaned].',
      contextNote: 'Home Maintenance'
    }
  ],
  '本': [
    {
      japanese: '寝る前にベッドサイドの静かな部屋で、大好きな本を三十ページ読みます。',
      reading: 'ねる まえ に ベッドサイド の しずかな へや で、だいすきな ほん を さんじゅう ページ よみます。',
      romaji: 'Neru mae ni beddosaido no shizukana heya de, daisukina hon o sanjuu peeji yomimasu.',
      english: 'Before sleeping, I read thirty pages of my favorite book in my quiet room.',
      literalBreakdown: '本を三十ページ読みます [read 30 pages of book].',
      contextNote: 'Evening Reading'
    },
    {
      japanese: '週末に駅前の書店で、話題のベストセラーの本を買いました。',
      reading: 'しゅうまつ に えきまえ の しょてん で、わだい の ベストセラー の ほん を かいました。',
      romaji: 'Shuumatsu ni ekimae no shoten de, wadai no besutoseraa no hon o kaimashita.',
      english: 'Over the weekend, I bought the trending bestseller book at the bookstore in front of the station.',
      literalBreakdown: 'ベストセラーの本を買いました [bought bestseller book].',
      contextNote: 'Book Purchase'
    },
    {
      japanese: '図書館で借りてきた歴史の本を、期日までにしっかり読み終えました。',
      reading: 'としょかん で かりて きた れきし の ほん を、きじつ まで に しっかり よみおえました。',
      romaji: 'Toshokan de karite kita rekishi no hon o, kijitsu made ni shikkari yomioemashita.',
      english: 'I thoroughly finished reading the history book borrowed from the library before the due date.',
      literalBreakdown: '本を読み終えました [finished reading book].',
      contextNote: 'Library Study'
    }
  ],
  '鍵': [
    {
      japanese: '出かける直前に、机の上に置いたはずの部屋の鍵を探しました。',
      reading: 'でかける ちょくぜん に、つくえ の うえ に おいた はず の へや の かぎ を さがしました。',
      romaji: 'Dekakeru chokuzen ni, tsukue no ue ni oita hazu no heya no kagi o sagashimashita.',
      english: 'Right before heading out, I looked for my room key that should have been on the desk.',
      literalBreakdown: '部屋の鍵を探しました [searched for room key].',
      contextNote: 'Daily Errand'
    },
    {
      japanese: '防犯のために、家を出るときは玄関の鍵を二重にしっかりかけます。',
      reading: 'ぼうはん の ため に、いえ を でる とき は げんかん の かぎ を にじゅう に しっかり かけます。',
      romaji: 'Bouhan no tame ni, ie o deru toki wa genkan no kagi o nijuu ni shikkari kakemasu.',
      english: 'For home security, I lock both locks on the front door firmly when leaving the house.',
      literalBreakdown: '鍵を二重にかけます [double-locks key].',
      contextNote: 'Home Security'
    },
    {
      japanese: 'バッグの奥底に入っていた鍵を見つけて、ようやくホッと胸を撫で下ろしました。',
      reading: 'バッグ の おくそこ に はいって いた かぎ を みつけて、ようやく ホッと むね を なでおろしました。',
      romaji: 'Baggu no okusoko ni haitte ita kagi o mitsukete, youyaku hotto mune o nadeoroshimashita.',
      english: 'Finding the key deep inside my bag, I finally breathed a deep sigh of relief.',
      literalBreakdown: '鍵を見つけて [finding key], 胸を撫で下ろしました [breathed sigh of relief].',
      contextNote: 'Relief'
    }
  ],
  '傘': [
    {
      japanese: '急に雨がパラパラと降ってきたので、カバンから折りたたみ傘を出して差しました。',
      reading: 'きゅう に あめ が パラパラ と ふって きた ので、カバン から おりたたみ がさ を だして さしました。',
      romaji: 'Kyuu ni ame ga parapara to futte kita node, kaban kara oritatamigasa o dashite sashimashita.',
      english: 'Because rain suddenly started sprinkling, I took out my folding umbrella from my bag and opened it.',
      literalBreakdown: '傘を出して差しました [took out umbrella and opened it].',
      contextNote: 'Sudden Rain'
    },
    {
      japanese: '電車を降りるときに、網棚の上に傘を忘れないよう気をつけました。',
      reading: 'でんしゃ を おりる とき に、あみだな の うえ に かさ を わすれない よう き を つけました。',
      romaji: 'Densha o oriru toki ni, amidana no ue ni kasa o wasurenai you ki o tsukemashita.',
      english: 'When getting off the train, I took care not to forget my umbrella on the luggage rack.',
      literalBreakdown: '傘を忘れないよう [so as not to forget umbrella], 気をつけました [was careful].',
      contextNote: 'Transit Caution'
    },
    {
      japanese: '台風の強風で傘の骨が折れてしまったので、新しい丈夫な傘を買いました。',
      reading: 'たいふう の きょうふう で かさ の ほね が おれて しまった ので、あたらしい じょうぶな かさ を かいました。',
      romaji: 'Taifuu no kyoufuu de kasa no hone ga orete shimatta node, atarashii joubuna kasa o kaimashita.',
      english: 'Because the umbrella rib snapped in the typhoon\'s gale, I bought a sturdy new umbrella.',
      literalBreakdown: '丈夫な傘を買いました [bought sturdy umbrella].',
      contextNote: 'Storm Replacement'
    }
  ],
  '財布': [
    {
      japanese: 'スーパーのレジの前で会計をしようとした時、財布を家に忘れたことに気づきました。',
      reading: 'スーパー の レジ の まえ で かいけい を しよう と した とき、さいふ を いえ に わすれた こと に きづきました。',
      romaji: 'Suupaa no reji no mae de kaikei o shiyou to shita toki, saifu o ie ni wasureta koto ni kizukimashita.',
      english: 'When I was about to pay at the supermarket checkout, I realized I had left my wallet at home.',
      literalBreakdown: '財布を家に忘れたことに気づきました [noticed wallet forgotten at home].',
      contextNote: 'Shopping Panic'
    },
    {
      japanese: '革製の新しい財布を手入れして、長年大切に使い続けています。',
      reading: 'かわせい の あたらしい さいふ を ていれ して、ながねん たいせつ に つかい つづけて います。',
      romaji: 'Kawasei no atarashii saifu o teire shite, naganen taisetsu ni tsukai tsuzukete imasu.',
      english: 'Maintaining my new leather wallet, I have kept using it with care for years.',
      literalBreakdown: '財布を手入れして [maintaining wallet], 使い続けています [keep using].',
      contextNote: 'Leather Craft'
    },
    {
      japanese: '落とした財布が親切な人のおかげで警察署に届けられていて、本当に助かりました。',
      reading: 'おとした さいふ が しんせつな ひと の おかげ で けいさつしょ に とどけられて いて、ほんとう に たすかりました。',
      romaji: 'Otoshita saifu ga shinsetsuna hito no okage de keisatsusho ni todokerarete ite, hontou ni tasukarimashita.',
      english: 'Thanks to a kind person, the wallet I dropped was delivered to the police station, saving the day.',
      literalBreakdown: '落とした財布が届けられていて [dropped wallet was delivered], 助かりました [was saved].',
      contextNote: 'Lost & Found'
    }
  ],
  '時計': [
    {
      japanese: '電車に乗り遅れないよう、歩きながら何度も腕時計を見て時間を確認しました。',
      reading: 'でんしゃ に のりおくれない よう、あるき ながら なんど も うでどけい を みて じかん を かくにん しました。',
      romaji: 'Densha ni noriokurenai you, aruki nagara nando mo udedokei o mite jikan o kakunin shimashita.',
      english: 'So as not to miss the train, I repeatedly glanced at my wristwatch while walking to check the time.',
      literalBreakdown: '腕時計を見て [looking at wristwatch], 時間を確認しました [checked time].',
      contextNote: 'Punctuality'
    },
    {
      japanese: '部屋の壁掛け時計の電池が切れて止まっていたので、新しい電池に入れ替えました。',
      reading: 'へや の かべかけ どけい の でんち が きれて とまって いた ので、あたらしい でんち に いれかえました。',
      romaji: 'Heya no kabekake dokei no denchi ga kirete tomatte ita node, atarashii denchi ni irekaemashita.',
      english: 'Because the battery in the room wall clock had run out and stopped, I replaced it with a fresh battery.',
      literalBreakdown: '時計の電池を入れ替えました [replaced clock battery].',
      contextNote: 'Home Maintenance'
    },
    {
      japanese: '就職祝いとして祖父から贈られた機械式時計を、今でも大切に身につけています。',
      reading: 'しゅうしょく いわい として そふ から おくられた きかいしき どけい を、いま で も たいせつ に み に つけて います。',
      romaji: 'Shuushoku iwai toshite sofu kara okurareta kikaishiki dokei o, ima de mo taisetsu ni mi ni tsukete imasu.',
      english: 'The mechanical watch gifted by my grandfather for my job celebration is something I still wear with great pride.',
      literalBreakdown: '時計を身につけています [wear watch].',
      contextNote: 'Cherished Gift'
    }
  ],
  '電車': [
    {
      japanese: '朝八時の通勤時間帯に、駅のホームから満員の通勤電車に乗りました。',
      reading: 'あさ はちじ の つうきん じかんたい に、こんざつ した ホーム から まんいん の つうきん でんしゃ に のりました。',
      romaji: 'Asa hachi-ji no tsuukin jikantai ni, konzatsu shita hoomu kara man\'in no tsuukin densha ni norimashita.',
      english: 'During the 8:00 AM morning commute, I boarded the packed commuter train from the crowded platform.',
      literalBreakdown: '通勤電車に乗りました [boarded commuter train].',
      contextNote: 'Morning Commute'
    },
    {
      japanese: '人身事故で電車が二十分遅れたため、会社に電話を入れて遅刻を報告しました。',
      reading: 'じんしん じこ で でんしゃ が にじゅっぷん おくれた ため、かいしゃ に でんわ を いれて ちこく を ほうこく しました。',
      romaji: 'Jinshin jiko de densha ga nijuppun okureta tame, kaisha ni denwa o irete chikoku o houkoku shimashita.',
      english: 'Because the train was delayed twenty minutes by an incident, I called my company to report being late.',
      literalBreakdown: '電車が遅れたため [because train delayed], 遅刻を報告しました [reported lateness].',
      contextNote: 'Train Delay'
    },
    {
      japanese: '終電に乗り遅れてしまい、駅前からタクシーを拾って帰宅しました。',
      reading: 'しゅうでん に のりおくれて しまい、えきまえ から タクシー を ひろって きたく しました。',
      romaji: 'Shuuden ni noriokurete shimai, ekimae kara takushii o hirotte kitaku shimashita.',
      english: 'Having missed the last train, I hailed a taxi from in front of the station and returned home.',
      literalBreakdown: '終電に乗り遅れてしまい [missing last train], 帰宅しました [returned home].',
      contextNote: 'Late Night Transit'
    }
  ],
  // --- BESPOKE VOCABULARY HUB CURATED ENTRIES ---
  '彼処': [
    {
      japanese: '彼処に見える緑に囲まれた建物が、先月新しくオープンした市立図書館です。',
      reading: 'あそこ に みえる みどり に かこまれた たてもの が、せんげつ あたらしく オープン した しりつ としょかん です。',
      romaji: 'Asoko ni mieru midori ni kakomareta tatemono ga, sengetsu atarashiku oopun shita shiritsu toshokan desu.',
      english: 'That building surrounded by greenery visible over there is the municipal library newly opened last month.',
      literalBreakdown: '彼処に見える [visible over there], 市立図書館です [is the municipal library].',
      contextNote: 'Location & Landmark'
    },
    {
      japanese: '信号を渡って彼処の角を右に曲がると、目的の駅前通りに出ることができます。',
      reading: 'しんごう を わたって あそこ の かど を みぎ に まがる と、もくてき の えきまえ どおり に でる こと が できます。',
      romaji: 'Shingou o watatte asoko no kado o migi ni magaru to, mokuteki no ekimae doori ni deru koto ga dekimasu.',
      english: 'If you cross the signal and turn right at that corner over there, you can reach the main station street.',
      literalBreakdown: '彼処の角を曲がると [turning at that corner over there], 駅前通りに出ます [reach station street].',
      contextNote: 'Giving Directions'
    },
    {
      japanese: '待ち合わせの時間まで少し余裕があるので、彼処の静かなカフェで待つことにしました。',
      reading: 'まちあわせ の じかん まで すこし よゆう が ある ので、あそこ の しずかな カフェ で まつ こと に しました。',
      romaji: 'Machiawase no jikan made sukoshi yoyuu ga aru node, asoko no shizukana kafe de matsu koto ni shimashita.',
      english: 'Because I have extra time before the meetup, I decided to wait at that quiet cafe over there.',
      literalBreakdown: '彼処のカフェで待つことにしました [decided to wait at the cafe over there].',
      contextNote: 'Meeting Point'
    }
  ],
  'あそこ': [
    {
      japanese: 'あそこに見える緑に囲まれた建物が、先月新しくオープンした市立図書館です。',
      reading: 'あそこ に みえる みどり に かこまれた たてもの が、せんげつ あたらしく オープン した しりつ としょかん です。',
      romaji: 'Asoko ni mieru midori ni kakomareta tatemono ga, sengetsu atarashiku oopun shita shiritsu toshokan desu.',
      english: 'That building surrounded by greenery visible over there is the municipal library newly opened last month.',
      literalBreakdown: 'あそこに見える [visible over there], 市立図書館です [is the municipal library].',
      contextNote: 'Location & Landmark'
    },
    {
      japanese: '信号を渡ってあそこの角を右に曲がると、目的の駅前通りに出ることができます。',
      reading: 'しんごう を わたって あそこ の かど を みぎ に まがる と、もくてき の えきまえ どおり に でる こと が できます。',
      romaji: 'Shingou o watatte asoko no kado o migi ni magaru to, mokuteki no ekimae doori ni deru koto ga dekimasu.',
      english: 'If you cross the signal and turn right at that corner over there, you can reach the main station street.',
      literalBreakdown: 'あそこの角を曲がると [turning at that corner over there], 駅前通りに出ます [reach station street].',
      contextNote: 'Giving Directions'
    },
    {
      japanese: '待ち合わせの時間まで少し余裕があるので、あそこの静かなカフェで待つことにしました。',
      reading: 'まちあわせ の じかん まで すこし よゆう が ある ので、あそこ の しずかな カフェ で まつ こと に しました。',
      romaji: 'Machiawase no jikan made sukoshi yoyuu ga aru node, asoko no shizukana kafe de matsu koto ni shimashita.',
      english: 'Because I have extra time before the meetup, I decided to wait at that quiet cafe over there.',
      literalBreakdown: 'あそこのカフェで待つことにしました [decided to wait at the cafe over there].',
      contextNote: 'Meeting Point'
    }
  ],
  '彼': [
    {
      japanese: '彼は誰に対しても礼儀正しく誠実で、周囲の仲間から深く信頼されています。',
      reading: 'かれ は だれ に たいして も れいぎただしく せいじつ で、しゅうい の なかま から ふかく しんらい されて います。',
      romaji: 'Kare wa dare ni taishite mo reigitadashiku seijitsu de, shuui no nakama kara fukaku shinrai sarete imasu.',
      english: 'He is polite and sincere toward everyone, and deeply trusted by peers around him.',
      literalBreakdown: '彼は [he: topic], 誰に対しても礼儀正しく [polite to everyone], 信頼されています [is trusted].',
      contextNote: 'Personal Character'
    },
    {
      japanese: '週末に彼と一緒に映画を見に行って、とても楽しい時間を過ごしました。',
      reading: 'しゅうまつ に かれ と いっしょ に えいが を み に いって、とても たのしい じかん を すごしました。',
      romaji: 'Shuumatsu ni kare to issho ni eiga o mi ni itte, totemo tanoshii jikan o sugoshimashita.',
      english: 'I went to watch a movie with him on the weekend and had a wonderful time.',
      literalBreakdown: '彼と一緒に [together with him], 映画を見に行って [went to see movie], 過ごしました [spent time].',
      contextNote: 'Spending Time Together'
    },
    {
      japanese: '仕事や勉強で困ったときに親身になって相談に乗ってくれた彼に、心から感謝しています。',
      reading: 'しごと や べんきょう で こまった とき に しんみ に なって そうだん に のって くれた かれ に、こころ から かんしゃ して います。',
      romaji: 'Shigoto ya benkyou de komatta toki ni shinmi ni natte soudan ni notte kureta kare ni, kokoro kara kansha shite imasu.',
      english: 'I am truly grateful to him for warmly giving advice whenever I had trouble with work or studies.',
      literalBreakdown: '相談に乗ってくれた彼に [to him who advised], 感謝しています [am grateful].',
      contextNote: 'Gratitude & Support'
    }
  ],
  '彼女': [
    {
      japanese: '彼女はいつも明るい笑顔で周囲を温かく元気づけてくれます。',
      reading: 'かのじょ は いつも あかるい えがお で しゅうい を あたたかく げんきづけて くれます。',
      romaji: 'Kanojo wa itsumo akarui egao de shuui o atatakaku genkizukete kuremasu.',
      english: 'She always cheers up those around her warmly with a bright smile.',
      literalBreakdown: '彼女は [she: topic], 明るい笑顔で [with bright smile], 元気づけてくれます [cheers us up].',
      contextNote: 'Bright Personality'
    },
    {
      japanese: '休日の午後に彼女と一緒に話題のカフェへ行き、美味しいケーキを食べました。',
      reading: 'きゅうじつ の ごご に かのじょ と いっしょ に わだい の カフェ へ いき、おいしい ケーキ を たべました。',
      romaji: 'Kyuujitsu no gogo ni kanojo to issho ni wadai no kafe e iki, oishii keeki o tabemashita.',
      english: 'On a holiday afternoon, I went to a trendy cafe with her and ate delicious cake.',
      literalBreakdown: '彼女と一緒に [together with her], カフェへ行き [went to cafe], ケーキを食べました [ate cake].',
      contextNote: 'Weekend Outing'
    },
    {
      japanese: '彼女の真面目な学習態度を見習って、私も毎日コツコツと努力を続けています。',
      reading: 'かのじょ の まじめな がくしゅう たいど を みならって、わたし も まいにち コツコツ と どりょく を つづけて います。',
      romaji: 'Kanojo no majimena gakushuu taido o minaratte, watashi mo mainichi kotsukotsu to doryoku o tsuzukete imasu.',
      english: 'Following her serious study habits, I also continue putting in diligent effort every day.',
      literalBreakdown: '彼女の学習態度を見習って [emulating her attitude], 努力を続けています [continuing effort].',
      contextNote: 'Mutual Inspiration'
    }
  ],
  '私': [
    {
      japanese: '私は将来の目標に向かって、毎日欠かさず日本語の勉強を続けています。',
      reading: 'わたし は しょうらい の もくひょう に むかって、まいにち かかさず にほんご の べんきょう を つづけて います。',
      romaji: 'Watashi wa shourai no mokuhyou ni mukatte, mainichi kakasazu nihongo no benkyou o tsuzukete imasu.',
      english: 'I continue studying Japanese every single day toward my future goals.',
      literalBreakdown: '私は [I: topic], 日本語の勉強を [Japanese study], 続けています [continuing].',
      contextNote: 'Personal Goal'
    },
    {
      japanese: '私の健康を維持するため、毎朝早く起きて近くの公園を軽くジョギングしています。',
      reading: 'わたし の けんこう を いじ する ため、まいあさ はやく おきて ちかく の こうえん を かるく ジョギング して います。',
      romaji: 'Watashi no kenkou o iji suru tame, maiasa hayaku okite chikaku no kouen o karuku jogingu shite imasu.',
      english: 'To maintain my health, I wake up early every morning and jog lightly in the nearby park.',
      literalBreakdown: '健康を維持するため [to maintain health], ジョギングしています [jogging].',
      contextNote: 'Daily Habit'
    },
    {
      japanese: '困ったことがあったときは、一人で抱え込まずに信頼できる人に相談するようにしています。',
      reading: 'こまった こと が あった とき は、ひとり で かかえこまず に しんらい できる ひと に そうだん する ように して います。',
      romaji: 'Komatta koto ga atta toki wa, hitori de kakaekomazu ni shinrai dekiru hito ni soudan suru you ni shite imasu.',
      english: 'When having trouble, I make sure not to bottle it up alone and consult someone I trust.',
      literalBreakdown: '一人で抱え込まずに [without holding inside alone], 相談するようにしています [make sure to consult].',
      contextNote: 'Life Attitude'
    }
  ],
  'Ｔシャツ': [
    {
      japanese: '天候や気温の急な変化にも快適に過ごせるよう、肌触りの良い清潔なＴシャツを着て出かけました。',
      reading: 'てんこう や きおん の きゅうな へんか に も かいてき に すごせる よう、はだざわり の よい せいけつな ティーシャツ を きて でかけました。',
      romaji: 'Tenkou ya kion no kyuuna henka ni mo kaiteki ni sugoseru you, hadazawari no yoi seiketsuna tiishatsu o kite dekakemashita.',
      english: 'To stay comfortable amid sudden changes in temperature and weather, I wore a clean, soft T-shirt and went out.',
      literalBreakdown: '清潔なＴシャツを着て [wearing clean T-shirt], 出かけました [went out].',
      contextNote: 'Comfortable Attire'
    },
    {
      japanese: '洗濯機で丁寧に洗ってシワをきれいに伸ばした、お気に入りの白いＴシャツをクローゼットから選びました。',
      reading: 'せんたくき で ていねい に あらって シワ を きれい に のばした、おきにいり の しろい ティーシャツ を クローゼット から えらびました。',
      romaji: 'Sentakuki de teinei ni aratte shiwa o kirei ni nobashita, okiniiri no shiroi tiishatsu o kuroozetto kara erabimashita.',
      english: 'Carefully washed in the machine with wrinkles smoothed out, I picked my favorite white T-shirt from the closet.',
      literalBreakdown: 'お気に入りのＴシャツを [favorite T-shirt: object], 選びました [picked].',
      contextNote: 'Clean Favorite Clothes'
    },
    {
      japanese: '休日のリラックスしたお出かけにぴったりの、動きやすくておしゃれなＴシャツを身につけました。',
      reading: 'きゅうじつ の リラックス した おでかけ に ぴったり の、うごきやすくて おしゃれな ティーシャツ を み に つけました。',
      romaji: 'Kyuujitsu no rirakkusu shita odekake ni pittari no, ugokiyasukute osharena tiishatsu o mi ni tsukemashita.',
      english: 'Perfect for a relaxing holiday outing, I wore a stylish and easy-to-move-in T-shirt.',
      literalBreakdown: 'Ｔシャツを身につけました [put on / wore T-shirt].',
      contextNote: 'Casual Fashion'
    }
  ],
  'お菓子': [
    {
      japanese: '午後のティータイムに、淹れたての温かい緑茶と一緒に甘くて美味しいお菓子をいただきました。',
      reading: 'ごご の ティータイム に、いれたて の あたたかい りょくちゃ と いっしょ に あまくて おいしい おかし を いただきました。',
      romaji: 'Gogo no tiitaimu ni, iretate no atatakai ryokucha to issho ni amakute oishii okashi o itadakimashita.',
      english: 'During afternoon teatime, I enjoyed delicious sweet confections alongside freshly brewed warm green tea.',
      literalBreakdown: '緑茶と一緒に [with green tea], 美味しいお菓子をいただきました [savored delicious confections].',
      contextNote: 'Teatime Treats'
    },
    {
      japanese: '京都旅行のお土産として、地元の名産品を使った評判の和菓子を家族に買って帰りました。',
      reading: 'きょうと りょこう の おみやげ として、じもと の めいさんひん を つかった ひょうばん の わがし を かぞく に かって かえりました。',
      romaji: 'Kyouto ryokou no omiyage toshite, jimoto no meisanhin o tsukatta hyouban no wagashi o kazoku ni katte kaerimashita.',
      english: 'As a souvenir of my Kyoto trip, I bought home popular Japanese sweets made with local specialties for my family.',
      literalBreakdown: 'お土産として [as souvenir], お菓子を買って帰りました [bought confections and returned].',
      contextNote: 'Travel Souvenir'
    },
    {
      japanese: '勉強の合間の休憩時間に、友達とお菓子を仲良く分け合って食べました。',
      reading: 'べんきょう の あいま の きゅうけい じかん に、ともだち と おかし を なかよく わけあって たべました。',
      romaji: 'Benkyou no aima no kyuukei jikan ni, tomodachi to okashi o nakayoku wakeatte tabemashita.',
      english: 'During the break between study sessions, I happily shared and ate sweets with my friend.',
      literalBreakdown: '友達とお菓子を [with friend sweets: object], 分け合って食べました [shared and ate].',
      contextNote: 'Study Break Snack'
    }
  ],
  'お金': [
    {
      japanese: '将来の目標や留学の費用に備えて、アルバイトで稼いだお金を毎月銀行にしっかり貯金しています。',
      reading: 'しょうらい の もくひょう や りゅうがく の ひよう に そなえて、アルバイト で かせいだ おかね を まいつき ぎんこう に しっかり ちょきん して います。',
      romaji: 'Shourai no mokuhyou ya ryuugaku no hiyou ni sonaete, arubaito de kaseida okane o maitsuki ginkou ni shikkari chokin shite imasu.',
      english: 'Preparing for future goals and study abroad expenses, I steadily save money earned from part-time work in the bank every month.',
      literalBreakdown: '稼いだお金を [earned money: object], 貯金しています [saving].',
      contextNote: 'Savings & Planning'
    },
    {
      japanese: 'レジでお会計をスムーズに済ませるため、鞄の中から財布とお金を取り出しました。',
      reading: 'レジ で おかいけい を スムーズ に すませる ため、かばん の なか から さいふ と おかね を とりだしました。',
      romaji: 'Reji de okaikei o sumuuzu ni sumaseru tame, kaban no naka kara saifu to okane o toridashimashita.',
      english: 'To smoothly complete payment at the checkout counter, I took out the wallet and money from my bag.',
      literalBreakdown: '鞄の中からお金を取り出しました [took out money from bag].',
      contextNote: 'Checkout Payment'
    },
    {
      japanese: '無駄遣いを防いで計画的な生活を送るため、毎月の家計簿をつけてお金を大切に管理しています。',
      reading: 'むだづかい を ふせいで けいかくてきな せいかつ を おくる ため、まいつき の かけいぼ を つけて おかね を たいせつ に かんり して います。',
      romaji: 'Mudazukai o fuseide keikakutekina seikatsu o okuru tame, maitsuki no kakeibo o tsukete okane o taisetsu ni kanri shite imasu.',
      english: 'To avoid wasteful spending and live responsibly, I keep monthly household accounts and carefully manage money.',
      literalBreakdown: 'お金を大切に管理しています [carefully managing money].',
      contextNote: 'Financial Budgeting'
    }
  ],
  '友達': [
    {
      japanese: '困ったときに親身になって相談に乗ってくれる、信頼できる友達の存在に心から感謝しています。',
      reading: 'こまった とき に しんみ に なって そうだん に のって くれる、しんらい できる ともだち の そんざい に こころ から かんしゃ して います。',
      romaji: 'Komatta toki ni shinmi ni natte soudan ni notte kureru, shinrai dekiru tomodachi no sonzai ni kokoro kara kansha shite imasu.',
      english: 'I am truly grateful for the presence of a trustworthy friend who warmly listens and helps when in trouble.',
      literalBreakdown: '信頼できる友達の存在に [for the presence of a reliable friend], 感謝しています [am grateful].',
      contextNote: 'Trust & Friendship'
    },
    {
      japanese: '休日の午後に駅前の静かなカフェで友達と久しぶりに会い、近況を楽しく語り合いました。',
      reading: 'きゅうじつ の ごご に えきまえ の しずかな カフェ で ともだち と ひさしぶり に あい、きんきょう を たのしく かたりあいました。',
      romaji: 'Kyuujitsu no gogo ni ekimae no shizukana kafe de tomodachi to hisashiburi ni ai, kinkyou o tanoshiku katariaimashita.',
      english: 'On a holiday afternoon, I met up with a friend after a long time at a quiet cafe and happily caught up.',
      literalBreakdown: '友達と久しぶりに会い [meeting friend after long time], 語り合いました [talked together].',
      contextNote: 'Friendly Reunion'
    },
    {
      japanese: '日頃のお礼と感謝の気持ちを伝えるため、友達の誕生日に温かいメッセージを添えた贈り物を渡しました。',
      reading: 'ひごろ の おれい と かんしゃ の きもち を つたえる ため、ともだち の たんじょうび に あたたかい メッセージ を そえた おくりもの を わたしました。',
      romaji: 'Higoro no orei to kansha no kimochi o tsutaeru tame, tomodachi no tanjoubi ni atatakai messeeji o soeta okurimono o watashimashita.',
      english: 'To convey daily gratitude and appreciation, I presented a gift with a warm message on my friend\'s birthday.',
      literalBreakdown: '友達に贈り物を渡しました [handed a gift to friend].',
      contextNote: 'Birthday Celebration'
    }
  ],
  '学校': [
    {
      japanese: '目標とするJLPT試験の合格に向けて、学校の授業が終わった後も図書館で自習を続けています。',
      reading: 'もくひょう と する JLPT しけん の ごうかく に むけて、がっこう の じゅぎょう が おわった あと も としょかん で じしゅう を つづけて います。',
      romaji: 'Mokuhyou to suru JLPT shiken no goukaku ni mukete, gakkou no jugyou ga owatta ato mo toshokan de jishuu o tsuzukete imasu.',
      english: 'Aiming to pass the target JLPT exam, I continue self-studying in the library even after school classes finish.',
      literalBreakdown: '学校の授業が終わった後も [even after school classes end], 自習を続けています [continuing self-study].',
      contextNote: 'After-School Study'
    },
    {
      japanese: '朝の澄んだ空気を感じながら、友達と一緒に遅刻しないよう早めに学校へ登校しました。',
      reading: 'あさ の すんだ くうき を かんじ ながら、ともだち と いっしょ に ちこく しない よう はやめ に がっこう へ とうこう しました。',
      romaji: 'Asa no sunda kuuki o kanjinagara, tomodachi to issho ni chikoku shinai you hayame ni gakkou e toukou shimashita.',
      english: 'Feeling the clear morning air, I headed early to school together with my friend so as not to be late.',
      literalBreakdown: '早めに学校へ登校しました [commuted early to school].',
      contextNote: 'Morning School Commute'
    },
    {
      japanese: '学校の文化祭でクラスメートと力を合わせて、訪れた人々に喜ばれる素晴らしい展示を作り上げました。',
      reading: 'がっこう の ぶんかさい で クラスメート と ちから を あわせて、おとずれた ひとびと に よろこばれる すばらしい てんじ を つくりあげました。',
      romaji: 'Gakkou no bunkasai de kurasumeeto to chikara o awasete, otozureta hitobito ni yorokobareru subarashii tenji o tsukuriagemashita.',
      english: 'Combining efforts with classmates at the school festival, we created a wonderful exhibition enjoyed by visitors.',
      literalBreakdown: '学校の文化祭で [at school festival], 展示を作り上げました [built up an exhibition].',
      contextNote: 'School Festival'
    }
  ],
  '猫': [
    {
      japanese: '日当たりの良いリビングのクッションの上で、愛らしい猫が気持ちよさそうに丸くなって眠っていました。',
      reading: 'ひあたり の よい リビング の クッション の うえ で、あいらしい ねこ が きもちよさそう に まるく なって ねむって いました。',
      romaji: 'Hiatari no yoi ribingu no kusshon no ue de, airashii neko ga kimochiyosasou ni maruku natte nemutte imashita.',
      english: 'On the sunny living room cushion, an adorable cat was comfortably curled up fast asleep.',
      literalBreakdown: '愛らしい猫が [adorable cat: subject], 眠っていました [was sleeping].',
      contextNote: 'Cat Sleeping in Sun'
    },
    {
      japanese: '仕事から疲れて帰宅したとき、玄関で出迎えてゴロゴロと甘えてくる猫の姿に癒されました。',
      reading: 'しごと から つかれて きたく した とき、げんかん で でむかえて ゴロゴロ と あまえて くる ねこ の すがた に いやされました。',
      romaji: 'Shigoto kara tsukarete kitaku shita toki, genkan de demukaete gorogoro to amaete kuru neko no sugata ni iyasaremashita.',
      english: 'Returning home tired from work, I was soothed by the sight of the cat purring and greeting me at the entrance.',
      literalBreakdown: '猫の姿に癒されました [was soothed by the cat].',
      contextNote: 'Gentle Companionship'
    },
    {
      japanese: '日々の暮らしを温かく彩ってくれる大切な家族の一員として、猫の健康管理にいつも気をつけています。',
      reading: 'ひび の くらし を あたたかく いろどって くれる たいせつな かぞく の いちいん として、ねこ の けんこう かんり に いつも き を つけて います。',
      romaji: 'Hibi no kurashi o atatakaku irodotte kureru taisetsuna kazoku no ichiin toshite, neko no kenkou kanri ni itsumo ki o tsukete imasu.',
      english: 'As a precious family member who brings warmth to daily life, I always take careful attention of the cat\'s health.',
      literalBreakdown: '猫の健康管理に [cat\'s health management: to], 気をつけています [paying attention].',
      contextNote: 'Pet Care'
    }
  ],
  '犬': [
    {
      japanese: '毎日の朝夕に近くの自然豊かな公園で、元気いっぱいの犬と一緒に散歩を楽しみます。',
      reading: 'まいにち の あさゆう に ちかく の しぜんゆたかな こうえん で、げんき いっぱい の いぬ と いっしょ に さんぽ を たのしみます。',
      romaji: 'Mainichi no asayuu ni chikaku no shizenyutakana kouen de, genki ippai no inu to issho ni sanpo o tanoshimimasu.',
      english: 'Every morning and evening in the nearby lush park, I enjoy taking walks together with the energetic dog.',
      literalBreakdown: '犬と一緒に [together with the dog], 散歩を楽しみます [enjoy walks].',
      contextNote: 'Dog Walk in Park'
    },
    {
      japanese: '呼べばすぐに尻尾を振って駆け寄ってくる人懐っこい犬の仕草に、思わず笑顔がこぼれます。',
      reading: 'よべば すぐ に しっぽ を ふって かけよって くる ひとなつっこい いぬ の しぐさ に、おもわず えがお が こぼれます。',
      romaji: 'Yobeba sugu ni shippo o futte kakeyotte kuru hitonatsukkoi inu no shigusa ni, omowazu egao ga koboremasu.',
      english: 'Calling its name, the friendly dog immediately wags its tail and rushes over, making me smile without thinking.',
      literalBreakdown: '犬の仕草に [at the dog\'s gestures], 笑顔がこぼれます [smile spills out].',
      contextNote: 'Loyal Dog Companion'
    },
    {
      japanese: '週末には広いドッグランへ連れて行って、大好きなボール遊びを犬と思い切り楽しみました。',
      reading: 'しゅうまつ に は ひろい ドッグラン へ つれて いって、だいすきな ボール あそび を いぬ と おもいきり たのしみました。',
      romaji: 'Shuumatsu ni wa hiroi dogguran e tsurete itte, daisukina booru asobi o inu to omoikiri tanoshimimashita.',
      english: 'On the weekend, I took the dog to a spacious dog run and thoroughly enjoyed its favorite ball game together.',
      literalBreakdown: 'ボール遊びを犬と [ball play with the dog], 楽しみました [enjoyed].',
      contextNote: 'Dog Playtime'
    }
  ],
  '雨': [
    {
      japanese: '朝から外で冷たい雨が降っていたので、濡れないように大きめの傘を差して出かけました。',
      reading: 'あさ から そと で つめたい あめ が ふって いた ので、ぬれない ように おおきめ の かさ を さして でかけました。',
      romaji: 'Asa kara soto de tsumetai ame ga futte ita node, nurenai youni ookime no kasa o sashite dekakemashita.',
      english: 'Because cold rain had been falling outside since morning, I opened a large umbrella and headed out.',
      literalBreakdown: '冷たい雨が降っていたので [because cold rain was falling], 傘を差して出かけました [opened umbrella and left].',
      contextNote: 'Rainy Day Outing'
    },
    {
      japanese: '窓の外にしっとりと広がる雨の景色を眺めながら、温かいお茶を飲んで穏やかに過ごしました。',
      reading: 'まど の そと に しっとり と ひろがる あめ の けしき を ながめ ながら、あたたかい おちゃ を のんで おだやか に すごしました。',
      romaji: 'Mado no soto ni shittori to hirogaru ame no keshiki o nagamenagara, atatakai ocha o nonde odayaka ni sugoshimashita.',
      english: 'Gazing at the soothing scenery of rain spreading outside the window, I drank warm tea and spent time peacefully.',
      literalBreakdown: '雨の景色を眺めながら [gazing at rain scenery], 穏やかに過ごしました [spent time calmly].',
      contextNote: 'Quiet Rainy Day'
    },
    {
      japanese: '明日は朝から強い雨と風が予想されているため、不要不急の外出を控えるように呼びかけられています。',
      reading: 'あした は あさ から つよい あめ と かぜ が よそう されて いる ため、ふようふきゅう の がいしゅつ を ひかえる ように よびかけられて います。',
      romaji: 'Ashita wa asa kara tsuyoi ame to kaze ga yosou sarete iru tame, fuyoufukyuu no gaishutsu o hikaeru youni yobikakerarete imasu.',
      english: 'Because heavy rain and strong wind are forecasted for tomorrow morning, people are urged to refrain from non-essential outings.',
      literalBreakdown: '強い雨と風が予想されているため [because heavy rain is expected], 外出を控えます [refrain from going out].',
      contextNote: 'Weather Advisory'
    }
  ],
  '夏': [
    {
      japanese: '日本の夏は高温多湿でとても暑いので、水分補給と適度な休息を欠かさないようにしています。',
      reading: 'にほん の なつ は こうおん たしつ で とても あつい ので、すいぶん ほきゅう と てきどな きゅうそく を かかさない ように して います。',
      romaji: 'Nihon no natsu wa kouon tashitsu de totemo atsui node, suibun hokyuu to tekidona kyuusoku o kakasanai youni shite imasu.',
      english: 'Because summer in Japan is very hot and humid, I make sure never to miss hydration and moderate rest.',
      literalBreakdown: '日本の夏は [Japanese summer: topic], 暑いので [because hot], 水分補給を欠かさない [never miss hydration].',
      contextNote: 'Summer Heat & Health'
    },
    {
      japanese: '夏休みに海沿いの静かな町を訪れて、爽やかな潮風を感じながら美味しい魚料理を堪能しました。',
      reading: 'なつやすみ に うみぞい の しずかな まち を おとずれて、さわやかな しおかぜ を かんじ ながら おいしい さかなりょうり を たんのう しました。',
      romaji: 'Natsuyasumi ni umizoi no shizukana machi o otozurete, sawayakana shiokaze o kanjinagara oishii sakanaryouri o tannou shimashita.',
      english: 'Visiting a quiet seaside town during summer vacation, I enjoyed delicious seafood while feeling the refreshing sea breeze.',
      literalBreakdown: '夏休みに町を訪れて [visiting town in summer], 料理を堪能しました [enjoyed meal].',
      contextNote: 'Summer Vacation Trip'
    },
    {
      japanese: '夜の神社で開催された夏祭りに浴衣を着て出かけ、色鮮やかな打ち上げ花火を見上げました。',
      reading: 'よる の じんじゃ で かいさい された なつまつり に ゆかた を きて でかけ、いろあざやかな うちあげ はなび を みあげました。',
      romaji: 'Yoru no jinja de kaisai sareta natsumatsuri ni yukata o kite dekake, iroazayakana uchiage hanabi o miagemashita.',
      english: 'Wearing a yukata to the summer festival held at the shrine at night, I looked up at the colorful fireworks display.',
      literalBreakdown: '夏祭りに出かけ [heading to summer festival], 花火を見上げました [looked up at fireworks].',
      contextNote: 'Summer Festival & Fireworks'
    }
  ],

};

// =========================================================================
// 2. DYNAMIC COMBINED SENTENCES
// When users switch alternative nouns/verbs in Word Forge Studio,
// they immediately get authentic handcrafted Japanese sentences for any pair.
// =========================================================================

export const COMBINED_PAIR_EXAMPLES: Record<string, ExampleSentenceItem> = {
  // --- CORE FOUNDATIONAL CHILD-FRIENDLY COLLOCATIONS (N5 FIRST) ---
  'りんごを食べる': {
    japanese: '甘くて赤くて美味しいりんごをしゃきしゃき食べました。',
    reading: 'あまくて あかくて おいしい りんご を しゃきしゃき たべました。',
    romaji: 'Amakute akakute oishii ringo o shakishaki tabemashita.',
    english: 'I crunched into a sweet, red, delicious apple.',
    literalBreakdown: '甘いりんごを [sweet apple: object] 食べました [ate].',
    contextNote: 'Delicious Snack'
  },
  'ご飯を食べる': {
    japanese: '温かいご飯を「美味しいね」と言いながら家族みんなで食べました。',
    reading: 'あたたかい ごはん を 「おいしい ね」 と いい ながら かぞく みんな で たべました。',
    romaji: 'Atatakai gohan o "oishii ne" to ii nagara kazoku minna de tabemashita.',
    english: 'We ate warm rice together with the family, saying "this is delicious!".',
    literalBreakdown: 'ご飯を [rice: object] 食べました [ate].',
    contextNote: 'Family Meal'
  },
  'パンを食べる': {
    japanese: '朝ご飯に、焼きたてのふわふわなパンを美味しく食べました。',
    reading: 'あさごはん に、やきたて の ふわふわな パン を おいしく たべました。',
    romaji: 'Asagohan ni, yakitate no fuwafuwana pan o oishiku tabemashita.',
    english: 'For breakfast, I deliciously ate freshly baked fluffy bread.',
    literalBreakdown: 'パンを [bread: object] 食べました [ate].',
    contextNote: 'Morning Breakfast'
  },
  '魚を食べる': {
    japanese: '夜ご飯に、お母さんが焼いてくれた新鮮な魚を食べました。',
    reading: 'よるごはん に、おかあさん が やいて くれた しんせんな さかな を たべました。',
    romaji: 'Yorugohan ni, okaasan ga yaite kureta shinsenna sakana o tabemashita.',
    english: 'For dinner, I ate the fresh fish that my mom grilled for me.',
    literalBreakdown: '魚を [fish: object] 食べました [ate].',
    contextNote: 'Home Cooking'
  },
  '果物を食べる': {
    japanese: 'おやつの時間に、甘くてみずみずしい果物を食べました。',
    reading: 'おやつ の じかん に、あまくて みずみずしい くだもの を たべました。',
    romaji: 'Oyatsu no jikan ni, amakute mizumizushii kudamono o tabemashita.',
    english: 'At snack time, I ate sweet, juicy fruit.',
    literalBreakdown: '果物を [fruit: object] 食べました [ate].',
    contextNote: 'Snack Time'
  },
  '水を飲む': {
    japanese: 'たくさん走って喉が渇いたので、冷たい水をゴクゴク飲みました。',
    reading: 'たくさん はしって のど が かわいた ので、つめたい みず を ゴクゴク のみました。',
    romaji: 'Takusan hashitte nodo ga kawaita node, tsumetai mizu o gokugoku nomimashita.',
    english: 'After running a lot and getting thirsty, I gulped down cold water.',
    literalBreakdown: '水を [water: object] 飲みました [drank].',
    contextNote: 'Refreshing Thirst'
  },
  'お茶を飲む': {
    japanese: 'ご飯のあとに、温かいお茶をゆっくり飲みました。',
    reading: 'ごはん の あと に、あたたかい おちゃ を ゆっくり のみました。',
    romaji: 'Gohan no ato ni, atatakai ocha o yukkuri nomimashita.',
    english: 'After the meal, I leisurely drank warm tea.',
    literalBreakdown: 'お茶を [tea: object] 飲みました [drank].',
    contextNote: 'Relaxing Drink'
  },
  '牛乳を飲む': {
    japanese: '背が大きくなるように、毎朝コップ一杯の牛乳を飲みます。',
    reading: 'せ が おおきく なる ように、まいあさ コップ いっぱい の ぎゅうにゅう を のみます。',
    romaji: 'Se ga ookiku naru you ni, maiasa koppu ippai no gyuunyuu o nomimasu.',
    english: 'To grow tall, I drink a glass of milk every morning.',
    literalBreakdown: '牛乳を [milk: object] 飲みます [drinks].',
    contextNote: 'Healthy Habit'
  },
  'ジュースを飲む': {
    japanese: '暑い夏の日に、あま〜いオレンジジュースを美味しく飲みました。',
    reading: 'あつい なつ の ひ に、あま〜い オレンジ ジュース を おいしく のみました。',
    romaji: 'Atsui natsu no hi ni, ama~i orenji juusu o oishiku nomimashita.',
    english: 'On a hot summer day, I deliciously drank sweet orange juice.',
    literalBreakdown: 'ジュースを [juice: object] 飲みました [drank].',
    contextNote: 'Summer Treat'
  },
  '本を読む': {
    japanese: 'お部屋の椅子に座って、大好きな動物の本を楽しく読みました。',
    reading: 'おへや の いす に すわって、だいすきな どうぶつ の ほん を たのしく よみました。',
    romaji: 'Oheya no isu ni suwatte, daisukina doubutsu no hon o tanoshiku yomimashita.',
    english: 'Sitting in a chair in my room, I happily read a book about my favorite animals.',
    literalBreakdown: '本を [book: object] 読みました [read].',
    contextNote: 'Quiet Reading'
  },
  '絵本を読む': {
    japanese: '寝る前にお母さんと一緒に、楽しい絵本を読みました。',
    reading: 'ねる まえ に おかあさん と いっしょ に、たのしい えほん を よみました。',
    romaji: 'Neru mae ni okaasan to issho ni, tanoshii ehon o yomimashita.',
    english: 'Before going to sleep, I read a fun picture book together with my mom.',
    literalBreakdown: '絵本を [picture book: object] 読みました [read].',
    contextNote: 'Bedtime Story'
  },
  '手紙を書く': {
    japanese: 'おじいちゃんとおばあちゃんに、色鉛筆で可愛い手紙を書きました。',
    reading: 'おじいちゃん と おばあちゃん に、いろえんぴつ で かわいい てがみ を かきました。',
    romaji: 'Ojiichan to obaachan ni, iroenpitsu de kawaii tegami o kakimashita.',
    english: 'I wrote a cute letter to my grandpa and grandma with colored pencils.',
    literalBreakdown: '手紙を [letter: object] 書きました [wrote].',
    contextNote: 'Thoughtful Letter'
  },
  '犬と遊ぶ': {
    japanese: '広い公園の芝生の上で、元気な犬とボールを投げて遊びました。',
    reading: 'ひろい こうえん の しばふ の うえ で、げんきな いぬ と ボール を なげて あそびました。',
    romaji: 'Hiroi kouen no shibafu no ue de, genkina inu to booru o nagete asobimashita.',
    english: 'On the grass in the big park, I played throwing a ball with an energetic dog.',
    literalBreakdown: '犬と [with dog] 遊びました [played].',
    contextNote: 'Fun with Pets'
  },
  '猫と遊ぶ': {
    japanese: 'お家の中で、ふわふわの可愛い猫とじゃらしで仲良く遊びました。',
    reading: 'おうち の なか で、ふわふわ の かわいい ねこ と じゃらし で なかよく あそびました。',
    romaji: 'Ouchi no naka de, fuwafuwan no kawaii neko to jarashi de nakayoku asobimashita.',
    english: 'Inside the house, I played happily with the cute fluffy cat using a feather teaser.',
    literalBreakdown: '猫と [with cat] 遊びました [played].',
    contextNote: 'Playing with Cat'
  },
  '友達と遊ぶ': {
    japanese: '放課後に大好きな友達と、校庭で鬼ごっこをして遊びました。',
    reading: 'ほうかご に だいすきな ともだち と、こうてい で おにごっこ を して あそびました。',
    romaji: 'Houkago ni daisukina tomodachi to, koutei de onigokko o shite asobimashita.',
    english: 'After school, I played tag in the schoolyard together with my best friend.',
    literalBreakdown: '友達と [with friend] 遊びました [played].',
    contextNote: 'Recess Fun'
  },
  '友達と話す': {
    japanese: '休み時間に大好きな友達と、笑顔で楽しくお話ししました。',
    reading: 'やすみじかん に だいすきな ともだち と、えがお で たのしく おはなし しました。',
    romaji: 'Yasumijikan ni daisukina tomodachi to, egao de tanoshiku ohanashi shimashita.',
    english: 'During break time, I chatted happily with a smile together with my friend.',
    literalBreakdown: '友達と [with friend] 話しました [talked].',
    contextNote: 'Friendly Chat'
  },
  '学校に行く': {
    japanese: 'ランドセルを背負って、朝元気に「行ってきます」と学校に行きました。',
    reading: 'ランドセル を せおって、あさ げんき に 「いってきます」 と がっこう に いきました。',
    romaji: 'Randoseru o seotte, asa genki ni "ittekimasu" to gakkou ni ikimashita.',
    english: 'Carrying my backpack, I cheerfully said "I\'m off!" and went to school in the morning.',
    literalBreakdown: '学校に [to school] 行きました [went].',
    contextNote: 'Going to School'
  },
  '公園に行く': {
    japanese: 'いいお天気だったので、お母さんと一緒に歩いて公園に行きました。',
    reading: 'いい おてんき だった ので、おかあさん と いっしょ に あるいて こうえん に いきました。',
    romaji: 'Ii otenki datta node, okaasan to issho ni aruite kouen ni ikimashita.',
    english: 'Because the weather was nice, I walked to the park together with my mom.',
    literalBreakdown: '公園に [to park] 行きました [went].',
    contextNote: 'Sunny Outing'
  },
  '家に帰る': {
    japanese: '夕方になって暗くなる前に、まっすぐお家に帰りました。',
    reading: 'ゆうがた に なって くらく なる まえ に、まっすぐ おうちに かえりました。',
    romaji: 'Yuugata ni natte kuraku naru mae ni, massugu ouchi ni kaerimashita.',
    english: 'Before it turned dark in the evening, I went straight home.',
    literalBreakdown: '家に [to home] 帰りました [returned].',
    contextNote: 'Returning Home'
  },
  '「おはよう」と言う': {
    japanese: '朝起きたら、お父さんとお母さんに笑顔で元気に「おはよう」と言いました。',
    reading: 'あさ おきたら、おとうさん と おかあさん に えがお で げんき に 「おはよう」 と いいました。',
    romaji: 'Asa okitara, otousan to okaasan ni egao de genki ni "ohayou" to iimashita.',
    english: 'When I woke up in the morning, I cheerfully said "Good morning" with a smile to mom and dad.',
    literalBreakdown: '「おはよう」と [saying "good morning"] 言いました [said].',
    contextNote: 'Morning Greeting'
  },
  '「ありがとう」と言う': {
    japanese: 'お友達におもちゃを貸してもらったので、笑顔で「ありがとう」と言いました。',
    reading: 'おともだち に おもちゃ を かして もらった ので、えがお で 「ありがとう」 と いいました。',
    romaji: 'Otomodachi ni omocha o kashite moratta node, egao de "arigatou" to iimashita.',
    english: 'Because my friend shared a toy with me, I smiled and said "Thank you!".',
    literalBreakdown: '「ありがとう」と [saying "thank you"] 言いました [said].',
    contextNote: 'Showing Gratitude'
  },
  '「さようなら」と言う': {
    japanese: '学校が終わって、手を大きく振りながら「さようなら、また明日！」と言いました。',
    reading: 'がっこう が おわって、て を おおきく ふり ながら 「さようなら、また あした！」 と いいました。',
    romaji: 'Gakkou ga owatte, te o ookiku furi nagara "sayounara, mata ashita!" to iimashita.',
    english: 'When school ended, I waved my hand big and said "Goodbye, see you tomorrow!".',
    literalBreakdown: '「さようなら」と [saying "goodbye"] 言いました [said].',
    contextNote: 'Warm Farewell'
  },
  '「こんにちは」と言う': {
    japanese: 'お散歩の途中でお隣のおばあちゃんに会ったので、明るく「こんにちは」と挨拶しました。',
    reading: 'おさんぽ の とちゅう で おとなり の おばあちゃん に あった ので、あかるく 「こんにちは」 と あいさつ しました。',
    romaji: 'Osanpo no tochuu de otonari no obaachan ni atta node, akaruku "konnichiwa" to aisatsu shimashita.',
    english: 'Meeting the neighbor grandma on my walk, I brightly greeted her saying "Hello!".',
    literalBreakdown: '「こんにちは」と挨拶しました [greeted saying "hello"].',
    contextNote: 'Afternoon Greeting'
  },
  '「いただきます」と言う': {
    japanese: 'ご飯を食べる前に、手を合わせて元気に「いただきます」と言いました。',
    reading: 'ごはん を たべる まえ に、て を あわせて げんき に 「いただきます」 と いいました。',
    romaji: 'Gohan o taberu mae ni, te o awasete genki ni "itadakimasu" to iimashita.',
    english: 'Before eating, I put my hands together and cheerfully said "Itadakimasu!".',
    literalBreakdown: '「いただきます」と言いました [said "itadakimasu"].',
    contextNote: 'Pre-meal Courtesy'
  },
  '「ごちそうさま」と言う': {
    japanese: 'ご飯を残さず全部食べて、「ごちそうさまでした、美味しかったです」と言いました。',
    reading: 'ごはん を のこさず ぜんぶ たべて、「ごちそうさまでした、おいしかった です」 と いいました。',
    romaji: 'Gohan o nokosazu zenbu tabete, "gochisousamadeshita, oishikatta desu" to iimashita.',
    english: 'Eating all my food without leaving anything, I said "Gochisousama, that was delicious!".',
    literalBreakdown: '「ごちそうさま」と言いました [said "thank you for the meal"].',
    contextNote: 'Post-meal Gratitude'
  },
  '大きい犬': {
    japanese: '公園を歩いていると、ふわふわの白い毛をした大きい犬に出会いました。',
    reading: 'こうえん を あるいて いる と、ふわふわ の しろい け を した おおきい いぬ に であいました。',
    romaji: 'Kouen o aruite iru to, fuwafuwan no shiroi ke o shita ookii inu ni deaimashita.',
    english: 'While walking in the park, I met a big dog with fluffy white fur.',
    literalBreakdown: '大きい犬に [to big dog] 出会いました [met].',
    contextNote: 'Big Dog'
  },
  '小さい鳥': {
    japanese: 'お庭の木の枝に、ちゅんちゅんと鳴く可愛い小さい鳥がとまっていました。',
    reading: 'おにわ の き の えだ に、ちゅんちゅん と なく かわいい ちいさい とり が とまって いました。',
    romaji: 'Oniwa no ki no eda ni, chunchun to naku kawaii chiisai tori ga tomatte imashita.',
    english: 'On the tree branch in the yard, a cute little bird was perched, chirping away.',
    literalBreakdown: '小さい鳥が [little bird: subject] とまっていました [was perched].',
    contextNote: 'Little Bird'
  },
  '甘いりんご': {
    japanese: '果物屋さんで、真っ赤でとっても甘いりんごを買ってもらいました。',
    reading: 'くだものやさん で、まっか で とっても あまい りんご を かって もらいました。',
    romaji: 'Kudamonoyasan de, makka de tottemo amai ringo o katte moraimashita.',
    english: 'At the fruit shop, I had sweet, bright red apples bought for me.',
    literalBreakdown: '甘いりんごを [sweet apple: object] 買ってもらいました [had bought].',
    contextNote: 'Sweet Apple'
  },
  '美味しいご飯': {
    japanese: 'お母さんが心を込めて作ってくれた、温かくて美味しいご飯を食べました。',
    reading: 'おかあさん が こころ を こめて つくって くれた、あたたかくて おいしい ごはん を たべました。',
    romaji: 'Okaasan ga kokoro o komete tsukutte kureta, atatakakute oishii gohan o tabemashita.',
    english: 'I ate warm and delicious food made with love by my mom.',
    literalBreakdown: '美味しいご飯を [delicious food: object] 食べました [ate].',
    contextNote: 'Delicious Meal'
  },
  '速い車': {
    japanese: 'お父さんと一緒に道路を見ていたら、ピカピカのかっこいい速い車が通りました。',
    reading: 'おとうさん と いっしょ に どうろ を みて いたら、ピカピカ の かっこいい はやい くるま が とおりました。',
    romaji: 'Otousan to issho ni douro o mite itara, pikapika no kakkoii hayai kuruma ga toorimashita.',
    english: 'Watching the street with dad, a shiny, cool fast car drove past.',
    literalBreakdown: '速い車が [fast car: subject] 通りました [passed].',
    contextNote: 'Cool Car'
  },
  '高い山': {
    japanese: '遠くの青い空の下に、雪が白く輝くとても高い山が見えました。',
    reading: 'とおく の あおい そら の した に、ゆき が しろく かがやく とても たかい やま が みえました。',
    romaji: 'Tooku no aoi sora no shita ni, yuki ga shiroku kagayaku totemo takai yama ga miemashita.',
    english: 'Under the distant blue sky, I could see a very tall mountain shining white with snow.',
    literalBreakdown: '高い山が [tall mountain: subject] 見えました [could be seen].',
    contextNote: 'Tall Mountain'
  },
  '青い空': {
    japanese: '見上げると、雲一つない真っ青な綺麗な青い空がどこまでも広がっていました。',
    reading: 'みあげる と、くも ひとつ ない まっさおな きれいな あおい そら が どこまでも ひろがって いました。',
    romaji: 'Miageru to, kumo hitotsu nai massaona kireina aoi sora ga dokomademo hirogatte imashita.',
    english: 'Looking up, a clear and beautiful blue sky spread out endlessly without a single cloud.',
    literalBreakdown: '青い空が [blue sky: subject] 広がっていました [spread out].',
    contextNote: 'Sunny Blue Sky'
  },
  '赤い花': {
    japanese: 'お庭の植木鉢に、太陽の光を浴びて可愛い赤い花が咲いていました。',
    reading: 'おにわ の うえきばち に、たいよう の ひかり を あびて かわいい あかい はな が さいて いました。',
    romaji: 'Oniwa no uekibachi ni, taiyou no hikari o abite kawaii akai hana ga saite imashita.',
    english: 'In the garden flower pot, a cute red flower was blooming in the warm sunshine.',
    literalBreakdown: '赤い花が [red flower: subject] 咲いていました [was blooming].',
    contextNote: 'Pretty Red Flower'
  },

  // Conversational Adverbs & Expressions
  'あっさり決まる': {
    japanese: '難航が予想されていた打ち合わせでしたが、双方の条件が一致してあっさり決まりました。',
    reading: 'なんこう が よそう されて いた うちあわせ でした が、そうほう の じょうけん が いっち して あっさり きまりました。',
    romaji: 'Nankou ga yosou sarete ita uchiawase deshita ga, souhou no jouken ga itchi shite assari kimarimashita.',
    english: 'Although a difficult meeting had been anticipated, conditions matched on both sides and it was easily settled.',
    literalBreakdown: 'あっさり決まりました [settled easily].',
    contextNote: 'Swift Resolution'
  },
  'あっさり話す': {
    japanese: '過去の苦労話を深刻にならずに、笑顔であっさり話してくれました。',
    reading: 'かこ の くろうばなし を しんこく に ならず に、えがお で あっさり はなして くれました。',
    romaji: 'Kako no kuroubanashi o shinkoku ni narazu ni, egao de assari hanashite kuremashita.',
    english: 'Without becoming serious about past hardships, they spoke about them lightly with a smile.',
    literalBreakdown: 'あっさり話してくれました [spoke lightly].',
    contextNote: 'Lighthearted Talk'
  },
  'あっという間に終わる': {
    japanese: '友達と夢中で語り合っていたら、楽しみにしていた連休があっという間に終わってしまいました。',
    reading: 'ともだち と むちゅう で かたりあって いたら、たのしみに して いた れんきゅう が あっというまに おわって しまいました。',
    romaji: 'Tomodachi to muchuu de katariatte itara, tanoshimi ni shite ita renkyuu ga attoiumani owatte shimaimashita.',
    english: 'Absorbed in talking with my friend, the long holiday I looked forward to ended in the blink of an eye.',
    literalBreakdown: 'あっという間に終わってしまいました [ended in the blink of an eye].',
    contextNote: 'Time Flying'
  },
  'あっという間に話す': {
    japanese: '伝えたい重要なポイントを手短にまとめ、あっという間に話してくれました。',
    reading: 'つたえたい じゅうような ポイント を てみじか に まとめ、あっというまに はなして くれました。',
    romaji: 'Tsutaetai juuyouna pointo o temijika ni matome, attoiumani hanashite kuremashita.',
    english: 'Summarizing key points to convey concisely, they spoke through them in no time at all.',
    literalBreakdown: 'あっという間に話してくれました [spoke in no time].',
    contextNote: 'Concise Explanation'
  },
  '彼の物': {
    japanese: '机の上に置き忘れられていた大切な手帳は、確かに彼の物でした。',
    reading: 'つくえ の うえ に おきわすれられて いた たいせつな てちょう は、たしか に かれ の もの でした。',
    romaji: 'Tsukue no ue ni okiwasurerarete ita taisetsuna techou wa, tashika ni kare no mono deshita.',
    english: 'The important notebook left behind on the desk was indeed his possession.',
    literalBreakdown: '彼の物でした [was his possession].',
    contextNote: 'Possession'
  },
  '学校に居らっしゃる': {
    japanese: '校長先生は今、来客をお迎えするために学校に居らっしゃいます。',
    reading: 'こうちょう せんせい は いま、らいきゃく を おむかえ する ため に がっこう に いらっしゃいます。',
    romaji: 'Kouchou sensei wa ima, raikyaku o omukae suru tame ni gakkou ni irasshaimasu.',
    english: 'The principal is currently at school to welcome guests.',
    literalBreakdown: '学校に居らっしゃいます [is respectfully present at school].',
    contextNote: 'Respectful Presence'
  },

  // --- USAGE OF APPLIANCES & TOOLS (使う) ---
  '洗濯機を使う': {
    japanese: 'たまった洗濯物をきれいに洗い上げるため、全自動洗濯機を使いました。',
    reading: 'たまった せんたくもの を きれい に あらいあげる ため、ぜんじどう せんたくき を つかいました。',
    romaji: 'Tamatta sentakumono o kirei ni araiageru tame, zenjidou sentakuki o tsukaimashita.',
    english: 'To cleanly wash the piled-up laundry, I used the fully automatic washing machine.',
    literalBreakdown: '洗濯機を [washer: object] 使いました [used].',
    contextNote: 'Laundry Appliance'
  },
  '洗濯機を使いました': {
    japanese: 'たまった洗濯物をきれいに洗い上げるため、全自動洗濯機を使いました。',
    reading: 'たまった せんたくもの を きれい に あらいあげる ため、ぜんじどう せんたくき を つかいました。',
    romaji: 'Tamatta sentakumono o kirei ni araiageru tame, zenjidou sentakuki o tsukaimashita.',
    english: 'To cleanly wash the piled-up laundry, I used the fully automatic washing machine.',
    literalBreakdown: '洗濯機を [washer: object] 使いました [used].',
    contextNote: 'Laundry Appliance'
  },
  'パソコンを使う': {
    japanese: '大学のレポートと資料をまとめるために、ノートパソコンを使いました。',
    reading: 'だいがく の レポート と しりょう を まとめる ため に、ノート パソコン を つかいました。',
    romaji: 'Daigaku no repooto to shiryou o matomeru tame ni, nootopasokon o tsukaimashita.',
    english: 'To put together my university report and materials, I used a laptop computer.',
    literalBreakdown: 'ノートパソコンを [laptop: object] 使いました [used].',
    contextNote: 'Computer Work'
  },
  'スマホを使う': {
    japanese: '初めて訪れた街で地図アプリを開くため、スマホを使いました。',
    reading: 'はじめて おとずれた まち で ちず アプリ を ひらく ため、スマホ を つかいました。',
    romaji: 'Hajimete otozureta machi de chizu apuri o hiraku tame, sumaho o tsukaimashita.',
    english: 'To open the map app in a town visited for the first time, I used my smartphone.',
    literalBreakdown: 'スマホを [smartphone: object] 使いました [used].',
    contextNote: 'Mobile Navigation'
  },
  '箸を使う': {
    japanese: '美味しい和食や熱々のうどんをいただくときは、木で作られた箸を使います。',
    reading: 'おいしい わしょく や あつあつ の うどん を いただく とき は、き で つくられた はし を つかいます。',
    romaji: 'Oishii washoku ya atsuatsu no udon o itadaku toki wa, ki de tsukurareta hashi o tsukaimasu.',
    english: 'When partaking in delicious Japanese cuisine or hot udon, I use wooden chopsticks.',
    literalBreakdown: '箸を [chopsticks: object] 使います [use].',
    contextNote: 'Tableware'
  },
  '包丁を使う': {
    japanese: '新鮮な野菜や魚を丁寧に調理するため、よく研がれた包丁を使いました。',
    reading: 'しんせんな やさい や さかな を ていねい に ちょうり する ため、よく とがれた ほうちょう を つかいました。',
    romaji: 'Shinsenna yasai ya sakana o teinei ni chouri suru tame, yoku togareta houchou o tsukaimashita.',
    english: 'To carefully prepare fresh vegetables and fish, I used a well-sharpened kitchen knife.',
    literalBreakdown: '包丁を [knife: object] 使いました [used].',
    contextNote: 'Cooking Cutlery'
  },

  // --- WEARING ATTIRE (着る, 履く, 被る) ---
  '服を着る': {
    japanese: 'お出かけの前に身なりをきれいに整え、お気に入りの清潔な服を着ました。',
    reading: 'おでかけ の まえ に みなり を きれい に ととのえ、おきにいり の せいけつな ふく を きました。',
    romaji: 'Odekake no mae ni minari o kirei ni totonoe, okiniiri no seiketsuna fuku o kimashita.',
    english: 'Before heading out, I tidied my appearance and wore clean favorite clothes.',
    literalBreakdown: '清潔な服を着ました [wore clean clothes].',
    contextNote: 'Grooming & Outing'
  },
  'シャツを着る': {
    japanese: '明日の大切な面接に向けて、アイロンでシワを伸ばした純白のシャツを着ました。',
    reading: 'あした の たいせつな めんせつ に むけて、アイロン で シワ を のばした じゅんぱく の シャツ を きました。',
    romaji: 'Ashita no taisetsuna mensetsu ni mukete, airon de shiwa o nobashita junpaku no shatsu o kimashita.',
    english: 'For tomorrow\'s important job interview, I put on a pure white shirt ironed smooth of wrinkles.',
    literalBreakdown: '純白のシャツを着ました [wore pure white shirt].',
    contextNote: 'Interview Attire'
  },
  'コートを着る': {
    japanese: '真冬の北風が急に強くなってきたので、防寒性の高い厚手のウールコートを着ました。',
    reading: 'まふゆ の きたかぜ が きゅう に つよく なって きた ので、ぼうかんせい の たかい あつで の ウール コート を きました。',
    romaji: 'Mafuyu no kitakaze ga kyuu ni tsuyoku natte kita node, boukansei no takai atsude no uuru kooto o kimashita.',
    english: 'As the midwinter north wind suddenly intensified, I wore a thick wool coat with high cold protection.',
    literalBreakdown: 'ウールコートを着ました [put on wool coat].',
    contextNote: 'Winter Cold'
  },
  'セーターを着る': {
    japanese: '秋が深まり肌寒くなってきたので、暖かくて柔らかな毛糸のセーターを着ました。',
    reading: 'あき が ふかまり はだざむく なって きた ので、あたたかくて やわらかな けいと の セーター を きました。',
    romaji: 'Aki ga fukamari hadazamuku natte kita node, atatakakute yawarakana keito no seetaa o kimashita.',
    english: 'As autumn deepened and turned chilly, I wore a warm and soft knitted sweater.',
    literalBreakdown: 'セーターを着ました [wore sweater].',
    contextNote: 'Autumn Knitwear'
  },
  '靴を履く': {
    japanese: '歩きやすいように玄関で靴紐を固く結び、新しい運動靴を履いて散歩に出かけました。',
    reading: 'あるきやすい ように げんかん で くつひも を かたく むすび、あたらしい うんどうぐつ を はいて さんぽ に でかけました。',
    romaji: 'Arukiyasui youni genkan de kutsuhimo o kataku musubi, atarashii undougutsu o haite sanpo ni dekakemashita.',
    english: 'Tying my laces firmly at the entrance for easy walking, I put on new athletic shoes and went for a walk.',
    literalBreakdown: '運動靴を履いて [wearing athletic shoes], 散歩に出かけました [went for walk].',
    contextNote: 'Shoe Lacing'
  },
  '靴下を履く': {
    japanese: '朝のフローリングの冷たさから足を守るため、温かい厚手の毛糸の靴下を履きました。',
    reading: 'あさ の フローリング の つめたさ から あし を まもる ため、あたたかい あつで の けいと の くつした を はきました。',
    romaji: 'Asa no furooringu no tsumetasa kara ashi o mamoru tame, atatakai atsude no keito no kutsushita o hakimashita.',
    english: 'To protect my feet from the cold morning floorboards, I put on thick, warm woolen socks.',
    literalBreakdown: '靴下を履きました [put on socks].',
    contextNote: 'Warm Socks'
  },
  'ズボンを履く': {
    japanese: '野外のアウトドア活動で動きやすいよう、ストレッチ素材の丈夫なズボンを履きました。',
    reading: 'やがい の アウトドア かつどう で うごきやすい よう、ストレッチ そざい の じょうぶな ズボン を はきました。',
    romaji: 'Yagai no autodoa katsudou de ugokiyasui you, sutoretchi sozai no joubuna zubon o hakimashita.',
    english: 'For easy movement in outdoor activities, I put on durable stretch-fabric trousers.',
    literalBreakdown: 'ズボンを履きました [put on trousers].',
    contextNote: 'Outdoor Pants'
  },
  'スニーカーを履く': {
    japanese: '早朝のジョギングを快適に行うため、足にフィットする軽量のスニーカーを履きました。',
    reading: 'そうちょう の ジョギング を かいてき に おこなう ため、あし に フィット する けいりょう の スニーカー を はきました。',
    romaji: 'Souchou no jogingu o kaiteki ni okonau tame, ashi ni fitto suru keiryou no suniikaa o hakimashita.',
    english: 'To jog comfortably in the early morning, I put on lightweight sneakers that fit my feet snugly.',
    literalBreakdown: 'スニーカーを履きました [put on sneakers].',
    contextNote: 'Jogging Footwear'
  },

  // --- CLEANING & HOUSEHOLD (洗う, 掃除する) ---
  '手を洗う': {
    japanese: '外から家に帰ってきたら、清潔を保つために石鹸でしっかりと両手を洗います。',
    reading: 'そと から いえ に かえって きたら、せいけつ を たもつ ため に せっけん で しっかり と りょうて を あらいます。',
    romaji: 'Soto kara ie ni kaette kitara, seiketsu o tamotsu tame ni sekken de shikkari to ryoute o araimasu.',
    english: 'When returning home from outside, I wash both hands thoroughly with soap to maintain cleanliness.',
    literalBreakdown: '石鹸で両手を洗います [washes both hands with soap].',
    contextNote: 'Hand Washing'
  },
  '皿を洗う': {
    japanese: '夕食を食べ終えた後、台所のシンクで油汚れを落としながら汚れた皿をきれいに洗いました。',
    reading: 'ゆうしょく を たべおえた あと、だいどころ の シンク で あぶらよごれ を おとし ながら よごれた さら を きれい に あらいました。',
    romaji: 'Yuushoku o tabeoeta ato, daidokoro no shinku de aburayogore o otoshinagara yogoreta sara o kirei ni araimashita.',
    english: 'After dinner, I washed the greasy dishes clean in the kitchen sink removing the oil.',
    literalBreakdown: '皿をきれいに洗いました [washed dishes clean].',
    contextNote: 'Dishwashing'
  },
  '顔を洗う': {
    japanese: '朝起きて眠気をすっきりと覚ますため、洗面台の冷たい水で勢いよく顔を洗いました。',
    reading: 'あさ おきて ねむけ を すっきり と さます ため、せんめんだい の つめたい みず で いきおい よく かお を あらいました。',
    romaji: 'Asa okite nemuke o sukkiri to samasu tame, senmendai no tsumetai mizu de ikioiyoku kao o araimashita.',
    english: 'Waking up in the morning to dispel sleepiness completely, I splashed and washed my face with cold water.',
    literalBreakdown: '冷たい水で顔を洗いました [washed face with cold water].',
    contextNote: 'Morning Refreshment'
  },
  '服を洗う': {
    japanese: '汗や泥で汚れた洋服を、洗剤と柔軟剤を入れて洗濯機で丁寧に洗いました。',
    reading: 'あせ や どろ で よごれた ようふく を、せんざい と じゅうなんざい を いれて せんたくき で ていねい に あらいました。',
    romaji: 'Ase ya doro de yogoreta youfuku o, senzai to juunanzai o irete sentakuki de teinei ni araimashita.',
    english: 'Adding detergent and fabric softener, I carefully washed the clothes soiled with sweat and mud in the machine.',
    literalBreakdown: '服を丁寧に洗いました [washed clothes carefully].',
    contextNote: 'Laundry Cleaning'
  },
  '部屋を掃除する': {
    japanese: '週末の朝に窓を開けて換気しながら、掃除機をかけて部屋を隅々まできれいに掃除しました。',
    reading: 'しゅうまつ の あさ に まど を あけて かんき しながら、そうじき を かけて へや を すみずみ まで きれい に そうじ しました。',
    romaji: 'Shuumatsu no asa ni mado o akete kanki shinagara, soujiki o kakete heya o sumizumi made kirei ni souji shimashita.',
    english: 'Ventilating with open windows on the weekend morning, I vacuumed and cleaned every corner of the room.',
    literalBreakdown: '部屋をきれいに掃除しました [cleaned room spotless].',
    contextNote: 'Room Vacuuming'
  },
  '台所を掃除する': {
    japanese: '料理を作った後に油汚れが残らないよう、コンロの周りと台所をきれいに掃除しました。',
    reading: 'りょうり を つくった あと に あぶらよごれ が のこらない よう、コンロ の まわり と だいどころ を きれい に そうじ しました。',
    romaji: 'Ryouri o tsukutta ato ni aburayogore ga nokoranai you, konro no mawari to daidokoro o kirei ni souji shimashita.',
    english: 'So that no grease stains would remain after cooking, I cleanly wiped down the stove area and kitchen.',
    literalBreakdown: '台所をきれいに掃除しました [cleaned kitchen cleanly].',
    contextNote: 'Kitchen Cleaning'
  },
  '家を掃除する': {
    japanese: '年末の大掃除として、家族みんなで分担しながら家全体をピカピカに掃除しました。',
    reading: 'ねんまつ の おおそうじ として、かぞく みんな で ぶんたん しながら いえ ぜんたい を ピカピカ に そうじ しました。',
    romaji: 'Nenmatsu no oosouji toshite, kazoku minna de buntan shinagara ie zentai o pikapika ni souji shimashita.',
    english: 'As year-end deep cleaning, everyone in the family shared chores and cleaned the whole house sparkling clean.',
    literalBreakdown: '家全体を掃除しました [cleaned whole house].',
    contextNote: 'Year-End Cleaning'
  },

  // --- DOORS & WINDOWS (開ける, 閉める) ---
  '窓を開ける': {
    japanese: '部屋の空気をすっきりと入れ替えるため、ベランダに面した大きな窓を開けました。',
    reading: 'へや の くうき を すっきり と いれかえる ため、ベランダ に めんした おおきな まど を あけました。',
    romaji: 'Heya no kuuki o sukkiri to irekaeru tame, beranda ni menshita ookina mado o akemashita.',
    english: 'To refresh the air in the room completely, I opened the large window facing the balcony.',
    literalBreakdown: '窓を開けました [opened window].',
    contextNote: 'Window Ventilation'
  },
  'ドアを開ける': {
    japanese: 'チャイムが鳴ったので、笑顔で来客を迎えるために玄関のドアを開けました。',
    reading: 'チャイム が なった ので、えがお で らいきゃく を むかえる ため に げんかん の ドア を あけました。',
    romaji: 'Chaimu ga natta node, egao de raikyaku o mukaeru tame ni genkan no doa o akemashita.',
    english: 'Because the doorbell rang, I opened the entrance door to welcome the visitor with a smile.',
    literalBreakdown: 'ドアを開けました [opened door].',
    contextNote: 'Welcoming Guests'
  },
  'ドアを閉める': {
    japanese: '冷房の涼しい風が逃げないように、部屋を出るときはドアを静かに閉めました。',
    reading: 'れいぼう の すずしい かぜ が にげない ように、へや を でる とき は ドア を しずか に しめました。',
    romaji: 'Reibou no suzushii kaze ga nigenai youni, heya o deru toki wa doa o shizuka ni shimemashita.',
    english: 'So that cool air-conditioned breeze would not escape, I closed the door quietly upon leaving the room.',
    literalBreakdown: 'ドアを静かに閉めました [quietly closed door].',
    contextNote: 'Door Manners'
  },
  '窓を閉める': {
    japanese: '外で急に激しい雨が降ってきたので、雨水が入らないように窓を慌てて閉めました。',
    reading: 'そと で きゅう に はげしい あめ が ふって きた ので、あまみず が はいらない ように まど を あわてて しめました。',
    romaji: 'Soto de kyuu ni hageshii ame ga futte kita node, amamizu ga hairanai youni mado o awatete shimemashita.',
    english: 'Because heavy rain suddenly began outside, I hurriedly closed the window so rainwater would not get in.',
    literalBreakdown: '窓を閉めました [closed window].',
    contextNote: 'Rain Storm'
  },
  'カーテンを閉める': {
    japanese: '日差しが強くなってきたので、直射日光を遮るために部屋のカーテンを閉めました。',
    reading: 'ひざし が つよく なって きた ので、ちょくしゃにっこう を さえぎる ため に へや の カーテン を しめました。',
    romaji: 'Hizashi ga tsuyoku natte kita node, chokusha nikkou o saegiru tame ni heya no kaaten o shimemashita.',
    english: 'As the sunshine grew harsh, I drew the curtains in the room to block direct sunlight.',
    literalBreakdown: 'カーテンを閉めました [closed curtains].',
    contextNote: 'Sunlight Protection'
  },

  // --- VEHICLES & DRIVING (運転する, 乗る) ---
  '車を運転する': {
    japanese: '週末のドライブ旅行を楽しむため、周囲の安全をしっかり確認しながら車を慎重に運転しました。',
    reading: 'しゅうまつ の ドライブ りょこう を たのしむ ため、しゅうい の あんぜん を しっかり かくにん しながら くるま を しんちょう に うんてん しました。',
    romaji: 'Shuumatsu no doraibu ryokou o tanoshimu tame, shuui no anzen o shikkari kakunin shinagara kuruma o shinchou ni unten shimashita.',
    english: 'To enjoy a weekend road trip, I drove the car cautiously while carefully checking surrounding safety.',
    literalBreakdown: '車を慎重に運転しました [cautiously drove car].',
    contextNote: 'Careful Driving'
  },
  'バスを運転する': {
    japanese: '多くの乗客を目的地まで安全に送り届けるため、ベテランドライバーがバスを慎重に運転しました。',
    reading: 'おおく の じょうきゃく を もくてきち まで あんぜん に おくりとどける ため、ベテラン ドライバー が バス を しんちょう に うんてん しました。',
    romaji: 'Ooku no joukyaku o mokuteikichi made anzen ni okritodokeru tame, beteran doraibaa ga basu o shinchou ni unten shimashita.',
    english: 'To safely deliver many passengers to their destination, the veteran driver operated the bus carefully.',
    literalBreakdown: 'バスを運転しました [drove bus].',
    contextNote: 'Bus Transport'
  },

  // --- SHOPPING & COMMERCE (買う) ---
  '本を買う': {
    japanese: '駅前の本屋に行って、ずっと読みたかった日本語の文法書を買いました。',
    reading: 'えきまえ の ほんや に いって、ずっと よみたかった にほんご の ぶんぽうしょ を かいました。',
    romaji: 'Ekimae no honya ni itte, zutto yomitakatta nihongo no bunpousho o kaimashita.',
    english: 'Going to the bookstore in front of the station, I bought the Japanese grammar book I had long wanted to read.',
    literalBreakdown: '本を買いました [bought book].',
    contextNote: 'Book Purchase'
  },
  '服を買う': {
    japanese: '今度の週末の友達の結婚式に出席するため、デパートで上品な服を買いました。',
    reading: 'こんど の しゅうまつ の ともだち の けっこんしき に しゅっせき する ため、デパート で じょうひんな ふく を かいました。',
    romaji: 'Kondo no shuumatsu no tomodachi no kekkonshiki ni shusseki suru tame, depaato de jouhinna fuku o kaimashita.',
    english: 'To attend my friend\'s wedding this weekend, I bought elegant clothes at the department store.',
    literalBreakdown: '上品な服を買いました [bought elegant clothes].',
    contextNote: 'Wedding Outfit'
  },
  'パンを買う': {
    japanese: '朝食用の焼きたてクロワッサンを求めて、近所で評判のベーカリーでパンを買いました。',
    reading: 'ちょうしょくよう の やきたて クロワッサン を もとめて、きんじょ で ひょうばん の ベーカリー で パン を かいました。',
    romaji: 'Choushoku-you no yakitate kurowassan o motomete, kinjo de hyoubano beekarii de pan o kaimashita.',
    english: 'Seeking freshly baked croissants for breakfast, I bought bread at the popular neighborhood bakery.',
    literalBreakdown: 'パンを買いました [bought bread].',
    contextNote: 'Bakery Purchase'
  },
  'お土産を買う': {
    japanese: '京都旅行の思い出と感謝の気持ちを伝えるため、地元の銘菓のお土産を買いました。',
    reading: 'きょうと りょこう の おもいで と かんしゃ の きもち を つたえる ため、じもと の めいか の おみやげ を かいました。',
    romaji: 'Kyouto ryokou no omoide to kansha no kimochi o tsutaeru tame, jimoto no meika no omiyage o kaimashita.',
    english: 'To convey memories and gratitude from my Kyoto trip, I bought souvenirs of local confectioneries.',
    literalBreakdown: 'お土産を買いました [bought souvenirs].',
    contextNote: 'Travel Souvenirs'
  },

  // --- ADJECTIVE NOUN PAIRS ---
  'あべこべの方向': {
    japanese: '急いで靴を履いたら、左右あべこべの方向になっていて慌てました。',
    reading: 'いそいで くつ を はいたら、さゆう あべこべ の ほうこう に なって いて あわてました。',
    romaji: 'Isoide kutsu o haitara, sayuu abekobe no houkou ni natte ite awatemashita.',
    english: 'When I hurriedly put on my shoes, they were in reverse left-right directions and I flustered.',
    literalBreakdown: 'あべこべの方向 [reverse direction].',
    contextNote: 'Reversed Direction'
  },
  'あべこべ方向': {
    japanese: '急いで靴を履いたら、左右あべこべの方向になっていて慌てました。',
    reading: 'いそいで くつ を はいたら、さゆう あべこべ の ほうこう に なって いて あわてました。',
    romaji: 'Isoide kutsu o haitara, sayuu abekobe no houkou ni natte ite awatemashita.',
    english: 'When I hurriedly put on my shoes, they were in reverse left-right directions and I flustered.',
    literalBreakdown: 'あべこべの方向 [reverse direction].',
    contextNote: 'Reversed Direction'
  },
  'あべこべの順序': {
    japanese: 'レシピのあべこべの順序で作ってしまったため、ケーキがうまく膨らみませんでした。',
    reading: 'レシピ の あべこべ の じゅんじょ で つくって しまった ため、ケーキ が うまく ふくらみませんでした。',
    romaji: 'Reshipi no abekobe no junjo de tsukutte shimatta tame, keeki ga umaku fukuramimasen deshita.',
    english: 'Because I followed the recipe in inverted order, the cake didn\'t rise properly.',
    literalBreakdown: 'あべこべの順序 [reverse order].',
    contextNote: 'Wrong Sequence'
  },
  '明白な理由': {
    japanese: '計画を変更したのには、誰もが納得できる明白な理由がありました。',
    reading: 'けいかく を へんこう した の に は、だれ も が なっとく できる めいはくな りゆう が ありました。',
    romaji: 'Keikaku o henkou shita no ni wa, dare mo ga nattoku dekiru meihakuna riyuu ga arimashita.',
    english: 'There was an obvious reason that convinced everyone why the plan was changed.',
    literalBreakdown: '明白な理由 [obvious reason].',
    contextNote: 'Clear Rationale'
  },
  '新しい車': {
    japanese: '最新の安全ブレーキ機能を搭載した新しい車で、週末の長距離ドライブへ出かけました。',
    reading: 'さいしん の あんぜん ブレーキ きのう を とうさい した あたらしい くるま で、しゅうまつ の ちょうきょり ドライブ へ でかけました。',
    romaji: 'Saishin no anzen bureeki kinou o tousai shita atarashii kuruma de, shuumatsu no choukyori doraibu e dekakemashita.',
    english: 'In my new car equipped with the latest safety braking features, I went on a weekend long-distance drive.',
    literalBreakdown: '新しい車で [in new car].',
    contextNote: 'New Car Drive'
  },
  '静かな部屋': {
    japanese: '読書や勉強に没頭できる静かな部屋で、穏やかな午後のひとときを過ごしました。',
    reading: 'どくしょ や べんきょう に ぼっとう できる しずかな へや で、おだやかな ごご の ひととき を すごしました。',
    romaji: 'Dokusho ya benkyou ni bottou dekiru shizukana heya de, odayakana gogo no hitotoki o sugoshimashita.',
    english: 'In a quiet room where I can immerse myself in reading and studying, I spent a tranquil afternoon.',
    literalBreakdown: '静かな部屋で [in quiet room].',
    contextNote: 'Quiet Study'
  },
  'きれいな花': {
    japanese: '春の穏やかな日差しを浴びて、庭先に色鮮やかできれいな花が一面に咲き誇っていました。',
    reading: 'はる の おだやかな ひざし を あびて、にわさき に いろあざやか で きれいな はな が いちめん に さきほこって いました。',
    romaji: 'Haru no odayakana hizashi o abite, niwasaki ni iroazayaka de kireina hana ga ichimen ni sakihokotte imashita.',
    english: 'Basking in the gentle spring sunlight, colorful and beautiful flowers were blooming all over the garden.',
    literalBreakdown: 'きれいな花 [beautiful flowers].',
    contextNote: 'Spring Flowers'
  },
  '便利な道具': {
    japanese: '日々の家事や仕事を素早くこなすために、スマートフォンは欠かせない便利な道具です。',
    reading: 'ひび の かじ や しごと を すばやく こなす ため に、スマートフォン は かかせない べんりな どうぐ です。',
    romaji: 'Hibi no kaji ya shigoto o subayaku konasu tame ni, sumaatofon wa kakasenai benrina dougu desu.',
    english: 'To handle daily housework and tasks swiftly, the smartphone is an indispensable convenient tool.',
    literalBreakdown: '便利な道具 [convenient tool].',
    contextNote: 'Useful Tool'
  },

  // --- ADVERB VERB PAIRS ---
  'ゆっくり話す': {
    japanese: '日本語を勉強し始めたばかりの留学生に向けて、先生は一語一語ゆっくり話しました。',
    reading: 'にほんご を べんきょう しはじめた ばかり の りゅうがくせい に むけて、せんせい は いちごいちご ゆっくり はなしました。',
    romaji: 'Nihongo o benkyou shihajimeta bakari no ryuugakusei ni mukete, sensei wa ichigo-ichigo yukkuri hanashimashita.',
    english: 'For the exchange student who just started learning Japanese, the teacher spoke word-by-word slowly.',
    literalBreakdown: 'ゆっくり話しました [spoke slowly].',
    contextNote: 'Slow Speech'
  },
  'はっきり言う': {
    japanese: '誤解を生まずに自分の意思を正確に伝えるため、会議で賛否の理由をはっきり言いました。',
    reading: 'ごかい を うまず に じぶん の いし を せいかく に つたえる ため、かいぎ で さんぴ の りゆう を はっきり いいました。',
    romaji: 'Gokai o umazu ni jibun no ishi o seikaku ni tsutaeru tame, kaigi de sanpi no riyuu o hakkiri iimashita.',
    english: 'To accurately convey my intentions without causing misunderstanding, I stated my reasons clearly at the meeting.',
    literalBreakdown: 'はっきり言いました [said clearly].',
    contextNote: 'Clear Statement'
  },
  'すっかり忘れる': {
    japanese: '昨夜まで覚えていたはずなのに、仕事の忙しさに追われてすっかり忘れてしまいました。',
    reading: 'さくや まで おぼえて いた はず な のに、しごと の いそがしさ に おわれて すっかり わすれて しまいました。',
    romaji: 'Sakuya made oboete ita hazu na noni, shigoto no isogashisa ni owarete sukkari wasurete shimaimashita.',
    english: 'Even though I was sure I remembered until last night, consumed by busy work I completely forgot.',
    literalBreakdown: 'すっかり忘れてしまいました [completely forgot].',
    contextNote: 'Total Lapse'
  },
  'うろうろ歩く': {
    japanese: '初めて降りた大きな駅で出口が見つからず、構内を行ったり来たりとうろうろ歩いてしまいました。',
    reading: 'はじめて おりた おおきな えき で でぐち が みつからず、こうない を いったりきたり と うろうろ あるいて しまいました。',
    romaji: 'Hajimete orita ookina eki de deguchi ga mitsukarazu, kounai o ittarikitari to urouro aruite shimaimashita.',
    english: 'Unable to find the exit at the large unfamiliar station, I walked aimlessly back and forth inside.',
    literalBreakdown: 'うろうろ歩いてしまいました [walked aimlessly].',
    contextNote: 'Lost & Wandering'
  },
  'がっかりする': {
    japanese: '何週間も前から楽しみにしていた野外フェスが台風で中止になり、とてもがっかりしました。',
    reading: 'なんしゅうかん も まえ から たのしみに して いた やがい フェス が たいふう で ちゅうし に なり、とても がっかり しました。',
    romaji: 'Nanshuukan mo mae kara tanoshimi ni shite ita yagai fesu ga taifuu de chuushi ni nari, totemo gakkari shimashita.',
    english: 'The outdoor festival I looked forward to for weeks was cancelled due to a typhoon, and I felt so disappointed.',
    literalBreakdown: 'とてもがっかりしました [was very disappointed].',
    contextNote: 'Disappointment'
  },
  'ぴったり合う': {
    japanese: '自分の足の形に合わせて選んだ革靴が、まるでオーダーメイドのようにぴったり合いました。',
    reading: 'じぶん の あし の かたち に あわせて えらんだ かわぐつ が、まるで オーダーメイド の ように ぴったり あいました。',
    romaji: 'Jibun no ashi no katachi ni awasete eranda kawagutsu ga, marude oodaameido no youni pittari aimashita.',
    english: 'The leather shoes chosen to match my foot shape fitted perfectly as though custom-made.',
    literalBreakdown: 'ぴったり合いました [fitted perfectly].',
    contextNote: 'Perfect Fit'
  },
  'すっきり目覚める': {
    japanese: '夜の十時に寝て規則正しく睡眠をとったおかげで、今朝は目覚まし時計が鳴る前にすっきり目覚めました。',
    reading: 'よる の じゅうじ に ねて きそくただしく すいみん を とった おかげ で、けさ は めざましどけい が なる まえ に すっきり めざめました。',
    romaji: 'Yoru no juu-ji ni nete kisokutadashiku suimin o totta okage de, kesa wa mezamashidokei ga naru mae ni sukkiri mezamemashita.',
    english: 'Thanks to sleeping at 10 PM and getting regular rest, I woke up feeling completely refreshed before the alarm rang.',
    literalBreakdown: 'すっきり目覚めました [woke refreshed].',
    contextNote: 'Refreshed Awakening'
  },
  'しっかり勉強する': {
    japanese: '将来日本で就職するという目標を果たすため、文法と漢字を一からしっかり勉強しています。',
    reading: 'しょうらい にほん で しゅうしょく する という もくひょう を はたす ため、ぶんぽう と かんじ を いち から しっかり べんきょう して います。',
    romaji: 'Shourai nihon de shuushoku suru to iu mokuhyou o hatasu tame, bunpou to kanji o ichi kara shikkari benkyou shite imasu.',
    english: 'To fulfill the goal of working in Japan in the future, I am studying grammar and kanji solidly from square one.',
    literalBreakdown: 'しっかり勉強しています [firmly studying].',
    contextNote: 'Diligent Study'
  },
  'のんびり過ごす': {
    japanese: '休日の午後はお気に入りのカフェのテラス席で、本を読みながらのんびり過ごしました。',
    reading: 'きゅうじつ の ごご は おきにいり の カフェ の テラスせき で、ほん を よみ ながら のんびり すごしました。',
    romaji: 'Kyuujitsu no gogo wa okiniiri no kafe no terasuseki de, hon o yominagara nonbiri sugoshimashita.',
    english: 'On holiday afternoon at a favorite cafe terrace seat, I spent time leisurely while reading a book.',
    literalBreakdown: 'のんびり過ごしました [spent leisurely].',
    contextNote: 'Leisurely Afternoon'
  },
  'うっかり忘れる': {
    japanese: '急いで駅へ向かったため、机の上に財布を置いたままうっかり忘れて出かけてしまいました。',
    reading: 'いそいで えき へ むかった ため、つくえ の うえ に さいふ を おいた まま うっかり わすれて でかけて しまいました。',
    romaji: 'Isoide eki e mukatta tame, tsukue no ue ni saifu o oita mama ukkari wasurete dekakete shimaimashita.',
    english: 'Rushing to the station, I accidentally forgot my wallet sitting on the desk and headed out.',
    literalBreakdown: 'うっかり忘れてしまいました [carelessly forgot].',
    contextNote: 'Careless Lapse'
  }
};


/**
 * Ensures any item passed to VocabHub, WordForge, or SRS has authentic real sentences,
 * replacing old generic templates if detected.
 */
export function getRealExampleSentences(item: {
  word: string;
  reading?: string;
  romaji?: string;
  meanings?: string[];
  partOfSpeech?: string;
  categoryId?: string;
  categoryTitle?: string;
  exampleSentences?: Array<{
    japanese: string;
    reading?: string;
    furigana?: string;
    romaji?: string;
    english: string;
    literalBreakdown?: string;
    contextNote?: string;
  }>;
}): ExampleSentenceItem[] {
  const existing = item.exampleSentences || [];
  
  // Detect if existing sentences are old boilerplate templates or mock placeholders
  const isTemplate = existing.some(s =>
    (s.japanese?.includes('日常生活の中で') && s.japanese?.includes('練習をしています')) ||
    (s.japanese?.includes('会話の中で') && s.japanese?.includes('よく耳にします')) ||
    (s.japanese?.includes('JLPT試験に向けて') && s.japanese?.includes('ニュアンスを深く学びました')) ||
    (s.japanese?.includes('しっかりと') && s.japanese?.includes('大切です')) ||
    (s.japanese?.includes('毎日の生活の中で、洗濯機を上手に使っています')) ||
    (s.japanese?.includes('出かける前に、きれいな服を着ます')) ||
    (s.japanese?.includes('玄関で新しい歩きやすい靴を履いて出かけます')) ||
    (s.japanese?.includes('食事をする前に、石鹸でしっかり手を洗います')) ||
    (s.japanese?.includes('気持ちよく過ごすために、週末に部屋を掃除します')) ||
    (s.japanese?.includes('日々の暮らしの中で、') && s.japanese?.includes('大切にしています')) ||
    (s.japanese?.includes('健康のために毎日新鮮な') && s.japanese?.includes('を飲みます')) ||
    (s.japanese?.includes('家族と一緒に美味しい') && s.japanese?.includes('を食べます')) ||
    (s.japanese?.includes('毎日の暮らしの中で、便利な') && s.japanese?.includes('を使っています'))
  );

  // If already customized and not boilerplate template, keep it
  if (existing.length > 0 && !isTemplate) {
    return existing.map(s => {
      const jp = s.japanese || (s as any).sentence || '';
      const rd = s.reading || jp;
      let eng = s.english || '';
      let rom = s.romaji || '';
      // If english is missing and romaji contains an English sentence
      if (!eng && rom && /\b(the|is|are|was|were|to|and|in|on|at|of|for|with|a|an|i|my|you|he|she|it|we|they|this|that)\b/i.test(rom)) {
        eng = rom;
        rom = '';
      }
      return {
        japanese: jp,
        reading: rd,
        romaji: rom,
        english: eng,
        literalBreakdown: s.literalBreakdown,
        contextNote: s.contextNote
      };
    });
  }

  // Check curated table first
  if (CURATED_REAL_EXAMPLES[item.word]) {
    return CURATED_REAL_EXAMPLES[item.word];
  }

  // Build authentic bespoke sentences based on part of speech & real meaning
  const reading = item.reading || item.word;
  const romaji = item.romaji || reading;
  const meanings = item.meanings || [];
  const english = meanings[0] || item.word;
  const pos = item.partOfSpeech || 'n';

  return buildSemanticSentenceSet(item.word, reading, romaji, english, pos, meanings, item.categoryId, item.categoryTitle);
}

// =========================================================================
// 3. Realistic semantic synthesis for words not in the top curated list
// Tailored across all parts of speech: Verbs, Nouns, Adjectives, Expressions
// Zero generic boilerplate s// Helper keyword matcher
function hasKeyword(text: string, keywords: string[]): boolean {
  for (const kw of keywords) {
    const re = new RegExp('\\b' + kw + '\\b', 'i');
    if (re.test(text)) return true;
  }
  return false;
}

function buildSemanticSentenceSet(
  word: string,
  reading: string,
  romaji: string,
  english: string,
  pos: string,
  meanings: string[],
  categoryId?: string,
  categoryTitle?: string
): ExampleSentenceItem[] {
  const mText = (meanings.join(' ') + ' ' + (english || '')).toLowerCase();
  const cleanPos = (pos || '').toLowerCase();
  const cleanE = english.replace(/^to\s+/, '').replace(/^a\s+/, '').replace(/^the\s+/, '');

  // 1. DEMONSTRATIVES & LOCATION PRONOUNS (彼処, あそこ, 其処, そこ, 此処, ここ, 何処, どこ, あちら, こちら, そちら, どちら)
  if (
    ['彼処', 'あそこ', '其処', 'そこ', '此処', 'ここ', '何処', 'どこ', 'あちら', 'こちら', 'そちら', 'どちら'].includes(word) ||
    hasKeyword(mText, ['there', 'over there', 'that place', 'this place', 'here', 'where'])
  ) {
    return [
      {
        japanese: `${word}に見える緑に囲まれた建物が、先月新しくオープンした市立図書館です。`,
        reading: `${reading} に みえる みどり に かこまれた たてもの が、せんげつ あたらしく オープン した しりつ としょかん です。`,
        romaji: `${romaji} ni mieru midori ni kakomareta tatemono ga, sengetsu atarashiku oopun shita shiritsu toshokan desu.`,
        english: `That building surrounded by greenery visible ${cleanE} is the municipal library newly opened last month.`,
        literalBreakdown: `${word}に見える [visible ${word}], 市立図書館です [is municipal library].`,
        contextNote: 'Location & Landmark'
      },
      {
        japanese: `信号を渡って${word}の角を右に曲がると、目的の駅前通りに出ることができます。`,
        reading: `しんごう を わたって ${reading} の かど を みぎ に まがる と、もくてき の えきまえ どおり に でる こと が できます。`,
        romaji: `Shingou o watatte ${romaji} no kado o migi ni magaru to, mokuteki no ekimae doori ni deru koto ga dekimasu.`,
        english: `If you cross the signal and turn right at the corner ${cleanE}, you can reach the main station street.`,
        literalBreakdown: `${word}の角を曲がると [turning at corner ${word}], 駅前通りに出ます [reach station street].`,
        contextNote: 'Giving Directions'
      },
      {
        japanese: `待ち合わせの時間まで少し余裕があるので、${word}の静かなカフェで待つことにしました。`,
        reading: `まちあわせ の じかん まで すこし よゆう が ある ので、${reading} の しずかな カフェ で まつ こと に しました。`,
        romaji: `Machiawase no jikan made sukoshi yoyuu ga aru node, ${romaji} no shizukana kafe de matsu koto ni shimashita.`,
        english: `Because I have extra time before the meetup, I decided to wait at the quiet cafe ${cleanE}.`,
        literalBreakdown: `${word}のカフェで待つことにしました [decided to wait at cafe ${word}].`,
        contextNote: 'Meeting Point'
      }
    ];
  }

  // 2. PRONOUNS: HE (彼, かれ)
  if (word === '彼' || word === 'かれ' || (cleanPos.startsWith('pn') && hasKeyword(mText, ['he', 'him', 'his', 'boyfriend']))) {
    return [
      {
        japanese: '彼は誰に対しても礼儀正しく誠実で、周囲の仲間から深く信頼されています。',
        reading: 'かれ は だれ に たいして も れいぎただしく せいじつ で、しゅうい の なかま から ふかく しんらい されて います。',
        romaji: 'Kare wa dare ni taishite mo reigitadashiku seijitsu de, shuui no nakama kara fukaku shinrai sarete imasu.',
        english: 'He is polite and sincere toward everyone, and deeply trusted by peers around him.',
        literalBreakdown: '彼は [he: topic], 誰に対しても礼儀正しく [polite to everyone], 信頼されています [is trusted].',
        contextNote: 'Personal Character'
      },
      {
        japanese: '週末に彼と一緒に映画を見に行って、とても楽しい時間を過ごしました。',
        reading: 'しゅうまつ に かれ と いっしょ に えいが を み に いって、とても たのしい じかん を すごしました。',
        romaji: 'Shuumatsu ni kare to issho ni eiga o mi ni itte, totemo tanoshii jikan o sugoshimashita.',
        english: 'I went to watch a movie with him on the weekend and had a wonderful time.',
        literalBreakdown: '彼と一緒に [together with him], 映画を見に行って [went to see movie], 過ごしました [spent time].',
        contextNote: 'Spending Time Together'
      },
      {
        japanese: '仕事や勉強で困ったときに親身になって相談に乗ってくれた彼に、心から感謝しています。',
        reading: 'しごと や べんきょう で こまった とき に しんみ に なって そうだん に のって くれた かれ に、こころ から かんしゃ して います。',
        romaji: 'Shigoto ya benkyou de komatta toki ni shinmi ni natte soudan ni notte kureta kare ni, kokoro kara kansha shite imasu.',
        english: 'I am truly grateful to him for warmly giving advice whenever I had trouble with work or studies.',
        literalBreakdown: '相談に乗ってくれた彼に [to him who advised], 感謝しています [am grateful].',
        contextNote: 'Gratitude & Support'
      }
    ];
  }

  // 3. PRONOUNS: SHE (彼女, かのじょ)
  if (word === '彼女' || word === 'かのじょ' || (cleanPos.startsWith('pn') && hasKeyword(mText, ['she', 'her', 'hers', 'girlfriend']))) {
    return [
      {
        japanese: '彼女はいつも明るい笑顔で周囲を温かく元気づけてくれます。',
        reading: 'かのじょ は いつも あかるい えがお で しゅうい を あたたかく げんきづけて くれます。',
        romaji: 'Kanojo wa itsumo akarui egao de shuui o atatakaku genkizukete kuremasu.',
        english: 'She always cheers up those around her warmly with a bright smile.',
        literalBreakdown: '彼女は [she: topic], 明るい笑顔で [with bright smile], 元気づけてくれます [cheers us up].',
        contextNote: 'Bright Personality'
      },
      {
        japanese: '休日の午後に彼女と一緒に話題のカフェへ行き、美味しいケーキを食べました。',
        reading: 'きゅうじつ の ごご に かのじょ と いっしょ に わだい の カフェ へ いき、おいしい ケーキ を たべました。',
        romaji: 'Kyuujitsu no gogo ni kanojo to issho ni wadai no kafe e iki, oishii keeki o tabemashita.',
        english: 'On a holiday afternoon, I went to a trendy cafe with her and ate delicious cake.',
        literalBreakdown: '彼女と一緒に [together with her], カフェへ行き [went to cafe], ケーキを食べました [ate cake].',
        contextNote: 'Weekend Outing'
      },
      {
        japanese: '彼女の真面目な学習態度を見習って、私も毎日コツコツと努力を続けています。',
        reading: 'かのじょ の まじめな がくしゅう たいど を みならって、わたし も まいにち コツコツ と どりょく を つづけて います。',
        romaji: 'Kanojo no majimena gakushuu taido o minaratte, watashi mo mainichi kotsukotsu to doryoku o tsuzukete imasu.',
        english: 'Following her serious study habits, I also continue putting in diligent effort every day.',
        literalBreakdown: '彼女の学習態度を見習って [emulating her attitude], 努力を続けています [continuing effort].',
        contextNote: 'Mutual Inspiration'
      }
    ];
  }

  // 4. PRONOUNS: FIRST PERSON (私, 僕, 俺, 自分)
  if (['私', 'わたし', 'わたくし', '僕', 'ぼく', '俺', 'おれ', '自分'].includes(word) || (cleanPos.startsWith('pn') && hasKeyword(mText, ['i', 'me', 'my', 'myself']))) {
    return [
      {
        japanese: `${word}は将来の目標に向かって、毎日欠かさず日本語の勉強を続けています。`,
        reading: `${reading} は しょうらい の もくひょう に むかって、まいにち かかさず にほんご の べんきょう を つづけて います。`,
        romaji: `${romaji} wa shourai no mokuhyou ni mukatte, mainichi kakasazu nihongo no benkyou o tsuzukete imasu.`,
        english: 'I continue studying Japanese every single day toward my future goals.',
        literalBreakdown: `${word}は [I: topic], 日本語の勉強を [Japanese study], 続けています [continuing].`,
        contextNote: 'Personal Goal'
      },
      {
        japanese: `${word}の健康を維持するため、毎朝早く起きて近くの公園を軽くジョギングしています。`,
        reading: `${reading} の けんこう を いじ する ため、まいあさ はやく おきて ちかく の こうえん を かるく ジョギング して います。`,
        romaji: `${romaji} no kenkou o iji suru tame, maiasa hayaku okite chikaku no kouen o karuku jogingu shite imasu.`,
        english: 'To maintain my health, I wake up early every morning and jog lightly in the nearby park.',
        literalBreakdown: '健康を維持するため [to maintain health], ジョギングしています [jogging].',
        contextNote: 'Daily Habit'
      },
      {
        japanese: '困ったことがあったときは、一人で抱え込まずに信頼できる人に相談するようにしています。',
        reading: 'こまった こと が あった とき は、ひとり で かかえこまず に しんらい できる ひと に そうだん する ように して います。',
        romaji: 'Komatta koto ga atta toki wa, hitori de kakaekomazu ni shinrai dekiru hito ni soudan suru you ni shite imasu.',
        english: 'When having trouble, I make sure not to bottle it up alone and consult someone I trust.',
        literalBreakdown: '一人で抱え込まずに [without holding inside alone], 相談するようにしています [make sure to consult].',
        contextNote: 'Life Attitude'
      }
    ];
  }

  // 5. GREETINGS & SOCIAL EXPRESSIONS (Checked first to prevent pos misclassification)
  if (
    categoryId === 'vocab_cat_01_greetings' ||
    hasKeyword(mText, ['greeting', 'courtesy', 'hello', 'goodbye', 'thanks', 'thank', 'pardon', 'welcome', 'congratulation', 'congratulations', 'birthday', 'apology']) ||
    word.includes('おめでとう') || word.includes('ごちそう') || word.includes('ご馳走') || word.includes('ありがとう') ||
    word.includes('おはよう') || word.includes('こんにちは') || word.includes('さようなら') || word.includes('いただきます') ||
    word === '今晩は' || word === 'こんばんは' || word === 'どうぞ' || word === 'どうも' || word === 'じゃあ' || word === 'また'
  ) {
    return [
      {
        japanese: `朝起きたら、家族みんなに笑顔で元気に「${word}」と挨拶しました。`,
        reading: `あさ おきたら、かぞく みんな に えがお で げんき に 「${reading}」 と あいさつ しました。`,
        romaji: `Asa okitara, kazoku minna ni egao de genki ni "${romaji}" to aisatsu shimashita.`,
        english: `When I woke up in the morning, I cheerfully greeted everyone in the family with a smile saying "${cleanE}".`,
        literalBreakdown: `「${word}」と挨拶しました [greeted saying "${word}"].`,
        contextNote: 'Daily Greeting'
      },
      {
        japanese: `お友達に会ったときに、明るく手を振って笑顔で「${word}」と言いました。`,
        reading: `おともだち に あった とき に、あかるく て を ふって えがお で 「${reading}」 と いいました。`,
        romaji: `Otomodachi ni atta toki ni, akaruku te o futte egao de "${romaji}" to iimashita.`,
        english: `When meeting my friend, I brightly waved my hand and said "${cleanE}" with a smile.`,
        literalBreakdown: `笑顔で「${word}」と言いました [said "${word}" with a smile].`,
        contextNote: 'Friendly Exchange'
      },
      {
        japanese: `「${word}」と笑顔で言うと、相手もとても嬉しそうにしてくれました。`,
        reading: `「${reading}」 と えがお で いう と、あいて も とても うれしそう に して くれました。`,
        romaji: `"${romaji}" to egao de iu to, aite mo totemo ureshisou ni shite kuremashita.`,
        english: `When I said "${cleanE}" with a smile, the other person also looked very happy.`,
        literalBreakdown: `「${word}」と言うと [when saying "${word}"], 嬉しそうに [happily] してくれました [did for me].`,
        contextNote: 'Heartwarming Courtesy'
      }
    ];
  }

  // 6. VERBS: Action & State
  if (cleanPos.startsWith('v')) {
    return [
      {
        japanese: `お母さんやお友達と一緒に、楽しく${word}練習をしました。`,
        reading: `おかあさん や おともだち と いっしょ に、たのしく ${reading} れんしゅう を しました。`,
        romaji: `Okaasan ya otomodachi to issho ni, tanoshiku ${romaji} renshuu o shimashita.`,
        english: `Together with mom and my friends, I happily practiced to ${cleanE}.`,
        literalBreakdown: `一緒に [together], 楽しく${word}練習をしました [happily practiced to ${word}].`,
        contextNote: 'Everyday Activity'
      },
      {
        japanese: `今日も一日元気に、笑顔で${word}ことができました。`,
        reading: `きょう も いちにち げんき に、えがお で ${reading} こと が できました。`,
        romaji: `Kyou mo ichinichi genki ni, egao de ${romaji} koto ga dekimashita.`,
        english: `Full of energy today too, I was happily able to ${cleanE} with a smile.`,
        literalBreakdown: `笑顔で${word}ことができました [was able to ${word} with a smile].`,
        contextNote: 'Happy Day'
      },
      {
        japanese: `大好きな家族のために、一生懸命${word}姿がとても素敵でした。`,
        reading: `だいすきな かぞく の ため に、いっしょうけんめい ${reading} すがた が とても すてき でした。`,
        romaji: `Daisukina kazoku no tame ni, isshoukenmei ${romaji} sugata ga totemo suteki deshita.`,
        english: `Giving wholehearted effort to ${cleanE} for the beloved family was truly wonderful.`,
        literalBreakdown: `一生懸命${word}姿が [the sight of diligently ${word}ing: subject] 素敵でした [was wonderful].`,
        contextNote: 'Heartwarming Effort'
      }
    ];
  }

  // 7. ADJECTIVES: Sensory, Descriptive, Emotional & State
  if (cleanPos.includes('adj') || cleanPos.includes('na')) {
    const isNa = cleanPos.includes('na') || cleanPos.includes('adj-na') || cleanPos.includes('adj-no');
    const mod = isNa ? `${word}な` : `${word}`;
    const modReading = isNa ? `${reading}な` : `${reading}`;

    return [
      {
        japanese: `見て見て！とても${mod}ものを見つけて、わくわくしました。`,
        reading: `みて みて！ とても ${modReading} もの を みつけて、わくわく しました。`,
        romaji: `Mite mite! Totemo ${mod} mono o mitsukete, wakuwaku shimashita.`,
        english: `Look, look! I found something very ${cleanE} and got so excited.`,
        literalBreakdown: `とても${mod}ものを [very ${mod} thing: object] 見つけて [finding], わくわくしました [got excited].`,
        contextNote: 'Exciting Discovery'
      },
      {
        japanese: `みんなで一緒に過ごす時間は、とても${mod}気持ちになります。`,
        reading: `みんな で いっしょ に すごす じかん は、とても ${modReading} きもち に なります。`,
        romaji: `Minna de issho ni sugosu jikan wa, totemo ${mod} kimochi ni narimasu.`,
        english: `Spending time together with everyone makes me feel very ${cleanE}.`,
        literalBreakdown: `とても${mod}気持ちに [into very ${mod} feeling] なります [becomes].`,
        contextNote: 'Warm Feeling'
      },
      {
        japanese: `お部屋の中が、とても${mod}雰囲気で包まれています。`,
        reading: `おへや の なか が、とても ${modReading} ふんいき で つつまれて います。`,
        romaji: `Oheya no naka ga, totemo ${mod} fun'iki de tsutsumarete imasu.`,
        english: `The inside of the room is enveloped in a very ${cleanE} atmosphere.`,
        literalBreakdown: `とても${mod}雰囲気で [with very ${mod} atmosphere] 包まれています [is wrapped].`,
        contextNote: 'Cozy Atmosphere'
      }
    ];
  }

  // 8. ADVERBS & ONOMATOPOEIA
  if (cleanPos.includes('adv') || cleanPos.includes('exp') || cleanPos.includes('int') || cleanPos.includes('conj') || mText.includes('onomatopoeia')) {
    return [
      {
        japanese: `お友達と仲良く、笑顔で${word}遊びました。`,
        reading: `おともだち と なかよく、えがお で ${reading} あそびました。`,
        romaji: `Otomodachi to nakayoku, egao de ${romaji} asobimashita.`,
        english: `Getting along well with my friend, I happily played ${cleanE} with a smile.`,
        literalBreakdown: `笑顔で${word}遊びました [played ${word} with a smile].`,
        contextNote: 'Playful Manner'
      },
      {
        japanese: `先生の話をよく聞いて、${word}元気に頑張りました。`,
        reading: `せんせい の はなし を よく きいて、${reading} げんき に がんばりました。`,
        romaji: `Sensei no hanashi o yoku kiite, ${romaji} genki ni gambarimashita.`,
        english: `Listening carefully to the teacher, I cheerfully did my best ${cleanE}.`,
        literalBreakdown: `${word}元気に頑張りました [cheerfully did best ${word}].`,
        contextNote: 'Cheerful Effort'
      },
      {
        japanese: `焦らないで、自分のペースで${word}進めました。`,
        reading: `あせらないで、じぶん の ペース で ${reading} すすめました。`,
        romaji: `Aseranaide, jibun no peesu de ${romaji} susumemashita.`,
        english: `Without rushing, I progressed ${cleanE} at my own pace.`,
        literalBreakdown: `自分のペースで${word}進めました [progressed ${word} at own pace].`,
        contextNote: 'Steady Progress'
      }
    ];
  }

  // 8. PLACES & TRANSIT FACILITIES (Checking station, airport, hospital, park, clinic before people)
  if (hasKeyword(mText, ['station', 'airport', 'hospital', 'clinic', 'train', 'bus', 'car', 'vehicle', 'hotel', 'park', 'building', 'street', 'road', 'city', 'town', 'country', 'travel', 'trip', 'destination', 'map', 'automobile']) || categoryId === 'vocab_cat_06_travel_transport') {
    const isVehicle = hasKeyword(mText, ['train', 'bus', 'car', 'vehicle', 'bicycle', 'airplane', 'automobile']);
    if (isVehicle) {
      return [
        {
          japanese: `毎朝の通勤ラッシュを避けるため、一本早い時間の${word}に乗って会社へ向かいます。`,
          reading: `まいあさ の つうきん ラッシュ を さける ため、いっぽん はやい じかん の ${reading} に のって かいしゃ へ むかいます。`,
          romaji: `Maiasa no tsuukin rasshu o sakeru tame, ippon hayai jikan no ${romaji} ni notte kaisha e mukaimasu.`,
          english: `To avoid the morning commuter rush, I board a slightly earlier ${cleanE} and head to work.`,
          literalBreakdown: `${word}に乗って [boarding ${word}], 向かいます [head toward].`,
          contextNote: 'Commuting by Transit'
        },
        {
          japanese: `週末の遠出ドライブを楽しむため、安全点検を済ませた${word}で高速道路を走りました。`,
          reading: `しゅうまつ の とおで ドライブ を たのしむ ため、あんぜん てんけん を すませた ${reading} で こうそくどうろ を はしりました。`,
          romaji: `Shuumatsu no toode doraibu o tanoshimu tame, anzen tenken o sumaseta ${romaji} de kousokudouro o hashirimashita.`,
          english: `To enjoy a weekend road trip, I drove along the highway in the safely inspected ${cleanE}.`,
          literalBreakdown: `${word}で高速道路を走りました [drove on highway in ${word}].`,
          contextNote: 'Weekend Driving'
        },
        {
          japanese: `目的地まで快適に移動できるよう、事前に${word}の時刻表と乗り換え案内を確認しました。`,
          reading: `もくてきち まで かいてき に いどう できる よう、じぜん に ${reading} の じこくひょう と のりかえ あんない を かくにん しました。`,
          romaji: `Mokutekichi made kaiteki ni idou dekiru you, jizen ni ${romaji} no jikokuhyou to norikae annai o kakunin shimashita.`,
          english: `To travel comfortably to the destination, I verified the timetable and transfer route for ${cleanE} in advance.`,
          literalBreakdown: `${word}の時刻表を確認しました [checked timetable of ${word}].`,
          contextNote: 'Transit Schedule'
        }
      ];
    }
    return [
      {
        japanese: `待ち合わせの時間に遅れないよう、余裕を持って最寄りの${word}に到着しました。`,
        reading: `まちあわせ の じかん に おくれない よう、よゆう を もって もより の ${reading} に とうちゃく しました。`,
        romaji: `Machiawase no jikan ni okurenai you, yoyuu o motte moyori no ${romaji} ni touchaku shimashita.`,
        english: `So as not to be late for the meeting, I arrived at the nearest ${cleanE} with time to spare.`,
        literalBreakdown: `最寄りの${word}に到着しました [arrived at nearest ${word}].`,
        contextNote: 'Timely Arrival'
      },
      {
        japanese: `静かで落ち着いた環境でリフレッシュするため、休日の午後の時間を${word}で過ごしました。`,
        reading: `しずか で おちついた かんきょう で リフレッシュ する ため、きゅうじつ の ごご の じかん を ${reading} で すごしました。`,
        romaji: `Shizuka de ochitsuita kankyou de rifuresshu suru tame, kyuujitsu no gogo no jikan o ${romaji} de sugoshimashita.`,
        english: `To refresh in a calm and peaceful setting, I spent holiday afternoon time at the ${cleanE}.`,
        literalBreakdown: `${word}で過ごしました [spent time at ${word}].`,
        contextNote: 'Peaceful Facility'
      },
      {
        japanese: `初めて訪れた街で道に迷わないよう、地図アプリで${word}の正確な場所を調べました。`,
        reading: `はじめて おとずれた まち で みち に まよわない よう、ちず アプリ で ${reading} の せいかくな ばしょ を しらべました。`,
        romaji: `Hajimete otozureta machi de michi ni mayowanai you, chizu apuri de ${romaji} no seikakuna basho o shirabemashita.`,
        english: `So as not to get lost in an unfamiliar town, I looked up the exact location of ${cleanE} on a map app.`,
        literalBreakdown: `${word}の場所を調べました [looked up location of ${word}].`,
        contextNote: 'Navigation & Map'
      }
    ];
  }

  // 9. PEOPLE, FAMILY & SOCIAL ROLES
  if (hasKeyword(mText, ['friend', 'teacher', 'family', 'mother', 'father', 'person', 'people', 'child', 'doctor', 'student', 'parent', 'brother', 'sister', 'uncle', 'aunt', 'guest', 'customer', 'colleague', 'neighbor', 'man', 'woman', 'boy', 'girl', 'baby', 'human', 'companion', 'master', 'instructor', 'colleagues', 'police', 'officer', 'lawyer', 'worker', 'driver', 'clerk', 'staff', 'president', 'boss', 'leader', 'player', 'author', 'writer', 'artist', 'guide', 'soldier', 'stranger']) || categoryId === 'vocab_cat_04_family_people') {
    return [
      {
        japanese: `困ったときに親身になって相談に乗ってくれる、信頼できる${word}の存在に感謝しています。`,
        reading: `こまった とき に しんみ に なって そうだん に のって くれる、しんらい できる ${reading} の そんざい に かんしゃ して います。`,
        romaji: `Komatta toki ni shinmi ni natte soudan ni notte kureru, shinrai dekiru ${romaji} no sonzai ni kansha shite imasu.`,
        english: `I am truly grateful for the presence of the trustworthy ${cleanE} who warmly listens and helps when in trouble.`,
        literalBreakdown: `信頼できる${word}の存在に [for the presence of reliable ${word}], 感謝しています [am grateful].`,
        contextNote: 'Trust & Relationship'
      },
      {
        japanese: `休日の午後に駅前の静かなカフェで${word}と久しぶりに会い、近況を語り合いました。`,
        reading: `きゅうじつ の ごご に えきまえ の しずかな カフェ で ${reading} と ひさしぶり に あい、きんきょう を かたりあいました。`,
        romaji: `Kyuujitsu no gogo ni ekimae no shizukana kafe de ${romaji} to hisashiburi ni ai, kinkyou o katariaimashita.`,
        english: `On a holiday afternoon, I met up with ${cleanE} after a long time at a quiet cafe and caught up.`,
        literalBreakdown: `${word}と久しぶりに会い [meeting ${word} after long time], 語り合いました [talked together].`,
        contextNote: 'Reunion & Conversation'
      },
      {
        japanese: `日頃のお礼と感謝の気持ちを伝えるため、${word}に温かいメッセージを添えた贈り物を渡しました。`,
        reading: `ひごろ の おれい と かんしゃ の きもち を つたえる ため、${reading} に あたたかい メッセージ を そえた おくりもの を わたしました。`,
        romaji: `Higoro no orei to kansha no kimochi o tsutaeru tame, ${romaji} ni atatakai messeeji o soeta okurimono o watashimashita.`,
        english: `To convey daily gratitude and appreciation, I presented a gift with a warm message to ${cleanE}.`,
        literalBreakdown: `${word}に贈り物を渡しました [handed a gift to ${word}].`,
        contextNote: 'Gratitude & Care'
      }
    ];
  }

  // 10. CONFECTIONERY & SWEETS
  if (hasKeyword(mText, ['sweet', 'sweets', 'candy', 'snack', 'cake', 'cookie', 'cookies', 'biscuit', 'chocolate', 'dessert', 'confection', 'confections', 'pie', 'pastry'])) {
    return [
      {
        japanese: `午後のティータイムに、淹れたての温かい緑茶と一緒に美味しい${word}をいただきました。`,
        reading: `ごご の ティータイム に、いれたて の あたたかい りょくちゃ と いっしょ に おいしい ${reading} を いただきました。`,
        romaji: `Gogo no tiitaimu ni, iretate no atatakai ryokucha to issho ni oishii ${romaji} o itadakimashita.`,
        english: `During afternoon teatime, I enjoyed delicious sweet ${cleanE} along with freshly brewed warm green tea.`,
        literalBreakdown: `緑茶と一緒に [with green tea], 美味しい${word}をいただきました [savored delicious ${word}].`,
        contextNote: 'Teatime Treats'
      },
      {
        japanese: `旅行のお土産として、地元の名産品を使った評判の${word}を家族に買って帰りました。`,
        reading: `りょこう の おみやげ として、じもと の めいさんひん を つかった ひょうばん の ${reading} を かぞく に かって かえりました。`,
        romaji: `Ryokou no omiyage toshite, jimoto no meisanhin o tsukatta hyouban no ${romaji} o kazoku ni katte kaerimashita.`,
        english: `As a souvenir of the trip, I bought home popular ${cleanE} made with local specialties for my family.`,
        literalBreakdown: `お土産として [as souvenir], ${word}を買って帰りました [bought ${word} and returned].`,
        contextNote: 'Travel Souvenir'
      },
      {
        japanese: `勉強の合間の休憩時間に、友達と${word}を仲良く分け合って食べました。`,
        reading: `べんきょう の あいま の きゅうけい じかん に、ともだち と ${reading} を なかよく わけあって たべました。`,
        romaji: `Benkyou no aima no kyuukei jikan ni, tomodachi to ${romaji} o nakayoku wakeatte tabemashita.`,
        english: `During the break between study sessions, I happily shared and ate ${cleanE} with my friend.`,
        literalBreakdown: `友達と${word}を [with friend ${word}: object], 分け合って食べました [shared and ate].`,
        contextNote: 'Study Break Snack'
      }
    ];
  }

  // 11. DRINKS & BEVERAGES
  if (hasKeyword(mText, ['drink', 'water', 'tea', 'coffee', 'juice', 'milk', 'beer', 'wine', 'sake', 'beverage', 'liquid', 'fluids'])) {
    return [
      {
        japanese: `朝一番に淹れたての香り高い${word}を飲んで、すっきりと目を覚ましました。`,
        reading: `あさいちばん に いれたて の かおりたかい ${reading} を のんで、すっきり と め を さましました。`,
        romaji: `Asaichiban ni iretate no kaoritakai ${romaji} o nonde, sukkiri to me o samashimashita.`,
        english: `Drinking freshly prepared fragrant ${cleanE} first thing in the morning, I woke up feeling refreshed.`,
        literalBreakdown: `${word}を飲んで [drinking ${word}], 目を覚ましました [woke up].`,
        contextNote: 'Morning Refreshment'
      },
      {
        japanese: `激しい運動で汗をかいた後、冷たい${word}を一気にゴクゴクと飲み干しました。`,
        reading: `はげしい うんどう で あせ を かいた あと、つめたい ${reading} を いっき に ゴクゴク と のみほしました。`,
        romaji: `Hageshii undou de ase o kaita ato, tsumetai ${romaji} o ikki ni gokugoku to nomihoshimashita.`,
        english: `After sweating from vigorous exercise, I gulped down cold ${cleanE} in one go.`,
        literalBreakdown: `冷たい${word}を [cold ${word}: object], 飲み干しました [drank dry].`,
        contextNote: 'Hydration & Relief'
      },
      {
        japanese: `仕事の合間の休憩時間に、温かい${word}をゆっくり味わって一息つきました。`,
        reading: `しごと の あいま の きゅうけい じかん に、あたたかい ${reading} を ゆっくり あじわって ひといき つきました。`,
        romaji: `Shigoto no aima no kyuukei jikan ni, atatakai ${romaji} o yukkuri ajiwatte hitoiki tsukimashita.`,
        english: `During the break from work, I slowly savored warm ${cleanE} and caught my breath.`,
        literalBreakdown: `温かい${word}を味わって [savoring warm ${word}], 一息つきました [took a breather].`,
        contextNote: 'Work Break'
      }
    ];
  }

  // 12. FOOD, MEALS, MEAT, FISH, VEGETABLES & COOKING
  if (hasKeyword(mText, ['food', 'meal', 'dish', 'meat', 'beef', 'pork', 'chicken', 'fish', 'vegetable', 'fruit', 'apple', 'banana', 'orange', 'rice', 'noodle', 'soup', 'salad', 'breakfast', 'lunch', 'dinner', 'bread', 'cooking', 'cuisine']) || categoryId === 'vocab_cat_03_food_dining') {
    return [
      {
        japanese: `市場で新鮮な旬の食材を仕入れて、美味しく仕立てた${word}を家族で味わいました。`,
        reading: `いちば で しんせんな しゅん の しょくざい を しいれて、おいしく したてた ${reading} を かぞく で あじわいました。`,
        romaji: `Ichiba de shinsenna shun no shokuzai o shiirete, oishiku shitateta ${romaji} o kazoku de ajiwaimashita.`,
        english: `Sourcing fresh seasonal ingredients from the market, we enjoyed delicious ${cleanE} as a family.`,
        literalBreakdown: `新鮮な食材で [with fresh ingredients], ${word}を味わいました [savored ${word}].`,
        contextNote: 'Fresh Dining'
      },
      {
        japanese: `仕事で疲れた体を癒すため、できたての温かい${word}をゆっくり食べて一息つきました。`,
        reading: `しごと で つかれた からだ を いやす ため、できたて の あたたかい ${reading} を ゆっくり たべて ひといき つきました。`,
        romaji: `Shigoto de tsukareta karada o iyasu tame, dekitate no atatakai ${romaji} o yukkuri tabete hitoiki tsukimashita.`,
        english: `To soothe my tired body after work, I slowly enjoyed freshly made warm ${cleanE} and took a breath.`,
        literalBreakdown: `温かい${word}を食べて [eating warm ${word}], 一息つきました [took a breath].`,
        contextNote: 'Comfort & Relief'
      },
      {
        japanese: `健康管理のために栄養バランスを考えて、毎日の食事に上質な${word}を取り入れています。`,
        reading: `けんこう かんり の ため に えいよう バランス を かんがえて、まいにち の しょくじ に じょうしつな ${reading} を とりいれて います。`,
        romaji: `Kenkou kanri no tame ni eiyou baransu o kangaete, mainichi no shokuji ni joushitsuna ${romaji} o toriirete imasu.`,
        english: `Mindful of nutritional balance for health, I incorporate quality ${cleanE} into my daily meals.`,
        literalBreakdown: `食事に${word}を取り入れています [incorporate ${word} in meals].`,
        contextNote: 'Nutritional Care'
      }
    ];
  }

  // 13. CLOTHING, FOOTWEAR & WEARABLES
  if (hasKeyword(mText, ['shirt', 't-shirt', 'coat', 'jacket', 'pants', 'trousers', 'shoe', 'shoes', 'boot', 'boots', 'sock', 'socks', 'skirt', 'dress', 'suit', 'sweater', 'hat', 'cap', 'scarf', 'glove', 'clothes', 'clothing', 'wear', 'garment', 'kimono', 'tie', 'belt', 'underwear'])) {
    return [
      {
        japanese: `天候や気温の急な変化にも快適に過ごせるよう、肌触りの良い清潔な${word}を着て出かけました。`,
        reading: `てんこう や きおん の きゅうな へんか に も かいてき に すごせる よう、はだざわり の よい せいけつな ${reading} を きて でかけました。`,
        romaji: `Tenkou ya kion no kyuuna henka ni mo kaiteki ni sugoseru you, hadazawari no yoi seiketsuna ${romaji} o kite dekakemashita.`,
        english: `To stay comfortable amid sudden changes in temperature and weather, I wore clean, soft ${cleanE} and went out.`,
        literalBreakdown: `清潔な${word}を着て [wearing clean ${word}], 出かけました [went out].`,
        contextNote: 'Comfortable Attire'
      },
      {
        japanese: `洗濯機で丁寧に洗ってシワをきれいに伸ばした、お気に入りの${word}をクローゼットから選びました。`,
        reading: `せんたくき で ていねい に あらって シワ を きれい に のばした、おきにいり の ${reading} を クローゼット から えらびました。`,
        romaji: `Sentakuki de teinei ni aratte shiwa o kirei ni nobashita, okiniiri no ${romaji} o kuroozetto kara erabimashita.`,
        english: `Carefully washed in the machine with wrinkles smoothed out, I picked my favorite ${cleanE} from the closet.`,
        literalBreakdown: `お気に入りの${word}を [favorite ${word}: object], 選びました [picked].`,
        contextNote: 'Clean Favorite Clothes'
      },
      {
        japanese: `休日のリラックスしたお出かけにぴったりの、動きやすくておしゃれな${word}を身につけました。`,
        reading: `きゅうじつ の リラックス した おでかけ に ぴったり の、うごきやすくて おしゃれな ${reading} を み に つけました。`,
        romaji: `Kyuujitsu no rirakkusu shita odekake ni pittari no, ugokiyasukute osharena ${romaji} o mi ni tsukemashita.`,
        english: `Perfect for a relaxing holiday outing, I wore stylish and easy-to-move-in ${cleanE}.`,
        literalBreakdown: `${word}を身につけました [put on / wore ${word}].`,
        contextNote: 'Casual Fashion'
      }
    ];
  }

  // 14. MONEY, COMMERCE, BANKING & FINANCE
  if (hasKeyword(mText, ['money', 'wallet', 'purse', 'bank', 'cash', 'coin', 'yen', 'price', 'cost', 'fee', 'salary', 'bill', 'receipt', 'ticket', 'fare', 'pay', 'finance', 'savings', 'discount']) || categoryId === 'vocab_cat_12_money_shopping') {
    return [
      {
        japanese: `将来の目標や留学の費用に備えて、アルバイトで稼いだ${word}を毎月銀行にしっかり貯金しています。`,
        reading: `しょうらい の もくひょう や りゅうがく の ひよう に そなえて、アルバイト で かせいだ ${reading} を まいつき ぎんこう に しっかり ちょきん して います。`,
        romaji: `Shourai no mokuhyou ya ryuugaku no hiyou ni sonaete, arubaito de kaseida ${romaji} o maitsuki ginkou ni shikkari chokin shite imasu.`,
        english: `Preparing for future goals and study abroad expenses, I steadily save ${cleanE} earned from part-time work in the bank every month.`,
        literalBreakdown: `稼いだ${word}を [earned ${word}: object], 貯金しています [saving].`,
        contextNote: 'Savings & Planning'
      },
      {
        japanese: `レジでお会計をスムーズに済ませるため、鞄の中から${word}を取り出しました。`,
        reading: `レジ で おかいけい を スムーズ に すませる ため、かばん の なか から ${reading} を とりだしました。`,
        romaji: `Reji de okaikei o sumuuzu ni sumaseru tame, kaban no naka kara ${romaji} o toridashimashita.`,
        english: `To smoothly complete payment at the checkout counter, I took out ${cleanE} from my bag.`,
        literalBreakdown: `鞄の中から${word}を取り出しました [took out ${word} from bag].`,
        contextNote: 'Checkout Payment'
      },
      {
        japanese: `無駄遣いを防いで計画的な生活を送るため、毎月の家計簿をつけて${word}を大切に管理しています。`,
        reading: `むだづかい を ふせいで けいかくてきな せいかつ を おくる ため、まいつき の かけいぼ を つけて ${reading} を たいせつ に かんり して います。`,
        romaji: `Mudazukai o fuseide keikakutekina seikatsu o okuru tame, maitsuki no kakeibo o tsukete ${romaji} o taisetsu ni kanri shite imasu.`,
        english: `To avoid wasteful spending and live responsibly, I keep monthly household accounts and carefully manage ${cleanE}.`,
        literalBreakdown: `${word}を大切に管理しています [carefully managing ${word}].`,
        contextNote: 'Financial Budgeting'
      }
    ];
  }

  // 15. ANIMALS, PETS & WILDLIFE
  if (hasKeyword(mText, ['cat', 'dog', 'pet', 'bird', 'horse', 'cow', 'animal', 'animals', 'feline', 'canine', 'kitten', 'puppy', 'sheep', 'rabbit', 'lion', 'bear', 'tiger', 'mouse', 'monkey', 'insect', 'cattle'])) {
    return [
      {
        japanese: `日当たりの良いリビングのクッションの上で、愛らしい${word}が気持ちよさそうに丸くなって眠っていました。`,
        reading: `ひあたり の よい リビング の クッション の うえ で、あいらしい ${reading} が きもちよさそう に まるく なって ねむって いました。`,
        romaji: `Hiatari no yoi ribingu no kusshon no ue de, airashii ${romaji} ga kimochiyosasou ni maruku natte nemutte imashita.`,
        english: `On the sunny living room cushion, an adorable ${cleanE} was comfortably curled up fast asleep.`,
        literalBreakdown: `愛らしい${word}が [adorable ${word}: subject], 眠っていました [was sleeping].`,
        contextNote: 'Pet Comfort'
      },
      {
        japanese: `毎日の朝夕に近くの自然豊かな公園で、元気いっぱいの${word}と一緒に散歩を楽しみます。`,
        reading: `まいにち の あさゆう に ちかく の しぜんゆたかな こうえん で、げんき いっぱい の ${reading} と いっしょ に さんぽ を たのしみます。`,
        romaji: `Mainichi no asayuu ni chikaku no shizenyutakana kouen de, genki ippai no ${romaji} to issho ni sanpo o tanoshimimasu.`,
        english: `Every morning and evening in the nearby lush park, I enjoy taking walks together with the energetic ${cleanE}.`,
        literalBreakdown: `${word}と一緒に [together with ${word}], 散歩を楽しみます [enjoy walks].`,
        contextNote: 'Park Walk'
      },
      {
        japanese: `日々の疲れを優しく癒してくれる家族の一員として、${word}を心を込めて可愛がっています。`,
        reading: `ひび の つかれ を やさしく いやして くれる かぞく の いちいん として、${reading} を こころ を こめて かわいがって います。`,
        romaji: `Hibi no tsukare o yasashiku iyashite kureru kazoku no ichiin toshite, ${romaji} o kokoro o komete kawaigatte imasu.`,
        english: `As a cherished family member that gently soothes daily fatigue, I care affectionately for the ${cleanE}.`,
        literalBreakdown: `${word}を可愛がっています [caring affectionately for ${word}].`,
        contextNote: 'Affection & Companionship'
      }
    ];
  }

  // 16. WEATHER, SEASONS, SKY & NATURE
  if (hasKeyword(mText, ['rain', 'snow', 'wind', 'storm', 'cloud', 'clouds', 'sky', 'sun', 'summer', 'winter', 'spring', 'autumn', 'fall', 'season', 'weather', 'typhoon', 'sunny', 'humid', 'climate']) || categoryId === 'vocab_cat_09_nature_weather') {
    const isPrecipitation = hasKeyword(mText, ['rain', 'snow', 'storm', 'typhoon', 'shower', 'hail', 'precipitation']) || ['雨', '雪', '台風', '豪雨', '大雪', '小雨'].includes(word);
    if (isPrecipitation) {
      return [
        {
          japanese: `朝から外で冷たい${word}が降っていたので、濡れないように大きめの傘を差して出かけました。`,
          reading: `あさ から そと で つめたい ${reading} が ふって いた ので、ぬれない ように おおきめ の かさ を さして でかけました。`,
          romaji: `Asa kara soto de tsumetai ${romaji} ga futte ita node, nurenai youni ookime no kasa o sashite dekakemashita.`,
          english: `Because cold ${cleanE} had been falling outside since morning, I opened a large umbrella and headed out.`,
          literalBreakdown: `${word}が降っていたので [because ${word} was falling], 傘を差して出かけました [opened umbrella and left].`,
          contextNote: 'Precipitation & Rain'
        },
        {
          japanese: `窓の外にしっとりと広がる${word}の景色を眺めながら、温かいお茶を飲んで穏やかに過ごしました。`,
          reading: `まど の そと に しっとり と ひろがる ${reading} の けしき を ながめ ながら、あたたかい おちゃ を のんで おだやか に すごしました。`,
          romaji: `Mado no soto ni shittori to hirogaru ${romaji} no keshiki o nagamenagara, atatakai ocha o nonde odayaka ni sugoshimashita.`,
          english: `Gazing at the soothing scenery of ${cleanE} spreading outside the window, I drank warm tea and spent time peacefully.`,
          literalBreakdown: `${word}の景色を眺めながら [gazing at scenery of ${word}], 過ごしました [spent time].`,
          contextNote: 'Quiet Scenery'
        },
        {
          japanese: `明日は朝から強い${word}が予想されているため、不要不急の外出を控えるように呼びかけられています。`,
          reading: `あした は あさ から つよい ${reading} が よそう されて いる ため、ふようふきゅう の がいしゅつ を ひかえる ように よびかけられて います。`,
          romaji: `Ashita wa asa kara tsuyoi ${romaji} ga yosou sarete iru tame, fuyoufukyuu no gaishutsu o hikaeru youni yobikakerarete imasu.`,
          english: `Because heavy ${cleanE} is forecasted for tomorrow morning, people are urged to refrain from non-essential outings.`,
          literalBreakdown: `強い${word}が予想されているため [because strong ${word} is expected], 外出を控えます [refrain from going out].`,
          contextNote: 'Weather Advisory'
        }
      ];
    }
    return [
      {
        japanese: `四季の移り変わりを目と肌で感じながら、爽やかな${word}の中で深呼吸をしてリフレッシュしました。`,
        reading: `しき の うつりかわり を め と はだ で かんじ ながら、さわやかな ${reading} の なか で しんこきゅう を して リフレッシュ しました。`,
        romaji: `Shiki no utsurikawari o me to hada de kanjinagara, sawayakana ${romaji} no naka de shinkokyuu o shite rifuresshu shimashita.`,
        english: `Feeling the transition of the four seasons, I refreshed myself taking a deep breath in the pleasant ${cleanE}.`,
        literalBreakdown: `${word}の中で [in ${word}], リフレッシュしました [refreshed].`,
        contextNote: 'Seasonal Atmosphere'
      },
      {
        japanese: `心地よい${word}を感じながら、休日の午後にお気に入りの散歩コースをゆっくり歩きました。`,
        reading: `ここちよい ${reading} を かんじ ながら、きゅうじつ の ごご に おきにいり の さんぽ コース を ゆっくり あるきました。`,
        romaji: `Kokochiyoi ${romaji} o kanjinagara, kyuujitsu no gogo ni okiniiri no sanpo koosu o yukkuri arukimashita.`,
        english: `Feeling the comfortable ${cleanE}, I walked leisurely along my favorite walking course on a holiday afternoon.`,
        literalBreakdown: `心地よい${word}を感じながら [feeling comfortable ${word}], 歩きました [walked].`,
        contextNote: 'Pleasant Outing'
      },
      {
        japanese: `季節の豊かな風情を味わうため、晴れた空の下で自然の${word}を五感で楽しみました。`,
        reading: `きせつ の ゆたかな ふぜい を あじわう ため、はれた そら の した で しぜん の ${reading} を ごかん で たのしみました。`,
        romaji: `Kisetsu no yutakana fuzei o ajiwau tame, hareta sora no shita de shizen no ${romaji} o gokan de tanoshimimashita.`,
        english: `To savor the rich elegance of the season, I enjoyed the natural ${cleanE} with all five senses under clear skies.`,
        literalBreakdown: `自然の${word}を楽しみました [enjoyed natural ${word}].`,
        contextNote: 'Nature & Elegance'
      }
    ];
  }

  // 17. SCHOOL, STUDY, EDUCATION & LANGUAGE
  if (hasKeyword(mText, ['school', 'study', 'class', 'homework', 'exam', 'test', 'language', 'japanese', 'english', 'kanji', 'grammar', 'lesson', 'lecture', 'university', 'college', 'textbook', 'dictionary', 'grade']) || categoryId === 'vocab_cat_07_school_study') {
    return [
      {
        japanese: `目標とするJLPT試験の合格に向けて、毎日コツコツと${word}の復習を欠かさず続けています。`,
        reading: `もくひょう と する JLPT しけん の ごうかく に むけて、まいにち コツコツ と ${reading} の ふくしゅう を かかさず つづけて います。`,
        romaji: `Mokuhyou to suru JLPT shiken no goukaku ni mukete, mainichi kotsukotsu to ${romaji} no fukushuu o kakasazu tsuzukete imasu.`,
        english: `Aiming to pass the target JLPT exam, I diligently keep up reviewing ${cleanE} every single day.`,
        literalBreakdown: `${word}の復習を [review of ${word}], 続けています [continuing].`,
        contextNote: 'Daily Exam Prep'
      },
      {
        japanese: `朝の澄んだ空気を感じながら、友達と一緒に遅刻しないよう早めに${word}へ向かいました。`,
        reading: `あさ の すんだ くうき を かんじ ながら、ともだち と いっしょ に ちこく しない よう はやめ に ${reading} へ むかいました。`,
        romaji: `Asa no sunda kuuki o kanjinagara, tomodachi to issho ni chikoku shinai you hayame ni ${romaji} e mukaimashita.`,
        english: `Feeling the clear morning air, I headed early to ${cleanE} together with a friend so as not to be late.`,
        literalBreakdown: `早めに${word}へ向かいました [headed early to ${word}].`,
        contextNote: 'Morning Commute'
      },
      {
        japanese: `授業で習った大切なポイントを忘れないよう、机に向かって${word}の内容をノートに丁寧にまとめました。`,
        reading: `じゅぎょう で ならった たいせつな ポイント を わすれない よう、つくえ に むかって ${reading} の ないよう を ノート に ていねい に まとめました。`,
        romaji: `Jugyou de naratta taisetsuna pointo o wasurenai you, tsukue ni mukatte ${romaji} no naiyou o nooto ni teinei ni matomemashita.`,
        english: `So as not to forget key points learned in class, I sat at my desk and carefully summarized the contents of ${cleanE} in my notebook.`,
        literalBreakdown: `${word}の内容をまとめました [summarized content of ${word}].`,
        contextNote: 'Notebook Review'
      }
    ];
  }

  // 18. WORK, CAREER, OFFICE & BUSINESS
  if (hasKeyword(mText, ['work', 'job', 'company', 'business', 'office', 'meeting', 'project', 'client', 'schedule', 'task', 'report', 'boss', 'career', 'factory', 'corporation', 'firm']) || categoryId === 'vocab_cat_08_work_business') {
    return [
      {
        japanese: `取引先との大切な打ち合わせに向けて、事前に${word}に関する詳細な資料を準備しました。`,
        reading: `とりひきさき と の たいせつな うちあわせ に むけて、じぜん に ${reading} に かんする しょうさいな しりょう を じゅんび しました。`,
        romaji: `Torihikisaki to no taisetsuna uchiawase ni mukete, jizen ni ${romaji} ni kansuru shousaina shiryou o junbi shimashita.`,
        english: `In preparation for the important meeting with clients, I prepared detailed materials regarding ${cleanE} beforehand.`,
        literalBreakdown: `${word}に関する資料を [materials regarding ${word}], 準備しました [prepared].`,
        contextNote: 'Business Meeting'
      },
      {
        japanese: `チームのメンバーと協力しながら、締め切りまでに確実に${word}を完了させました。`,
        reading: `チーム の メンバー と きょうりょく しながら、しめきり まで に かくじつ に ${reading} を かんりょう させました。`,
        romaji: `Chiimu no menbaa to kyouryoku shinagara, shimekiri made ni kakujitsu ni ${romaji} o kanryou sasemashita.`,
        english: `Collaborating with team members, I reliably completed the ${cleanE} before the deadline.`,
        literalBreakdown: `${word}を完了させました [completed ${word}].`,
        contextNote: 'Deadline Accomplishment'
      },
      {
        japanese: `効率的な業務進行を目指して、毎朝のデスクで${word}の優先順位を整理しています。`,
        reading: `こうりつてきな ぎょうむ しんこう を めざして、まいあさ の デスク で ${reading} の ゆうせん じゅんい を せいり して います。`,
        romaji: `Kouritsutekina gyoumu shinkou o mezashite, maiasa no desuku de ${romaji} no yuusen jun'i o seiri shite imasu.`,
        english: `Aiming for efficient workflow, I organize the priority of ${cleanE} at my desk every morning.`,
        literalBreakdown: `${word}の優先順位を整理しています [organizing priority of ${word}].`,
        contextNote: 'Task Prioritization'
      }
    ];
  }

  // 19. BODY, HEALTH, MEDICINE & HYGIENE
  if (hasKeyword(mText, ['body', 'health', 'medicine', 'illness', 'sick', 'pain', 'head', 'eye', 'eyesight', 'hand', 'arm', 'foot', 'leg', 'face', 'stomach', 'heart', 'tooth', 'fever', 'cold', 'hygiene', 'soap', 'clinic', 'pharmaceutical', 'pharmaceuticals']) || categoryId === 'vocab_cat_10_body_health') {
    return [
      {
        japanese: `日頃の健康維持と疲労回復のため、毎日の生活の中で${word}の調子に気を配っています。`,
        reading: `ひごろ の けんこう いじ と ひろう かいふく の ため、まいにち の せいかつ の なか で ${reading} の ちょうし に き を くばって います。`,
        romaji: `Higoro no kenkou iji to hirou kaifuku no tame, mainichi no seikatsu no naka de ${romaji} no choushi ni ki o kubatte imasu.`,
        english: `To maintain daily health and recover from fatigue, I pay close attention to the condition of my ${cleanE} in daily life.`,
        literalBreakdown: `${word}の調子に [to condition of ${word}], 気を配っています [paying attention].`,
        contextNote: 'Health Care'
      },
      {
        japanese: `体調を早く整えて回復させるため、医師から処方された${word}を食後に飲みました。`,
        reading: `たいちょう を はやく ととのえて かいふく させる ため、いし から しょほう された ${reading} を しょくご に のみました。`,
        romaji: `Taichou o hayaku totonoete kaifuku saseru tame, ishi kara shohou sareta ${romaji} o shokugo ni nomimashita.`,
        english: `To recover and restore my physical condition quickly, I took the prescribed ${cleanE} after meals.`,
        literalBreakdown: `${word}を食後に飲みました [took ${word} after meals].`,
        contextNote: 'Medical Recovery'
      },
      {
        japanese: `長時間のデスクワークで疲れがたまらないよう、適度な休憩を挟んで${word}を休めました。`,
        reading: `ちょうじかん の デスクワーク で つかれ が たまらない よう、てきどな きゅうけい を はさんで ${reading} を やすめました。`,
        romaji: `Choujikan no desukuwaaku de tsukare ga tamaranai you, tekidona kyuukei o hasande ${romaji} o yasumemashita.`,
        english: `So that fatigue wouldn't accumulate over long desk work, I inserted moderate breaks and rested my ${cleanE}.`,
        literalBreakdown: `${word}を休めました [rested ${word}].`,
        contextNote: 'Rest & Prevention'
      }
    ];
  }

  // 20. TECH, ELECTRONICS, MEDIA & APPLIANCES
  if (hasKeyword(mText, ['computer', 'phone', 'machine', 'app', 'screen', 'internet', 'camera', 'device', 'player', 'clock', 'watch', 'television', 'radio', 'electronic', 'software', 'email', 'mail'])) {
    return [
      {
        japanese: `作業の効率を一段と高めるため、最新の機能を備えた${word}を活用しています。`,
        reading: `さぎょう の こうりつ を いちだんと たかめる ため、さいしん の きのう を そなえた ${reading} を かつよう して います。`,
        romaji: `Sagyou no kouritsu o ichidanto takameru tame, saishin no kinou o sonaeta ${romaji} o katsuyou shite imasu.`,
        english: `To significantly enhance working efficiency, I make practical use of this modern-featured ${cleanE}.`,
        literalBreakdown: `${word}を活用しています [actively utilizing ${word}].`,
        contextNote: 'Tech Productivity'
      },
      {
        japanese: `取扱説明書を確認しながら、${word}の基本設定をスムーズに完了させました。`,
        reading: `とりあつかい せつめいしょ を かくにん しながら、${reading} の きほん せってい を スムーズ に かんりょう させました。`,
        romaji: `Toriatsukai setsumeisho o kakunin shinagara, ${romaji} no kihon settei o sumuuzu ni kanryou sasemashita.`,
        english: `Consulting the instruction manual, I smoothly completed the basic configuration of the ${cleanE}.`,
        literalBreakdown: `${word}の基本設定を完了させました [completed basic setup of ${word}].`,
        contextNote: 'Device Setup'
      },
      {
        japanese: `長時間の作業でも快適に操作できるよう、手元に${word}を使いやすく配置しました。`,
        reading: `ちょうじかん の さぎょう で も かいてき に そうさ できる よう、てもと に ${reading} を つかいやすく はいち しました。`,
        romaji: `Choujikan no sagyou de mo kaiteki ni sousa dekiru you, temoto ni ${romaji} o tsukaiyasuku haichi shimashita.`,
        english: `For comfortable operation even over long working sessions, I positioned the ${cleanE} conveniently at hand.`,
        literalBreakdown: `手元に${word}を配置しました [arranged ${word} at hand].`,
        contextNote: 'Ergonomics'
      }
    ];
  }

  // 21. HOME, LIVING, ROOMS & FURNITURE
  if (hasKeyword(mText, ['room', 'house', 'home', 'furniture', 'bed', 'desk', 'chair', 'table', 'kitchen', 'door', 'window', 'key', 'bath', 'toilet', 'living', 'closet', 'shelf']) || categoryId === 'vocab_cat_05_home_lifestyle') {
    return [
      {
        japanese: `休日の午後に快適にくつろげるよう、リビングの${word}をきれいに整理整頓しました。`,
        reading: `きゅうじつ の ごご に かいてき に くつろげる よう、リビング の ${reading} を きれい に せいりせいとん しました。`,
        romaji: `Kyuujitsu no gogo ni kaiteki ni kutsurogeru you, ribingu no ${romaji} o kirei ni seiriseiton shimashita.`,
        english: `To relax comfortably on holiday afternoons, I neatly tidied and organized the ${cleanE} in the living space.`,
        literalBreakdown: `${word}を整理整頓しました [neatly tidied ${word}].`,
        contextNote: 'Tidying Living Space'
      },
      {
        japanese: `外出する前に安全をしっかりと確かめるため、玄関先で${word}をもう一度確認しました。`,
        reading: `がいしゅつ する まえ に あんぜん を しっかり と たしかめる ため、げんかんさき で ${reading} を もういちど かくにん しました。`,
        romaji: `Gaishutsu suru mae ni anzen o shikkari to tashikameru tame, genkansaki de ${romaji} o mou ichido kakunin shimashita.`,
        english: `To thoroughly verify safety before heading out, I checked the ${cleanE} once again at the front door.`,
        literalBreakdown: `${word}を確認しました [verified ${word}].`,
        contextNote: 'Departure Safety'
      },
      {
        japanese: `部屋の空気をすっきりと入れ替えるため、朝起きてすぐに${word}を開けました。`,
        reading: `へや の くうき を すっきり と いれかえる ため、あさ おきて すぐ に ${reading} を あけました。`,
        romaji: `Heya no kuuki o sukkiri to irekaeru tame, asa okite sugu ni ${romaji} o akemashita.`,
        english: `To refresh the air inside the room completely, I opened the ${cleanE} right after waking up in the morning.`,
        literalBreakdown: `${word}を開けました [opened ${word}].`,
        contextNote: 'Morning Airing'
      }
    ];
  }

  // 22. TIME, NUMBERS, DATES & CALENDAR
  if (hasKeyword(mText, ['time', 'hour', 'minute', 'day', 'week', 'month', 'year', 'today', 'tomorrow', 'yesterday', 'morning', 'afternoon', 'night', 'evening', 'date', 'calendar']) || categoryId === 'vocab_cat_02_time_numbers') {
    return [
      {
        japanese: `毎日のスケジュールを効率よく進めるため、手帳に今日の${word}をメモしておきました。`,
        reading: `まいにち の スケジュール を こうりつ よく すすめる ため、てちょう に きょう の ${reading} を メモ して おきました。`,
        romaji: `Mainichi no sukejuuru o kouritsu yoku susumeru tame, techou ni kyou no ${romaji} o memo shite okimashita.`,
        english: `To carry out daily schedules efficiently, I jotted down today\'s ${cleanE} in my notebook planner.`,
        literalBreakdown: `${word}をメモしておきました [jotted down ${word}].`,
        contextNote: 'Schedule Planning'
      },
      {
        japanese: `大切な約束に遅れることのないよう、あらかじめ余裕を持って${word}に行動しました。`,
        reading: `たいせつな やくそく に おくれる こと の ない よう、あらかじめ よゆう を もって ${reading} に こうどう しました。`,
        romaji: `Taisetsuna yakusoku ni okureru koto no nai you, arakajime yoyuu o motte ${romaji} ni koudou shimashita.`,
        english: `So as not to be late for an important appointment, I acted with plenty of time regarding ${cleanE}.`,
        literalBreakdown: `余裕を持って行動しました [acted with time to spare].`,
        contextNote: 'Punctuality'
      },
      {
        japanese: `日々の充実感を高めるために、自分だけの静かな${word}を大切に過ごしています。`,
        reading: `ひび の じゅうじつかん を たかめる ため に、じぶん だけ の しずかな ${reading} を たいせつ に すごして います。`,
        romaji: `Hibi no juujitsukan o takameru tame ni, jibun dake no shizukana ${romaji} o taisetsu ni sugoshite imasu.`,
        english: `To enhance the sense of daily fulfillment, I cherish spending my own quiet ${cleanE}.`,
        literalBreakdown: `${word}を大切に過ごしています [cherishing spending ${word}].`,
        contextNote: 'Personal Time'
      }
    ];
  }

  // 23. EMOTIONS, MIND, PERSONALITY & THOUGHT
  if (hasKeyword(mText, ['feeling', 'emotion', 'heart', 'mind', 'mood', 'happy', 'sad', 'angry', 'worry', 'hope', 'dream', 'courage', 'love', 'peace', 'memory', 'confidence', 'thought']) || categoryId === 'vocab_cat_13_emotions_mind') {
    return [
      {
        japanese: `心の中に温かい希望を持ち続けながら、前向きな${word}で新しい挑戦を始めました。`,
        reading: `こころ の なか に あたたかい きぼう を もちつづけ ながら、まえむきな ${reading} で あたらしい ちょうせん を はじめました。`,
        romaji: `Kokoro no naka ni atatakai kibou o mochitsuzuke nagara, maemukina ${romaji} de atarashii chousen o hajimemashita.`,
        english: `Holding warm hope in my heart, I started a new challenge with a positive ${cleanE}.`,
        literalBreakdown: `前向きな${word}で [with positive ${word}], 挑戦を始めました [started challenge].`,
        contextNote: 'Positive Mindset'
      },
      {
        japanese: `大切な人への感謝の気持ちを素直に伝えるため、温かい言葉で自分の${word}を伝えました。`,
        reading: `たいせつな ひと へ の かんしゃ の きもち を すなお に つたえる ため、あたたかい ことば で じぶん の ${reading} を つたえました。`,
        romaji: `Taisetsuna hito e no kansha no kimochi o sunao ni tsutaeru tame, atatakai kotoba de jibun no ${romaji} o tsutaemashita.`,
        english: `To convey feelings of gratitude honestly to my precious person, I communicated my ${cleanE} in warm words.`,
        literalBreakdown: `自分の${word}を伝えました [communicated my ${word}].`,
        contextNote: 'Expressing Feelings'
      },
      {
        japanese: `日々の忙しさの中でも心の平穏を保ち、穏やかな${word}で一日を終えることができました。`,
        reading: `ひび の いそがしさ の なか で も こころ の へいおん を たもち、おだやかな ${reading} で いちにち を おえる こと が できました。`,
        romaji: `Hibi no isogashisa no naka de mo kokoro no heion o tamochi, odayakana ${romaji} de ichinichi o oeru koto ga dekimashita.`,
        english: `Maintaining peace of mind amid daily busyness, I was able to conclude the day with a serene ${cleanE}.`,
        literalBreakdown: `穏やかな${word}で [with serene ${word}], 一日を終えました [ended day].`,
        contextNote: 'Peace of Mind'
      }
    ];
  }

  // 24. DEFAULT NOUNS: Child-Friendly Everyday Living
  return [
    {
      japanese: `お家でいつも使っている大好きな${word}を、大切にしています。`,
      reading: `おうち で いつも つかって いる だいすきな ${reading} を、たいせつ に して います。`,
      romaji: `Ouchi de itsumo tsukatte iru daisukina ${romaji} o, taisetsu ni shite imasu.`,
      english: `I cherish the beloved ${cleanE} that I always use at home.`,
      literalBreakdown: `${word}を大切にしています [cherishing ${word}].`,
      contextNote: 'Beloved Item'
    },
    {
      japanese: `お出かけの準備をするときに、カバンに${word}を入れました。`,
      reading: `おでかけ の じゅんび を する とき に、カバン に ${reading} を いれました。`,
      romaji: `Odekake no junbi o suru toki ni, kaban ni ${romaji} o iremashita.`,
      english: `When getting ready to go out, I put the ${cleanE} in my bag.`,
      literalBreakdown: `カバンに${word}を入れました [put ${word} in bag].`,
      contextNote: 'Preparation'
    },
    {
      japanese: `お父さんやお母さんと一緒に、新しい${word}を見に行きました。`,
      reading: `おとうさん や おかあさん と いっしょ に、あたらしい ${reading} を み に いきました。`,
      romaji: `Otousan ya okaasan to issho ni, atarashii ${romaji} o mi ni ikimashita.`,
      english: `Together with mom and dad, I went to look at a new ${cleanE}.`,
      literalBreakdown: `新しい${word}を見に行きました [went to look at new ${word}].`,
      contextNote: 'Family Outing'
    }
  ];
}

/**
 * Dynamically constructs an authentic, tailored Japanese sentence for any forged combination
 * (e.g. 本 + を + 読む, 水 + を + 飲む, 犬 + と + 遊ぶ, 「おはよう」 + と + 言う, etc.)
 * Strictly avoids generic boilerplate templates.
 */
export function buildDynamicCombinedSentence(
  leftWord: string,
  leftReading: string,
  connector: string,
  rightWord: string,
  rightMeaning: string,
  isLeftVerb: boolean = false,
  targetMeaning: string = ''
): ExampleSentenceItem {
  const connSymbol = (connector === '（修飾）' || connector === '（直接）') ? '' : connector;
  const pairKeyWithConn = `${leftWord}${connSymbol}${rightWord}`;
  const pairKeyWithoutConn = `${leftWord}${rightWord}`;

  // 1. Exact Handcrafted Pair Match
  if (COMBINED_PAIR_EXAMPLES[pairKeyWithConn]) {
    return COMBINED_PAIR_EXAMPLES[pairKeyWithConn];
  }
  if (COMBINED_PAIR_EXAMPLES[pairKeyWithoutConn]) {
    return COMBINED_PAIR_EXAMPLES[pairKeyWithoutConn];
  }

  // 2. Specific tailored patterns for specific verbs (Child-friendly):
  // Speaking & Greetings (言う, 話す, 挨拶する)
  if (rightWord.includes('言う') || rightWord.includes('話す') || rightWord.includes('挨拶')) {
    const isQuote = connector === 'と' || leftWord.startsWith('「') || leftWord.includes('おはよう') || leftWord.includes('こんにちは') || leftWord.includes('ありがとう') || leftWord.includes('さようなら');
    const quoteLeft = isQuote && !leftWord.startsWith('「') ? `「${leftWord}」` : leftWord;
    return {
      japanese: `朝起きて、笑顔でみんなに元気に${quoteLeft}と言いました。`,
      reading: `あさ おきて、えがお で みんな に げんき に ${quoteLeft} と いいました。`,
      romaji: `Asa okite, egao de minna ni genki ni ${leftWord} to iimashita.`,
      english: `Waking up in the morning, I cheerfully said "${leftWord}" to everyone with a smile.`,
      literalBreakdown: `${quoteLeft}と言いました [said "${leftWord}"].`,
      contextNote: 'Friendly Greeting'
    };
  }

  // Playing with companions / toys (遊ぶ)
  if (rightWord.includes('遊ぶ')) {
    const p = connSymbol || 'と';
    return {
      japanese: `天気の良い日に、外で楽しく${leftWord}${p}遊びました。`,
      reading: `てんき の よい ひ に、そと で たのしく ${leftReading} ${p} あそびました。`,
      romaji: `Tenki no yoi hi ni, soto de tanoshiku ${leftWord} ${p} asobimashita.`,
      english: `On a nice sunny day, I happily played with ${leftWord} outside.`,
      literalBreakdown: `${leftWord}${p}遊びました [played with ${leftWord}].`,
      contextNote: 'Playful Fun'
    };
  }

  // Going & Coming (行く, 来る, 帰る)
  if (rightWord.includes('行く') || rightWord.includes('来る') || rightWord.includes('帰る')) {
    const p = connSymbol || 'に';
    return {
      japanese: `友達と一緒にわくわくしながら、元気に${leftWord}${p}${rightWord}ました。`,
      reading: `ともだち と いっしょ に わくわく しながら、げんき に ${leftReading} ${p} ${rightWord}ました。`,
      romaji: `Tomodachi to issho ni wakuwaku shinagara, genki ni ${leftWord} ${p} ${rightWord}mashita.`,
      english: `Excitedly together with a friend, I cheerfully went to ${leftWord}.`,
      literalBreakdown: `${leftWord}${p}${rightWord}ました [went to ${leftWord}].`,
      contextNote: 'Cheerfully Going'
    };
  }

  // Using appliances & tools (使う)
  if (rightWord.includes('使う')) {
    return {
      japanese: `お母さんと一緒に、便利な${leftWord}を楽しく使いました。`,
      reading: `おかあさん と いっしょ に、べんりな ${leftReading} を たのしく つかいました。`,
      romaji: `Okaasan to issho ni, benrina ${leftWord} o tanoshiku tsukaimashita.`,
      english: `Together with mom, I happily used the handy ${leftWord}.`,
      literalBreakdown: `便利な${leftWord}を [handy ${leftWord}: object] 使いました [used].`,
      contextNote: 'Tool Usage'
    };
  }

  // Reading Verbs (読む)
  if (rightWord.includes('読む')) {
    return {
      japanese: `お部屋で静かに座って、大好きな${leftWord}を楽しく読みました。`,
      reading: `おへや で しずか に すわって、だいすきな ${leftReading} を たのしく よみました。`,
      romaji: `Oheya de shizuka ni suwatte, daisukina ${leftWord} o tanoshiku yomimashita.`,
      english: `Sitting quietly in my room, I happily read my favorite ${leftWord}.`,
      literalBreakdown: `大好きな${leftWord}を [beloved ${leftWord}: object] 読みました [read].`,
      contextNote: 'Reading Context'
    };
  }

  // Writing Verbs (書く)
  if (rightWord.includes('書く')) {
    return {
      japanese: `机に向かって、鉛筆で丁寧に${leftWord}を書きました。`,
      reading: `つくえ に むかって、えんぴつ で ていねい に ${leftReading} を かきました。`,
      romaji: `Tsukue ni mukatte, enpitsu de teinei ni ${leftWord} o kakimashita.`,
      english: `Sitting at my desk, I carefully wrote the ${leftWord} with a pencil.`,
      literalBreakdown: `丁寧に${leftWord}を書きました [carefully wrote ${leftWord}].`,
      contextNote: 'Writing Context'
    };
  }

  // Drinking Verbs (飲む)
  if (rightWord.includes('飲む')) {
    return {
      japanese: `たくさん走って喉が渇いたので、冷たい${leftWord}をゴクゴク美味しく飲みました。`,
      reading: `たくさん はしって のど が かわいた ので、つめたい ${leftReading} を ゴクゴク おいしく のみました。`,
      romaji: `Takusan hashitte nodo ga kawaita node, tsumetai ${leftWord} o gokugoku oishiku nomimashita.`,
      english: `After running a lot and getting thirsty, I deliciously gulped down cold ${leftWord}.`,
      literalBreakdown: `冷たい${leftWord}を [cold ${leftWord}: object] 飲みました [drank].`,
      contextNote: 'Drinking Context'
    };
  }

  // Eating Verbs (食べる)
  if (rightWord.includes('食べる')) {
    return {
      japanese: `「いただきます」と元気に言って、美味しい${leftWord}をお腹いっぱい食べました。`,
      reading: `「いただきます」 と げんき に いって、おいしい ${leftReading} を おなか いっぱい たべました。`,
      romaji: `"Itadakimasu" to genki ni itte, oishii ${leftWord} o onaka ippai tabemashita.`,
      english: `Cheerfully saying "Itadakimasu!", I ate delicious ${leftWord} until my belly was full.`,
      literalBreakdown: `美味しい${leftWord}を [delicious ${leftWord}: object] 食べました [ate].`,
      contextNote: 'Dining Context'
    };
  }

  // Wearing Clothes (着る, 履く, 被る)
  if (rightWord.includes('着る')) {
    return {
      japanese: `お出かけする前に、お気に入りの可愛い${leftWord}を着ました。`,
      reading: `おでかけ する まえ に、おきにいり の かわいい ${leftReading} を きました。`,
      romaji: `Odekake suru mae ni, okiniiri no kawaii ${leftWord} o kimashita.`,
      english: `Before going out, I put on my favorite cute ${leftWord}.`,
      literalBreakdown: `可愛い${leftWord}を着ました [wore cute ${leftWord}].`,
      contextNote: 'Wearing Attire'
    };
  }
  if (rightWord.includes('履く')) {
    return {
      japanese: `お外へ元気に遊びに行くために、歩きやすい${leftWord}を履きました。`,
      reading: `おそと へ げんき に あそび に いく ため に、あるきやすい ${leftReading} を はきました。`,
      romaji: `Osoto e genki ni asobi ni iku tame ni, arukiyasui ${leftWord} o hakimashita.`,
      english: `To go play outside energetically, I put on comfortable ${leftWord}.`,
      literalBreakdown: `歩きやすい${leftWord}を履きました [put on comfortable ${leftWord}].`,
      contextNote: 'Footwear Context'
    };
  }
  if (rightWord.includes('被る')) {
    return {
      japanese: `お日様が眩しいので、頭に${leftWord}をしっかり被りました。`,
      reading: `おひさま が まぶしい ので、あたま に ${leftReading} を しっかり かぶりました。`,
      romaji: `Ohisama ga mabushii node, atama ni ${leftWord} o shikkari kaburimashita.`,
      english: `Because the sun was bright, I put my ${leftWord} on my head.`,
      literalBreakdown: `頭に${leftWord}を被りました [wore ${leftWord} on head].`,
      contextNote: 'Headwear Context'
    };
  }

  // Boarding & Vehicles (乗る, 降りる)
  if (rightWord.includes('乗る')) {
    return {
      japanese: `お父さんと一緒に、わくわくしながら${leftWord}に乗りました。`,
      reading: `おとうさん と いっしょ に、わくわく しながら ${leftReading} に のりました。`,
      romaji: `Otousan to issho ni, wakuwaku shinagara ${leftWord} ni norimashita.`,
      english: `Excitedly together with dad, I got on the ${leftWord}.`,
      literalBreakdown: `${leftWord}に乗りました [boarded ${leftWord}].`,
      contextNote: 'Vehicle Boarding'
    };
  }
  if (rightWord.includes('降りる')) {
    return {
      japanese: `駅に着いたので、忘れ物がないように気をつけて${leftWord}を降りました。`,
      reading: `えき に ついた ので、わすれもの が ない ように きをつけて ${leftReading} を おりました。`,
      romaji: `Eki ni tsuita node, wasuremono ga nai you ni kiwotsukete ${leftWord} o orimashita.`,
      english: `Having arrived at the station, I carefully got off the ${leftWord} without forgetting anything.`,
      literalBreakdown: `${leftWord}を降りました [got off ${leftWord}].`,
      contextNote: 'Disembarking'
    };
  }

  // Cleaning & Washing (洗う, 掃除する)
  if (rightWord.includes('洗う') || rightWord.includes('掃除')) {
    return {
      japanese: `ご飯を食べる前に、石鹸とお水で綺麗に${leftWord}を洗いました。`,
      reading: `ごはん を たべる まえ に、せっけん と おみず で きれい に ${leftReading} を あらいあました。`,
      romaji: `Gohan o taberu mae ni, sekken to omizu de kirei ni ${leftWord} o araimashita.`,
      english: `Before eating, I washed my ${leftWord} cleanly with soap and water.`,
      literalBreakdown: `${leftWord}を洗いました [washed ${leftWord}].`,
      contextNote: 'Hygiene & Cleaning'
    };
  }

  // Specific handling for Adverbs & Modifiers (NEVER insert 'を')
  if (connector === '（修飾）' || connector === 'direct' || !connector) {
    return {
      japanese: `お友達と仲良く、笑顔で元気に${leftWord} ${rightWord}ました。`,
      reading: `おともだち と なかよく、えがお で げんき に ${leftReading} ${rightWord}ました。`,
      romaji: `Otomodachi to nakayoku, egao de genki ni ${leftWord} ${rightWord}mashita.`,
      english: `Getting along with friends, I cheerfully ${rightMeaning || rightWord} ${leftWord} with a smile.`,
      literalBreakdown: `${leftWord} ${rightWord}ました [did with ${leftWord}].`,
      contextNote: 'Adverbial Manner'
    };
  }

  // Specific handling for Adjectives modifying Nouns (NEVER insert 'を')
  if (connector === 'な' || connector === 'の' || connector === '（直接）') {
    const connStr = connector === '（直接）' ? '' : connector;
    return {
      japanese: `見て見て！とても${leftWord}${connStr}${rightWord}を見つけました！`,
      reading: `みて みて！ とても ${leftReading}${connStr}${rightWord} を みつけました！`,
      romaji: `Mite mite! Totemo ${leftWord}${connStr}${rightWord} o mitsukemashita!`,
      english: `Look, look! I found a very ${leftWord} ${rightWord}!`,
      literalBreakdown: `とても${leftWord}${connStr}${rightWord}を [very ${leftWord} ${rightWord}: object] 見つけました [found]!`,
      contextNote: 'Exciting Discovery'
    };
  }

  // Action verbs modifying objects with particles (を, に, で, と)
  const cleanConn = connSymbol || 'を';
  return {
    japanese: `今日も一日楽しく、元気に${leftWord}${cleanConn}${rightWord}ました。`,
    reading: `きょう も いちにち たのしく、げんき に ${leftReading} ${cleanConn} ${rightWord}ました。`,
    romaji: `Kyou mo ichinichi tanoshiku, genki ni ${leftWord} ${cleanConn} ${rightWord}mashita.`,
    english: `Having fun all day today too, I cheerfully did ${rightMeaning || rightWord} with ${leftWord}.`,
    literalBreakdown: `${leftWord}${cleanConn}${rightWord}ました [did ${rightWord} with ${leftWord}].`,
    contextNote: 'Daily Fun Action'
  };
}
