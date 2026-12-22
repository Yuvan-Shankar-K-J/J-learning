import { BookChapter } from './types';

const PART_NUMBER = 6;
const PART_TITLE = 'Volume 6 · Advanced N1 Mastery: Classical Stems, Reading & Exam Synthesis';

export const VOLUME_6_N1_READING_PACK: BookChapter[] = [
  {
    id: 'v6_n1_reading_aesthetics_economics',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 373,
    title: 'N1 Reading Stamina I: Aesthetics & Labor Economics (長文読解)',
    subtitle: 'Build reading speed and inference precision across cultural philosophy and economic analysis.',
    tag: 'Reading',
    pages: [
      {
        kind: 'reading',
        heading: '長文読解 1 · Imperfection as a Source of Depth',
        title: '「未完成」が呼び覚ます想像力',
        paragraphs: [
          {
            japanese: '均整の取れた完璧な造形は、見る者に一瞬の感嘆を与える一方で、こちらの想像力が入り込む隙を残さないことがある。すべてが計算し尽くされ、過不足なく整えられた空間では、鑑賞者はただ完成品を受動的に受け取るだけの存在にとどまりがちだ。',
            romaji: '',
            english: 'A symmetrical, flawless form evokes momentary admiration, yet can leave no room for the viewer’s imagination to enter. In a space calculated to perfection with nothing lacking or excessive, the viewer tends to remain a passive recipient of a finished product.',
          },
          {
            japanese: 'これに対し、あえて余白を残し、経年変化や欠落さえも美の一部として引き受ける表現は、見る者の内面に「補完」という能動的な営みを促す。茶の湯におけるひび割れた茶碗や、語られざる行間を重んじる文学が長く人を惹きつけてやまないのは、その不完全さがかえって無限の解釈を許容するからにほかならない。',
            romaji: '',
            english: 'By contrast, expression that deliberately leaves blank space and accepts aging or even absence as part of beauty invites the viewer’s inner world to actively "complete" it. The reason cracked tea bowls in tea ceremony or literature that prizes the unspoken between the lines never cease to captivate is nothing other than the fact that their imperfection permits infinite interpretation.',
          },
        ],
        questions: [
          {
            question: '筆者が「完璧な造形」に対して抱いている見解として最も適切なものはどれか。',
            options: [
              '鑑賞者が想像力で補う余地を奪い、受動的な受け手にとどまらせることがある',
              '経年変化に耐えられず、すぐに価値が失われてしまう',
              '茶の湯や文学よりもはるかに高度な技術が必要である',
              '見る者に能動的な解釈を促すため、最も理想的である',
            ],
            answer: '鑑賞者が想像力で補う余地を奪い、受動的な受け手にとどまらせることがある',
          },
          {
            question: '「ひび割れた茶碗」が人を惹きつける理由として、筆者はどのように述べているか。',
            options: [
              '不完全であるがゆえに、見る側の多様な解釈や想像を受け入れるから',
              '希少価値が高く、経済的な資産として評価されるから',
              '完璧に修復されたものより実用的で丈夫だから',
              '作者の意図が一切隠されておらず、理解しやすいから',
            ],
            answer: '不完全であるがゆえに、見る側の多様な解釈や想像を受け入れるから',
          },
        ],
      },
      {
        kind: 'reading',
        heading: '長文読解 2 · Wage Polarization & Skill Reskilling',
        title: '労働市場の二極化と「学び直し」の条件',
        paragraphs: [
          {
            japanese: 'デジタル化の進展に伴い、定型的な事務作業や中程度の技能を要する職務が縮小する一方で、高度な専門職と対人サービス職とに雇用が分極化する現象が顕著になりつつある。この構造変化を背景に、社会人の「学び直し（リスキリング）」が急務と叫ばれて久しい。',
            romaji: '',
            english: 'As digitalization advances, routine clerical work and mid-skill roles are shrinking while employment increasingly polarizes between high-level specialists and in-person service roles. Against this structural shift, "reskilling" for working adults has long been called an urgent priority.',
          },
          {
            japanese: 'しかしながら、学び直しを個人の自己責任や意欲の問題にのみ還元してはならない。日々の業務に追われる労働者が、自費と余暇を削って新たな専門性を培うには限界があるからだ。企業が教育投資をコストではなく中長期的な資本形成と位置づけ、勤務時間内の学習機会を制度として保障しない限り、二極化に歯止めをかけることは困難であろう。',
            romaji: '',
            english: 'However, reskilling must not be reduced solely to individual responsibility or motivation. There is a limit to how much workers pressed by daily duties can cultivate new expertise out of their own pocket and spare time. Unless companies position educational investment as medium-to-long-term capital formation rather than a cost and institutionally guarantee learning opportunities within working hours, halting polarization will remain difficult.',
          },
        ],
        questions: [
          {
            question: '筆者が「二極化に歯止めをかける」ために不可欠だと主張していることは何か。',
            options: [
              '個人の意欲任せにせず、企業が勤務時間内の学習機会を制度として保障すること',
              '定型的な事務作業をすべて手作業に戻して雇用を守ること',
              '労働者自身が自費で夜間の専門学校に通い続けること',
              '対人サービス職の賃金を法律で一律に引き下げること',
            ],
            answer: '個人の意欲任せにせず、企業が勤務時間内の学習機会を制度として保障すること',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'In N1 essays, what does 「〜にのみ還元してはならない」 mean?',
        audioText: '還元してはならない',
        options: [
          { label: 'Must not reduce a complex issue solely to one simple factor', isCorrect: true },
          { label: 'Must return all profits to shareholders immediately', isCorrect: false },
          { label: 'Must repeat the same experiment twice', isCorrect: false },
          { label: 'Must summarize the essay in one word', isCorrect: false },
        ],
        gentleTip: 'AをBにのみ還元する = reduce A exclusively to B (a classic N1 academic critique).',
      },
    ],
  },
  {
    id: 'v6_n1_reading_cognition_law',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 374,
    title: 'N1 Reading Stamina II: Cognitive Bias, AI Liability & Dual Texts',
    subtitle: 'Tackle N1 cognitive science, legal responsibility, and a third comparative & info-retrieval set.',
    tag: 'Reading',
    pages: [
      {
        kind: 'reading',
        heading: '長文読解 3 · Information Overload & Confirmation Bias',
        title: '情報の海と「確証バイアス」の罠',
        paragraphs: [
          {
            japanese: '私たちは膨大な情報にアクセスできるようになったことで、以前よりも客観的で合理的な判断が下せると錯覚しがちである。ところが実際には、情報量が増えるほど、人は無意識のうちに自分の既存の信念を裏付ける情報ばかりを拾い集め、反証となるデータを軽視する「確証バイアス」を強めるきらいがある。',
            romaji: '',
            english: 'Having gained access to vast amounts of information, we tend to delude ourselves into thinking we can make more objective, rational judgments than before. In reality, however, the more information increases, the more people tend to unconsciously cherry-pick only information that backs their existing beliefs and dismiss disconfirming data—a "confirmation bias."',
          },
          {
            japanese: 'アルゴリズムが個人の嗜好に合わせて記事を最適化する現代においては、異なる視点に触れる機会そのものが構造的に遮断されやすい。客観性を保つためには、情報の収集量競うのではなく、あえて自分の仮説を揺さぶる反対意見に身をさらす意識的な訓練が求められるのである。',
            romaji: '',
            english: 'In an era where algorithms tailor articles to individual preferences, opportunities to encounter differing perspectives are structurally cut off. To maintain objectivity, rather than competing on volume of information gathered, what is required is deliberate training in exposing oneself to opposing views that shake one’s own hypotheses.',
          },
        ],
        questions: [
          {
            question: '情報量の増加がもたらす逆説的な結果として、筆者が述べていることはどれか。',
            options: [
              '客観的になるどころか、自説に都合のよい情報ばかりを選ぶ傾向が強まること',
              'アルゴリズムが反対意見ばかりを強制的に表示するようになること',
              '誰もが合理的な判断を下せるようになり、議論が不要になること',
              '情報の収集量が減り、知識がまったく更新されなくなること',
            ],
            answer: '客観的になるどころか、自説に都合のよい情報ばかりを選ぶ傾向が強まること',
          },
        ],
      },
      {
        kind: 'comparative_reading',
        heading: '統合理解 4 · Autonomous AI & Legal Responsibility',
        titleA: '文章 A（法学者の見解）',
        textA:
          '自律型AIが医療診断や自動運転で損害を生じさせた場合、AI自体に法人格や支払い能力がない以上、最終的な法的責任は設計・提供した開発企業、または運用を委ねた事業者が負うべきである。責任の所在を曖昧にすれば、被害者救済が滞り、技術への社会的信頼も損なわれかねない。',
        titleB: '文章 B（工学研究者の見解）',
        textB:
          '深層学習を用いたAIの判断過程は開発者にとっても完全に予測可能ではなく、運用後の環境データによって挙動が変化する。あらゆる事故の責任を一方的に開発企業へ負わせれば、萎縮効果によって革新的な技術開発が停滞する恐れがある。保険制度や利用者の確認義務を組み合わせた共同分担の枠組みが現実的だ。',
        questions: [
          {
            question: 'AIによる事故の責任配分について、AとBの立場の違いはどれか。',
            options: [
              'Aは被害者救済と信頼維持のため開発・運用企業の明確な責任を主張し、Bは技術萎縮を防ぐため保険や利用者を含めた共同分担を提案している',
              'AはAI自身に賠償金を支払わせるべきだと言い、Bは開発企業が全責任を負うべきだと言っている',
              'AもBも、自律型AIの社会実装を全面的に禁止すべきだと一致している',
              'Aは技術革新の停滞を懸念し、Bは被害者救済のみを最優先している',
            ],
            answer: 'Aは被害者救済と信頼維持のため開発・運用企業の明確な責任を主張し、Bは技術萎縮を防ぐため保険や利用者を含めた共同分担を提案している',
            explanation: 'A prioritizes clear corporate liability for victim relief and trust; B proposes shared responsibility (insurance + user duty) to avoid chilling innovation.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'In Text B above, what does 「萎縮効果」 mean?',
        audioText: '萎縮効果',
        options: [
          { label: 'Chilling effect (fear of liability discouraging innovation)', isCorrect: true },
          { label: 'Data compression efficiency', isCorrect: false },
          { label: 'Population aging', isCorrect: false },
          { label: 'Immediate legal immunity', isCorrect: false },
        ],
        gentleTip: '萎縮 (いしゅく) = shrinking back in fear / hesitating.',
      },
    ],
  },
  {
    id: 'v6_n1_reading_long_stamina_3',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 375,
    title: 'N1 Reading Stamina III: Full-Length Critical Essays (長文・主張理解)',
    subtitle: 'Master 800+ character N1 passages with underlined-phrase inference (傍線部), structural pivots, and author thesis synthesis.',
    tag: 'Reading',
    pages: [
      {
        kind: 'reading',
        heading: '長文読解 5 · Translation & the Unspoken Between the Lines',
        title: '翻訳の不可能性と「言外の意味」',
        paragraphs: [
          {
            japanese:
              '異なる言語の間で文章を置き換える際、辞書的な意味を忠実にたどるだけでは、どうしてもこぼれ落ちてしまう領域が存在する。ある単語が背負っている歴史的な記憶や、特定の文脈でしか立ち現れない微妙な語気、さらにはあえて語られない「沈黙」の重みといったものは、別の言語体系へ移し替えた途端に輪郭を失いがちである。',
            romaji: '',
            english:
              'When transferring text between different languages, there is an area that inevitably slips away if one merely traces dictionary meanings faithfully. The historical memory carried by a word, subtle nuances of tone that emerge only in specific contexts, and even the weight of deliberate "silence" tend to lose their contours the moment they are moved into another linguistic system.',
          },
          {
            japanese:
              'かつて翻訳は、原文の意味を一対一で置換する「透明な変換作業」にすぎないと見なされるきらいがあった。しかし、言語は単なる記号の集合ではなく、その社会が世界をどのように切り取り、意味づけてきたかという認識の枠組みそのものである。したがって、原文の表現を逐語的に写し取ろうとすればするほど、かえって受け手には不自然で空疎な響きしか届かないという逆説が生じる。',
            romaji: '',
            english:
              'In the past, translation tended to be viewed merely as a "transparent conversion task" replacing source meanings one-to-one. Yet language is not a mere collection of symbols; it is the very framework of cognition through which a society carves up and gives meaning to the world. Consequently, a paradox arises: the more literally one tries to copy the source expressions word for word, the more unnatural and hollow the result sounds to the recipient.',
          },
          {
            japanese:
              '優れた翻訳者が行っているのは、原文の表層をなぞることではない。むしろ、元の言葉が読者の内面に引き起こしたであろう揺らぎや余韻をいったん解体し、受け手の言語文化の中で同等の「体験」として再構築する作業にほかならない。原文への真の忠実さとは、字面への固執を捨てて文脈の奥行きを再創造する大胆さの中にこそ宿るのである。',
            romaji: '',
            english:
              'What a skilled translator does is not trace the surface of the original text. Rather, it is nothing other than dismantling the emotional ripple and resonance that the original words would have evoked within a reader, and reconstructing them as an equivalent "experience" within the target language’s culture. True fidelity to the source text resides precisely in the boldness to abandon clinging to surface wording and recreate the depth of context.',
          },
        ],
        questions: [
          {
            question: '第2段落で筆者が述べている「逆説」とはどのようなことか。',
            options: [
              '原文の言葉を一つ一つ忠実に直訳しようとするほど、本来の自然な響きや意味合いから遠ざかってしまうこと',
              '辞書を使わずに感覚だけで翻訳すると、原文よりも優れた作品が完成すること',
              '翻訳作業を機械化すればするほど、人間が翻訳を学ぶ必要がなくなること',
              '異なる言語体系には共通の認識枠組みが存在するため、翻訳自体が不要になること',
            ],
            answer: '原文の言葉を一つ一つ忠実に直訳しようとするほど、本来の自然な響きや意味合いから遠ざかってしまうこと',
          },
          {
            question: '筆者が考える「優れた翻訳者」の役割として最も適切なものはどれか。',
            options: [
              '原文が読者に与えた余韻や体験を捉え直し、受け手の文化の中で同等の体験として再構成すること',
              '原文の語順や単語数を一語も変えずに、透明な変換作業を徹底すること',
              '翻訳先で理解しにくい歴史的背景や沈黙の表現をすべて削除すること',
              '辞書的な定義のみを優先し、原文の微妙な語気には踏み込まないこと',
            ],
            answer: '原文が読者に与えた余韻や体験を捉え直し、受け手の文化の中で同等の体験として再構成すること',
          },
          {
            question: '最終文の「原文への真の忠実さ」について、筆者の主張と合致するものはどれか。',
            options: [
              '表面的な字面にこだわらず、文脈の奥行きを別言語で大胆に再創造することこそが忠実さである',
              'どのような文章であっても、字面をそのまま写し取ることが最も誠実な態度である',
              '原文の意味が失われるため、翻訳においては創作的な再構築は一切避けるべきである',
              '受け手の文化に合わせるあまり、原文の体験を完全に別物に作り変えても構わない',
            ],
            answer: '表面的な字面にこだわらず、文脈の奥行きを別言語で大胆に再創造することこそが忠実さである',
          },
        ],
      },
      {
        kind: 'reading',
        heading: '長文読解 6 · Public Space: Control vs. Tolerance',
        title: '公共空間における「管理」と「余白」のバランス',
        paragraphs: [
          {
            japanese:
              '近年、都市の公園や駅前広場などの公共空間において、安全確保や景観維持の名のもとに細かな禁止事項が増え続けている。ボール遊びの禁止、ベンチの仕切り板の設置、長時間の滞在を制限する張り紙など、いずれもトラブルを未然に防ぐという善意や合理性から生まれた措置であることは確かだ。',
            romaji: '',
            english:
              'In recent years, in public spaces such as urban parks and station plazas, detailed prohibitions have steadily increased in the name of safety and preserving scenery. Bans on ball games, dividers installed on benches, and notices restricting prolonged stays—all certainly arose from good intentions and rationality aimed at preventing trouble in advance.',
          },
          {
            japanese:
              'しかし、あらゆるリスクをあらかじめ排除しようとする過剰な管理は、公共空間から「偶然の出会い」や「多様な人々の共存」という本来の魅力を奪いかねない。誰にとっても不快感のない無菌状態の空間は、一見すると快適で秩序立っているように見えるが、実際には特定の利用形態だけを許容し、そこから外れる人々を静かに排除する装置として機能してしまう。',
            romaji: '',
            english:
              'However, excessive management that tries to eliminate every risk in advance risks stripping public spaces of their original charm: "chance encounters" and "coexistence among diverse people." A sterile space free of discomfort for anyone may look comfortable and orderly at first glance, yet in reality it functions as an apparatus that permits only specific modes of use and quietly excludes anyone who falls outside them.',
          },
          {
            japanese:
              '本来、公共性とは、価値観や行動様式の異なる他者同士が、多少の不便や摩擦を引き受けながら同じ場を共有する中で育まれるものではないだろうか。管理によって摩擦をゼロにするのではなく、少々の逸脱や曖昧さを受け入れる「寛容な余白」を残すことこそが、成熟した都市の条件と言えるだろう。',
            romaji: '',
            english:
              'Originally, is publicness not cultivated when people with differing values and behaviors share the same place while accepting a degree of inconvenience and friction? Rather than reducing friction to zero through management, leaving a "tolerant margin" that accepts minor deviations and ambiguity is surely the condition of a mature city.',
          },
        ],
        questions: [
          {
            question: '第2段落で筆者が「無菌状態の空間」を問題視している理由は何か。',
            options: [
              '快適に見えても、想定された使い方から外れる人々を実質的に排除し、多様性を損なうから',
              '清掃や維持管理にかかる行政コストが従来よりも大幅に膨らむから',
              '利用者がまったく訪れなくなり、公園や広場が閉鎖に追い込まれるから',
              '安全確保や景観維持の基準が曖昧になり、かえって事故が増えるから',
            ],
            answer: '快適に見えても、想定された使い方から外れる人々を実質的に排除し、多様性を損なうから',
          },
          {
            question: '筆者が考える「成熟した都市の条件」として最も適切なものはどれか。',
            options: [
              'すべての摩擦を規則で消すのではなく、多様な他者が共存できる寛容な余白を保つこと',
              'トラブルを完全に防ぐため、公共空間の利用ルールをさらに細かく明文化すること',
              '公園や広場を特定の利用者専用の施設に切り替え、秩序を徹底すること',
              '公共空間の管理を完全に放棄し、規則を一切設けないこと',
            ],
            answer: 'すべての摩擦を規則で消すのではなく、多様な他者が共存できる寛容な余白を保つこと',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'In N1 long-form essays, what does 「〜にすぎない」 followed by 「しかし〜ではないだろうか」 usually signal?',
        audioText: 'にすぎない',
        options: [
          { label: 'A conventional view that the author is about to refute with their core thesis', isCorrect: true },
          { label: 'The author’s final conclusion', isCorrect: false },
          { label: 'An irrelevant statistical footnote', isCorrect: false },
          { label: 'Full agreement with the status quo', isCorrect: false },
        ],
        gentleTip: '「〜にすぎない」(is merely ~) sets up the strawman/old view; the sentence after しかし/むしろ is the author’s real claim.',
      },
    ],
  },
  {
    id: 'v6_n1_reading_comparative_info_3',
    partNumber: PART_NUMBER,
    partTitle: PART_TITLE,
    chapterNumber: 376,
    title: 'N1 Comparative & Info Retrieval III: Bioethics, Museums & Subsidy Rules',
    subtitle: 'High-density N1 統合理解 (dual-text synthesis) and 情報検索 (multi-constraint fine-print tables).',
    tag: 'Reading',
    pages: [
      {
        kind: 'comparative_reading',
        heading: '統合理解 5 · Public Museum Pricing & Cultural Access',
        titleA: '文章 A（文化経済学者の視点）',
        textA:
          '公立美術館の常設展は、市民の税金で維持されている以上、原則として無料または極めて低額に抑え、経済状況にかかわらず誰もが芸術に触れられる機会を保障すべきだ。一方で、海外からの借用費や保険料がかさむ特別展については、受益者負担の観点から適正な観覧料を設定し、その収益を作品の保存修復や教育普及に還元する二層構造が合理的である。',
        titleB: '文章 B（美術館館長の視点）',
        textB:
          '一律の無料化は理念として美しいが、来館者数の増加に伴う警備費や空調維持費の増大を招き、結果として企画の質を圧迫しかねない。むしろ常設展にも一定の入館料を設定したうえで、学生や低所得世帯向けの減免制度、あるいは特定の無料開放日を設ける方が、施設としての持続可能性と文化的公平性を両立できるのではないか。',
        questions: [
          {
            question: '常設展の料金設定について、AとBの立場はどのように異なっているか。',
            options: [
              'Aは機会保障のため原則無料または低額にすべきだとし、Bは維持費確保のため一定の入館料を設けた上で減免制度などで公平性を保つべきだとしている',
              'Aは特別展も含めて全面無料化を主張し、Bは特別展のみを高額にすべきだと主張している',
              'AもBも、常設展の入館料を大幅に引き上げて収益を最大化すべきだと一致している',
              'Aは減免制度に反対し、Bは税金による維持を完全に廃止すべきだと述べている',
            ],
            answer: 'Aは機会保障のため原則無料または低額にすべきだとし、Bは維持費確保のため一定の入館料を設けた上で減免制度などで公平性を保つべきだとしている',
            explanation: 'A proposes free/low-cost permanent exhibits + paid special exhibits; B prefers charging for permanent exhibits with targeted exemptions/free days.',
          },
          {
            question: 'AとBの両者が共通して重視している前提はどれか。',
            options: [
              '施設の維持・運営と、経済状況に左右されない文化的アクセスとの両立が必要であること',
              '来館者数を増やすことだけを目的に、警備や空調の基準を下げるべきであること',
              '海外からの特別展の誘致は今後すべて中止すべきであること',
              '美術館の入館料は民間企業とまったく同じ市場原理のみで決めるべきであること',
            ],
            answer: '施設の維持・運営と、経済状況に左右されない文化的アクセスとの両立が必要であること',
            explanation: 'Both explicitly balance financial sustainability (保存修復/維持費) with equitable access (機会保障/文化的公平性).',
          },
        ],
      },
      {
        kind: 'info_retrieval',
        heading: '情報検索 3 · Municipal Eco-Renovation Subsidy Guidelines',
        noticeTitle: 'みどり市 住宅省エネ改修補助金 交付要綱（令和9年度）',
        noticeIntro: '市内住宅の断熱改修・高効率設備導入に対し、工事費の一部を補助します。申請前に必ず要件をご確認ください。',
        tableRows: [
          { label: '① 窓の断熱改修', details: '補助率 1/3（上限 20万円）', note: '居室すべての窓が対象の場合のみ上限 30万円' },
          { label: '② 高効率給湯器設置', details: '一律 8万円', note: '①との同時申請で 10万円に加算' },
          { label: '③ 太陽光パネル設置', details: '1kWあたり 5万円（上限 25万円）', note: '蓄電池の併設が必須' },
        ],
        conditions: [
          '※1 対象住宅：申請者が所有し、現に居住している市内の戸建てまたは分譲マンション（賃貸物件は対象外）。',
          '※2 施工業者：市内に本店または支店を有する登録事業者が施工すること（個人によるDIYや市外業者のみは対象外）。',
          '※3 申請時期：必ず「工事着工前」に申請し、交付決定通知を受けた後に着工すること（着工後の事後申請は一切不可）。',
          '※4 国の同種補助金との併用は可。ただし、国と市の補助合計額が総工事費の 2/3 を超える場合は市の補助額を減額する。',
        ],
        questions: [
          {
            question: '市内の持ち家（戸建て）に住む佐藤さんが、市の登録業者に依頼して「居室すべての窓の断熱改修（工事費90万円）」と「高効率給湯器」を同時に行う予定である。着工前に申請する場合、市の補助上限額は合計いくらか（国の補助金は使わないものとする）。',
            options: [
              '40万円（窓30万円＋給湯器10万円）',
              '28万円（窓20万円＋給湯器8万円）',
              '38万円（窓30万円＋給湯器8万円）',
              '申請できない（市外業者ではないが、給湯器との併用不可）',
            ],
            answer: '40万円（窓30万円＋給湯器10万円）',
            explanation: 'All living-room windows raises ① cap to 30万円 (90万 × 1/3 = 30万円), and simultaneous application with ① raises ② to 10万円. Total = 40万円.',
          },
          {
            question: '次のうち、この補助金の対象となるケースはどれか。',
            options: [
              '分譲マンションの所有者が、市内登録業者と契約し、着工前に申請して交付決定後に窓改修を行う',
              '市内の賃貸アパートの入居者が、大家の許可を得て窓改修を申請する',
              '持ち家の所有者が、工事完了後に領収書を添えて事後申請する',
              '持ち家の所有者が、市外の格安業者に依頼して太陽光パネルのみを設置する',
            ],
            answer: '分譲マンションの所有者が、市内登録業者と契約し、着工前に申請して交付決定後に窓改修を行う',
            explanation: 'Only option 1 satisfies ※1 (owner-occupied), ※2 (registered local contractor), and ※3 (pre-construction approval).',
          },
        ],
      },
    ],
    quickCheck: [
      {
        prompt: 'In N1 情報検索, why do many test-takers miss questions like the Sato renovation example?',
        audioText: '上限',
        options: [
          { label: 'They read the main column (20万 / 8万) and miss the "note" column upgrades (30万 / 10万)', isCorrect: true },
          { label: 'They forget how to convert yen to dollars', isCorrect: false },
          { label: 'They read the ※ footnotes too carefully', isCorrect: false },
          { label: 'They always pick the smallest number', isCorrect: false },
        ],
        gentleTip: 'Check BOTH the right-hand note column and the ※ footnotes for conditional upgrades or disqualifications.',
      },
    ],
  },
];
