# 星域防線上架官網＋帳號存檔：你要做的步驟

遊戲已做好：官網新增「星域防線」導覽與首頁卡片，遊戲在
`https://titaniumit.rweb.site/games/starfront-defense/`，
基地有「👤 帳號」入口，可遊客登入或 Google 登入，進度自動雲端同步。

你只需要做下面 3 件事（順序照做）。

> **可以先只開遊客登入上線**：第 2 步先只開 Anonymous、Google 之後再補
> 也可以。遊戲（v0.11.1 起）會自動偵測 Supabase 是否已啟用 Google：
> 未啟用時帳號面板不會出現 Google 按鈕（不會點到錯誤頁），
> 之後你在 Supabase 啟用 Google provider，玩家重開帳號面板
> Google 登入/綁定按鈕會自動出現，**不需重新部署遊戲、不用再推 bundle**。

## 1. Supabase 建雲端存檔表（約 1 分鐘）

1. 開 Supabase 後台，進官網用的那個專案。
2. 左邊選 **SQL Editor** → **New query**。
3. 把 `docs/starfront-defense-cloud-setup.sql` 整份貼上 → 按 **Run**。
4. 看到 Success 就好（重跑也沒關係，不會壞）。

## 2. 開啟登入方式（約 3 分鐘）

Supabase 後台 → **Authentication** → **Providers**（或 Sign In / Providers）：

1. **Anonymous sign-ins**（遊客登入）：打開開關 → Save。
2. **Google**（可之後再補，見上方說明）：打開開關。需要 Google 的 Client ID / Secret：
   - 到 Google Cloud Console → APIs & Services → Credentials →
     Create Credentials → OAuth client ID → Web application。
   - Authorized redirect URI 填 Supabase 頁面上顯示的那串
     （形如 `https://xxxx.supabase.co/auth/v1/callback`，照抄）。
   - 把產生的 Client ID、Client Secret 貼回 Supabase Google 設定 → Save。
3. **Authentication → URL Configuration**：
   - Site URL 填 `https://titaniumit.rweb.site`
   - Redirect URLs 新增 `https://titaniumit.rweb.site/games/starfront-defense/`

> Apple 登入先不做（遊戲內沒有假按鈕）：Apple 需要付費 Apple Developer
> 帳號（US$99/年）、建立 Services ID 與私鑰，再到 Supabase 開 Apple
> provider 填入。等你有開發者帳號再說，屆時我補上按鈕與設定步驟。

## 3. 推官網更新（你平常的流程）

把 bundle 拉進官網專案資料夾後 push，GitHub Pages 會自動部署。
部署完成後開官網，導覽列會多「星域防線」，點進去就能玩。

## 驗證方式

1. 開 `https://titaniumit.rweb.site/games/starfront-defense/`。
2. 基地點「👤 帳號」→「遊客登入」→ 應顯示登入成功＋雲端同步。
3. 打一場或抽一次卡，換另一台裝置/瀏覽器開同網址，
   用 Google 登入（或先在原裝置綁定 Google）應接續進度。

## 安全說明

- 前端用的是公開的 publishable/anon key，本來就設計給瀏覽器用；
  真正防線是資料庫 RLS：每個帳號只能讀寫自己那一列存檔，
  拿別人的 user_id 也讀不到（政策以登入身分 auth.uid() 判斷）。
- 存檔上限 256KB、遊戲端上傳節流（至少間隔 10 秒）。
- 離線可玩本機存檔，連線後登入會自動合併（通關/收藏取聯集不遺失）。
