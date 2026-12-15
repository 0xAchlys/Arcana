import React from "react";
import type { Metadata } from "next";
import { ArchiveIndexPage } from "@/components/content/ArchiveIndexPage";
import { getArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Security Research",
  description: "Security research, vulnerability analysis, technical papers, and lab experiments.",
};

export default async function ResearchPage() {
  const researchItems = await getArticles("research");

  return (
    <ArchiveIndexPage
      ordinal="III"
      title="Security Research"
      description="In-depth vulnerability analysis, protocol testing, threat modeling, and experimental lab studies."
      articles={researchItems}
      basePath="/research"
      fallbackTag="research"
      emptyState={{
        title: "Research Articles Coming Soon",
        category: "research",
        description: "Vulnerability analysis, protocol research, and experimental lab writeups are actively being prepared and reviewed. Check back soon for new articles.",
      }}
    />
  );
}
