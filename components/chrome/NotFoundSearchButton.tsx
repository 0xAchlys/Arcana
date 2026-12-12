"use client";

import React from "react";
import { Search } from "lucide-react";
import { useUI } from "@/providers";

export function NotFoundSearchButton() {
  const { openCommandPalette } = useUI();

  return (
    <button
      type="button"
      onClick={openCommandPalette}
      className="inline-flex items-center gap-2 px-4 py-2 rounded border border-border bg-surface/60 hover:bg-surface-2 hover:border-accent/40 text-xs font-mono uppercase tracking-wider text-text-secondary hover:text-text-primary transition-all duration-150 active:scale-[0.97] cursor-pointer"
    >
      <Search className="w-3.5 h-3.5 text-accent" />
      <span>Search Codex</span>
      <kbd className="text-[10px] text-text-secondary/70">⌘K</kbd>
    </button>
  );
}
