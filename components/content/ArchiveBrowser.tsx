"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { ArticleMeta } from "@/types";
import { ARTICLE_CATEGORY_OPTIONS } from "@/lib/taxonomy";
import { ArrowRight, Calendar, Clock, Search, X } from "lucide-react";
import {
  ArchiveViewMode,
  readArchiveViewMode,
  saveArchiveViewMode,
  ViewModeSwitcher,
} from "@/components/ui/ViewModeSwitcher";

interface ArchiveBrowserProps {
  articles: ArticleMeta[];
  basePath: "/writeups" | "/notes" | "/research";
  fallbackTag: string;
}

const SPRING_SNAPPY = { type: "spring" as const, stiffness: 460, damping: 34 };
const SPRING_CARD = { type: "spring" as const, stiffness: 360, damping: 30 };

function getCategoryLabel(category: string): string {
  const found = ARTICLE_CATEGORY_OPTIONS.find((opt) => opt.value === category);
  return found ? found.label : category;
}

export function ArchiveBrowser({
  articles,
  basePath,
  fallbackTag,
}: ArchiveBrowserProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState<ArchiveViewMode>("grid");

  useEffect(() => {
    setViewMode(readArchiveViewMode());
  }, []);

  const handleViewModeChange = (mode: ArchiveViewMode) => {
    setViewMode(mode);
    saveArchiveViewMode(mode);
  };

  const categories = useMemo(() => {
    const map = new Map<string, number>();
    for (const a of articles) {
      map.set(a.category, (map.get(a.category) || 0) + 1);
    }
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [articles]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((item) => {
      if (selectedCategory !== "ALL" && item.category !== selectedCategory) {
        return false;
      }
      if (q) {
        const haystack = [
          item.title,
          item.description,
          item.category,
          getCategoryLabel(item.category),
          ...(item.tags || []),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [articles, selectedCategory, query]);

  return (
    <LayoutGroup id={`archive-${basePath}`}>
      <div className="space-y-8">
        {/* Sleek Filter Bar with Morphing Category Pill */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {categories.length > 1 ? (
            <div className="flex flex-nowrap sm:flex-wrap gap-1.5 overflow-x-auto sm:overflow-visible -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 sm:pb-0 no-scrollbar">
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => setSelectedCategory("ALL")}
                className={`relative px-2.5 py-1 rounded-full text-xs font-mono border whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  selectedCategory === "ALL"
                    ? "text-accent border-accent/40 font-semibold"
                    : "bg-surface/50 border-border text-text-secondary hover:text-text-primary"
                }`}
              >
                {selectedCategory === "ALL" && (
                  <motion.span
                    layoutId={`archive-pill-${basePath}`}
                    transition={SPRING_SNAPPY}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-accent-subtle"
                  />
                )}
                <span className="relative z-10">All ({articles.length})</span>
              </motion.button>

              {categories.map(([cat, count]) => {
                const active = selectedCategory === cat;
                return (
                  <motion.button
                    key={cat}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setSelectedCategory(active ? "ALL" : cat)}
                    className={`relative px-2.5 py-1 rounded-full text-xs font-mono border whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                      active
                        ? "text-accent border-accent/40 font-semibold"
                        : "bg-surface/50 border-border text-text-secondary hover:text-text-primary"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={`archive-pill-${basePath}`}
                        transition={SPRING_SNAPPY}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-accent-subtle"
                      />
                    )}
                    <span className="relative z-10">
                      {getCategoryLabel(cat)} ({count})
                    </span>
                  </motion.button>
                );
              })}
            </div>
          ) : (
            <div className="text-xs font-mono text-text-secondary">
              Showing {filtered.length} of {articles.length} {articles.length === 1 ? "entry" : "entries"}
            </div>
          )}

          <div className="flex w-full items-center gap-2 sm:w-[280px] shrink-0">
            <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-text-secondary absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter entries..."
              aria-label="Filter entries"
              className="w-full pl-8 pr-7 py-1.5 rounded bg-surface/70 border border-border text-xs font-mono text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:border-accent/60 transition-colors"
            />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear filter"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <ViewModeSwitcher value={viewMode} onChange={handleViewModeChange} />
          </div>
        </div>

        {/* Hairline Catalog Grid with FLIP Reflow */}
        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SPRING_CARD}
            className="py-16 text-center space-y-1.5 border border-border/60 rounded-md bg-surface/30"
          >
            <p className="font-serif text-2xl text-text-primary">No matching entries</p>
            <p className="text-xs font-mono text-text-secondary">
              Try clearing the filter or choosing another domain.
            </p>
          </motion.div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((item, idx) => {
                const isLead = idx === 0 && filtered.length >= 3;
                return (
                  <motion.div
                    key={item.slug}
                    layout="position"
                    initial={{ opacity: 0, scale: 0.96, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      ...SPRING_CARD,
                      delay: Math.min(idx * 0.02, 0.14),
                    }}
                    className={isLead ? "md:col-span-2" : ""}
                  >
                    <Link
                      href={`${basePath}/${item.slug}`}
                      className="group arcana-card-hover h-full border border-border bg-surface/40 hover:bg-surface hover:border-accent/45 rounded-md p-6 flex flex-col justify-between gap-5"
                    >
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-text-secondary">
                          <div className="flex items-center gap-3">
                            <span className="font-serif italic text-base text-text-secondary/50 group-hover:text-accent transition-colors">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span className="text-[10px] uppercase tracking-wider text-accent font-semibold">
                              {getCategoryLabel(item.category)}
                            </span>
                          </div>

                          <div className="flex items-center gap-3">
                            {item.date && (
                              <span className="inline-flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                <span>{item.date}</span>
                              </span>
                            )}
                            {item.readingTime && (
                              <span className="inline-flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                <span>{item.readingTime} min</span>
                              </span>
                            )}
                          </div>
                        </div>

                        <h2 className="font-serif text-2xl font-semibold text-text-primary group-hover:text-accent transition-colors leading-snug">
                          {item.title}
                        </h2>

                        <p className="font-sans text-xs sm:text-sm text-text-secondary leading-relaxed line-clamp-2">
                          {item.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-border/50 text-[11px] font-mono text-text-secondary/80 group-hover:text-accent transition-colors">
                        <span className="truncate">
                          {item.tags && item.tags.length > 0
                            ? item.tags.slice(0, 3).join(" · ")
                            : fallbackTag}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SPRING_CARD}
            className="divide-y divide-border/70 border-y border-border/70"
          >
            {filtered.map((item, idx) => (
              <motion.div
                key={item.slug}
                layout="position"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ ...SPRING_CARD, delay: Math.min(idx * 0.015, 0.12) }}
              >
                <Link
                  href={`${basePath}/${item.slug}`}
                  className="group -mx-3 flex flex-col justify-between gap-3 rounded px-3 py-5 transition-colors duration-150 hover:bg-surface/40 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-accent">
                      <span>{String(idx + 1).padStart(2, "0")}</span>
                      <span>{getCategoryLabel(item.category)}</span>
                    </div>
                    <h2 className="font-serif text-xl font-semibold text-text-primary transition-colors group-hover:text-accent sm:text-2xl">
                      {item.title}
                    </h2>
                  </div>
                  <div className="flex items-center gap-3 font-mono text-[11px] text-text-secondary">
                    {item.readingTime && <span>{item.readingTime} min</span>}
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </LayoutGroup>
  );
}
