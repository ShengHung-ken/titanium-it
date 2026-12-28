// 文章資料層（前台共用型別 + 內建種子文章）
//
// 前台讀取順序：先讀 Supabase articles 表（已發布）；
// 若表不存在、讀取失敗或沒有任何已發布文章，fallback 顯示下方內建 7 篇，
// 確保官網上線即有文章可看。使用者在 Supabase 執行 docs/articles-setup.sql
// 與 docs/articles-seed.sql 後，後台即可新增 / 編輯 / 下架文章，
// 前台會改讀資料庫內容（內建文章已包含在種子 SQL 內，不會消失）。

export interface Article {
  id: number | null;
  slug: string;
  title: string;
  excerpt: string;
  coverUrl: string | null;
  category: string;
  content: string;
  published: boolean;
  publishedAt: string; // ISO date / datetime
  source: "builtin" | "supabase";
}

export const ARTICLE_CATEGORIES = [
  "電腦維修",
  "筆電維修",
  "升級保養",
  "系統與備份",
  "組裝選購",
  "二手電腦",
  "資安習慣",
  "其他",
];

/** 由標題自動產生 slug：保留英數與連字號，中文標題則用日期後綴由後台補上。 */
export function slugifyTitle(title: string): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return slug;
}

export function formatArticleDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("zh-TW", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Asia/Taipei",
  }).format(date);
}

/** 文章連結：內建文章有靜態頁 /articles/[slug]/；資料庫新文章走 /articles/view/?slug= */
export function articleHref(article: Article): string {
  const isBuiltin = BUILTIN_ARTICLES.some((item) => item.slug === article.slug);
  return isBuiltin
    ? `/articles/${article.slug}/`
    : `/articles/view/?slug=${encodeURIComponent(article.slug)}`;
}

const LINE_CTA = `\n\n---\n\n有電腦問題想先問問看？把型號和狀況傳到 LINE，我先幫你判斷：[https://lin.ee/PC2w13i](https://lin.ee/PC2w13i)`;

export const BUILTIN_ARTICLES: Article[] = [
  {
    id: null,
    slug: "year-end-pc-check",
    title: "年底電腦健檢，先檢查這 5 件事",
    excerpt:
      "一年用下來，電腦慢、熱、容量不足，常常不是壞掉，而是該保養了。跨年前花一點時間檢查這 5 件事，明年開工才不會被電腦卡住。",
    coverUrl: "/articles/year-end-pc-check.jpg",
    category: "升級保養",
    published: true,
    publishedAt: "2026-12-30",
    source: "builtin",
    content: `一年用下來，電腦慢、熱、容量不足，常常不是壞掉，而是該保養了。跨年前花一點時間檢查：

1. 重要資料有沒有備份，最好一份在本機以外
2. 系統和防毒有沒有更新到最新
3. 硬碟剩餘空間夠不夠，太滿會拖慢速度
4. 出風口和風扇有沒有積塵、異音
5. 開機是不是變慢，或常跳錯誤訊息

小問題年底先處理，明年開工才不會被電腦卡住。檢查後發現硬碟健康異常、溫度過高，就不要硬撐，先備份再處理。

想幫電腦做年底健檢、清潔保養或升級？把型號和狀況傳到 LINE，我幫你看。${LINE_CTA}`,
  },
  {
    id: null,
    slug: "build-pc-by-purpose",
    title: "組電腦先想用途，不要只看顯示卡",
    excerpt:
      "同樣預算，拿來打遊戲、剪影片、跑文書，零件分配完全不同。組機前先把用途、螢幕、升級空間想清楚，比只看顯示卡更重要。",
    coverUrl: "/articles/build-pc-by-purpose.jpg",
    category: "組裝選購",
    published: true,
    publishedAt: "2026-12-28",
    source: "builtin",
    content: `同樣預算，拿來打遊戲、剪影片、跑文書，零件分配完全不同。先把這幾件事想清楚：

1. **主要用途**：遊戲、剪輯、繪圖還是文書上網
2. **螢幕解析度**與想玩的遊戲、軟體
3. 之後會不會**升級**記憶體、硬碟或顯示卡
4. 機殼大小、散熱與電源供應器是否留有餘裕

預算有限時，把錢花在最影響你使用體驗的零件上，比每個零件都平均分配更有效。規格互相不相容、電源不夠力，也是組裝最常見的踩雷點。

想組一台符合用途和預算的電腦？把用途和預算傳到 LINE，我幫你配。${LINE_CTA}`,
  },
  {
    id: null,
    slug: "used-laptop-check",
    title: "買二手筆電，先檢查這 5 件事",
    excerpt:
      "規格看起來不錯，不代表機器狀況沒問題。面交或到店看機時，螢幕、鍵盤、電池、風扇、硬碟逐項確認，才不會買到後續維修成本更高的。",
    coverUrl: "/articles/used-laptop-check.jpg",
    category: "二手電腦",
    published: true,
    publishedAt: "2026-12-25",
    source: "builtin",
    content: `規格看起來不錯，不代表機器狀況沒問題。面交或到店看機時，建議逐項確認：

1. 螢幕有沒有亮點、暗斑或閃爍
2. 鍵盤每個按鍵、觸控板是否正常
3. 電池健康度與充電是否穩定
4. 風扇聲音、溫度與出風是否異常
5. 硬碟健康狀態與開機速度

也別忘了確認變壓器是否齊全、型號與賣家說的一不一致。價格再便宜，電池或硬碟快不行，後續維修成本都要一起算進去。

看到一台二手筆電不確定值不值得買？把型號和規格傳到 LINE，我幫你看。${LINE_CTA}`,
  },
  {
    id: null,
    slug: "backup-before-reinstall",
    title: "系統重灌前，先備份這 4 類資料",
    excerpt:
      "重灌能解決不少系統問題，但沒備份就動手，資料可能就回不來了。動手前先確認這 4 類資料都備份好，再開始重灌。",
    coverUrl: "/articles/backup-before-reinstall.jpg",
    category: "系統與備份",
    published: true,
    publishedAt: "2026-12-23",
    source: "builtin",
    content: `重灌能解決不少系統問題，但沒備份就動手，資料可能就回不來了。

動手前先確認：

1. 桌面、文件、圖片等個人檔案
2. 瀏覽器書籤與常用帳號資訊
3. 工作軟體的設定、授權與專案檔
4. 聊天軟體、郵件等需要保留的紀錄

備份完不要只看「有複製」，最好打開幾個重要檔案確認能正常讀取，再開始重灌。硬碟已經讀不到、會異常斷線的話，先停下來，硬撐複製可能讓狀況更糟。

不確定哪些要備份，或電腦已經開不進系統？把型號和狀況傳到 LINE，我幫你判斷。${LINE_CTA}`,
  },
  {
    id: null,
    slug: "computer-wont-boot",
    title: "電腦開不了機，先確認這 3 件事",
    excerpt:
      "電腦突然開不了機，先別急著送修。電源、USB 裝置、畫面訊息這 3 個地方先確認，很多時候問題不在主機本身。",
    coverUrl: "/articles/computer-wont-boot.jpg",
    category: "電腦維修",
    published: true,
    publishedAt: "2026-12-21",
    source: "builtin",
    content: `電腦開不了機，先確認這 3 件事：

1. 電源線、變壓器有沒有插好，指示燈是否正常
2. 先拔掉外接硬碟、隨身碟等 USB 裝置，再重新開機
3. 記下畫面訊息、嗶聲或指示燈狀態，拍照留著

如果完全沒反應、反覆重開機，或聽到硬碟異常聲音，就先停下來，不要一直強制開機，以免資料更難救。

把型號、故障畫面照片傳到 LINE，我先幫你判斷可能原因。${LINE_CTA}`,
  },
  {
    id: null,
    slug: "laptop-fan-overheat",
    title: "筆電風扇很大聲、機身很熱，先檢查這 3 件事",
    excerpt:
      "筆電風扇狂轉、機身發燙，先檢查出風口、背景程式和溫度狀況。清理外部灰塵後還是很熱，可能是內部積塵或散熱膏乾掉。",
    coverUrl: "/articles/laptop-fan-overheat.jpg",
    category: "筆電維修",
    published: true,
    publishedAt: "2026-12-18",
    source: "builtin",
    content: `筆電風扇很大聲、機身很熱，先檢查這 3 件事：

1. 出風口有沒有被灰塵堵住，或被床單、桌墊擋住
2. 是不是開了太多程式，或正在更新、掃毒
3. 溫度高到會自動關機、當機，或效能明顯變慢

如果清理外部灰塵後還是很熱，可能是內部積塵、風扇老化或散熱膏乾掉。筆電內部零件細，拆機前建議先備份重要資料，不確定就不要硬拆。

你的筆電最近有過熱或風扇異常嗎？把型號和狀況傳到 LINE，我幫你判斷。${LINE_CTA}`,
  },
  {
    id: null,
    slug: "computer-slow-upgrade",
    title: "電腦變慢，一定要換新機嗎？",
    excerpt:
      "不一定。很多老電腦卡頓，問題出在傳統硬碟太慢，或記憶體不足。適合升級的機器，換 SSD、加記憶體就能明顯改善。",
    coverUrl: "/articles/computer-slow-upgrade.jpg",
    category: "升級保養",
    published: true,
    publishedAt: "2026-12-16",
    source: "builtin",
    content: `不一定。很多老電腦卡頓，問題出在傳統硬碟太慢，或記憶體不足。

升級前我會先檢查：

- 目前硬碟與記憶體規格
- 系統和軟體占用狀況
- 散熱與溫度是否正常
- 這台機器值不值得升級

適合升級的機器，換 SSD、加記憶體就能明顯改善；不值得修的，我也會直接告訴你，不會硬推。

不確定你的電腦能不能升級？把型號傳到 LINE，我幫你看。${LINE_CTA}`,
  },
];
