import { getSupabaseClient } from "@/lib/supabase";
import { BUILTIN_ARTICLES, type Article } from "@/lib/articles";

interface ArticleRow {
  id: number;
  slug: string;
  title: string;
  excerpt: string | null;
  cover_url: string | null;
  category: string | null;
  content: string;
  published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface ArticleInput {
  slug: string;
  title: string;
  excerpt: string;
  coverUrl: string | null;
  category: string;
  content: string;
  published: boolean;
  publishedAt: string; // yyyy-mm-dd
}

function mapRow(row: ArticleRow): Article {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt ?? "",
    coverUrl: row.cover_url,
    category: row.category ?? "其他",
    content: row.content ?? "",
    published: row.published,
    publishedAt: row.published_at ?? row.created_at,
    source: "supabase",
  };
}

function requireSupabase() {
  const supabase = getSupabaseClient();
  if (!supabase) {
    throw new Error("尚未設定 Supabase 連線資訊。");
  }
  return supabase;
}

/**
 * 前台可見條件：published=true 且發布時間已到（published_at 為 null 視為已發布）。
 * 未來日期文章（FB 同步排程）到期前前台不顯示，後台仍看得到。
 * 列表 / 內頁 / 首頁最新文章 / 相關文章都走下面兩個共用查詢，統一套用。
 */
function publicVisibilityFilter(): string {
  return `published_at.is.null,published_at.lte.${new Date().toISOString()}`;
}

/**
 * 前台公開文章：讀 Supabase 已發布且時間已到的文章；
 * 表不存在 / 讀取失敗 / 無可見文章時，fallback 內建 7 篇。
 */
export async function fetchPublicArticles(): Promise<Article[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return BUILTIN_ARTICLES;
  try {
    const { data, error } = await supabase
      .from("articles")
      .select("*")
      .eq("published", true)
      .or(publicVisibilityFilter())
      .order("published_at", { ascending: false });
    if (error || !data || data.length === 0) return BUILTIN_ARTICLES;
    return (data as ArticleRow[]).map(mapRow);
  } catch {
    return BUILTIN_ARTICLES;
  }
}

/** 依 slug 讀單篇（前台）：先查 Supabase 已發布，找不到再查內建。 */
export async function fetchPublicArticleBySlug(
  slug: string,
): Promise<Article | null> {
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("articles")
        .select("*")
        .eq("slug", slug)
        .eq("published", true)
        .or(publicVisibilityFilter())
        .maybeSingle();
      if (!error && data) return mapRow(data as ArticleRow);
    } catch {
      // 落到內建文章
    }
  }
  return BUILTIN_ARTICLES.find((item) => item.slug === slug) ?? null;
}

/** 後台：讀全部文章（含下架）。表不存在時拋錯，後台顯示建表提示。 */
export async function fetchAdminArticles(): Promise<Article[]> {
  const supabase = requireSupabase();
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .order("published_at", { ascending: false });
  if (error) {
    throw new Error(`讀取文章失敗：${error.message}`);
  }
  return ((data as ArticleRow[] | null) ?? []).map(mapRow);
}

function toRow(input: ArticleInput) {
  return {
    slug: input.slug,
    title: input.title,
    excerpt: input.excerpt,
    cover_url: input.coverUrl,
    category: input.category,
    content: input.content,
    published: input.published,
    published_at: input.publishedAt,
    updated_at: new Date().toISOString(),
  };
}

export async function createArticle(input: ArticleInput): Promise<Article> {
  const supabase = requireSupabase();
  const { data, error } = await supabase
    .from("articles")
    .insert(toRow(input))
    .select()
    .single();
  if (error) {
    throw new Error(
      error.message.includes("duplicate") || error.code === "23505"
        ? "新增文章失敗：這個 slug（網址代號）已經有人用了，請換一個。"
        : `新增文章失敗：${error.message}`,
    );
  }
  return mapRow(data as ArticleRow);
}

export async function updateArticle(
  id: number,
  input: ArticleInput,
): Promise<Article> {
  const supabase = requireSupabase();
  const { data, error } = await supabase
    .from("articles")
    .update(toRow(input))
    .eq("id", id)
    .select()
    .single();
  if (error) {
    throw new Error(
      error.message.includes("duplicate") || error.code === "23505"
        ? "儲存失敗：這個 slug（網址代號）已經有人用了，請換一個。"
        : `儲存文章失敗：${error.message}`,
    );
  }
  return mapRow(data as ArticleRow);
}

export async function updateArticlePublished(
  id: number,
  published: boolean,
): Promise<Article> {
  const supabase = requireSupabase();
  const { data, error } = await supabase
    .from("articles")
    .update({ published, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single();
  if (error) {
    throw new Error(`更新文章狀態失敗：${error.message}`);
  }
  return mapRow(data as ArticleRow);
}

export async function deleteArticle(id: number): Promise<void> {
  const supabase = requireSupabase();
  const { error } = await supabase.from("articles").delete().eq("id", id);
  if (error) {
    throw new Error(`刪除文章失敗：${error.message}`);
  }
}

/**
 * 上傳文章封面圖：沿用商品圖片的 product-images bucket，路徑 articles/ 前綴。
 * 回傳公開 URL。
 */
export async function uploadArticleCover(file: File): Promise<string> {
  const supabase = requireSupabase();
  if (!file.type.startsWith("image/")) {
    throw new Error("只能上傳圖片檔案。");
  }
  const extension =
    file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") ||
    "jpg";
  const uniqueId =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const path = `articles/${Date.now()}-${uniqueId}.${extension}`;
  const { error: uploadError } = await supabase.storage
    .from("product-images")
    .upload(path, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type,
    });
  if (uploadError) {
    throw new Error(`封面圖上傳失敗：${uploadError.message}`);
  }
  const { data } = supabase.storage.from("product-images").getPublicUrl(path);
  if (!data.publicUrl) {
    throw new Error("無法取得封面圖公開網址。");
  }
  return data.publicUrl;
}
