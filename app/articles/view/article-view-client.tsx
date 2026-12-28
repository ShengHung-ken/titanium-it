"use client";

import { useSearchParams } from "next/navigation";
import { ArticleDetail } from "../articles-ui";

export default function ArticleViewClient() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug") ?? "";
  return <ArticleDetail slug={slug} initialArticle={null} />;
}
