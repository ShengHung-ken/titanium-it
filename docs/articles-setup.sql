-- 鈦鼎資訊官網「文章」功能：建立 articles 資料表與 RLS 權限
-- 使用方式：Supabase 後台 → SQL Editor → 貼上整份 → Run。
-- 執行完再貼 docs/articles-seed.sql 匯入內建 7 篇文章。
-- 本檔可重複執行，不會刪掉既有文章。

create table if not exists public.articles (
  id bigint generated always as identity primary key,
  slug text not null unique,
  title text not null,
  excerpt text not null default '',
  cover_url text,
  category text not null default '其他',
  content text not null default '',
  published boolean not null default true,
  published_at date not null default current_date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists articles_published_at_idx
  on public.articles (published, published_at desc);

alter table public.articles enable row level security;

-- 公開訪客（anon / 一般登入者）：只能讀已上架文章
drop policy if exists "articles public read published" on public.articles;
create policy "articles public read published"
  on public.articles
  for select
  to anon, authenticated
  using (published = true);

-- 管理員（app_metadata.role = 'admin'，與後台登入判斷相同）：可讀寫全部文章
drop policy if exists "articles admin all" on public.articles;
create policy "articles admin all"
  on public.articles
  for all
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- 備註：文章封面圖上傳沿用既有 product-images Storage bucket（路徑 articles/ 開頭），
-- 不需要另外建 bucket；若上傳失敗，先確認該 bucket 的上傳權限與商品圖片相同。
