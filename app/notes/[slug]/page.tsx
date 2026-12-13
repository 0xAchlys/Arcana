import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { KnowledgeBaseLayout } from "@/components/layout/KnowledgeBaseLayout";
import { DocumentContent } from "@/components/content/DocumentRenderer";
import { StayTuned } from "@/components/content/StayTuned";
import { ArchiveBrowser } from "@/components/content/ArchiveBrowser";
import { getArticleBySlug, getArticles } from "@/lib/articles";
import { ArrowLeft, ArrowRight, Calendar, Clock, Tag, FileText } from "lucide-react";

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
      <KnowledgeBaseLayout relatedItems={relatedItems} showProgress showAside>
        <article className="space-y-8 arcana-prose">
          {/* Navigation & Breadcrumb */}
          <div className="flex flex-wrap items-center justify-between gap-y-2.5 gap-x-3 text-xs font-mono text-text-secondary">
            <div className="flex items-center gap-1.5 min-w-0 flex-wrap">
              <Link href="/notes" className="hover:text-accent flex items-center gap-1 shrink-0">
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>notes</span>
              </Link>
              <span className="shrink-0">/</span>
              <span className="text-text-primary font-semibold break-all">{article.meta.slug}</span>
            </div>

            <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-surface-2 border border-border text-text-primary font-semibold whitespace-nowrap shrink-0">
              {article.meta.category}
            </span>
          </div>

          {/* Note Header — Editorial Masthead */}
          <header className="space-y-4 pb-6 border-b border-border">
            <div className="flex items-center gap-2 text-accent font-mono text-[11px] uppercase tracking-[0.2em]">
              <FileText className="w-3.5 h-3.5 shrink-0" />
              <span>Field Note</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-text-primary leading-tight">
              {article.meta.title}
            </h1>

            <p className="font-serif italic text-base sm:text-lg text-text-secondary leading-relaxed">
              {article.meta.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-text-secondary pt-2">
              {article.meta.date && (
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-text-secondary" />
                  <span>{article.meta.date}</span>
                </div>
              )}
              {article.meta.readingTime && (
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-accent" />
                  <span>{article.meta.readingTime} min read</span>
                </div>
              )}

              {article.meta.tags && article.meta.tags.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-text-secondary/60 shrink-0" />
                  {article.meta.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] px-1.5 py-0.5 rounded bg-surface-2 border border-border/70 text-text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </header>

          {/* Document Content */}
          <div className="pt-2">
            {article.body ? (
              <DocumentContent document={article.body as unknown as Parameters<typeof DocumentContent>[0]["document"]} />
            ) : (
              <StayTuned
                sector={`Notes · ${article.meta.title}`}
                category={article.meta.category}
                returnUrl="/notes"
                returnLabel="Back to Notes"
              />
            )}
          </div>

          {/* Footer Back Link */}
          <div className="pt-8 border-t border-border flex flex-wrap justify-between items-center gap-2 text-xs">
            <Link
              href="/notes"
              className="text-text-secondary hover:text-accent flex items-center gap-1.5 shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Notes</span>
            </Link>
            <span className="text-text-secondary text-[11px] font-mono">
              note: {article.meta.slug}
            </span>
          </div>
        </article>
      </KnowledgeBaseLayout>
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
            {categoryLabel}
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
