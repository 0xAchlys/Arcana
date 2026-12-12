"use client";

import React, { useState } from "react";
import { ArticleMeta } from "@/types";
import { CodexExplorer } from "@/components/content/CodexExplorer";

interface CodexWorkspaceProps {
  articles: ArticleMeta[];
  uniqueDomains: number;
  uniqueTags: number;
}

export function CodexWorkspace({
  articles,
  uniqueDomains,
  uniqueTags,
}: CodexWorkspaceProps) {
  const [, setActiveDomain] = useState<string>("ALL");

  return (
    <div className="space-y-8">
      {/* COMPACT EDITORIAL MASTHEAD */}
      <header className="pb-5 border-b border-border/80 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1">
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-text-primary leading-none">
            Arcana
          </h1>
          <p className="font-sans text-xs sm:text-sm text-text-secondary">
            Security codex: offensive research, system internals, and reproducible field notes.
          </p>
        </div>

        <div className="flex items-center gap-3 text-[11px] font-mono text-text-secondary shrink-0">
          <span>{articles.length} entries</span>
          <span className="text-border">·</span>
          <span>{uniqueDomains} {uniqueDomains === 1 ? "domain" : "domains"}</span>
          <span className="text-border">·</span>
          <span>{uniqueTags} tags</span>
        </div>
      </header>

      {/* INTERACTIVE ARCHIVE */}
      <CodexExplorer articles={articles} onDomainChange={setActiveDomain} />
    </div>
  );
}
