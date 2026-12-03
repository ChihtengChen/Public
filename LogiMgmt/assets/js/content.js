/* ============================================================
 * 《物流運籌管理》第三版　廣宣頁　文案與連結設定
 * 篇章資料不在這裡：見 chapters.data.js（由 data/chapters.json 產生）
 * 連結設為 null 的項目，頁面會自動隱藏或改為不可點的說明文字
 * ============================================================ */

window.LM_PROMO = {
  links: {
    // TODO 購書：全華圖書／天瓏商品頁網址確定後填入
    buy: null,
    member: 'https://chihtengchen.github.io/LM_TALM/login/',
    // 第五篇案例篇固定入口（Cloudflare 302；目前指向 Google 協作平台）
    cases: 'https://ctone.com.tw/lm/cases',
    // TALM 官方網站（報名、考期以協會公告為準）
    talm: 'https://cer.ipacs.com.tw/talmweb/fe/app_promote',
    // 三部曲・二部曲廣宣頁（同在 Public repo）
    book2: '../TwinTransLogi/',
    // 個人首頁（Public repo 根目錄）
    home: '../'
  },

  // Cloudflare Stream 影片；id 為 null 時整個影音區塊隱藏
  videos: [
    {
      id: null, // TODO 上傳 Ch01 NotebookLM 影片到 Cloudflare Stream 後填入 video uid
      customer: null, // TODO Stream 的 customer code（customer-xxxx.cloudflarestream.com）
      ch: 'CH01',
      title: '現代物流運作的底層結構',
      note: '以 NotebookLM 製作的章節導讀影片'
    }
  ],

  features: [
    {
      n: '01', color: 'brand',
      title: 'TALM 證照適用教材',
      body: '中華民國物流協會審定，<strong>「物流運籌人才－物流管理」</strong>證照適用教材；章節直接對應考試範圍，<strong>讀懂這本書，也為證照做好準備</strong>。'
    },
    {
      n: '02', color: 'sx',
      title: '新增第十三章　雙軸轉型',
      body: '數位轉型（Digital Transformation, DX）× 永續轉型（Sustainability Transformation, SX）同步推進，學會<strong>「一投入、雙效益」</strong>的思維；涵蓋 GHG Protocol 三範疇、TCFD 揭露框架與成熟度模型。'
    },
    {
      n: '03', color: 'dx',
      title: '本土案例　對照在地實務',
      body: '第十三章剖析 <strong>momo 購物網、新竹物流、DHL 台灣</strong>的轉型歷程；第五篇案例篇收錄 7 家物流服務案例，<strong>2026.11 完成時效更新</strong>並線上公開。'
    },
    {
      n: '04', color: 'amber',
      title: '由淺入深　培養整合思考',
      body: '章首以核心問題與思考案例引導方向，章末選擇題與簡答題自我檢視；新增<strong>跨領域整合題型</strong>，從碳排盤查到自主移動機器人（AMR）設備選型。'
    },
    {
      n: '05', color: 'ink',
      title: '完整教學資源',
      body: '13 章教學網頁與投影片、<strong>題庫（學生版／教師版）</strong>與各章教學影片安排，授權教師登入後取用。'
    }
  ],

  // 推薦序／審定序／作者序短引
  // confirmed：上網前需推薦人與全華確認；部署前請改為 true
  // quote 為空字串時該卡片不顯示
  prefaces: [
    {
      role: '審定序',
      name: '康明淵',
      title: '中華民國物流協會 秘書長',
      // 摘自課本 p.ii（第三版 2026.08.17 定稿 PDF），原文照錄
      quote: '物流運籌已從過去的後端支援功能，轉型為企業營運與策略布局的核心中樞，直接影響成本結構、服務品質與市場回應速度。',
      more: '自 2011 年推動「物流運籌人才－物流管理」專業認證以來，已累積逾三萬人次參與，形成穩定且具規模的人才供給基礎。',
      confirmed: true // 2026-11-30 作者確認
    },
    {
      role: '推薦序',
      name: '陳慧娟',
      title: '工業技術研究院 服務系統科技中心 執行長',
      quote: '第十三章的加入，使本書從一本「物流操作教科書」蛻變為一本「物流戰略思維教材」。',
      more: '這個時代需要既懂現場操作、又能掌握數位工具、同時具備永續思維的複合型物流人才。',
      confirmed: true // 2026-11-30 作者確認
    },
    {
      role: '作者序',
      name: '陳志騰',
      title: '本書作者',
      quote: '物流不必是你的夢想，但學好物流可讓您更接近夢想。',
      more: '學好物流運籌所鍛鍊出來的分析力、整合力與創新力，正是跨域整合所需要的底層能力。',
      confirmed: true
    }
  ],

  // 各篇一句話（改寫自推薦序對全書脈絡的描述）
  partTaglines: {
    1: '奠定物流運籌的概念框架',
    2: '從系統、物流中心到倉儲與配送，建立操作認知',
    3: '物流資訊與設備，提升技術視野',
    4: '管理、規劃、全球運籌與職涯，拓展策略視野',
    5: '7 家物流服務案例＋2 篇競爭力專文，對照在地實務'
  },

  stats: [
    { num: '13', label: '章節' },
    { num: '332', label: '張教學投影片' },
    { num: '686', label: '題題庫' },
    { num: '78', label: '支影片安排' },
    { num: '7', label: '家企業案例' }
  ],

  talm: {
    name: '物流運籌人才－物流管理',
    org: '中華民國物流協會（TALM）',
    code: '5592',
    passScore: 70,
    discount: 200
  },

  series: [
    { order: '首部曲', title: '物流運籌管理', theme: '談「流」：物流、資訊流、金流', current: true },
    { order: '二部曲', title: '倉儲與運輸管理', theme: '談「倉」與「運」：以系統思維邁向雙軸轉型', linkKey: 'book2' },
    { order: '終部曲', title: '數位供應鏈管理', theme: '系列終章' }
  ]
};
