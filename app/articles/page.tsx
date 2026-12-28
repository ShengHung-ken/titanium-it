import type { Metadata } from "next";
import ArticlesListClient from "./articles-list-client";

export const metadata: Metadata = {
  title: "電腦知識文章｜桃園電腦維修・筆電維修・升級保養",
  description:
    "鈦鼎資訊電腦知識文章：電腦變慢、開不了機、筆電過熱、系統重灌備份、二手筆電檢查、組電腦選購等實用判斷方法，桃園電腦維修工作室整理。",
  keywords: [
    "電腦知識",
    "桃園電腦維修",
    "筆電維修",
    "電腦變慢",
    "電腦開不了機",
    "SSD 升級",
    "系統重灌",
    "二手筆電",
    "鈦鼎資訊",
  ],
  alternates: { canonical: "/articles/" },
  openGraph: {
    type: "website",
    locale: "zh_TW",
    url: "/articles/",
    siteName: "鈦鼎資訊 Titanium IT",
    title: "電腦知識文章｜鈦鼎資訊",
    description:
      "電腦變慢、開不了機、筆電過熱、重灌備份、二手筆電檢查等實用文章，桃園電腦維修工作室整理。",
    images: [{ url: "/logo-titanium.png", width: 1200, height: 630, alt: "鈦鼎資訊 Titanium IT" }],
  },
};

export default function ArticlesPage() {
  return <ArticlesListClient />;
}
