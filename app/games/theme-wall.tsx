"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, Gauge, Play, Users } from "lucide-react";
import type { GameCategory, GameTheme } from "@/lib/games";
import {
  DEFAULT_SITE_SETTINGS,
  fetchPublicSiteSettings,
  type SiteSettings,
} from "@/lib/site-content";
import { FacebookIconLink, FooterSocialLinks } from "../social-links";

function navItems(settings: SiteSettings) {
  const home = (url: string) =>
    url.startsWith("#") ? `/${url}` : url;
  return [
    { label: settings.nav_home, href: home(settings.nav_home_url) },
    { label: settings.nav_products, href: home(settings.nav_products_url) },
    { label: settings.nav_services, href: home(settings.nav_services_url) },
    { label: settings.nav_escape, href: settings.nav_escape_url },
    { label: settings.nav_jigsaw, href: settings.nav_jigsaw_url },
    { label: settings.nav_starfront, href: settings.nav_starfront_url },
    { label: settings.nav_articles, href: settings.nav_articles_url },
    { label: settings.nav_contact, href: home(settings.nav_contact_url) },
  ];
}

function ThemeCard({ theme }: { theme: GameTheme }) {
  const live = theme.status === "live" && theme.playUrl;
  const card = (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b111d]/90 transition ${
        live ? "hover:border-blue-400/50 hover:bg-[#0e1626]" : "opacity-80"
      }`}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#07101d]">
        {theme.cover ? (
          <Image
            src={theme.cover}
            alt={`${theme.title} 封面`}
            fill
            sizes="(max-width: 768px) 100vw, 400px"
            className="object-cover transition duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-[#0a1526] to-[#050910] text-sm tracking-[0.3em] text-slate-500">
            COMING SOON
          </div>
        )}
        {!live && (
          <span className="absolute right-3 top-3 rounded-full border border-white/20 bg-black/60 px-3 py-1 text-xs font-semibold text-slate-200">
            敬請期待
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h2 className="text-xl font-black tracking-wide">{theme.title}</h2>
          <p className="mt-1 text-sm text-blue-300">{theme.subtitle}</p>
        </div>
        <p className="text-sm leading-6 text-slate-300">{theme.intro}</p>
        <div className="flex flex-wrap gap-2">
          {theme.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
          <span className="inline-flex items-center gap-1">
            <Gauge className="h-3.5 w-3.5" /> 難度 {theme.difficulty}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {theme.time}
          </span>
          <span className="inline-flex items-center gap-1">
            <Users className="h-3.5 w-3.5" /> {theme.players}
          </span>
        </div>
        {live ? (
          <a
            href={theme.playUrl!}
            target="_blank"
            rel="noopener noreferrer"
            className="primary-button mt-2 w-full gap-2"
          >
            <Play className="h-4 w-4" /> 開始遊玩
          </a>
        ) : (
          <span className="secondary-button mt-2 w-full cursor-default text-slate-400">
            敬請期待
          </span>
        )}
        {live && theme.altUrl && (
          <a
            href={theme.altUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-center text-xs text-slate-500 underline-offset-4 transition hover:text-slate-300 hover:underline"
          >
            {theme.altLabel ?? "備用連結"}
          </a>
        )}
      </div>
    </article>
  );

  return <div className="h-full">{card}</div>;
}

export default function ThemeWall({ category }: { category: GameCategory }) {
  const [settings, setSettings] = useState<SiteSettings>({
    ...DEFAULT_SITE_SETTINGS,
  });
  useEffect(() => {
    fetchPublicSiteSettings()
      .then(setSettings)
      .catch(() => {});
  }, []);
  const items = navItems(settings);
  return (
    <main className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050910]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4">
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-black/30">
              <Image
                src="/logo-shield.png"
                alt="鈦鼎資訊"
                width={56}
                height={56}
                priority
                className="h-full w-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <div className="whitespace-nowrap text-lg font-black tracking-[0.12em] sm:text-xl sm:tracking-[0.15em]">
                鈦鼎資訊
              </div>
              <div className="whitespace-nowrap text-[10px] tracking-[0.16em] text-slate-400 sm:text-xs sm:tracking-[0.2em]">
                TITANIUM IT
              </div>
            </div>
          </Link>
          <nav className="hidden items-center gap-7 text-sm text-slate-300 lg:flex">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`transition hover:text-white ${
                  item.href === (category.id === "escape" ? settings.nav_escape_url : settings.nav_jigsaw_url) ? "font-bold text-white" : ""
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <FacebookIconLink href={settings.facebook_page_url} />
          <nav className="flex items-center gap-2 text-sm lg:hidden">
            <Link
              href={settings.nav_escape_url}
              className={`rounded-lg border px-3 py-2 font-semibold transition ${
                category.id === "escape"
                  ? "border-blue-400/60 bg-blue-500/15 text-white"
                  : "border-white/15 text-slate-300"
              }`}
            >
              {settings.nav_escape}
            </Link>
            <Link
              href={settings.nav_jigsaw_url}
              className={`rounded-lg border px-3 py-2 font-semibold transition ${
                category.id === "jigsaw"
                  ? "border-blue-400/60 bg-blue-500/15 text-white"
                  : "border-white/15 text-slate-300"
              }`}
            >
              {settings.nav_jigsaw}
            </Link>
          </nav>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-white/10">
        {category.heroImage && (
          <>
            <Image
              src={category.heroImage}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#050910]/40 via-[#050910]/70 to-[#050910]" />
          </>
        )}
        <div className="relative mx-auto max-w-7xl px-5 py-16 text-center sm:py-20">
          <p className="text-sm font-semibold tracking-[0.35em] text-blue-300">
            {category.label}
          </p>
          <h1 className="mt-4 text-4xl font-black tracking-wide sm:text-5xl">
            {category.brand}
          </h1>
          <p className="mt-2 text-sm tracking-[0.3em] text-slate-400">
            {category.brandEn}
          </p>
          <p className="mt-5 text-lg font-semibold text-slate-100">{category.slogan}</p>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            {category.intro}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:py-16">
        <h2 className="mb-8 text-2xl font-black tracking-wide">
          {category.id === "escape" ? "熱門密室" : "主題關卡"}
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {category.themes.map((theme) => (
            <ThemeCard key={theme.id} theme={theme} />
          ))}
        </div>
      </section>

      <section className="border-t border-white/10">
        <div className="mx-auto max-w-4xl px-5 py-12 sm:py-16">
          <h2 className="text-2xl font-black tracking-wide">
            {category.seoIntroTitle}
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
            {category.seoIntro}
          </p>
          <h2 className="mt-10 text-2xl font-black tracking-wide">常見問題</h2>
          <div className="mt-5 space-y-3">
            {category.faqs.map((faq) => (
              <details
                key={faq.question}
                className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4"
              >
                <summary className="cursor-pointer font-bold text-slate-100">
                  {faq.question}
                </summary>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
          <p className="mt-8 text-sm leading-7 text-slate-400">
            {category.id === "escape" ? (
              <>
                喜歡慢慢拼圖推理，也可以玩免費
                <Link
                  href="/games/jigsaw/"
                  className="font-semibold text-blue-300 underline-offset-4 hover:underline"
                >
                  拼圖解謎《The Lost Truth》
                </Link>
                ；電腦維修、升級需求，歡迎回
                <Link
                  href="/"
                  className="font-semibold text-blue-300 underline-offset-4 hover:underline"
                >
                  鈦鼎資訊桃園電腦維修
                </Link>
                首頁洽詢。
              </>
            ) : (
              <>
                想挑戰沉浸式密室，也可以玩免費
                <Link
                  href="/games/escape/"
                  className="font-semibold text-blue-300 underline-offset-4 hover:underline"
                >
                  線上密室逃脫《霧鐘古堡》
                </Link>
                ；電腦維修、升級需求，歡迎回
                <Link
                  href="/"
                  className="font-semibold text-blue-300 underline-offset-4 hover:underline"
                >
                  鈦鼎資訊桃園電腦維修
                </Link>
                首頁洽詢。
              </>
            )}
          </p>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-8 text-center text-sm text-slate-500">
        <FooterSocialLinks
          facebookUrl={settings.facebook_page_url}
          lineUrl={settings.line_add_friend_url}
        />
        <p>© 2026 李李昇鴻／鈦鼎資訊 Titanium IT</p>
        <p className="mt-2 text-xs">
          遊戲圖像與程式碼含 AI 生成／輔助開發；音樂與音效為原創程序化合成。
        </p>
      </footer>
    </main>
  );
}
