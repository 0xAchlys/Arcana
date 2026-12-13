import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export interface StayTunedProps {
  title?: string;
  sector?: string;
  category?: string;
  description?: string;
  returnUrl?: string;
  returnLabel?: string;
}

export function StayTuned({
  title,
  sector,
  category = "archive",
  description = "Entries for this section are currently being written and verified.",
  returnUrl = "/",
  returnLabel = "Return to Codex",
}: StayTunedProps) {
  const displayTitle = title || sector || "Coming Soon";

  return (
    <div className="border border-border bg-surface/40 rounded-md p-8 sm:p-12 text-center space-y-5">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-surface-2/60 text-[10px] font-mono uppercase tracking-[0.2em] text-text-secondary">
        <span className="text-accent">§</span>
        <span>In Progress · {category}</span>
      </div>

      <div className="space-y-2 max-w-md mx-auto">
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-text-primary">
          {displayTitle}
        </h2>
        <p className="font-sans text-sm text-text-secondary leading-relaxed">
          {description}
        </p>
      </div>

      <div className="pt-1">
        <Link
          href={returnUrl}
          className="inline-flex items-center gap-2 px-4 py-2 rounded border border-accent/40 bg-accent-subtle text-xs font-mono uppercase tracking-wider text-accent hover:bg-accent hover:text-white transition-all duration-150 active:scale-[0.97]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{returnLabel}</span>
        </Link>
      </div>
    </div>
  );
}
