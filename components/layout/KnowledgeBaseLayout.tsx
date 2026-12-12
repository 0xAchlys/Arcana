"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import { TopBar } from "@/components/chrome/TopBar";
import { Footer } from "@/components/chrome/Footer";
import { ReadingProgress } from "@/components/chrome/ReadingProgress";
import { PageAside } from "@/components/navigation/PageAside";
import { PageTransition } from "@/components/animation/PageTransition";
import { TOCItem, RelatedItem } from "@/types";

export interface KnowledgeBaseLayoutProps {
  children: React.ReactNode;
  headings?: TOCItem[];
  relatedItems?: RelatedItem[];
  githubUrl?: string;
  xUrl?: string;
  linkedinUrl?: string;
  showProgress?: boolean;
  showAside?: boolean;
}

export function KnowledgeBaseLayout({
  children,
  headings,
  relatedItems,
  githubUrl,
  xUrl,
  linkedinUrl,
  showProgress = false,
  showAside = false,
}: KnowledgeBaseLayoutProps) {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <div className="min-h-screen w-full flex flex-col bg-bg text-text-primary arcana-atmosphere">
      <TopBar githubUrl={githubUrl} xUrl={xUrl} linkedinUrl={linkedinUrl} />
      {showProgress && <ReadingProgress />}

      <div className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-8 pt-24 pb-20 flex items-start gap-12">
        <main id="main-content" className="flex-1 min-w-0 w-full">
          <PageTransition>
            {children}
          </PageTransition>
        </main>

        {showAside && <PageAside headings={headings} relatedItems={relatedItems} />}
      </div>

      <Footer githubUrl={githubUrl} />
    </div>
  );
}
