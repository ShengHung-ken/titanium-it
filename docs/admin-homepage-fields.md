# 首頁後台可編輯欄位清單

後台「網站內容」依群組顯示下列全部欄位；DB 尚無該列時顯示預設值，首次儲存自動建立（若 RLS 擋 INSERT，執行 `site-settings-seed.sql`）。SEO 欄位在網站重新部署（push）時生效，其餘前台即時讀取。電話／地址／營業時間空白時不顯示。

## brand（4）
- `brand_name` 品牌名稱：鈦鼎資訊
- `brand_name_en` 品牌英文名稱：TITANIUM IT
- `brand_logo_shield` 品牌盾牌 Logo 圖片：/logo-shield.png
- `brand_logo_main` 品牌主 Logo 圖片：/logo-titanium.png

## navigation（16）
- `nav_home` 導覽列 - 首頁：首頁
- `nav_home_url` 導覽列 - 首頁連結：#home
- `nav_products` 導覽列 - 商品專區：商品專區
- `nav_products_url` 導覽列 - 商品專區連結：#products
- `nav_services` 導覽列 - 服務項目：服務項目
- `nav_services_url` 導覽列 - 服務項目連結：#services
- `nav_escape` 導覽列 - 線上解謎：線上解謎
- `nav_escape_url` 導覽列 - 線上解謎連結：/games/escape
- `nav_jigsaw` 導覽列 - 拼圖解謎：拼圖解謎
- `nav_jigsaw_url` 導覽列 - 拼圖解謎連結：/games/jigsaw
- `nav_about` 導覽列 - 關於我們：關於我們
- `nav_about_url` 導覽列 - 關於我們連結：#about
- `nav_contact` 導覽列 - 聯絡我們：聯絡我們
- `nav_contact_url` 導覽列 - 聯絡我們連結：#contact
- `mobile_menu_open_label` 手機選單 - 開啟按鈕說明：開啟選單
- `mobile_menu_close_label` 手機選單 - 關閉按鈕說明：關閉選單

## hero（14）
- `hero_badge` Hero 標籤：鈦鼎資訊・專業電腦服務
- `hero_title_before` Hero 主標題前段：專業維修
- `hero_title_accent` Hero 主標題強調字：×
- `hero_title_after` Hero 主標題後段：組裝升級
- `hero_subtitle` Hero 副標題：快速・專業・誠信・在地服務
- `hero_description` Hero 說明：提供桌機、筆電維修、客製化電腦組裝、系統重灌、零組件升級、監控設備與到府服務。
- `hero_products_button` Hero 商品按鈕文字：瀏覽商品
- `hero_contact_button` Hero 聯絡按鈕文字：聯絡我們
- `hero_card_1_title` Hero 卡片 1 標題：客製電競主機
- `hero_card_1_description` Hero 卡片 1 說明：依照預算與需求搭配
- `hero_card_2_title` Hero 卡片 2 標題：筆電維修
- `hero_card_2_description` Hero 卡片 2 說明：快速檢測・專業維修
- `hero_products_button_url` Hero 商品按鈕連結：#products
- `hero_contact_button_url` Hero 聯絡按鈕連結：#contact

## services（3）
- `services_eyebrow` 服務區小標：SERVICES
- `services_title` 服務區標題：專業服務
- `services_description` 服務區說明：鈦鼎資訊提供桃園地區的電腦維修、筆電故障檢測及客製化電腦組裝，也可洽詢 Windows 重灌、SSD 與記憶體升級。可透過 LINE 提供電腦型號與故障狀況，詢問報價及到府服務範圍。

## products（12）
- `products_eyebrow` 商品區小標：PRODUCTS
- `products_title` 商品區標題：熱門商品
- `products_description` 商品區說明：商品內容由鈦鼎資訊後台即時管理
- `products_loading_title` 商品讀取中標題：商品讀取中...
- `products_loading_description` 商品讀取中說明：正在連線至商品資料庫
- `products_error_title` 商品讀取失敗標題：商品資料暫時無法讀取
- `products_empty` 商品空白訊息：目前尚無上架商品
- `products_stock_label` 商品庫存標籤：庫存
- `products_inquiry_button` 商品詢問按鈕文字：詢問商品
- `products_price_prefix` 商品價格前綴：NT$
- `products_inquiry_button_url` 商品詢問按鈕連結：#contact
- `products_error_fallback` 商品讀取失敗預設訊息：目前無法讀取商品資料。

## about（8）
- `about_eyebrow` 關於區小標：ABOUT US
- `about_title` 關於區標題：關於鈦鼎資訊
- `about_description_1` 關於區說明 1：鈦鼎資訊以專業技術、透明報價與在地服務為核心，提供電腦維修、升級、組裝與周邊設備服務。
- `about_description_2` 關於區說明 2：無論是桌上型電腦、筆記型電腦、零組件升級、系統問題或設備規劃，都歡迎與我們聯絡。
- `about_feature_1` 關於區特色 1：專業技術
- `about_feature_2` 關於區特色 2：透明報價
- `about_feature_3` 關於區特色 3：快速維修
- `about_feature_4` 關於區特色 4：售後服務

## contact（19）
- `contact_title` 聯絡區標題：聯絡鈦鼎資訊
- `contact_description` 聯絡區說明：維修、組裝、升級及商品問題歡迎洽詢
- `contact_line_title` LINE 卡片標題：LINE 官方帳號
- `contact_line_description` LINE 卡片說明：掃描 QR Code，或直接點擊下方按鈕加入 LINE 官方帳號
- `contact_line_button` LINE 按鈕文字：加入 LINE 官方帳號
- `contact_facebook_button` Facebook 按鈕文字：Facebook 粉絲專頁
- `contact_email_title` Email 卡片標題：聯絡 Email
- `contact_email_button` Email 按鈕文字：寄送 Email
- `contact_service_title` 諮詢卡片標題：維修 / 商品諮詢
- `contact_service_description` 諮詢卡片說明：電腦維修、客製化組裝、系統升級、零組件及商品相關問題，歡迎透過 LINE 或 Email 聯絡。
- `contact_service_button` 諮詢按鈕文字：LINE 詢問
- `contact_email` 聯絡 Email：kevin7206160616@gmail.com
- `contact_line_qr_alt` LINE QR Code 圖片說明：鈦鼎資訊 LINE 官方帳號 QR Code
- `contact_phone_label` 電話標籤：電話
- `contact_phone` 電話（空白不顯示）：（空白）
- `contact_address_label` 地址標籤：地址
- `contact_address` 地址（空白不顯示）：（空白）
- `contact_hours_label` 營業時間標籤：營業時間
- `contact_hours` 營業時間（空白不顯示）：（空白）

## social（3）
- `line_add_friend_url` LINE 加好友連結：https://lin.ee/PC2w13i
- `line_qr_code_url` LINE QR Code 圖片：https://qr-official.line.me/gs/M_068wtdkw_GW.png?oat_content=qr
- `facebook_page_url` Facebook 粉絲專頁連結：https://www.facebook.com/titaniumit.tw

## footer（2）
- `footer_copyright_prefix` 頁尾版權符號：©
- `footer_brand` 頁尾品牌文字：鈦鼎資訊 TITANIUM IT

## seo（12）
- `seo_site_url` SEO 網站網址：https://titaniumit.rweb.site/
- `seo_title` SEO 首頁標題：桃園電腦維修、筆電維修與電腦組裝｜鈦鼎資訊
- `seo_title_suffix` SEO 標題後綴：鈦鼎資訊
- `seo_description` SEO 說明：鈦鼎資訊提供桃園地區桌機與筆電故障檢測、客製化電腦組裝、Windows 重灌及硬體升級。歡迎透過 LINE 洽詢維修、報價與到府服務範圍。
- `seo_keywords` SEO 關鍵字（逗號分隔）：鈦鼎資訊,Titanium IT,電腦維修,電腦組裝,客製化電腦,筆電維修,硬體升級,系統重灌,電腦零組件,電腦周邊,電競主機,SSD 升級,記憶體升級
- `seo_application_name` SEO 應用程式名稱：鈦鼎資訊 Titanium IT
- `seo_author` SEO 作者／發行者：鈦鼎資訊
- `seo_category` SEO 分類：technology
- `seo_og_image_url` SEO 分享圖片：/logo-titanium.png
- `seo_og_image_alt` SEO 分享圖片說明：鈦鼎資訊 Titanium IT
- `seo_area_served` SEO 服務地區：桃園市
- `seo_locale` SEO 語系：zh_TW
