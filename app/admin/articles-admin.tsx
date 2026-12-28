"use client";

// 後台「文章管理」分頁：列表 / 新增 / 編輯 / 刪除 / 上下架
// 資料存 Supabase articles 表；表尚未建立時顯示建表提示，不影響後台其他功能。

import { type ChangeEvent, type FormEvent, useEffect, useState } from "react";
import { ImagePlus, Pencil, Plus, Save, Trash2, X } from "lucide-react";

import {
  ARTICLE_CATEGORIES,
  articleHref,
  formatArticleDate,
  slugifyTitle,
  type Article,
} from "@/lib/articles";
import {
  createArticle,
  deleteArticle,
  fetchAdminArticles,
  updateArticle,
  updateArticlePublished,
  uploadArticleCover,
  type ArticleInput,
} from "@/lib/supabase-articles";
import { compressImage } from "@/lib/image";

interface ArticleFormState {
  title: string;
  slug: string;
  excerpt: string;
  coverUrl: string;
  category: string;
  content: string;
  published: boolean;
  publishedAt: string;
}

function todayTaipei(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Taipei",
  }).format(new Date());
}

/** 後台狀態：下架 / 排程中（已上架但發布時間未到，前台隱藏）/ 已上架 */
function articleStatus(article: Article): { label: string; className: string } {
  if (!article.published) {
    return { label: "已下架", className: "bg-white/10 text-slate-400" };
  }
  const when = new Date(article.publishedAt).getTime();
  if (!Number.isNaN(when) && when > Date.now()) {
    return { label: "排程中", className: "bg-amber-500/15 text-amber-300" };
  }
  return { label: "已上架", className: "bg-green-500/15 text-green-300" };
}

const INITIAL_FORM: ArticleFormState = {
  title: "",
  slug: "",
  excerpt: "",
  coverUrl: "",
  category: "電腦維修",
  content: "",
  published: true,
  publishedAt: todayTaipei(),
};

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-400/60";
const labelClass = "mb-2 block text-sm font-bold text-slate-300";

export default function ArticlesAdmin() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [form, setForm] = useState<ArticleFormState>(INITIAL_FORM);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [actionId, setActionId] = useState<number | null>(null);

  async function reload() {
    const data = await fetchAdminArticles();
    setArticles(data);
  }

  useEffect(() => {
    let active = true;
    fetchAdminArticles()
      .then((data) => {
        if (active) setArticles(data);
      })
      .catch((err) => {
        if (active) {
          setLoadError(
            err instanceof Error ? err.message : "文章讀取失敗。",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  function resetForm() {
    setEditingId(null);
    setSlugTouched(false);
    setForm({ ...INITIAL_FORM, publishedAt: todayTaipei() });
  }

  function startEdit(article: Article) {
    if (article.id === null) return;
    setEditingId(article.id);
    setSlugTouched(true);
    setMessage("");
    setError("");
    setForm({
      title: article.title,
      slug: article.slug,
      excerpt: article.excerpt,
      coverUrl: article.coverUrl ?? "",
      category: article.category,
      content: article.content,
      published: article.published,
      publishedAt: article.publishedAt.slice(0, 10),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleTitleChange(title: string) {
    setForm((current) => ({
      ...current,
      title,
      slug:
        editingId === null && !slugTouched
          ? slugifyTitle(title) ||
            `article-${todayTaipei().replace(/-/g, "")}`
          : current.slug,
    }));
  }

  async function handleCoverFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const compressed = await compressImage(file).catch(() => file);
      const url = await uploadArticleCover(compressed);
      setForm((current) => ({ ...current, coverUrl: url }));
      setMessage("封面圖已上傳，記得按儲存文章。");
    } catch (err) {
      setError(err instanceof Error ? err.message : "封面圖上傳失敗。");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setMessage("");
    const slug = form.slug.trim().toLowerCase();
    if (!form.title.trim()) return setError("請填文章標題。");
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      return setError(
        "slug（網址代號）只能用小寫英文字母、數字和連字號，例如 computer-slow。",
      );
    }
    if (!form.content.trim()) return setError("請填文章內文。");

    const input: ArticleInput = {
      slug,
      title: form.title.trim(),
      excerpt: form.excerpt.trim(),
      coverUrl: form.coverUrl.trim() || null,
      category: form.category,
      content: form.content.trim(),
      published: form.published,
      publishedAt: form.publishedAt || todayTaipei(),
    };

    setSaving(true);
    try {
      if (editingId !== null) {
        await updateArticle(editingId, input);
        setMessage("文章已儲存。");
      } else {
        await createArticle(input);
        setMessage(
          input.published
            ? "文章已新增並上架，前台文章列表看得到。"
            : "文章已新增（下架狀態，前台看不到）。",
        );
      }
      await reload();
      resetForm();
    } catch (err) {
      setError(err instanceof Error ? err.message : "文章儲存失敗。");
    } finally {
      setSaving(false);
    }
  }

  async function handleToggle(article: Article) {
    if (article.id === null) return;
    setActionId(article.id);
    setError("");
    try {
      await updateArticlePublished(article.id, !article.published);
      await reload();
      setMessage(
        article.published
          ? `「${article.title}」已下架。`
          : `「${article.title}」已上架。`,
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "狀態更新失敗。");
    } finally {
      setActionId(null);
    }
  }

  async function handleDelete(article: Article) {
    if (article.id === null) return;
    if (
      !window.confirm(
        `確定要刪除文章「${article.title}」嗎？刪除後無法復原。`,
      )
    ) {
      return;
    }
    setActionId(article.id);
    setError("");
    try {
      await deleteArticle(article.id);
      if (editingId === article.id) resetForm();
      await reload();
      setMessage(`「${article.title}」已刪除。`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "刪除失敗。");
    } finally {
      setActionId(null);
    }
  }

  if (loading) {
    return (
      <section className="rounded-3xl border border-white/10 bg-[#0b111d] p-10 text-center text-slate-400">
        文章讀取中...
      </section>
    );
  }

  if (loadError) {
    return (
      <section className="rounded-3xl border border-yellow-500/20 bg-yellow-500/10 p-8">
        <h2 className="text-xl font-black text-yellow-100">
          文章功能還差一步：建立資料表
        </h2>
        <p className="mt-3 leading-7 text-yellow-100/90">
          目前讀不到文章資料（{loadError}）。請到 Supabase 後台的 SQL Editor，
          依序貼上專案裡的 <code>docs/articles-setup.sql</code> 和{" "}
          <code>docs/articles-seed.sql</code> 執行，執行完重新整理這一頁就能新增文章。
          詳細步驟在 <code>docs/articles-guide.md</code>。
        </p>
        <p className="mt-3 text-sm text-yellow-100/70">
          在建表之前，前台會先顯示內建的 7 篇文章，不會空白。
        </p>
      </section>
    );
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_520px]">
      {/* 列表 */}
      <section className="overflow-hidden rounded-3xl border border-white/10 bg-[#0b111d]">
        <div className="border-b border-white/10 p-6">
          <h2 className="text-xl font-black">文章列表</h2>
          <p className="mt-1 text-sm text-slate-500">
            共 {articles.length} 篇，已上架{" "}
            {articles.filter((a) => articleStatus(a).label === "已上架").length}{" "}
            篇，排程中{" "}
            {articles.filter((a) => articleStatus(a).label === "排程中").length}{" "}
            篇（未來日期，前台到期自動顯示）。資料儲存在
            Supabase Database
          </p>
        </div>
        {articles.length === 0 ? (
          <p className="p-10 text-center text-slate-400">
            還沒有文章，用右邊表單新增第一篇，或執行種子 SQL 匯入內建 7 篇。
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-white/[0.04] text-slate-400">
                <tr>
                  <th className="px-4 py-4">封面</th>
                  <th className="px-4 py-4">標題</th>
                  <th className="px-4 py-4">分類</th>
                  <th className="px-4 py-4">發布日期</th>
                  <th className="px-4 py-4">狀態</th>
                  <th className="px-4 py-4">操作</th>
                </tr>
              </thead>
              <tbody>
                {articles.map((article) => (
                  <tr
                    key={article.id ?? article.slug}
                    className="border-t border-white/5"
                  >
                    <td className="px-4 py-3">
                      {article.coverUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={article.coverUrl}
                          alt=""
                          className="h-12 w-16 rounded-lg object-cover"
                        />
                      ) : (
                        <span className="text-slate-600">無</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-bold">{article.title}</div>
                      <a
                        href={articleHref(article)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-blue-300 hover:underline"
                      >
                        /articles/{article.slug}
                      </a>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-300">
                      {article.category}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-300">
                      {formatArticleDate(article.publishedAt)}
                    </td>
                    <td className="px-4 py-3">
                      {(() => {
                        const status = articleStatus(article);
                        return (
                          <span
                            className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold ${status.className}`}
                          >
                            {status.label}
                          </span>
                        );
                      })()}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => startEdit(article)}
                          className="secondary-button gap-1 px-3 py-2 text-xs"
                        >
                          <Pencil className="h-3.5 w-3.5" /> 編輯
                        </button>
                        <button
                          type="button"
                          disabled={actionId === article.id}
                          onClick={() => handleToggle(article)}
                          className="secondary-button px-3 py-2 text-xs disabled:opacity-50"
                        >
                          {article.published ? "下架" : "上架"}
                        </button>
                        <button
                          type="button"
                          disabled={actionId === article.id}
                          onClick={() => handleDelete(article)}
                          className="secondary-button gap-1 px-3 py-2 text-xs text-red-300 disabled:opacity-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" /> 刪除
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* 表單 */}
      <section className="h-fit rounded-3xl border border-white/10 bg-[#0b111d] p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black">
            {editingId !== null ? "編輯文章" : "新增文章"}
          </h2>
          {editingId !== null && (
            <button
              type="button"
              onClick={resetForm}
              className="secondary-button gap-1 px-3 py-2 text-xs"
            >
              <X className="h-3.5 w-3.5" /> 取消編輯
            </button>
          )}
        </div>

        {message && (
          <div className="mt-4 rounded-2xl border border-green-500/20 bg-green-500/10 p-4 text-sm text-green-300">
            {message}
          </div>
        )}
        {error && (
          <div className="mt-4 rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-5">
          <div>
            <label className={labelClass} htmlFor="article-title">
              標題 *
            </label>
            <input
              id="article-title"
              className={inputClass}
              value={form.title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="例如：電腦藍屏，先拍照再重開機"
            />
          </div>

          <div>
            <label className={labelClass} htmlFor="article-slug">
              slug（網址代號）*
            </label>
            <input
              id="article-slug"
              className={inputClass}
              value={form.slug}
              onChange={(e) => {
                setSlugTouched(true);
                setForm((c) => ({ ...c, slug: e.target.value }));
              }}
              placeholder="例如：computer-blue-screen"
            />
            <p className="mt-1 text-xs text-slate-500">
              文章網址會是 /articles/{form.slug || "你的代號"}，只能用小寫英文、數字、連字號。
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="article-category">
                分類
              </label>
              <select
                id="article-category"
                className={inputClass}
                value={form.category}
                onChange={(e) =>
                  setForm((c) => ({ ...c, category: e.target.value }))
                }
              >
                {ARTICLE_CATEGORIES.map((item) => (
                  <option key={item} value={item} className="bg-[#0b111d]">
                    {item}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="article-date">
                發布日期
              </label>
              <input
                id="article-date"
                type="date"
                className={inputClass}
                value={form.publishedAt}
                onChange={(e) =>
                  setForm((c) => ({ ...c, publishedAt: e.target.value }))
                }
              />
            </div>
          </div>

          <div>
            <label className={labelClass} htmlFor="article-excerpt">
              摘要（列表與搜尋結果顯示）
            </label>
            <textarea
              id="article-excerpt"
              className={inputClass}
              rows={3}
              value={form.excerpt}
              onChange={(e) =>
                setForm((c) => ({ ...c, excerpt: e.target.value }))
              }
              placeholder="用一兩句話說明這篇文章在講什麼"
            />
          </div>

          <div>
            <label className={labelClass} htmlFor="article-cover">
              封面圖（上傳或貼網址都可以）
            </label>
            {form.coverUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={form.coverUrl}
                alt="封面預覽"
                className="mb-3 aspect-[16/9] w-full rounded-2xl object-cover"
              />
            )}
            <div className="flex flex-wrap items-center gap-3">
              <label className="secondary-button cursor-pointer gap-2 px-4 py-2 text-sm">
                <ImagePlus className="h-4 w-4" />
                {uploading ? "上傳中..." : "上傳封面圖"}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  disabled={uploading}
                  onChange={handleCoverFile}
                />
              </label>
              {form.coverUrl && (
                <button
                  type="button"
                  onClick={() => setForm((c) => ({ ...c, coverUrl: "" }))}
                  className="text-sm text-red-300 hover:underline"
                >
                  移除封面
                </button>
              )}
            </div>
            <input
              id="article-cover"
              className={`${inputClass} mt-3`}
              value={form.coverUrl}
              onChange={(e) =>
                setForm((c) => ({ ...c, coverUrl: e.target.value }))
              }
              placeholder="或貼上圖片網址 https://..."
            />
          </div>

          <div>
            <label className={labelClass} htmlFor="article-content">
              內文 *
            </label>
            <textarea
              id="article-content"
              className={`${inputClass} leading-7`}
              rows={16}
              value={form.content}
              onChange={(e) =>
                setForm((c) => ({ ...c, content: e.target.value }))
              }
              placeholder={"第一段文字...\n\n## 小標題\n\n- 清單項目一\n- 清單項目二"}
            />
            <p className="mt-2 text-xs leading-5 text-slate-500">
              排版小抄：空一行分段；<code>## 小標題</code>；<code>- 項目</code> 或{" "}
              <code>1. 項目</code> 做清單；<code>**粗體**</code>；
              <code>[文字](https://網址)</code> 做連結；<code>---</code> 分隔線。
            </p>
          </div>

          <label className="flex cursor-pointer items-center gap-3 text-sm font-bold text-slate-200">
            <input
              type="checkbox"
              className="h-5 w-5 accent-blue-500"
              checked={form.published}
              onChange={(e) =>
                setForm((c) => ({ ...c, published: e.target.checked }))
              }
            />
            上架（前台看得到；取消勾選就是草稿／下架）
          </label>

          <button
            type="submit"
            disabled={saving || uploading}
            className="primary-button w-full gap-2 disabled:opacity-50"
          >
            {editingId !== null ? (
              <Save className="h-4 w-4" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
            {saving
              ? "儲存中..."
              : editingId !== null
                ? "儲存文章"
                : "新增文章"}
          </button>
        </form>
      </section>
    </div>
  );
}
