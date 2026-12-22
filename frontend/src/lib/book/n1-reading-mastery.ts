import { BookChapter } from './types';

export const VOLUME_5_N1_READING_MASTERY: BookChapter[] = [
  {
    id: 'v5_n1_comparative_reading',
    partNumber: 5,
    partTitle: 'Volume 5 · Advanced Expression & N2–N1 Grammar/Reading Mastery',
    chapterNumber: 357,
    title: 'JLPT N1 Comparative Reading (統合理解): Synthesizing Two Texts',
    subtitle: 'Master the N1 exam skill of comparing two authors’ stances, shared premises, and points of divergence.',
    tag: 'Reading',
    pages: [
      {
        kind: 'comparative_reading',
        heading: '統合理解 1 · Remote Work & Organizational Trust',
        titleA: '文章 A（人事コンサルタントの視点）',
        textA:
          '在宅勤務の定着により、通勤時間の削減や育児・介護との両立が容易になったことは疑いようがない。しかし、画面越しのやり取りだけでは、部下が抱える小さな違和感や業務上の迷いを上司が察知することは極めて困難だ。雑談の機会が失われれば、組織への帰属意識も希薄になりかねない。したがって、週に数回は対面で顔を合わせる日を設けることが、長期的な人材育成と信頼関係の維持には不可欠である。',
        titleB: '文章 B（IT企業経営者の視点）',
        textB:
          '「顔を合わせなければ信頼が築けない」という考え方は、従来の日本型管理職の思い込みにすぎない。実際には、対面であっても上司が部下の本音を把握できていないケースは多々ある。重要なのは物理的な距離ではなく、成果基準の明確化と、オンライン上でも気軽に相談できる心理的安全性の設計だ。一律の出社義務を課すことは、優秀な人材の離職を招くリスクすらある。',
        questions: [
          {
            question: 'AとBの両方の文章に共通する問題意識として最も適切なものはどれか。',
            options: [
              '対面で顔を合わせさえすれば、部下の本音や迷いは自動的に把握できるということ',
              '在宅勤務が広がる中で、部下の本音の把握や信頼関係をどう築くかが重要な課題であるということ',
              '一律の出社義務を設けることが、長期的な人材定着に不可欠であるということ',
              '育児や介護との両立よりも、成果基準の明確化を最優先すべきであるということ',
            ],
            answer: '在宅勤務が広がる中で、部下の本音の把握や信頼関係をどう築くかが重要な課題であるということ',
            explanation:
              'Both A and B address how to grasp subordinates’ true feelings/concerns and sustain trust in remote-work organizations—A proposes scheduled in-person days, while B proposes clear performance criteria and online psychological safety.',
          },
          {
            question: '出社義務（対面での勤務）について、AとBはどのように述べているか。',
            options: [
              'Aは人材育成のため不可欠だとし、Bは一律の義務化は離職リスクがあると反対している',
              'AもBも、全社員に出社義務を課すべきだと主張している',
              'Aは出社義務に反対し、Bは週数回の出社を推奨している',
              'Aは成果基準の明確化を提案し、Bは雑談の重要性を強調している',
            ],
            answer: 'Aは人材育成のため不可欠だとし、Bは一律の義務化は離職リスクがあると反対している',
            explanation:
              'A concludes 「対面で顔を合わせる日を設けることが…不可欠」, while B warns 「一律の出社義務を課すことは…離職を招くリスクすらある」.',
          },
        ],
      },
      {
        kind: 'comparative_reading',
        heading: '統合理解 2 · Local Tourism & Cultural Preservation',
        titleA: '文章 A（観光政策研究者の論考）',
        textA:
          '地方都市が観光客を呼び込むためには、SNSで話題になりやすい「映える」景観や体験型イベントの整備が有効だ。訪問者数が増えれば地域経済が潤い、その結果として歴史的建造物の修復費用も捻出できるようになる。伝統を守るためにも、まずは外部から人を惹きつける柔軟な演出が求められる。',
        titleB: '文章 B（民俗学者の論考）',
        textB:
          '観光客の嗜好に合わせて地域の祭礼や街並みを過剰に演出することは、かえって土地固有の文脈を損なう危険性をはらむ。一時的な集客に成功しても、住民が「見せ物」としての負担に疲弊してしまえば本末転倒である。観光振興はあくまで地域住民の暮らしの延長線上にあるべきで、外部の評価を最優先すべきではない。',
        questions: [
          {
            question: '観光向けの「演出」に対するAとBの立場の違いとして最も適切なものはどれか。',
            options: [
              'Aは経済効果を通じて伝統保護につながると肯定し、Bは地域の文脈や住民生活が損なわれると懸念している',
              'Aは住民の負担を理由に演出を否定し、Bは修復費用のために演出を推奨している',
              'AもBも、SNSを活用した集客を最優先すべきだと述べている',
              'Aは歴史的建造物の保存に無関心であり、Bは経済的利益のみを重視している',
            ],
            answer:
              'Aは経済効果を通じて伝統保護につながると肯定し、Bは地域の文脈や住民生活が損なわれると懸念している',
            explanation:
              'A views appealing staging as a funding engine for preservation, whereas B warns that catering to tourists erodes local context and exhausts residents.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'In JLPT N1 統合理解 (comparative reading), what is the #1 distractor trap?',
        audioText: '統合理解',
        options: [
          { label: 'Assigning Text A’s claim to Text B, or claiming both agree when only one states it', isCorrect: true },
          { label: 'Reading both texts completely before looking at the question', isCorrect: false },
          { label: 'Checking the titles of Text A and Text B', isCorrect: false },
          { label: 'Noticing contrast words like しかし and 対して', isCorrect: false },
        ],
        gentleTip: 'Always verify which text (A, B, or both) actually supports each option.',
      },
    ],
  },
  {
    id: 'v5_n1_info_retrieval',
    partNumber: 5,
    partTitle: 'Volume 5 · Advanced Expression & N2–N1 Grammar/Reading Mastery',
    chapterNumber: 358,
    title: 'JLPT N1 Information Retrieval (情報検索): Notices & Conditions',
    subtitle: 'Practice scanning dense schedules, fee tables, and fine-print exceptions under time pressure.',
    tag: 'Reading',
    pages: [
      {
        kind: 'info_retrieval',
        heading: '情報検索 1 · Municipal Digital Archive Membership',
        noticeTitle: '青葉市立図書館 デジタルアーカイブ特別閲覧室 利用案内',
        noticeIntro:
          '貴重資料の高精細デジタル閲覧には事前予約および利用者登録が必要です。以下の区分・条件を確認のうえお申し込みください。',
        tableRows: [
          { label: 'A 一般市民（市内在住・在勤・在学）', details: '利用料：無料 ／ 1日2時間まで', note: '本人確認書類必須' },
          { label: 'B 市外一般利用者', details: '利用料：1回 500円 ／ 1日2時間まで', note: '火〜金のみ予約可' },
          { label: 'C 学術研究者（大学・研究機関所属）', details: '利用料：無料 ／ 1日4時間まで', note: '所属証明書が必要・土日も予約可' },
          { label: 'D 団体利用（5名以上）', details: '利用料：1名 300円 ／ 要2週間前申請', note: '指導員同伴必須' },
        ],
        conditions: [
          '※ 開館時間：火〜日 9:30〜18:00（月曜・祝日の翌日は休館）。',
          '※ 高校生以下は、保護者または教員の同伴がある場合のみ A 区分で予約可能（単独利用不可）。',
          '※ 市内在住であっても、大学等の研究機関に所属し学術調査目的で利用する場合は C 区分を選択可能。',
          '※ 予約変更・キャンセルは利用前日の 17:00 まで。無断キャンセルが2回続くと3か月間予約停止。',
        ],
        questions: [
          {
            question:
              '市外在住の大学研究者（個人）が、土曜日に3時間調査を行いたい場合、どの区分で何を準備する必要があるか。',
            options: [
              'C 区分で予約し、所属証明書を準備する（利用料は無料）',
              'B 区分で予約し、500円を支払う（ただし土曜日は予約不可）',
              'A 区分で予約し、本人確認書類のみを準備する',
              'D 区分で予約し、2週間前に申請して300円を支払う',
            ],
            answer: 'C 区分で予約し、所属証明書を準備する（利用料は無料）',
            explanation:
              'Even though the researcher lives outside the city, category C (学術研究者) allows Saturday reservations, up to 4 hours, and is free with a 所属証明書 (proof of affiliation).',
          },
          {
            question:
              '市内に住む高校生1人が、保護者の同伴なしで平日の放課後に1時間だけ利用したい場合、どうなるか。',
            options: [
              '単独での利用はできないため、保護者または教員の同伴が必要',
              '市内在住なので A 区分で無料・単独利用できる',
              'B 区分として 500円を支払えば単独利用できる',
              '火〜金であれば予約なしで当日利用できる',
            ],
            answer: '単独での利用はできないため、保護者または教員の同伴が必要',
            explanation:
              'Condition 2 states: 「高校生以下は、保護者または教員の同伴がある場合のみ A 区分で予約可能（単独利用不可）」.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'What is the fastest strategy for JLPT N1 情報検索 (Information Retrieval)?',
        audioText: '情報検索',
        options: [
          { label: 'Read the question’s exact constraints first, then scan the table + ※ fine print', isCorrect: true },
          { label: 'Memorize every row of the table before reading the question', isCorrect: false },
          { label: 'Skip the ※ footnotes because they are optional', isCorrect: false },
          { label: 'Always pick the cheapest option in the table', isCorrect: false },
        ],
        gentleTip: 'In N1 情報検索, the correct answer almost always depends on a ※ footnote exception!',
      },
    ],
  },
  {
    id: 'v6_n1_long_essay_mastery',
    partNumber: 6,
    partTitle: 'Volume 6 · Advanced N1 Mastery: Classical Stems, Reading & Exam Synthesis',
    chapterNumber: 370,
    title: 'JLPT N1 Long-Form Critical Reading (長文読解): 「曖昧さ」と知性の成熟',
    subtitle: 'Practice decoding abstract N1 philosophical prose, implicit pivots (むしろ・かえって), and author stance under time pressure.',
    tag: 'Reading',
    pages: [
      {
        kind: 'reading',
        heading: '長文読解 · Tolerating Ambiguity in an Age of Instant Answers',
        title: '「割り切れなさ」を引き受ける知性',
        paragraphs: [
          {
            japanese: '現代社会は、あらゆる問いに対して即座に明快な「正解」が提示されることを求める傾向が強い。検索エンジンや生成技術の発達により、言葉の意味から専門的な手順に至るまで、疑問を抱くや否や数秒で一応の結論に到達できるようになった。もちろん、その利便性が日常の意思決定を飛躍的に効率化した点は否定すべくもない。',
            romaji: '',
            english: 'Modern society has a strong tendency to demand that clear "right answers" be presented immediately for every question. With search engines and generative technology, from word meanings to specialized procedures, the moment one feels doubt one can reach a provisional conclusion in seconds. Of course, there is no denying that this convenience has dramatically streamlined daily decision-making.',
          },
          {
            japanese: 'しかしながら、人間の営みや社会問題の本質は、そもそも白黒で割り切れるものばかりではない。むしろ、矛盾する複数の価値観の間で揺れ動き、容易に結論の出ない「曖昧さ」に耐え続けることこそが、思考を深める契機となるのではないか。即答に慣れきった頭脳は、答えのない問いを前にすると、かえって思考を停止させ、誰かが用意した極端な二元論に飛びつきがちである。',
            romaji: '',
            english: 'However, the essence of human endeavors and social issues is not solely things that can be neatly divided into black and white. Rather, is it not precisely by wavering between conflicting values and enduring "ambiguity" without easy conclusions that we find the catalyst to deepen thought? A mind overly accustomed to instant answers tends, on the contrary, to halt thinking when faced with unanswerable questions and leap at extreme dichotomies prepared by someone else.',
          },
          {
            japanese: '真の知性とは、知識の網羅量や処理速度の速さにのみ宿るのではない。結論を急ぐあまり重要な文脈を切り捨てるのではなく、「まだ分からない」という宙吊りの状態を誠実に引き受け、問い直し続ける姿勢にほかならないのである。',
            romaji: '',
            english: 'True intellect does not reside solely in the exhaustiveness of knowledge or speed of processing. Rather than discarding vital context in a rush for conclusions, it is nothing other than the attitude of honestly accepting the suspended state of "not yet knowing" and continuing to re-examine the question.',
          },
        ],
        questions: [
          {
            question: '筆者が「即答に慣れきった頭脳」の問題点として指摘していることは何か。',
            options: [
              '答えのない問いに直面すると思考を止め、極端な二元論に飛びつきやすい点',
              '検索エンジンや技術をまったく使いこなせない点',
              '白黒で割り切れる日常の作業まで遅くなる点',
              '知識の網羅量が増えすぎて混乱する点',
            ],
            answer: '答えのない問いに直面すると思考を止め、極端な二元論に飛びつきやすい点',
          },
          {
            question: 'この文章で筆者が最も伝えたい「真の知性」とはどのようなものか。',
            options: [
              'すぐに結論を出さず、曖昧さや未解決の状態を受け入れて問い直し続ける姿勢',
              '矛盾する価値観を排除し、常に一つの正解を選び抜く処理速度',
              '専門的な知識を誰よりも多く暗記し、網羅していること',
              '現代技術の利便性をすべて否定し、古典的な方法に戻ること',
            ],
            answer: 'すぐに結論を出さず、曖昧さや未解決の状態を受け入れて問い直し続ける姿勢',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'In N1 critical essays, what do むしろ and かえって signal?',
        audioText: 'むしろ',
        options: [
          { label: 'A sharp pivot from a common assumption to the author’s true thesis', isCorrect: true },
          { label: 'A minor footnote that can be skipped', isCorrect: false },
          { label: 'A chronological time marker', isCorrect: false },
          { label: 'Agreement with the previous sentence', isCorrect: false },
        ],
        gentleTip: 'Whenever you spot むしろ ("rather") or かえって ("on the contrary"), the next clause almost always contains the key to an N1 reading question.',
      },
    ],
  },
  {
    id: 'v6_n1_comparative_and_info_2',
    partNumber: 6,
    partTitle: 'Volume 6 · Advanced N1 Mastery: Classical Stems, Reading & Exam Synthesis',
    chapterNumber: 371,
    title: 'JLPT N1 Comparative & Info Retrieval II: Urban Policy & Grant Rules',
    subtitle: 'Second full set of N1 統合理解 (dual-text synthesis) and 情報検索 (constraint-heavy notice) drills.',
    tag: 'Reading',
    pages: [
      {
        kind: 'comparative_reading',
        heading: '統合理解 3 · Cashless Society & Financial Inclusion',
        titleA: '文章 A（小売業界アナリストの論考）',
        textA:
          '店舗におけるキャッシュレス決済の完全導入は、レジ締め作業の自動化や衛生面の向上、さらには購買データの蓄積を通じて、慢性的な人手不足に悩む小売現場に計り知れない恩恵をもたらす。現金管理に伴う人的ミスや防犯コストを削減できる以上、早期に完全移行へ踏み切るべきだ。',
        titleB: '文章 B（消費者問題研究家の論考）',
        textB:
          '利便性のみを追求して現金払いを全面的に廃止する動きには慎重であるべきだ。スマートフォンを持たない高齢者や、災害による停電・通信障害時など、電子決済が機能しない状況は現実に存在する。決済手段の多様性を残すことは、社会全体の強靭さを保つための必要経費と捉えるべきである。',
        questions: [
          {
            question: '完全キャッシュレス化に対するAとBの立場として最も適切なものはどれか。',
            options: [
              'Aは現場の負担軽減と効率化のため早期の完全移行を主張し、Bは災害時や弱者への配慮から現金の併用を残すべきだと主張している',
              'AもBも、現金決済を即座に全面廃止すべきだと一致している',
              'Aは防犯コストの増加を懸念し、Bは購買データの活用を最優先している',
              'Aは高齢者への配慮を求め、Bはレジ締め作業の自動化を推奨している',
            ],
            answer: 'Aは現場の負担軽減と効率化のため早期の完全移行を主張し、Bは災害時や弱者への配慮から現金の併用を残すべきだと主張している',
            explanation: 'A emphasizes operational efficiency and error/crime reduction; B warns about seniors and power/network outages.',
          },
        ],
      },
      {
        kind: 'info_retrieval',
        heading: '情報検索 2 · Academic Research Grant Guidelines',
        noticeTitle: '令和9年度 若手研究者海外渡航助成金 募集要項',
        noticeIntro: '以下の条件をすべて満たす申請者に対し、渡航費および滞在費の一部を助成します。',
        tableRows: [
          { label: 'A枠（短期学会発表）', details: '上限 15万円（渡航期間 3〜14日）', note: '博士課程在籍者・ポスドク対象' },
          { label: 'B枠（中期共同研究）', details: '上限 40万円（渡航期間 15〜60日）', note: '博士号取得後5年以内のみ' },
          { label: 'C枠（特別招へい）', details: '上限 60万円（渡航期間 30〜90日）', note: '受入機関の公式招へい状必須' },
        ],
        conditions: [
          '※1 申請時点で満39歳以下であること（国籍を問わず応募可）。',
          '※2 過去2年以内に当財団の同助成金を受給した者は、枠を問わず再申請不可。',
          '※3 他の公的助成金との重複受給は原則不可。ただし渡航費以外の研究費（消耗品費等）に充てる場合は併用可。',
        ],
        questions: [
          {
            question: '博士課程在籍中（28歳）の山田さんが、10日間の国際学会で発表するために申請する場合、どの枠に該当するか。ただし、消耗品費のみ別の公的助成を受けている。',
            options: [
              'A枠に申請でき、別の公的助成とも併用できる',
              '別の公的助成を受けているため、一切申請できない',
              'B枠に申請できるが、渡航期間が短いため減額される',
              'C枠のみ申請できる',
            ],
            answer: 'A枠に申請でき、別の公的助成とも併用できる',
            explanation: '10 days + 博士課程 matches A枠; age 28 ≤ 39; ※3 explicitly permits combining if the other grant covers 消耗品費等 rather than travel.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'In ※3 above, when is combining another public grant permitted?',
        audioText: '併用可',
        options: [
          { label: 'When the other grant is used for non-travel research expenses such as consumables (消耗品費等)', isCorrect: true },
          { label: 'Never under any circumstances', isCorrect: false },
          { label: 'Only for C枠 applicants over age 40', isCorrect: false },
          { label: 'Only if they received the grant last year', isCorrect: false },
        ],
        gentleTip: 'Always read the ただし ("however, ...") exception clause in N1 情報検索.',
      },
    ],
  },
];
