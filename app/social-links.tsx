"use client";

import { Facebook, MessageCircle, Share2 } from "lucide-react";

/** 頁首 FB 圖示連結（新分頁）。href 一律傳入後台設定 facebook_page_url。 */
export function FacebookIconLink({
  href,
  className = "",
}: {
  href: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="鈦鼎資訊 Facebook 粉絲專頁（新分頁開啟）"
      title="Facebook 粉絲專頁"
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-[#1877f2]/60 hover:bg-[#1877f2]/15 hover:text-white ${className}`}
    >
      <Facebook className="h-5 w-5" aria-hidden="true" />
    </a>
  );
}

/** 分享到 Facebook：url 為文章完整網址。 */
export function ShareToFacebookButton({ url }: { url: string }) {
  return (
    <a
      href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="分享這篇文章到 Facebook（新分頁開啟）"
      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1877f2] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#166fe5]"
    >
      <Share2 className="h-4 w-4" aria-hidden="true" />
      分享到 Facebook
    </a>
  );
}

/** 追蹤粉絲專頁按鈕。href 一律傳入後台設定 facebook_page_url。 */
export function FollowFacebookButton({
  href,
  label = "追蹤粉絲專頁",
}: {
  href: string;
  label?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="追蹤鈦鼎資訊 Facebook 粉絲專頁（新分頁開啟）"
      className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#1877f2]/50 bg-[#1877f2]/10 px-5 py-3 text-sm font-bold text-blue-200 transition hover:bg-[#1877f2]/20 hover:text-white"
    >
      <Facebook className="h-4 w-4" aria-hidden="true" />
      {label}
    </a>
  );
}

/** 頁尾「追蹤我們」區：FB + LINE，連結皆來自後台設定。 */
export function FooterSocialLinks({
  facebookUrl,
  lineUrl,
}: {
  facebookUrl: string;
  lineUrl: string;
}) {
  return (
    <div className="mb-5">
      <p className="mb-3 text-sm font-bold tracking-widest text-slate-300">
        追蹤我們
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <FollowFacebookButton href={facebookUrl} label="Facebook 粉絲專頁" />
        <a
          href={lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="加入鈦鼎資訊 LINE 官方帳號（新分頁開啟）"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#06c755]/50 bg-[#06c755]/10 px-5 py-3 text-sm font-bold text-green-200 transition hover:bg-[#06c755]/20 hover:text-white"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          LINE 官方帳號
        </a>
      </div>
    </div>
  );
}
