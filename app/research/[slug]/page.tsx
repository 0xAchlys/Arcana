import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { KnowledgeBaseLayout } from "@/components/layout/KnowledgeBaseLayout";
import { ScrambleTitle } from "@/components/animation/ScrambleTitle";
import { ArticleDetailView } from "@/components/content/ArticleDetailView";
import { StayTuned } from "@/components/content/StayTuned";
import { ArchiveBrowser } from "@/components/content/ArchiveBrowser";
import { getArticleBySlug, getArticles } from "@/lib/articles";
import { ArrowLeft } from "lucide-react";

interface ResearchPageProps {
  params: Promise<{ slug: string }>;
}

function formatCategoryLabel(slug: string): string {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export async function generateMetadata({ params }: ResearchPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug("research", slug);

  if (article) {
    return {
      title: article.meta.title,
      description: article.meta.description || "Security research and analysis.",
    };
  }

  const label = formatCategoryLabel(slug);
  return {
    title: `${label} Research`,
    description: `Security research and technical papers for ${label}.`,
  };
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const research = await getArticles("research");
  const slugs = new Set(research.map((r) => r.slug));

  slugs.add("security-research");

  return Array.from(slugs).map((slug) => ({ slug }));
}

export default async function ResearchDetailPage({ params }: ResearchPageProps) {
  const { slug } = await params;
  const article = await getArticleBySlug("research", slug);

  if (article) {
    const allResearch = await getArticles("research");
    const relatedItems = allResearch
      .filter((r) => r.slug !== article.meta.slug)
      .slice(0, 3)
      .map((r) => ({
        title: r.title,
        href: `/research/${r.slug}`,
        category: r.category,
        readingTime: `${r.readingTime}m read`,
      }));

    return (
      <ArticleDetailView
        article={article}
        collection="research"
        relatedItems={relatedItems}
      />
    );
  }

  // If slug is the category "security-research"
  if (slug === "security-research") {
    const allResearch = await getArticles("research");
    const label = "Security Research";

    return (
      <KnowledgeBaseLayout>
        <div className="space-y-10">
          <header className="space-y-4 border-b border-border pb-6">
            <div className="flex items-center justify-between text-xs font-mono text-text-secondary">
              <div className="flex items-center gap-1.5 min-w-0 flex-wrap">
                <Link href="/research" className="hover:text-accent inline-flex items-center gap-1 shrink-0 transition-colors">
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>research</span>
                </Link>
                <span className="shrink-0">/</span>
                <span className="text-text-primary font-semibold break-all">{slug}</span>
              </div>
              <span className="whitespace-nowrap shrink-0">
                {allResearch.length} {allResearch.length === 1 ? "article" : "articles"}
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-text-primary">
              <ScrambleTitle text={label} />
            </h1>
          </header>

          {allResearch.length === 0 ? (
            <StayTuned
              title={label}
              category={slug}
              description="Vulnerability research, protocol analysis, and lab studies are currently being prepared."
              returnUrl="/research"
              returnLabel="Back to Research"
            />
          ) : (
            <ArchiveBrowser
              articles={allResearch}
              basePath="/research"
              fallbackTag={slug}
            />
          )}
        </div>
      </KnowledgeBaseLayout>
    );
  }

  notFound();
}
