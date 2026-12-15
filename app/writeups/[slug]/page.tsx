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

interface WriteupPageProps {
  params: Promise<{ slug: string }>;
}

function formatCategoryLabel(slug: string): string {
  if (slug.toLowerCase() === "ctf") return "CTF";
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export async function generateMetadata({ params }: WriteupPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug("writeups", slug);

  if (article) {
    return {
      title: article.meta.title,
      description: article.meta.description || "Security writeup and technical walkthrough.",
    };
  }

  const categoryLabel = formatCategoryLabel(slug);
  return {
    title: `${categoryLabel} Writeups`,
    description: `Security writeups, challenge breakdowns, and lab notes for ${categoryLabel}.`,
  };
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const writeups = await getArticles("writeup");
  const slugs = new Set(writeups.map((w) => w.slug));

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

export default async function WriteupDetailPage({ params }: WriteupPageProps) {
  const { slug } = await params;
  const article = await getArticleBySlug("writeups", slug);

  // If specific article was found with content
  if (article) {
    const allWriteups = await getArticles("writeup");
    const relatedItems = allWriteups
      .filter((w) => w.slug !== article.meta.slug)
      .slice(0, 3)
      .map((w) => ({
        title: w.title,
        href: `/writeups/${w.slug}`,
        category: w.category,
        readingTime: `${w.readingTime}m read`,
      }));

    return (
      <ArticleDetailView
        article={article}
        collection="writeups"
        relatedItems={relatedItems}
      />
    );
  }

  // If slug is a category or an empty route: check if articles exist in that category
  const allWriteups = await getArticles("writeup");
  const categoryArticles = allWriteups.filter((w) => w.category === slug);
  const categoryLabel = formatCategoryLabel(slug);

  return (
    <KnowledgeBaseLayout>
      <div className="space-y-10">
        <header className="space-y-4 border-b border-border pb-6">
          <div className="flex items-center justify-between text-xs font-mono text-text-secondary">
            <div className="flex items-center gap-1.5 min-w-0 flex-wrap">
              <Link href="/writeups" className="hover:text-accent inline-flex items-center gap-1 shrink-0 transition-colors">
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>writeups</span>
              </Link>
              <span className="shrink-0">/</span>
              <span className="text-text-primary font-semibold break-all">{slug}</span>
            </div>
            <span className="whitespace-nowrap shrink-0">
              {categoryArticles.length} {categoryArticles.length === 1 ? "writeup" : "writeups"}
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-text-primary">
            <ScrambleTitle text={categoryLabel} />
          </h1>
        </header>

        {categoryArticles.length === 0 ? (
          <StayTuned
            title={`${categoryLabel} Writeups`}
            category={slug}
            description={`No published writeups currently exist in ${categoryLabel}.`}
            returnUrl="/writeups"
            returnLabel="Back to Writeups"
          />
        ) : (
          <ArchiveBrowser
            articles={categoryArticles}
            basePath="/writeups"
            fallbackTag={slug}
          />
        )}
      </div>
    </KnowledgeBaseLayout>
  );
}
