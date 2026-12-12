import React from "react";
import type { Metadata } from "next";
import { KnowledgeBaseLayout } from "@/components/layout/KnowledgeBaseLayout";
import { ArchiveBrowser } from "@/components/content/ArchiveBrowser";
import { getArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Writeups",
  description: "Walkthroughs, CTF challenges, machine writeups, and security lab guides.",
};

export default async function WriteupsPage() {
  const writeups = await getArticles("writeup");

  return (
    <KnowledgeBaseLayout>
      <div className="space-y-10">
        <header className="space-y-4 border-b border-border pb-6">
          <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.22em] text-text-secondary">
            <span>
              <span className="text-accent">I ·</span> Archive
            </span>
            <span>{writeups.length} {writeups.length === 1 ? "entry" : "entries"}</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-text-primary">
            Security Writeups
          </h1>

          <p className="font-sans text-sm sm:text-base text-text-secondary leading-relaxed max-w-2xl">
            End-to-end attack path walkthroughs, Hack The Box machines, and reproducible lab investigations.
          </p>
        </header>

        <ArchiveBrowser
          articles={writeups}
          basePath="/writeups"
          fallbackTag="walkthrough"
        />
      </div>
    </KnowledgeBaseLayout>
  );
}
