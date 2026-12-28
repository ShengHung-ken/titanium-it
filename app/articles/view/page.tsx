import type { Metadata } from "next";
import { Suspense } from "react";
import ArticleViewClient from "./article-view-client";

// 後台新增文章的內頁（靜態輸出無法為新 slug 產生靜態頁，改用查詢參數 + client 讀取；
// 載入後會更新 document.title 與 meta description）
export const metadata: Metadata = {
  title: "文章",
  description: "鈦鼎資訊電腦知識文章",
  alternates: { canonical: "/articles/" },
};

export default function ArticleViewPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center text-slate-400">
          文章讀取中...
        </main>
      }
    >
      <ArticleViewClient />
    </Suspense>
  );
}
