"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { ArticleMeta } from "@/types";
import { ARTICLE_CATEGORY_OPTIONS, ArticleKind } from "@/lib/taxonomy";
import { ArrowRight, Calendar, Clock, LayoutGrid, List, Search, X } from "lucide-react";

interface CodexExplorerProps {
  articles: ArticleMeta[];
  onDomainChange?: (domain: string) => void;
}

const KIND_TABS: Array<{ key: "ALL" | ArticleKind; label: string }> = [
  { key: "ALL", label: "All" },
  { key: "note", label: "Notes" },
  { key: "writeup", label: "Writeups" },
  { key: "research", label: "Research" },
];

const SPRING_SNAPPY = { type: "spring" as const, stiffness: 460, damping: 34 };
const SPRING_CARD = { type: "spring" as const, stiffness: 360, damping: 30 };

function getDomainLabel(category: string): string {
  if (category === "htb" || category.startsWith("htb-") || category === "ctf") {
    return "CTF & HTB";
  }
  const found = ARTICLE_CATEGORY_OPTIONS.find((opt) => opt.value === category);
  return found ? found.label : category;
}

function getArticleHref(kind: ArticleKind, slug: string): string {
  if (kind === "writeup") return `/writeups/${slug}`;
  if (kind === "note") return `/notes/${slug}`;
  return `/research/${slug}`;
}

function getKindLabel(kind: ArticleKind): string {
  if (kind === "writeup") return "Writeup";
  if (kind === "note") return "Note";
  return "Research";
}

export function CodexExplorer({ articles, onDomainChange }: CodexExplorerProps) {
  const [selectedDomain, setSelectedDomain] = useState<string>("ALL");
  const [selectedKind, setSelectedKind] = useState<"ALL" | ArticleKind>("ALL");
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grouped" | "stream">("grouped");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("arcana_codex_view");
      if (saved === "grouped" || saved === "stream") {
        const raf = requestAnimationFrame(() => setViewMode(saved));
        return () => cancelAnimationFrame(raf);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleViewModeChange = (mode: "grouped" | "stream") => {
    setViewMode(mode);
    try {
      localStorage.setItem("arcana_codex_view", mode);
    } catch {
      // ignore storage errors
    }
  };

  const handleDomainSelect = (domain: string) => {
    setSelectedDomain(domain);
    onDomainChange?.(domain);
  };

  const kindScopedArticles = useMemo(
    () =>
      selectedKind === "ALL"
        ? articles
        : articles.filter((a) => a.kind === selectedKind),
    [articles, selectedKind]
  );

  const domainCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const article of kindScopedArticles) {
      const domain = getDomainLabel(article.category);
      map.set(domain, (map.get(domain) || 0) + 1);
    }
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [kindScopedArticles]);

  const handleKindSelect = (kind: "ALL" | ArticleKind) => {
    setSelectedKind(kind);
    if (selectedDomain !== "ALL") {
      const nextArticles = kind === "ALL" ? articles : articles.filter((a) => a.kind === kind);
      const stillExists = nextArticles.some((a) => getDomainLabel(a.category) === selectedDomain);
      if (!stillExists) {
        handleDomainSelect("ALL");
      }
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return kindScopedArticles.filter((article) => {
      if (selectedDomain !== "ALL" && getDomainLabel(article.category) !== selectedDomain) {
        return false;
      }
      if (q) {
        const haystack = [
          article.title,
          article.description,
          article.category,
          getDomainLabel(article.category),
          ...(article.tags || []),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [kindScopedArticles, selectedDomain, query]);

  const groupedByDomain = useMemo(() => {
    const groups = new Map<string, ArticleMeta[]>();
    for (const article of filtered) {
      const domain = getDomainLabel(article.category);
      const list = groups.get(domain) || [];
      list.push(article);
      groups.set(domain, list);
    }
    return Array.from(groups.entries()).sort((a, b) => b[1].length - a[1].length);
  }, [filtered]);

  return (
    <LayoutGroup id="codex-explorer">
      <section aria-label="Codex Archive Explorer" className="space-y-6">
        {/* Row 1: Morphing Type Tabs + Search & View Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-3">
          <div className="relative flex items-center gap-5">
            {KIND_TABS.map(({ key, label }) => {
              const active = selectedKind === key;
              return (
                <motion.button
                  key={key}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => handleKindSelect(key)}
                  className={`relative pb-1.5 text-xs font-mono uppercase tracking-[0.14em] transition-colors duration-200 cursor-pointer ${
                    active
                      ? "text-text-primary font-semibold"
                      : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {label}
                  {active && (
                    <motion.span
                      layoutId="codex-kind-underline"
                      transition={SPRING_SNAPPY}
                      aria-hidden="true"
                      className="absolute -bottom-[1px] left-0 right-0 h-[1.5px] bg-accent rounded-full pointer-events-none"
                    />
                  )}
                </motion.button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-56">
              <Search className="w-3.5 h-3.5 text-text-secondary absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter entries..."
                aria-label="Filter codex entries"
                className="w-full pl-8 pr-7 py-1.5 rounded bg-surface/70 border border-border text-xs font-mono text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:border-accent/60 transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear filter"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="relative flex items-center border border-border rounded bg-surface/70 p-0.5 shrink-0">
              {(
                [
                  { mode: "grouped" as const, title: "Catalog Grid", Icon: LayoutGrid },
                  { mode: "stream" as const, title: "Index List", Icon: List },
                ] as const
              ).map(({ mode, title, Icon }) => {
                const active = viewMode === mode;
                return (
                  <motion.button
                    key={mode}
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => handleViewModeChange(mode)}
                    title={title}
                    aria-label={title}
                    className={`relative p-1.5 rounded transition-colors duration-150 cursor-pointer ${
                      active ? "text-accent" : "text-text-secondary hover:text-text-primary"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="codex-view-pill"
                        transition={SPRING_SNAPPY}
                        aria-hidden="true"
                        className="absolute inset-0 rounded bg-surface-2"
                      />
                    )}
                    <Icon className="relative z-10 w-3.5 h-3.5" />
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Row 2: Scoped Domain Tag Strip with Morphing Active Pill */}
        {domainCounts.length > 1 && (
          <motion.div
            key={`domains-${selectedKind}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SPRING_SNAPPY}
            className="flex flex-nowrap sm:flex-wrap items-center gap-2 overflow-x-auto sm:overflow-visible -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 sm:pb-0 no-scrollbar"
          >
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => handleDomainSelect("ALL")}
              className={`relative px-2.5 py-1 rounded-md text-[11px] font-mono border whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                selectedDomain === "ALL"
                  ? "text-accent border-accent/40 font-semibold"
                  : "bg-surface/40 border-border text-text-secondary hover:text-text-primary hover:border-border-focus"
              }`}
            >
              {selectedDomain === "ALL" && (
                <motion.span
                  layoutId="codex-domain-pill"
                  transition={SPRING_SNAPPY}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-md bg-accent-subtle"
                />
              )}
              <span className="relative z-10">
                All <span className="opacity-70 ml-1">{kindScopedArticles.length}</span>
              </span>
            </motion.button>

            {domainCounts.map(([domain, count]) => {
              const active = selectedDomain === domain;
              return (
                <motion.button
                  key={domain}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => handleDomainSelect(active ? "ALL" : domain)}
                  className={`relative px-2.5 py-1 rounded-md text-[11px] font-mono border whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer inline-flex items-center gap-1.5 ${
                    active
                      ? "text-accent border-accent/40 font-semibold"
                      : "bg-surface/40 border-border text-text-secondary hover:text-text-primary hover:border-border-focus"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="codex-domain-pill"
                      transition={SPRING_SNAPPY}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-md bg-accent-subtle"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{domain}</span>
                    <span className={active ? "text-accent" : "text-text-secondary/60"}>{count}</span>
                  </span>
                </motion.button>
              );
            })}
          </motion.div>
        )}

        {/* Results with FLIP Layout Reflow */}
        <AnimatePresence mode="wait" initial={false}>
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={SPRING_CARD}
              className="py-16 text-center space-y-2 border border-border/60 rounded-md bg-surface/30"
            >
              <p className="font-serif text-2xl text-text-primary">No matching codex entries</p>
              <p className="text-xs font-mono text-text-secondary">
                Try clearing the search query or switching entry type.
              </p>
            </motion.div>
          ) : viewMode === "grouped" ? (
            <motion.div
              key="grouped-view"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={SPRING_CARD}
              className="space-y-12 pt-2"
            >
              <AnimatePresence mode="popLayout">
                {groupedByDomain.map(([domain, items]) => (
                  <motion.div
                    key={domain}
                    layout="position"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={SPRING_CARD}
                    className="space-y-5"
                  >
                    <div className="flex items-baseline justify-between">
                      <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-text-primary flex items-center gap-2.5">
                        <span className="text-accent text-sm font-mono">§</span>
                        <span>{domain}</span>
                      </h2>
                      <span className="font-mono text-[11px] text-text-secondary">
                        {items.length} {items.length === 1 ? "entry" : "entries"}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <AnimatePresence mode="popLayout">
                        {items.map((article, idx) => (
                          <motion.div
                            key={`${article.kind}-${article.slug}`}
                            layout="position"
                            initial={{ opacity: 0, scale: 0.96, y: 8 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.96 }}
                            transition={{
                              ...SPRING_CARD,
                              delay: Math.min(idx * 0.02, 0.14),
                            }}
                          >
                            <Link
                              href={getArticleHref(article.kind, article.slug)}
                              className="group arcana-card-hover h-full border border-border bg-surface/40 hover:bg-surface hover:border-accent/45 rounded-md p-6 flex flex-col justify-between gap-5"
                            >
                              <div className="space-y-3">
                                <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-text-secondary">
                                  <span className="font-serif italic text-base text-text-secondary/50 group-hover:text-accent transition-colors">
                                    {String(idx + 1).padStart(2, "0")}
                                  </span>
                                  <div className="flex items-center gap-2.5">
                                    <span className="uppercase tracking-wider text-[10px] text-accent">
                                      {getKindLabel(article.kind)}
                                    </span>
                                    {article.readingTime && (
                                      <span className="inline-flex items-center gap-1 text-text-secondary/80">
                                        <Clock className="w-3 h-3" />
                                        {article.readingTime} min
                                      </span>
                                    )}
                                  </div>
                                </div>

                                <h3 className="font-serif text-2xl font-semibold text-text-primary group-hover:text-accent transition-colors leading-snug">
                                  {article.title}
                                </h3>

                                {article.description && (
                                  <p className="font-sans text-xs sm:text-sm text-text-secondary leading-relaxed line-clamp-2">
                                    {article.description}
                                  </p>
                                )}
                              </div>

                              <div className="flex items-center justify-between pt-3 border-t border-border/50 text-[11px] font-mono text-text-secondary/80 group-hover:text-accent transition-colors">
                                <span className="truncate">
                                  {article.tags && article.tags.length > 0
                                    ? article.tags.slice(0, 3).join(" · ")
                                    : article.category}
                                </span>
                                <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                              </div>
                            </Link>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="stream-view"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={SPRING_CARD}
              className="divide-y divide-border/70 border-y border-border/70"
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((article, idx) => (
                  <motion.div
                    key={`${article.kind}-${article.slug}`}
                    layout="position"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{
                      ...SPRING_CARD,
                      delay: Math.min(idx * 0.015, 0.12),
                    }}
                  >
                    <Link
                      href={getArticleHref(article.kind, article.slug)}
                      className="group py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-surface/40 px-3 -mx-3 rounded transition-colors duration-150"
                    >
                      <div className="flex items-baseline gap-4 min-w-0">
                        <span className="font-serif italic text-lg text-text-secondary/50 group-hover:text-accent transition-colors shrink-0">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <div className="space-y-1 min-w-0">
                          <h3 className="font-serif text-xl sm:text-2xl font-semibold text-text-primary group-hover:text-accent transition-colors">
                            {article.title}
                          </h3>
                          {article.description && (
                            <p className="font-sans text-xs sm:text-sm text-text-secondary line-clamp-1">
                              {article.description}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0 text-[11px] font-mono text-text-secondary pl-8 sm:pl-0">
                        <span className="uppercase tracking-wider text-accent">
                          {getKindLabel(article.kind)}
                        </span>
                        <span>·</span>
                        <span>{getDomainLabel(article.category)}</span>
                        {article.date && (
                          <>
                            <span>·</span>
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {article.date}
                            </span>
                          </>
                        )}
                        <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:text-accent transition-transform duration-200 group-hover:translate-x-1" />
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </LayoutGroup>
  );
}
