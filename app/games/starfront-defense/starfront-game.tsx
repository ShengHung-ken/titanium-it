"use client";

import { useEffect, useState } from "react";

/**
 * 星域防線遊戲頁：全螢幕 iframe 載入遊戲本體（/games/starfront-defense/play.html）。
 * - 把 Supabase 設定（公開 anon/publishable key）寫入同網域 localStorage，
 *   遊戲讀取後啟用帳號/雲端存檔；未設定時遊戲自動本機模式。
 * - Google OAuth 回跳到本頁時，網址 hash 帶 token，轉交給遊戲 iframe 處理，
 *   並清掉本頁網址列的 token。
 */
export default function StarfrontGame() {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    try {
      if (url && anonKey) {
        window.localStorage.setItem(
          "sfd-cloud-config",
          JSON.stringify({ url, anonKey }),
        );
      }
    } catch {
      // localStorage 不可用時遊戲以本機模式運行
    }
    const hash = window.location.hash;
    const hasToken = hash.includes("access_token=");
    if (hasToken) {
      window.history.replaceState(null, "", window.location.pathname);
    }
    setSrc(
      `/games/starfront-defense/play.html${hasToken ? hash : ""}`,
    );
  }, []);

  return (
    <main className="fixed inset-0 flex flex-col bg-[#0b1626]">
      <div className="flex items-center justify-between gap-3 px-4 py-2 text-sm">
        <a
          href="/"
          className="font-bold text-blue-300 transition hover:text-blue-200"
        >
          ← 回鈦鼎資訊官網
        </a>
        <span className="font-black tracking-wide text-slate-200">
          STARFRONT DEFENSE 星域防線
        </span>
        <span className="hidden text-slate-400 sm:block">
          遊客 / Google 登入・雲端存檔
        </span>
      </div>
      {src ? (
        <iframe
          title="STARFRONT DEFENSE 星域防線"
          src={src}
          className="min-h-0 w-full flex-1 border-0"
          allow="fullscreen"
        />
      ) : (
        <div className="flex flex-1 items-center justify-center text-slate-300">
          載入星域防線中…
        </div>
      )}
    </main>
  );
}
