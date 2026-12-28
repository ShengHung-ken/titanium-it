import type { Metadata } from "next";
import { BUILTIN_ARTICLES } from "@/lib/articles";
import { ArticleDetail } from "../articles-ui";

// 內建 7 篇產生靜態頁（SEO 完整）；後台新增的文章走 /articles/view/?slug=
export function generateStaticParams() {
  return BUILTIN_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = BUILTIN_ARTICLES.find((item) => item.slug === slug);
  if (!article) return { title: "文章" };
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/articles/${article.slug}/` },
    openGraph: {
      type: "article",
      locale: "zh_TW",
      url: `/articles/${article.slug}/`,
      siteName: "鈦鼎資訊 Titanium IT",
      title: article.title,
      description: article.excerpt,
      publishedTime: article.publishedAt,
      images: article.coverUrl
        ? [{ url: article.coverUrl, alt: article.title }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: article.coverUrl ? [article.coverUrl] : undefined,
    },
  };
}

export default async function ArticleSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article =
    BUILTIN_ARTICLES.find((item) => item.slug === slug) ?? null;

  const jsonLd = article
    ? {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: article.title,
        description: article.excerpt,
        image: article.coverUrl
          ? `https://titaniumit.rweb.site${article.coverUrl}`
          : undefined,
        datePublished: article.publishedAt,
        inLanguage: "zh-Hant-TW",
        author: { "@type": "Organization", name: "鈦鼎資訊" },
        publisher: { "@type": "Organization", name: "鈦鼎資訊" },
        mainEntityOfPage: `https://titaniumit.rweb.site/articles/${article.slug}/`,
      }
    : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <ArticleDetail slug={slug} initialArticle={article} />
    </>
  );
}
