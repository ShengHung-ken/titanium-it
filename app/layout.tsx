import type { Metadata } from "next";
import "./globals.css";
import {
  DEFAULT_SITE_SETTINGS,
  fetchPublicSiteSettings,
  type SiteSettings,
} from "@/lib/site-content";

async function loadSettings(): Promise<SiteSettings> {
  try {
    return await fetchPublicSiteSettings();
  } catch {
    return { ...DEFAULT_SITE_SETTINGS };
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const s = await loadSettings();
  return {
    metadataBase: new URL(s.seo_site_url),
    title: {
      default: s.seo_title,
      template: `%s | ${s.seo_title_suffix}`,
    },
    description: s.seo_description,
    applicationName: s.seo_application_name,
    keywords: s.seo_keywords
      .split(/[,、]/)
      .map((item) => item.trim())
      .filter(Boolean),
    authors: [{ name: s.seo_author }],
    creator: s.seo_author,
    publisher: s.seo_author,
    category: s.seo_category,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: s.seo_locale,
      url: "/",
      siteName: s.seo_application_name,
      title: s.seo_title,
      description: s.seo_description,
      images: [
        {
          url: s.seo_og_image_url,
          width: 1200,
          height: 630,
          alt: s.seo_og_image_alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: s.seo_title,
      description: s.seo_description,
      images: [s.seo_og_image_url],
    },
    alternates: { canonical: "/" },
    icons: {
      icon: [{ url: s.brand_logo_main, type: "image/png" }],
      shortcut: s.brand_logo_main,
      apple: s.brand_logo_main,
    },
  };
}

function structuredData(s: SiteSettings) {
  const logoUrl = new URL(s.brand_logo_main, s.seo_site_url).toString();
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: s.brand_name,
      alternateName: s.brand_name_en,
      url: s.seo_site_url,
      logo: logoUrl,
      email: `mailto:${s.contact_email}`,
      description: s.seo_description,
      areaServed: { "@type": "City", name: s.seo_area_served },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: s.contact_email,
        availableLanguage: ["zh-TW"],
      },
      sameAs: [s.facebook_page_url, s.line_add_friend_url],
    },
    {
      "@context": "https://schema.org",
      "@type": "ComputerStore",
      name: s.brand_name,
      alternateName: s.brand_name_en,
      url: s.seo_site_url,
      logo: logoUrl,
      image: logoUrl,
      email: `mailto:${s.contact_email}`,
      description: s.seo_description,
      areaServed: { "@type": "City", name: s.seo_area_served },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "08:30",
        closes: "23:00",
      },
      sameAs: [s.facebook_page_url, s.line_add_friend_url],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: s.brand_name,
      alternateName: s.brand_name_en,
      url: s.seo_site_url,
      description: s.seo_description,
      inLanguage: "zh-Hant-TW",
      publisher: {
        "@type": "Organization",
        name: s.brand_name,
        logo: { "@type": "ImageObject", url: logoUrl },
      },
    },
  ];
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await loadSettings();
  return (
    <html lang="zh-Hant">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData(settings)),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
