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

export type GameCategory = {
  id: "escape" | "jigsaw";
  label: string;
  brand: string;
  brandEn: string;
  slogan: string;
  intro: string;
  heroImage: string | null;
  themes: GameTheme[];
};

export const GAME_CATEGORIES: Record<GameCategory["id"], GameCategory> = {
  escape: {
    id: "escape",
    label: "線上解謎",
    brand: "迷霧之門",
    brandEn: "MIST GATE",
    slogan: "穿越迷霧，揭開真相。",
    intro:
      "線上密室逃脫娛樂平台：多主題、沉浸式、線上即時遊玩。一個人也能玩，和朋友一起更精彩。",
    heroImage: "/games/hero-arch.jpg",
    themes: [
      {
        id: "mist-bell-castle",
        title: "霧鐘古堡",
        subtitle: "第一章〈被抹去的第十三聲〉",
        intro:
          "暴風雨夜走進古堡，找出被抹去的名字。第一人稱 3D 密室逃脫，11 道主題謎題、雙結局，手機點開即玩。",
        cover: "/games/mist-bell-castle-cover.jpg",
        tags: ["恐怖", "推理", "劇情"],
        difficulty: "中等",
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
        intro: "齒輪傳動、光束訊號、透鏡校準——守燈人的名字，為什麼被抹去？",
        cover: null,
        tags: ["推理", "冒險", "劇情"],
        difficulty: "中等",
        time: "敬請期待",
        players: "單人",
        status: "coming-soon",
        playUrl: null,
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
