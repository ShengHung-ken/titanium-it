import {
  getSupabaseClient,
} from "@/lib/supabase";

export type SiteSettingKey =
  | "brand_name"
  | "brand_name_en"
  | "brand_logo_shield"
  | "brand_logo_main"
  | "nav_home"
  | "nav_products"
  | "nav_services"
  | "nav_about"
  | "nav_contact"
  | "hero_badge"
  | "hero_title_before"
  | "hero_title_accent"
  | "hero_title_after"
  | "hero_subtitle"
  | "hero_description"
  | "hero_products_button"
  | "hero_contact_button"
  | "hero_card_1_title"
  | "hero_card_1_description"
  | "hero_card_2_title"
  | "hero_card_2_description"
  | "services_eyebrow"
  | "services_title"
  | "products_eyebrow"
  | "products_title"
  | "products_description"
  | "products_loading_title"
  | "products_loading_description"
  | "products_error_title"
  | "products_empty"
  | "products_stock_label"
  | "products_inquiry_button"
  | "about_eyebrow"
  | "about_title"
  | "about_description_1"
  | "about_description_2"
  | "about_feature_1"
  | "about_feature_2"
  | "about_feature_3"
  | "about_feature_4"
  | "contact_title"
  | "contact_description"
  | "contact_line_title"
  | "contact_line_description"
  | "contact_line_button"
  | "contact_facebook_button"
  | "contact_email_title"
  | "contact_email_button"
  | "contact_service_title"
  | "contact_service_description"
  | "contact_service_button"
  | "line_add_friend_url"
  | "line_qr_code_url"
  | "facebook_page_url"
  | "contact_email"
  | "nav_home_url"
  | "nav_products_url"
  | "nav_services_url"
  | "nav_games"
  | "nav_games_items"
  | "nav_escape"
  | "nav_escape_url"
  | "nav_jigsaw"
  | "nav_jigsaw_url"
  | "nav_starfront"
  | "nav_starfront_url"
  | "nav_articles"
  | "nav_articles_url"
  | "nav_about_url"
  | "nav_contact_url"
  | "mobile_menu_open_label"
  | "mobile_menu_close_label"
  | "hero_products_button_url"
  | "hero_contact_button_url"
  | "services_description"
  | "products_price_prefix"
  | "products_inquiry_button_url"
  | "products_error_fallback"
  | "contact_line_qr_alt"
  | "contact_phone_label"
  | "contact_phone"
  | "contact_address_label"
  | "contact_address"
  | "contact_hours_label"
  | "contact_hours"
  | "footer_copyright_prefix"
  | "seo_site_url"
  | "seo_title"
  | "seo_title_suffix"
  | "seo_description"
  | "seo_keywords"
  | "seo_application_name"
  | "seo_author"
  | "seo_category"
  | "seo_og_image_url"
  | "seo_og_image_alt"
  | "seo_area_served"
  | "seo_locale"
  | "footer_brand";

export type SiteSettings = Record<
  SiteSettingKey,
  string
>;

export interface SiteService {
  id: number;
  title: string;
  description: string;
  iconKey: string;
  sortOrder: number;
  isEnabled: boolean;
}

interface SiteSettingRow {
  setting_key: string;
  value: string;
}

interface SiteServiceRow {
  id: number;
  title: string;
  description: string;
  icon_key: string;
  sort_order: number;
  is_enabled: boolean;
}

/**
 * 首頁預設內容。
 *
 * 如果 Supabase 暫時無法讀取，
 * 前端仍可使用這些內容，
 * 避免整個官網文字消失。
 */
export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  brand_name: "鈦鼎資訊",
  brand_name_en: "TITANIUM IT",

  brand_logo_shield:
    "/logo-shield.png",

  brand_logo_main:
    "/logo-titanium.png",

  nav_home: "首頁",
  nav_products: "商品專區",
  nav_services: "服務項目",
  nav_about: "關於我們",
  nav_contact: "聯絡我們",

  hero_badge:
    "鈦鼎資訊・專業電腦服務",

  hero_title_before:
    "專業維修",

  hero_title_accent:
    "×",

  hero_title_after:
    "組裝升級",

  hero_subtitle:
    "快速・專業・誠信・在地服務",

  hero_description:
    "提供桌機、筆電維修、客製化電腦組裝、系統重灌、零組件升級、監控設備與到府服務。",

  hero_products_button:
    "瀏覽商品",

  hero_contact_button:
    "聯絡我們",

  hero_card_1_title:
    "客製電競主機",

  hero_card_1_description:
    "依照預算與需求搭配",

  hero_card_2_title:
    "筆電維修",

  hero_card_2_description:
    "快速檢測・專業維修",

  services_eyebrow:
    "SERVICES",

  services_title:
    "專業服務",

  products_eyebrow:
    "PRODUCTS",

  products_title:
    "熱門商品",

  products_description:
    "商品內容由鈦鼎資訊後台即時管理",

  products_loading_title:
    "商品讀取中...",

  products_loading_description:
    "正在連線至商品資料庫",

  products_error_title:
    "商品資料暫時無法讀取",

  products_empty:
    "目前尚無上架商品",

  products_stock_label:
    "庫存",

  products_inquiry_button:
    "詢問商品",

  about_eyebrow:
    "ABOUT US",

  about_title:
    "關於鈦鼎資訊",

  about_description_1:
    "鈦鼎資訊以專業技術、透明報價與在地服務為核心，提供電腦維修、升級、組裝與周邊設備服務。",

  about_description_2:
    "無論是桌上型電腦、筆記型電腦、零組件升級、系統問題或設備規劃，都歡迎與我們聯絡。",

  about_feature_1:
    "專業技術",

  about_feature_2:
    "透明報價",

  about_feature_3:
    "快速維修",

  about_feature_4:
    "售後服務",

  contact_title:
    "聯絡鈦鼎資訊",

  contact_description:
    "維修、組裝、升級及商品問題歡迎洽詢",

  contact_line_title:
    "LINE 官方帳號",

  contact_line_description:
    "掃描 QR Code，或直接點擊下方按鈕加入 LINE 官方帳號",

  contact_line_button:
    "加入 LINE 官方帳號",

  contact_facebook_button:
    "Facebook 粉絲專頁",

  contact_email_title:
    "聯絡 Email",

  contact_email_button:
    "寄送 Email",

  contact_service_title:
    "維修 / 商品諮詢",

  contact_service_description:
    "電腦維修、客製化組裝、系統升級、零組件及商品相關問題，歡迎透過 LINE 或 Email 聯絡。",

  contact_service_button:
    "LINE 詢問",

  line_add_friend_url:
    "https://lin.ee/PC2w13i",

  line_qr_code_url:
    "https://qr-official.line.me/gs/M_068wtdkw_GW.png?oat_content=qr",

  facebook_page_url:
    "https://www.facebook.com/titaniumit.tw",

  contact_email:
    "kevin7206160616@gmail.com",

  nav_home_url: "#home",

  nav_products_url: "#products",

  nav_services_url: "#services",

  nav_games: "遊戲專區",

  // 空字串＝尚未在後台自訂，前台用下方三組舊欄位組下拉子項。
  nav_games_items: "",

  nav_escape: "線上解謎",

  nav_escape_url: "/games/escape",

  nav_jigsaw: "拼圖解謎",

  nav_jigsaw_url: "/games/jigsaw",

  nav_starfront: "星域防線",

  nav_starfront_url: "/games/starfront-defense/",

  nav_articles: "文章",

  nav_articles_url: "/articles/",

  nav_about_url: "#about",

  nav_contact_url: "#contact",

  mobile_menu_open_label: "開啟選單",

  mobile_menu_close_label: "關閉選單",

  hero_products_button_url: "#products",

  hero_contact_button_url: "#contact",

  services_description: "鈦鼎資訊提供桃園地區的電腦維修、筆電故障檢測及客製化電腦組裝，也可洽詢 Windows 重灌、SSD 與記憶體升級。可透過 LINE 提供電腦型號與故障狀況，詢問報價及到府服務範圍。",

  products_price_prefix: "NT$",

  products_inquiry_button_url: "#contact",

  products_error_fallback: "目前無法讀取商品資料。",

  contact_line_qr_alt: "鈦鼎資訊 LINE 官方帳號 QR Code",

  contact_phone_label: "電話",

  contact_phone: "",

  contact_address_label: "地址",

  contact_address: "",

  contact_hours_label: "營業時間",

  contact_hours: "",

  footer_copyright_prefix: "©",

  seo_site_url: "https://titaniumit.rweb.site/",

  seo_title: "桃園電腦維修、筆電維修與電腦組裝｜鈦鼎資訊",

  seo_title_suffix: "鈦鼎資訊",

  seo_description: "鈦鼎資訊提供桃園地區桌機與筆電故障檢測、客製化電腦組裝、Windows 重灌及硬體升級，歡迎透過 LINE 洽詢維修與報價。官網也提供免費線上解謎遊戲：線上密室逃脫《霧鐘古堡》、拼圖解謎《The Lost Truth》，手機點開即玩。",

  seo_keywords: "桃園電腦維修,鈦鼎資訊,Titanium IT,筆電維修,電腦組裝,客製化電腦,硬體升級,系統重灌,SSD 升級,記憶體升級,電競主機,線上解謎,線上解謎遊戲,密室逃脫,線上密室逃脫,免費解謎遊戲,拼圖解謎,拼圖遊戲,霧鐘古堡,迷霧之門,The Lost Truth,遺失的真相",

  seo_application_name: "鈦鼎資訊 Titanium IT",

  seo_author: "鈦鼎資訊",

  seo_category: "technology",

  seo_og_image_url: "/logo-titanium.png",

  seo_og_image_alt: "鈦鼎資訊 Titanium IT",

  seo_area_served: "桃園市",

  seo_locale: "zh_TW",

  footer_brand:
    "鈦鼎資訊 TITANIUM IT",
};

export interface SiteSettingDefinition {
  key: SiteSettingKey;
  groupName: string;
  label: string;
  sortOrder: number;
}

/** 後台欄位目錄：DB 尚無該列時，後台仍顯示預設值，首次儲存自動建立。 */
export const SITE_SETTING_DEFINITIONS: SiteSettingDefinition[] = [
  { key: "brand_name", groupName: "brand", label: "品牌名稱", sortOrder: 10 },
  { key: "brand_name_en", groupName: "brand", label: "品牌英文名稱", sortOrder: 20 },
  { key: "brand_logo_shield", groupName: "brand", label: "品牌盾牌 Logo 圖片", sortOrder: 30 },
  { key: "brand_logo_main", groupName: "brand", label: "品牌主 Logo 圖片", sortOrder: 40 },
  { key: "nav_home", groupName: "navigation", label: "導覽列 - 首頁", sortOrder: 10 },
  { key: "nav_home_url", groupName: "navigation", label: "導覽列 - 首頁連結", sortOrder: 20 },
  { key: "nav_products", groupName: "navigation", label: "導覽列 - 商品專區", sortOrder: 30 },
  { key: "nav_products_url", groupName: "navigation", label: "導覽列 - 商品專區連結", sortOrder: 40 },
  { key: "nav_services", groupName: "navigation", label: "導覽列 - 服務項目", sortOrder: 50 },
  { key: "nav_services_url", groupName: "navigation", label: "導覽列 - 服務項目連結", sortOrder: 60 },
  { key: "nav_games", groupName: "navigation", label: "導覽列 - 遊戲專區（下拉選單）", sortOrder: 65 },
  { key: "nav_games_items", groupName: "navigation", label: "遊戲專區 - 下拉子項", sortOrder: 66 },
  { key: "nav_escape", groupName: "navigation", label: "遊戲專區 - 線上解謎", sortOrder: 70 },
  { key: "nav_escape_url", groupName: "navigation", label: "遊戲專區 - 線上解謎連結", sortOrder: 80 },
  { key: "nav_jigsaw", groupName: "navigation", label: "遊戲專區 - 拼圖解謎", sortOrder: 90 },
  { key: "nav_jigsaw_url", groupName: "navigation", label: "遊戲專區 - 拼圖解謎連結", sortOrder: 100 },
  { key: "nav_starfront", groupName: "navigation", label: "遊戲專區 - 星域防線", sortOrder: 101 },
  { key: "nav_starfront_url", groupName: "navigation", label: "遊戲專區 - 星域防線連結", sortOrder: 102 },
  { key: "nav_articles", groupName: "navigation", label: "導覽列 - 文章", sortOrder: 105 },
  { key: "nav_articles_url", groupName: "navigation", label: "導覽列 - 文章連結", sortOrder: 106 },
  { key: "nav_about", groupName: "navigation", label: "導覽列 - 關於我們", sortOrder: 110 },
  { key: "nav_about_url", groupName: "navigation", label: "導覽列 - 關於我們連結", sortOrder: 120 },
  { key: "nav_contact", groupName: "navigation", label: "導覽列 - 聯絡我們", sortOrder: 130 },
  { key: "nav_contact_url", groupName: "navigation", label: "導覽列 - 聯絡我們連結", sortOrder: 140 },
  { key: "mobile_menu_open_label", groupName: "navigation", label: "手機選單 - 開啟按鈕說明", sortOrder: 150 },
  { key: "mobile_menu_close_label", groupName: "navigation", label: "手機選單 - 關閉按鈕說明", sortOrder: 160 },
  { key: "hero_badge", groupName: "hero", label: "Hero 標籤", sortOrder: 10 },
  { key: "hero_title_before", groupName: "hero", label: "Hero 主標題前段", sortOrder: 20 },
  { key: "hero_title_accent", groupName: "hero", label: "Hero 主標題強調字", sortOrder: 30 },
  { key: "hero_title_after", groupName: "hero", label: "Hero 主標題後段", sortOrder: 40 },
  { key: "hero_subtitle", groupName: "hero", label: "Hero 副標題", sortOrder: 50 },
  { key: "hero_description", groupName: "hero", label: "Hero 說明", sortOrder: 60 },
  { key: "hero_products_button", groupName: "hero", label: "Hero 商品按鈕文字", sortOrder: 70 },
  { key: "hero_contact_button", groupName: "hero", label: "Hero 聯絡按鈕文字", sortOrder: 80 },
  { key: "hero_card_1_title", groupName: "hero", label: "Hero 卡片 1 標題", sortOrder: 90 },
  { key: "hero_card_1_description", groupName: "hero", label: "Hero 卡片 1 說明", sortOrder: 100 },
  { key: "hero_card_2_title", groupName: "hero", label: "Hero 卡片 2 標題", sortOrder: 110 },
  { key: "hero_card_2_description", groupName: "hero", label: "Hero 卡片 2 說明", sortOrder: 120 },
  { key: "hero_products_button_url", groupName: "hero", label: "Hero 商品按鈕連結", sortOrder: 130 },
  { key: "hero_contact_button_url", groupName: "hero", label: "Hero 聯絡按鈕連結", sortOrder: 140 },
  { key: "services_eyebrow", groupName: "services", label: "服務區小標", sortOrder: 10 },
  { key: "services_title", groupName: "services", label: "服務區標題", sortOrder: 20 },
  { key: "services_description", groupName: "services", label: "服務區說明", sortOrder: 30 },
  { key: "products_eyebrow", groupName: "products", label: "商品區小標", sortOrder: 10 },
  { key: "products_title", groupName: "products", label: "商品區標題", sortOrder: 20 },
  { key: "products_description", groupName: "products", label: "商品區說明", sortOrder: 30 },
  { key: "products_loading_title", groupName: "products", label: "商品讀取中標題", sortOrder: 40 },
  { key: "products_loading_description", groupName: "products", label: "商品讀取中說明", sortOrder: 50 },
  { key: "products_error_title", groupName: "products", label: "商品讀取失敗標題", sortOrder: 60 },
  { key: "products_empty", groupName: "products", label: "商品空白訊息", sortOrder: 70 },
  { key: "products_stock_label", groupName: "products", label: "商品庫存標籤", sortOrder: 80 },
  { key: "products_inquiry_button", groupName: "products", label: "商品詢問按鈕文字", sortOrder: 90 },
  { key: "products_price_prefix", groupName: "products", label: "商品價格前綴", sortOrder: 100 },
  { key: "products_inquiry_button_url", groupName: "products", label: "商品詢問按鈕連結", sortOrder: 110 },
  { key: "products_error_fallback", groupName: "products", label: "商品讀取失敗預設訊息", sortOrder: 120 },
  { key: "about_eyebrow", groupName: "about", label: "關於區小標", sortOrder: 10 },
  { key: "about_title", groupName: "about", label: "關於區標題", sortOrder: 20 },
  { key: "about_description_1", groupName: "about", label: "關於區說明 1", sortOrder: 30 },
  { key: "about_description_2", groupName: "about", label: "關於區說明 2", sortOrder: 40 },
  { key: "about_feature_1", groupName: "about", label: "關於區特色 1", sortOrder: 50 },
  { key: "about_feature_2", groupName: "about", label: "關於區特色 2", sortOrder: 60 },
  { key: "about_feature_3", groupName: "about", label: "關於區特色 3", sortOrder: 70 },
  { key: "about_feature_4", groupName: "about", label: "關於區特色 4", sortOrder: 80 },
  { key: "contact_title", groupName: "contact", label: "聯絡區標題", sortOrder: 10 },
  { key: "contact_description", groupName: "contact", label: "聯絡區說明", sortOrder: 20 },
  { key: "contact_line_title", groupName: "contact", label: "LINE 卡片標題", sortOrder: 30 },
  { key: "contact_line_description", groupName: "contact", label: "LINE 卡片說明", sortOrder: 40 },
  { key: "contact_line_button", groupName: "contact", label: "LINE 按鈕文字", sortOrder: 50 },
  { key: "contact_facebook_button", groupName: "contact", label: "Facebook 按鈕文字", sortOrder: 60 },
  { key: "contact_email_title", groupName: "contact", label: "Email 卡片標題", sortOrder: 70 },
  { key: "contact_email_button", groupName: "contact", label: "Email 按鈕文字", sortOrder: 80 },
  { key: "contact_service_title", groupName: "contact", label: "諮詢卡片標題", sortOrder: 90 },
  { key: "contact_service_description", groupName: "contact", label: "諮詢卡片說明", sortOrder: 100 },
  { key: "contact_service_button", groupName: "contact", label: "諮詢按鈕文字", sortOrder: 110 },
  { key: "contact_email", groupName: "contact", label: "聯絡 Email", sortOrder: 120 },
  { key: "contact_line_qr_alt", groupName: "contact", label: "LINE QR Code 圖片說明", sortOrder: 130 },
  { key: "contact_phone_label", groupName: "contact", label: "電話標籤", sortOrder: 140 },
  { key: "contact_phone", groupName: "contact", label: "電話（空白不顯示）", sortOrder: 150 },
  { key: "contact_address_label", groupName: "contact", label: "地址標籤", sortOrder: 160 },
  { key: "contact_address", groupName: "contact", label: "地址（空白不顯示）", sortOrder: 170 },
  { key: "contact_hours_label", groupName: "contact", label: "營業時間標籤", sortOrder: 180 },
  { key: "contact_hours", groupName: "contact", label: "營業時間（空白不顯示）", sortOrder: 190 },
  { key: "line_add_friend_url", groupName: "social", label: "LINE 加好友連結", sortOrder: 10 },
  { key: "line_qr_code_url", groupName: "social", label: "LINE QR Code 圖片", sortOrder: 20 },
  { key: "facebook_page_url", groupName: "social", label: "Facebook 粉絲專頁連結", sortOrder: 30 },
  { key: "footer_copyright_prefix", groupName: "footer", label: "頁尾版權符號", sortOrder: 10 },
  { key: "footer_brand", groupName: "footer", label: "頁尾品牌文字", sortOrder: 20 },
  { key: "seo_site_url", groupName: "seo", label: "SEO 網站網址", sortOrder: 10 },
  { key: "seo_title", groupName: "seo", label: "SEO 首頁標題", sortOrder: 20 },
  { key: "seo_title_suffix", groupName: "seo", label: "SEO 標題後綴", sortOrder: 30 },
  { key: "seo_description", groupName: "seo", label: "SEO 說明", sortOrder: 40 },
  { key: "seo_keywords", groupName: "seo", label: "SEO 關鍵字（逗號分隔）", sortOrder: 50 },
  { key: "seo_application_name", groupName: "seo", label: "SEO 應用程式名稱", sortOrder: 60 },
  { key: "seo_author", groupName: "seo", label: "SEO 作者／發行者", sortOrder: 70 },
  { key: "seo_category", groupName: "seo", label: "SEO 分類", sortOrder: 80 },
  { key: "seo_og_image_url", groupName: "seo", label: "SEO 分享圖片", sortOrder: 90 },
  { key: "seo_og_image_alt", groupName: "seo", label: "SEO 分享圖片說明", sortOrder: 100 },
  { key: "seo_area_served", groupName: "seo", label: "SEO 服務地區", sortOrder: 110 },
  { key: "seo_locale", groupName: "seo", label: "SEO 語系", sortOrder: 120 },
];


export interface NavGameItem {
  label: string;
  href: string;
}

/** 連結只允許 http/https 或站內路徑/錨點，擋 javascript:、data:、// 外站偽裝。 */
export function isSafeNavHref(href: string): boolean {
  const value = href.trim();
  if (!value || value.length > 300 || /[\s\u0000-\u001f]/.test(value)) return false;
  if (/^https?:\/\//i.test(value)) return true;
  if (value.startsWith("//")) return false;
  return value.startsWith("/") || value.startsWith("#");
}

export function legacyNavGameItems(settings: SiteSettings): NavGameItem[] {
  return [
    { label: settings.nav_escape, href: settings.nav_escape_url },
    { label: settings.nav_jigsaw, href: settings.nav_jigsaw_url },
    { label: settings.nav_starfront, href: settings.nav_starfront_url },
  ];
}

/** 解析後台存的下拉子項 JSON；空值/壞格式/全不合法時退回舊三欄位。 */
export function parseNavGameItems(settings: SiteSettings): NavGameItem[] {
  const raw = settings.nav_games_items?.trim();
  if (raw) {
    try {
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const items = parsed
          .filter(
            (item): item is NavGameItem =>
              !!item &&
              typeof item === "object" &&
              typeof (item as NavGameItem).label === "string" &&
              typeof (item as NavGameItem).href === "string",
          )
          .map((item) => ({ label: item.label.trim().slice(0, 30), href: item.href.trim() }))
          .filter((item) => item.label && isSafeNavHref(item.href))
          .slice(0, 12);
        if (items.length > 0) return items;
      }
    } catch {
      /* 壞 JSON 退回舊欄位 */
    }
  }
  return legacyNavGameItems(settings).filter(
    (item) => item.label.trim() && isSafeNavHref(item.href),
  );
}

/** 後台儲存前驗證；回傳錯誤訊息，null 表示通過。 */
export function validateNavGameItemsJson(raw: string): string | null {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return "遊戲專區子項格式錯誤，請重新編輯。";
  }
  if (!Array.isArray(parsed) || parsed.length === 0) {
    return "遊戲專區至少要有一個子項。";
  }
  if (parsed.length > 12) return "遊戲專區子項最多 12 個。";
  for (const [index, item] of parsed.entries()) {
    const label = (item as NavGameItem)?.label?.trim() ?? "";
    const href = (item as NavGameItem)?.href?.trim() ?? "";
    if (!label) return `遊戲專區第 ${index + 1} 個子項名稱不能空白。`;
    if (label.length > 30) return `遊戲專區第 ${index + 1} 個子項名稱太長（最多 30 字）。`;
    if (!isSafeNavHref(href)) {
      return `遊戲專區第 ${index + 1} 個子項連結不合法，只能填站內路徑（/ 開頭）或 http/https 網址。`;
    }
  }
  return null;
}

export const DEFAULT_SITE_SERVICES: SiteService[] = [
  {
    id: 1,
    title: "筆電維修",
    description:
      "筆電故障檢測、螢幕、電池與零件更換。",
    iconKey: "laptop",
    sortOrder: 0,
    isEnabled: true,
  },
  {
    id: 2,
    title: "組裝升級",
    description:
      "客製化桌機組裝、硬體升級及效能優化。",
    iconKey: "cpu",
    sortOrder: 1,
    isEnabled: true,
  },
  {
    id: 3,
    title: "系統重灌",
    description:
      "Windows 安裝、驅動程式、資料備份。",
    iconKey: "hard-drive",
    sortOrder: 2,
    isEnabled: true,
  },
  {
    id: 4,
    title: "配件周邊",
    description:
      "SSD、RAM、鍵盤、滑鼠及各式電腦配件。",
    iconKey: "shopping-cart",
    sortOrder: 3,
    isEnabled: true,
  },
  {
    id: 5,
    title: "數位監控",
    description:
      "監視器設備規劃、安裝及設定服務。",
    iconKey: "shield-check",
    sortOrder: 4,
    isEnabled: true,
  },
  {
    id: 6,
    title: "清潔保養",
    description:
      "桌機與筆電除塵、散熱及基礎保養。",
    iconKey: "wrench",
    sortOrder: 5,
    isEnabled: true,
  },
  {
    id: 7,
    title: "二手回收",
    description:
      "二手電腦及零組件回收與估價。",
    iconKey: "monitor",
    sortOrder: 6,
    isEnabled: true,
  },
  {
    id: 8,
    title: "電腦施工",
    description:
      "企業、商家及住家電腦設備現場服務。",
    iconKey: "cpu",
    sortOrder: 7,
    isEnabled: true,
  },
];

function mapServiceRow(
  row: SiteServiceRow,
): SiteService {
  return {
    id: row.id,
    title: row.title,
    description:
      row.description,
    iconKey: row.icon_key,
    sortOrder:
      row.sort_order,
    isEnabled:
      row.is_enabled,
  };
}

function mergeSettings(
  rows: SiteSettingRow[],
): SiteSettings {
  const settings: SiteSettings = {
    ...DEFAULT_SITE_SETTINGS,
  };

  for (const row of rows) {
    if (
      row.setting_key in
      settings
    ) {
      const key =
        row.setting_key as SiteSettingKey;

      settings[key] =
        row.value.trim() === "" &&
        DEFAULT_SITE_SETTINGS[key] !== ""
          ? DEFAULT_SITE_SETTINGS[key]
          : row.value;
    }
  }

  return settings;
}

/**
 * 讀取前台網站設定。
 *
 * 若 Supabase 尚未設定，
 * 會回傳預設內容，
 * 避免官網無法顯示。
 */
export async function fetchPublicSiteSettings(): Promise<SiteSettings> {
  const supabase =
    getSupabaseClient();

  if (!supabase) {
    return {
      ...DEFAULT_SITE_SETTINGS,
    };
  }

  const {
    data,
    error,
  } = await supabase
    .from("site_settings")
    .select(
      "setting_key, value",
    );

  if (error) {
    throw new Error(
      `讀取網站設定失敗：${error.message}`,
    );
  }

  return mergeSettings(
    (data as
      | SiteSettingRow[]
      | null) ?? [],
  );
}

/**
 * 讀取前台服務項目。
 *
 * RLS 會自動限制一般訪客
 * 只能讀取 is_enabled = true。
 */
export async function fetchPublicSiteServices(): Promise<
  SiteService[]
> {
  const supabase =
    getSupabaseClient();

  if (!supabase) {
    return DEFAULT_SITE_SERVICES.map(
      (service) => ({
        ...service,
      }),
    );
  }

  const {
    data,
    error,
  } = await supabase
    .from("site_services")
    .select(
      `
        id,
        title,
        description,
        icon_key,
        sort_order,
        is_enabled
      `,
    )
    .eq(
      "is_enabled",
      true,
    )
    .order(
      "sort_order",
      {
        ascending: true,
      },
    );

  if (error) {
    throw new Error(
      `讀取服務項目失敗：${error.message}`,
    );
  }

  return (
    (data as
      | SiteServiceRow[]
      | null) ?? []
  ).map(mapServiceRow);
}

/**
 * 一次讀取首頁 CMS 內容。
 */
export async function fetchPublicSiteContent(): Promise<{
  settings: SiteSettings;
  services: SiteService[];
}> {
  const [
    settings,
    services,
  ] = await Promise.all([
    fetchPublicSiteSettings(),
    fetchPublicSiteServices(),
  ]);

  return {
    settings,
    services,
  };
}