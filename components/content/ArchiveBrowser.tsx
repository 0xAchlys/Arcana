"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArticleMeta } from "@/types";
import { ARTICLE_CATEGORY_OPTIONS } from "@/lib/taxonomy";
import { ArrowRight, Calendar, Clock, Search, X } from "lucide-react";

interface ArchiveBrowserProps {
  articles: ArticleMeta[];
  basePath: "/writeups" | "/notes" | "/research";
  fallbackTag: string;
}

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
    <div className="space-y-8">
      {/* Sleek Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {categories.length > 1 ? (
          <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedCategory("ALL")}
                className={`px-2.5 py-1 rounded-full text-xs font-mono border transition-all duration-150 active:scale-[0.97] cursor-pointer ${
                  selectedCategory === "ALL"
                    ? "bg-accent-subtle text-accent border-accent/40 font-semibold"
                    : "bg-surface/50 border-border text-text-secondary hover:text-text-primary"
                }`}
              >
                All ({articles.length})
              </button>

              {categories.map(([cat, count]) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(active ? "ALL" : cat)}
                    className={`px-2.5 py-1 rounded-full text-xs font-mono border transition-all duration-150 active:scale-[0.97] cursor-pointer ${
                      active
                        ? "bg-accent-subtle text-accent border-accent/40 font-semibold"
                        : "bg-surface/50 border-border text-text-secondary hover:text-text-primary"
                    }`}
                  >
                    {getCategoryLabel(cat)} ({count})
                  </button>
                );
              })}
          </div>
        ) : (
          <div className="text-xs font-mono text-text-secondary">
            Showing {filtered.length} of {articles.length} {articles.length === 1 ? "entry" : "entries"}
          </div>
        )}

        <div className="relative w-full sm:w-60 shrink-0">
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
      </div>

      {/* Hairline Catalog Grid */}
      <div key={selectedCategory} className="animate-tab-panel">
        {filtered.length === 0 ? (
          <div className="py-16 text-center space-y-1.5 border border-border/60 rounded-md bg-surface/30">
            <p className="font-serif text-2xl text-text-primary">No matching entries</p>
            <p className="text-xs font-mono text-text-secondary">
              Try clearing the filter or choosing another domain.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((item, idx) => {
              const isLead = idx === 0 && filtered.length >= 3;
              return (
                <Link
                  key={item.slug}
                  href={`${basePath}/${item.slug}`}
                  style={{ animationDelay: `${Math.min(idx * 35, 245)}ms` }}
                  className={`group arcana-card-hover animate-card-in border border-border bg-surface/40 hover:bg-surface hover:border-accent/45 rounded-md p-6 flex flex-col justify-between gap-5 ${
                    isLead ? "md:col-span-2" : ""
                  }`}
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
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
