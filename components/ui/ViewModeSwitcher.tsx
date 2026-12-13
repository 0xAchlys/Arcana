"use client";

import { motion } from "motion/react";
import { LayoutGrid, List } from "lucide-react";

export type ArchiveViewMode = "grid" | "stream";

export const ARCHIVE_VIEW_STORAGE_KEY = "arcana_codex_view";

interface ViewModeSwitcherProps {
  value: ArchiveViewMode;
  onChange: (mode: ArchiveViewMode) => void;
}

const SPRING_SNAPPY = { type: "spring" as const, stiffness: 460, damping: 34 };

export function ViewModeSwitcher({ value, onChange }: ViewModeSwitcherProps) {
  return (
    <div className="relative flex shrink-0 items-center rounded border border-border bg-surface/70 p-0.5">
      {(
        [
          { mode: "grid" as const, title: "Catalog Grid", Icon: LayoutGrid },
          { mode: "stream" as const, title: "Index List", Icon: List },
        ] as const
      ).map(({ mode, title, Icon }) => {
        const active = value === mode;
        return (
          <motion.button
            key={mode}
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={() => onChange(mode)}
            title={title}
            aria-label={title}
            aria-pressed={active}
            className={`relative cursor-pointer rounded p-1.5 transition-colors duration-150 ${
              active ? "text-accent" : "text-text-secondary hover:text-text-primary"
            }`}
          >
            {active && (
              <motion.span
                layoutId="archive-view-pill"
                transition={SPRING_SNAPPY}
                aria-hidden="true"
                className="absolute inset-0 rounded bg-surface-2"
              />
            )}
            <Icon className="relative z-10 h-3.5 w-3.5" />
          </motion.button>
        );
      })}
    </div>
  );
}

export function readArchiveViewMode(): ArchiveViewMode {
  if (typeof window === "undefined") return "grid";
  try {
    const saved = window.localStorage.getItem(ARCHIVE_VIEW_STORAGE_KEY);
    return saved === "stream" ? "stream" : "grid";
  } catch {
    return "grid";
  }
}

export function saveArchiveViewMode(mode: ArchiveViewMode) {
  try {
    window.localStorage.setItem(ARCHIVE_VIEW_STORAGE_KEY, mode);
  } catch {
    // Storage can be unavailable in private or restricted contexts.
  }
}
