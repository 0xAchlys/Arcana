"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import type { ArticleMeta } from "@/types";
import {
  ArchiveViewMode,
  readArchiveViewMode,
  saveArchiveViewMode,
  ViewModeSwitcher,
} from "@/components/ui/ViewModeSwitcher";

interface HtbWriteupListProps {
  items: ArticleMeta[];
}

const SPRING_CARD = { type: "spring" as const, stiffness: 360, damping: 30 };

export function HtbWriteupList({ items }: HtbWriteupListProps) {
  const [viewMode, setViewMode] = useState<ArchiveViewMode>("grid");

  useEffect(() => {
    setViewMode(readArchiveViewMode());
  }, []);

  const handleViewModeChange = (mode: ArchiveViewMode) => {
    setViewMode(mode);
    saveArchiveViewMode(mode);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-text-secondary">
          <span className="text-accent">§</span> Published Machines
        </div>
        <ViewModeSwitcher value={viewMode} onChange={handleViewModeChange} />
      </div>

      <AnimatePresence mode="wait">
        {viewMode === "grid" ? (
          <motion.div
            key="htb-grid"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={SPRING_CARD}
            className="grid grid-cols-1 gap-4 md:grid-cols-2"
          >
            {items.map((item, idx) => (
              <motion.div
                key={item.slug}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...SPRING_CARD, delay: Math.min(idx * 0.02, 0.14) }}
              >
                <Link
                  href={`/writeups/${item.slug}`}
                  className="group arcana-card-hover flex h-full flex-col justify-between gap-4 rounded-md border border-border bg-surface/40 p-6 hover:border-accent/45 hover:bg-surface"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-text-secondary">
                      <span className="font-serif italic text-base text-text-secondary/50 group-hover:text-accent">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-accent">
                          {item.htbDifficulty || item.category}
                        </span>
                        {item.date && (
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {item.date}
                          </span>
                        )}
                        {item.readingTime && (
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {item.readingTime} min
                          </span>
                        )}
                      </div>
                    </div>
                    <h2 className="font-serif text-2xl font-semibold leading-snug text-text-primary transition-colors group-hover:text-accent">
                      {item.title}
                    </h2>
                    {item.description && (
                      <p className="line-clamp-2 font-sans text-xs leading-relaxed text-text-secondary sm:text-sm">
                        {item.description}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center justify-between border-t border-border/50 pt-3 text-[11px] font-mono text-text-secondary/80 group-hover:text-accent">
                    <span className="truncate">
                      {item.tags?.slice(0, 3).join(" · ") || item.category}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="htb-stream"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={SPRING_CARD}
            className="divide-y divide-border/70 border-y border-border/70"
          >
            {items.map((item, idx) => (
              <motion.div
                key={item.slug}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...SPRING_CARD, delay: Math.min(idx * 0.015, 0.12) }}
              >
                <Link
                  href={`/writeups/${item.slug}`}
                  className="group -mx-3 flex flex-col justify-between gap-3 rounded px-3 py-5 transition-colors duration-150 hover:bg-surface/40 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-accent">
                      <span>{String(idx + 1).padStart(2, "0")}</span>
                      <span>{item.htbDifficulty || item.category}</span>
                    </div>
                    <h2 className="font-serif text-xl font-semibold text-text-primary group-hover:text-accent sm:text-2xl">
                      {item.title}
                    </h2>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] font-mono text-text-secondary">
                    {item.readingTime && <span>{item.readingTime} min</span>}
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
