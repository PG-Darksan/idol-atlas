/* ==========================================================================
   アイドルグループ完全図鑑（IDOL GROUP ATLAS）— 構造化アーカイブデータ
   収録範囲：1970年代〜2026年12月時点（公開資料に基づく整理）
   ========================================================================== */

window.IDOL_ATLAS_DATA = (function () {
  "use strict";

  const CATEGORY_META = {
    all: { label: "すべて", short: "ALL" },
    legend: { label: "昭和・平成レジェンド", short: "レジェンド" },
    "major-girl": { label: "ハロプロ・AKB・坂道・指原系", short: "王道・坂道系" },
    "live-kawaii": { label: "ライブ・サブカル・KAWAII LAB.", short: "ライブ・KAWAII" },
    "jp-boys": { label: "日本ボーイズ・ダンス＆ボーカル", short: "日本ボーイズ" },
    "kpop-global": { label: "K-POP＆日韓グローバル", short: "K-POP・グローバル" }
  };

  const AXIS_LABELS = {
    performance: "ダンス・構成力",
    liveEnergy: "ライブ熱量・一体感",
    vocal: "歌唱・音楽性",
    viralSns: "SNS拡散・話題性",
    variety: "バラエティ・親近感"
  };

  /* ------------------------------------------------------------------------
     1. Historical Eras (7 Eras: 1970s – 2026)
     ------------------------------------------------------------------------ */
  const ERAS = [
    {
      id: "era-1970s",
      tabLabel: "1970s 黎明期",
      years: "1970 – 1979",
      title: "昭和グループアイドル黎明期 — テレビ歌謡と振付の魔法",
      summary:
        "カラー放送の普及と歌謡番組の黄金期に、キャンディーズの3声コーラスと親衛隊コール、ピンク・レディーの振付が「日本のグループアイドル」の原型を築いた10年",
      highlights: [
        "キャンディーズが「親衛隊」や紙テープ、コール文化などライブ応援の原風景を創出",
        "ピンク・レディーが『ペッパー警部』『UFO』で子どもから大人まで踊れる振付文化を全国に浸透",
        "1978年のキャンディーズ後楽園球場解散コンサートは、アイドル史における伝説的スタジアム公演に"
      ],
      keyGroupIds: ["candies", "pink-lady"],
      mediaShift: "主力メディア：テレビ歌謡番組・7インチEPアナログ盤・週刊アイドル誌"
    },
    {
      id: "era-1980s",
      tabLabel: "1980s 黄金期",
      years: "1980 – 1989",
      title: "おニャン子クラブと男性アイドル黄金期 — 「素人感」と多人数制の誕生",
      summary:
        "1985年に『夕やけニャンニャン』からおニャン子クラブが登場。秋元康が手掛けた「等身大の女子高生・会員番号・卒業システム」が後のグループ文化に決定的な影響を与えた。男性側では光GENJIがローラースケートで社会現象に",
      highlights: [
        "おニャン子クラブが「会員番号・ユニット派生・卒業」という現代アイドル運営モデルの礎を構築",
        "光GENJIが『ガラスの十代』『パラダイス銀河』で1988年の音楽チャートを席巻",
        "少年隊・シブがき隊・Winkなど、ダンス演出やビジュアルコンセプトの多様化が進行"
      ],
      keyGroupIds: ["onyanko", "hikaru-genji"],
      mediaShift: "主力メディア：帯バラエティ番組・カセットテープから8cm CDシングルへの移行"
    },
    {
      id: "era-1990s",
      tabLabel: "1990s–2004 革新期",
      years: "1990 – 2004",
      title: "国民的グループと「成長を見守る」物語 — バラエティ進出とダンス革命",
      summary:
        "「アイドル冬の時代」を打ち破ったのは、コントや司会へ進出したSMAP、歌とダンスのSPEED、オーディション番組『ASAYAN』発のモーニング娘。。1999年に嵐がデビューし、広島ではPerfumeが結成された",
      highlights: [
        "SMAPが『SMAP×SMAP』などで「歌って踊れて笑いも取れる」国民的マルチタレント像を確立",
        "モーニング娘。が『LOVEマシーン』で社会現象を起こし、増員・卒業を繰り返す継続型グループを定着",
        "SPEEDが沖縄アクターズスクール仕込みの本格ダンス＆ボーカルでミリオンを連発"
      ],
      keyGroupIds: ["smap", "speed", "morning-musume", "arashi", "perfume"],
      mediaShift: "主力メディア：CDミリオン全盛・オーディション番組・バラエティ冠番組"
    },
    {
      id: "era-2005",
      tabLabel: "2005–2015 戦国時代",
      years: "2005 – 2015",
      title: "アイドル戦国時代 — 「会いに行ける」劇場モデルとライブ現場の爆発",
      summary:
        "2005年12月のAKB48劇場オープンが転機。握手会・選抜総選挙という参加型システムが巨大な経済圏を生み、ももいろクローバーZ、でんぱ組.inc、BABYMETALらがライブ表現やサブカル・メタル融合でシーンを拡張。2010年代初頭は「アイドル戦国時代」と呼ばれた",
      highlights: [
        "AKB48が『ヘビーローテーション』『恋するフォーチュンクッキー』でミリオン連発＆選抜総選挙を国民的行事に",
        "ももいろクローバーZが全力ライブと国立競技場公演で「現場重視」の熱狂を切り拓く",
        "Perfumeのテクノポップ、BABYMETALの海外フェス席巻、東方神起の日本ドーム成功など越境が加速"
      ],
      keyGroupIds: ["akb48", "momoclo", "dempagumi", "babymetal", "tvxq", "nogizaka46"],
      mediaShift: "主力メディア：専用劇場・握手会／特典会・ニコニコ動画・初期YouTube"
    },
    {
      id: "era-2016",
      tabLabel: "2016–2020 坂道＆世界化",
      years: "2016 – 2020",
      title: "坂道シリーズの隆盛・オルタナ現場・K-POP世界的ブレイク",
      summary:
        "乃木坂46が日本レコード大賞を連覇し、欅坂46（現・櫻坂46）・日向坂46と並ぶ「坂道シリーズ」が女性アイドルの中心に。ライブ界隈ではBiSHや指原莉乃プロデュースの=LOVEが台頭。BTS・BLACKPINK・TWICEが米ビルボードや日本ドームを制し、K-POPが世界標準のポップ文化になった",
      highlights: [
        "乃木坂46が『インフルエンサー』『シンクロニシティ』で洗練された品格とファッション誌モデル路線を確立",
        "BiSHが「楽器を持たないパンクバンド」としてロックフェスとアイドル現場の垣根を破壊",
        "BTS・BLACKPINK・TWICE・SEVENTEENがグローバルチャートとSNS連動型ファンダムを刷新"
      ],
      keyGroupIds: ["nogizaka46", "sakurazaka46", "hinatazaka46", "equal-love", "bish", "bts", "twice", "blackpink", "seventeen"],
      mediaShift: "主力メディア：ストリーミング普及・YouTube公式MV世界同時公開・SNSファンダム"
    },
    {
      id: "era-2021",
      tabLabel: "2021–2023 多極化",
      years: "2021 – 2023",
      title: "ボーイズグループ戦国時代とK-POP第4世代の躍進",
      summary:
        "Snow Man・SixTONES・なにわ男子が日本のCD・ドーム市場を牽引し、JO1・BE:FIRST・NiziUなどオーディション番組発グループが急拡大。K-POPではNewJeans、IVE、LE SSERAFIM、aespa、Stray Kidsらが世界同時ヒットを生み、日韓の水準と音楽性が融合した",
      highlights: [
        "Snow Man・SixTONESの同時デビュー（2020）から日本の男性グループ市場が多様な事務所群雄割拠へ",
        "『PRODUCE 101 JAPAN』『THE FIRST』『Nizi Project』など配信オーディションが新スターを連続輩出",
        "NewJeans・IVE・LE SSERAFIM・aespaが「Y2K」「自己肯定感」「メタバース」など鮮明なコンセプトで世界を席巻"
      ],
      keyGroupIds: ["snowman", "sixtones", "naniwa-danshi", "jo1", "befirst", "niziu", "stray-kids", "ive", "le-sserafim", "aespa", "newjeans"],
      mediaShift: "主力メディア：TikTokショート動画・YouTubeオーディション配信・サブスクチャート"
    },
    {
      id: "era-2024",
      tabLabel: "2024–2026 令和新時代",
      years: "2024 – 2026",
      title: "「NEW KAWAII」SNSバズと次世代グローバル・伝説の節目",
      summary:
        "FRUITS ZIPPERやCUTIE STREET（KAWAII LAB.）、超ときめき♡宣伝部、iLiFE!らが自己肯定感とTikTokダンスで「NEW KAWAII」ブームを起こし、HANA（No No Girls発）やME:I、Number_i、新体制timeleszも台頭。2025〜2026年にはでんぱ組.incの完結、Perfumeのコールドスリープ、嵐のラストツアー終了、BTS完全体カムバックという節目も重なった",
      highlights: [
        "KAWAII LAB.（FRUITS ZIPPER・CUTIE STREET等）と超ときめき♡宣伝部がSNS発の自己肯定ポップで全世代へ波及",
        "BMSG×ちゃんみな発のHANA（2025）、ME:I（2024）、Number_i（2024）、timeleszオーディション新体制（2025）が旋風",
        "2026年：BTSが約3年9か月ぶりに完全体でカムバック、嵐が5月31日のラストツアーで活動終了、Perfumeがコールドスリープ期へ"
      ],
      keyGroupIds: ["fruits-zipper", "cutie-street", "tokisen", "ilife", "hana", "mei", "number-i", "timelesz", "atarashii-gakko"],
      mediaShift: "主力メディア：TikTok／Reels音源拡散・ファン制作の切り抜き動画・Netflix／YouTube世界配信"
    }
  ];

  /* ------------------------------------------------------------------------
     2. Curated Idol Groups Catalog (45 Groups)
     ------------------------------------------------------------------------ */
  const GROUPS = [
    // --- A. 昭和・平成レジェンド (8) ---
    {
      id: "candies",
      name: "キャンディーズ",
      ruby: "きゃんでぃーず",
      enName: "Candies",
      monogram: "CND",
      color: "#c73859",
      category: "legend",
      era: "1970s",
      origin: "日本",
      gender: "女性",
      debutYear: 1973,
      status: "解散",
      agency: "渡辺プロダクション",
      fanName: "親衛隊（ファン総称）",
      concept: "美しい3声コーラスと親しみやすさで日本のグループアイドルの礎を築いた3人組",
      summary: "ラン・スー・ミキの3人。高いコーラスワークとコント対応力で1970年代を席巻。現代に続くライブ応援文化の原点",
      story:
        "1973年に『あなたに夢中』でデビュー。『年下の男の子』でブレイクし、『春一番』『微笑がえし』などを送り出した。1977年に「普通の女の子に戻りたい」と解散を発表し、1978年4月の後楽園球場ファイナルカーニバルには約5万5千人が集結。親衛隊による統率されたコールや紙テープは、現在のライブアイドル現場の源流となっている。",
      signatures: ["年下の男の子", "春一番", "やさしい悪魔", "微笑がえし"],
      milestones: ["1973年『あなたに夢中』デビュー", "1975年『年下の男の子』大ヒット", "1978年 後楽園球場で解散コンサート"],
      styleProfile: { performance: 3, liveEnergy: 5, vocal: 5, viralSns: 2, variety: 5 },
      youtubeQuery: "キャンディーズ 公式 音楽"
    },
    {
      id: "pink-lady",
      name: "ピンク・レディー",
      ruby: "ぴんくれでぃー",
      enName: "Pink Lady",
      monogram: "PKL",
      color: "#d94b7a",
      category: "legend",
      era: "1970s",
      origin: "日本",
      gender: "女性",
      debutYear: 1976,
      status: "活動終了",
      agency: "T&Cミュージック（当時）",
      fanName: "—",
      concept: "シンクロ振付とキャッチーな楽曲で日本中を踊らせた伝説のデュオ",
      summary: "ミーとケイの2人組。阿久悠×都倉俊一の楽曲と土居甫の振付で、シングル9曲連続オリコン1位を達成",
      story:
        "1976年『ペッパー警部』でデビューし、『S・O・S』『ウォンテッド』『UFO』『サウスポー』とミリオンセラーを連発。子どもがテレビの前で一斉に踊る光景は昭和最大の社会現象のひとつとなった。1979年には全米進出を果たし、『Kiss In The Dark』がビルボードHot100入りするなど、日本のアイドル海外挑戦の先駆けでもある。",
      signatures: ["ペッパー警部", "UFO", "サウスポー", "モンスター"],
      milestones: ["1976年 デビュー", "1978年『UFO』で日本レコード大賞受賞", "1979年 全米デビュー＆ビルボードTOP40入り"],
      styleProfile: { performance: 5, liveEnergy: 4, vocal: 4, viralSns: 3, variety: 4 },
      youtubeQuery: "ピンク・レディー 公式 UFO"
    },
    {
      id: "onyanko",
      name: "おニャン子クラブ",
      ruby: "おにゃんこくらぶ",
      enName: "Onyanko Club",
      monogram: "ONY",
      color: "#cc6b2c",
      category: "legend",
      era: "1980s",
      origin: "日本",
      gender: "女性",
      debutYear: 1985,
      status: "解散",
      agency: "フジテレビ系プロジェクト",
      fanName: "—",
      concept: "会員番号・卒業・派生ユニットという現代アイドル運営システムの設計図を描いた集団",
      summary: "夕方の生放送『夕やけニャンニャン』から誕生。プロ志向のアイドル像を覆し、身近な女子高生が成長する魅力を示した",
      story:
        "1985年『セーラー服を脱がさないで』でデビュー。メンバーごとの会員番号、ソロデビューや派生ユニット（うしろゆびさされ組など）、「卒業」というシステムを確立した。作詞・企画を担った秋元康のノウハウは、20年後のAKB48や坂道シリーズへ直結している。",
      signatures: ["セーラー服を脱がさないで", "じゃあね", "およしになってねTEACHER"],
      milestones: ["1985年『夕やけニャンニャン』から誕生", "1986年 週間オリコン1位を年間で独占級に獲得", "1987年 解散コンサート"],
      styleProfile: { performance: 2, liveEnergy: 4, vocal: 2, viralSns: 3, variety: 5 },
      youtubeQuery: "おニャン子クラブ セーラー服を脱がさないで"
    },
    {
      id: "hikaru-genji",
      name: "光GENJI",
      ruby: "ひかるげんじ",
      enName: "Hikaru GENJI",
      monogram: "HGN",
      color: "#2b6cb0",
      category: "legend",
      era: "1980s",
      origin: "日本",
      gender: "男性",
      debutYear: 1987,
      status: "解散",
      agency: "ジャニーズ事務所（当時）",
      fanName: "—",
      concept: "ローラースケートとアクロバットで昭和末期〜平成初頭を席巻した7人組",
      summary: "「光」2名と「GENJI」5名の合体グループ。1988年の年間シングルランキング1〜3位を独占した",
      story:
        "1987年『STAR LIGHT』でデビュー。CHAGE and ASKA提供の『ガラスの十代』『パラダイス銀河』を、ローラースケートで滑走しながら歌う演出で社会現象に。1988年に日本レコード大賞を受賞し、男性グループアイドルの演出を飛躍的に高めた。",
      signatures: ["ガラスの十代", "パラダイス銀河", "STAR LIGHT", "勇気100%"],
      milestones: ["1987年 デビュー", "1988年『パラダイス銀河』で日本レコード大賞", "1993年『勇気100%』が国民的アニメ定番曲に"],
      styleProfile: { performance: 5, liveEnergy: 5, vocal: 3, viralSns: 2, variety: 4 },
      youtubeQuery: "光GENJI パラダイス銀河"
    },
    {
      id: "smap",
      name: "SMAP",
      ruby: "すまっぷ",
      enName: "SMAP",
      monogram: "SMP",
      color: "#2c5282",
      category: "legend",
      era: "1990s",
      origin: "日本",
      gender: "男性",
      debutYear: 1991,
      status: "解散",
      agency: "ジャニーズ事務所（当時）",
      fanName: "スマヲタ / ファン",
      concept: "音楽・ドラマ・バラエティ・報道を横断し、「国民的アイドル」の定義を塗り替えた存在",
      summary: "歌番組激減の時代にコントや料理番組へ挑んで逆転。『世界に一つだけの花』はトリプルミリオンを達成",
      story:
        "1991年『Can't Stop!! -LOVING-』でCDデビュー。当初は苦戦したが、『夢がMORI MORI』や『SMAP×SMAP』でメンバーの個性が開花し、老若男女に愛される国民的グループへ。『夜空ノムコウ』『らいおんハート』『世界に一つだけの花』などを残し、2016年末に25年の歴史を閉じた。",
      signatures: ["世界に一つだけの花", "夜空ノムコウ", "青いイナズマ", "SHAKE"],
      milestones: ["1991年 CDデビュー", "1996年『SMAP×SMAP』放送開始", "2003年『世界に一つだけの花』発売・累計300万枚超"],
      styleProfile: { performance: 4, liveEnergy: 5, vocal: 4, viralSns: 3, variety: 5 },
      youtubeQuery: "SMAP 世界に一つだけの花"
    },
    {
      id: "speed",
      name: "SPEED",
      ruby: "すぴーど",
      enName: "SPEED",
      monogram: "SPD",
      color: "#b8324a",
      category: "legend",
      era: "1990s",
      origin: "日本",
      gender: "女性",
      debutYear: 1996,
      status: "活動休止",
      agency: "ライジングプロダクション",
      fanName: "—",
      concept: "小中学生メンバーの歌唱力とキレのあるダンスで90年代後半を席巻",
      summary: "沖縄アクターズスクール出身の4人組。伊秩弘将プロデュース楽曲で、デビューから3年余りで累計2,000万枚規模を記録",
      story:
        "1996年『Body & Soul』でデビュー。『STEADY』『White Love』『my graduation』などミリオンヒットを連発し、「可愛いアイドル」像を一新する本格ダンス＆ボーカル路線を定着させた。現在活躍する多くのガールズグループがルーツに挙げる。",
      signatures: ["White Love", "STEADY", "Body & Soul", "my graduation"],
      milestones: ["1996年『Body & Soul』デビュー", "1997年『White Love』ダブルミリオン級ヒット", "1998年 女性グループ史上最年少クラスでドーム公演"],
      styleProfile: { performance: 5, liveEnergy: 4, vocal: 5, viralSns: 2, variety: 3 },
      youtubeQuery: "SPEED White Love 公式"
    },
    {
      id: "arashi",
      name: "嵐",
      ruby: "あらし",
      enName: "ARASHI",
      monogram: "ARS",
      color: "#1e4e79",
      category: "legend",
      era: "1990s",
      origin: "日本",
      gender: "男性",
      debutYear: 1999,
      status: "活動終了",
      agency: "株式会社嵐 / STARTO系譜",
      fanName: "あらしっく（ファン愛称）",
      concept: "5人の結束と王道ポップで平成・令和の国民的象徴となった5人組",
      summary: "1999年にハワイ沖のクルーズ船でデビュー。国立競技場公演や5大ドームツアーで圧倒的な動員を誇り、2026年春のラストツアーで活動を完結",
      story:
        "『A・RA・SHI』でデビュー後、2000年代後半に『Love so sweet』『One Love』『Happiness』で国民的ブレイク。2020年末に活動休止し、2025年5月に「2026年春のコンサートツアーをもって活動終了」を発表した。2026年3〜5月の5大ドームツアー『ARASHI LIVE TOUR 2026「We are ARASHI」』を完走し、5月31日の東京ドーム公演で26年余の活動を締めくくった。",
      signatures: ["A・RA・SHI", "Love so sweet", "Happiness", "Monster"],
      milestones: ["1999年 ハワイでデビュー会見", "2008〜2013年 国立競技場6年連続単独公演", "2026年5月31日 5大ドームラストツアーで活動終了"],
      styleProfile: { performance: 4, liveEnergy: 5, vocal: 4, viralSns: 4, variety: 5 },
      youtubeQuery: "嵐 ARASHI 公式チャンネル"
    },
    {
      id: "perfume",
      name: "Perfume",
      ruby: "ぱふゅーむ",
      enName: "Perfume",
      monogram: "PRF",
      color: "#b04868",
      category: "legend",
      era: "2005",
      origin: "日本",
      gender: "女性",
      debutYear: 2005,
      status: "活動休止",
      agency: "アミューズ",
      fanName: "P.T.A.（ファンクラブ）",
      concept: "中田ヤスタカのサウンド×MIKIKOの振付×最先端の演出で世界を魅了したテクノポップ・ユニット",
      summary: "広島アクターズスクール出身の3人が、一度もメンバー交代なく25年間活動。2026年より「コールドスリープ（活動休止）」へ",
      story:
        "2000年結成、2005年メジャーデビュー。2007年『ポリリズム』のブレイク以降、プロジェクションマッピングやドローンを取り入れたライブで、コーチェラ出演やワールドツアーを成功させた。結成25周年・メジャーデビュー20周年を完走した2025年末から、進化のための「コールドスリープ（活動休止）」期間に入っている。",
      signatures: ["ポリリズム", "チョコレイト・ディスコ", "レーザービーム", "FLASH"],
      milestones: ["2007年『ポリリズム』でブレイク", "2019年 米コーチェラ・フェスティバル出演", "2026年〜 コールドスリープ（活動休止）期間へ"],
      styleProfile: { performance: 5, liveEnergy: 5, vocal: 4, viralSns: 4, variety: 4 },
      youtubeQuery: "Perfume Official Channel"
    },

    // --- B. ハロプロ・AKB・坂道・指原系 (7) ---
    {
      id: "morning-musume",
      name: "モーニング娘。",
      ruby: "もーにんぐむすめ",
      enName: "Morning Musume.",
      monogram: "MM'",
      color: "#c82850",
      category: "major-girl",
      era: "1990s",
      origin: "日本",
      gender: "女性",
      debutYear: 1998,
      status: "活動中",
      agency: "アップフロント（ハロー！プロジェクト）",
      fanName: "ハロヲタ / ファン",
      concept: "加入と卒業を重ねながら生歌・フォーメーションダンスを磨き続ける名門",
      summary: "『ASAYAN』企画から誕生し、『LOVEマシーン』で社会現象に。2014年以降はグループ名に西暦を冠し、ライブ実力派として継承される",
      story:
        "1997年結成、1998年『モーニングコーヒー』でメジャーデビュー。つんく♂によるファンク・ディスコ・EDMの独自サウンドと、徹底した生歌＆フォーメーションダンスが真骨頂。プラチナ期〜カラフル期を経て、「モーニング娘。'26」へ歴史を更新し続けている。",
      signatures: ["LOVEマシーン", "恋愛レボリューション21", "One・Two・Three", "わがまま 気のまま 愛のジョーク"],
      milestones: ["1998年 メジャーデビュー", "1999年『LOVEマシーン』ミリオン突破", "2014年〜 西暦を冠するグループ名制度を導入"],
      styleProfile: { performance: 5, liveEnergy: 5, vocal: 5, viralSns: 3, variety: 4 },
      youtubeQuery: "モーニング娘。 公式チャンネル"
    },
    {
      id: "akb48",
      name: "AKB48",
      ruby: "えーけーびーふぉーてぃーえいと",
      enName: "AKB48",
      monogram: "AKB",
      color: "#d1325b",
      category: "major-girl",
      era: "2005",
      origin: "日本",
      gender: "女性",
      debutYear: 2005,
      status: "活動中",
      agency: "DH（秋元康プロデュース）",
      fanName: "48グループファン",
      concept: "「会いに行けるアイドル」の理念で21世紀のアイドル産業の構造を変えた秋葉原発グループ",
      summary: "専用劇場での毎日の公演・チーム制・国内外の姉妹グループ展開・選抜総選挙で社会現象に。2025年12月に20周年を迎えた",
      story:
        "2005年12月8日、秋葉原のドン・キホーテ8階で初日公演を開催（初日の観客はわずか7名だったという逸話は有名）。『大声ダイヤモンド』『ヘビーローテーション』『フライングゲット』『恋するフォーチュンクッキー』などの国民的ヒットを生み、2024年末に劇場リニューアルと新オリジナル公演を始動。20周年を越え、次世代メンバーで歴史を繋いでいる。",
      signatures: ["ヘビーローテーション", "恋するフォーチュンクッキー", "フライングゲット", "365日の紙飛行機"],
      milestones: ["2005年12月 秋葉原AKB48劇場オープン", "2011–2012年 日本レコード大賞連覇", "2025年12月 結成20周年到達"],
      styleProfile: { performance: 4, liveEnergy: 5, vocal: 3, viralSns: 4, variety: 5 },
      youtubeQuery: "AKB48 Official Channel"
    },
    {
      id: "nogizaka46",
      name: "乃木坂46",
      ruby: "のぎざかふぉーてぃーしっくす",
      enName: "Nogizaka46",
      monogram: "N46",
      color: "#7b4b8a",
      category: "major-girl",
      era: "2016",
      origin: "日本",
      gender: "女性",
      debutYear: 2012,
      status: "活動中",
      agency: "乃木坂46合同会社（Sony Music）",
      fanName: "乃木坂ファン",
      concept: "清楚な品格・繊細なメロディ・ファッション誌モデル起用で王道美学を確立した坂道の長女",
      summary: "AKB48の公式ライバルとして2011年結成。世代交代を乗り越え、2025年春に6期生が加入してトップを走り続ける",
      story:
        "2012年『ぐるぐるカーテン』でデビュー。『君の名は希望』『インフルエンサー』『シンクロニシティ』などで日本レコード大賞2連覇。写真集やファッション誌専属モデル路線を開拓して女性ファン層を大きく広げた。3〜5期生が中心を担うなか、2025年春に6期生11名が加わった。",
      signatures: ["インフルエンサー", "シンクロニシティ", "君の名は希望", "おひとりさま天国"],
      milestones: ["2012年 CDデビュー", "2017–2018年 日本レコード大賞2連覇", "2025年春 6期生11名が加入"],
      styleProfile: { performance: 4, liveEnergy: 4, vocal: 4, viralSns: 4, variety: 4 },
      youtubeQuery: "乃木坂46 OFFICIAL YouTube CHANNEL"
    },
    {
      id: "sakurazaka46",
      name: "櫻坂46",
      ruby: "さくらざかふぉーてぃーしっくす",
      enName: "Sakurazaka46",
      monogram: "S46",
      color: "#d46a84",
      category: "major-girl",
      era: "2016",
      origin: "日本",
      gender: "女性",
      debutYear: 2016,
      status: "活動中",
      agency: "Seed & Flower（Sony Music）",
      fanName: "Buddies（バディーズ）",
      concept: "鋭利な群舞と感情を爆発させる表現力で国内外の音楽フェスを沸かせるアート集団",
      summary: "欅坂46（2016年『サイレントマジョリティー』デビュー）から2020年に改名して再出発。表現力と海外公演で独自の評価を確立",
      story:
        "前身・欅坂46のメッセージ性を継承し、2020年10月に櫻坂46としてリスタート。コンテンポラリー風の激しいダンス、照明演出、ファン（Buddies）との連帯で、東京ドーム公演やアジア・海外イベントを成功させた。2025年に4期生も加わり、パフォーマンス集団としての厚みが増している。",
      signatures: ["Nobody's fault", "Start over!", "承認欲求", "自業自得"],
      milestones: ["2016年 欅坂46としてデビュー", "2020年 櫻坂46へ改名・再始動", "2024–2025年 東京ドーム公演＆4期生加入"],
      styleProfile: { performance: 5, liveEnergy: 5, vocal: 4, viralSns: 4, variety: 3 },
      youtubeQuery: "櫻坂46 OFFICIAL YouTube CHANNEL"
    },
    {
      id: "hinatazaka46",
      name: "日向坂46",
      ruby: "ひなたざかふぉーてぃーしっくす",
      enName: "Hinatazaka46",
      monogram: "H46",
      color: "#3b8ec2",
      category: "major-girl",
      era: "2016",
      origin: "日本",
      gender: "女性",
      debutYear: 2019,
      status: "活動中",
      agency: "Seed & Flower（Sony Music）",
      fanName: "おひさま",
      concept: "「ハッピーオーラ」を掲げ、笑顔と全力のバラエティ＆ライブで多幸感を届けるグループ",
      summary: "けやき坂46（ひらがなけやき）での下積みを経て2019年に単独デビュー。横浜スタジアムや宮崎の『ひなたフェス』など地域と一体の企画も話題",
      story:
        "2019年『キュン』でデビュー初週47万枚超を記録。冠番組『日向坂で会いましょう』の全力のバラエティ精神と、ライブの温かい一体感でファン「おひさま」を獲得した。1〜2期生から次世代への継承を進め、2025年には5期生も合流した。",
      signatures: ["キュン", "ドレミソラシド", "アザトカワイイ", "君はハニーデュー"],
      milestones: ["2019年『キュン』で単独デビュー", "2022年 念願の東京ドーム単独公演", "2025年 5期生加入・新体制へ"],
      styleProfile: { performance: 4, liveEnergy: 5, vocal: 3, viralSns: 4, variety: 5 },
      youtubeQuery: "日向坂46 OFFICIAL YouTube CHANNEL"
    },
    {
      id: "equal-love",
      name: "=LOVE（イコールラブ）",
      ruby: "いこーるらぶ いこらぶ",
      enName: "=LOVE",
      monogram: "=LV",
      color: "#d95b82",
      category: "major-girl",
      era: "2016",
      origin: "日本",
      gender: "女性",
      debutYear: 2017,
      status: "活動中",
      agency: "代々木アニメーション学院（指原莉乃プロデュース）",
      fanName: "イコラブファン",
      concept: "指原莉乃の全曲作詞×高い生歌唱力×女性ファンの共感を掴む王道アイドル像",
      summary: "声優教育機関・代アニと指原莉乃のタッグで2017年誕生。等身大の恋心や推し活心理を描く歌詞が10〜20代女性に支持される",
      story:
        "2017年のデビュー以降、衣装・ビジュアル・楽曲で「アイドル好きが求める王道」を貫き、ライブ観客の半数以上を女性が占める現象を生んだ。『青春\"サブリミナル\"』『あの子コンプレックス』『絶対アイドル辞めないで』などSNSとライブの双方で愛される楽曲を量産している",
      signatures: ["青春\"サブリミナル\"", "あの子コンプレックス", "呪って呪って", "絶対アイドル辞めないで"],
      milestones: ["2017年 メジャーデビュー", "2021年 日本武道館公演", "2024年『絶対アイドル辞めないで』が推し活アンセムに"],
      styleProfile: { performance: 4, liveEnergy: 5, vocal: 5, viralSns: 5, variety: 4 },
      youtubeQuery: "=LOVE イコールラブ 公式チャンネル"
    },
    {
      id: "not-equal-me",
      name: "≠ME（ノットイコールミー）",
      ruby: "のっといこーるみー のいみー",
      enName: "≠ME",
      monogram: "≠ME",
      color: "#2b908f",
      category: "major-girl",
      era: "2016",
      origin: "日本",
      gender: "女性",
      debutYear: 2021,
      status: "活動中",
      agency: "代々木アニメーション学院（指原莉乃プロデュース）",
      fanName: "ノイミーファン",
      concept: "疾走感ある青春ロックとエモーショナルな歌唱が持ち味の指原プロデュース第2弾",
      summary: "=LOVEの姉妹グループとして2019年結成、2021年メジャーデビュー。バンドサウンドと熱量の高いライブが魅力",
      story:
        "「今までとは違う自分を経験してほしい」をコンセプトに、青春の切なさや衝動を描く『まほろばアスタリスク』『てゆーか、みるてんって何？』『ラストチャンス、ラストダンス』などで、着実にアリーナ規模へ成長。姉妹グループ≒JOYとともに独自のアイドル圏を形成している",
      signatures: ["まほろばアスタリスク", "す、好きじゃない！", "てゆーか、みるてんって何？", "ラストチャンス、ラストダンス"],
      milestones: ["2019年 結成", "2021年 キングレコードよりメジャーデビュー", "2023年 日本武道館2DAYS成功"],
      styleProfile: { performance: 4, liveEnergy: 5, vocal: 5, viralSns: 4, variety: 4 },
      youtubeQuery: "≠ME ノットイコールミー 公式"
    },

    // --- C. ライブ・サブカル・KAWAII LAB. (9) ---
    {
      id: "momoclo",
      name: "ももいろクローバーZ",
      ruby: "ももいろくろーばーぜっと ももくろ",
      enName: "Momoiro Clover Z",
      monogram: "MCZ",
      color: "#cf2e4a",
      category: "live-kawaii",
      era: "2005",
      origin: "日本",
      gender: "女性",
      debutYear: 2010,
      status: "活動中",
      agency: "スターダストプロモーション",
      fanName: "モノノフ",
      concept: "アクロバットと全力の生歌で「ライブアイドル」の可能性を国立競技場まで広げた先駆者",
      summary: "代々木公園の路上ライブから始まり、2014年に女性グループ史上初の国立競技場単独公演を実現。プロレス的演出と王道エンタメの融合",
      story:
        "2008年結成、2010年メジャーデビュー。『行くぜっ！怪盗少女』のエビ反りジャンプに象徴される全力のパフォーマンスで、音楽ファンやロックリスナーも巻き込んだ。メンバーカラー文化とサイリウム演出を定着させ、15周年を越えた現在も4人体制でライブを軸に活動中。",
      signatures: ["行くぜっ！怪盗少女", "走れ！", "サラバ、愛しき悲しみたちよ", "ニッポン笑顔百景"],
      milestones: ["2010年『行くぜっ！怪盗少女』メジャーデビュー", "2012年 念願の紅白歌合戦初出場", "2014年 国立競技場2DAYS単独公演"],
      styleProfile: { performance: 4, liveEnergy: 5, vocal: 4, viralSns: 3, variety: 5 },
      youtubeQuery: "ももいろクローバーZ 公式チャンネル"
    },
    {
      id: "dempagumi",
      name: "でんぱ組.inc",
      ruby: "でんぱぐみいんく",
      enName: "Dempagumi.inc",
      monogram: "DMP",
      color: "#c98a1c",
      category: "live-kawaii",
      era: "2005",
      origin: "日本",
      gender: "女性",
      debutYear: 2011,
      status: "活動終了",
      agency: "ディアステージ",
      fanName: "でんぱとう",
      concept: "秋葉原のライブバー発、オタク文化と超高速ハイテンションな電波ソングを世界へ発信",
      summary: "「萌えキュンソングを世界にお届け」を掲げ、引きこもりやコンプレックスを肯定する物語で熱狂的支持を獲得。2025年1月に16年の歴史を完結",
      story:
        "秋葉原ディアステージで働くメンバーから発足。前山田健一や玉屋2060%らとの共作『でんでんぱっしょん』『W.W.D』で武道館・代々木第一体育館へ。2025年1月4日・5日の幕張イベントホール『THE ENDING』で16年間の物語を完結させた。",
      signatures: ["でんでんぱっしょん", "W.W.D", "ちゅるりちゅるりら", "Future Diver"],
      milestones: ["2008〜2009年 ディアステージにて始動", "2014年 日本武道館単独公演", "2025年1月 幕張イベントホールでエンディング完結"],
      styleProfile: { performance: 4, liveEnergy: 5, vocal: 4, viralSns: 4, variety: 4 },
      youtubeQuery: "でんぱ組.inc 公式チャンネル"
    },
    {
      id: "babymetal",
      name: "BABYMETAL",
      ruby: "べびーめたる",
      enName: "BABYMETAL",
      monogram: "BM",
      color: "#8f1d2c",
      category: "live-kawaii",
      era: "2005",
      origin: "日本",
      gender: "女性",
      debutYear: 2010,
      status: "活動中",
      agency: "アミューズ",
      fanName: "THE ONE",
      concept: "「アイドルとメタルの融合」で欧米の巨大ロックフェスを席巻した唯一無二のKawaii Metal",
      summary: "さくら学院重音部から誕生。『ギミチョコ!!』が海外でバイラルヒットし、ウェンブリー・アリーナ単独公演や全米アルバムTOP15などの快挙を連発",
      story:
        "SU-METALのストレートなボーカル、キレのあるダンス、神バンドによるヘヴィメタル演奏を組み合わせ、ジャンルを超越。2023年からMOMOMETALを迎えた新生3人体制となり、世界各国の大型フェスやコラボ作品でメタルシーンの第一線に立ち続けている",
      signatures: ["ギミチョコ!!", "メギツネ", "PA PA YA!!", "RATATATA"],
      milestones: ["2010年 結成・2014年『ギミチョコ!!』世界的拡散", "2016年 英ウェンブリー・アリーナ日本人初単独公演", "2023年 新生3人体制始動＆世界ツアー展開"],
      styleProfile: { performance: 5, liveEnergy: 5, vocal: 5, viralSns: 4, variety: 2 },
      youtubeQuery: "BABYMETAL Official Channel"
    },
    {
      id: "bish",
      name: "BiSH",
      ruby: "びっしゅ",
      enName: "BiSH",
      monogram: "BiSH",
      color: "#2b2d34",
      category: "live-kawaii",
      era: "2016",
      origin: "日本",
      gender: "女性",
      debutYear: 2016,
      status: "解散",
      agency: "WACK",
      fanName: "清掃員",
      concept: "「楽器を持たないパンクバンド」として既存のアイドル文脈を破壊し、東京ドームへ到達",
      summary: "アイナ・ジ・エンドらの個性と松隈ケンタのロックサウンドで快進撃。2023年6月の東京ドーム公演で解散した",
      story:
        "2015年結成、2016年メジャーデビュー。『オーケストラ』『プロミスザスター』『星が瞬く夜に』などのエモーショナルなロックと破天荒なプロモーションで、ロックファンとアイドルファンを融合させた。2023年6月29日の東京ドーム解散ライブ『Bye-Bye Show for Never』は伝説として語り継がれる。",
      signatures: ["オーケストラ", "プロミスザスター", "BiSH-星が瞬く夜に-", "Bye-Bye Show"],
      milestones: ["2016年 メジャーデビュー", "2021年 紅白歌合戦初出場", "2023年6月 東京ドームにて解散"],
      styleProfile: { performance: 4, liveEnergy: 5, vocal: 5, viralSns: 4, variety: 4 },
      youtubeQuery: "BiSH 公式チャンネル オーケストラ"
    },
    {
      id: "tokisen",
      name: "超ときめき♡宣伝部",
      ruby: "ちょうときめきせんでんぶ ときせん",
      enName: "Cho Tokimeki♡Sendenbu",
      monogram: "TKS",
      color: "#de4976",
      category: "live-kawaii",
      era: "2024",
      origin: "日本",
      gender: "女性",
      debutYear: 2015,
      status: "活動中",
      agency: "スターダストプロモーション",
      fanName: "宣伝部員",
      concept: "「きみのハートにロックオンっ！」TikTokで三度バズり、令和の王道ポップを牽引",
      summary: "『すきっ！〜超ver〜』に続き、2024年『最上級にかわいいの！』、『超最強』とSNS発ヒットを連発する6人組",
      story:
        "2015年「ときめき♡宣伝部」として結成、2020年に改名。失恋を「君に振られて最上級に可愛くなった」と前向きに昇華する『最上級にかわいいの！』が国内外のショート動画で大ヒットし、さいたまスーパーアリーナ公演などキャリア最大規模へ飛躍した",
      signatures: ["最上級にかわいいの！", "すきっ！〜超ver〜", "超最強", "トゥモロー最強説!!"],
      milestones: ["2015年 結成・2020年 現グループ名へ改名", "2021年『すきっ！』が国内外TikTokでバズ", "2024年『最上級にかわいいの！』大ヒット＆SSA公演"],
      styleProfile: { performance: 4, liveEnergy: 5, vocal: 4, viralSns: 5, variety: 5 },
      youtubeQuery: "超ときめき宣伝部 公式 最上級にかわいいの"
    },
    {
      id: "atarashii-gakko",
      name: "新しい学校のリーダーズ",
      ruby: "あたらしいがっこうのりーだーず",
      enName: "ATARASHII GAKKO!",
      monogram: "AG!",
      color: "#224477",
      category: "live-kawaii",
      era: "2024",
      origin: "日本",
      gender: "女性",
      debutYear: 2017,
      status: "活動中",
      agency: "アソビシステム / 88rising",
      fanName: "青春部員",
      concept: "「個性や自由ではみ出す」セーラー服のダンス＆ボーカル表現で世界を驚かせた4人組",
      summary: "全曲メンバー自身の振付と破天荒な組体操パフォーマンス。『オトナブルー』の首振りダンスで2023年に大ブレイクし、コーチェラ大トリ級のステージへ",
      story:
        "2015年結成。88risingを通じて北米から火がつき、2023年に『オトナブルー』がSNSで社会現象に。2024年にコーチェラのGobiステージでトリを務め、ワールドツアーを展開。既存の「アイドル」枠を飛び越える「青春日本代表」として世界的な人気を誇る。",
      signatures: ["オトナブルー", "Tokyo Calling", "NAINAINAI", "Fly High"],
      milestones: ["2021年 88risingより世界デビュー", "2023年『オトナブルー』大ヒット・紅白初出場", "2024年 コーチェラGobiステージ大トリ"],
      styleProfile: { performance: 5, liveEnergy: 5, vocal: 4, viralSns: 5, variety: 5 },
      youtubeQuery: "新しい学校のリーダーズ 公式 オトナブルー"
    },
    {
      id: "fruits-zipper",
      name: "FRUITS ZIPPER",
      ruby: "ふるーつじっぱー ふるっぱー",
      enName: "FRUITS ZIPPER",
      monogram: "FZ",
      color: "#d94f70",
      category: "live-kawaii",
      era: "2024",
      origin: "日本",
      gender: "女性",
      debutYear: 2022,
      status: "活動中",
      agency: "アソビシステム（KAWAII LAB.）",
      fanName: "ふるっぱー",
      concept: "「原宿から世界へ」NEW KAWAIIを掲げ、令和のSNSアイドル革命を起こした7人組",
      summary: "2ndシングル『わたしの一番かわいいところ』がTikTok関連再生数十億回超の大ヒット。2023年日本レコード大賞最優秀新人賞を経て武道館・アリーナへ",
      story:
        "元むすびズムの木村ミサが総合プロデューサーを務めるKAWAII LAB.の第1弾グループとして2022年4月デビュー。自己肯定感を明るく歌う『わたしの一番かわいいところ』『NEW KAWAII』『かがみ』がZ世代を中心に支持を集め、後輩グループ（CANDY TUNE、SWEET STEADY、CUTIE STREET）とともに一大ムーブメントを形成した",
      signatures: ["わたしの一番かわいいところ", "NEW KAWAII", "かがみ", "ハピチョコ"],
      milestones: ["2022年4月 デビュー", "2023年 日本レコード大賞 最優秀新人賞", "2024年 日本武道館2DAYS成功"],
      styleProfile: { performance: 4, liveEnergy: 5, vocal: 4, viralSns: 5, variety: 4 },
      youtubeQuery: "FRUITS ZIPPER 公式 わたしの一番かわいいところ"
    },
    {
      id: "cutie-street",
      name: "CUTIE STREET",
      ruby: "きゅーてぃーすとりーと きゅーすと",
      enName: "CUTIE STREET",
      monogram: "CS",
      color: "#e0627e",
      category: "live-kawaii",
      era: "2024",
      origin: "日本",
      gender: "女性",
      debutYear: 2024,
      status: "活動中",
      agency: "アソビシステム（KAWAII LAB.）",
      fanName: "きゅーてすと",
      concept: "「KAWAII MAKER」を掲げ、デビュー直後から社会現象的にバズった新世代8人組",
      summary: "2024年8月デビュー。デビュー曲『かわいいだけじゃだめですか？』がTikTokとBillboardチャートを席巻し、令和ポップの顔に",
      story:
        "KAWAII LAB.からFRUITS ZIPPERらの妹分として誕生。多様な背景を持つ8人が披露する『かわいいだけじゃだめですか？』は、キャッチーなセリフと振り付けでSNSユーザー自身が踊り・編集する余白を生み、デビュー初年度から大型フェスや全国ツアーを満員にした",
      signatures: ["かわいいだけじゃだめですか？", "ひたむきシンデレラ！", "ハッピー世界！"],
      milestones: ["2024年8月 デビュー", "2024年秋『かわいいだけじゃだめですか？』がSNS爆発的ヒット", "2025年以降 単独大型公演を次々ソールドアウト"],
      styleProfile: { performance: 4, liveEnergy: 5, vocal: 3, viralSns: 5, variety: 4 },
      youtubeQuery: "CUTIE STREET かわいいだけじゃだめですか"
    },
    {
      id: "ilife",
      name: "iLiFE!",
      ruby: "あいらいふ",
      enName: "iLiFE!",
      monogram: "iLF",
      color: "#c83b68",
      category: "live-kawaii",
      era: "2024",
      origin: "日本",
      gender: "女性",
      debutYear: 2020,
      status: "活動中",
      agency: "imaginate（HEROINES）",
      fanName: "あいらいふぁー",
      concept: "「私(i)と貴方(!)で作るアイドルライフ」ライブハウス現場から武道館へ駆け上がった筆頭格",
      summary: "HEROINES所属。『アイドルライフスターターパック』のコール楽曲がSNSとライブ現場で広まり、2025年に日本武道館ワンマンを即完",
      story:
        "2020年結成。コール講座のように誰でも現場の熱狂に飛び込める『アイドルライフスターターパック』がTikTokで拡散され、地下・ライブアイドル界の枠を超えた支持を獲得。2025年8月の初の日本武道館単独公演を成功させ、令和のライブアイドル文化を象徴する存在となっている。",
      signatures: ["アイドルライフスターターパック", "アイドルライフエクストラパック", "サイクロンライフ！"],
      milestones: ["2020年 結成", "2022–2023年 コール曲がSNSで大流行", "2025年8月 日本武道館ワンマンライブ達成"],
      styleProfile: { performance: 4, liveEnergy: 5, vocal: 3, viralSns: 5, variety: 4 },
      youtubeQuery: "iLiFE! アイドルライフスターターパック"
    },

    // --- D. 日本ボーイズ・ダンス＆ボーカル (8) ---
    {
      id: "snowman",
      name: "Snow Man",
      ruby: "すのーまん",
      enName: "Snow Man",
      monogram: "SNM",
      color: "#294c7a",
      category: "jp-boys",
      era: "2021",
      origin: "日本",
      gender: "男性",
      debutYear: 2020,
      status: "活動中",
      agency: "STARTO ENTERTAINMENT",
      fanName: "すの担",
      concept: "高難度のダンス＆アクロバットと9人それぞれの個性で、令和のミリオン記録を塗り替える王者",
      summary: "2020年『D.D.』でデビュー。シングル・アルバムのミリオンを連発し、YouTube・冠番組での親しみやすさと、5大ドーム＆スタジアム級の動員を誇る",
      story:
        "長い下積みと増員を経て、2020年に9人体制でCDデビュー。『ブラザービート』『タペストリー』『カリスマックス』『EMPIRE』と幅広い音楽性をこなし、俳優・モデル・クイズ・アニメなどメンバー全員が専門領域で活躍。現代日本のCDセールスとライブ動員の頂点に立つ。",
      signatures: ["D.D.", "ブラザービート", "タペストリー", "Dangerholic"],
      milestones: ["2020年 SixTONESと同時デビュー・初週ミリオン", "2023–2024年 4大・5大ドームツアー成功", "ミリオン作品数を歴代トップ級へ更新"],
      styleProfile: { performance: 5, liveEnergy: 5, vocal: 4, viralSns: 5, variety: 5 },
      youtubeQuery: "Snow Man 公式チャンネル"
    },
    {
      id: "sixtones",
      name: "SixTONES",
      ruby: "すとーんず",
      enName: "SixTONES",
      monogram: "6T",
      color: "#3a3640",
      category: "jp-boys",
      era: "2021",
      origin: "日本",
      gender: "男性",
      debutYear: 2020,
      status: "活動中",
      agency: "STARTO ENTERTAINMENT",
      fanName: "team SixTONES",
      concept: "YOSHIKI作曲のデビュー曲に象徴される、ロック・HIPHOP・生歌唱志向の音楽特化型6人組",
      summary: "『Imitation Rain』でデビュー。歌唱力とバンドサウンド、ラジオ等で見せる自由奔放なトークのギャップで熱い支持を集める",
      story:
        "6人それぞれが独自の声質を持ち、常田大希提供の『マスカラ』や激しいロックナンバー『こっから』『ABARERO』などで、アイドルの枠を超えて音楽ファンからも高く評価される。ライブの生演奏アレンジと客席を煽る熱量はロックバンドさながら",
      signatures: ["Imitation Rain", "こっから", "マスカラ", "NAVIGATOR"],
      milestones: ["2020年『Imitation Rain』でデビュー", "2023年 単独ドーム公演＆『こっから』大ヒット", "2024年 4大ドームツアー『VVS』成功"],
      styleProfile: { performance: 4, liveEnergy: 5, vocal: 5, viralSns: 4, variety: 5 },
      youtubeQuery: "SixTONES 公式チャンネル こっから"
    },
    {
      id: "naniwa-danshi",
      name: "なにわ男子",
      ruby: "なにわだんし",
      enName: "Naniwa Danshi",
      monogram: "728",
      color: "#d45582",
      category: "jp-boys",
      era: "2021",
      origin: "日本",
      gender: "男性",
      debutYear: 2021,
      status: "活動中",
      agency: "STARTO ENTERTAINMENT",
      fanName: "なにふぁむ",
      concept: "キラキラの王道アイドル美学×関西の明るさで世代を超えて愛される7人組",
      summary: "2021年『初心LOVE（うぶらぶ）』でデビュー。王道ラブソングと華やかな衣装、関西仕込みのトークでアジアツアーも展開",
      story:
        "関西ジュニアから誕生し、あえて直球の「キラキラ王道アイドル」を貫いて幅広いファン層を獲得。デビュー曲『初心LOVE』は社会現象的なヒットとなり、メンバーはドラマ・映画・情報番組でも活躍。アジア圏でも人気を広げている。",
      signatures: ["初心LOVE（うぶらぶ）", "サチアレ", "ダイヤモンドスマイル", "ハッピーサプライズ"],
      milestones: ["2021年11月『初心LOVE』でデビュー", "2022年 紅白歌合戦初出場", "2024–2025年 初のアジアツアー開催"],
      styleProfile: { performance: 4, liveEnergy: 5, vocal: 4, viralSns: 5, variety: 5 },
      youtubeQuery: "なにわ男子 公式 初心LOVE"
    },
    {
      id: "timelesz",
      name: "timelesz",
      ruby: "たいむれす",
      enName: "timelesz",
      monogram: "TLZ",
      color: "#8c4a32",
      category: "jp-boys",
      era: "2024",
      origin: "日本",
      gender: "男性",
      debutYear: 2011,
      status: "活動中",
      agency: "STARTO ENTERTAINMENT",
      fanName: "secondz（セカンズ）",
      concept: "Sexy Zoneの歴史を継ぎ、前代未聞の公開新メンバーオーディションで進化したグループ",
      summary: "2024年4月に改名し、Netflix配信『timelesz project（タイプロ）』で社会現象に。2025年2月の新体制発足から東京ドーム公演まで一気に駆け抜けた",
      story:
        "2011年にSexy Zoneとしてデビューし、2024年4月に「timelesz」へ改名。新メンバー募集オーディション『timelesz project』を自ら審査員として実施し、2025年2月に新体制を始動（2026年秋以降の体制変更を経て現在7人体制）。日本の男性アイドル史における歴史的挑戦として記録されている。",
      signatures: ["Run", "Sexy Zone", "Anthem", "Rock this Party"],
      milestones: ["2011年 Sexy ZoneとしてCDデビュー", "2024年4月 timeleszへ改名", "2025年2月 タイプロ最終審査・新体制始動＆ドーム公演"],
      styleProfile: { performance: 4, liveEnergy: 5, vocal: 4, viralSns: 5, variety: 5 },
      youtubeQuery: "timelesz 公式チャンネル"
    },
    {
      id: "number-i",
      name: "Number_i",
      ruby: "なんばーあい",
      enName: "Number_i",
      monogram: "N_i",
      color: "#a32a36",
      category: "jp-boys",
      era: "2024",
      origin: "日本",
      gender: "男性",
      debutYear: 2024,
      status: "活動中",
      agency: "TOBE",
      fanName: "iLYs（アイリーズ）",
      concept: "エッジの効いたHIPHOP／ラップとスター性で世界へ挑む3人組",
      summary: "平野紫耀・神宮寺勇太・岸優太が2023年結成、2024年元日『GOAT』で世界同時配信デビュー。コーチェラ出演や『BON』『INZM』で強烈な個性を放つ",
      story:
        "キラキラの王道イメージを刷新し、重厚なビートとラップ主体の『GOAT』でデビューMVが爆発的に再生された。デビューから数か月で米コーチェラの88risingステージに出演するなど、セルフプロデュース志向の強い新時代のボーイズグループ像を示している",
      signatures: ["GOAT", "BON", "INZM", "GOD_i"],
      milestones: ["2024年1月1日『GOAT』で世界配信デビュー", "2024年4月 コーチェラ88risingステージ出演", "2024年末 紅白歌合戦初出場"],
      styleProfile: { performance: 5, liveEnergy: 5, vocal: 4, viralSns: 5, variety: 4 },
      youtubeQuery: "Number_i Official GOAT"
    },
    {
      id: "jo1",
      name: "JO1",
      ruby: "じぇいおーわん",
      enName: "JO1",
      monogram: "JO1",
      color: "#223b66",
      category: "jp-boys",
      era: "2021",
      origin: "日本",
      gender: "男性",
      debutYear: 2020,
      status: "活動中",
      agency: "LAPONEエンタテインメント",
      fanName: "JAM（ジャム）",
      concept: "『PRODUCE 101 JAPAN』初代王者が切り拓いた日韓ハイブリッドのグローバルボーイズ",
      summary: "国民プロデューサーの投票で選ばれた11人組。K-POP式の精密なシンクロダンスと日本的な親しみやすさを併せ持ち、ワールドツアーも展開",
      story:
        "2020年『無限大』でデビュー。コロナ禍の船出を乗り越え、生バンド編成ライブや京セラドーム・東京ドーム公演、北米・アジアのワールドツアーへ成長。弟分のINIやDXTEEN、妹分のME:Iへ続く「LAPONE系譜」の礎を築いた。",
      signatures: ["無限大", "SuperCali", "Tiger", "Love seeker"],
      milestones: ["2019年『日プ』より結成・2020年デビュー", "2022年 紅白歌合戦初出場", "2023年 京セラドーム単独公演＆海外ツアー展開"],
      styleProfile: { performance: 5, liveEnergy: 5, vocal: 4, viralSns: 4, variety: 5 },
      youtubeQuery: "JO1 Official Channel"
    },
    {
      id: "befirst",
      name: "BE:FIRST",
      ruby: "びーふぁーすと",
      enName: "BE:FIRST",
      monogram: "BF",
      color: "#242830",
      category: "jp-boys",
      era: "2021",
      origin: "日本",
      gender: "男性",
      debutYear: 2021,
      status: "活動中",
      agency: "BMSG（SKY-HIプロデュース）",
      fanName: "BESTY（ベスティ）",
      concept: "「才能を殺さないために」— 歌唱・ラップ・クリエイティブ力で音楽シーンを変える",
      summary: "オーディション『THE FIRST』から誕生。デビューから2年余りで東京ドーム公演を達成し、J-POPと世界的なR&B／HIPHOPを繋ぐ存在へ",
      story:
        "SKY-HIが私財を投じて開催した『THE FIRST』から2021年『Gifted.』でデビュー。『Bye-Good-Bye』『Boom Boom Back』『Mainstream』『Masterplan』などの挑戦的なサウンドでチャートを席巻し、日本レコード大賞優秀作品賞を連続受賞。国内ドームからワールドツアーへ飛躍している。",
      signatures: ["Gifted.", "Bye-Good-Bye", "Mainstream", "Boom Boom Back"],
      milestones: ["2021年11月『Gifted.』でデビュー", "2022年 紅白初出場", "2024年 初の東京ドーム・京セラドーム公演成功"],
      styleProfile: { performance: 5, liveEnergy: 5, vocal: 5, viralSns: 4, variety: 4 },
      youtubeQuery: "BE:FIRST Official Mainstream"
    },
    {
      id: "milk",
      name: "M!LK",
      ruby: "みるく",
      enName: "M!LK",
      monogram: "MLK",
      color: "#c23b5e",
      category: "jp-boys",
      era: "2024",
      origin: "日本",
      gender: "男性",
      debutYear: 2015,
      status: "活動中",
      agency: "スターダストプロモーション（EBiDAN）",
      fanName: "み！るきーず",
      concept: "「何色にも染まる」EBiDANの旗手 — 変幻自在の王道ポップと俳優業の二刀流",
      summary: "佐野勇斗ら5人組のダンスボーカルグループ。結成10年を経て『イイじゃん』などのキャッチーな楽曲がSNSで大バズし、アリーナ規模へ躍進",
      story:
        "スターダストの男性部門EBiDAN（恵比寿学園男子部）から2014年結成、2021年メジャーデビュー。コミカルで中毒性の高い王道ポップからクールなダンスナンバーまで「変幻自在」を体現し、EBiDAN全体のブーム（超特急・原因は自分にある。等）を牽引している。",
      signatures: ["Ribbon", "テルネロファイター", "ブルーシャワー", "イイじゃん"],
      milestones: ["2014年 EBiDANより結成", "2021年 ビクターよりメジャーデビュー", "2024–2025年 アリーナツアー＆SNSバイラル拡大"],
      styleProfile: { performance: 4, liveEnergy: 5, vocal: 4, viralSns: 5, variety: 5 },
      youtubeQuery: "M!LK 公式チャンネル"
    },

    // --- E. K-POP＆日韓グローバル (13) ---
    {
      id: "tvxq",
      name: "東方神起",
      ruby: "とうほうしんき",
      enName: "TVXQ! / Tohoshinki",
      monogram: "TVXQ",
      color: "#b01e2b",
      category: "kpop-global",
      era: "2005",
      origin: "韓国",
      gender: "男性",
      debutYear: 2005,
      status: "活動中",
      agency: "SMエンタテインメント",
      fanName: "Bigeast（日本）/ Cassiopeia",
      concept: "J-POP市場に本格進出し、日産スタジアム公演まで切り拓いたK-POP日本進出の開拓者",
      summary: "2005年日本デビュー。地道なライブ活動から東京ドーム・日産スタジアム3DAYSという海外アーティスト前人未到の記録を樹立",
      story:
        "韓国でのトップ人気に甘んじず、日本語楽曲と小規模会場からの全国ツアーを積み重ねて日本の音楽ファンの信頼を獲得。ユンホとチャンミンの2人体制となってからも、声量・ダンス・3時間超のライブ構成力で、2025年の日本デビュー20周年を越えて第一線に君臨している",
      signatures: ["どうして君を好きになってしまったんだろう？", "呪文 -MIROTIC-", "Why? (Keep Your Head Down)", "Share The World"],
      milestones: ["2005年 日本デビュー", "2013年 海外アーティスト初の日産スタジアム単独公演", "2025年 日本デビュー20周年到達"],
      styleProfile: { performance: 5, liveEnergy: 5, vocal: 5, viralSns: 3, variety: 4 },
      youtubeQuery: "東方神起 公式チャンネル"
    },
    {
      id: "bts",
      name: "BTS（防弾少年団）",
      ruby: "びーてぃーえす ぼうだんしょうねんだん",
      enName: "BTS",
      monogram: "BTS",
      color: "#4d3c77",
      category: "kpop-global",
      era: "2016",
      origin: "韓国",
      gender: "男性",
      debutYear: 2013,
      status: "活動中",
      agency: "BIGHIT MUSIC（HYBE）",
      fanName: "ARMY（アーミー）",
      concept: "自ら作詞作曲で時代の痛みを語り、米ビルボード1位とグラミーノミネートを成し遂げた21世紀の象徴",
      summary: "韓国の中小事務所から世界的ポップアイコンへ。全員の兵役終了を経て、2026年3月20日に約3年9か月ぶりの7人完全体カムバックを果たした",
      story:
        "2013年デビュー。ヒップホップを軸に『花様年華』『LOVE YOURSELF』シリーズで世界の若者の共感を呼び、『Dynamite』『Butter』で米Billboard Hot 100首位を連発。国連総会スピーチなど影響力は音楽の枠を超えた。2025年6月までに全メンバーが転役し、2026年3月に正規5集『ARIRANG』で完全体カムバック＆ワールドツアーへ突入した。",
      signatures: ["Dynamite", "Butter", "Spring Day", "DNA"],
      milestones: ["2013年 韓国デビュー", "2020年『Dynamite』韓国歌手初の米Billboard Hot 100首位", "2026年3月 7人完全体で正規5集『ARIRANG』カムバック"],
      styleProfile: { performance: 5, liveEnergy: 5, vocal: 5, viralSns: 5, variety: 5 },
      youtubeQuery: "BANGTANTV BTS Official"
    },
    {
      id: "twice",
      name: "TWICE",
      ruby: "とぅわいす",
      enName: "TWICE",
      monogram: "TWC",
      color: "#e05a7a",
      category: "kpop-global",
      era: "2016",
      origin: "日韓グローバル",
      gender: "女性",
      debutYear: 2015,
      status: "活動中",
      agency: "JYPエンターテインメント",
      fanName: "ONCE（ワンス）",
      concept: "韓日台9人の多国籍編成で「TTポーズ」ブームから世界スタジアムツアーへ躍進した女王",
      summary: "サバイバル番組『SIXTEEN』から誕生。全員が再契約し、2024年に海外女性アーティスト初の日産スタジアム単独公演を成功させた",
      story:
        "2015年韓国デビュー、2017年日本デビュー。『TT』『Cheer Up』『Feel Special』『What is Love?』などのキャッチーなメロディと9人の絆で、日本の第3次K-POPブームの火付け役に。日本人ユニットMISAMOの活躍も含め、デビュー10年を越えて世界規模のスタジアム公演を満員にし続けている。",
      signatures: ["TT", "Feel Special", "What is Love?", "FANCY"],
      milestones: ["2015年 韓国デビュー・2017年 日本デビュー", "2022年 9人全員でJYP再契約", "2024年 海外女性アーティスト初の日産スタジアム公演"],
      styleProfile: { performance: 5, liveEnergy: 5, vocal: 4, viralSns: 5, variety: 5 },
      youtubeQuery: "TWICE Official Channel"
    },
    {
      id: "blackpink",
      name: "BLACKPINK",
      ruby: "ぶらっくぴんく ぶるぴん",
      enName: "BLACKPINK",
      monogram: "BP",
      color: "#c93864",
      category: "kpop-global",
      era: "2016",
      origin: "韓国",
      gender: "女性",
      debutYear: 2016,
      status: "活動中",
      agency: "YGエンターテインメント（グループ活動）",
      fanName: "BLINK（ブリンク）",
      concept: "ラグジュアリーな世界観と重低音のガールクラッシュで世界の頂点に立つ4人組",
      summary: "YouTube公式チャンネル登録者数は世界トップ級。コーチェラのヘッドライナーを務め、4人それぞれが世界的高級ブランドのアンバサダー＆ソロスターとして活躍",
      story:
        "2016年『BOOMBAYAH』『WHISTLE』でデビュー。『DDU-DU DDU-DU』『Kill This Love』『How You Like That』『Pink Venom』と世界的ヒットを連発し、アジア人アーティスト初のコーチェラ・ヘッドライナー（2023）を達成。ソロ活動とグループ活動を両立する新時代のグローバル・アイコン。",
      signatures: ["DDU-DU DDU-DU", "Kill This Love", "How You Like That", "Pink Venom"],
      milestones: ["2016年 デビュー", "2022年『BORN PINK』米英アルバムチャート同時1位", "2023年 コーチェラ史上初のアジア人ヘッドライナー"],
      styleProfile: { performance: 5, liveEnergy: 5, vocal: 4, viralSns: 5, variety: 3 },
      youtubeQuery: "BLACKPINK Official Channel"
    },
    {
      id: "seventeen",
      name: "SEVENTEEN",
      ruby: "せぶんてぃーん せぶち",
      enName: "SEVENTEEN",
      monogram: "SVT",
      color: "#6b88b8",
      category: "kpop-global",
      era: "2016",
      origin: "韓国",
      gender: "男性",
      debutYear: 2015,
      status: "活動中",
      agency: "PLEDIS（HYBE）",
      fanName: "CARAT（カラット）",
      concept: "13人が作詞・作曲・振付を自ら手掛ける「自主制作アイドル」＆刀群舞の最高峰",
      summary: "HIPHOP・VOCAL・PERFORMANCEの3チーム構成。13人の一糸乱れぬシンクロダンスと、アンコール名物「無限アジュナイス」のライブ力が武器",
      story:
        "2015年韓国デビュー、2018年日本デビュー。ウジを中心とした楽曲制作とホシらの振付で独自性を極め、2023年『FML』はK-POP史上屈指の累積セールスを記録。2024年には日産スタジアム公演と英グラストンベリー・フェスティバルのメインステージ出演を果たした。",
      signatures: ["VERY NICE（アジュナイス）", "Super（孫悟空）", "Don't Wanna Cry", "MAESTRO"],
      milestones: ["2015年 デビュー・13人全員再契約", "2024年 日産スタジアム単独公演", "2024年 K-POP初のグラストンベリー・ピラミッドステージ出演"],
      styleProfile: { performance: 5, liveEnergy: 5, vocal: 5, viralSns: 4, variety: 5 },
      youtubeQuery: "SEVENTEEN Official Super"
    },
    {
      id: "stray-kids",
      name: "Stray Kids",
      ruby: "すとれいきっず すきず",
      enName: "Stray Kids",
      monogram: "SKZ",
      color: "#a82430",
      category: "kpop-global",
      era: "2021",
      origin: "韓国",
      gender: "男性",
      debutYear: 2018,
      status: "活動中",
      agency: "JYPエンターテインメント",
      fanName: "STAY（ステイ）",
      concept: "3RACHAによる中毒性抜群の「マラ味」セルフプロデュース音楽で全米1位を連発する8人組",
      summary: "グループ内制作ユニット3RACHAがほぼ全曲を作詞作曲。米Billboard 200で連続首位を重ね、世界の巨大スタジアムを熱狂させるライブモンスター",
      story:
        "2018年韓国デビュー、2020年日本デビュー。『God's Menu』『MANIAC』『S-Class』『Chk Chk Boom』などの刺激的なサウンドデザインと、フィリックスの超低音ボイスやラップラインの掛け合いが唯一無二。北米・欧州・アジアを跨ぐワールドツアーで存在感を放つ。",
      signatures: ["God's Menu", "MANIAC", "S-Class", "Chk Chk Boom"],
      milestones: ["2018年 デビュー", "米Billboard 200で連続初登場1位記録を樹立", "2023年 紅白歌合戦初出場＆世界スタジアムツアー"],
      styleProfile: { performance: 5, liveEnergy: 5, vocal: 4, viralSns: 5, variety: 4 },
      youtubeQuery: "Stray Kids Official Channel"
    },
    {
      id: "niziu",
      name: "NiziU",
      ruby: "にじゅー",
      enName: "NiziU",
      monogram: "NZU",
      color: "#cc5a74",
      category: "kpop-global",
      era: "2021",
      origin: "日韓グローバル",
      gender: "女性",
      debutYear: 2020,
      status: "活動中",
      agency: "JYP × ソニーミュージック",
      fanName: "WithU（ウィジュー）",
      concept: "『Nizi Project』の感動とともに縄跳びダンスで社会現象を起こした9人組グローバルガールズ",
      summary: "J.Y. Parkの温かい名言と育成ストーリーがコロナ禍の日本を明るく照らした。日韓両国で正式デビューし、ドーム公演も実現",
      story:
        "2020年プレデビュー曲『Make you happy』が老若男女に広まり、同年12月『Step and a step』でデビュー。2022年に女性アーティスト史上最速級でドーム公演を達成し、2023年には韓国デビュー曲『HEARTRIS』で現地音楽番組1位も獲得した",
      signatures: ["Make you happy", "Step and a step", "Take a picture", "HEARTRIS"],
      milestones: ["2020年『Make you happy』縄跳びダンス現象", "2022年 東京ドーム・京セラドーム単独公演", "2023年 韓国正式デビュー＆音楽番組1位"],
      styleProfile: { performance: 4, liveEnergy: 4, vocal: 4, viralSns: 5, variety: 4 },
      youtubeQuery: "NiziU Official Channel"
    },
    {
      id: "ive",
      name: "IVE",
      ruby: "あいゔ",
      enName: "IVE",
      monogram: "IVE",
      color: "#b83b5e",
      category: "kpop-global",
      era: "2021",
      origin: "韓国",
      gender: "女性",
      debutYear: 2021,
      status: "活動中",
      agency: "STARSHIPエンターテインメント",
      fanName: "DIVE（ダイブ）",
      concept: "「I HAVE」— 自己愛と堂々たるナルシシズムを華麗なメロディで歌い上げる第4世代の象徴",
      summary: "ユジン・ウォニョンら6人組。『ELEVEN』『LOVE DIVE』『After LIKE』『I AM』とデビュー以来ヒットを連発し、2024年に東京ドーム公演を達成",
      story:
        "「成長物語」ではなく「すでに完成された魅力を見せつける」コンセプトがZ世代・α世代に刺さり、小中学生から大人まで支持を獲得。日本人メンバー・レイの親しみやすさも相まって、日本でも紅白出場・東京ドーム2DAYS満員という金字塔を打ち立てた",
      signatures: ["LOVE DIVE", "After LIKE", "I AM", "ELEVEN"],
      milestones: ["2021年12月『ELEVEN』デビュー", "2022年『LOVE DIVE』で年間大賞総なめ＆紅白出場", "2024年9月 東京ドーム2DAYS単独公演"],
      styleProfile: { performance: 4, liveEnergy: 4, vocal: 4, viralSns: 5, variety: 4 },
      youtubeQuery: "IVE Official LOVE DIVE"
    },
    {
      id: "le-sserafim",
      name: "LE SSERAFIM",
      ruby: "るせらふぃむ",
      enName: "LE SSERAFIM",
      monogram: "LSF",
      color: "#2c313b",
      category: "kpop-global",
      era: "2021",
      origin: "日韓グローバル",
      gender: "女性",
      debutYear: 2022,
      status: "活動中",
      agency: "SOURCE MUSIC（HYBE）",
      fanName: "FEARNOT（ピオナ）",
      concept: "「IM FEARLESS」のアナグラム — 世間の視線に揺らがず前へ進むパフォーマンス集団",
      summary: "宮脇咲良・カズハを含む5人組。洗練されたランウェイ演出とストイックな体幹ダンスで、コーチェラ出演や『ANTIFRAGILE』『EASY』『CRAZY』など世界的ヒットを放つ",
      story:
        "2022年『FEARLESS』でデビュー。グループ名の通り恐れず挑戦する姿勢をドキュメント映画や音楽で表現し、『ANTIFRAGILE』『UNFORGIVEN』『Perfect Night』『CRAZY』と多彩なジャンルを乗りこなす。日本でも紅白に連続出場するトップグループ。",
      signatures: ["ANTIFRAGILE", "FEARLESS", "Perfect Night", "CRAZY"],
      milestones: ["2022年5月 デビュー＆年末紅白初出場", "2023年 英語曲『Perfect Night』グローバル大ヒット", "2024年 コーチェラ出演＆世界チャート躍進"],
      styleProfile: { performance: 5, liveEnergy: 5, vocal: 4, viralSns: 5, variety: 4 },
      youtubeQuery: "LE SSERAFIM Official Channel"
    },
    {
      id: "aespa",
      name: "aespa",
      ruby: "えすぱ",
      enName: "aespa",
      monogram: "æ",
      color: "#325b8e",
      category: "kpop-global",
      era: "2021",
      origin: "日韓グローバル",
      gender: "女性",
      debutYear: 2020,
      status: "活動中",
      agency: "SMエンタテインメント",
      fanName: "MY（マイ）",
      concept: "メタバースの世界観と「鉄の味」と称される革新的エレクトロ・ハイパーポップの旗手",
      summary: "カリナ・ジゼル・ウィンター・ニンニンの4人組。ボーカル力と『Next Level』『Supernova』『Whiplash』の斬新なサウンドでK-POPの音響美学を更新",
      story:
        "2020年『Black Mamba』でデビュー。アバター「ae」との世界観設定から始まり、2024年に『Supernova』『Armageddon』『Whiplash』で音楽賞を席巻。日本でも東京ドーム公演を繰り返し成功させ、実験的サウンドと大衆ヒットを両立する稀有なグループ。",
      signatures: ["Supernova", "Next Level", "Whiplash", "Drama"],
      milestones: ["2020年 デビュー", "2023年 海外アーティスト史上最速クラスで東京ドーム公演", "2024年『Supernova』が韓国年間チャート席巻"],
      styleProfile: { performance: 5, liveEnergy: 4, vocal: 5, viralSns: 5, variety: 3 },
      youtubeQuery: "aespa Official Supernova"
    },
    {
      id: "newjeans",
      name: "NewJeans",
      ruby: "にゅーじーんず",
      enName: "NewJeans",
      monogram: "NJ",
      color: "#3f74b3",
      category: "kpop-global",
      era: "2021",
      origin: "韓国",
      gender: "女性",
      debutYear: 2022,
      status: "活動休止",
      agency: "ADOR（HYBE系譜）",
      fanName: "Bunnies（バニーズ）",
      concept: "Y2KノスタルジーとイージーリスニングR&Bで世界のポップスの潮流を変えた革命児",
      summary: "2022年『Attention』『Hype Boy』『Ditto』で予告なしにデビュー。2024年にデビュー2年未満で東京ドーム2DAYSのファンミーティングを実現",
      story:
        "過剰な装飾を抑えた自然なロングヘア、2ステップ／ジャージークラブを取り入れた洗練トラック、レトロな映像美学が世界の音楽リスナーに衝撃を与えた。『Ditto』『OMG』『Super Shy』など2020年代ポップス史に残る楽曲を生み、所属をめぐる法的局面も含めて業界構造の転換点となった",
      signatures: ["Ditto", "Hype Boy", "OMG", "Super Shy"],
      milestones: ["2022年7月 予告なしMV公開で衝撃デビュー", "2023年『Get Up』米Billboard 200首位", "2024年6月 東京ドーム2DAYS単独ファンミーティング"],
      styleProfile: { performance: 5, liveEnergy: 4, vocal: 4, viralSns: 5, variety: 3 },
      youtubeQuery: "NewJeans Official Ditto"
    },
    {
      id: "mei",
      name: "ME:I（ミーアイ）",
      ruby: "みーあい",
      enName: "ME:I",
      monogram: "ME:I",
      color: "#d44b7a",
      category: "kpop-global",
      era: "2024",
      origin: "日本",
      gender: "女性",
      debutYear: 2024,
      status: "活動中",
      agency: "LAPONE GIRLS",
      fanName: "YOU:ME（ユーミー）",
      concept: "『日プ女子』から生まれた「未来のアイドル」— 可愛さと鋭いダンスのハイブリッド",
      summary: "『PRODUCE 101 JAPAN THE GIRLS』の国民投票で誕生し、2024年4月『Click』でデビュー。初年度から日本レコード大賞新人賞・紅白初出場を達成",
      story:
        "グループ名には「新しい日本の世代を代表する未来のアイドル」の意味が込められている。デビュー前からアリーナ規模のファンコンサートを満員にし、弾けるポップセンスとサバイバル番組で培ったダンススキルで、令和ガールズシーンの主役の一角を担う",
      signatures: ["Click", "Hi-Five", "MUSE", "Sweetie"],
      milestones: ["2023年12月『日プ女子』より結成", "2024年4月『Click』でメジャーデビュー", "2024年末 日本レコード大賞新人賞＆紅白初出場"],
      styleProfile: { performance: 5, liveEnergy: 4, vocal: 4, viralSns: 5, variety: 4 },
      youtubeQuery: "ME:I Official Click"
    },
    {
      id: "hana",
      name: "HANA",
      ruby: "はな",
      enName: "HANA",
      monogram: "HANA",
      color: "#a82448",
      category: "kpop-global",
      era: "2024",
      origin: "日韓グローバル",
      gender: "女性",
      debutYear: 2025,
      status: "活動中",
      agency: "BMSG（ちゃんみなプロデュース）",
      fanName: "HONEYs（ハニーズ）",
      concept: "「身長・体重・年齢不問、ただ声と人生を見せて」— 『No No Girls』から咲いた実力派7人組",
      summary: "BMSG×ちゃんみなのガールズオーディション『No No Girls』を経て2025年誕生。プレデビュー曲『Drop』、デビュー曲『ROSE』で歌唱力と生き様を刻む",
      story:
        "過去に「No」を突きつけられてきた候補者が、ありのままの自分と向き合い開花する過程が日本中の共感を呼んだ。CHIKA、NAOKO、JISOO、YURI、MOMOKA、KOHARU、MAHINAの7名の生々しいボーカルとダンスは、「ガールズグループの新しい基準」として2025〜2026年の音楽シーンを席巻している",
      signatures: ["ROSE", "Drop", "Tiger", "Blue Jeans"],
      milestones: ["2025年1月 Kアリーナ横浜ファイナルで7名決定・『Drop』プレデビュー", "2025年4月『ROSE』でメジャーデビュー", "2025–2026年 音楽チャートとフェスで旋風"],
      styleProfile: { performance: 5, liveEnergy: 5, vocal: 5, viralSns: 5, variety: 3 },
      youtubeQuery: "HANA Official ROSE Drop"
    }
  ];

  /* ------------------------------------------------------------------------
     3. Major Lineage & Ecosystem Explorer (7 Ecosystems)
     ------------------------------------------------------------------------ */
  const LINEAGES = [
    {
      id: "lin-akimoto",
      title: "秋元康プロデュース系譜",
      subtitle: "おニャン子 → 48グループ → 坂道シリーズ",
      originYear: "1985 – 現在",
      dna: {
        core: "「成長の物語」「卒業・世代交代」「言語化されたコンセプト」",
        business: "専用劇場・握手会／ミーグリ・写真集・選抜制",
        fanCulture: "推しメン応援・期別ストーリー・コール文化"
      },
      description:
        "1985年のおニャン子クラブで確立した「大所帯・卒業・派生」の設計思想を、2005年のAKB48で劇場型エンターテインメントへ昇華。乃木坂46・櫻坂46・日向坂46の坂道シリーズへ発展し、日本の女性アイドル市場の背骨を形成した系譜",
      branches: [
        { name: "48グループ", detail: "AKB48を起点にSKE・NMB・HKT・NGT・STUおよびアジア各地へ展開した、地域密着・劇場型モデル" },
        { name: "坂道シリーズ", detail: "乃木坂46・櫻坂46・日向坂46。品格・表現力・多幸感と明確な世界観で差別化し、女性ファン層も大きく開拓" },
        { name: "卒業生プロデュース派生", detail: "指原莉乃プロデュースの=LOVE・≠ME・≒JOYなど、元トップアイドル自身が現代の推し心理を設計する新潮流" },
        { name: "メディアミックス", detail: "冠バラエティ番組×ファッション誌モデル×映画・舞台でメンバーの多面的な魅力を発信" }
      ],
      relatedGroupIds: ["onyanko", "akb48", "nogizaka46", "sakurazaka46", "hinatazaka46", "equal-love", "not-equal-me"]
    },
    {
      id: "lin-hellopro",
      title: "ハロー！プロジェクト系譜",
      subtitle: "モーニング娘。から続く生歌＆フォーメーションの名門",
      originYear: "1998 – 現在",
      dna: {
        core: "「徹底した生歌」「16ビートのリズム感」「高度なフォーメーション」",
        business: "全国ホールツアー・研修生育成・定期的な増員と卒業",
        fanCulture: "パフォーマンス職人への敬意・伝統的コール＆ジャンプ"
      },
      description:
        "つんく♂サウンドと研修生システムを基盤に、25年以上実力派アイドルを輩出し続ける名門。モーニング娘。、アンジュルム、Juice=Juice、つばきファクトリー、BEYOOOOONDS、OCHA NORMA、ロージークロニクルなどが切磋琢磨している。",
      branches: [
        { name: "モーニング娘。系譜", detail: "西暦を冠しながらメンバーを入れ替え続け、日本のグループアイドル最長級の歴史を更新" },
        { name: "ハロプロ研修生システム", detail: "小学生〜中高生が歌・ダンス・ステージマナーを実践的に学ぶ育成機関" },
        { name: "音楽性の幅広さ", detail: "ファンク、ディスコ、寸劇ポップ（BEYOOOOONDS）、本格ボーカル重視（Juice=Juice）まで多様" },
        { name: "「楽曲派」の聖地", detail: "生バンドや複雑なリズム展開で、音楽ファンからも長年高い信頼を集める" }
      ],
      relatedGroupIds: ["morning-musume"]
    },
    {
      id: "lin-jp-boys",
      title: "日本の男性アイドル＆ボーイズ系譜",
      subtitle: "STARTO・TOBE・EBiDAN・BMSG・LAPONEの群雄割拠",
      originYear: "1970s – 現在",
      dna: {
        core: "「王道エンタメ×テレビ力」と「本格ダンス＆ボーカル」の融合",
        business: "ファンクラブ・5大ドームツアー・配信オーディション・マルチ展開",
        fanCulture: "うちわ・ペンライト・担当制・圧倒的な遠征＆SNS応援力"
      },
      description:
        "光GENJI、SMAP、嵐と続く日本の男性アイドル史は、2020年代に大変革期を迎えた。Snow Man・SixTONES・なにわ男子・timeleszらSTARTO勢に加え、TOBE（Number_i）、BMSG（BE:FIRST）、LAPONE（JO1・INI）、EBiDAN（M!LK・超特急）が競い合う多極時代に入っている",
      branches: [
        { name: "STARTO系譜", detail: "テレビ・映画・舞台・ドーム演出の総合力で国民的認知を築く伝統と、タイプロ等の革新的な試み" },
        { name: "BMSG・TOBE系譜", detail: "アーティストの創作の自主性と世界標準サウンド（HIPHOP/R&B）を前面に打ち出す" },
        { name: "LAPONE系譜", detail: "『PRODUCE 101 JAPAN』の国民投票を起点に、K-POPの育成メソッドと日本の親和性を融合" },
        { name: "EBiDAN（スターダスト）", detail: "俳優業とライブアイドル性を掛け合わせ、超特急・M!LKら独自のファン文化を築く" }
      ],
      relatedGroupIds: ["hikaru-genji", "smap", "arashi", "snowman", "sixtones", "naniwa-danshi", "timelesz", "number-i", "jo1", "befirst", "milk"]
    },
    {
      id: "lin-stardust-live",
      title: "スターダスト＆ライブ・オルタナ系譜",
      subtitle: "ももクロ・でんぱ組・BiSH・BABYMETAL・とき宣",
      originYear: "2008 – 現在",
      dna: {
        core: "「ライブ現場の圧倒的熱量」「異ジャンル融合」「反骨と全力」",
        business: "対バンフェス（TIF等）・ワンマンツアー・ロックフェス越境",
        fanCulture: "MIX・ケチャ・サークル・ジャンルを超えた音楽愛"
      },
      description:
        "テレビ中心の王道ルートとは異なる「ライブ現場からの下剋上」を切り拓いた潮流。ももいろクローバーZの全力エンタメ、でんぱ組.incの秋葉原サブカル、BABYMETALのメタル融合、BiSHのパンク姿勢、超ときめき♡宣伝部のSNS王道回帰まで、自由な実験精神が息づく",
      branches: [
        { name: "STAR PLANET（スターダスト）", detail: "ももいろクローバーZを筆頭に、私立恵比寿中学、超ときめき♡宣伝部などライブ力に定評" },
        { name: "ロック／メタル越境系", detail: "BABYMETALやBiSHのように、アイドルとバンド文化の境界を溶かした革命児" },
        { name: "秋葉原・ライブハウス発", detail: "でんぱ組.incからHEROINES（iLiFE!）へ受け継がれる、ファンと距離の近い熱狂的な現場" },
        { name: "世界へのはみ出し表現", detail: "新しい学校のリーダーズのように、日本独自の制服美学と創作ダンスで世界を魅了する新系統" }
      ],
      relatedGroupIds: ["momoclo", "dempagumi", "babymetal", "bish", "tokisen", "ilife", "atarashii-gakko"]
    },
    {
      id: "lin-kawaii-lab",
      title: "KAWAII LAB.＆令和SNSバズ系譜",
      subtitle: "原宿カルチャー×自己肯定感×TikTok拡散設計",
      originYear: "2022 – 現在",
      dna: {
        core: "「NEW KAWAII」「自分を好きになる歌詞」「15秒で伝わるフック」",
        business: "SNSショート動画先行拡散・女性ファン向け衣装＆メイク・合同フェス",
        fanCulture: "踊ってみた投稿・推し活コーデ・メンバーカラーグッズ"
      },
      description:
        "アソビシステムが2022年に始動した『KAWAII LAB.』を中心に、令和中期の女性アイドル界を席巻する新潮流。FRUITS ZIPPER、CANDY TUNE、SWEET STEADY、CUTIE STREETらが、「可愛いは誰かに認められるためではなく自分で肯定するもの」という価値観でZ世代や子どもまで魅了した",
      branches: [
        { name: "FRUITS ZIPPER", detail: "『わたしの一番かわいいところ』で令和アイドルバズの方程式を確立したフラッグシップ" },
        { name: "CUTIE STREET ＆ 姉妹群", detail: "『かわいいだけじゃだめですか？』が即座に社会現象化。CANDY TUNE・SWEET STEADYらと巨大陣営を形成" },
        { name: "ファン共創型の拡散", detail: "覚えやすい手振り・セリフパートが視聴者のUGC（投稿動画）を生み、自然にテレビ・アリーナへ波及" },
        { name: "女性支持の拡大", detail: "同性から「憧れ・可愛い・元気をもらえる」と支持される設計が、現代の推し活市場を牽引" }
      ],
      relatedGroupIds: ["fruits-zipper", "cutie-street", "tokisen", "equal-love"]
    },
    {
      id: "lin-audition-next",
      title: "オーディション番組発・日韓融合系譜",
      subtitle: "Nizi Project・日プ・THE FIRST・No No Girls",
      originYear: "2019 – 現在",
      dna: {
        core: "「成長と葛藤の完全公開」「プロデューサー哲学」「世界基準の実力」",
        business: "YouTube／配信番組での事前ファン獲得・デビュー即アリーナ規模",
        fanCulture: "オーディション期からの応援（1pick文化）・高いスキルへの誇り"
      },
      description:
        "2020年代のヒットの震源地となった配信オーディション発グループ。候補者が涙と努力で殻を破る過程を視聴者と共有することで、デビュー時点で熱量の高いファンダムが完成する。JO1、NiziU、BE:FIRST、ME:I、2025年のHANAへと進化が続く。",
      branches: [
        { name: "PRODUCE 101 JAPAN 系", detail: "視聴者投票でメンバーを決定。JO1、INI、ME:I、IS:SUEなど国民的人気グループを連続輩出" },
        { name: "JYP日韓プロジェクト", detail: "『Nizi Project』発のNiziU・NEXZ。人柄と基礎力を重視する育成哲学で幅広い層に浸透" },
        { name: "BMSG オーディション群", detail: "SKY-HIの『THE FIRST』（BE:FIRST）や、ちゃんみなとの『No No Girls』（HANA）が既存の美意識を刷新" },
        { name: "既存グループ公開オーディション", detail: "timeleszの『タイプロ』のように、キャリアあるグループが公開審査で新メンバーを迎える新形態も誕生" }
      ],
      relatedGroupIds: ["jo1", "niziu", "befirst", "mei", "hana", "timelesz"]
    },
    {
      id: "lin-kpop",
      title: "K-POP 4大事務所＆グローバル系譜",
      subtitle: "HYBE・SM・JYP・YG・STARSHIPらが築く世界標準",
      originYear: "2000s – 現在",
      dna: {
        core: "「長期練習生育成」「多国籍編成」「世界同時リリース＆映像美学」",
        business: "カムバック周期・Weverse等のファンアプリ・ワールドスタジアムツアー",
        fanCulture: "チッケム（推しカメラ）・応援法（掛け声）・グローバル連動投票"
      },
      description:
        "東方神起らが切り拓いた日本市場から、BTS・BLACKPINK・TWICEが世界のメインストリームへ飛躍。SEVENTEEN、Stray Kids、aespa、IVE、LE SSERAFIM、NewJeansらが、高品質なMV・精密なダンス・多言語発信で21世紀の世界的ポップ産業を牽引している",
      branches: [
        { name: "HYBE マルチレーベル", detail: "BTS、SEVENTEEN、LE SSERAFIM、NewJeans、ILLITなど、独立レーベル制で多彩な世界観を展開" },
        { name: "SMエンタテインメント", detail: "東方神起、aespaなど、ボーカルと先進的なコンセプト・実験的サウンドの名門" },
        { name: "JYP / YG エンタテインメント", detail: "TWICE・Stray Kids・NiziUのJYP、BLACKPINKのYG。それぞれ鮮明な音楽カラーを持つ" },
        { name: "STARSHIP ほか新興勢力", detail: "IVEのように、時代感覚に合ったコンセプト設計で世界的ブレイクを起こす精鋭事務所も躍進" }
      ],
      relatedGroupIds: ["tvxq", "bts", "twice", "blackpink", "seventeen", "stray-kids", "ive", "le-sserafim", "aespa", "newjeans"]
    }
  ];

  /* ------------------------------------------------------------------------
     4. Idol & Oshi-katsu Glossary (16 Terms)
     ------------------------------------------------------------------------ */
  const GLOSSARY = [
    {
      term: "推し / 単推し・箱推し・DD",
      cat: "推し活基本",
      desc: "最も応援するメンバーやグループを「推し」と呼ぶ。1人だけを推す「単推し」、グループ全体を愛する「箱推し」、複数グループを幅広く楽しむ「DD（誰でも大好き）」など、応援スタイルは多様"
    },
    {
      term: "メンバーカラー（メンカラ）",
      cat: "ライブ文化",
      desc: "各メンバーに割り当てられた担当カラー。ペンライトの色を揃えたり、推し色コーデでライブに参戦したりする文化の要。戦隊ヒーロー的なわかりやすさから、ももクロ・男性アイドル文化で定着した。"
    },
    {
      term: "センター / 選抜・アンダー",
      cat: "グループ構造",
      desc: "楽曲フォーメーションの中央を担う象徴ポジションが「センター」。大人数グループでは、表題曲の歌唱メンバーを「選抜」、それ以外のメンバーによる独自ライブ編成を「アンダー」などと呼ぶ"
    },
    {
      term: "コール＆MIX（ミックス）",
      cat: "ライブ文化",
      desc: "曲の間奏やサビに合わせて客席が一体となって叫ぶ掛け声。「タイガー、ファイヤー…」に代表されるMIXやメンバー名のコール、K-POPの公式応援法など、ファンもステージ演出の一部になる"
    },
    {
      term: "レス（ファンサ）",
      cat: "ライブ文化",
      desc: "レスポンス／ファンサービスの略。ステージ上のアイドルが目を合わせる、手を振る、うちわの要望（ピース・指ハート等）に応えるなど、ファンに反応を返す瞬間"
    },
    {
      term: "カムバック（カムバ）",
      cat: "K-POP用語",
      desc: "K-POPで、新アルバムや新曲を携えて音楽番組・プロモーション活動を始めること。コンセプト写真公開→ティザー→MV公開→音楽番組出演という濃密な祝祭期間を指す"
    },
    {
      term: "チッケム（推しカメラ / Fancam）",
      cat: "K-POP用語",
      desc: "韓国語の「直撮（チッケム）」に由来し、グループ全体のカメラとは別に特定メンバー1人を最初から最後まで追う縦型・横型のフォーカス映像。ダンスの細部や表情管理を楽しめる"
    },
    {
      term: "特典会・チェキ会・ミーグリ",
      cat: "イベント",
      desc: "CD購入やライブ後にメンバーと直接交流できるイベント。ライブハウス系の2ショットチェキ撮影会から、オンライン1対1トークの「ミート＆グリート（ミーグリ）」まで形態が進化している"
    },
    {
      term: "卒業・継承・襲名",
      cat: "グループ構造",
      desc: "グループでの活動を終えて次の夢へ旅立つ「卒業」は、解散と異なり、グループ自体が新メンバーを迎えて歴史を繋ぐ日本独自のシステム。モーニング娘。やおニャン子クラブから広く定着した。"
    },
    {
      term: "楽曲派",
      cat: "音楽スタイル",
      desc: "ビジュアルや交流より、トラックの完成度・編曲・歌唱力・音楽的実験性を重視する楽しみ方。ハロプロ、Perfume、BABYMETAL、BiSH、K-POP勢などで語られやすい"
    },
    {
      term: "ケミ（ケミストリー）",
      cat: "推し活基本",
      desc: "グループ内の特定の2人組・3人組の相性や関係性の尊さ（Chemistryの略）。コンビ名・シンメ（シンメトリー配置のペア）などとともにファンダムで愛される"
    },
    {
      term: "生誕祭（センイル）",
      cat: "イベント",
      desc: "メンバーの誕生日を祝う特別公演やファン企画。会場をメンカラの花スタンドで彩るほか、K-POPでは「センイル（誕生日）広告」として駅やカフェでファン有志が祝賀展示を行う"
    },
    {
      term: "刀群舞（カルグンム）",
      cat: "パフォーマンス",
      desc: "ナイフのように鋭く一糸乱れぬシンクロダンス。指先の角度やジャンプの高さまで揃える練習量の結晶で、SEVENTEENや櫻坂46、K-POPグループの評価軸として頻出する"
    },
    {
      term: "NEW KAWAII / 自己肯定ポップ",
      cat: "令和トレンド",
      desc: "FRUITS ZIPPERらが提唱した、「決まった可愛さの枠にとらわれず、多様な個性をそのまま可愛いと肯定する」価値観。令和のSNSバズ楽曲に共通する前向きな時代精神"
    },
    {
      term: "1pick（ワンピック）",
      cat: "オーディション",
      desc: "『PRODUCE 101』などのサバイバルオーディション番組で、最終的に1人だけ選んで投票する「最推し候補生」。デビューメンバー決定を大きく左右する"
    },
    {
      term: "聖地巡礼・現場遠征",
      cat: "推し活基本",
      desc: "MVの撮影地やメンバーゆかりの土地を訪ねる「聖地巡礼」、全国アリーナや海外公演を追って旅する「遠征」。観光・地域経済にも大きな波及効果がある"
    }
  ];

  /* ------------------------------------------------------------------------
     5. Certification Quiz Questions (18 Questions; 10 drawn randomly)
     ------------------------------------------------------------------------ */
  const QUIZ_QUESTIONS = [
    {
      q: "1978年に後楽園球場で解散コンサートを行い、「親衛隊」やコール文化など日本のライブ応援の原型を築いた3人組は？",
      options: ["ピンク・レディー", "キャンディーズ", "Wink", "SPEED"],
      answer: 1,
      explanation: "キャンディーズはラン・スー・ミキの3人組。1978年4月の後楽園球場ファイナルカーニバルには約5万5千人が詰めかけた"
    },
    {
      q: "1985年に『夕やけニャンニャン』から誕生し、「会員番号・卒業・派生ユニット」という現代アイドル運営の原型を作ったグループは？",
      options: ["おニャン子クラブ", "モーニング娘。", "東京パフォーマンスドール", "CoCo"],
      answer: 0,
      explanation: "秋元康が企画・作詞に携わったおニャン子クラブの仕組みは、のちのAKB48や坂道シリーズに受け継がれた"
    },
    {
      q: "2005年12月に秋葉原で専用劇場をオープンし、「会いに行けるアイドル」のコンセプトで音楽産業を変革したグループは？",
      options: ["Perfume", "AKB48", "ももいろクローバーZ", "乃木坂46"],
      answer: 1,
      explanation: "AKB48劇場は2005年12月8日に秋葉原のドン・キホーテ8階で初日を迎え、2025年12月に20周年を達成した"
    },
    {
      q: "2014年以降、グループ名の末尾に「'26」のように西暦の下2桁を冠して活動し続けている名門グループは？",
      options: ["AKB48", "乃木坂46", "モーニング娘。", "超ときめき♡宣伝部"],
      answer: 2,
      explanation: "モーニング娘。は2014年（モーニング娘。'14）から毎年西暦表記を更新し、加入と卒業を重ねながら歴史を継承している"
    },
    {
      q: "2017年・2018年に『インフルエンサー』『シンクロニシティ』で日本レコード大賞2連覇を達成した坂道シリーズ第1弾グループは？",
      options: ["櫻坂46", "日向坂46", "乃木坂46", "=LOVE"],
      answer: 2,
      explanation: "乃木坂46はAKB48の公式ライバルとして2011年に結成され、2025年春に6期生が加入した"
    },
    {
      q: "指原莉乃がプロデュース・全曲作詞を手掛け、『青春\"サブリミナル\"』『絶対アイドル辞めないで』などで知られるグループは？",
      options: ["=LOVE（イコールラブ）", "FRUITS ZIPPER", "iLiFE!", "日向坂46"],
      answer: 0,
      explanation: "=LOVEは代々木アニメーション学院と指原莉乃のタッグで2017年にデビュー。女性ファンの支持が極めて高い"
    },
    {
      q: "アソビシステムのプロジェクト『KAWAII LAB.』から誕生し、『わたしの一番かわいいところ』でSNS革命を起こしたグループは？",
      options: ["超ときめき♡宣伝部", "FRUITS ZIPPER", "ME:I", "新しい学校のリーダーズ"],
      answer: 1,
      explanation: "FRUITS ZIPPERは2022年4月デビュー。後輩のCUTIE STREET（『かわいいだけじゃだめですか？』）らとともにNEW KAWAIIブームを牽引した"
    },
    {
      q: "BMSGとちゃんみなによるガールズグループオーディション『No No Girls』から2025年に誕生し、『ROSE』でメジャーデビューした7人組は？",
      options: ["ME:I", "NiziU", "HANA", "CUTIE STREET"],
      answer: 2,
      explanation: "HANAは『No No Girls』の最終審査を経て、2025年1月にプレデビュー曲『Drop』、4月にメジャーデビュー曲『ROSE』をリリースした"
    },
    {
      q: "2024年4月にSexy Zoneから改名し、Netflixでも配信された公開新メンバーオーディション『timelesz project』で話題を呼んだグループは？",
      options: ["Number_i", "timelesz", "SixTONES", "M!LK"],
      answer: 1,
      explanation: "timeleszはメンバー自らが審査に参加する公開オーディションを実施し、2025年2月に新体制を始動した"
    },
    {
      q: "2026年5月31日の東京ドーム公演を含むラストツアー『We are ARASHI』をもってグループ活動を終了した国民的5人組は？",
      options: ["SMAP", "光GENJI", "嵐", "V6"],
      answer: 2,
      explanation: "2020年末から活動休止していた嵐は、2025年5月に活動終了を発表し、2026年春の5大ドームツアーで完結した"
    },
    {
      q: "2025年末をもって結成25周年・メジャーデビュー20周年に区切りをつけ、2026年から「コールドスリープ（活動休止）」に入った3人組は？",
      options: ["BABYMETAL", "Perfume", "キャンディーズ", "BiSH"],
      answer: 1,
      explanation: "Perfumeは一度もメンバー交代せず25年間活動し、2026年よりコールドスリープ期間に入った"
    },
    {
      q: "全メンバーの兵役終了を経て、2026年3月20日に約3年9か月ぶりの7人完全体で正規5集『ARIRANG』をリリースした世界的グループは？",
      options: ["SEVENTEEN", "Stray Kids", "BTS", "東方神起"],
      answer: 2,
      explanation: "BTSは2025年6月までに全メンバーが転役し、2026年3月に完全体でカムバック、ワールドツアーを展開した"
    },
    {
      q: "K-POP用語で、グループ全体の映像とは別に特定メンバー1人だけを最初から最後まで追い続けるフォーカス映像のことを何と呼ぶ？",
      options: ["カムバック", "チッケム", "センイル", "ケミ"],
      answer: 1,
      explanation: "チッケム（直撮／Fancam）は推しの表情管理やダンスのニュアンスをじっくり鑑賞できる人気コンテンツ"
    },
    {
      q: "『楽器を持たないパンクバンド』を掲げ、2023年6月に東京ドーム公演で解散したWACK所属の6人組は？",
      options: ["でんぱ組.inc", "BABYMETAL", "BiSH", "ももいろクローバーZ"],
      answer: 2,
      explanation: "BiSHは『オーケストラ』『プロミスザスター』などでロックシーンとアイドルシーンを横断し、東京ドームで解散した"
    },
    {
      q: "13人のメンバーが楽曲制作から振付まで自ら手掛ける「自主制作アイドル」として知られ、ファンネームが『CARAT』のグループは？",
      options: ["Stray Kids", "SEVENTEEN", "JO1", "BE:FIRST"],
      answer: 1,
      explanation: "SEVENTEENはHIPHOP・VOCAL・PERFORMANCEの3チームからなり、一糸乱れぬ刀群舞とライブ力が世界的に評価されている"
    },
    {
      q: "2024年元日にデジタルシングル『GOAT』で世界同時配信デビューし、ファンネーム『iLYs』を持つTOBE所属の3人組は？",
      options: ["BE:FIRST", "Number_i", "Snow Man", "SixTONES"],
      answer: 1,
      explanation: "平野紫耀・神宮寺勇太・岸優太の3名によるNumber_iは、ヒップホップ色の強いサウンドとダンスで国内外のフェスにも進出している"
    },
    {
      q: "2024年夏に海外女性アーティストとして初めて日産スタジアム単独公演を成功させたJYP所属の9人組は？",
      options: ["BLACKPINK", "IVE", "TWICE", "aespa"],
      answer: 2,
      explanation: "TWICEは9人全員で再契約し、2024年7月に海外女性アーティスト史上初の日産スタジアム単独公演を満員で完走した"
    },
    {
      q: "『アイドルライフスターターパック』のコール楽曲がSNSと現場で爆発し、2025年8月に日本武道館ワンマンを実現したHEROINES所属グループは？",
      options: ["CUTIE STREET", "iLiFE!", "≠ME", "でんぱ組.inc"],
      answer: 1,
      explanation: "iLiFE!は「私(i)と貴方(!)で作るアイドルライフ」をテーマに、ライブハウス現場の熱量を武道館規模まで拡大した"
    }
  ];

  return {
    CATEGORY_META,
    AXIS_LABELS,
    ERAS,
    GROUPS,
    LINEAGES,
    GLOSSARY,
    QUIZ_QUESTIONS
  };
})();
