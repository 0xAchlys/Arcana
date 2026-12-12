import React from "react";
import { KnowledgeBaseLayout } from "@/components/layout/KnowledgeBaseLayout";
import { CodexWorkspace } from "@/components/content/CodexWorkspace";
import { getArticles } from "@/lib/articles";

export default async function Home() {
  const allArticles = await getArticles();

  const uniqueDomains = new Set(
    allArticles.map((a) =>
      a.category === "htb" || a.category.startsWith("htb-") || a.category === "ctf"
        ? "ctf-htb"
        : a.category
    )
  ).size;

  const uniqueTags = new Set(allArticles.flatMap((a) => a.tags || [])).size;

  return (
    <KnowledgeBaseLayout>
      <CodexWorkspace
        articles={allArticles}
        uniqueDomains={uniqueDomains}
        uniqueTags={uniqueTags}
      />
    </KnowledgeBaseLayout>
  );
}
