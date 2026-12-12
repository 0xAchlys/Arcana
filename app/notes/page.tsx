import React from "react";
import type { Metadata } from "next";
import { KnowledgeBaseLayout } from "@/components/layout/KnowledgeBaseLayout";
import { ArchiveBrowser } from "@/components/content/ArchiveBrowser";
import { StayTuned } from "@/components/content/StayTuned";
import { getArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Notes",
  description: "Technical notes, cheat sheets, command references, and practical guides.",
};

export default async function NotesPage() {
  const notes = await getArticles("note");

  return (
    <KnowledgeBaseLayout>
      <div className="space-y-10">
        <header className="space-y-4 border-b border-border pb-6">
          <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.22em] text-text-secondary">
            <span>
              <span className="text-accent">II ·</span> Archive
            </span>
            <span>{notes.length} {notes.length === 1 ? "entry" : "entries"}</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-text-primary">
            Field Notes &amp; Runbooks
          </h1>

          <p className="font-sans text-sm sm:text-base text-text-secondary leading-relaxed max-w-2xl">
            Concise persistence mechanics, Linux and Active Directory internals, command references, and operational checklists.
          </p>
        </header>

        {notes.length === 0 ? (
          <StayTuned
            title="Notes & Cheatsheets Coming Soon"
            category="notes"
            description="Command cheat sheets, queries, and security notes are actively being organized. Check back soon for new entries."
            returnUrl="/"
            returnLabel="Return Home"
          />
        ) : (
          <ArchiveBrowser
            articles={notes}
            basePath="/notes"
            fallbackTag="reference"
          />
        )}
      </div>
    </KnowledgeBaseLayout>
  );
}
