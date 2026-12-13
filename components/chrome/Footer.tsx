"use client";

import React from "react";
import Link from "next/link";
import { ArcanaLogo } from "./ArcanaLogo";

export interface FooterProps {
  githubUrl?: string;
}

export function Footer({
  githubUrl = "https://github.com/0xAchlys/Arcana",
}: FooterProps) {
  return (
    <footer className="mt-auto border-t border-border bg-surface/40">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
        <div className="flex flex-col gap-7 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <ArcanaLogo size={20} className="h-5 w-5" />
              <span className="font-serif text-sm font-semibold uppercase tracking-[0.2em] text-text-primary">
                Arcana
              </span>
            </div>
            <p className="max-w-md font-sans text-xs leading-relaxed text-text-secondary">
              My personal field archive of security notes, lab walkthroughs, and things I break and document along the way.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="min-w-52">
            <p className="mb-3 font-mono text-[10px] uppercase text-text-secondary/70">
              Site index
            </p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs font-mono text-text-secondary sm:grid-cols-4 sm:gap-x-5">
              <Link href="/writeups" className="transition-colors hover:text-accent">
                Writeups
              </Link>
              <Link href="/notes" className="transition-colors hover:text-accent">
                Notes
              </Link>
              <Link href="/research" className="transition-colors hover:text-accent">
                Research
              </Link>
              <Link href="/about" className="transition-colors hover:text-accent">
                About
              </Link>
            </div>
          </nav>
        </div>

        <div className="mt-7 flex items-center justify-between border-t border-border/60 pt-4 text-[10px] font-mono uppercase text-text-secondary/70">
          <span>Arcana Archive</span>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
