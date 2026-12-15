"use client";

import { useSyncExternalStore } from "react";
import { motion } from "motion/react";
import { LayoutGrid, List } from "lucide-react";

export type ArchiveViewMode = "grid" | "stream";

const ARCHIVE_VIEW_STORAGE_KEY = "arcana_codex_view";
const ARCHIVE_VIEW_CHANGE_EVENT = "arcana:archive-view-change";

let fallbackViewMode: ArchiveViewMode = "grid";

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

function subscribeToArchiveViewMode(onChange: () => void) {
  if (typeof window === "undefined") return () => {};

  window.addEventListener("storage", onChange);
  window.addEventListener(ARCHIVE_VIEW_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(ARCHIVE_VIEW_CHANGE_EVENT, onChange);
  };
}

function readArchiveViewMode(): ArchiveViewMode {
  if (typeof window === "undefined") return "grid";
  try {
    const saved = window.localStorage.getItem(ARCHIVE_VIEW_STORAGE_KEY);
    fallbackViewMode = saved === "stream" ? "stream" : "grid";
  } catch {
    return fallbackViewMode;
  }
  return fallbackViewMode;
}

function saveArchiveViewMode(mode: ArchiveViewMode) {
  fallbackViewMode = mode;
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(ARCHIVE_VIEW_STORAGE_KEY, mode);
  } catch {
    // Storage can be unavailable in private or restricted contexts.
  }
  window.dispatchEvent(new Event(ARCHIVE_VIEW_CHANGE_EVENT));
}

export function useArchiveViewMode() {
  const viewMode = useSyncExternalStore(
    subscribeToArchiveViewMode,
    readArchiveViewMode,
    () => "grid" as const
  );
  return [viewMode, saveArchiveViewMode] as const;
}
