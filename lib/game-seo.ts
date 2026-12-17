import type { Metadata } from "next";
import type { GameCategory } from "@/lib/games";
import { DEFAULT_SITE_SETTINGS } from "@/lib/site-content";

const SITE_URL = DEFAULT_SITE_SETTINGS.seo_site_url.replace(/\/$/, "");

export function gamePageMetadata(category: GameCategory): Metadata {
  const path = `/games/${category.id}`;
  return {
    title: category.seoTitle,
    description: category.seoDescription,
    keywords: category.seoKeywords,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "zh_TW",
      url: `${path}/`,
      siteName: DEFAULT_SITE_SETTINGS.seo_application_name,
      title: category.seoTitle,
      description: category.seoDescription,
      images: [{ url: category.ogImage, alt: category.ogImageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: category.seoTitle,
      description: category.seoDescription,
      images: [category.ogImage],
    },
  };
}

export function gameStructuredData(category: GameCategory) {
  const pageUrl = `${SITE_URL}/games/${category.id}/`;
  const game = category.featuredGame;
  return [
    {
      "@context": "https://schema.org",
      "@type": "VideoGame",
      name: game.name,
      alternateName: game.alternateName,
      description: game.description,
      genre: game.genre,
      inLanguage: "zh-Hant-TW",
      url: `${SITE_URL}${game.playUrl}`,
      image: `${SITE_URL}${game.image}`,
      gamePlatform: ["Web Browser", "Mobile Web"],
      applicationCategory: "Game",
      operatingSystem: "Any (web browser)",
      author: {
        "@type": "Organization",
        name: "鈦鼎資訊",
        url: `${SITE_URL}/`,
      },
      publisher: {
        "@type": "Organization",
        name: "鈦鼎資訊",
        url: `${SITE_URL}/`,
      },
      offers: {
        "@type": "Offer",
        price: 0,
        priceCurrency: "TWD",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}${game.playUrl}`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "鈦鼎資訊首頁",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: category.label,
          item: pageUrl,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: category.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ];
}
