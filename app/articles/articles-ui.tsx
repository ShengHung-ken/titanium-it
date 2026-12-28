"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarDays, MessageCircle } from "lucide-react";

import {
  articleHref,
  formatArticleDate,
  type Article,
} from "@/lib/articles";
import { fetchPublicArticles, fetchPublicArticleBySlug } from "@/lib/supabase-articles";
import {
  DEFAULT_SITE_SETTINGS,
  fetchPublicSiteSettings,
  type SiteSettings,
} from "@/lib/site-content";
import MarkdownContent from "./markdown";
import {
  FacebookIconLink,
  FollowFacebookButton,
  FooterSocialLinks,
  ShareToFacebookButton,
} from "../social-links";
import { BUILTIN_ARTICLES } from "@/lib/articles";

export function ArticlesHeader() {
  const [settings, setSettings] = useState<SiteSettings>({
    ...DEFAULT_SITE_SETTINGS,
  });
  useEffect(() => {
    fetchPublicSiteSettings().then(setSettings).catch(() => {});
  }, []);

  const home = (url: string) => (url.startsWith("#") ? `/${url}` : url);
  const items = [
    { label: settings.nav_home, href: home(settings.nav_home_url) },
    { label: settings.nav_products, href: home(settings.nav_products_url) },
    { label: settings.nav_services, href: home(settings.nav_services_url) },
    { label: settings.nav_escape, href: settings.nav_escape_url },
    { label: settings.nav_jigsaw, href: settings.nav_jigsaw_url },
    { label: settings.nav_starfront, href: settings.nav_starfront_url },
    { label: settings.nav_articles, href: settings.nav_articles_url },
    { label: settings.nav_contact, href: home(settings.nav_contact_url) },
  ];

  return (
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
              key={item.label + item.href}
              href={item.href}
              className={`transition hover:text-white ${
                item.href === settings.nav_articles_url
                  ? "font-bold text-white"
                  : ""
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
            href="/"
            className="rounded-lg border border-white/15 px-3 py-2 font-semibold text-slate-300"
          >
            首頁
          </Link>
          <Link
            href={settings.nav_articles_url}
            className="rounded-lg border border-blue-400/60 bg-blue-500/15 px-3 py-2 font-semibold text-white"
          >
            {settings.nav_articles}
          </Link>
        </nav>
        </div>
      </div>
    </header>
  );
}

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={articleHref(article)}
      className="glass-panel group flex h-full flex-col overflow-hidden rounded-3xl transition duration-200 hover:-translate-y-1 hover:border-blue-400/40"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#07101d]">
        {article.coverUrl ? (
          <Image
            src={article.coverUrl}
            alt={article.title}
            fill
            sizes="(max-width: 768px) 100vw, 400px"
            className="object-cover transition duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-[#0a1526] to-[#050910] text-sm tracking-[0.3em] text-slate-500">
            TITANIUM IT
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full border border-blue-400/40 bg-blue-500/10 px-3 py-1 font-semibold text-blue-300">
            {article.category}
          </span>
          <span className="inline-flex items-center gap-1 text-slate-400">
            <CalendarDays className="h-3.5 w-3.5" />
            {formatArticleDate(article.publishedAt)}
          </span>
        </div>
        <h3 className="text-xl font-black leading-snug">{article.title}</h3>
        <p className="line-clamp-3 text-sm leading-6 text-slate-400">
          {article.excerpt}
        </p>
        <span className="mt-auto pt-1 font-bold text-blue-300">閱讀文章 →</span>
      </div>
    </Link>
  );
}

export function ArticlesFooter() {
  const [settings, setSettings] = useState<SiteSettings>({
    ...DEFAULT_SITE_SETTINGS,
  });
  useEffect(() => {
    fetchPublicSiteSettings().then(setSettings).catch(() => {});
  }, []);
  return (
    <footer className="border-t border-white/10 px-5 py-8 text-center text-sm text-slate-500">
      <FooterSocialLinks
        facebookUrl={settings.facebook_page_url}
        lineUrl={settings.line_add_friend_url}
      />
      <p>© 2026 李李昇鴻／鈦鼎資訊 Titanium IT</p>
      <p className="mt-2 text-xs">桃園電腦維修・筆電維修・電腦組裝升級</p>
    </footer>
  );
}

/** 文章內頁（client）：先顯示傳入的初始文章（內建靜態頁 SEO 用），再以 Supabase 最新內容覆蓋。 */
export function ArticleDetail({
  slug,
  initialArticle,
}: {
  slug: string;
  initialArticle: Article | null;
}) {
  const [article, setArticle] = useState<Article | null>(initialArticle);
  const [related, setRelated] = useState<Article[]>([]);
  const [loading, setLoading] = useState(!initialArticle);
  const [notFound, setNotFound] = useState(false);
  const [settings, setSettings] = useState<SiteSettings>({
    ...DEFAULT_SITE_SETTINGS,
  });
  useEffect(() => {
    fetchPublicSiteSettings().then(setSettings).catch(() => {});
  }, []);

  useEffect(() => {
    let active = true;
    async function load() {
      const [found, all] = await Promise.all([
        fetchPublicArticleBySlug(slug),
        fetchPublicArticles(),
      ]);
      if (!active) return;
      if (found) {
        setArticle(found);
        document.title = `${found.title}｜鈦鼎資訊`;
        const meta = document.querySelector('meta[name="description"]');
        if (meta && found.excerpt) meta.setAttribute("content", found.excerpt);
      } else if (!initialArticle) {
        setNotFound(true);
      }
      setRelated(all.filter((item) => item.slug !== slug).slice(0, 3));
      setLoading(false);
    }
    load();
    return () => {
      active = false;
    };
  }, [slug, initialArticle]);

  if (loading) {
    return (
      <main className="min-h-screen">
        <ArticlesHeader />
        <p className="px-5 py-24 text-center text-slate-400">文章讀取中...</p>
        <ArticlesFooter />
      </main>
    );
  }

  if (notFound || !article) {
    return (
      <main className="min-h-screen">
        <ArticlesHeader />
        <div className="mx-auto max-w-3xl px-5 py-24 text-center">
          <h1 className="text-3xl font-black">找不到這篇文章</h1>
          <p className="mt-4 text-slate-400">
            文章可能已下架或網址有誤，回文章列表看看其他文章。
          </p>
          <Link href="/articles/" className="primary-button mt-8">
            回文章列表
          </Link>
        </div>
        <ArticlesFooter />
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      <ArticlesHeader />
      <article className="mx-auto max-w-3xl px-5 py-12 sm:py-16">
        <Link
          href="/articles/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-300 hover:text-blue-200"
        >
          <ArrowLeft className="h-4 w-4" /> 回文章列表
        </Link>
        <div className="mt-6 flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full border border-blue-400/40 bg-blue-500/10 px-3 py-1 font-semibold text-blue-300">
            {article.category}
          </span>
          <span className="inline-flex items-center gap-1 text-slate-400">
            <CalendarDays className="h-3.5 w-3.5" />
            {formatArticleDate(article.publishedAt)}
          </span>
        </div>
        <h1 className="mt-4 text-3xl font-black leading-tight sm:text-4xl">
          {article.title}
        </h1>
        {article.excerpt && (
          <p className="mt-4 leading-7 text-slate-400">{article.excerpt}</p>
        )}
        {article.coverUrl && (
          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-white/10">
            <Image
              src={article.coverUrl}
              alt={article.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>
        )}
        <div className="mt-10">
          <MarkdownContent content={article.content} />
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
          <span className="text-sm font-bold text-slate-300">
            覺得實用，分享給朋友：
          </span>
          <ShareToFacebookButton
            url={
              BUILTIN_ARTICLES.some((item) => item.slug === article.slug)
                ? `https://titaniumit.rweb.site/articles/${article.slug}/`
                : typeof window !== "undefined"
                  ? window.location.href
                  : `https://titaniumit.rweb.site/articles/view/?slug=${encodeURIComponent(article.slug)}`
            }
          />
          <FollowFacebookButton href={settings.facebook_page_url} />
        </div>

        <div className="glass-panel mt-12 rounded-3xl p-6 text-center sm:p-8">
          <h2 className="text-xl font-black">電腦有狀況，先傳 LINE 問我</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-400">
            桃園電腦維修、筆電維修、SSD／記憶體升級、客製化組裝。把型號和症狀傳過來，我先幫你判斷問題在哪，再談維修和報價。
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={settings.line_add_friend_url}
              target="_blank"
              rel="noopener noreferrer"
              className="primary-button gap-2"
            >
              <MessageCircle className="h-4 w-4" /> LINE 詢問
            </a>
            <Link href="/" className="secondary-button">
              回鈦鼎資訊首頁
            </Link>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pb-16">
          <h2 className="mb-6 text-2xl font-black">相關文章</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ArticleCard key={item.slug} article={item} />
            ))}
          </div>
        </section>
      )}
      <ArticlesFooter />
    </main>
  );
}
