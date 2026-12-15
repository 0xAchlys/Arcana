"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArticleMeta } from "@/types";
import { CodexExplorer } from "@/components/content/CodexExplorer";
import { ArcanaLogo } from "@/components/chrome/ArcanaLogo";
import { ScrambleTitle } from "@/components/animation/ScrambleTitle";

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
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const [titleDeparted, setTitleDeparted] = useState(false);

  useEffect(() => {
    const el = titleRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setTitleDeparted(!entry.isIntersecting);
      },
      { rootMargin: "-56px 0px 0px 0px", threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="space-y-8">
      {/* COMPACT EDITORIAL MASTHEAD */}
      <header className="pb-5 border-b border-border/80 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1.5">
          <motion.h1
            ref={titleRef}
            id="codex-masthead-title"
            initial={false}
            animate={{
              opacity: titleDeparted ? 0 : 1,
              y: titleDeparted ? -10 : 0,
              scale: titleDeparted ? 0.96 : 1,
            }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className="inline-flex items-center gap-3 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-text-primary leading-none"
          >
            <span aria-hidden="true">
              <ArcanaLogo size={32} className="w-7 h-7 sm:w-8 sm:h-8" />
            </span>
            <ScrambleTitle text="Arcana" />
          </motion.h1>
          <p className="font-sans text-xs sm:text-sm text-text-secondary">
            My personal field archive of security notes, lab walkthroughs, and things I break and document along the way.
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
      <CodexExplorer articles={articles} />
    </div>
  );
}
