import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Clock,
  FileText,
  Microscope,
  Tag,
} from "lucide-react";
import { KnowledgeBaseLayout } from "@/components/layout/KnowledgeBaseLayout";
import { ScrambleTitle } from "@/components/animation/ScrambleTitle";
import { DocumentContent } from "@/components/content/DocumentRenderer";
import { StayTuned } from "@/components/content/StayTuned";
import { ArticleCollection, getArticleBySlug } from "@/lib/articles";
import { RelatedItem } from "@/types";

type ArticleDetail = NonNullable<Awaited<ReturnType<typeof getArticleBySlug>>>;

interface ArticleDetailViewProps {
  article: ArticleDetail;
  collection: ArticleCollection;
  relatedItems: RelatedItem[];
}

const COLLECTION_LABELS: Record<ArticleCollection, string> = {
  notes: "Notes",
  research: "Research",
  writeups: "Writeups",
};

export function ArticleDetailView({
  article,
  collection,
  relatedItems,
}: ArticleDetailViewProps) {
  const collectionLabel = COLLECTION_LABELS[collection];
  const detailKind = collection === "notes" ? "note" : collection === "research" ? "research" : "writeup";

  return (
    <KnowledgeBaseLayout relatedItems={relatedItems} showProgress showAside>
      <article className="space-y-8 arcana-prose">
        <div className="flex flex-wrap items-center justify-between gap-y-2.5 gap-x-3 text-xs font-mono text-text-secondary">
          <div className="flex items-center gap-1.5 min-w-0 flex-wrap">
            <Link href={`/${collection}`} className="hover:text-accent flex items-center gap-1 shrink-0">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{collection}</span>
            </Link>
            <span className="shrink-0">/</span>
            <span className="text-text-primary font-semibold break-all">{article.meta.slug}</span>
          </div>

          <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-surface-2 border border-border text-text-primary font-semibold whitespace-nowrap shrink-0">
            {article.meta.category}
          </span>
        </div>

        <header className="space-y-4 pb-6 border-b border-border">
          {collection === "writeups" ? (
            <div className="text-accent font-mono text-[11px] uppercase tracking-[0.2em]">
              <span>§ Writeup</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-accent font-mono text-[11px] uppercase tracking-[0.2em]">
              {collection === "notes" ? (
                <FileText className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <Microscope className="w-3.5 h-3.5 shrink-0" />
              )}
              <span>{collection === "notes" ? "Field Note" : "Security Research"}</span>
            </div>
          )}

          <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-text-primary leading-tight">
            <ScrambleTitle text={article.meta.title} />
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
                    className={`text-[10px] px-1.5 py-0.5 rounded bg-surface-2 border border-border/70 ${collection === "writeups" ? "text-text-secondary" : "text-text-primary"}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </header>

        <div className="pt-2">
          {article.body ? (
            <DocumentContent document={article.body as unknown as Parameters<typeof DocumentContent>[0]["document"]} />
          ) : (
            <StayTuned
              sector={`${collectionLabel} · ${article.meta.title}`}
              category={article.meta.category}
              returnUrl={`/${collection}`}
              returnLabel={`Back to ${collectionLabel}`}
            />
          )}
        </div>

        <div className="pt-8 border-t border-border flex flex-wrap justify-between items-center gap-2 text-xs">
          <Link
            href={`/${collection}`}
            className="text-text-secondary hover:text-accent flex items-center gap-1.5 shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to {collectionLabel}</span>
          </Link>
          <span className="text-text-secondary text-[11px] font-mono">
            {detailKind}: {article.meta.slug}
          </span>
        </div>
      </article>
    </KnowledgeBaseLayout>
  );
}