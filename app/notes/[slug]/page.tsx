import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { KnowledgeBaseLayout } from "@/components/layout/KnowledgeBaseLayout";
import { ScrambleTitle } from "@/components/animation/ScrambleTitle";
import { ArticleDetailView } from "@/components/content/ArticleDetailView";
import { StayTuned } from "@/components/content/StayTuned";
import { ArchiveBrowser } from "@/components/content/ArchiveBrowser";
import { getArticleBySlug, getArticles } from "@/lib/articles";
import { ArrowLeft } from "lucide-react";

interface NotePageProps {
  params: Promise<{ slug: string }>;
}

function formatCategoryLabel(slug: string): string {
  if (slug.toLowerCase() === "ctf") return "CTF";
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export async function generateMetadata({ params }: NotePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug("notes", slug);

  if (article) {
    return {
      title: article.meta.title,
      description: article.meta.description || "Technical note and reference.",
    };
  }

  const categoryLabel = formatCategoryLabel(slug);
  return {
    title: `${categoryLabel} Notes`,
    description: `Technical guides, notes, and command references for ${categoryLabel}.`,
  };
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const notes = await getArticles("note");
  const slugs = new Set(notes.map((n) => n.slug));

  const sidebarCategories = [
    "web-security",
    "linux",
    "active-directory",
    "cloud-security",
    "detection-engineering",
    "red-team",
    "ctf",
  ];
  sidebarCategories.forEach((c) => slugs.add(c));

  return Array.from(slugs).map((slug) => ({ slug }));
}

export default async function NoteDetailPage({ params }: NotePageProps) {
  const { slug } = await params;
  const article = await getArticleBySlug("notes", slug);

  if (article) {
    const allNotes = await getArticles("note");
    const relatedItems = allNotes
      .filter((n) => n.slug !== article.meta.slug)
      .slice(0, 3)
      .map((n) => ({
        title: n.title,
        href: `/notes/${n.slug}`,
        category: n.category,
        readingTime: `${n.readingTime}m read`,
      }));

    return (
      <ArticleDetailView
        article={article}
        collection="notes"
        relatedItems={relatedItems}
      />
    );
  }

  // If slug is a category or unpopulated note
  const allNotes = await getArticles("note");
  const categoryNotes = allNotes.filter((n) => n.category === slug);
  const categoryLabel = formatCategoryLabel(slug);

  return (
    <KnowledgeBaseLayout>
      <div className="space-y-10">
        <header className="space-y-4 border-b border-border pb-6">
          <div className="flex items-center justify-between text-xs font-mono text-text-secondary">
            <div className="flex items-center gap-1.5 min-w-0 flex-wrap">
              <Link href="/notes" className="hover:text-accent inline-flex items-center gap-1 shrink-0 transition-colors">
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>notes</span>
              </Link>
              <span className="shrink-0">/</span>
              <span className="text-text-primary font-semibold break-all">{slug}</span>
            </div>
            <span className="whitespace-nowrap shrink-0">
              {categoryNotes.length} {categoryNotes.length === 1 ? "note" : "notes"}
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-text-primary">
            <ScrambleTitle text={categoryLabel} />
          </h1>
        </header>

        {categoryNotes.length === 0 ? (
          <StayTuned
            title={`${categoryLabel} Notes`}
            category={slug}
            description={`No notes are currently published in ${categoryLabel}.`}
            returnUrl="/notes"
            returnLabel="Back to Notes"
          />
        ) : (
          <ArchiveBrowser
            articles={categoryNotes}
            basePath="/notes"
            fallbackTag={slug}
          />
        )}
      </div>
    </KnowledgeBaseLayout>
  );
}
