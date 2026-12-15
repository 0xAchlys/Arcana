import React from "react";
import Link from "next/link";
import { KnowledgeBaseLayout } from "@/components/layout/KnowledgeBaseLayout";
import { ScrambleTitle } from "@/components/animation/ScrambleTitle";
import { NotFoundSearchButton } from "@/components/chrome/NotFoundSearchButton";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <KnowledgeBaseLayout>
      <div className="py-16 sm:py-24 max-w-xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-surface/60 text-[10px] font-mono uppercase tracking-[0.22em] text-text-secondary">
            <span className="text-accent">§</span>
            <span>Folio Missing · 404</span>
          </div>

          <h1 className="font-serif text-7xl sm:text-8xl font-semibold tracking-tight text-text-primary leading-none">
            <ScrambleTitle text="404" />
          </h1>

          <p className="font-serif italic text-xl sm:text-2xl text-accent">
            This folio could not be found.
          </p>

          <p className="font-sans text-sm text-text-secondary leading-relaxed max-w-md mx-auto">
            The requested entry is not in the codex. It may have been moved, renamed, or removed.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded border border-accent/40 bg-accent-subtle text-xs font-mono uppercase tracking-wider text-accent hover:bg-accent hover:text-white transition-all duration-150 active:scale-[0.97]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Codex</span>
          </Link>

          <NotFoundSearchButton />
        </div>
      </div>
    </KnowledgeBaseLayout>
  );
}
