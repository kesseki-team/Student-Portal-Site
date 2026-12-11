const screen = document.getElementById('screen');
const navItems = [...document.querySelectorAll('.nav-item')];

const state = {
  route: 'welcome',
  history: [],
  courseDay: '月',
  courseView: '全体',
  courseSection: '履修',
  attendanceYear: 2,
  semester: 1,
  workCategory: 'すべて',
  jobKeyword: '',
  jobType: '新着順',
  workKeyword: '',
  courseKeyword: '',
  courseCategory: 'すべて',
  bookKeyword: '',
  bookCategory: 'すべて',
  noticeCategory: 'すべて',
  homeServices: ['github', 'figma', 'zoom'],
  customServices: [],
  serviceDraft: { name: '', url: '', icon: '', size: 50, x: 0, y: 0, position: '上' },
  points: 520,
  tickets: [],
  pointHistory: [
    { title: 'ログインボーナス', date: '今日', points: 5 },
    { title: '作品を閲覧', date: '今日', points: 5 }
  ],
  applicationDraft: null,
  showComments: false,
  showWorkSearch: false,
  bookId: 'python',
  savedJobs: [],
  savedWorks: [],
  registeredCourses: [],
  workId: 'portfolio',
  rewardCategory: 'すべて',
  workDraft: null,
  earnTab: 'すべて', historyTab: 'すべて', rankTab: '月間', themeTab: 'すべて', ticketTab: '利用可能', bookListTab: 'おすすめ', bookHistTab: '貸出中', myWorksTab: '審査中',
  lotteryDone: false, lotteryResult: 0, lotteryLog: [], watched: [], videoMore: false, loginDays: 3, loginClaimed: false, missionDone: [], surveyDone: false,
  themesOwned: [], lastTicket: null, useTicket: 0, returnTitle: '', lastLoan: null,
  followed: [], likedWorks: [], myPosts: [], currentPostId: '', reviewTarget: '', selTab: '進行中', selDetail: '',
  profile: { name: '山田 太郎', studentId: 'S123456', dept: '', bio: '', avatar: '' },
  selections: [
    { id: 'seed-techno', company: '株式会社Techno', title: 'Webエンジニア（新卒）', status: '一次面接 日程調整', tone: 'orange', when: '3日前に更新', note: '🗓 面接候補日：11/05(木) 14:00〜 オンライン', action: '日程を確認', memo: '' },
    { id: 'seed-creative', company: '株式会社クリエイティブ', title: 'Webデザイナー（インターン）', status: '書類・作品選考中', tone: 'purple', when: '1週間前', note: '', action: '詳細・メモ', memo: '' },
    { id: 'seed-future', company: '株式会社Future', title: 'システムエンジニア（新卒）', status: '選考終了', tone: 'gray', when: '2週間前', note: '今回は見送りとなりました', action: '詳細・メモ', memo: '', past: true }
  ],
  bookLoans: [
    { title: 'JavaScript入門', from: '2026/10/12', to: '2026/10/26', returned: false },
    { title: 'Webデザインの基本', from: '2026/09/20', to: '2026/10/04', returned: true },
    { title: 'Python基礎入門', from: '2026/09/05', to: '2026/09/19', returned: true },
    { title: 'データベース基礎', from: '2026/08/15', to: '2026/08/29', returned: true }
  ],
  jobId: 'studio',
  comments: [
    { name: '佐藤 健太', role: '', major: 'ゲームプログラミング科 1年', time: '1日前', text: 'ジャンプの浮遊感が絶妙で遊んでいて気持ちいいです！特に後半の連続ジャンプ地帯が最高でした👏', likes: 5 },
    { name: '高橋 誠', role: '講師', major: '', time: '2日前', text: 'Rigiddodyの慣性制御が非常によく練られていますね。コイン取得時のSEとパーティクル演出が加わると、ゲーム全体の爽快感がぐっと増すと思います！', likes: 8 },
    { name: '伊藤 珠奈', role: '', major: 'ゲームデザイン科 1年', time: '3日前', text: 'キャラクターの配色がシンプルで可愛いです！✨', likes: 3 }
  ],
  scheduleModes: ['オンライン', 'オンライン'],
  toastTimer: 0,
  assistantMessages: [{ role: 'ai', text: '今日もがんばろう！何か困ったことはある？' }]
};

// 作品ごとのコメント。作品内容に合わせて個別に表示する。
const WORK_COMMENTS = {
  game: [
    {name:'佐藤 健太',role:'',major:'ゲームプログラミング科 1年',time:'1日前',text:'ジャンプの浮遊感が自然で、操作していて気持ちいいです。ステージ後半の難易度の上がり方も好きです！',likes:5},
    {name:'高橋 誠',role:'講師',major:'',time:'2日前',text:'Rigidbody2Dの慣性制御が丁寧です。着地判定とジャンプ受付時間を調整すると、さらに操作性が高まりそうです。',likes:8}
  ],
  portfolio: [
    {name:'小林 美月',role:'',major:'Webデザイン科 1年',time:'1日前',text:'作品ごとに制作背景が整理されていて、得意分野が伝わりやすいです。プロフィールへの導線も見やすいですね。',likes:6},
    {name:'田中 亮',role:'講師',major:'',time:'3日前',text:'配色と余白のバランスが良いです。各作品に担当範囲や使用技術を加えると、採用担当者にも伝わりやすくなります。',likes:9}
  ],
  todo: [
    {name:'井上 悠斗',role:'',major:'アプリ開発科 1年',time:'1日前',text:'タスクの追加から完了まで迷わず操作できました。期限が近いタスクを色で分けるアイデアが便利です。',likes:4},
    {name:'山本 莉子',role:'',major:'アプリ開発科 1年',time:'2日前',text:'毎日のタスクを一覧で確認できるのが良いです。完了率の推移も見られると振り返りに使えそうです。',likes:3}
  ],
  model: [
    {name:'加藤 結衣',role:'',major:'CGクリエイター科 1年',time:'1日前',text:'モデルのシルエットがきれいです。面の流れが分かるワイヤーフレーム画像も見てみたいです。',likes:7},
    {name:'高橋 誠',role:'講師',major:'',time:'2日前',text:'形状のまとまりが良いですね。マテリアル設定とライティングの意図を説明に加えると、制作工程も伝わります。',likes:8}
  ],
  'star-runner': [
    {name:'松本 海斗',role:'',major:'ゲームプログラミング科 1年',time:'1日前',text:'星空と浮島の世界観が魅力的です。ジャンプの着地点が少し分かる演出があると初めてでも遊びやすそうです。',likes:5}
  ],
  'cafe-site': [
    {name:'森 七海',role:'',major:'Webデザイン科 1年',time:'2日前',text:'写真のトーンが統一されていて、喫茶店の落ち着いた雰囲気が伝わります。メニュー情報も探しやすいです。',likes:6}
  ],
  'study-planner': [
    {name:'佐藤 健',role:'',major:'アプリ開発科 1年',time:'1日前',text:'科目別に学習時間を記録できるのが便利です。週単位の目標と実績を並べて見られると続けやすそうです。',likes:4}
  ],
  'eco-city': [
    {name:'清水 陽菜',role:'',major:'CGクリエイター科 1年',time:'1日前',text:'緑地と建物の配置に一貫性があります。太陽光パネルの配置理由も説明されていて、コンセプトが伝わります。',likes:7}
  ],
  'maze-keeper': [
    {name:'山田 太郎',role:'',major:'ゲームプログラミング科 1年',time:'3日前',text:'マップの分岐が面白く、探索する楽しさがあります。敵の巡回ルートに変化があると、さらに緊張感が出そうです。',likes:3}
  ],
  'recipe-lab': [
    {name:'小林 美月',role:'',major:'Webデザイン科 1年',time:'1日前',text:'季節や食材から探せる設計が実用的です。材料の代替案も表示されると、より使いやすくなると思います。',likes:5}
  ],
  'campus-app': [
    {name:'伊藤 珠奈',role:'',major:'アプリ開発科 1年',time:'2日前',text:'教室名だけでなく設備からも検索できるのが便利です。現在地からの移動時間も出ると助かります。',likes:4}
  ],
  'robot-pet': [
    {name:'高橋 咲良',role:'',major:'CGクリエイター科 1年',time:'1日前',text:'丸みのあるフォルムで親しみやすいです。関節部分の構造も見られるターンテーブル画像があると良さそうです。',likes:6}
  ],
  'pixel-garden': [
    {name:'中村 陸',role:'',major:'ゲームプログラミング科 1年',time:'1日前',text:'ドット絵の色使いがかわいいです。季節で変わる植物の種類がもっと増えると、長く遊びたくなります。',likes:5}
  ],
  'photo-archive': [
    {name:'山本 莉子',role:'',major:'Webデザイン科 1年',time:'2日前',text:'年代と場所の両方から写真を探せるのが良いです。撮影場所を地図で見られる機能とも相性が良さそうです。',likes:4}
  ],
  'solar-district': [
    {name:'木村 葵',role:'',major:'CGクリエイター科 1年',time:'1日前',text:'屋上緑化と太陽光発電の配置が分かりやすいです。昼と夜の比較画像があると、街の提案として説得力が増しそうです。',likes:5}
  ]
};
const JOB_PDF_FILES = { 'brexa': 'job_brexa.pdf', 'creative': 'job_creative.pdf', 'future': 'job_future.pdf', 'nextwave': 'job_nextwave.pdf', 'atelier-note': 'job_atelier-note.pdf', 'cloudlink': 'job_cloudlink.pdf', 'pixel-support': 'job_pixel-support.pdf', 'devbridge': 'job_devbridge.pdf', 'game-studio': 'job_game-studio.pdf', 'techspark-intern': 'job_techspark-intern.pdf', 'mori-design-intern': 'job_mori-design-intern.pdf', 'brighthelp': 'job_brighthelp.pdf', 'dataworks': 'job_dataworks.pdf' };
function commentsForWork(workId) {
  return WORK_COMMENTS[workId] || [];
}


const schedule = {
  月: [
    { period: '1限', time: '9:00 - 10:30', name: 'データベース', room: '301教室', status: '出席', code: 'DB-201' },
    { period: '2限', time: '10:40 - 12:10', name: 'Webアプリ開発', room: '302教室', status: '未確認', code: 'WD-204' },
    { period: '3限', time: '13:00 - 14:30', name: 'ネットワーク基礎', room: 'オンライン', status: '予定', code: 'NW-202' }
  ],
  火: [
    { period: '1限', time: '9:00 - 10:30', name: 'プログラミング基礎', room: 'PC教室 2', status: '予定', code: 'PG-201' },
    { period: '2限', time: '10:40 - 12:10', name: 'デザイン基礎', room: 'デザイン室', status: '予定', code: 'DS-203' }
  ],
  水: [
    { period: '2限', time: '10:40 - 12:10', name: 'システム開発演習', room: 'PC教室 1', status: '予定', code: 'SE-202' },
    { period: '3限', time: '13:00 - 14:30', name: 'AI基礎', room: 'オンライン', status: '予定', code: 'AI-201' }
  ],
  木: [
    { period: '1限', time: '9:00 - 10:30', name: 'Web基礎', room: '301教室', status: '予定', code: 'WD-201' },
    { period: '3限', time: '13:00 - 14:30', name: 'キャリアデザイン', room: '204教室', status: '予定', code: 'CR-201' }
  ],
  金: [
    { period: '1限', time: '9:00 - 10:30', name: 'データベース', room: '301教室', status: '予定', code: 'DB-201' },
    { period: '2限', time: '10:40 - 12:10', name: 'Webアプリ開発', room: '302教室', status: '予定', code: 'WD-204' }
  ]
};

const todaySchedule = [
  { period: '1限', name: 'Webアプリ開発（講義）', count: 2, objective: '案件についての理解', content: '案件についての説明を受け、どの案件を担当するかを決める' },
  { period: '2限', name: 'プログラミング演習（実習）', count: 2, objective: '案件についての理解', content: '案件についての説明を受け、どの案件を担当するかを決める' }
];

const attendanceCourses = [
  { name: 'プログラミング基礎', attended: 11, total: 12, rate: 92 },
  { name: 'システム開発演習', attended: 9, total: 12, rate: 75 },
  { name: 'AI基礎', attended: 12, total: 12, rate: 100 },
  { name: 'データベース', attended: 7, total: 8, rate: 88 },
  { name: 'Webアプリ開発', attended: 8, total: 11, rate: 73 },
  { name: 'キャリアデザイン', attended: 6, total: 6, rate: 100 }
];

const attendanceByYear = {
  1: { rate: 88, attended: 28, total: 32, absences: 4 },
  2: { rate: 91, attended: 29, total: 32, absences: 3 }
};

const yearCourses = [
  { name: 'プログラミング基礎', attended: 11, total: 12, rate: 92 },
  { name: 'Web基礎', attended: 10, total: 12, rate: 83 },
  { name: 'データベース', attended: 12, total: 12, rate: 100 },
  { name: 'ネットワーク基礎', attended: 10, total: 12, rate: 83 },
  { name: 'デザイン基礎', attended: 9, total: 12, rate: 75 }
];

const PORTFOLIO_URL = 'works/portfolio.html'; // ← 自分のポートフォリオのURLに差し替えてください（例：https://example.com/）
const works = [
  { id: 'game', category: 'ゲーム', title: '2Dアクションゲーム', author: '山田 太郎', description: 'Unityで制作した2Dアクションゲームです。ぜひプレイしてください！', likes: 32, comments: 12, art: 'game', url: 'games/action2d.html' },
  { id: 'portfolio', category: 'Webサイト', title: 'ポートフォリオサイト', author: '鈴木 花子', description: '作品をまとめたポートフォリオサイトです。', likes: 45, comments: 8, art: 'portfolio', url: PORTFOLIO_URL },
  { id: 'todo', category: 'アプリ', title: 'ToDoアプリ', author: '佐藤 健', description: '毎日のタスクを管理するアプリです。', likes: 28, comments: 6, art: 'todo', url: 'works/todo.html' },
  { id: 'model', category: '3D・CG', title: '3Dモデリング作品', author: '高橋 咲良', description: '3Dモデリングの授業で制作しました。', likes: 51, comments: 10, art: 'model', url: 'works/model3d.html' },
  { id: 'star-runner', category: 'ゲーム', title: '星屑ランナー', author: '中村 陸', description: '夜空の浮島を駆け抜ける、横スクロール型の2Dアクションゲームです。ジャンプの操作感とステージのテンポを工夫しました。', likes: 24, comments: 7, art: 'game', url: 'games/star-runner.html' },
  { id: 'cafe-site', category: 'Webサイト', title: '喫茶店の紹介サイト', author: '小林 美月', description: '写真とタイポグラフィを中心に、街の喫茶店の雰囲気を紹介するWebサイトを制作しました。', likes: 37, comments: 5, art: 'portfolio', url: 'works/cafe-site.html' },
  { id: 'study-planner', category: 'アプリ', title: 'Study Planner', author: '井上 悠斗', description: '学習予定と日々の進捗を記録するアプリです。科目ごとの学習時間を見やすく整理しました。', likes: 19, comments: 4, art: 'todo', url: 'works/study-planner.html' },
  { id: 'eco-city', category: '3D・CG', title: '未来のエコシティ', author: '木村 葵', description: '緑地と再生可能エネルギーを取り入れた街の3Dコンセプトモデルです。', likes: 42, comments: 9, art: 'model', url: 'works/eco-city.html' },
  { id: 'maze-keeper', category: 'ゲーム', title: '迷宮の番人', author: '松本 海斗', description: '仕掛けを解きながら進む見下ろし型の探索ゲームです。敵の動きとマップ構成を工夫しました。', likes: 16, comments: 3, art: 'game', url: 'games/maze-keeper.html' },
  { id: 'recipe-lab', category: 'Webサイト', title: '季節のレシピノート', author: '山本 莉子', description: '旬の食材からレシピを探せるWebサイトです。スマートフォンで読みやすいレイアウトにしました。', likes: 29, comments: 6, art: 'portfolio', url: 'works/recipe-lab.html' },
  { id: 'campus-app', category: 'アプリ', title: 'Campus Map', author: '斎藤 颯', description: '校内の教室や設備を検索できるキャンパスマップの試作アプリです。目的地までの案内を表示します。', likes: 21, comments: 4, art: 'todo', url: 'works/campus-map.html' },
  { id: 'robot-pet', category: '3D・CG', title: 'ロボットペットの造形', author: '加藤 結衣', description: '親しみやすい形と色を意識して制作したオリジナルロボットの3Dモデルです。', likes: 34, comments: 8, art: 'model', url: 'works/robot-pet.html' },
  { id: 'pixel-garden', category: 'ゲーム', title: 'ピクセルガーデン', author: '石井 蓮', description: '小さな庭を育てていくドット絵のシミュレーションゲームです。季節ごとの変化を表現しました。', likes: 27, comments: 5, art: 'game', url: 'games/pixel-garden.html' },
  { id: 'photo-archive', category: 'Webサイト', title: 'まちの写真アーカイブ', author: '森 七海', description: '地域の風景写真を年代や場所から探せるギャラリーサイトです。', likes: 31, comments: 7, art: 'portfolio', url: 'works/photo-archive.html' },
  { id: 'solar-district', category: '3D・CG', title: 'ソーラータウン構想', author: '清水 陽菜', description: '屋上太陽光発電と緑化を取り入れた住宅街を3Dで表現しました。', likes: 23, comments: 4, art: 'model', url: 'works/solar-district.html' }
];

const jobs = [
  { id: 'brexa', company: '株式会社 BREXA', title: 'IT系総合職（新卒）', salary: '月給 210,000円', location: '東京都 港区（赤坂）', type: '正社員', art: 'office', description: 'ITサービスの企画・開発に携わる総合職です。' },
  { id: 'creative', company: '株式会社クリエイティブ', title: 'Webデザイナー（インターン）', salary: '時給 1,200円〜', location: '東京都 渋谷区', type: 'インターン', art: 'design', description: 'Webサイトやアプリのデザイン制作をサポートします。' },
  { id: 'future', company: '株式会社Future', title: 'システムエンジニア（新卒）', salary: '月給 25万〜35万円', location: '東京都 千代田区', type: '正社員', art: 'code', description: 'システム開発の設計・実装に携わるエンジニア職です。' },
  { id: 'nextwave', company: '株式会社ネクストウェーブ', title: 'Webエンジニア（新卒）', salary: '月給 260,000円〜', location: '東京都 新宿区', type: '正社員', art: 'code', description: '自社Webサービスの機能開発や改善に取り組むエンジニア職です。研修後はチームで設計・実装を担当します。' },
  { id: 'atelier-note', company: '株式会社アトリエノート', title: 'UIデザイナーアシスタント', salary: '時給 1,300円〜', location: '東京都 世田谷区（週2日〜）', type: 'インターン', art: 'design', description: 'アプリやWebサービスの画面制作、デザイン検証をサポートする長期インターンです。' },
  { id: 'cloudlink', company: '株式会社クラウドリンク', title: 'クラウド運用エンジニア（新卒）', salary: '月給 245,000円〜', location: '神奈川県 横浜市', type: '正社員', art: 'office', description: 'クラウド環境の監視・運用から自動化まで、チームで段階的に学べる職種です。' },
  { id: 'pixel-support', company: 'ピクセルサポート株式会社', title: '社内ヘルプデスク', salary: '時給 1,250円〜', location: '東京都 品川区（週3日〜）', type: 'アルバイト', art: 'office', description: '社内のPCやアカウントに関する問い合わせ対応、機器のセットアップを行います。' },
  { id: 'devbridge', company: '株式会社デブブリッジ', title: 'アプリケーションエンジニア（新卒）', salary: '月給 255,000円〜', location: '東京都 中央区', type: '正社員', art: 'code', description: '業務システムやスマートフォンアプリの開発に参加します。入社後の技術研修とメンター制度があります。' },
  { id: 'game-studio', company: 'スタジオ・ノヴァ株式会社', title: 'ゲーム開発プログラマー（新卒）', salary: '月給 240,000円〜', location: '東京都 中野区', type: '正社員', art: 'office', description: 'ゲーム内機能の実装や動作検証を担当します。C#やUnityの学習経験を活かせる募集です。' },
  { id: 'techspark-intern', company: '株式会社テックスパーク', title: 'フロントエンド開発インターン', salary: '時給 1,400円〜', location: '東京都 渋谷区（週2日〜）', type: 'インターン', art: 'code', description: 'Webサービスの画面開発やテストをチームで経験する長期インターンです。' },
  { id: 'mori-design-intern', company: '森デザインラボ', title: 'Web制作アシスタント', salary: '時給 1,250円〜', location: '東京都 杉並区（週2日〜）', type: 'インターン', art: 'design', description: 'Webページの更新、画像の準備、表示確認など制作チームの補助を行います。' },
  { id: 'brighthelp', company: 'ブライトヘルプ株式会社', title: 'PCキッティング・サポート', salary: '時給 1,300円〜', location: '東京都 江東区（週3日〜）', type: 'アルバイト', art: 'office', description: '学校や企業向けPCの初期設定、ソフトウェアのインストール、簡単な問い合わせ対応を行います。' },
  { id: 'dataworks', company: '株式会社データワークス', title: 'データ活用エンジニア（新卒）', salary: '月給 265,000円〜', location: '東京都 品川区', type: '正社員', art: 'code', description: 'データの加工や可視化を通じて、企業の業務改善を支援するエンジニア職です。' }
];

const books = [
  { title: 'JavaScript入門', author: '田中 祐介', category: 'IT・プログラミング', status: '貸出中', place: '返却予定 6月20日', art: 'book-yellow' },
  { title: 'Webデザインの基本', author: '佐藤 花子', category: 'デザイン', status: '貸出可', place: '図書館 2F', art: 'book-green' },
  { title: 'Python実践入門', author: '鈴木 一郎', category: 'IT・プログラミング', status: '貸出可', place: '図書館 1F', art: 'book-blue' },
  { title: 'データベース基礎', author: '高橋 直樹', category: 'IT・プログラミング', status: '貸出中', place: '返却予定 11月5日', art: 'book-gray' },
  { title: 'Python基礎入門', author: '佐藤 健', category: 'IT・プログラミング', status: '貸出可', place: '図書館 1F', art: 'book-navy' }
];

const services = [
  { id: 'github', name: 'GitHub' },
  { id: 'figma', name: 'Figma' },
  { id: 'zoom', name: 'Zoom' },
  { id: 'moodle', name: 'Moodle' }
];

const rewards = [
  { id: 'teacher-gift', category: 'プレゼント', name: '先生からのプレゼント', description: '先生から素敵なものがもらえます', points: 300, icon: '🎁' },
  { id: 'school-visit', category: '体験入学', name: '体験入学（1時間）', description: '日時・内容は決まり次第お知らせします', points: 400, icon: '🏫' },
  { id: 'sticker', category: 'グッズ', name: '滋慶オリジナル ステッカーセット', description: '', points: 500, icon: '✦' },
  { id: 'keyholder', category: 'グッズ', name: '滋慶オリジナル アクリルキーホルダー', description: '', points: 700, icon: '◇' },
  { id: 'notepen', category: 'グッズ', name: '滋慶オリジナル ノート＆ペンセット', description: '', points: 800, icon: '✎' },
  { id: 'mug', category: 'グッズ', name: '滋慶オリジナル マグカップ', description: '', points: 1000, icon: '☕' },
  { id: 'tote', category: 'グッズ', name: '滋慶オリジナル トートバッグ', description: '', points: 1500, icon: '👜' },
  { id: 'hoodie', category: 'グッズ', name: '滋慶オリジナル パーカー', description: '', points: 3000, icon: '▣' },
  { id: 'dark', category: 'テーマ', name: 'ダークモード', description: '', points: 200, icon: '◐' },
  { id: 'summer', category: 'テーマ', name: 'アイコンセット（夏ver.）', description: '', points: 150, icon: '☀' }
];

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

function avatarArtwork() {
  return '<img src="assets/home-avatar.png" alt="">';
}

function profileArtwork() {
  if (state.profile.avatar) return `<img src="${state.profile.avatar}" alt="プロフィールアイコン" style="width:100%;height:100%;object-fit:cover">`;
  return `<svg viewBox="0 0 120 120" aria-hidden="true">
    <circle cx="60" cy="60" r="60" fill="#e8f3ff"/>
    <circle cx="60" cy="43" r="20" fill="#9fc6f2"/>
    <path d="M21 112c2-23 16-36 39-36s37 13 39 36" fill="#9fc6f2"/>
  </svg>`;
}

function serviceArtwork(id) {
  const artwork = {
    github: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.34-3.8-1.34-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.71 2.62 1.22 3.26.93.1-.72.4-1.22.71-1.5-2.5-.29-5.12-1.25-5.12-5.57 0-1.23.44-2.24 1.16-3.03-.12-.29-.5-1.49.1-3.1 0 0 .95-.3 3.1 1.16a10.76 10.76 0 0 1 5.64 0c2.16-1.46 3.1-1.16 3.1-1.16.62 1.61.23 2.81.12 3.1.72.79 1.15 1.8 1.15 3.03 0 4.33-2.63 5.28-5.14 5.56.4.35.76 1.04.76 2.1v3.1c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" fill="currentColor"/></svg>`,
    figma: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 2h4v6H8a3 3 0 1 1 0-6Zm4 0h4a3 3 0 1 1 0 6h-4V2Zm-4 6h4v6H8a3 3 0 1 1 0-6Zm4 0h4a3 3 0 1 1 0 6 3 3 0 0 1-3-3V8Zm0 6h-4a3 3 0 1 0 3 3v-3Z" fill="#a259ff"/><path d="M8 2a3 3 0 0 0 0 6h4V2H8Z" fill="#f24e1e"/><path d="M12 2h4a3 3 0 1 1 0 6h-4V2Z" fill="#ff7262"/><path d="M8 8a3 3 0 1 0 0 6h4V8H8Z" fill="#a259ff"/><path d="M12 8h4a3 3 0 1 1 0 6h-4V8Z" fill="#1abcfe"/><path d="M8 14a3 3 0 1 0 3 3v-3H8Z" fill="#0acf83"/></svg>`,
    zoom: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="15" height="16" rx="4" fill="currentColor"/><path d="m17 9 5-3v12l-5-3" fill="currentColor"/><path d="M7 9h5m-2.5-2.5v5" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    moodle: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#f08a2e"/><path d="M6.5 16V9h2l.3 1.1a3 3 0 0 1 2.4-1.3c1.1 0 1.8.5 2.2 1.4a3.1 3.1 0 0 1 2.7-1.4c1.8 0 2.8 1.2 2.8 3.2V16h-2.3v-3.8c0-1-.4-1.5-1.2-1.5s-1.5.7-1.5 1.8V16h-2.3v-3.8c0-1-.4-1.5-1.2-1.5s-1.5.7-1.5 1.8V16H6.5Z" fill="#fff"/></svg>`
  };
  return artwork[id] || '';
}

function portalIcon(name) {
  const paths = {
    edit: '<path d="m4 16.5-.8 4.3 4.3-.8L20 7.5 16.5 4 4 16.5Z"/><path d="m14.8 5.7 3.5 3.5"/>',
    bell: '<path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
    points: '<circle cx="8" cy="8" r="5"/><circle cx="16" cy="16" r="5"/><path d="M8 5.5v5m-1.5-3h3m5 7v5m-1.5-3h3"/>',
    ticket: '<path d="M4 8a3 3 0 0 0 0 6v4h16v-4a3 3 0 0 1 0-6V4H4v4Z"/><path d="M12 6v2m0 2v2m0 2v2"/>',
    book: '<path d="M5 4h14v16H5z"/><path d="M8 8h8m-8 4h8m-8 4h5"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.7 9a2.4 2.4 0 1 1 4.2 1.6c-1.2 1.1-1.9 1.4-1.9 3m0 3h.01"/>',
    bookmark: '<path d="M6 4h12v17l-6-4.2L6 21V4Z"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 13h18"/>',
    logout: '<path d="M10 4H5v16h5m4-4 4-4-4-4m4 4H9"/>'
  };
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths[name] || ''}</g></svg>`;
}

function workArtwork(kind, detail = false, id = kind) {
  if (["star-runner", "cafe-site", "study-planner", "eco-city", "maze-keeper", "recipe-lab", "campus-app", "robot-pet", "pixel-garden", "photo-archive", "solar-district"].includes(id)) return `<img src="assets/work-${id}.svg" alt="">`;
  if (String(kind).startsWith('post-')) { const pp = state.myPosts.find(x => 'post-' + x.id === kind); return pp && pp.imageData ? `<img src="${pp.imageData}" alt="">` : '<img src="assets/work-game.png" alt="">'; }
  if (detail && kind === 'game') return '<img src="assets/work-game-detail.png" alt="">';
  const source = {
    game: 'work-game.png',
    portfolio: 'work-portfolio.png',
    todo: 'work-todo.png',
    model: 'work-model.png'
  }[kind] || 'work-game.png';
  return `<img src="assets/${source}" alt="">`;
}

function jobArtwork(kind, id) {
  if (["brexa", "creative", "future", "nextwave", "atelier-note", "cloudlink", "pixel-support", "devbridge", "game-studio", "techspark-intern", "mori-design-intern", "brighthelp", "dataworks"].includes(id)) return `<img src="assets/job-${id}.svg" alt="">`;
  const source = {
    office: 'job-office.png',
    design: 'job-design.png',
    code: 'job-code.png'
  }[kind] || 'job-office.png';
  return `<img src="assets/${source}" alt="">`;
}

function navigate(route, replace = false) {
  if (state.route === 'exchange-complete' && route !== state.route) {
    if (state.history[state.history.length - 1] === route) state.history.pop();
  } else if (!replace && state.route !== route) state.history.push(state.route);
  state.route = route;
  render();
}

function goBack() {
  state.route = state.history.pop() || 'home';
  render();
}

function heading(title, subtitle = '') {
  return `
    <div class="screen-heading">
      <h1 class="screen-title">${title}</h1>
      ${subtitle ? `<p class="screen-subtitle">${subtitle}</p>` : ''}
    </div>
  `;
}

function backToolbar(title) {
  return `
    <div class="screen-toolbar">
      <button class="back-button" type="button" data-action="back" aria-label="戻る">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <h1 class="screen-title">${title}</h1>
    </div>
  `;
}

function actionButton(label, route, extraClass = '') {
  return `<button class="action-button ${extraClass}" type="button" data-route="${route}">${label}</button>`;
}

function welcomeScreen() {
  return `<div class="portal-welcome-screen">
    <div class="welcome-brand"><span class="welcome-mark">✦</span><strong>学生ポータル</strong></div>
    <div class="welcome-campus-art" aria-hidden="true"><svg viewBox="0 0 360 300" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="welcomeSky" x2="0" y2="1"><stop stop-color="#9cddff"/><stop offset="1" stop-color="#eaf8ff"/></linearGradient></defs><rect width="360" height="300" fill="url(#welcomeSky)"/><circle cx="65" cy="55" r="28" fill="#fff" opacity=".9"/><path d="M0 206 48 158l45 40 45-58 62 60 50-49 110 76v73H0Z" fill="#7bbd73"/><path d="M65 120h236v125H65z" fill="#f7fbff"/><path d="M48 120h270v14H48z" fill="#d8e8f4"/><path d="M83 146h42v43H83zm62 0h42v43h-42zm62 0h42v43h-42zm62 0h22v43h-22z" fill="#8ccbe9"/><path d="M156 190h56v55h-56z" fill="#b8d6e7"/><path d="M0 246h360v54H0z" fill="#d9e5d1"/><path d="M0 267h360" stroke="#b5c8b0" stroke-width="3"/></svg></div>
    <div class="welcome-copy"><h1>学生生活を、もっと便利に。</h1><p>大学の情報、友達、学び、おトクな特典を<br>ひとつのアプリで。</p></div>
    <div class="welcome-actions"><button class="figma-primary-button" type="button" data-route="signup">はじめる</button><button class="welcome-login-link" type="button" data-route="login">すでにアカウントをお持ちの方</button></div>
  </div>`;
}

function signupScreen() {
  return `<div class="auth-flow-screen">${backToolbar('新規登録')}<p class="auth-lead">学生情報を入力してください</p><form class="auth-form" data-form="signup">
    <label>学籍番号<input class="text-field" name="studentId" required placeholder="例）123456"></label>
    <label>氏名<input class="text-field" name="name" required placeholder="例）山田 太郎"></label>
    <label>生年月日<input class="text-field" name="birth" type="date" required></label>
    <label>メールアドレス<input class="text-field" name="email" type="email" required placeholder="sample@school.ac.jp"></label>
    <button class="figma-primary-button" type="submit">登録する</button></form><button class="auth-link" type="button" data-route="login">すでにアカウントをお持ちの方はログイン</button></div>`;
}

function signupCompleteScreen() {
  return `<div class="auth-complete-screen"><div class="auth-complete-check">✓</div><h1>登録が完了しました</h1><p>これよりアプリをご利用いただけます</p><button class="figma-primary-button" type="button" data-route="login">ログイン</button></div>`;
}

function passwordResetScreen() {
  return `<div class="auth-flow-screen reset-screen">${backToolbar('パスワード再設定')}<div class="reset-illustration">🔐</div><p class="auth-lead">登録したメールアドレスを入力してください。<br>パスワード再設定用のメールを送信します。</p><form class="auth-form" data-form="password-reset"><label>メールアドレス<input class="text-field" type="email" name="email" required placeholder="例：sample@school.ac.jp"></label><button class="figma-primary-button" type="submit">再設定メールを送信</button></form><button class="auth-link" type="button" data-route="login">ログイン画面に戻る ›</button></div>`;
}

function aiAssistantScreen() {
  return `<div class="figma-detail ai-assistant-screen">${backToolbar('みらいちゃん（AIサポート）')}<div class="ai-character"><div class="ai-avatar">✦</div><h2>みらいちゃん</h2><p>学生生活をサポートするAIアシスタントです。</p></div><div class="ai-chat-log">${state.assistantMessages.map(m => `<div class="ai-message ${m.role==='user'?'from-user':''}">${escapeHtml(m.text)}</div>`).join('')}</div><form class="ai-chat-form" data-form="assistant"><input name="message" required placeholder="質問を入力..." aria-label="質問を入力"><button type="submit" aria-label="送信">➤</button></form><p class="ai-disclaimer">※ AIの回答は参考情報です。重要な手続きは学校へ確認してください。</p></div>`;
}

function loginScreen() {
  return `
    <div class="figma-login">
      <div class="login-brand">
        <div class="login-emblem" aria-hidden="true">
          <svg viewBox="0 0 40 40"><path d="M20 5 7 11v9c0 8 5 13 13 16 8-3 13-8 13-16v-9L20 5Z" fill="#fff"/><path d="m13 20 5 5 10-11" fill="none" stroke="#3188f5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div>
        <h1>学生ポータル</h1>
        <p>Student Portal</p>
      </div>
      <p class="login-tagline">学びも、遊びも、<br>このアプリから。</p>
      <form class="figma-login-form" data-form="login">
        <label class="login-input"><span aria-hidden="true">♙</span><input id="student-id" name="studentId" autocomplete="username" placeholder="学籍IDを入力" required></label>
        <label class="login-input"><span aria-hidden="true">♙</span><input id="password" name="password" type="password" autocomplete="current-password" placeholder="パスワードを入力" required></label>
        <button class="figma-primary-button" type="submit">ログイン</button>
        <button class="login-help" type="button" data-route="password-reset">パスワードを忘れた方はこちら</button>
      </form>
      <div class="campus-art" aria-hidden="true">
        <svg viewBox="0 0 360 170" preserveAspectRatio="xMidYMid slice">
          <defs><linearGradient id="campus-sky" x2="0" y2="1"><stop stop-color="#bfe7ff"/><stop offset="1" stop-color="#f8fcff"/></linearGradient></defs>
          <rect width="360" height="170" fill="url(#campus-sky)"/>
          <path d="M0 104c29-20 46-19 71-5 24-31 60-30 84-5 23-25 52-24 76-5 28-23 63-18 83 11 19-17 32-19 46-12v82H0z" fill="#fff" opacity=".8"/>
          <path d="M0 145h360v25H0z" fill="#73b55e"/><path d="M68 79h228v75H68z" fill="#f3f7f9"/><path d="M54 85h255v9H54z" fill="#d4e5ef"/>
          <path d="M82 100h28v29H82zm43 0h28v29h-28zm43 0h28v29h-28zm43 0h28v29h-28zm43 0h20v29h-20z" fill="#83c7eb"/>
          <path d="M150 130h48v24h-48z" fill="#d9e8ef"/><path d="M0 154h360" stroke="#57934a" stroke-width="5"/>
        </svg>
      </div>
    </div>
  `;
}

function homeScreen() {
  const pinnedServices = services.filter(service => state.homeServices.includes(service.id));
  return `
    <div class="figma-home">
      <section class="home-welcome">
        <div class="home-greeting"><p>おはよう、</p><h1>${escapeHtml(state.profile.name)}さん</h1><small>今日もがんばりましょう！</small></div>
        <div class="home-avatar">${avatarArtwork()}</div>
        <button class="home-bell" type="button" data-route="notifications" aria-label="お知らせ">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </section>
      <div class="home-metrics">
        <article class="home-metric"><span>残り単位</span><strong>18<small>単位</small></strong></article>
        <button class="home-metric point-metric" type="button" data-route="points"><span>保有ポイント</span><strong><i aria-hidden="true">●</i>${fmt(state.points)}<small>pt</small></strong><em>ポイントを見る</em></button>
      </div>
      <section class="home-section schedule-panel">
        <div class="home-section-heading"><h2>今日の予定</h2><button type="button" data-route="schedule">もっと見る</button></div>
        ${todaySchedule.map(lesson => `<button class="home-schedule-row" type="button" data-course="${lesson.name}"><span>${lesson.period}</span><strong>${lesson.name}</strong>${lesson.status==='出席'?'<em>● 出席</em>':''}</button>`).join('')}
      </section>
      <section class="home-section services-panel">
        <div class="home-section-heading"><h2>よく使うサービス</h2></div>
        <div class="quick-services">
          ${pinnedServices.map(service => `<button type="button" data-open-url="${SERVICE_URLS[service.id] || ''}"><span class="service-logo ${service.id}">${serviceArtwork(service.id)}</span><small>${service.name}</small></button>`).join('')}
          ${state.customServices.map(service => `<button type="button" data-open-url="${escapeHtml(service.url || '')}"><span class="service-logo custom-service">${service.icon ? `<img src="${service.icon}" alt="">` : ''}</span><small>${escapeHtml(service.name)}</small></button>`).join('')}
          <button type="button" class="add-service" data-route="service-add" aria-label="サービスを追加">＋</button>
        </div>
      </section>
    </div>
  `;
}

function todayScheduleScreen() {
  return `<div class="figma-detail schedule-screen prototype-schedule">
    <h1 class="schedule-page-title">今日の予定</h1>
    <div class="schedule-list">${todaySchedule.map((lesson,index) => `<article class="schedule-card">
      <h2>${lesson.period} ${lesson.name}</h2>
      <div class="schedule-detail-grid">
        <fieldset class="schedule-format">
          <legend>授業形式</legend>
          ${['オンライン','対面'].map(mode => `<label><input type="radio" name="schedule-mode-${index}" value="${mode}" data-schedule-mode="${index}" ${state.scheduleModes[index]===mode?'checked':''}><span>${mode}</span></label>`).join('')}
        </fieldset>
        <div class="schedule-count"><strong>コマ数</strong><span>${lesson.count}<small>コマ目</small></span></div>
      </div>
      <div class="schedule-overview"><strong>授業概要</strong><p>到達目標：${lesson.objective}<br>授業内容：${lesson.content}</p></div>
    </article>`).join('')}</div>
  </div>`;
}

function courseSectionTabs() {
  return `<div class="course-section-tabs" role="tablist" aria-label="履修・出席">
    ${['履修','出席'].map(section => `<button type="button" role="tab" aria-selected="${state.courseSection===section}" class="${state.courseSection===section?'is-active':''}" data-course-section="${section}">${section}</button>`).join('')}
  </div>`;
}

function courseScreen() {
  const stats = {
    '全体': { earned: 72, total: 90, required: 90, hours: 1080, totalHours: 3400 },
    '1学期': { earned: 36, total: 45, required: 90, hours: 540, totalHours: 1700 },
    '2学期': { earned: 36, total: 45, required: 90, hours: 540, totalHours: 1700 }
  }[state.courseView] || { earned: 72, total: 90, required: 90, hours: 1080, totalHours: 3400 };
  const rate = Math.round(stats.earned / stats.total * 100);
  return `
    <div class="figma-course">
      <div class="portal-brand"><span class="portal-mark" aria-hidden="true"><svg viewBox="0 0 40 40"><rect width="40" height="40" rx="9" fill="currentColor"/><path d="M20 7c-5.8 7.4-9 11.6-9 16.1a9 9 0 0 0 18 0C29 18.6 25.8 14.4 20 7Z" fill="#fff"/></svg></span><span><strong>学生ポータル</strong><small>Student Portal</small></span></div>
      ${backToolbar('履修・単位情報')}
      <div class="figma-tabs" role="tablist" aria-label="学期">
        ${['全体','1学期','2学期'].map(term => `<button class="${state.courseView===term?'is-active':''}" type="button" role="tab" aria-selected="${state.courseView===term}" data-course-view="${term}">${term}</button>`).join('')}
      </div>
      <section class="credit-panel">
        <div class="credit-ring" style="--credit-rate:${rate}%"><div><span>取得単位</span><strong>${stats.earned}<small>/${stats.total}単位</small></strong><em>${rate}.0%</em></div></div>
        <div class="credit-facts"><article><small>卒業要件（必要単位数）</small><strong>${stats.required}<small>単位以上</small></strong></article><article><small>残り単位</small><strong>${stats.required-stats.earned}<small>単位</small></strong></article></div>
      </section>
      <section class="hours-panel">
        <h2><span aria-hidden="true">◷</span> 授業時間数</h2>
        <div class="hours-numbers"><div><small>取得済み</small><strong>${stats.hours.toLocaleString()}<small>時間</small></strong></div><div><small>必要</small><strong>${stats.totalHours.toLocaleString()}<small>時間以上</small></strong></div></div>
        <div class="hours-track"><span style="width:${Math.min(100, stats.hours/stats.totalHours*100)}%"></span></div>
        <small class="hours-remaining">残り ${(stats.totalHours-stats.hours).toLocaleString()}時間</small>
      </section>
      <section class="year-status">
        <h2>年次ごとの履修状況</h2>
        ${[['1年次','30/34単位','630時間'],['2年次','30/34単位','630時間'],['3年次','12/34単位','252時間']].map(([year,credits,hours]) => `<button type="button" class="year-status-row" ${year[0]==='3'?'data-route="grades"':`data-year="${year[0]}"`}><strong>${year}</strong><span>${credits}<small>（${hours}）</small></span><i>›</i></button>`).join('')}
      </section>
    </div>
  `;
}

function courseEntryScreen() {
  return `<div class="figma-course course-entry-screen">
    <div class="portal-brand"><span class="portal-mark" aria-hidden="true"><svg viewBox="0 0 40 40"><rect width="40" height="40" rx="9" fill="currentColor"/><path d="M20 7c-5.8 7.4-9 11.6-9 16.1a9 9 0 0 0 18 0C29 18.6 25.8 14.4 20 7Z" fill="#fff"/></svg></span><span><strong>学生ポータル</strong><small>Student Portal</small></span></div>
    <h1 class="page-title">履修・出席</h1>
    <p class="course-entry-intro">確認したい内容を選んでください。</p>
    <div class="course-entry-cards">
      <button type="button" class="course-entry-card" data-route="course">
        <small>単位・授業情報</small><strong>履修 <span>›</span></strong><p>取得単位・授業時間・履修科目を確認</p>
      </button>
      <button type="button" class="course-entry-card" data-route="attendance-home">
        <small>出欠・授業スケジュール</small><strong>出席 <span>›</span></strong><p>今日の授業・出席率・出欠履歴を確認</p>
      </button>
    </div>
    <p class="course-entry-note">単位の確認は「履修」、出欠の確認は「出席」へ。</p>
  </div>`;
}

function courseRegistrationScreen() {
  const options = [
    { name: 'Webアプリ開発', category: '選択', teacher: '山田先生', time: '火曜 2限' },
    { name: 'プログラミング応用', category: '必修', teacher: '佐藤先生', time: '木曜 3限' },
    { name: 'データ分析入門', category: '必修', teacher: '田中先生', time: '金曜 1限' }
  ].filter(course =>
    (state.courseCategory === 'すべて' || course.category === state.courseCategory) &&
    `${course.name} ${course.teacher}`.includes(state.courseKeyword)
  );
  return `
    ${backToolbar('履修登録')}
    <p class="screen-subtitle">2026年度 後期の履修希望を登録できます。</p>
    <form class="search-wrap" data-form="course-search"><input class="text-field" name="keyword" value="${escapeHtml(state.courseKeyword)}" placeholder="科目名・先生で検索"><button class="search-button" type="submit">検索</button></form>
    <div class="filter-chips">${['すべて','必修','選択'].map(category => `<button class="filter-chip ${state.courseCategory===category?'is-active':''}" type="button" data-course-category="${category}">${category}</button>`).join('')}</div>
    ${options.map((course,index) => `<article class="catalog-card"><div class="card-topline"><span class="category-tag">${course.category}</span><span class="muted-text">${index+1}単位</span></div><h2>${course.name}</h2><p>担当：${course.teacher} ${course.time}</p><button class="outline-button" type="button" data-register-course="${course.name}">${state.registeredCourses.includes(course.name)?'追加済み':'履修希望に追加'}</button></article>`).join('') || '<div class="empty-state">該当する科目がありません。</div>'}
  `;
}

function attendanceHome() {
  return `<div class="figma-course attendance-screen">
    <div class="portal-brand"><span class="portal-mark" aria-hidden="true"><svg viewBox="0 0 40 40"><rect width="40" height="40" rx="9" fill="currentColor"/><path d="M20 7c-5.8 7.4-9 11.6-9 16.1a9 9 0 0 0 18 0C29 18.6 25.8 14.4 20 7Z" fill="#fff"/></svg></span><span><strong>学生ポータル</strong><small>Student Portal</small></span></div>
    ${backToolbar('出席')}
    <p class="screen-subtitle">今日の授業と出席状況を確認</p>
    <section class="panel today-panel" aria-labelledby="today-title">
      <h2 class="section-title" id="today-title">今日の授業</h2>
      <p class="today-date">11月13日（金）</p>
      <div class="lesson-row"><span class="lesson-name">1限 データベース</span><span class="status-pill">出席</span><span class="lesson-time">9:00 - 10:30</span></div>
      <div class="lesson-row"><span class="lesson-name">2限 Webアプリ開発</span><span class="status-pill pending">未確認</span><span class="lesson-time">10:40 - 12:10</span></div>
    </section>
    <button class="link-panel" type="button" data-route="course-list" aria-label="科目ごとの出席状況を見る">
      <span class="link-panel-copy"><strong>科目ごとの出席状況</strong><small>出席率・欠席回数・出席履歴を確認</small></span><span class="chevron">›</span>
    </button>
    <section class="panel year-panel"><h2 class="section-title">年次別の出席率</h2><div class="year-grid">
      ${[1,2].map(year => `<button class="year-card" type="button" data-year="${year}" aria-label="${year}年次の出席状況"><span class="year-label">${year}年次</span><span class="year-rate">${attendanceByYear[year].rate}%</span></button>`).join('')}
    </div></section>
  </div>`;
}

function courseCard(course, compact = false) {
  return `<article class="${compact ? 'year-course' : 'course-card'}"><h3 class="course-title">${course.name}</h3>
    <div class="course-meta"><span>出席 ${course.attended}/${course.total}回</span><span>欠席 ${course.total-course.attended}回</span></div>
    ${compact ? '' : `<div class="progress-row" aria-label="出席率 ${course.rate}%"><span class="progress-track"><span class="progress-fill ${course.rate >= 90 ? 'teal' : ''}" style="width:${course.rate}%"></span></span><span class="progress-label">${course.rate}%</span></div>`}
  </article>`;
}

function attendanceCourseList() {
  return `${backToolbar('科目ごとの出席状況')}<p class="section-caption">授業ごとの出席回数と出席率</p><div class="course-list">${attendanceCourses.map(course => courseCard(course)).join('')}</div>`;
}

function yearDetailScreen() {
  const data = attendanceByYear[state.attendanceYear];
  return `
    ${backToolbar(`${state.attendanceYear}年次の出席`)}
    <div class="term-tabs" role="tablist" aria-label="学期">
      ${[1,2].map(semester => `<button class="term-tab ${state.semester===semester?'is-active':''}" type="button" role="tab" aria-selected="${state.semester===semester}" data-semester="${semester}">${semester}学期</button>`).join('')}
    </div>
    <section class="panel summary-panel"><h2 class="section-title">${state.attendanceYear}年次の出席率</h2><strong class="summary-rate">${data.rate}%</strong><div class="summary-detail"><span>出席 ${data.attended}回 / 全${data.total}回</span><span>欠席 ${data.absences}回</span></div></section>
    <h2 class="section-title">科目ごとの出席状況</h2><div class="year-course-list">${yearCourses.map(course => courseCard(course,true)).join('')}</div>
  `;
}

function courseDetailScreen() {
  const name = state.selectedCourse || 'データベース';
  const course = attendanceCourses.find(item => item.name === name) || attendanceCourses[0];
  return `
    ${backToolbar('授業詳細')}
    <section class="detail-hero"><span class="category-tag">2026年度 前期</span><h2>${escapeHtml(name)}</h2><p>担当：山田先生 ｜ ${state.courseDay}曜 ${schedule[state.courseDay]?.[0]?.period || '1限'}</p></section>
    <section class="panel summary-panel"><h2 class="section-title">出席状況</h2><strong class="summary-rate">${course.rate}%</strong><div class="summary-detail"><span>出席 ${course.attended}/${course.total}回</span><span>欠席 ${course.total-course.attended}回</span></div></section>
    <h2 class="section-title">授業情報</h2><div class="settings-list"><div class="list-row static-row"><span>教室</span><strong>301教室</strong></div><div class="list-row static-row"><span>授業時間</span><strong>90分</strong></div><div class="list-row static-row"><span>授業資料</span><strong>資料を確認 ›</strong></div></div>
  `;
}

function workListScreen() {
  const list = works.filter(work => (state.workCategory === 'すべて' || work.category === state.workCategory) && work.title.includes(state.workKeyword));
  return `
    <div class="figma-works">
      <div class="works-heading"><h1 class="page-title">学生作品</h1><button type="button" class="works-search-toggle" data-action="toggle-work-search" aria-label="作品を検索">⌕</button></div>
      ${state.showWorkSearch ? `<form class="works-search-form" data-form="works"><input name="keyword" value="${escapeHtml(state.workKeyword)}" placeholder="作品を検索" aria-label="作品を検索"><button type="submit">検索</button></form>` : ''}
      <div class="figma-tabs work-tabs" role="tablist" aria-label="作品カテゴリ">
        ${['すべて','ゲーム','Webサイト','アプリ','3D・CG'].map(category => `<button class="${state.workCategory===category?'is-active':''}" type="button" role="tab" aria-selected="${state.workCategory===category}" data-category="${category}">${category}</button>`).join('')}
      </div>
      <div class="work-grid">${list.map(work => `
        <article class="figma-work-card" data-visual="${work.id}">
          <button class="work-card-open" type="button" data-work="${work.id}">
            <div class="work-art">${workArtwork(work.art, false, work.id)}</div>
            <strong>${work.title}</strong>
            <span class="work-author"><i>${escapeHtml(work.author.slice(0,1))}</i>${work.author}</span>
          </button>
          <div class="work-stats"><button type="button" data-like="${work.id}" class="like-btn ${state.likedWorks.includes(work.id)?'is-liked':''}" aria-label="いいね ${work.likes}">${state.likedWorks.includes(work.id)?'♥':'♡'} <span>${work.likes}</span></button><button type="button" data-work-comments="${work.id}" aria-label="コメント ${work.comments}">▢ <span>${work.comments}</span></button></div>
        </article>
      `).join('') || '<div class="empty-state">該当する作品がありません。</div>'}</div>
      <button class="figma-primary-button post-work" type="button" data-route="work-post">＋ 作品を投稿する</button>
    </div>
  `;
}

function workDetailScreen() {
  const work = works.find(item => item.id === state.workId) || works[0];
  const workComments = commentsForWork(work.id);
  const firstComment = workComments[0];
  return `
    <div class="work-detail-view" data-visual="${work.id}">
      <header class="work-detail-header">
        <button type="button" data-action="back" aria-label="戻る">‹</button><h1>作品詳細</h1>
        <button type="button" data-work-bookmark="${work.id}" aria-label="作品を保存">${iconBookmark(state.savedWorks.includes(work.id))}</button>
        <button type="button" data-share="work:${work.id}" aria-label="共有">${iconShare()}</button>
      </header>
      <div class="work-detail-scroll">
        <div class="work-detail-media" data-open-work="${work.id}" role="button" tabindex="0" aria-label="デモを開く" style="cursor:pointer">${workArtwork(work.art, true, work.id)}</div>
        <h2 class="work-detail-title">${work.title}</h2>
        <p class="work-detail-meta">投稿日: ${work.date} ・ 閲覧数: ${fmt(work.views)}</p>
        <div class="work-tag-list">${(work.tags || (work.id === 'game' ? ['Unity','2D','C#','横スクロール'] : [work.category, '作品'])).map(tag => `<span>${tag}</span>`).join('')}</div>
        <section class="work-author-card"><span class="work-author-avatar">${escapeHtml(work.author.slice(0,1))}</span><div><strong>${work.author}</strong><small>${work.id.startsWith('post-') && state.profile.dept ? escapeHtml(state.profile.dept) : escapeHtml(work.category)}</small></div><button type="button" class="follow-btn ${state.followed.includes(work.author)?'is-following':''}" data-follow="${escapeHtml(work.author)}">${state.followed.includes(work.author)?'フォロー済み':'フォロー'}</button></section>
        <section class="work-description"><h3>作品概要</h3><p>${work.id === 'game' ? 'UnityのRigidbody2Dを使ってジャンプの慣性や空中制御の心地よさにこだわった横スクロール型プラットフォーマーです。ステージ内のコインをすべて集めてゴールを目指します。' : work.description}</p>${work.id === 'game' ? '<p class="work-instructions">【操作方法】← →：移動 / スペースキー：ジャンプ</p>' : ''}</section>
        ${workLinkCard(work)}<section class="detail-comments"><button type="button" class="detail-comments-heading" data-action="show-comments">コメント (${work.comments}) <span>すべて見る ›</span></button>
          ${firstComment ? `<article><i>${escapeHtml(firstComment.name.slice(0,1))}</i><div><strong>${escapeHtml(firstComment.name)} <small>${escapeHtml(firstComment.time)}</small></strong><p>${escapeHtml(firstComment.text)}</p></div></article>` : ''}
        </section>
      </div>
      <footer class="work-detail-footer"><button type="button" data-like="${work.id}" class="like-btn ${state.likedWorks.includes(work.id)?'is-liked':''}" aria-label="いいね ${work.likes}">${state.likedWorks.includes(work.id)?'♥':'♡'}<small>${work.likes}</small></button><button type="button" data-action="show-comments" aria-label="コメント ${work.comments}">▢<small>${work.comments}</small></button>${work.url ? `<button type="button" class="play-work-button" data-open-work="${work.id}">${openLabel(work)}</button>` : '<button type="button" class="play-work-button" disabled>作品リンク未登録</button>'}</footer>
      ${state.showComments ? `<div class="work-comments-overlay">
        <section class="work-comments-sheet" aria-label="コメント">
          <div class="sheet-handle" aria-hidden="true"></div>
          <div class="comments-sheet-heading"><h2>コメント <small>${work.comments}</small></h2><button type="button" data-action="close-comments" aria-label="閉じる">×</button></div>
          <div class="comments-sheet-list">${workComments.map(comment => `<article><i class="comment-avatar">${escapeHtml(comment.name.slice(0,1))}</i><div><strong>${escapeHtml(comment.name)} ${comment.role?`<b>${escapeHtml(comment.role)}</b>`:''} <small>${escapeHtml(comment.time)}</small></strong>${comment.major?`<small class="comment-major">${escapeHtml(comment.major)}</small>`:''}<p>${escapeHtml(comment.text)}</p><div class="comment-actions"><button type="button" data-notice="コメントにいいねしました。">♡ ${comment.likes}</button><button type="button" data-notice="返信機能は今回のデモでは準備中です。">返信する</button></div></div></article>`).join('')}</div>
          <form class="comment-form" data-form="comment"><i class="comment-avatar">山</i><input name="comment" placeholder="温かいコメントを送ろう..." aria-label="コメントを入力"><button class="send-button" type="submit" aria-label="コメントを送信">➤</button></form>
        </section>
      </div>` : ''}
    </div>
  `;
}

function workPostScreen() {
  const d = state.workDraft || {};
  return `<div class="work-post-view">
    <header class="work-post-header"><button type="button" data-action="back">閉じる</button><h1>作品の投稿</h1><button type="button" data-action="save-work-draft">下書き保存</button></header>
    <form class="work-post-form" data-form="work-post">
      <label class="work-upload-label">サムネイル画像 <b>*</b>
        <label class="work-upload-box" for="work-thumbnail"><span class="work-upload-preview">${d.imageData?`<img src="${d.imageData}" alt="サムネイルプレビュー">`:'＋'}</span><strong>画像をタップしてアップロード</strong><small>16:9 比率推奨（最大10MB / JPG, PNG）</small></label>
        <input id="work-thumbnail" name="thumbnail" type="file" accept="image/png,image/jpeg" hidden>
      </label>
      <label class="work-field">作品タイトル <b>*</b><small>0/40</small><input name="title" maxlength="40" required value="${escapeHtml(d.title||'')}" placeholder="例）Cyber Dash : Neon City"></label>
      <label class="work-field">作品リンク・プレイURL <b>*</b><input name="url" type="url" required value="${escapeHtml(d.url||'')}" placeholder="https://unityroom.com/games/..."><small>unityroom、GitHub Pages、itch.ioなどのURLに対応</small></label>
      <fieldset class="work-field"><legend>開発ツール・ジャンルタグ</legend><div class="work-tag-options">${['Unity','C#','3Dアクション','Blender','Web','アプリ'].map(t=>`<label><input type="checkbox" name="tags" value="${t}" ${(d.tags||['Unity','C#']).includes(t)?'checked':''}><span>${t}</span></label>`).join('')}</div></fieldset>
      <label class="work-field">作品の詳細・操作説明 <b>*</b><textarea name="description" rows="5" required placeholder="制作期間：約2ヶ月（個人制作）\n操作方法：WASDで移動、スペースでジャンプ\n作品のこだわりや説明を入力してください。">${escapeHtml(d.description||'')}</textarea></label>
      <fieldset class="work-field"><legend>公開範囲</legend><label class="work-visibility"><input type="radio" name="visibility" value="学内生・講師に限定公開" checked> 学内生・講師に限定公開</label></fieldset>
      <button class="figma-primary-button full-width" type="submit">この内容で作品を投稿する</button>
    </form></div>`;
}
function workReviewScreen() {
  const d=state.workDraft||{};
  return `<div class="work-result-view"><div class="work-result-symbol">✓</div><h1>作品を審査中です</h1><p>講師または管理者による安全確認・動作確認を行っています</p><div class="work-review-steps"><span>受付完了<br><small>本日 09:41</small></span><i></i><span>審査中<br><small>1〜2営業日以内</small></span><i></i><span>公開・掲載<br><small>完了後に通知</small></span></div><p class="work-review-note">💡 審査が完了すると、アプリ内通知とメールでお知らせします</p><h2>提出した作品 <small>審査待ち</small></h2><article class="work-review-card"><strong>${escapeHtml(d.title||'作品タイトル')}</strong><small>${escapeHtml((d.tags||[]).join(' / '))}</small><small>提出ID: #PRJ-2026-8812</small></article><p>審査中も内容の下書き編集・再提出が可能です</p><button class="outline-button full-width" data-route="work-post">投稿内容を編集する（下書きに戻す）</button><button class="outline-button full-width" data-route="my-works">投稿した作品の審査状況を見る</button><button class="tk-demo" type="button" data-action="approve-post" data-post="${state.currentPostId}">（デモ）審査OKにする</button><button class="figma-primary-button full-width" data-route="works">ホームに戻る</button></div>`;
}
function workPostedScreen() {
 const d=state.workDraft||{};
 return `<div class="work-result-view"><div class="work-result-symbol">✓</div><h1>作品の投稿が完了しました！</h1><p>学内タイムラインに公開され、フィードバックを受け取れます</p><span class="work-published-badge">公開中</span><article class="work-review-card"><strong>${escapeHtml(d.title||'作品タイトル')}</strong><small>あなた • 学内生・講師に限定公開</small><small>${escapeHtml((d.tags||[]).join(' / '))}</small><p>${escapeHtml(d.url||'')}</p></article><button class="figma-primary-button full-width" data-route="my-works">投稿した作品を見る</button><button class="outline-button full-width" data-route="works">ホーム（タイムライン）に戻る</button></div>`;
}

function jobListScreen() {
  const filtered = jobs.filter(job =>
    (state.jobType === 'すべて' || state.jobType === '新着順' || job.type === state.jobType) &&
    `${job.company} ${job.title} ${job.location}`.toLowerCase().includes(state.jobKeyword.toLowerCase())
  );
  return `
    <div class="figma-jobs">
      <div class="screen-toolbar"><h1>求人情報</h1></div>
      <form class="job-search" data-form="jobs"><span aria-hidden="true">⌕</span><input name="keyword" value="${escapeHtml(state.jobKeyword)}" placeholder="Webエンジニア" aria-label="求人を検索"></form>
      <div class="figma-tabs job-tabs" role="tablist" aria-label="求人種別">
        ${['新着順','正社員','アルバイト','インターン'].map(type => `<button class="${state.jobType===type?'is-active':''}" type="button" role="tab" aria-selected="${state.jobType===type}" data-job-filter="${type}">${type}</button>`).join('')}
      </div>
      <div class="job-list">${filtered.map(job => `
        <article class="figma-job-card" data-visual="${job.id}">
          <button class="job-card-open" type="button" data-job="${job.id}">
            <div class="job-art">${jobArtwork(job.art, job.id)}</div>
            <div class="job-card-copy"><strong>${job.company}${state.applied.includes(job.id) ? '<b class="applied-badge">応募済み</b>' : ''}</strong><span>${job.title}</span><em>◉ ${job.salary}</em><small>⌖ ${job.location}</small></div>
          </button>
          <button class="job-more" type="button" data-job="${job.id}">詳しく見る</button>
        </article>
      `).join('') || '<div class="empty-state">該当する求人がありません。</div>'}</div>
    </div>
  `;
}

function jobGuideScreen() {
  const job = jobs.find(item => item.id === state.jobId) || jobs[0];
  return `<div class="job-guide-view">
    <header class="job-detail-header"><button type="button" data-action="back" aria-label="戻る">‹</button><h1>応募方法・手続き案内</h1></header>
    <div class="job-guide-scroll">
      <section class="job-guide-company"><span class="job-company-mark">${jobArtwork(job.art, job.id)}</span><div><strong>${job.id === 'brexa' ? '株式会社 BREXA Communications' : escapeHtml(job.company)}</strong><small>${job.id === 'brexa' ? 'IT系職種（総合職）' : escapeHtml(job.title)} / ${escapeHtml(job.type)}</small></div></section>
      <section class="job-guide-steps"><h2>エントリー完了までの3ステップ</h2>
        <article><i>1</i><div><strong>提出書類を準備する</strong><p>エントリーシート / 卒業見込証明書 / 成績証明書</p><button type="button" data-open-pdf="certificate">▤ 証明書発行の手順 ↗</button></div></article>
        <article><i>2</i><div><strong>キャリアセンターへ応募連絡</strong><p>学校推薦枠や進捗確認のため、担任または就職担当スタッフへ応募意思を伝えます。</p></div></article>
        <article><i>3</i><div><strong>企業への書類提出・面接へ</strong><p>求人票の案内に従って書類を送付・面接試験へ。</p></div></article>
        <button class="job-pdf-link" type="button" data-open-pdf="job:${job.id}">▤ 詳しい応募要領（求人票PDF）を開く ↗</button>
      </section>
      <section class="job-guide-contact"><h2>就職・選考の相談窓口</h2><strong>学内キャリアサポート室（本館1F）</strong><p>TEL: 03-XXXX-XXXX（平日 9:00〜17:00）</p><button type="button" data-notice="相談予約は今回のデモでは準備中です。">💬 キャリアセンターに相談予約する</button></section>
    </div>
    <footer class="job-guide-footer"><button type="button" data-action="submit-school-application">応募を学校に登録する</button></footer>
  </div>`;
}

function jobApplicationScreen() {
  const job = jobs.find(item => item.id === state.jobId) || jobs[0];
  return `<div class="figma-detail job-application-screen">${backToolbar('応募情報入力')}
    <div class="application-job-summary"><strong>${job.company}</strong><span>${job.title}</span></div>
    <p class="screen-subtitle">応募に必要な情報を入力してください。</p>
    <form class="application-form" data-form="job-application">
      <label>氏名<input name="name" value="山田 太郎" required></label>
      <label>メールアドレス<input name="email" type="email" placeholder="example@email.com" required></label>
      <label>電話番号<input name="phone" type="tel" placeholder="090-0000-0000" required></label>
      <label>自己PR<textarea name="message" rows="4" placeholder="自己PRを入力"></textarea></label>
      <button class="figma-primary-button" type="submit">入力内容を確認する</button>
    </form>
  </div>`;
}

function jobApplicationConfirmScreen() {
  const application = state.applicationDraft || {};
  const job = jobs.find(item => item.id === state.jobId) || jobs[0];
  return `<div class="figma-detail job-application-screen">${backToolbar('応募内容確認')}
    <div class="application-job-summary"><strong>${job.company}</strong><span>${job.title}</span></div>
    <div class="application-confirm-list">
      ${[['氏名',application.name],['メールアドレス',application.email],['電話番号',application.phone],['自己PR',application.message || '未入力']].map(([label,value]) => `<div><small>${label}</small><strong>${escapeHtml(value || '')}</strong></div>`).join('')}
    </div>
    <button class="figma-primary-button" type="button" data-action="submit-application">応募を確定する</button>
    <button class="application-edit-button" type="button" data-action="back">入力画面に戻る</button>
  </div>`;
}

function jobApplicationCompleteScreen() {
  const job = jobs.find(item => item.id === state.jobId) || jobs[0];
  return `<div class="job-complete-view">
    <button class="job-complete-close" type="button" data-route="jobs" aria-label="閉じる">×</button>
    <div class="job-complete-mark">✓</div><h1>応募登録が完了しました！</h1>
    <p>学校の就職管理システムにエントリー情報が送信されました</p>
    <section class="job-complete-card"><small>受付番号：#BX-20261023</small><div class="job-guide-company"><span class="job-company-mark">${jobArtwork(job.art, job.id)}</span><div><strong>${job.id === 'brexa' ? '株式会社 BREXA Communications' : escapeHtml(job.company)}</strong><small>${job.id === 'brexa' ? 'IT系職種（総合職）' : escapeHtml(job.title)} / ${escapeHtml(job.type)}</small></div></div></section>
    <section class="job-complete-card"><h2>今後の流れ・準備事項</h2><p><i>✓</i><span><strong>担任・就職担当への報告</strong><small>担任教員へ登録完了の旨を伝え、推薦枠等の確認を行います。</small></span></p><p><i>•</i><span><strong>応募書類の最終チェック</strong><small>エントリーシート等の添削・印刷の準備を進めておきましょう。</small></span></p><small>💡 選考の進捗や通知は「マイページ」から確認できます</small></section>
    <footer><button type="button" data-route="selection">選考状況・応募管理を確認する</button><button type="button" data-route="jobs">求人一覧に戻る</button></footer>
  </div>`;
}

function profileScreen() {
  const entries = [
    ['プロフィール編集','profile-edit','edit'],
    ['通知設定','notification-settings','bell'],
    ['選考状況・応募管理','selection','briefcase'],
    ['保存した求人・作品','saved','bookmark'],
    ['ポイント','points','points'],
    ['保有チケット','tickets','ticket'],
    ['SIW図書','books-hub','book'],
    ['投稿した作品','my-works','edit']
  ];
  return `
    <div class="figma-profile">
      <h1 class="page-title">マイページ</h1>
      <button class="profile-summary" type="button" data-route="profile-edit"><span class="profile-avatar">${profileArtwork()}</span><span><strong>${escapeHtml(state.profile.name)}</strong><small>学生ID：${escapeHtml(state.profile.studentId)}</small>${state.profile.dept ? `<small>${escapeHtml(state.profile.dept)}</small>` : ''}</span><i>›</i></button>
      <div class="profile-menu">
        ${entries.map(([label,route,icon]) => `<button type="button" data-route="${route}"><span class="profile-icon">${portalIcon(icon)}</span><strong>${label}</strong><i>›</i></button>`).join('')}
      </div>
      <div class="profile-menu profile-secondary">
        <button type="button" data-route="help"><span class="profile-icon">${portalIcon('help')}</span><strong>ヘルプ・お問い合わせ</strong><i>›</i></button>
        <button type="button" data-action="logout"><span class="profile-icon">${portalIcon('logout')}</span><strong>ログアウト</strong></button>
      </div>
      <button class="reset-demo" type="button" data-action="reset-demo">デモの状態を最初に戻す</button>
    </div>
  `;
}

function notificationsScreen() {
  const notifications = [
    ...state.extraNotices.map(n => ({ ...n, time: relTime(n.at) })),
    { title: '明日の授業について', time: '明日 10:00', text: 'Webアプリ開発の授業が実施されます。', icon: '▣', color: 'blue', category: '授業' },
    { title: 'ポイント獲得', time: '今日 9:30', text: '本日のミッションを達成しました！', icon: '◉', color: 'gold', category: 'その他' },
    { title: '新着作品', time: '2時間前', text: '「2Dアクションゲーム」が投稿されました。', icon: '▧', color: 'blue', category: 'その他' },
    { title: '求人情報', time: '4時間前', text: '新しい求人情報が追加されました。', icon: '▣', color: 'blue', category: 'その他' },
    { title: 'システムメンテナンス', time: '8/15 22:00〜8/16 2:00', text: 'サービスを一時停止します。', icon: '＋', color: 'red', category: '学校' }
  ];
  const filtered = notifications.filter(item => state.noticeCategory === 'すべて' || item.category === state.noticeCategory);
  return `<div class="figma-detail">${backToolbar('お知らせ')}
    <div class="figma-tabs notice-tabs" role="tablist" aria-label="お知らせカテゴリ">${['すべて','授業','学校','その他'].map(tab => `<button class="${state.noticeCategory===tab?'is-active':''}" type="button" role="tab" aria-selected="${state.noticeCategory===tab}" data-notice-tab="${tab}">${tab}</button>`).join('')}</div>
    <div class="notification-list">
      ${filtered.map(({ title,time,text,icon,color }) => `<article class="notification-row"><span class="notification-icon ${color}">${icon}</span><div><strong>${title}</strong><small>${time}</small><p>${text}</p></div></article>`).join('')}
    </div>
  </div>`;
}

function notificationSettingsScreen() {
  return `${backToolbar('通知設定')}<p class="screen-subtitle">受け取りたいお知らせを設定できます。</p><div class="settings-list">${[['授業・履修のお知らせ',true],['出席状況の通知',true],['作品へのコメント',true],['求人情報',false],['学校からのお知らせ',true]].map(([label,checked]) => `<label class="toggle-row"><span>${label}</span><input type="checkbox" ${checked?'checked':''}><i></i></label>`).join('')}</div><button class="figma-primary-button full-width" type="button" data-notice="通知設定を保存しました。">設定を保存</button>`;
}

function pointHistoryScreen() {
  return `<div class="figma-detail">${backToolbar('ポイント履歴')}${tabsHtml([['すべて'],['獲得'],['利用']],state.historyTab,'data-hist-tab')}
    <div class="point-balance-row"><span>現在のポイント</span><strong>${state.points}<small> pt</small></strong></div>
    <div class="point-history-list">${histList().map(entry => `<article><span class="point-history-icon">●</span><div><strong>${escapeHtml(entry.title)}</strong><small>${escapeHtml(entry.date)}</small></div><em class="${entry.points<0?'is-spent':''}">${entry.points>0?'+':''}${entry.points}pt</em></article>`).join('') || '<p class="empty-state">ポイント履歴はありません。</p>'}</div>
  </div>`;
}

function rewardsScreen() {
  const categories=['すべて','プレゼント','体験入学','グッズ','テーマ'];
  const shown=rewards.filter(r=>state.rewardCategory==='すべて'||r.category===state.rewardCategory);
  return `<div class="figma-detail rewards-screen">${backToolbar('ポイント交換')}
    <div class="figma-tabs reward-tabs" role="tablist" aria-label="特典カテゴリ">${categories.map(c=>`<button type="button" role="tab" aria-selected="${state.rewardCategory===c}" class="${state.rewardCategory===c?'is-active':''}" data-reward-category="${c}">${c}</button>`).join('')}</div>
    <p class="reward-note">${({ 'すべて': '特典は学校が用意するものです。他社ポイントへの移行・換金には対応していません。受け取りや参加の手続きは、学校の窓口です。', 'プレゼント': '先生から素敵なものがもらえます。中身は受け取るときのお楽しみです。', '体験入学': '1時間ほどの体験入学に参加できます。日時や内容は決まり次第お知らせします。', 'グッズ': '滋慶学園グループのオリジナルグッズと交換できます。受け取りは学校の窓口です。', 'テーマ': 'アプリ内で使える特典です。受け取りは不要です。' })[state.rewardCategory]}</p>
    <div class="reward-list">${shown.map(reward=>`<article class="reward-card"><span class="reward-icon reward-${reward.id}">${reward.icon}</span><div><strong>${reward.name}</strong>${reward.description?`<small>${reward.description}</small>`:''}<em>${reward.points.toLocaleString('ja-JP')}pt</em></div><button type="button" data-redeem="${reward.id}" ${state.points<reward.points?'disabled':''}>交換する</button></article>`).join('')}</div>
  </div>`;
}

function ticketGuideScreen() {
  return `
    <div class="ticket-guide-view">
      <header class="ticket-guide-header">
        <h1>チケットの使い方</h1>
        <button type="button" data-action="back" aria-label="閉じる">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 7l10 10M17 7L7 17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
          </svg>
        </button>
      </header>

      <div class="ticket-guide-scroll">
        <div class="ticket-guide-banner">
          <strong>窓口での受け取り前にご準備ください</strong>
          <p>スマホ画面にバーコードを表示して、窓口の職員へ提示するだけです。</p>
        </div>

        <h2 class="ticket-guide-section-title">ご利用のながれ（3ステップ）</h2>
        <div class="ticket-step-list">
          <article class="ticket-step-card">
            <div class="ticket-step-badge is-step1">
              <small>STEP 1</small>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="4" y="6.5" width="16" height="12" rx="2.2" fill="none" stroke="currentColor" stroke-width="2"/>
                <path d="M8.5 6.5V4.5M15.5 6.5V4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="ticket-step-body">
              <strong>チケットのバーコードを表示</strong>
              <p>保有チケット一覧から使いたいチケットを選び、「バーコードを表示して使う」をタップします。</p>
            </div>
          </article>

          <article class="ticket-step-card">
            <div class="ticket-step-badge is-step2">
              <small>STEP 2</small>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4.5 7.5h15M7 12h10M9.5 16.5h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="ticket-step-body">
              <strong>窓口で画面を提示してスキャン</strong>
              <p>受け取りの際に、窓口の職員へ提示してください。</p>
              <small class="ticket-step-note">※画面を明るくすると読み取りやすくなります。</small>
            </div>
          </article>

          <article class="ticket-step-card">
            <div class="ticket-step-badge is-step3">
              <small>STEP 3</small>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/>
                <path d="m8.3 12.2 2.5 2.5 5-5.3" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div class="ticket-step-body">
              <strong>引き換え完了＆自動で履歴へ</strong>
              <p>読み取りが完了するとチケットは自動的に「使用済み・履歴」タブへ移動します。</p>
            </div>
          </article>
        </div>

        <h2 class="ticket-guide-section-title">ご利用上の注意事項</h2>
        <div class="ticket-caution-card">
          <div class="ticket-caution-row">
            <span class="ticket-caution-mark is-red" aria-hidden="true">!</span>
            <div>
              <strong>引き換え後の変更はできません</strong>
              <p>引き換え後のチケットの再発行・払い戻しはできません。</p>
            </div>
          </div>
          <div class="ticket-caution-row">
            <span class="ticket-caution-mark is-amber" aria-hidden="true">!</span>
            <div>
              <strong>スクリーンショットでの利用は不可</strong>
              <p>セキュリティのため、必ずアプリ内の画面をご提示ください。</p>
            </div>
          </div>
          <div class="ticket-caution-row">
            <span class="ticket-caution-mark is-gray" aria-hidden="true">i</span>
            <div>
              <strong>有効期限の延長・再発行はできません</strong>
              <p>期限を過ぎると自動的に失効しますのでご注意ください。</p>
            </div>
          </div>
        </div>

        <div class="ticket-guide-faq">
          <span>読み取りがうまくいかないときは？</span>
          <button type="button" data-route="help">よくある質問 ›</button>
        </div>
      </div>

      <footer class="ticket-guide-footer">
        <button type="button" class="ticket-guide-back-btn" data-route="tickets">保有チケット一覧に戻る</button>
        <div class="ticket-guide-home-indicator" aria-hidden="true"></div>
      </footer>
    </div>
  `;
}

function serviceAddScreen() {
  const draft = state.serviceDraft;
  return `<div class="service-builder-view">
    ${backToolbar('サービス追加')}
    <form class="service-builder-form" data-form="service-add">
      <section class="service-builder-card service-basic-fields">
        <label><strong><i>◆</i> サービス名・ラベル名</strong><input name="name" value="${escapeHtml(draft.name)}" placeholder="例：Google Classroom" required></label>
        <label><strong><i>◎</i> URL</strong><input name="url" type="url" value="${escapeHtml(draft.url)}" placeholder="https://example.com/"></label>
      </section>
      <section class="service-builder-card service-icon-fields">
        <h2>▧ アイコン画像</h2>
        <div class="service-icon-controls">
          <label class="service-upload"><input name="icon-file" type="file" accept=".jpg,.jpeg,.png,.webp"><span>⇧</span><strong>画像を選択</strong></label>
          <div class="service-image-settings">
            <label>画像サイズ <input name="size" type="range" min="32" max="96" value="${draft.size}"><output id="service-size-label">中</output></label>
            <label>X座標 <input name="x" type="number" value="${draft.x}" min="-50" max="50"><small>横位置（px）</small></label>
            <label>Y座標 <input name="y" type="number" value="${draft.y}" min="-50" max="50"><small>上下位置（px）</small></label>
            <fieldset><legend>アイコンの位置</legend><label><input type="radio" name="position" value="上" ${draft.position==='上'?'checked':''}>上</label><label><input type="radio" name="position" value="下" ${draft.position==='下'?'checked':''}>下</label></fieldset>
          </div>
        </div>
      </section>
      <section class="service-builder-preview">
        <div class="service-preview-app"><h2>▱ プレビュー</h2><div class="service-preview-tile"><span class="service-preview-icon" id="service-preview-icon" style="width:${draft.size}px;height:${draft.size}px;transform:translate(${draft.x}px,${draft.y}px);align-self:${draft.position==='下'?'end':'center'}">${draft.icon?`<img src="${draft.icon}" alt="">`:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#3188f5"/><path d="m32 11-21 12 21 12 21-12-21-12Zm-17 19v13l17 10 17-10V30L32 40 15 30Z" fill="#fff"/></svg>'}</span><strong id="service-preview-name">${escapeHtml(draft.name)||'ラベル名'}</strong></div></div>
        <div class="service-preview-target"><h2>URL先の画面表示</h2><div class="service-preview-page" id="service-preview-url">${escapeHtml(draft.url)}</div></div>
      </section>
      <div class="service-builder-actions"><button type="submit">サービスを追加</button><button type="button" data-action="cancel-service-add">キャンセル</button></div>
    </form>
  </div>`;
}

function applicationsScreen() {
  return `${backToolbar('各種申請')}<div class="section-heading-row"><span class="muted-text">申請履歴</span><button class="primary-button small-button" type="button" data-notice="新規申請フォームは今回のデモでは準備中です。">＋ 新規申請</button></div><div class="settings-list">${[['在学証明書の発行','受付中','11月12日'],['通学証明書の発行','完了','11月5日'],['住所変更届','確認中','10月28日']].map(([name,status,date]) => `<article class="application-row"><div><strong>${name}</strong><small>${date} 申請</small></div><span class="category-tag ${status==='完了'?'success-tag':''}">${status}</span></article>`).join('')}</div>`;
}

function gradesScreen() {
  return `${backToolbar('成績・出欠')}<section class="points-hero grade-hero"><span>修得単位数</span><strong>18 <small>単位</small></strong><p>卒業要件 124単位</p></section><h2 class="section-title">2026年度 前期</h2><div class="settings-list">${[['プログラミング基礎','A','2単位'],['Web基礎','B','2単位'],['データベース','A','2単位'],['ネットワーク基礎','A','2単位']].map(([name,grade,units]) => `<div class="list-row static-row"><span><strong>${name}</strong><small>${units}</small></span><span class="grade-mark">${grade}</span></div>`).join('')}</div><button class="outline-button full-width" type="button" data-route="attendance-home">出席状況を見る</button>`;
}

function surveyScreen() {
  return `${backToolbar('授業アンケート')}<p class="screen-subtitle">授業をよりよくするため、ご協力ください。</p><div class="settings-list">${[['データベース','11月30日まで'],['Webアプリ開発','12月5日まで']].map(([name,deadline]) => `<article class="application-row"><div><strong>${name}</strong><small>回答期限：${deadline}</small></div><button class="outline-button" type="button" data-notice="授業アンケートは今回のデモでは準備中です。">回答する</button></article>`).join('')}</div>`;
}

function booksScreen() {
  const filteredBooks = books.filter(book =>
    (state.bookCategory === 'すべて' || book.category === state.bookCategory) &&
    `${book.title} ${book.author} ${book.category}`.includes(state.bookKeyword)
  );
  return `${backToolbar('書籍検索')}<form class="job-search" data-form="books"><span aria-hidden="true">⌕</span><input name="keyword" value="${escapeHtml(state.bookKeyword)}" placeholder="書籍名・著者名・ジャンルで検索" aria-label="書籍を検索"></form><div class="figma-tabs job-tabs" role="tablist" aria-label="書籍カテゴリ">${['すべて','IT・プログラミング','デザイン'].map(category => `<button class="${state.bookCategory===category?'is-active':''}" type="button" role="tab" aria-selected="${state.bookCategory===category}" data-book-category="${category}">${category}</button>`).join('')}</div><div class="book-list">${filteredBooks.map(book => `<button class="figma-book-card" type="button" data-book="${book.title}"><span class="book-cover ${book.art}"><strong>${book.title}</strong></span><span class="book-info"><strong>${book.title}</strong><small>${book.author}</small><span class="book-rating">★ 4.7 <small>(150レビュー)</small></span><em>${book.status}</em></span></button>`).join('') || '<div class="empty-state">該当する書籍がありません。</div>'}</div>`;
}

function bookDetailScreen() {
  const book = books.find(item => item.title === state.bookId) || books[2];
  return `<div class="figma-detail">${backToolbar('書籍詳細')}<div class="book-detail"><span class="book-cover ${book.art}"><strong>${book.title}</strong></span><h2>${book.title}</h2><span>${book.author}</span><div class="book-rating">★ 4.7 <small>(150レビュー)</small></div><p>在庫状況：<strong>${book.status}</strong>（3冊）</p><p>プログラミングやWeb制作を学ぶための参考書です。</p><button class="figma-primary-button full-width" type="button" data-route="book-borrow-confirm">借りる／予約する</button></div><h2 class="detail-section-title">関連書籍</h2></div>`;
}

function helpScreen() {
  return `${backToolbar('ヘルプ・お問い合わせ')}<div class="settings-list">${[['ログインについて','ログイン方法やパスワードの確認'],['アプリの使い方','各機能の使い方'],['お問い合わせ','学校の窓口に問い合わせ']].map(([title,desc]) => `<button class="list-row more-row" type="button" data-notice="お問い合わせ窓口は今回のデモでは準備中です。"><span><strong>${title}</strong><small>${desc}</small></span><span class="chevron">›</span></button>`).join('')}</div>`;
}

/* ===== Figma反映：ポイント／図書／チケット／審査 ===== */
const BACK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const fmt = n => Number(n).toLocaleString('ja-JP');
const pad2 = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}/${pad2(d.getMonth() + 1)}/${pad2(d.getDate())}`;
const jpDate = d => `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
const WEEK = ['日', '月', '火', '水', '木', '金', '土'];
function addDays(n) { const d = new Date(); d.setDate(d.getDate() + n); return d; }
function dueLabel(s) { const [y, m, d] = s.split('/').map(Number); return `${s}（${WEEK[new Date(y, m - 1, d).getDay()]}）`; }
function addPoints(title, pts) { state.points += pts; if (pts > 0) state.totalEarned += pts; state.pointHistory.unshift({ title, date: '今日', points: pts }); if (pts > 0) pushNotice('ポイント獲得', `${title}で ${pts}pt 獲得しました！`); }
function topBar(title, right = '') { return `<div class="screen-toolbar tb2"><button class="back-button" type="button" data-action="back" aria-label="戻る">${BACK_SVG}</button><h1 class="screen-title">${title}</h1>${right}</div>`; }
function tabsHtml(items, current, attr) {
  return `<div class="figma-tabs v2-tabs" role="tablist">${items.map(([v, label]) => `<button type="button" role="tab" aria-selected="${current === v}" class="${current === v ? 'is-active' : ''}" ${attr}="${escapeHtml(v)}">${escapeHtml(label || v)}</button>`).join('')}</div>`;
}
function histList() {
  const t = state.historyTab;
  return state.pointHistory.filter(e => t === 'すべて' || (t === '獲得' ? e.points > 0 : e.points < 0));
}

/* バーコード（デモ用の擬似コード） */
function seedOf(text) { let h = 7; for (const c of String(text)) h = (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0; return h || 1; }
function barcodeNumber(seed) {
  let s = seedOf(seed), out = '';
  for (let i = 0; i < 12; i++) { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; out += String((s >>> 16) % 10); }
  return `${out.slice(0, 4)} - ${out.slice(4, 8)} - ${out.slice(8)}`;
}
function barcodeSvg(seed) {
  let s = seedOf(seed), x = 0, bars = '';
  while (x < 250) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const w = 1 + ((s >>> 16) % 4);
    if (x === 0 || ((s >>> 8) & 1)) bars += `<rect x="${x}" y="0" width="${w}" height="60"/>`;
    x += w + 1 + ((s >>> 20) % 2);
  }
  return `<svg class="barcode" viewBox="0 0 ${x} 60" preserveAspectRatio="none" role="img" aria-label="バーコード">${bars}</svg>`;
}

/* ---------- ポイント ---------- */
function pointsScreen() {
  const r = rankInfo();
  const missions = [['ポータルにログイン', '+5pt', 'm-gold'], ['作品を見つける', '+5pt', 'm-blue'], ['お知らせを確認', '+5pt', 'm-green'], ['授業を受ける', '+10pt', 'm-orange']];
  const links = [['ポイント履歴', 'point-history'], ['ランキング', 'ranking'], ['テーマ・カスタマイズ', 'theme'], ['ボーナス・特典', 'bonus'], ['学習ミッション', 'missions']];
  return `<div class="figma-detail pt-page">${backToolbar('ポイント')}
    <button class="pt-hero" type="button" data-route="rewards"><span class="pt-coin">S</span><span class="pt-hero-body"><small>現在のポイント</small><strong>${fmt(state.points)}<small> pt</small></strong></span><i>›</i></button>
    <button class="pt-rank" type="button" data-route="rank"><span class="medal ${r.cls}">★</span><span class="pt-rank-body"><strong>${r.name}ランク</strong><small>${rankNextText(r)}</small><span class="pt-bar"><b style="width:${r.pct}%"></b></span></span></button>
    <section class="pt-card"><h2>今月のミッション</h2>${missions.map(([l, p, c]) => `<div class="pt-mission"><span class="pt-dot ${c}"></span><span>${l}</span><em>${p}</em></div>`).join('')}</section>
    <button class="pt-promo" type="button" data-route="earn"><strong>ポイントを貯めて<br>特典と交換しよう！</strong><span class="pt-char">🎧</span></button>
    <div class="pt-links">${links.map(([l, r2]) => `<button type="button" data-route="${r2}">${l}<i>›</i></button>`).join('')}</div>
  </div>`;
}

function earnScreen() {
  const left = Math.max(0, VIDEOS.length - state.watched.length);
  const cards = [
    { tab: 'ログイン', icon: '🎰', cls: 'ic-yellow', title: '毎日くじ', tag: '1日1回', desc: '1日1回くじを引いて<br>ポイントを獲得できます。', pts: '+1〜10pt', btn: '<button type="button" data-route="lottery">くじを引く</button>' },
    { tab: 'その他', icon: '▶', cls: 'ic-purple', title: '動画で貯める', tag: `残${left}`, desc: '他の学生の動画や作品紹介を<br>視聴してポイントを獲得できます。', pts: '+5pt', btn: '<button type="button" data-route="video-earn">動画を見る</button>' },
    { tab: 'ログイン', icon: '📅', cls: 'ic-cyan', title: '連続ログインボーナス', tag: '', desc: '3日・7日連続でログインすると<br>ボーナスポイントがもらえます。', pts: '+10〜50pt', btn: '<button type="button" data-route="login-bonus">確認する</button>' },
    { tab: 'イベント', icon: '✎', cls: 'ic-pink', title: 'アンケート・フィードバック', tag: '', desc: '簡易アンケートや作品への<br>フィードバックでポイントを獲得。', pts: '+5〜20pt', btn: '<button type="button" data-survey="1">回答する</button>' }
  ];
  const shown = cards.filter(c => state.earnTab === 'すべて' || c.tab === state.earnTab);
  return `<div class="figma-detail earn-page">${backToolbar('ポイントを貯める')}${tabsHtml(['すべて', 'ログイン', 'イベント', 'その他'].map(v => [v]), state.earnTab, 'data-earn-tab')}
    <div class="earn-list">${shown.map(c => `<article class="earn-card"><span class="earn-ic ${c.cls}">${c.icon}</span><div class="earn-body"><div class="earn-top"><strong>${c.title}</strong><small>${c.tag}</small></div><p>${c.desc}</p><div class="earn-bottom"><em>${c.pts}</em>${c.btn}</div></div></article>`).join('') || '<div class="empty-state">該当するものはありません。</div>'}</div>
  </div>`;
}

function lotteryScreen() {
  const done = state.lotteryDone;
  return `<div class="figma-detail lot-page">${backToolbar('毎日くじ')}
    <section class="lot-card"><h2>毎日くじ</h2>
      <div class="gacha" aria-hidden="true"><span class="gacha-top"></span><span class="gacha-ball b1"></span><span class="gacha-ball b2"></span><span class="gacha-ball b3"></span><span class="gacha-ball b4"></span><span class="gacha-base"></span></div>
      <p class="lot-copy">${done ? `今日の結果：<strong>${state.lotteryResult}pt</strong> 獲得！` : '1日1回くじを引いて<br>ポイントを獲得できます！'}</p>
      <button class="figma-primary-button" type="button" data-action="draw-lottery" ${done ? 'disabled' : ''}>${done ? '本日は引き済みです' : 'くじを引く'}</button>
      <div class="lot-box"><h3>獲得できるポイント</h3><div class="lot-pills">${[1, 5, 10, 50].map(p => `<span>${p}pt</span>`).join('')}</div></div>
      <div class="lot-box"><h3>本日の当選履歴</h3>${state.lotteryLog.length ? state.lotteryLog.map(l => `<div class="lot-log"><span class="pt-dot m-gold"></span><strong>${l.pt}pt</strong><small>${l.time}</small></div>`).join('') : '<p class="muted-text">まだ当選履歴はありません。</p>'}</div>
    </section></div>`;
}

const VIDEOS = [
  { id: 'v1', title: 'Webデザイン作品紹介', time: '2:34', pts: 5 },
  { id: 'v2', title: 'ゲーム制作インタビュー', time: '3:12', pts: 5 },
  { id: 'v3', title: '学校紹介ムービー', time: '4:20', pts: 5 },
  { id: 'v4', title: '3DCG制作の裏側', time: '5:01', pts: 5 },
  { id: 'v5', title: '先輩の就職活動体験談', time: '6:15', pts: 5 }
];
function videoScreen() {
  const list = state.videoMore ? VIDEOS : VIDEOS.slice(0, 3);
  return `<div class="figma-detail vid-page">${backToolbar('動画で貯める')}
    <button class="vid-hero" type="button" data-video="v1"><span class="vid-title">学生作品紹介<br>Webサイト制作</span><span class="vid-play">▶</span></button>
    <p class="vid-copy">学生の作品や学校の紹介動画を視聴して<br>ポイントを獲得できます。</p>
    <h2 class="detail-section-title">おすすめ動画</h2>
    <div class="vid-list">${list.map(v => `<button type="button" class="vid-row" data-video="${v.id}"><span class="vid-thumb">▶</span><span class="vid-info"><strong>${v.title}</strong><small><b>${v.pts}pt</b> ${v.time}${state.watched.includes(v.id) ? '　視聴済み' : ''}</small></span><em>+${v.pts}pt</em></button>`).join('')}</div>
    ${state.videoMore ? '' : '<button class="figma-primary-button" type="button" data-action="video-more">動画をもっと見る</button>'}
  </div>`;
}

const LOGIN_PTS = [5, 5, 10, 10, 20, 20, 50];
function loginBonusScreen() {
  const d = state.loginDays, next = [5, 7].find(m => m > d);
  return `<div class="figma-detail lb-page">${backToolbar('連続ログインボーナス')}
    <section class="lb-hero"><span class="lb-cal">📅</span><strong>7日連続で<br>最大50ptプレゼント！</strong></section>
    <div class="lb-grid">${LOGIN_PTS.map((p, i) => { const st = i < d ? 'done' : (i === d && !state.loginClaimed ? 'today' : 'lock'); return `<div class="lb-day ${st}"><small>${i + 1}日目</small><span>${st === 'done' ? '✓' : st === 'today' ? '🎁' : '🔒'}</span><strong>${p}pt</strong></div>`; }).join('')}</div>
    <button class="figma-primary-button" type="button" data-action="claim-login" ${state.loginClaimed || d >= 7 ? 'disabled' : ''}>${d >= 7 ? '達成済み' : state.loginClaimed ? '本日は受け取り済み' : 'ログインする'}</button>
    <p class="lb-note">※ 連続ログインは毎日0:00にリセットされます。</p>
    <div class="lb-char"><span class="pt-char">🎧</span><div class="lb-bubble">${next ? `あと<br>${next - d}日でボーナスだよ！` : 'ボーナス<br>コンプリート！'}</div></div>
  </div>`;
}

const MISSIONS = [
  { id: 'm1', title: '履修登録の確認', desc: '履修登録を完了する', pts: 10, icon: '📅' },
  { id: 'm2', title: 'オンライン講座の受講', desc: '指定の講座を受講完了する', pts: 20, icon: '▶' },
  { id: 'm3', title: '資格取得の申告', desc: '資格取得を申告する', pts: 50, icon: '🎓' }
];
function missionsScreen() {
  return `<div class="figma-detail ms-page">${backToolbar('学習ミッション')}
    <section class="ms-hero"><span class="ms-book">📖</span><strong>資格・学習で<br>ポイントを獲得しよう！</strong></section>
    <div class="ms-list">${MISSIONS.map(m => { const done = state.missionDone.includes(m.id); return `<button type="button" class="ms-row ${done ? 'is-done' : ''}" data-mission="${m.id}"><span class="ms-ic">${m.icon}</span><span class="ms-body"><strong>${m.title}</strong><small>${m.desc}</small></span><em>${done ? '達成済み' : `+${m.pts}pt`}</em></button>`; }).join('')}</div>
    <button class="figma-primary-button ms-all" type="button" data-route="points">ミッション一覧を見る</button>
  </div>`;
}

function bonusScreen() {
  return `<div class="figma-detail bn-page">${backToolbar('ボーナス・特典')}
    <article class="bn-card"><span class="bn-ic">🎁</span><div><strong>初回ウェルカムボーナス</strong><small>新規登録で</small><em>100pt <small>プレゼント！</small></em><button type="button" class="bn-btn" disabled>受け取り済み</button></div></article>
    <article class="bn-card"><span class="bn-ic">🎀</span><div><strong>カムバックボーナス</strong><small>久しぶりのログインで</small><em>50pt <small>プレゼント！</small></em><p>※ 最終ログインから14日以上経過した場合</p></div></article>
    <div class="bn-char"><div class="lb-bubble">これからも<br>たくさん使ってね！</div><span class="pt-char big">🎧</span></div>
  </div>`;
}

function themeScreen() {
  const items = [
    { id: 'dark', tab: '特典', name: 'ダークモード', pts: 200 },
    { id: 'summer', tab: 'アイコン', name: 'アイコンセット（夏ver.）', pts: 150 }
  ];
  const shown = items.filter(i => state.themeTab === 'すべて' || i.tab === state.themeTab);
  return `<div class="figma-detail th-page">${backToolbar('テーマ・カスタマイズ')}${tabsHtml(['すべて', 'アイコン', '特典'].map(v => [v]), state.themeTab, 'data-theme-tab')}
    <div class="th-list">${shown.map(i => { const own = state.themesOwned.includes(i.id); return `<article class="th-card th-${i.id}"><div class="th-art" aria-hidden="true">${i.id === 'dark' ? '<span class="th-phone"></span>' : '<span class="th-icons"><i></i><i></i><i></i><i></i></span>'}</div><div class="th-body"><strong>${i.name}</strong><em>${i.id === 'dark' ? '◉ ' : ''}${i.pts}pt</em><button type="button" data-redeem="${i.id}" ${own || state.points < i.pts ? 'disabled' : ''}>${own ? '交換済み' : '交換する'}</button></div></article>`; }).join('')}</div>
  </div>`;
}

function rankScreen() {
  const r = rankInfo();
  const ranks = [['ブロンズ', 0, 'bronze'], ['シルバー', 1000, 'silver'], ['ゴールド', 3000, 'gold']];
  const badges = [['ログイン100日達成', '2026/10/05', '⏰'], ['作品投稿10回達成', '2026/09/28', '🏅'], ['初めてのコメント', '2026/09/20', '💬']];
  return `<div class="figma-detail rk-page">${backToolbar('ランク・実績')}
    <section class="rk-card"><h2>現在のランク</h2><div class="rk-now"><span class="medal ${r.cls} big">★</span><div><strong>${r.name}</strong><small>累計獲得 ${fmt(state.totalEarned)} pt ／ ${rankNextText(r)}</small></div><i>›</i></div><div class="pt-bar"><b style="width:${r.pct}%"></b></div></section>
    <div class="rk-ranks">${ranks.map(([n, p, c]) => `<div><span class="medal ${c}">★</span><strong>${n}</strong><small>${fmt(p)}pt</small></div>`).join('')}</div>
    <section class="rk-card"><h2>獲得したバッジ</h2>${badges.map(([n, d, i]) => `<div class="rk-badge"><span>${i}</span><div><strong>${n}</strong><small>獲得日：${d}</small></div></div>`).join('')}</section>
  </div>`;
}

const RANKERS = [['たけし', 2580], ['みなと', 2340], ['さくら', 2120], ['ゆうき', 1980], ['りん', 1760], ['こうた', 1620], ['あおい', 1480], ['ひなた', 1350], ['まこ', 1240], ['そうた', 1120]];
function rankingScreen() {
  const t = state.rankTab, av = ['🧑', '👩', '👦', '👧', '🧒'];
  const k = { 月間: 1, 週間: 0.28, 全体: 3.4 }[t];
  const title = { 月間: '月間ポイントランキング', 週間: '週間ポイントランキング', 全体: '累計ポイントランキング' }[t];
  const sub = { 月間: '今月の上位10名', 週間: '今週の上位10名', 全体: '全期間の上位10名' }[t];
  return `<div class="figma-detail rkg-page">${backToolbar('ランキング')}${tabsHtml(['月間', '週間', '全体'].map(v => [v]), t, 'data-rank-tab')}
    <section class="rkg-card"><div class="rkg-banner"><span>🏆</span><div><strong>${title}</strong><small>${sub}</small></div></div>${RANKERS.map(([n, p], i) => `<div class="rkg-row"><span class="rkg-no n${i + 1}">${i + 1}</span><span class="rkg-av">${av[i % av.length]}</span><strong>${n}</strong><em>${fmt(Math.round(p * k))}pt</em></div>`).join('')}</section>
  </div>`;
}

/* ---------- チケット ---------- */
function ticketCard(t, how) {
  const code = barcodeNumber(`${t.id}-${t.serial || 0}`);
  const left = t.expAt ? Math.max(0, Math.ceil((t.expAt - Date.now()) / 864e5)) : 180;
  const exp = t.expAt ? jpDate(new Date(t.expAt)) : jpDate(addDays(180));
  return `<section class="tk-card"><div class="tk-band">${escapeHtml(t.name)}</div><div class="tk-main"><strong>${escapeHtml(t.name)}</strong><small>有効期限：${exp}まで（あと${left}日）</small><div class="tk-cut"></div>${barcodeSvg(code)}<b class="tk-code">${code}</b>
    <h3>ご利用方法</h3><ol>${(t.category === 'グッズ' ? ['窓口で職員にこの画面をご提示ください。', '確認後、グッズをお渡しします（在庫がない場合は入荷後にお知らせします）。', '引き換え後のチケットの再発行・払い戻しはできません。'] : t.category === '体験入学' ? ['体験入学の日時・内容は、決まり次第お知らせします。', '当日は、窓口で職員にこの画面をご提示ください。', '引き換え後のチケットの再発行・払い戻しはできません。'] : ['窓口で職員にこの画面をご提示ください。', '確認後、先生からのプレゼントをお渡しします。', '引き換え後のチケットの再発行・払い戻しはできません。']).map(x => `<li>${x}</li>`).join('')}</ol>
    ${how ? '<div class="tk-tip">ⓘ 「マイページ＞保有チケット」からいつでも確認できます</div>' : ''}</div></section>`;
}
function ticketsScreen() {
  const all = state.tickets.map((t, i) => ({ t, i }));
  const avail = all.filter(x => !x.t.used), used = all.filter(x => x.t.used);
  const tab = state.ticketTab, list = tab === '利用可能' ? avail : used;
  const head = `<div class="screen-toolbar tb2"><button class="back-button" type="button" data-action="back" aria-label="戻る">${BACK_SVG}</button><h1 class="screen-title">保有チケット</h1><button class="tk-howto" type="button" data-route="ticket-guide">使い方</button></div>`;
  if (!all.length) return `<div class="figma-detail">${head}<div class="empty-state large-empty"><span class="empty-icon">${portalIcon('ticket')}</span><strong>保有チケットはありません</strong><p>ポイントを特典と交換すると、ここに表示されます。</p><button class="figma-primary-button" type="button" data-route="rewards">特典と交換する</button></div></div>`;
  return `<div class="figma-detail">${head}${tabsHtml([['利用可能', `利用可能 (${avail.length})`], ['使用済み・履歴']], tab, 'data-ticket-tab')}
    <div class="owned-ticket-list">${list.map(({ t, i }) => `<article class="owned-ticket ${t.used ? 'is-used' : ''}"><span class="ticket-icon">${t.icon}</span><div><strong>${escapeHtml(t.name)}</strong><small>有効期限：${t.expAt ? jpDate(new Date(t.expAt)) : '2026年12月31日'}</small></div>${t.used ? '<em class="tk-used">使用済み</em>' : `<button type="button" class="tk-use-btn" data-ticket-use="${i}">バーコードを表示して使う</button>`}</article>`).join('') || '<div class="empty-state">該当するチケットはありません。</div>'}</div></div>`;
}
function ticketUseScreen() {
  const t = state.tickets[state.useTicket];
  if (!t) return ticketsScreen();
  return `<div class="figma-detail ex-page">${topBar('チケットを使う', '<button class="tk-howto" type="button" data-route="ticket-guide">使い方</button>')}
    <h2 class="ex-sub-title">受け取りの際に、以下のバーコードを窓口でご提示ください</h2>${ticketCard(t, true)}
    <button class="figma-primary-button" type="button" data-route="tickets">保有チケット一覧へ</button>
    <button class="outline-button full-width ex-sub-btn" type="button" data-route="points">ポイント画面に戻る</button>
    <button class="tk-demo" type="button" data-action="demo-use-ticket">（デモ）読み取り完了にする</button></div>`;
}

/* ---------- SIW図書 ---------- */
const BOOK_EXTRA = { 'JavaScript入門': { r: 4.5, n: 120 }, 'Webデザインの基本': { r: 4.2, n: 98 }, 'Python実践入門': { r: 4.7, n: 150 }, 'データベース基礎': { r: 4.1, n: 204 }, 'Python基礎入門': { r: 4.7, n: 582 } };
const bookOf = title => books.find(b => b.title === title) || books[0];
const shortCat = c => c === 'IT・プログラミング' ? 'プログラミング' : c;
function ratingHtml(title) { const x = BOOK_EXTRA[title] || { r: 4.5, n: 100 }; return `<span class="book-rating">★ ${x.r} <small>(${x.n})</small></span>`; }
function miniBook(b, extra = '') {
  return `<div class="dim-book"><span class="book-cover ${b.art}"><strong>${escapeHtml(b.title)}</strong></span><div><strong>${escapeHtml(b.title)}</strong><small>${escapeHtml(b.author)}</small>${ratingHtml(b.title)}${extra}</div><em>${escapeHtml(shortCat(b.category))}</em></div>`;
}
function booksHubScreen() {
  const items = [['書籍検索', 'books', '📚'], ['書籍一覧', 'book-list', '🔍'], ['返却', 'book-return', '↩'], ['貸出履歴', 'book-history', '📋']];
  return `<div class="figma-detail bh-page">${backToolbar('SIW図書')}<div class="bh-list">${items.map(([l, r, i]) => `<button type="button" class="bh-btn" data-route="${r}"><span>${i}</span><strong>${l}</strong></button>`).join('')}</div></div>`;
}
function bookListScreen() {
  const t = state.bookListTab;
  const list = books.filter(b => `${b.title} ${b.author}`.includes(state.bookKeyword));
  if (t === '新着') list.reverse();
  if (t === '人気') list.sort((a, b) => ((BOOK_EXTRA[b.title] || {}).n || 0) - ((BOOK_EXTRA[a.title] || {}).n || 0));
  if (t === 'ジャンル') list.sort((a, b) => a.category.localeCompare(b.category, 'ja'));
  return `${backToolbar('書籍一覧')}<form class="job-search" data-form="books"><span aria-hidden="true">⌕</span><input name="keyword" value="${escapeHtml(state.bookKeyword)}" placeholder="本のタイトル・著者名で検索" aria-label="書籍を検索"></form>
    ${tabsHtml(['おすすめ', '新着', '人気', 'ジャンル'].map(v => [v]), t, 'data-book-list-tab')}
    <div class="bl-head"><h2>${t}</h2><button type="button" data-book-list-tab="おすすめ">すべて見る ›</button></div>
    <div class="book-list">${list.map(b => `<button class="figma-book-card" type="button" data-book="${escapeHtml(b.title)}"><span class="book-cover ${b.art}"><strong>${escapeHtml(b.title)}</strong></span><span class="book-info"><strong>${escapeHtml(b.title)}</strong><small>${escapeHtml(b.author)}</small>${ratingHtml(b.title)}<em class="${b.status === '貸出中' ? 'is-out' : ''}">${b.status}</em></span></button>`).join('') || '<div class="empty-state">該当する書籍がありません。</div>'}</div>
    <div class="bl-foot"><button type="button" data-book-list-tab="ジャンル">▣ ジャンルから探す</button><button type="button" data-book-list-tab="人気">♕ 人気の本</button></div>`;
}
function bookReturnScreen() {
  const loans = state.bookLoans.filter(l => !l.returned);
  return `<div class="figma-detail br-page">${topBar('返却')}<div class="br-ill">📖</div><h2>借りた本を返却しましょう</h2><p class="br-sub">返却する本を選択してください。<br>カウンターでも返却できます。</p>
    ${loans.length ? loans.map(l => { const b = bookOf(l.title); return `<section class="br-card">${miniBook(b)}<div class="br-due"><small>🕘 返却期限</small><strong>${dueLabel(l.to)}</strong></div><button class="figma-primary-button" type="button" data-return-ask="${escapeHtml(l.title)}">↩ この本を返却する</button></section>`; }).join('') : '<div class="empty-state">貸出中の本はありません。</div>'}
    <button class="outline-button full-width br-hist" type="button" data-route="book-history">☷ 返却履歴を見る</button>
    <p class="br-note">ⓘ 返却期限を過ぎると、延滞料金が発生する場合があります。</p></div>`;
}
function bookReturnConfirmScreen() {
  const l = state.bookLoans.find(x => x.title === state.returnTitle && !x.returned);
  if (!l) return bookReturnScreen();
  return `<div class="dim-view"><button class="back-button dim-back" type="button" data-action="back" aria-label="戻る">${BACK_SVG}</button><section class="dim-card"><h2>こちらの本を返却しますか？</h2>${miniBook(bookOf(l.title), `<small class="dim-date">${l.from} 〜 ${l.to}</small>`)}<button class="dim-yes" type="button" data-action="return-yes">はい</button></section></div>`;
}
function bookBorrowConfirmScreen() {
  const b = bookOf(state.bookId);
  return `<div class="dim-view"><button class="back-button dim-back" type="button" data-action="back" aria-label="戻る">${BACK_SVG}</button><section class="dim-card"><h2>こちらの本お借りしますか？</h2>${miniBook(b)}<button class="dim-yes" type="button" data-action="borrow-yes">はい</button></section></div>`;
}
function bookHistoryScreen() {
  const t = state.bookHistTab, list = state.bookLoans.filter(l => t === '貸出中' ? !l.returned : l.returned);
  return `<div class="figma-detail">${topBar('貸出履歴')}${tabsHtml([['貸出中'], ['返却済み']], t, 'data-bhist-tab')}
    <div class="bhist-list">${list.map(l => { const b = bookOf(l.title); return `<article class="bhist-row"><span class="book-cover ${b.art}"><strong>${escapeHtml(b.title)}</strong></span><div><strong>${escapeHtml(b.title)}</strong><small>${escapeHtml(b.author)}</small><em>${l.from} 〜 ${l.to}</em></div><span class="bhist-tag">${l.returned ? '返却済み' : '貸出中'}</span></article>`; }).join('') || '<div class="empty-state">履歴はありません。</div>'}</div></div>`;
}

/* ---------- 作品の審査（マイページ） ---------- */
function reviewGuideScreen() {
  const steps = [['1', '作品提出', '自動受付'], ['2', 'リンク確認', 'URL疎通'], ['3', '講師審査', '内容・規約'], ['4', '承認・公開', '通知がとどく']];
  const checks = [['🎮', '1. リンク疎通と正常起動', '提出されたプレイ用URLから正しくゲームが起動し、タイトル画面や操作説明が表示されるかを確認します。'], ['📄', '2. 権利素材・クレジット表記', 'BGM・3Dモデル・画像等の規約違反がないか、必要なクレジットが適切に記載されているかを確認します。'], ['🛡', '3. 公序良俗・学内規律', '過度な暴力描写や不適切な表現が含まれていないか、全年齢または規定レーティングに則っているかを確認します。']];
  return `<div class="figma-detail rg-page">${topBar('作品審査ガイド', '<button class="tk-howto" type="button" data-action="back">閉じる</button>')}
    <section class="rg-card"><span class="rg-shield">🛡</span><div><strong>審査の所要時間と方針</strong><em>通常1〜2営業日で完了します</em><small>土日・祝日を除く平日 10:00〜18:00 に順次審査</small></div></section>
    <section class="rg-card col"><h2>提出から公開までの4ステップ</h2><div class="rg-steps">${steps.map(([n, a, b]) => `<div><span class="rg-no s${n}">${n}</span><strong>${a}</strong><small>${b}</small></div>`).join('')}</div><p class="rg-note">審査結果はアプリ内通知およびメールでお知らせします</p></section>
    <section class="rg-card col"><h2>審査での主なチェック基準</h2>${checks.map(([i, a, b]) => `<div class="rg-check"><span>${i}</span><div><strong>${a}</strong><small>${b}</small></div></div>`).join('')}</section>
    <section class="rg-card col red"><h2>⚠ よくある差し戻し理由（提出前チェック）</h2><ul><li>URLが「非公開」「限定公開（合言葉なし）」の設定</li><li>WebGLの読み込みが途中で止まる・起動エラー</li><li>サムネイル画像の比率崩れ・文字見切れ</li><li>フリー素材のライセンス・クレジット表記漏れ</li></ul></section>
    <button class="figma-primary-button" type="button" data-action="back">理解した（一覧に戻る）</button>
    <button class="rg-chat" type="button" data-route="assistant">審査について講師に質問・相談する（チャットへ） ›</button></div>`;
}
/* ---------- 操作（クリック） ---------- */
function handleFigmaExtras(el) {
  const d = el.dataset;
  const tabs = { earnTab: 'earnTab', histTab: 'historyTab', rankTab: 'rankTab', themeTab: 'themeTab', ticketTab: 'ticketTab', bookListTab: 'bookListTab', bhistTab: 'bookHistTab', mwTab: 'myWorksTab', savedTab: 'savedTab' };
  for (const key of Object.keys(tabs)) { if (d[key] !== undefined) { state[tabs[key]] = d[key]; render(); return; } }
  if (d.video) {
    const v = VIDEOS.find(x => x.id === d.video);
    if (!v) return;
    if (state.watched.includes(v.id)) { showNotice('この動画は視聴済みです。'); return; }
    state.watched.push(v.id); addPoints('動画視聴', v.pts); render(); showNotice(`動画を視聴しました。+${v.pts}pt`); return;
  }
  if (d.mission) {
    const m = MISSIONS.find(x => x.id === d.mission);
    if (!m) return;
    if (state.missionDone.includes(m.id)) { showNotice('このミッションは達成済みです。'); return; }
    state.missionDone.push(m.id); addPoints(m.title, m.pts); render(); showNotice(`ミッション達成！+${m.pts}pt`); return;
  }
  if (d.survey) {
    if (state.surveyDone) { showNotice('本日は回答済みです。'); return; }
    state.surveyDone = true; addPoints('アンケート回答', 10); render(); showNotice('アンケートに回答しました。+10pt'); return;
  }
  if (d.ticketUse !== undefined) { state.useTicket = Number(d.ticketUse); navigate('ticket-use'); return; }
  if (d.returnAsk) { state.returnTitle = d.returnAsk; navigate('book-return-confirm'); return; }
  switch (d.action) {
    case 'draw-lottery': {
      if (state.lotteryDone) { showNotice('本日のくじは引き済みです。'); return; }
      const r = Math.random(), pt = r < 0.5 ? 1 : r < 0.8 ? 5 : r < 0.95 ? 10 : 50, now = new Date();
      state.lotteryDone = true; state.lotteryResult = pt; state.lotteryDate = ymd(now);
      state.lotteryLog.unshift({ pt, time: `${ymd(now)} ${pad2(now.getHours())}:${pad2(now.getMinutes())}` });
      addPoints('毎日くじ', pt); render(); showNotice(`${pt}pt 当選しました！`); return;
    }
    case 'claim-login': {
      if (state.loginClaimed || state.loginDays >= 7) return;
      const p = LOGIN_PTS[state.loginDays];
      state.loginDays += 1; state.loginClaimed = true; state.loginDate = ymd(new Date());
      addPoints('連続ログインボーナス', p); render(); showNotice(`+${p}pt 獲得しました！`); return;
    }
    case 'video-more': state.videoMore = true; render(); return;
    case 'borrow-yes': {
      const title = state.bookId;
      if (state.bookLoans.some(l => l.title === title && !l.returned)) { showNotice('この本はすでに貸出・予約中です。'); return; }
      const loan = { title, from: ymd(new Date()), to: ymd(addDays(14)), returned: false };
      state.bookLoans.unshift(loan); state.lastLoan = loan; pushNotice('図書を予約しました', `「${title}」を予約しました。返却期限は${loan.to}です。`, '▤', 'blue', '学校'); navigate('book-borrow-done', true); return;
    }
    case 'return-yes': {
      const l = state.bookLoans.find(x => x.title === state.returnTitle && !x.returned);
      if (l) { l.returned = true; pushNotice('図書を返却しました', `「${l.title}」の返却を受け付けました。`, '▤', 'blue', '学校'); }
      navigate('book-return-done', true); return;
    }
    case 'demo-use-ticket': {
      const t = state.tickets[state.useTicket];
      if (t) { t.used = true; state.ticketTab = '使用済み・履歴'; }
      showNotice('読み取りが完了しました。'); goBack(); return;
    }
    case 'withdraw-work': {
      const wp = d.post ? state.myPosts.find(x => x.id === d.post) : null;
      if (wp) { state.workDraft = { title: wp.title, url: wp.url, tags: wp.tags, description: wp.description, visibility: wp.visibility, imageData: wp.imageData }; state.myPosts = state.myPosts.filter(x => x.id !== wp.id); state.currentPostId = ''; }
      showNotice('申請を取り下げて下書きに戻しました。'); navigate('work-post'); return;
    }
  }
}

/* ===== 追加修正：フォロー／いいね／共有／作品リンク／求人PDF／選考状況／プロフィール／投稿の審査 ===== */
const JOB_EXTRA = {"brexa": {"company": "株式会社 BREXA Communications", "kana": "フレクコミュニケーションズ", "role": "IT系職種（総合職）", "lead": "営業・エンジニア企画・契約業務", "tags": ["2年制・4年制", "情報通信業"], "openings": 40, "salaryLabel": "月給", "salary": "210,000円", "bonus": "昇給：年1回 ／ 賞与：年2回", "housing": "住宅手当（上限17,250円）／借上社宅あり", "commute": "実費支給（限度額：月40,000円迄）", "insurance": "健康保険・厚生年金・雇用保険・労災保険", "area": "東京、神奈川、埼玉、千葉", "hours": "09:30 ～ 18:00", "hoursNote": "（実働8時間 / 休憩60分）", "holiday": "完全週休2日制", "holidayNote": "土日祝・年末年始・夏季", "accept": "2026年10月15日 ～ 随時受付中", "flow": "書類選考、面接試験（2回）、適性検査", "qual": "2027年3月卒業見込の方（専門学校・短大・大学）／ 文理・学科不問", "duty": "法人向けITサービスの提案営業、システム導入の企画支援、契約・見積業務。入社後は約3か月の研修を経て配属します。", "steps": ["エントリー", "書類選考", "面接（2回）", "適性検査", "内定"]}, "creative": {"company": "株式会社クリエイティブ", "kana": "カブシキガイシャ クリエイティブ", "role": "Webデザイナー（インターン）", "lead": "Webサイト・アプリのUI/UXデザイン補助", "tags": ["インターン", "デザイン職", "情報通信業"], "openings": 5, "salaryLabel": "時給", "salary": "1,200円〜", "bonus": "昇給：実績に応じて見直し ／ 賞与：なし（インターン期間）", "housing": "住宅手当：なし（遠方の方は相談可）", "commute": "実費支給（限度額：日額1,000円）", "insurance": "労災保険（インターン期間中）", "area": "東京都 渋谷区（本社オフィス）", "hours": "10:00 ～ 18:00", "hoursNote": "（実働7時間 / 休憩60分・週2〜3日）", "holiday": "土日祝（シフト制）", "holidayNote": "授業・試験期間は調整可", "accept": "2026年11月1日 ～ 2026年12月20日", "flow": "書類・作品選考、面接（1回）、課題制作", "qual": "Figma等のデザインツールの使用経験がある方 ／ ポートフォリオ提出必須", "duty": "Webサイトやアプリのデザイン制作補助、バナー・LP制作、デザインレビューへの参加。メンターが付き、実務を学べます。", "steps": ["エントリー", "書類・作品選考", "面接（1回）", "課題制作", "参加決定"]}, "future": {"company": "株式会社Future", "kana": "カブシキガイシャ フューチャー", "role": "システムエンジニア（新卒）", "lead": "システム開発の設計・実装・テスト", "tags": ["正社員", "2年制・4年制", "情報通信業"], "openings": 15, "salaryLabel": "月給", "salary": "25万〜35万円", "bonus": "昇給：年1回 ／ 賞与：年2回（昨年度実績 4.0か月）", "housing": "住宅手当：月20,000円", "commute": "全額支給", "insurance": "健康保険・厚生年金・雇用保険・労災保険", "area": "東京都 千代田区（本社）", "hours": "09:00 ～ 17:30", "hoursNote": "（実働7.5時間 / 休憩60分・フレックスあり）", "holiday": "完全週休2日制", "holidayNote": "土日祝・年末年始・有給休暇", "accept": "2026年10月1日 ～ 2026年12月末", "flow": "書類選考、技術面接、最終面接", "qual": "2027年3月卒業見込の方 ／ プログラミング経験歓迎（言語不問）", "duty": "業務システム・Webアプリケーションの設計、実装、テスト、運用保守。入社後はOJTでチーム開発に参加します。", "steps": ["エントリー", "書類選考", "技術面接", "最終面接", "内定"]}, "nextwave": {"company": "株式会社ネクストウェーブ", "kana": "カブシキガイシャ ネクストウェーブ", "role": "Webエンジニア（新卒）", "lead": "Webサービスのフロントエンド開発", "tags": ["新卒", "Web開発", "フロントエンド"], "openings": 2, "salaryLabel": "月給", "salary": "260,000円〜", "bonus": "昇給：年1回 ／ 賞与：年2回", "housing": "住宅手当：月15,000円", "commute": "全額支給", "insurance": "健康保険・厚生年金・雇用保険・労災保険", "area": "東京都 新宿区", "hours": "10:00 ～ 19:00", "hoursNote": "（実働8時間 / 休憩60分・フレックスあり）", "holiday": "完全週休2日制", "holidayNote": "土日祝・年末年始", "accept": "2026年10月20日 ～ 2026年12月末", "flow": "書類選考、技術面接、最終面接", "qual": "2027年3月卒業見込の方 ／ プログラミング経験歓迎（言語不問）", "duty": "HTML/CSS/JavaScriptを使った画面開発、API接続、表示速度やアクセシビリティの改善を担当します。", "steps": ["エントリー", "書類選考", "面接", "結果通知"]}, "atelier-note": {"company": "株式会社アトリエノート", "kana": "カブシキガイシャ アトリエノート", "role": "UIデザイナーアシスタント", "lead": "UIデザイナーアシスタント", "tags": ["インターン", "UI/UX", "デザイン"], "openings": 2, "salaryLabel": "時給", "salary": "1,300円〜", "bonus": "昇給：実績に応じて見直し ／ 賞与：なし", "housing": "住宅手当：なし", "commute": "実費支給（限度額：日額1,000円）", "insurance": "労災保険（インターン期間中）", "area": "東京都 世田谷区（週2日〜）", "hours": "11:00 ～ 18:00", "hoursNote": "（実働6時間 / 休憩60分・週2日〜）", "holiday": "シフト制（授業に合わせて調整可）", "holidayNote": "学業優先で日程を相談できます", "accept": "2026年11月1日 ～ 随時受付中", "flow": "書類・作品選考、面談（1回）", "qual": "Figma等のデザインツールの使用経験がある方 ／ ポートフォリオ提出必須", "duty": "Figmaでの画面案作成、デザインシステムの整理、プロトタイプの操作テストをサポートします。", "steps": ["エントリー", "書類選考", "面接", "結果通知"]}, "cloudlink": {"company": "株式会社クラウドリンク", "kana": "カブシキガイシャ クラウドリンク", "role": "クラウド運用エンジニア（新卒）", "lead": "クラウド運用エンジニア", "tags": ["新卒", "クラウド", "インフラ"], "openings": 2, "salaryLabel": "月給", "salary": "245,000円〜", "bonus": "昇給：年1回 ／ 賞与：年2回", "housing": "住宅手当：月10,000円／借上社宅制度あり", "commute": "実費支給（限度額：月30,000円迄）", "insurance": "健康保険・厚生年金・雇用保険・労災保険", "area": "神奈川県 横浜市", "hours": "09:30 ～ 18:30", "hoursNote": "（実働8時間 / 休憩60分・交代制の運用日あり）", "holiday": "完全週休2日制", "holidayNote": "土日祝・年末年始・夏季", "accept": "2026年10月10日 ～ 2026年12月20日", "flow": "書類選考、面接（2回）、適性検査", "qual": "2027年3月卒業見込の方 ／ ネットワーク・サーバの基礎知識があれば歓迎", "duty": "クラウド環境の稼働監視、ログ確認、障害の一次切り分け、定型作業の自動化を担当します。", "steps": ["エントリー", "書類選考", "面接", "結果通知"]}, "pixel-support": {"company": "ピクセルサポート株式会社", "kana": "ピクセルサポート カブシキガイシャ", "role": "社内ヘルプデスク", "lead": "社内ヘルプデスク", "tags": ["アルバイト", "社内IT", "サポート"], "openings": 2, "salaryLabel": "時給", "salary": "1,250円〜", "bonus": "昇給：半年ごとに見直し ／ 賞与：なし", "housing": "住宅手当：なし", "commute": "実費支給（限度額：日額1,000円）", "insurance": "労災保険（雇用形態に応じて社会保険に加入）", "area": "東京都 品川区（週3日〜）", "hours": "10:00 ～ 17:00", "hoursNote": "（実働6時間 / 休憩60分・週3日〜）", "holiday": "シフト制", "holidayNote": "学業との両立ができます", "accept": "2026年11月1日 ～ 随時受付中", "flow": "書類選考、面接（1回）", "qual": "PC操作に慣れている方 ／ 週3日以上勤務できる方歓迎", "duty": "社員からのPCやアカウントに関する問い合わせ対応、端末セットアップ、FAQ更新を行います。", "steps": ["エントリー", "書類選考", "面接", "結果通知"]}, "devbridge": {"company": "株式会社デブブリッジ", "kana": "カブシキガイシャ デブブリッジ", "role": "アプリケーションエンジニア（新卒）", "lead": "アプリケーションエンジニア", "tags": ["新卒", "アプリ開発", "研修あり"], "openings": 2, "salaryLabel": "月給", "salary": "255,000円〜", "bonus": "昇給：年1回 ／ 賞与：年2回", "housing": "住宅手当：月10,000円", "commute": "全額支給", "insurance": "健康保険・厚生年金・雇用保険・労災保険", "area": "東京都 中央区", "hours": "09:30 ～ 18:00", "hoursNote": "（実働7.5時間 / 休憩60分）", "holiday": "完全週休2日制", "holidayNote": "土日祝・年末年始・有給休暇", "accept": "2026年10月15日 ～ 2026年12月末", "flow": "書類選考、技術面接、最終面接", "qual": "2027年3月卒業見込の方 ／ Java・C#・Swift・Kotlinのいずれかの学習経験歓迎", "duty": "業務システムやスマートフォンアプリの機能設計、実装、テストをチームで進めます。", "steps": ["エントリー", "書類選考", "面接", "結果通知"]}, "game-studio": {"company": "スタジオ・ノヴァ株式会社", "kana": "スタジオ・ノヴァ カブシキガイシャ", "role": "ゲーム開発プログラマー（新卒）", "lead": "ゲーム開発プログラマー", "tags": ["新卒", "ゲーム開発", "Unity"], "openings": 2, "salaryLabel": "月給", "salary": "240,000円〜", "bonus": "昇給：年1回 ／ 賞与：年2回（業績連動あり）", "housing": "住宅手当：なし（社宅相談可）", "commute": "実費支給（限度額：月30,000円迄）", "insurance": "健康保険・厚生年金・雇用保険・労災保険", "area": "東京都 中野区", "hours": "10:00 ～ 19:00", "hoursNote": "（実働8時間 / 休憩60分・プロジェクトにより変動）", "holiday": "完全週休2日制", "holidayNote": "土日祝・年末年始", "accept": "2026年10月25日 ～ 2027年1月末", "flow": "書類・作品選考、実技（簡単なプログラミング課題）、面接（2回）", "qual": "2027年3月卒業見込の方 ／ C#・Unityで制作した作品（ポートフォリオ）の提出", "duty": "ゲーム内機能の実装、物理挙動の調整、パフォーマンス確認、動作検証を担当します。", "steps": ["エントリー", "書類選考", "面接", "結果通知"]}, "techspark-intern": {"company": "株式会社テックスパーク", "kana": "カブシキガイシャ テックスパーク", "role": "フロントエンド開発インターン", "lead": "フロントエンド開発インターン", "tags": ["インターン", "フロントエンド", "実務体験"], "openings": 2, "salaryLabel": "時給", "salary": "1,400円〜", "bonus": "昇給：実績に応じて見直し ／ 賞与：なし", "housing": "住宅手当：なし", "commute": "実費支給（限度額：日額1,000円）", "insurance": "労災保険（インターン期間中）", "area": "東京都 渋谷区（週2日〜）", "hours": "10:30 ～ 18:30", "hoursNote": "（実働7時間 / 休憩60分・週2日〜）", "holiday": "シフト制", "holidayNote": "授業・試験期間は調整可", "accept": "2026年11月1日 ～ 2026年12月25日", "flow": "書類選考、面談（1回）", "qual": "HTML/CSS/JavaScriptの基礎がある方 ／ チーム開発に興味がある方", "duty": "既存Webサービスの画面改修、コンポーネント実装、コードレビュー補助を行います。", "steps": ["エントリー", "書類選考", "面接", "結果通知"]}, "mori-design-intern": {"company": "森デザインラボ", "kana": "モリデザインラボ", "role": "Web制作アシスタント", "lead": "グラフィックデザインインターン", "tags": ["インターン", "グラフィック", "制作"], "openings": 2, "salaryLabel": "時給", "salary": "1,250円〜", "bonus": "昇給：なし ／ 賞与：なし", "housing": "住宅手当：なし", "commute": "実費支給（限度額：日額800円）", "insurance": "労災保険（インターン期間中）", "area": "東京都 杉並区（週2日〜）", "hours": "10:00 ～ 17:00", "hoursNote": "（実働6時間 / 休憩60分・週2日〜）", "holiday": "シフト制", "holidayNote": "授業に合わせて相談可", "accept": "2026年11月10日 ～ 2026年12月末", "flow": "書類・作品選考、面談（1回）", "qual": "HTML/CSSの基礎がある方 ／ ポートフォリオ（簡単なものでも可）の提出", "duty": "SNS投稿画像やWebバナーの制作、入稿データの整理、デザイン案の修正を担当します。", "steps": ["エントリー", "書類選考", "面接", "結果通知"]}, "brighthelp": {"company": "ブライトヘルプ株式会社", "kana": "ブライトヘルプ カブシキガイシャ", "role": "PCキッティング・サポート", "lead": "テクニカルサポート", "tags": ["正社員", "テクニカルサポート", "顧客対応"], "openings": 2, "salaryLabel": "時給", "salary": "1,300円〜", "bonus": "昇給：半年ごとに見直し ／ 賞与：なし", "housing": "住宅手当：なし", "commute": "実費支給（限度額：日額1,000円）", "insurance": "労災保険（雇用形態に応じて社会保険に加入）", "area": "東京都 江東区（週3日〜）", "hours": "09:00 ～ 17:00", "hoursNote": "（実働7時間 / 休憩60分・週3日〜）", "holiday": "シフト制", "holidayNote": "土日は応相談", "accept": "2026年11月1日 ～ 随時受付中", "flow": "書類選考、面接（1回）", "qual": "PCの基本操作ができる方 ／ 週3日以上勤務できる方歓迎", "duty": "顧客からの技術的な問い合わせを受け、再現確認やFAQ・ナレッジの更新を行います。", "steps": ["エントリー", "書類選考", "面接", "結果通知"]}, "dataworks": {"company": "株式会社データワークス", "kana": "カブシキガイシャ データワークス", "role": "データ活用エンジニア（新卒）", "lead": "データエンジニア", "tags": ["正社員", "データ", "SQL"], "openings": 2, "salaryLabel": "月給", "salary": "265,000円〜", "bonus": "昇給：年1回 ／ 賞与：年2回", "housing": "住宅手当：月12,000円", "commute": "全額支給", "insurance": "健康保険・厚生年金・雇用保険・労災保険", "area": "東京都 品川区", "hours": "09:30 ～ 18:00", "hoursNote": "（実働7.5時間 / 休憩60分）", "holiday": "完全週休2日制", "holidayNote": "土日祝・年末年始・有給休暇", "accept": "2026年10月20日 ～ 2026年12月末", "flow": "書類選考、適性検査、面接（2回）", "qual": "2027年3月卒業見込の方 ／ SQLやPythonの学習経験歓迎", "duty": "SQLによるデータ抽出・加工、定期集計の自動化、データ品質チェックを担当します。", "steps": ["エントリー", "書類選考", "面接", "結果通知"]}};


function iconBookmark(filled) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v17l-6-4.2L6 21V4Z" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
}
function iconShare() {
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V4m0 0L8 8m4-4 4 4"/><path d="M5 12v7h14v-7"/></g></svg>';
}
function resolveUrl(url) {
  try { return new URL(url, location.href).href; } catch (e) { return ''; }
}
function openExternal(url) {
  const full = resolveUrl(url);
  if (!full) { showNotice('リンクを開けませんでした。'); return; }
  const internal = !/^https?:/i.test(String(url));
  const w = window.open(full, '_blank', internal ? '' : 'noopener');
  if (!w) location.href = full;
}
function openLabel(work) {
  return { 'ゲーム': '▶ ゲームをプレイする', 'Webサイト': '↗ サイトを開く', 'アプリ': '↗ アプリを開く', '3D・CG': '↗ 作品を見る' }[work.category] || '↗ 作品を開く';
}
function workLinkCard(work) {
  if (!work.url) return '';
  return `<section class="work-link-card"><span aria-hidden="true">🔗</span><div><strong>作品リンク</strong><small>${escapeHtml(work.url)}</small></div><button type="button" data-open-work="${escapeHtml(work.id)}">開く ↗</button></section>`;
}
function shareItem(kind, id) {
  let title = '', url = location.href;
  if (kind === 'work') { const w = works.find(x => x.id === id); if (w) { title = w.title; if (w.url) url = resolveUrl(w.url) || url; } }
  else { const j = jobs.find(x => x.id === id); if (j) title = `${j.company} ${j.title}`; }
  if (navigator.share) { navigator.share({ title, url }).catch(() => {}); return; }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(() => showNotice('リンクをコピーしました。'), () => showNotice(`リンク：${url}`));
    return;
  }
  showNotice(`リンク：${url}`);
}
const authorName = () => (state.profile.name && state.profile.name !== '未設定') ? state.profile.name : '山田 太郎';

/* ---------- 求人詳細（職種ごとの内容） ---------- */
function jobDetailScreen() {
  const job = jobs.find(item => item.id === state.jobId) || jobs[0];
  const x = JOB_EXTRA[job.id] || {company:job.company,kana:'',role:job.title,lead:job.description,tags:[job.type],salaryLabel:'給与',salary:job.salary,openings:'未掲載',bonus:'未掲載',housing:'未掲載',commute:'未掲載',insurance:'未掲載',area:job.location,hours:'未掲載',hoursNote:'',holiday:'未掲載',holidayNote:'',accept:'未掲載',flow:'未掲載'};
  return `
    <div class="job-detail-view" data-visual="${job.id}">
      <header class="job-detail-header">
        <button type="button" data-action="back" aria-label="戻る">‹</button><h1>求人詳細</h1>
        <button type="button" data-share="job:${job.id}" aria-label="共有">${iconShare()}</button>
      </header>
      <div class="job-detail-scroll">
        <section class="job-source-card">
          <div class="job-company-row"><span class="job-company-mark">${jobArtwork(job.art, job.id)}</span><div><strong>${escapeHtml(x.company)}</strong><small>${escapeHtml(x.kana)}</small></div></div>
          <h2>${escapeHtml(x.role)}</h2>
          <p>${escapeHtml(x.lead)}</p>
          <div class="job-source-tags">${x.tags.map(t => `<span>${escapeHtml(t)}</span>`).join('')}<b>NEW</b></div>
          <div class="job-salary-row"><span>${escapeHtml(x.salaryLabel)} <strong>${escapeHtml(x.salary)}</strong></span><small>採用予定 <strong>${x.openings === '未掲載' ? x.openings : x.openings + '名'}</strong></small></div>
        </section>
        <section class="job-source-section"><h2>給与・待遇・福利厚生</h2>
          <p><i>⌃</i><span>昇給・賞与<br><strong>${escapeHtml(x.bonus)}</strong></span></p>
          <p><i>⌂</i><span>住宅支援・手当<br><strong>${escapeHtml(x.housing)}</strong></span></p>
          <p><i>▢</i><span>通勤交通費<br><strong>${escapeHtml(x.commute)}</strong></span></p>
          <p><i>◉</i><span>加入保険<br><strong>${escapeHtml(x.insurance)}</strong></span></p>
        </section>
        <section class="job-source-section"><h2>勤務地・就業時間</h2>
          <small>勤務予定地</small><strong>${escapeHtml(x.area)}</strong>
          <div class="job-hours-row"><span><small>勤務時間</small><strong>${escapeHtml(x.hours)}</strong><small>${escapeHtml(x.hoursNote)}</small></span><span><small>休日休暇</small><strong>${escapeHtml(x.holiday)}</strong><small>${escapeHtml(x.holidayNote)}</small></span></div>
        </section>
        <section class="job-source-section job-selection-section"><h2>選考・応募フロー</h2>
          <small>受付期間</small><strong>${escapeHtml(x.accept)}</strong>
          <small>選考内容</small><strong>${escapeHtml(x.flow)}</strong>
          ${JOB_PDF_FILES[job.id] ? `<button type="button" data-open-pdf="job:${job.id}">▤ 求人票（PDF）を確認する ↗</button>` : `<p class="job-pdf-unavailable">この求人のPDF求人票は未収録です。募集内容は上記の求人詳細をご確認ください。</p>`}
        </section>
      </div>
      <footer class="job-detail-footer"><button type="button" data-bookmark="${job.id}" aria-label="求人を保存">${state.savedJobs.includes(job.id) ? '♥' : '♡'}</button>${state.applied.includes(job.id) ? '<button type="button" data-route="selection">応募状況を確認する</button>' : '<button type="button" data-route="job-guide">応募・キャリア相談に進む</button>'}</footer>
    </div>
  `;
}

/* ---------- 選考状況・応募管理 ---------- */
const SEL_STEPS = ['応募登録', '学校確認・準備', '書類・作品選考', '面接', '結果通知'];
const SEL_STAGE = { '学校確認・準備中': 1, '書類・作品選考中': 2, '一次面接 日程調整': 3, '選考終了': 4 };
function addSelection() {
  const job = jobs.find(j => j.id === state.jobId) || jobs[0];
  const x = JOB_EXTRA[job.id] || {};
  const entry = { id: 'app-' + job.id, company: x.company || job.company, title: x.role || job.title, status: '学校確認・準備中', tone: 'blue', when: '本日 応募登録', note: '📌 次のアクション：担任教員へ応募書類を提出', action: '詳細・メモ', memo: '', fresh: true };
  const i = state.selections.findIndex(s => s.company === entry.company && !s.past);
  if (i >= 0) { entry.memo = state.selections[i].memo; state.selections.splice(i, 1); }
  state.selections.unshift(entry);
  if (!state.applied.includes(job.id)) state.applied.push(job.id);
  pushNotice('応募を受け付けました', `${entry.company}への応募を学校に登録しました。`, '▣', 'blue', '学校');
}
function selectionScreen() {
  const t = state.selTab, cur = state.selections.filter(s => !s.past), past = state.selections.filter(s => s.past);
  const list = t === '進行中' ? cur : past;
  return `<div class="figma-detail sel-page">${backToolbar('選考状況・応募管理')}${tabsHtml([['進行中', `進行中（${cur.length}）`], ['過去の履歴', `過去の履歴（${past.length}）`]], t, 'data-sel-tab')}
    <div class="sel-list">${list.map(s => `<article class="sel-card ${s.fresh ? 'is-new' : ''}"><div class="sel-top"><span class="sel-chip ${s.tone}">● ${escapeHtml(s.status)}</span><small>${escapeHtml(s.when)}</small></div><strong>${escapeHtml(s.company)}</strong><small class="sel-role">${escapeHtml(s.title)}</small>${s.note ? `<div class="sel-note ${s.tone === 'orange' ? 'warm' : ''}">${escapeHtml(s.note)}</div>` : ''}<button type="button" class="sel-more" data-sel-detail="${escapeHtml(s.id)}">${escapeHtml(s.action || '詳細・メモ')} →</button></article>`).join('') || '<div class="empty-state">該当する応募はありません。</div>'}</div></div>`;
}
function selectionDetailScreen() {
  const s = state.selections.find(x => x.id === state.selDetail);
  if (!s) return selectionScreen();
  const stage = SEL_STAGE[s.status] ?? 1;
  return `<div class="figma-detail sel-page">${backToolbar('応募の詳細')}
    <article class="sel-card"><div class="sel-top"><span class="sel-chip ${s.tone}">● ${escapeHtml(s.status)}</span><small>${escapeHtml(s.when)}</small></div><strong>${escapeHtml(s.company)}</strong><small class="sel-role">${escapeHtml(s.title)}</small>${s.note ? `<div class="sel-note ${s.tone === 'orange' ? 'warm' : ''}">${escapeHtml(s.note)}</div>` : ''}</article>
    <section class="rs-steps"><h2>選考ステップ</h2>${SEL_STEPS.map((a, i) => `<div class="rs-step ${i < stage ? 'done' : i === stage ? 'now' : 'wait'}"><span>${i < stage ? '✓' : i === stage ? '●' : '○'}</span><div><strong>${a}</strong></div></div>`).join('')}</section>
    <form class="sel-memo" data-form="sel-memo"><h2>メモ</h2><textarea name="memo" rows="4" placeholder="面接の日程・準備メモなどを書いておけます">${escapeHtml(s.memo || '')}</textarea><button class="figma-primary-button" type="submit">メモを保存する</button></form>
    <button class="outline-button full-width" type="button" data-route="jobs">求人一覧を見る</button></div>`;
}

/* ---------- プロフィール編集 ---------- */
function profileEditScreen() {
  const p = state.profile;
  return `${backToolbar('プロフィール編集')}<form class="form-card" data-form="profile"><div class="avatar-container" style="text-align:center;margin-bottom:16px"><img id="profileAvatarImg" src="${p.avatar || 'assets/home-avatar.png'}" alt="プロフィールアイコン" style="width:100px;height:100px;border-radius:50%;object-fit:cover;border:3px solid #ccc;display:block;margin:0 auto 10px"><input type="file" id="avatarFileInput" accept="image/*" style="display:none"><button type="button" id="changeAvatarBtn" style="padding:6px 14px;font-size:13px;border-radius:20px;border:1px solid #aaa;background:#fff;cursor:pointer">📷 アイコンを変更</button></div><label class="field-label">名前</label><input class="text-field" name="name" value="${escapeHtml(p.name === '未設定' ? '' : p.name)}" placeholder="名前を入力"><label class="field-label">学科</label><select class="text-field" name="dept"><option value="">学科を選択</option>${['高度専門士情報技術科', '高度情報技術科'].map(d => `<option value="${d}" ${p.dept === d ? 'selected' : ''}>${d}</option>`).join('')}</select><label class="field-label">自己紹介</label><textarea class="text-field" name="bio" rows="4" placeholder="自己紹介を入力">${escapeHtml(p.bio || '')}</textarea><button class="primary-button full-width" type="submit">保存する</button></form>`;
}

/* ---------- 投稿した作品（審査中／審査OK） ---------- */
const fmtDT = ms => { const d = new Date(ms); return `${ymd(d)} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`; };
function postCategory(tags) {
  const t = (tags || []).join(' ');
  if (/アプリ/.test(t)) return 'アプリ';
  if (/Blender|3D(?!アクション)|CG/.test(t)) return '3D・CG';
  if (/Web/.test(t)) return 'Webサイト';
  return 'ゲーム';
}
function savePost() {
  const d = state.workDraft || {};
  const data = { title: d.title || '無題の作品', tags: d.tags || [], url: d.url || '', description: d.description || '', visibility: d.visibility || '学内生・講師に限定公開', imageData: d.imageData || '' };
  const existing = state.myPosts.find(p => p.id === state.currentPostId && p.status === 'review');
  if (existing) { Object.assign(existing, data); return; }
  const p = { id: String(Date.now()), status: 'review', at: Date.now(), ...data };
  state.myPosts.unshift(p); state.currentPostId = p.id;
}
function approvePost(id) {
  const p = state.myPosts.find(x => x.id === id);
  if (!p || p.status === 'approved') return null;
  p.status = 'approved'; p.approvedAt = Date.now();
  const category = postCategory(p.tags);
  addPostWork(p);
  pushNotice('作品の審査が完了しました', `「${p.title}」が公開されました。`, '▧', 'blue', 'その他');
  if (state.currentPostId === id) state.currentPostId = '';
  return p;
}
function postThumb(p) { return `<span class="mw-thumb ${p.imageData ? '' : 'art-blue'}" ${p.imageData ? `style="background-image:url('${p.imageData}');background-size:cover;background-position:center"` : ''}></span>`; }
function postCard(p) {
  if (p.status === 'review') {
    return `<article class="mw-card"><div class="mw-band amber"><span>● 専任講師が審査中</span><span>目安：1〜2営業日</span></div><div class="mw-body">${postThumb(p)}<div><span class="mw-tag amber">審査中</span><strong>${escapeHtml(p.title)}</strong><small class="mw-tech">${escapeHtml(p.tags.join(' • ') || '—')}</small><small class="mw-meta">提出日：${fmtDT(p.at)}</small></div></div><button type="button" class="mw-link" data-review-post="${p.id}">審査状況の詳細を確認する ›</button><button type="button" class="mw-link demo" data-action="approve-post" data-post="${p.id}">（デモ）審査OKにする</button></article>`;
  }
  return `<article class="mw-card"><div class="mw-band green"><span>${p.visibility.includes('限定') ? '🔒 ' + escapeHtml(p.visibility) : '全体公開中'}</span><span>公開日：${ymd(new Date(p.approvedAt))}</span></div><div class="mw-body">${postThumb(p)}<div><span class="mw-tag green">審査OK・公開中</span><strong>${escapeHtml(p.title)}</strong><small class="mw-tech">${escapeHtml(p.tags.join(' • ') || '—')}</small><small class="mw-meta">👁 0回　🎮 0プレイ　♥ 0</small></div></div><button type="button" class="mw-link" data-work="post-${p.id}">作品ページを開く ›</button></article>`;
}
function myWorksScreen() {
  const t = state.myWorksTab;
  const rev = state.myPosts.filter(p => p.status === 'review'), okp = state.myPosts.filter(p => p.status === 'approved');
  const right = t === '公開済み' ? '<button class="tk-howto" type="button" data-route="help">公開設定ヘルプ</button>' : '<button class="tk-howto" type="button" data-route="review-guide">審査ガイド</button>';
  const card = (cls, band, bandR, tagCls, tag, title, tech, meta, linkCls, link, route, art) =>
    `<article class="mw-card"><div class="mw-band ${cls}"><span>${band}</span><span>${bandR}</span></div><div class="mw-body"><span class="mw-thumb ${art}"></span><div><span class="mw-tag ${tagCls}">${tag}</span><strong>${title}</strong><small class="mw-tech">${tech}</small>${meta}</div></div><button type="button" class="mw-link ${linkCls}" data-route="${route}">${link} ›</button></article>`;
  const pending = rev.map(postCard).join('')
    + card('amber', '● 専任講師が審査中 (60%)', '目安：明日 18:00', 'amber', '審査中', 'Cyber Dash : Neon City', 'Unity / C# • 3Dアクション', '<small class="mw-meta">提出日：' + ymd(addDays(-2)) + ' 09:41</small>', '', '審査状況の詳細を確認する', 'review-status', 'art-blue')
    + card('red', '⚠ 修正のお願い（差し戻し）', (addDays(-3).getMonth() + 1) + '/' + addDays(-3).getDate() + ' 届出', 'red', '要修正', 'Ancient Maze VR', 'Unreal Engine 5 • VR', '<small class="mw-meta red">理由：プレイ用URLが非公開設定になっています</small>', 'red', '内容を修正して再審査に出す', 'work-post', 'art-purple')
    + '<button type="button" class="mw-info" data-route="review-guide"><span>💡</span><span><strong>作品審査の流れについて</strong><small>通常1〜2営業日で講師による動作確認が完了します</small></span><i>›</i></button>';
  const published = okp.map(postCard).join('')
    + card('green', '全体公開中（Web & アプリ）', '公開日：2026/10/28', 'green', '全体公開', 'Pixel Knight : Retro Dungeon', 'Unity / C# • 2Dアクション', '<small class="mw-meta">👁 412回　🎮 168プレイ　♥ 38</small>', '', '作品ページを開く・シェアする', 'works', 'art-navy')
    + card('blue', '🔒 学内生・講師に限定公開中', '公開日：2026/09/15', 'blue', '学内限定', 'Project : AERO MECHA VR', 'Unreal Engine 5 • VRシューティング', '<small class="mw-meta">👁 189回　🎮 54プレイ　♥ 19</small>', '', '作品ページを開く・設定を変更', 'works', 'art-teal')
    + '<button type="button" class="mw-info green" data-route="jobs"><span>💼</span><span><strong>ポートフォリオ連携と企業スカウト</strong><small>全体公開中の作品は「求人」タブの企業担当者も閲覧できます</small></span><i>›</i></button>';
  return `<div class="figma-detail mw-page">${topBar('マイページ', right)}${tabsHtml([['審査中', `審査中・申請中 (${rev.length + 2})`], ['公開済み', `公開済み・履歴 (${okp.length + 2})`]], t, 'data-mw-tab')}${t === '審査中' ? pending : published}</div>`;
}
function reviewStatusScreen() {
  const p = state.myPosts.find(x => x.id === state.reviewTarget);
  const ok = p && p.status === 'approved';
  const title = p ? escapeHtml(p.title) : 'Cyber Dash : Neon City';
  const tech = p ? escapeHtml(p.tags.join(' • ') || '—') : 'Unity / C# • 3Dアクション';
  const pid = p ? `#PRJ-2026-${p.id.slice(-4)}` : '#PRJ-2026-8812';
  const when = p ? fmtDT(p.at) : ymd(addDays(-2)) + ' 09:41';
  const steps = ok
    ? [['done', '作品提出・受付完了', ''], ['done', 'プレイURLの疎通確認', ''], ['done', '規定チェック・講師審査', ''], ['done', '審査承認・学内公開', '審査OK・公開されました']]
    : [['done', '作品提出・受付完了', `正常にデータを受信しました (${when.slice(-5)})`], ['done', 'プレイURLの疎通確認', '接続を確認完了'], ['now', '規定チェック・講師審査中', '著作権素材・公序良俗ガイドラインを確認中'], ['wait', '審査承認・学内公開', '']];
  const status = ok
    ? '<section class="rs-status ok"><span>✅</span><div><b>審査OK</b><strong>作品が公開されました</strong><small>学生作品に掲載されています</small></div></section>'
    : '<section class="rs-status"><span>🕘</span><div><b>審査中 (60%)</b><strong>講師による内容確認中</strong><small>結果の目安：明日 18:00 頃まで</small></div></section>';
  const actions = !p ? `<button class="outline-button full-width" type="button" data-route="work-detail">提出した内容をプレビュー確認</button><button class="rs-withdraw" type="button" data-action="withdraw-work">申請を取り下げて下書きに戻す</button>`
    : ok ? `<button class="figma-primary-button" type="button" data-work="post-${p.id}">作品ページを開く</button>`
    : `<button class="figma-primary-button" type="button" data-action="approve-post" data-post="${p.id}">（デモ）審査OKにする</button><button class="rs-withdraw" type="button" data-action="withdraw-work" data-post="${p.id}">申請を取り下げて下書きに戻す</button>`;
  return `<div class="figma-detail rs-page">${topBar('審査状況の確認', '<span class="rs-help">?</span>')}${status}
    <section class="rs-work">${p ? postThumb(p) : '<span class="mw-thumb art-blue"></span>'}<div><strong>${title}</strong><small>${tech}</small><small>提出ID：${pid}</small><small>提出日時：${when}</small></div></section>
    <section class="rs-steps"><h2>審査ステップの進捗</h2>${steps.map(([s, a, b]) => `<div class="rs-step ${s}"><span>${s === 'done' ? '✓' : s === 'now' ? '●' : '○'}</span><div><strong>${a}</strong>${b ? `<small>${b}</small>` : ''}</div></div>`).join('')}</section>
    <section class="rs-team"><h2>担当審査チーム</h2><div><span>教</span><div><strong>ゲーム開発学科 専任講師陣</strong><small>平日 10:00〜18:00 に順次審査を実施しています</small></div></div><p>● 修正点がある場合はコメント付きで差し戻されます</p></section>
    ${actions}</div>`;
}

/* ---------- 追加の操作 ---------- */
function handleMore(el) {
  const d = el.dataset;
  if (d.follow !== undefined) {
    const i = state.followed.indexOf(d.follow);
    if (i >= 0) { state.followed.splice(i, 1); render(); showNotice('フォローを解除しました。'); }
    else { state.followed.push(d.follow); render(); showNotice(`${d.follow}さんをフォローしました。`); }
    return;
  }
  if (d.share) { const [kind, id] = d.share.split(':'); shareItem(kind, id); return; }
  if (d.openWork) {
    const w = works.find(x => x.id === d.openWork);
    if (!w || !w.url) { showNotice('この作品にはリンクが登録されていません。'); return; }
    openExternal(w.url); return;
  }
  if (d.openUrl !== undefined) {
    const u = String(d.openUrl || '').trim();
    if (!u) { showNotice('このサービスのリンクは設定されていません。'); return; }
    openExternal(/^https?:/i.test(u) ? u : 'https://' + u); return;
  }
  if (d.openPdf) {
    if (d.openPdf === 'certificate') { openExternal('pdf/certificate_guide.pdf'); return; }
    const id = d.openPdf.split(':')[1];
    const pdfFile = JOB_PDF_FILES[id];
    if (!pdfFile) { showNotice('この求人のPDF資料はZIP内にありません。求人詳細の内容をご確認ください。'); return; }
    openExternal(`pdf/${pdfFile}`); return;
  }
  if (d.reviewPost) { state.reviewTarget = d.reviewPost; navigate('review-status'); return; }
  if (d.selTab) { state.selTab = d.selTab; render(); return; }
  if (d.selDetail) { state.selDetail = d.selDetail; navigate('selection-detail'); return; }
  if (d.action === 'approve-post') {
    const p = approvePost(d.post);
    if (!p) { showNotice('この投稿はすでに審査済みです。'); return; }
    state.workDraft = { title: p.title, url: p.url, tags: p.tags, description: p.description, visibility: p.visibility, imageData: p.imageData };
    state.myWorksTab = '公開済み';
    if (['work-review', 'review-status'].includes(state.route)) { navigate('work-posted'); showNotice('審査OK！作品が公開されました。'); }
    else { render(); showNotice('審査OK！作品が公開されました。'); }
    return;
  }
}

function exchangeCompleteScreen() {
  const t = state.lastTicket;
  if (!t) return pointsScreen();
  return `<div class="figma-detail ex-page"><div class="ex-head"><h1>交換完了</h1><button type="button" data-route="rewards" aria-label="閉じる">✕</button></div>
    <div class="ex-ok">✓</div><h2 class="ex-title">交換できました！</h2><p class="ex-sub">チケットは「保有チケット」から使えます</p>
    <div class="ex-item"><span class="ex-ico">${escapeHtml(t.icon)}</span><div><strong>${escapeHtml(t.name)}</strong><small>使ったポイント：${fmt(t.points)}pt</small><small>残りポイント：${fmt(state.points)}pt</small></div></div>
    <div class="ex-guide"><h3>使いかた</h3><ol><li>「保有チケット」を開く</li><li>使いたいチケットの「バーコードを表示して使う」を押す</li><li>窓口で職員に画面を見せる</li></ol></div>
    <button class="figma-primary-button" type="button" data-route="tickets">保有チケットを見る</button>
    <button class="outline-button full-width ex-sub-btn" type="button" data-route="rewards">ポイント交換にもどる</button></div>`;
}
function goBooksTop() {
  const i = state.history.lastIndexOf('books-hub');
  if (i >= 0) state.history = state.history.slice(0, i);
  else state.history = state.history.filter(r => !['book-detail', 'book-borrow-confirm', 'book-borrow-done', 'book-list', 'books', 'book-return', 'book-return-confirm', 'book-return-done', 'book-history'].includes(r));
  state.route = 'books-hub'; render();
}

function bookBorrowDoneScreen() {
  const l = state.lastLoan;
  if (!l) return bookListScreen();
  return `<div class="figma-detail br-page"><div class="screen-toolbar tb2"><button class="back-button" type="button" data-action="books-top" aria-label="図書トップへ">${BACK_SVG}</button><h1 class="screen-title"></h1><button class="tk-howto" type="button" data-action="books-top" aria-label="閉じる">✕ 閉じる</button></div>
    <div class="br-ill">📖</div><h2>予約成功しました</h2><p class="br-sub">本が空いたら自動的に借りられます<br>返却期限を厳守しましょう</p>
    <section class="br-card">${miniBook(bookOf(l.title))}<div class="br-due"><small>🕘 返却期限</small><strong>${dueLabel(l.to)}</strong></div></section>
    <p class="br-note">ⓘ 返却期限を過ぎると、延滞料金が発生する場合があります。</p>
    <button class="figma-primary-button" type="button" data-action="books-top">SIW図書トップへ</button>
    <button class="outline-button full-width ex-sub-btn" type="button" data-action="books-top-history">貸出履歴を見る</button></div>`;
}
function bookReturnDoneScreen() {
  return `<div class="dim-view"><section class="dim-card center"><div class="br-ill">📖</div><h2>返却成功しました！</h2><button class="outline-button full-width" type="button" data-action="books-top">SIW図書トップへ</button></section></div>`;
}

/* ===== 整合性・保存・通知・保存一覧 ===== */
const dotDate = d => `${d.getFullYear()}.${pad2(d.getMonth() + 1)}.${pad2(d.getDate())}`;
function hashOf(text) { let h = 7; for (const c of String(text)) h = (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0; return h || 1; }
const RANK_TIERS = [['ブロンズ', 0, 'bronze'], ['シルバー', 1000, 'silver'], ['ゴールド', 3000, 'gold']];
function rankInfo() {
  const t = state.totalEarned; let i = 0;
  RANK_TIERS.forEach((r, k) => { if (t >= r[1]) i = k; });
  const cur = RANK_TIERS[i], nxt = RANK_TIERS[i + 1];
  return { name: cur[0], cls: cur[2], next: nxt ? nxt[1] - t : 0, nextName: nxt ? nxt[0] : '', pct: nxt ? Math.round((t - cur[1]) / (nxt[1] - cur[1]) * 100) : 100 };
}
const rankNextText = r => r.nextName ? `次のランク（${r.nextName}）まで ${fmt(r.next)} pt` : '最高ランクです';
const SERVICE_URLS = { github: 'https://github.com', figma: 'https://www.figma.com', zoom: 'https://zoom.us', moodle: 'https://moodle.org' };

function pushNotice(title, text, icon = '◉', color = 'gold', category = 'その他') {
  state.extraNotices.unshift({ title, text, icon, color, category, at: Date.now() });
  state.extraNotices = state.extraNotices.slice(0, 30);
}
function relTime(ms) {
  const m = Math.floor((Date.now() - ms) / 60000);
  if (m < 1) return 'たった今';
  if (m < 60) return `${m}分前`;
  const h = Math.floor(m / 60);
  return h < 24 ? `${h}時間前` : ymd(new Date(ms));
}
function addPostWork(p) {
  const id = 'post-' + p.id;
  if (works.some(w => w.id === id)) return;
  const category = postCategory(p.tags);
  works.unshift({ id, category, title: p.title, author: authorName(), description: p.description || '投稿された作品です。', likes: 0, comments: 0, art: id, url: p.url, tags: p.tags.length ? p.tags : [category, '作品'], date: dotDate(new Date(p.approvedAt || Date.now())), views: 0 });
}

/* 初期データ：履歴・残高・ランク・日付をそろえる（日付は今日を基準にする） */
(function seedDemoData() {
  const dd = n => ymd(addDays(-n));
  state.pointHistory = [
    ['ログインボーナス', 5, 0], ['毎日くじ', 10, 0], ['動画視聴', 5, 1], ['作品へのいいね', 20, 2], ['アンケート回答', 10, 3],
    ['ポイント交換（滋慶オリジナル マグカップ）', -1000, 5], ['イベント参加', 20, 7], ['連続ログインボーナス', 50, 9], ['学習ミッション達成', 50, 12],
    ['作品公開ボーナス', 400, 16], ['月間ランキング報酬', 500, 21], ['作品投稿ボーナス', 300, 28], ['資格取得の申告', 50, 33], ['初回ウェルカムボーナス', 100, 40]
  ].map(([title, points, ago]) => ({ title, points, date: ago === 0 ? '今日' : dd(ago) }));
  state.points = state.pointHistory.reduce((a, h) => a + h.points, 0);
  state.totalEarned = state.pointHistory.filter(h => h.points > 0).reduce((a, h) => a + h.points, 0);
  state.applied = []; state.extraNotices = []; state.savedTab = '求人'; state.lotteryDate = ''; state.loginDate = '';
  const d5 = addDays(5);
  state.selections[0].note = `🗓 面接候補日：${d5.getMonth() + 1}/${d5.getDate()}(${WEEK[d5.getDay()]}) 14:00〜 オンライン`;
  state.bookLoans[0].from = ymd(addDays(-7)); state.bookLoans[0].to = ymd(addDays(7));
  works.forEach(w => { const h = hashOf(w.id); if (w.views === undefined) w.views = 90 + (h % 900); if (!w.date) w.date = dotDate(addDays(-(3 + (h % 60)))); });
})();

/* 保存（ブラウザを更新しても、ポイントや投稿が消えない） */
const STORE_KEY = 'student-portal-demo-v1';
const PERSIST = ['points', 'totalEarned', 'pointHistory', 'tickets', 'themesOwned', 'lastTicket', 'followed', 'likedWorks', 'savedWorks', 'savedJobs', 'myPosts', 'selections', 'bookLoans', 'lotteryDone', 'lotteryResult', 'lotteryLog', 'lotteryDate', 'watched', 'loginDays', 'loginClaimed', 'loginDate', 'missionDone', 'surveyDone', 'applied', 'extraNotices', 'homeServices', 'customServices'];
function saveState() {
  try {
    const o = {};
    PERSIST.forEach(k => { o[k] = state[k]; });
    const slim = v => (v && v.length > 300000) ? '' : v;
    o.myPosts = state.myPosts.map(p => ({ ...p, imageData: slim(p.imageData) || '' }));
    o.profile = { ...state.profile, avatar: slim(state.profile.avatar) || '' };
    o.workLikes = Object.fromEntries(works.map(w => [w.id, w.likes]));
    localStorage.setItem(STORE_KEY, JSON.stringify(o));
  } catch (e) { /* 保存できなくても動作は続ける */ }
}
function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return;
    const o = JSON.parse(raw);
    PERSIST.forEach(k => { if (o[k] !== undefined) state[k] = o[k]; });
    if (o.profile) state.profile = { ...state.profile, ...o.profile };
    if (o.workLikes) works.forEach(w => { if (o.workLikes[w.id] !== undefined) w.likes = o.workLikes[w.id]; });
    state.myPosts.filter(p => p.status === 'approved').forEach(addPostWork);
    const today = ymd(new Date());
    if (o.lotteryDate !== today) { state.lotteryDone = false; state.lotteryResult = 0; state.lotteryLog = []; }
    if (o.loginDate !== today) state.loginClaimed = false;
  } catch (e) { /* 読み込めなければ初期状態のまま */ }
}
function resetDemo() { try { localStorage.removeItem(STORE_KEY); } catch (e) {} location.reload(); }

/* 検索：入力に合わせて絞り込む（変換中は更新しない） */
const LIVE_KEYS = { jobs: 'jobKeyword', works: 'workKeyword', books: 'bookKeyword', 'course-search': 'courseKeyword' };
function liveSearch(input, event) {
  if (!(input instanceof HTMLInputElement) || !input.form || input.name !== 'keyword') return false;
  const key = LIVE_KEYS[input.form.dataset.form];
  if (!key) return false;
  if (event && event.isComposing) return true;
  state[key] = input.value;
  const form = input.form.dataset.form, pos = input.selectionStart;
  render();
  const el = screen.querySelector(`form[data-form="${form}"] input[name="keyword"]`);
  if (el) { el.focus(); el.setSelectionRange(pos, pos); }
  return true;
}
document.addEventListener('compositionend', e => liveSearch(e.target, null));

/* 保存した求人・作品 */
function savedScreen() {
  const t = state.savedTab || '求人';
  const sj = jobs.filter(j => state.savedJobs.includes(j.id)), sw = works.filter(w => state.savedWorks.includes(w.id));
  const list = t === '求人'
    ? sj.map(j => `<button type="button" class="saved-card" data-job="${j.id}"><span class="saved-ico">▣</span><span><strong>${escapeHtml(j.company)}</strong><small>${escapeHtml(j.title)}　${escapeHtml(j.salary || '')}</small></span><i>›</i></button>`).join('')
    : sw.map(w => `<button type="button" class="saved-card" data-work="${escapeHtml(w.id)}"><span class="saved-ico">▧</span><span><strong>${escapeHtml(w.title)}</strong><small>${escapeHtml(w.author)}　♥ ${w.likes}</small></span><i>›</i></button>`).join('');
  return `<div class="figma-detail saved-page">${backToolbar('保存した求人・作品')}${tabsHtml([['求人', `求人（${sj.length}）`], ['作品', `作品（${sw.length}）`]], t, 'data-saved-tab')}<div class="saved-list">${list || `<div class="empty-state">保存した${t}はまだありません。<br>詳細画面のブックマークで保存できます。</div>`}</div></div>`;
}


function screenTemplate() {
  const templates = {
    welcome: welcomeScreen,
    login: loginScreen,
    signup: signupScreen,
    'signup-complete': signupCompleteScreen,
    'password-reset': passwordResetScreen,
    assistant: aiAssistantScreen,
    home: homeScreen,
    schedule: todayScheduleScreen,
    'course-entry': courseEntryScreen,
    courses: courseScreen,
    course: courseScreen,
    'attendance-home': attendanceHome,
    'course-list': attendanceCourseList,
    'year-detail': yearDetailScreen,
    'course-detail': courseDetailScreen,
    works: workListScreen,
    'work-detail': workDetailScreen,
    'work-post': workPostScreen,
    'work-review': workReviewScreen,
    'work-posted': workPostedScreen,
    saved: savedScreen,
    earn: earnScreen,
    lottery: lotteryScreen,
    'video-earn': videoScreen,
    'login-bonus': loginBonusScreen,
    missions: missionsScreen,
    bonus: bonusScreen,
    theme: themeScreen,
    rank: rankScreen,
    ranking: rankingScreen,
    'exchange-complete': exchangeCompleteScreen,
    'ticket-use': ticketUseScreen,
    'books-hub': booksHubScreen,
    'book-list': bookListScreen,
    'book-return': bookReturnScreen,
    'book-return-confirm': bookReturnConfirmScreen,
    'book-return-done': bookReturnDoneScreen,
    'book-borrow-confirm': bookBorrowConfirmScreen,
    'book-borrow-done': bookBorrowDoneScreen,
    'book-history': bookHistoryScreen,
    'my-works': myWorksScreen,
    'review-guide': reviewGuideScreen,
    'review-status': reviewStatusScreen,
    selection: selectionScreen,
    'selection-detail': selectionDetailScreen,
    jobs: jobListScreen,
    'job-detail': jobDetailScreen,
    'job-guide': jobGuideScreen,
    'job-application-complete': jobApplicationCompleteScreen,
    profile: profileScreen,
    'profile-edit': profileEditScreen,
    notifications: notificationsScreen,
    'notification-settings': notificationSettingsScreen,
    points: pointsScreen,
    'point-history': pointHistoryScreen,
    rewards: rewardsScreen,
    tickets: ticketsScreen,
    'ticket-guide': ticketGuideScreen,
    'service-add': serviceAddScreen,
    applications: applicationsScreen,
    books: booksScreen,
    'book-detail': bookDetailScreen,
    help: helpScreen
  };
  return (templates[state.route] || homeScreen)();
}

function activeTabForRoute() {
  if (['course-entry','course','courses','attendance-home','course-list','year-detail','course-detail'].includes(state.route)) return 'course';
  if (['works','work-detail'].includes(state.route)) return 'works';
  if (['jobs','job-detail','job-guide','job-application-complete'].includes(state.route)) return 'jobs';
  if (['profile','profile-edit','notifications','notification-settings','points','point-history','rewards','tickets','ticket-guide','service-add','applications','books','book-detail','help','assistant','earn','lottery','video-earn','login-bonus','missions','bonus','theme','rank','ranking','exchange-complete','ticket-use','books-hub','book-list','book-return','book-return-confirm','book-return-done','book-borrow-confirm','book-borrow-done','book-history','my-works','review-guide','review-status','selection','selection-detail','saved'].includes(state.route)) return state.route === 'service-add' ? 'home' : 'profile';
  return 'home';
}

let lastRenderedRoute = '';
function render() {
  document.body.classList.toggle('is-login', ['welcome','login','signup','signup-complete','password-reset'].includes(state.route));
  document.body.classList.toggle('is-detail', ['work-detail','work-post','work-review','work-posted','job-detail','job-guide','job-application','job-application-confirm','job-application-complete','book-detail','ticket-guide','exchange-complete','ticket-use','review-guide','review-status'].includes(state.route));
  const sameRoute = lastRenderedRoute === state.route;
  const keepScroll = sameRoute ? screen.scrollTop : 0;
  const keepInner = {};
  if (sameRoute) screen.querySelectorAll('*').forEach(el => { if (el.scrollTop > 0 && typeof el.className === 'string' && el.className) keepInner[el.className.split(' ')[0]] = el.scrollTop; });
  screen.innerHTML = screenTemplate();
  const activeTab = activeTabForRoute();
  navItems.forEach(item => {
    const active = item.dataset.nav === activeTab;
    item.classList.toggle('is-active', active);
    if (active && state.route !== 'login') item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  });
  screen.scrollTop = keepScroll;
  Object.keys(keepInner).forEach(c => { const el = screen.querySelector('.' + c); if (el) el.scrollTop = keepInner[c]; });
  lastRenderedRoute = state.route;
  saveState();
}

function showNotice(message) {
  document.querySelector('.toast')?.remove();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.textContent = message;
  document.querySelector('.app-frame').append(toast);
  window.clearTimeout(state.toastTimer);
  state.toastTimer = window.setTimeout(() => toast.remove(), 2200);
}

function showWork(id) {
  state.workId = id;
  state.showComments = false;
  navigate('work-detail');
}

function showWorkComments(id) {
  state.workId = id;
  state.showComments = true;
  navigate('work-detail');
}

function showJob(id) {
  state.jobId = id;
  navigate('job-detail');
}

function showCourse(name) {
  state.selectedCourse = name;
  navigate('course-detail');
}

function showBook(name) {
  state.bookId = name;
  navigate('book-detail');
}

document.addEventListener('click', event => {
  if (event.target.closest('#changeAvatarBtn')) {
    screen.querySelector('#avatarFileInput')?.click();
    return;
  }

  const routeButton = event.target.closest('[data-route]');
  if (routeButton) {
    if (routeButton.dataset.route === 'attendance-home') state.courseSection = '出席';
    if (routeButton.dataset.route === 'course') state.courseSection = '履修';
    navigate(routeButton.dataset.route);
    return;
  }

  const resetEl = event.target.closest('[data-action="reset-demo"]');
  if (resetEl) { if (window.confirm('ポイントや投稿など、操作した内容をすべて最初の状態に戻します。よろしいですか？')) resetDemo(); return; }

  const topEl = event.target.closest('[data-action="books-top"],[data-action="books-top-history"]');
  if (topEl) { const goHistory = topEl.dataset.action === 'books-top-history'; goBooksTop(); if (goHistory) navigate('book-history'); return; }

  const moreEl = event.target.closest('[data-follow],[data-share],[data-open-work],[data-open-url],[data-open-pdf],[data-review-post],[data-sel-tab],[data-sel-detail],[data-action="approve-post"]');
  if (moreEl) { handleMore(moreEl); return; }

  const figmaExtra = event.target.closest('[data-earn-tab],[data-hist-tab],[data-rank-tab],[data-theme-tab],[data-ticket-tab],[data-book-list-tab],[data-bhist-tab],[data-mw-tab],[data-saved-tab],[data-video],[data-mission],[data-survey],[data-ticket-use],[data-return-ask],[data-action="draw-lottery"],[data-action="claim-login"],[data-action="video-more"],[data-action="borrow-yes"],[data-action="return-yes"],[data-action="demo-use-ticket"],[data-action="withdraw-work"]');
  if (figmaExtra) { handleFigmaExtras(figmaExtra); return; }

  const saveDraftButton=event.target.closest('[data-action="save-work-draft"]');
  if(saveDraftButton){ const f=screen.querySelector('[data-form="work-post"]'); if(f){const fd=new FormData(f);state.workDraft={title:String(fd.get('title')||''),url:String(fd.get('url')||''),tags:fd.getAll('tags'),description:String(fd.get('description')||''),imageData:state.workDraft?.imageData||''};} showNotice('下書きを保存しました。'); return; }

  const navButton = event.target.closest('[data-nav]');
  if (navButton) {
    state.history = [];
    if (navButton.dataset.nav === 'course') state.courseSection = '履修';
    navigate(navButton.dataset.nav === 'course' ? 'course-entry' : navButton.dataset.nav, true);
    return;
  }

  const courseSectionButton = event.target.closest('[data-course-section]');
  if (courseSectionButton) {
    state.courseSection = courseSectionButton.dataset.courseSection;
    state.route = state.courseSection === '出席' ? 'attendance-home' : 'course';
    render();
    return;
  }

  const yearButton = event.target.closest('[data-year]');
  if (yearButton) {
    state.attendanceYear = Number(yearButton.dataset.year);
    state.semester = 1;
    navigate('year-detail');
    return;
  }

  const semesterButton = event.target.closest('[data-semester]');
  if (semesterButton) {
    state.semester = Number(semesterButton.dataset.semester);
    render();
    return;
  }

  const dayButton = event.target.closest('[data-day]');
  if (dayButton) {
    state.courseDay = dayButton.dataset.day;
    render();
    return;
  }

  const courseViewButton = event.target.closest('[data-course-view]');
  if (courseViewButton) {
    state.courseView = courseViewButton.dataset.courseView;
    render();
    return;
  }

  const workButton = event.target.closest('[data-work]');
  if (workButton) {
    showWork(workButton.dataset.work);
    return;
  }

  const workCommentsButton = event.target.closest('[data-work-comments]');
  if (workCommentsButton) {
    showWorkComments(workCommentsButton.dataset.workComments);
    return;
  }

  const workSearchButton = event.target.closest('[data-action="toggle-work-search"]');
  if (workSearchButton) {
    state.showWorkSearch = !state.showWorkSearch;
    render();
    screen.querySelector('.works-search-form input')?.focus();
    return;
  }

  const jobButton = event.target.closest('[data-job]');
  if (jobButton) {
    showJob(jobButton.dataset.job);
    return;
  }

  const courseButton = event.target.closest('[data-course]');
  if (courseButton) {
    showCourse(courseButton.dataset.course);
    return;
  }

  const bookButton = event.target.closest('[data-book]');
  if (bookButton) {
    showBook(bookButton.dataset.book);
    return;
  }

  const rewardCategoryButton = event.target.closest('[data-reward-category]');
  if (rewardCategoryButton) { state.rewardCategory = rewardCategoryButton.dataset.rewardCategory; render(); return; }

  const categoryButton = event.target.closest('[data-category]');
  if (categoryButton) {
    state.workCategory = categoryButton.dataset.category;
    render();
    return;
  }

  const jobFilterButton = event.target.closest('[data-job-filter]');
  if (jobFilterButton) {
    state.jobType = jobFilterButton.dataset.jobFilter;
    render();
    return;
  }

  const serviceToggle = event.target.closest('[data-service-toggle]');
  if (serviceToggle) {
    const serviceId = serviceToggle.dataset.serviceToggle;
    state.homeServices = state.homeServices.includes(serviceId)
      ? state.homeServices.filter(id => id !== serviceId)
      : [...state.homeServices, serviceId];
    render();
    return;
  }

  const workBookmarkButton = event.target.closest('[data-work-bookmark]');
  if (workBookmarkButton) {
    const id = workBookmarkButton.dataset.workBookmark;
    state.savedWorks = state.savedWorks || [];
    state.savedWorks = state.savedWorks.includes(id)
      ? state.savedWorks.filter(savedId => savedId !== id)
      : [...state.savedWorks, id];
    render();
    showNotice(state.savedWorks.includes(id) ? 'ブックマークしました。' : 'ブックマークを解除しました。');
    return;
  }

  const bookCategoryButton = event.target.closest('[data-book-category]');
  if (bookCategoryButton) {
    state.bookCategory = bookCategoryButton.dataset.bookCategory;
    render();
    return;
  }

  const noticeCategoryButton = event.target.closest('[data-notice-tab]');
  if (noticeCategoryButton) {
    state.noticeCategory = noticeCategoryButton.dataset.noticeTab;
    render();
    return;
  }

  const courseCategoryButton = event.target.closest('[data-course-category]');
  if (courseCategoryButton) {
    state.courseCategory = courseCategoryButton.dataset.courseCategory;
    render();
    return;
  }

  const registerCourseButton = event.target.closest('[data-register-course]');
  if (registerCourseButton) {
    const name = registerCourseButton.dataset.registerCourse;
    if (!state.registeredCourses.includes(name)) state.registeredCourses.push(name);
    render();
    return;
  }

  const bookmarkButton = event.target.closest('[data-bookmark]');
  if (bookmarkButton) {
    const id = bookmarkButton.dataset.bookmark;
    state.savedJobs = state.savedJobs.includes(id)
      ? state.savedJobs.filter(savedId => savedId !== id)
      : [...state.savedJobs, id];
    render();
    return;
  }

  const likeButton = event.target.closest('[data-like]');
  if (likeButton) {
    const work = works.find(item => item.id === likeButton.dataset.like);
    if (work) {
      const li = state.likedWorks.indexOf(work.id);
      if (li >= 0) { state.likedWorks.splice(li, 1); work.likes = Math.max(0, work.likes - 1); }
      else { state.likedWorks.push(work.id); work.likes += 1; }
      render();
    }
    return;
  }

  const noticeButton = event.target.closest('[data-notice]');
  if (noticeButton) {
    showNotice(noticeButton.dataset.notice);
    return;
  }

  const redeemButton = event.target.closest('[data-redeem]');
  if (redeemButton) {
    const reward = rewards.find(item => item.id === redeemButton.dataset.redeem);
    if (!reward) return;
    if (state.points < reward.points) {
      showNotice('ポイントが不足しています。');
      return;
    }
    state.points -= reward.points;
    pushNotice('特典を交換しました', `${reward.name}と交換しました。` + (reward.category === 'テーマ' ? '' : '保有チケットから使えます。'), '◉', 'gold', 'その他');
    if(reward.category !== 'テーマ') { const ticket = { ...reward, serial: state.tickets.length + 1, used: false, expAt: addDays(180).getTime() }; state.tickets.push(ticket); state.lastTicket = ticket; }
    else if(!state.themesOwned.includes(reward.id)) state.themesOwned.push(reward.id);
    state.pointHistory.unshift({ title: `${reward.name}と交換`, date: '今日', points: -reward.points });
    if (reward.category === 'テーマ') { render(); showNotice(`${reward.name}と交換しました。`); }
    else navigate('exchange-complete');
    return;
  }

  const cancelServiceAddButton = event.target.closest('[data-action="cancel-service-add"]');
  if (cancelServiceAddButton) {
    state.serviceDraft = { name: '', url: '', icon: '', size: 50, x: 0, y: 0, position: '上' };
    goBack();
    return;
  }

  const submitSchoolApplicationButton = event.target.closest('[data-action="submit-school-application"]');
  if (submitSchoolApplicationButton) {
    if (state.applied.includes(state.jobId)) { showNotice('この求人にはすでに応募しています。'); navigate('selection'); return; }
    addSelection(); state.selTab = '進行中';
    navigate('job-application-complete');
    return;
  }

  const submitApplicationButton = event.target.closest('[data-action="submit-application"]');
  if (submitApplicationButton) {
    navigate('job-application-complete');
    return;
  }

  const showCommentsButton = event.target.closest('[data-action="show-comments"]');
  if (showCommentsButton) {
    state.showComments = true;
    render();
    screen.querySelector('.comment-form input[name="comment"]')?.focus();
    return;
  }

  const closeCommentsButton = event.target.closest('[data-action="close-comments"]');
  if (closeCommentsButton) {
    state.showComments = false;
    render();
    return;
  }

  const backButton = event.target.closest('[data-action="back"]');
  if (backButton) {
    goBack();
    return;
  }

  const logoutButton = event.target.closest('[data-action="logout"]');
  if (logoutButton) {
    state.history = [];
    navigate('welcome', true);
    return;
  }

});

document.addEventListener('submit', event => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement)) return;
  event.preventDefault();

  if (form.dataset.form === 'signup') {
    state.signupDraft = Object.fromEntries(new FormData(form).entries());
    { const sd = state.signupDraft; state.profile = { ...state.profile, name: String(sd.name || '').trim() || state.profile.name, studentId: String(sd.studentId || '').trim() || state.profile.studentId, email: String(sd.email || '').trim() }; }
    navigate('signup-complete');
    return;
  }

  if (form.dataset.form === 'password-reset') {
    showNotice('再設定用のメールを送信しました（デモ画面）。');
    return;
  }

  if (form.dataset.form === 'assistant') {
    const message = String(new FormData(form).get('message') || '').trim();
    if (!message) return;
    state.assistantMessages.push({ role: 'user', text: message });
    state.assistantMessages.push({ role: 'ai', text: '質問ありがとう！詳しい内容を確認しながら、一緒に整理していこう。授業や履修のことは「履修」メニュー、作品や求人のことは各メニューから確認できるよ。' });
    render();
    return;
  }

  if (form.dataset.form === 'login') {
    state.history = [];
    navigate('home', true);
    return;
  }

  if (form.dataset.form === 'work-post') {
    const fd=new FormData(form);
    state.workDraft={title:String(fd.get('title')||'').trim(),url:String(fd.get('url')||'').trim(),tags:fd.getAll('tags'),description:String(fd.get('description')||'').trim(),visibility:String(fd.get('visibility')||'学内生・講師に限定公開'),imageData:state.workDraft?.imageData||''};
    savePost(); navigate('work-review'); return;
  }

  if (form.dataset.form === 'works') {
    state.workKeyword = String(new FormData(form).get('keyword') || '').trim();
    render();
    return;
  }

  if (form.dataset.form === 'jobs') {
    state.jobKeyword = String(new FormData(form).get('keyword') || '').trim();
    render();
    return;
  }

  if (form.dataset.form === 'course-search') {
    state.courseKeyword = String(new FormData(form).get('keyword') || '').trim();
    render();
    return;
  }

  if (form.dataset.form === 'job-application') {
    state.applicationDraft = Object.fromEntries(new FormData(form).entries());
    navigate('job-application-confirm');
    return;
  }

  if (form.dataset.form === 'service-add') {
    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const url = String(formData.get('url') || '').trim();
    if (!name) {
      showNotice('サービス名を入力してください。');
      return;
    }
    state.customServices.push({
      id: `custom-${Date.now()}`,
      name,
      url,
      icon: state.serviceDraft.icon,
      size: state.serviceDraft.size,
      x: state.serviceDraft.x,
      y: state.serviceDraft.y,
      position: state.serviceDraft.position
    });
    state.serviceDraft = { name: '', url: '', icon: '', size: 50, x: 0, y: 0, position: '上' };
    state.history = [];
    navigate('home', true);
    showNotice('サービスを追加しました。');
    return;
  }

  if (form.dataset.form === 'comment') {
    const comment = String(new FormData(form).get('comment') || '').trim();
    if (!comment) {
      showNotice('コメントを入力してください。');
      return;
    }
    const work = works.find(item => item.id === state.workId);
    if (work) {
      if (!WORK_COMMENTS[work.id]) WORK_COMMENTS[work.id] = [];
      WORK_COMMENTS[work.id].push({ name: state.profile.name || '山田 太郎', role: '', major: state.profile.dept || '', time: 'たった今', text: comment, likes: 0 });
      work.comments += 1;
    }
    render();
    return;
  }

  if (form.dataset.form === 'profile') {
    const pf = new FormData(form);
    state.profile = { ...state.profile, name: String(pf.get('name') || '').trim() || state.profile.name, dept: String(pf.get('dept') || ''), bio: String(pf.get('bio') || '').trim(), avatar: state.profile.avatar || '' };
    goBack(); showNotice('プロフィールを保存しました。');
  }
  if (form.dataset.form === 'sel-memo') {
    const sel = state.selections.find(x => x.id === state.selDetail);
    if (sel) sel.memo = String(new FormData(form).get('memo') || '').trim();
    showNotice('メモを保存しました。');
  }
  if (form.dataset.form === 'books') {
    state.bookKeyword = String(new FormData(form).get('keyword') || '').trim();
    render();
  }
});

function updateServicePreview() {
  const name = screen.querySelector('#service-preview-name');
  const url = screen.querySelector('#service-preview-url');
  const icon = screen.querySelector('#service-preview-icon');
  if (name) name.textContent = state.serviceDraft.name || 'ラベル名';
  if (url) url.textContent = state.serviceDraft.url;
  if (icon) {
    icon.style.width = `${state.serviceDraft.size}px`;
    icon.style.height = `${state.serviceDraft.size}px`;
    icon.style.transform = `translate(${state.serviceDraft.x}px, ${state.serviceDraft.y}px)`;
    icon.style.alignSelf = state.serviceDraft.position === '下' ? 'end' : 'center';
  }
}

document.addEventListener('change', event => {
 const f=event.target;
 if (f?.id === 'avatarFileInput' && f.files?.[0]) {
   const file = f.files[0];
   if (!file.type.startsWith('image/')) { showNotice('画像ファイルを選択してください。'); f.value = ''; return; }
   if (file.size > 5 * 1024 * 1024) { showNotice('プロフィール画像は5MB以下にしてください。'); f.value = ''; return; }
   const reader = new FileReader();
   reader.onload = () => {
     state.profile.avatar = String(reader.result);
     const preview = screen.querySelector('#profileAvatarImg');
     if (preview) preview.src = state.profile.avatar;
   };
   reader.readAsDataURL(file);
 }
 if(f?.id==='work-thumbnail' && f.files?.[0]){const file=f.files[0]; if(file.size>10*1024*1024){showNotice('画像は10MB以下にしてください。');f.value='';return;} const reader=new FileReader(); reader.onload=()=>{state.workDraft={...(state.workDraft||{}),imageData:String(reader.result)}; render();}; reader.readAsDataURL(file);}
});

document.addEventListener('input', event => {
  const input = event.target;
  if (liveSearch(input, event)) return;
  if (!(input instanceof HTMLInputElement) || !input.form || input.form.dataset.form !== 'service-add') return;
  if (input.name === 'name' || input.name === 'url') state.serviceDraft[input.name] = input.value;
  if (input.name === 'size') {
    state.serviceDraft.size = Number(input.value);
    const sizeLabel = screen.querySelector('#service-size-label');
    if (sizeLabel) sizeLabel.value = Number(input.value) < 52 ? '小' : Number(input.value) > 76 ? '大' : '中';
  }
  if (input.name === 'x' || input.name === 'y') state.serviceDraft[input.name] = Number(input.value) || 0;
  updateServicePreview();
});

document.addEventListener('change', event => {
  const input = event.target;
  const scheduleMode = event.target.closest('[data-schedule-mode]');
  if (scheduleMode) {
    state.scheduleModes[Number(scheduleMode.dataset.scheduleMode)] = scheduleMode.value;
    render();
    return;
  }
  if (!(input instanceof HTMLInputElement) || !input.form || input.form.dataset.form !== 'service-add') return;
  if (input.name === 'position') state.serviceDraft.position = input.value;
  if (input.name !== 'icon-file' || !input.files || !input.files[0]) {
    updateServicePreview();
    return;
  }
  const file = input.files[0];
  if (!['image/jpeg','image/png','image/webp'].includes(file.type)) {
    showNotice('JPG・PNG・WebP形式の画像を選択してください。');
    input.value = '';
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result !== 'string') {
      showNotice('アイコン画像を読み込めませんでした。');
      return;
    }
    state.serviceDraft.icon = reader.result;
    const preview = screen.querySelector('#service-preview-icon');
    if (preview) preview.innerHTML = `<img src="${reader.result}" alt="">`;
  };
  reader.onerror = () => showNotice('アイコン画像を読み込めませんでした。');
  reader.readAsDataURL(file);
});

document.querySelector('.notification-button').addEventListener('click', () => {
  navigate('notifications');
});

loadState();
render();
