"use client";

import React from "react";
import Link from "next/link";

export interface FooterProps {
  githubUrl?: string;
}

export function Footer({
  githubUrl = "https://github.com/0xachlys",
}: FooterProps) {
  return (
    <footer className="border-t border-border bg-surface/40 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icon.svg" alt="Arcana Sigil" width={20} height={20} className="w-5 h-5" />
            <span className="font-serif font-semibold tracking-[0.2em] uppercase text-sm text-text-primary">
              Arcana
            </span>
          </div>
          <p className="text-xs font-sans text-text-secondary max-w-md">
            Security codex: offensive research, lab writeups, and technical field notes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-text-secondary">
          <Link href="/writeups" className="hover:text-accent transition-colors">
            Writeups
          </Link>
          <Link href="/notes" className="hover:text-accent transition-colors">
            Notes
          </Link>
          <Link href="/research" className="hover:text-accent transition-colors">
            Research
          </Link>
          <Link href="/about" className="hover:text-accent transition-colors">
            About
          </Link>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
