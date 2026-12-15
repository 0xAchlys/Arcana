import React from "react";
import type { Metadata } from "next";
import { ArchiveIndexPage } from "@/components/content/ArchiveIndexPage";
import { getArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Notes",
  description: "Technical notes, cheat sheets, command references, and practical guides.",
};

export default async function NotesPage() {
  const notes = await getArticles("note");

  return (
    <ArchiveIndexPage
      ordinal="II"
      title="Field Notes & Runbooks"
      description="Concise persistence mechanics, Linux and Active Directory internals, command references, and operational checklists."
      articles={notes}
      basePath="/notes"
      fallbackTag="reference"
      emptyState={{
        title: "Notes & Cheatsheets Coming Soon",
        category: "notes",
        description: "Command cheat sheets, queries, and security notes are actively being organized. Check back soon for new entries.",
      }}
    />
  );
}
