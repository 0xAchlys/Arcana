import React from "react";
import { KnowledgeBaseLayout } from "@/components/layout/KnowledgeBaseLayout";
import { ScrambleTitle } from "@/components/animation/ScrambleTitle";
import { ArchiveBrowser } from "@/components/content/ArchiveBrowser";
import { StayTuned } from "@/components/content/StayTuned";
import type { ArticleMeta } from "@/types";

interface EmptyArchiveState {
  title: string;
  category: string;
  description: string;
}

interface ArchiveIndexPageProps {
  ordinal: string;
  title: string;
  description: string;
  articles: ArticleMeta[];
  basePath: "/notes" | "/research" | "/writeups";
  fallbackTag: string;
  emptyState?: EmptyArchiveState;
}

export function ArchiveIndexPage({
  ordinal,
  title,
  description,
  articles,
  basePath,
  fallbackTag,
  emptyState,
}: ArchiveIndexPageProps) {
  return (
    <KnowledgeBaseLayout>
      <div className="space-y-10">
        <header className="space-y-4 border-b border-border pb-6">
          <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.22em] text-text-secondary">
            <span>
              <span className="text-accent">{ordinal} ·</span> Archive
            </span>
            <span>{articles.length} {articles.length === 1 ? "entry" : "entries"}</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-text-primary">
            <ScrambleTitle text={title} />
          </h1>

          <p className="font-sans text-sm sm:text-base text-text-secondary leading-relaxed max-w-2xl">
            {description}
          </p>
        </header>

        {emptyState && articles.length === 0 ? (
          <StayTuned
            title={emptyState.title}
            category={emptyState.category}
            description={emptyState.description}
            returnUrl="/"
            returnLabel="Return Home"
          />
        ) : (
          <ArchiveBrowser
            articles={articles}
            basePath={basePath}
            fallbackTag={fallbackTag}
          />
        )}
      </div>
    </KnowledgeBaseLayout>
  );
}