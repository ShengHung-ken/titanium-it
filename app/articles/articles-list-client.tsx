"use client";

import { useEffect, useMemo, useState } from "react";
import { BUILTIN_ARTICLES, type Article } from "@/lib/articles";
import { fetchPublicArticles } from "@/lib/supabase-articles";
import { ArticleCard, ArticlesFooter, ArticlesHeader } from "./articles-ui";
import {
  DEFAULT_SITE_SETTINGS,
  fetchPublicSiteSettings,
  type SiteSettings,
} from "@/lib/site-content";
import { FollowFacebookButton, ShareToFacebookButton } from "../social-links";

export default function ArticlesListClient() {
  // 先顯示內建文章（靜態輸出即有內容），再以 Supabase 最新資料覆蓋
  const [articles, setArticles] = useState<Article[]>(BUILTIN_ARTICLES);
  const [category, setCategory] = useState("全部");
  const [settings, setSettings] = useState<SiteSettings>({
    ...DEFAULT_SITE_SETTINGS,
  });
  useEffect(() => {
    fetchPublicSiteSettings().then(setSettings).catch(() => {});
  }, []);

  useEffect(() => {
    let active = true;
    fetchPublicArticles().then((data) => {
      if (active) setArticles(data);
    });
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(
    () => ["全部", ...Array.from(new Set(articles.map((a) => a.category)))],
    [articles],
  );
  const visible =
    category === "全部"
      ? articles
      : articles.filter((a) => a.category === category);

  return (
    <main className="min-h-screen">
      <ArticlesHeader />
      <section className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-5 py-14 text-center sm:py-16">
          <p className="text-sm font-semibold tracking-[0.35em] text-blue-300">
            ARTICLES
          </p>
          <h1 className="mt-4 text-4xl font-black tracking-wide sm:text-5xl">
            電腦知識文章
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            電腦變慢、開不了機、筆電過熱、重灌備份、二手筆電檢查——
            桃園電腦維修工作室整理的實用判斷方法，先自己檢查，再決定要不要送修。
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 sm:py-12">
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                category === item
                  ? "border-blue-400/60 bg-blue-500/15 text-white"
                  : "border-white/15 text-slate-300 hover:border-white/30 hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {visible.length === 0 ? (
          <div className="glass-panel rounded-3xl p-10 text-center">
            <p className="text-lg font-bold">目前還沒有文章</p>
            <p className="mt-2 text-sm text-slate-400">
              新文章準備中，先回首頁看看服務項目，或傳 LINE 直接問我。
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        )}
        <div className="glass-panel mt-10 flex flex-col items-center gap-4 rounded-3xl px-6 py-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <h2 className="text-lg font-black">粉絲專頁每週更新電腦知識</h2>
            <p className="mt-1 text-sm leading-6 text-slate-400">
              追蹤鈦鼎資訊 Facebook 粉絲專頁，新文章和維修小提醒都會先在那邊出現；覺得實用也歡迎分享給朋友。
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap justify-center gap-3">
            <ShareToFacebookButton url="https://titaniumit.rweb.site/articles/" />
            <FollowFacebookButton href={settings.facebook_page_url} />
          </div>
        </div>
      </section>
      <ArticlesFooter />
    </main>
  );
}
