// 遊戲主題清單（資料驅動）
// 新增主題：在對應分類的 themes 陣列加一筆即可，封面圖放 public/games/。
// status: "live" 可遊玩（需 playUrl）；"coming-soon" 顯示敬請期待、不可點。

export type GameTheme = {
  id: string;
  title: string;
  subtitle: string;
  intro: string;
  cover: string | null;
  tags: string[];
  difficulty: string;
  time: string;
  players: string;
  status: "live" | "coming-soon";
  playUrl: string | null;
  // 備用遊玩連結（如 itch.io），顯示為卡片下方小字連結
  altUrl?: string;
  altLabel?: string;
};

export type GameFaq = { question: string; answer: string };

export type GameCategory = {
  id: "escape" | "jigsaw";
  label: string;
  brand: string;
  brandEn: string;
  slogan: string;
  intro: string;
  heroImage: string | null;
  themes: GameTheme[];
  // SEO：搜尋標題／說明／關鍵字、分享圖、頁面底部介紹與 FAQ（同步 FAQPage 結構化資料）
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  ogImage: string;
  ogImageAlt: string;
  seoIntroTitle: string;
  seoIntro: string;
  faqs: GameFaq[];
  featuredGame: {
    name: string;
    alternateName: string;
    description: string;
    genre: string[];
    playUrl: string;
    image: string;
  };
};

export const GAME_CATEGORIES: Record<GameCategory["id"], GameCategory> = {
  escape: {
    id: "escape",
    label: "線上解謎",
    brand: "迷霧之門",
    brandEn: "MIST GATE",
    slogan: "穿越迷霧，揭開真相。",
    intro:
      "線上密室逃脫娛樂平台：多主題、沉浸式、手機點開即玩，單人完整體驗。",
    heroImage: "/games/hero-arch.jpg",
    seoTitle: "免費線上密室逃脫《霧鐘古堡》《燈塔》｜迷霧之門線上解謎",
    seoDescription:
      "免費線上解謎遊戲《迷霧之門》：第一人稱 3D 線上密室逃脫《霧鐘古堡》與《燈塔》，共 26 道主題謎題、雙結局。手機、電腦瀏覽器點開即玩，免下載、免註冊。",
    seoKeywords: [
      "線上解謎",
      "線上解謎遊戲",
      "密室逃脫",
      "線上密室逃脫",
      "免費解謎遊戲",
      "免費密室逃脫",
      "霧鐘古堡",
      "燈塔解謎",
      "迷霧之門",
      "MIST GATE",
      "手機解謎遊戲",
      "推理遊戲",
    ],
    ogImage: "/games/hero-arch.jpg",
    ogImageAlt: "迷霧之門線上密室逃脫《霧鐘古堡》",
    seoIntroTitle: "免費線上密室逃脫，手機點開就能玩",
    seoIntro:
      "《迷霧之門》是鈦鼎資訊製作的免費線上解謎遊戲平台，主打線上密室逃脫：不用出門、不用下載 App，打開手機或電腦瀏覽器就能進入第一人稱 3D 密室《霧鐘古堡》，在暴風雨夜的古堡裡觀察場景、收集線索、解開 11 道與劇情相連的謎題，走向雙結局之一。謎題以仔細觀察與推理為主，新手也能上手，卡關時還有提示可以看。想找一款免費、免註冊、隨時能玩的線上解謎遊戲，從這裡開始就對了；第二主題《燈塔》也已上線：霧夜登島修燈，15 道謎題、雙結局。",
    faqs: [
      {
        question: "《霧鐘古堡》是免費的嗎？",
        answer: "是的，完全免費遊玩，不需要付費或購買道具。",
      },
      {
        question: "需要下載或安裝嗎？",
        answer: "不用。這是瀏覽器線上解謎遊戲，點開連結就能玩，不必下載或安裝任何程式。",
      },
      {
        question: "手機可以玩嗎？",
        answer: "可以，手機、平板與電腦瀏覽器都能玩，進度會保存在你的瀏覽器裡，下次打開可以繼續。",
      },
      {
        question: "需要註冊帳號嗎？",
        answer: "不用註冊、不用登入，點開就能直接開始解謎。",
      },
    ],
    featuredGame: {
      name: "霧鐘古堡",
      alternateName: "迷霧之門 MIST GATE：霧鐘古堡",
      description:
        "第一人稱 3D 線上密室逃脫解謎遊戲：暴風雨夜走進古堡，找出被抹去的名字，11 道主題謎題、雙結局，手機瀏覽器點開即玩。",
      genre: ["Puzzle", "Adventure"],
      playUrl: "/games/mist-bell-castle/",
      image: "/games/mist-bell-castle-cover.jpg",
    },
    themes: [
      {
        id: "mist-bell-castle",
        title: "霧鐘古堡",
        subtitle: "第一章〈被抹去的第十三聲〉",
        intro:
          "暴風雨夜走進古堡，找出被抹去的名字。第一人稱 3D 密室逃脫，11 道主題謎題、雙結局，手機點開即玩。",
        cover: "/games/mist-bell-castle-cover.jpg",
        tags: ["恐怖", "推理", "劇情"],
        difficulty: "簡單",
        time: "40–55 分鐘",
        players: "單人",
        status: "live",
        // 官網直接遊玩：存檔存在官網網域，穩定保留
        playUrl: "/games/mist-bell-castle/",
        altUrl: "https://shenghung-ken.itch.io/mist-bell-castle",
        altLabel: "也在 itch.io 上玩",
      },
      {
        id: "lighthouse",
        title: "燈塔",
        subtitle: "〈霧裡的守燈人〉",
        intro:
          "霧夜登上孤島燈塔，修好熄滅的燈、找回被抹去的名字。第一人稱 3D 密室逃脫，15 道主題謎題、雙結局，手機點開即玩。",
        cover: "/games/lighthouse-cover.jpg",
        tags: ["推理", "冒險", "劇情"],
        difficulty: "中等",
        time: "55–75 分鐘",
        players: "單人",
        status: "live",
        // 官網直接遊玩：存檔存在官網網域，穩定保留
        playUrl: "/games/lighthouse/",
      },
    ],
  },
  jigsaw: {
    id: "jigsaw",
    label: "拼圖解謎",
    brand: "The Lost Truth",
    brandEn: "遺失的真相",
    slogan: "拼好照片，找回消失的信。",
    intro:
      "五種類型、共三十關拼圖解謎：主線書房謎案、寫實城市、廢墟探險、奇幻魔法、浮世繪日式，加番外篇。每關 3 道觀察推理題。",
    heroImage: null,
    seoTitle: "免費拼圖解謎遊戲《The Lost Truth 遺失的真相》30 關線上玩",
    seoDescription:
      "免費拼圖解謎遊戲《The Lost Truth／遺失的真相》：五種類型共 30 關拼圖，每關 3 道觀察推理題。手機、電腦瀏覽器點開即玩，免下載、免註冊，進度自動保存。",
    seoKeywords: [
      "拼圖解謎",
      "拼圖遊戲",
      "線上拼圖",
      "免費拼圖遊戲",
      "免費解謎遊戲",
      "線上解謎遊戲",
      "The Lost Truth",
      "遺失的真相",
      "推理拼圖",
      "手機拼圖遊戲",
    ],
    ogImage: "/games/the-lost-truth-cover.jpg",
    ogImageAlt: "拼圖解謎遊戲《The Lost Truth 遺失的真相》",
    seoIntroTitle: "免費線上拼圖解謎，拼圖之外還要動腦推理",
    seoIntro:
      "《The Lost Truth／遺失的真相》是鈦鼎資訊製作的免費拼圖解謎遊戲：主線書房謎案、寫實城市、廢墟探險、奇幻魔法、浮世繪日式五種類型，共 30 關線上拼圖。每一關拼好照片後，還要回答 3 道觀察與推理題，找出照片裡消失的信與線索，拼圖和解謎一次滿足。拼片數量由少到多、形狀多變，支援旋轉拼片與提示，進度自動保存。手機、電腦瀏覽器點開即玩，免下載、免註冊，想找一款能慢慢拼、慢慢推理的免費拼圖遊戲，歡迎直接開始。",
    faqs: [
      {
        question: "《The Lost Truth》是免費的嗎？",
        answer: "是的，五種類型共 30 關全部免費遊玩。",
      },
      {
        question: "需要下載或安裝嗎？",
        answer: "不用。這是瀏覽器線上拼圖遊戲，點開連結就能玩，免下載、免安裝。",
      },
      {
        question: "手機可以玩嗎？",
        answer: "可以，手機觸控與電腦滑鼠都支援，進度會自動保存在瀏覽器裡，隨時回來繼續拼。",
      },
      {
        question: "需要註冊帳號嗎？",
        answer: "不用註冊、不用登入，選一個主題就能直接開始拼圖解謎。",
      },
    ],
    featuredGame: {
      name: "The Lost Truth",
      alternateName: "遺失的真相",
      description:
        "免費拼圖解謎遊戲：五種類型共 30 關拼圖，每關 3 道觀察推理題，拼好照片、找回消失的信。手機與電腦瀏覽器點開即玩。",
      genre: ["Puzzle", "Adventure"],
      playUrl: "/games/the-lost-truth/",
      image: "/games/the-lost-truth-cover.jpg",
    },
    themes: [
      {
        id: "jigsaw-study",
        title: "主線書房謎案",
        subtitle: "The Lost Truth・主線・共 5 關",
        intro: "消失的信、書桌與書櫃間的線索。拼好五張照片，回答觀察推理題，找回真相。",
        cover: "/games/jigsaw-study.jpg",
        tags: ["推理", "劇情", "主線"],
        difficulty: "簡單–中等",
        time: "每關 5–20 分鐘",
        players: "單人",
        status: "live",
        playUrl: "/games/the-lost-truth/?theme=story",
      },
      {
        id: "jigsaw-city",
        title: "寫實城市",
        subtitle: "The Lost Truth・城市篇・共 5 關",
        intro: "夜色街道、老城與港口。寫實城市風景拼圖，細節多、觀察題最過癮。",
        cover: "/games/jigsaw-city.jpg",
        tags: ["寫實", "城市", "觀察"],
        difficulty: "簡單–中等",
        time: "每關 5–20 分鐘",
        players: "單人",
        status: "live",
        playUrl: "/games/the-lost-truth/?theme=city",
      },
      {
        id: "jigsaw-ruins",
        title: "廢墟探險",
        subtitle: "The Lost Truth・廢墟篇・共 5 關",
        intro: "古廟、沉沒遺跡與廢棄車站。走進廢墟，把破碎的場景一片片拼回來。",
        cover: "/games/jigsaw-ruins.jpg",
        tags: ["探險", "廢墟", "推理"],
        difficulty: "簡單–中等",
        time: "每關 5–20 分鐘",
        players: "單人",
        status: "live",
        playUrl: "/games/the-lost-truth/?theme=ruins",
      },
      {
        id: "jigsaw-fantasy",
        title: "奇幻魔法",
        subtitle: "The Lost Truth・奇幻篇・共 5 關",
        intro: "飛龍、魔法森林與水晶洞窟。奇幻世界五關，色彩最夢幻。",
        cover: "/games/jigsaw-fantasy.jpg",
        tags: ["奇幻", "魔法", "休閒"],
        difficulty: "簡單–中等",
        time: "每關 5–20 分鐘",
        players: "單人",
        status: "live",
        playUrl: "/games/the-lost-truth/?theme=fantasy",
      },
      {
        id: "jigsaw-ukiyo",
        title: "浮世繪日式",
        subtitle: "The Lost Truth・浮世繪篇・共 5 關",
        intro: "富士山、神社、溫泉與祭典。浮世繪畫風五關，慢慢拼、慢慢看。",
        cover: "/games/jigsaw-ukiyo.jpg",
        tags: ["浮世繪", "日式", "休閒"],
        difficulty: "簡單–中等",
        time: "每關 5–20 分鐘",
        players: "單人",
        status: "live",
        playUrl: "/games/the-lost-truth/?theme=ukiyo",
      }
    ],
  },
};
