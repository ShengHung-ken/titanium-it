import type { Metadata } from "next";
import StarfrontGame from "./starfront-game";

const TITLE = "免費塔防養成遊戲《STARFRONT DEFENSE 星域防線》線上玩";
const DESCRIPTION =
  "免費線上塔防養成遊戲《STARFRONT DEFENSE 星域防線》：四大區域、50 種防禦塔抽卡合成養成、三位英雄上陣、無盡模式與 Boss 連戰。手機、電腦瀏覽器點開即玩，遊客或 Google 登入雲端存檔，換裝置接續進度。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "塔防遊戲",
    "線上塔防",
    "免費塔防遊戲",
    "塔防養成",
    "星域防線",
    "STARFRONT DEFENSE",
    "抽卡塔防",
    "手機塔防遊戲",
  ],
  alternates: { canonical: "/games/starfront-defense/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    images: [
      {
        url: "/games/starfront-defense-cover.jpg",
        alt: "塔防養成遊戲《STARFRONT DEFENSE 星域防線》",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/games/starfront-defense-cover.jpg"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "VideoGame",
  name: "STARFRONT DEFENSE 星域防線",
  alternateName: "星域防線",
  description: DESCRIPTION,
  genre: ["Tower Defense", "Strategy"],
  gamePlatform: ["Web Browser", "Mobile"],
  applicationCategory: "Game",
  operatingSystem: "Any",
  url: "https://titaniumit.rweb.site/games/starfront-defense/",
  image: "https://titaniumit.rweb.site/games/starfront-defense-cover.jpg",
  offers: { "@type": "Offer", price: "0", priceCurrency: "TWD" },
};

export default function StarfrontDefensePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <StarfrontGame />
    </>
  );
}
