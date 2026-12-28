-- ============================================================
-- STARFRONT DEFENSE 星域防線：雲端存檔資料表 + RLS
-- 用法：Supabase 後台 → SQL Editor → 貼上整份 → Run
-- 安全原則：每個玩家只能讀/寫自己那一列（auth.uid() = user_id），
--           anon key 公開也讀不到別人的存檔。
-- ============================================================

create table if not exists public.sfd_saves (
  user_id uuid primary key references auth.users (id) on delete cascade,
  save_data jsonb not null,
  save_version int not null default 1,
  revision bigint not null default 0,
  updated_at timestamptz not null default now(),
  -- 存檔大小上限 256KB，防濫用灌爆資料庫
  constraint sfd_saves_size_limit
    check (octet_length(save_data::text) <= 262144),
  constraint sfd_saves_version_range
    check (save_version between 1 and 100),
  constraint sfd_saves_revision_range
    check (revision >= 0)
);

alter table public.sfd_saves enable row level security;

-- 先移除同名舊政策，方便重跑這份 SQL
drop policy if exists "sfd_saves_select_own" on public.sfd_saves;
drop policy if exists "sfd_saves_insert_own" on public.sfd_saves;
drop policy if exists "sfd_saves_update_own" on public.sfd_saves;
drop policy if exists "sfd_saves_delete_own" on public.sfd_saves;

create policy "sfd_saves_select_own"
  on public.sfd_saves for select
  to authenticated
  using (auth.uid() = user_id);

create policy "sfd_saves_insert_own"
  on public.sfd_saves for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "sfd_saves_update_own"
  on public.sfd_saves for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "sfd_saves_delete_own"
  on public.sfd_saves for delete
  to authenticated
  using (auth.uid() = user_id);

-- 未登入（anon 角色）完全不能碰這張表；登入者（含遊客匿名帳號）
-- 走 authenticated 角色，再由上面四條政策限制只能碰自己那列。
revoke all on public.sfd_saves from anon;
grant select, insert, update, delete on public.sfd_saves to authenticated;
