import React from "react";
import type { Metadata } from "next";
import { KnowledgeBaseLayout } from "@/components/layout/KnowledgeBaseLayout";
import { ArchiveBrowser } from "@/components/content/ArchiveBrowser";
import { StayTuned } from "@/components/content/StayTuned";
import { getArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Security Research",
  description: "Security research, vulnerability analysis, technical papers, and lab experiments.",
};

export default async function ResearchPage() {
  const researchItems = await getArticles("research");

  return (
    <KnowledgeBaseLayout>
      <div className="space-y-10">
        <header className="space-y-4 border-b border-border pb-6">
          <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.22em] text-text-secondary">
            <span>
              <span className="text-accent">III ·</span> Archive
            </span>
            <span>{researchItems.length} {researchItems.length === 1 ? "entry" : "entries"}</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-text-primary">
            Security Research
          </h1>

          <p className="font-sans text-sm sm:text-base text-text-secondary leading-relaxed max-w-2xl">
            In-depth vulnerability analysis, protocol testing, threat modeling, and experimental lab studies.
          </p>
        </header>

        {researchItems.length === 0 ? (
          <StayTuned
            title="Research Articles Coming Soon"
            category="research"
            description="Vulnerability analysis, protocol research, and experimental lab writeups are actively being prepared and reviewed. Check back soon for new articles."
            returnUrl="/"
            returnLabel="Return Home"
          />
        ) : (
          <ArchiveBrowser
            articles={researchItems}
            basePath="/research"
            fallbackTag="research"
          />
        )}
      </div>
    </KnowledgeBaseLayout>
  );
}
