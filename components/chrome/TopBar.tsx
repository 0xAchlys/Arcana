"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { GlassSurface } from "./GlassSurface";
import { TopbarSearch } from "./TopbarSearch";
import { ArcanaLogo } from "./ArcanaLogo";
import { Sun, Moon, Monitor } from "lucide-react";
import { useUI } from "@/providers";

export interface TopBarProps {
  githubUrl?: string;
  xUrl?: string;
  linkedinUrl?: string;
}

function GithubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function TopBar({ githubUrl = "https://github.com/0xachlys" }: TopBarProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { theme, resolvedTheme, cycleTheme } = useUI();
  const [scrolled, setScrolled] = useState(false);
  const [mastheadGone, setMastheadGone] = useState(false);
  const username = githubUrl.replace(/\/+$/, "").split("/").pop() || "0xachlys";

  useEffect(() => {
    const onScroll = () => setScrolled((window.scrollY || 0) > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // On "/", show the TopBar brand only once the page masthead scrolls out of view
  useEffect(() => {
    if (!isHome) return;

    const target = document.getElementById("codex-masthead-title");
    if (!target) {
      const onScrollCheck = () => setMastheadGone((window.scrollY || 0) > 72);
      onScrollCheck();
      window.addEventListener("scroll", onScrollCheck, { passive: true });
      return () => window.removeEventListener("scroll", onScrollCheck);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setMastheadGone(!entry.isIntersecting);
      },
      { rootMargin: "-56px 0px 0px 0px", threshold: 0 }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [isHome]);

  const showBrand = !isHome || mastheadGone;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 h-14 transition-shadow duration-300 ${
        scrolled ? "shadow-[0_6px_24px_rgba(0,0,0,0.28)]" : ""
      }`}
    >
      <GlassSurface
        className="w-full h-full rounded-none border-t-0 border-x-0 border-b"
        style={{ borderRadius: 0 }}
      >
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-8 flex items-center justify-between gap-4">
          {/* LEFT: Logo & Title (hands off smoothly from homepage masthead) */}
          <motion.div
            initial={false}
            animate={{
              opacity: showBrand ? 1 : 0,
              y: showBrand ? 0 : -6,
              scale: showBrand ? 1 : 0.96,
            }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            style={{ pointerEvents: showBrand ? "auto" : "none" }}
            className="shrink-0"
          >
            <Link
              href="/"
              aria-hidden={!showBrand}
              tabIndex={showBrand ? 0 : -1}
              className="flex items-center gap-2.5 font-serif font-semibold text-lg text-text-primary hover:text-accent tracking-[0.2em] uppercase transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded px-1 py-0.5 group active:scale-[0.98]"
            >
              <ArcanaLogo
                size={24}
                className="w-6 h-6 transition-transform duration-200 group-hover:scale-105"
              />
              <span>Arcana</span>
            </Link>
          </motion.div>

          {/* RIGHT: Search + GitHub Username + Theme */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <TopbarSearch />

            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub profile: ${username}`}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-border bg-surface/60 hover:bg-surface-2 hover:border-accent/40 text-xs font-mono text-text-secondary hover:text-text-primary transition-all duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
            >
              <GithubIcon className="w-3.5 h-3.5 text-accent" />
              <span className="hidden sm:inline">@{username}</span>
            </a>

            <button
              type="button"
              onClick={cycleTheme}
              aria-label={`Theme: ${theme} (currently ${resolvedTheme}). Click to switch.`}
              title={`Theme: ${theme.toUpperCase()}`}
              className="p-1.5 rounded border border-border bg-surface/60 text-text-secondary hover:text-text-primary hover:bg-surface-2 hover:border-accent/40 transition-all duration-150 active:scale-[0.95] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent flex items-center justify-center group cursor-pointer"
            >
              {theme === "dark" ? (
                <Moon className="w-3.5 h-3.5 text-accent transition-transform duration-200 group-hover:-rotate-12" />
              ) : theme === "light" ? (
                <Sun className="w-3.5 h-3.5 text-accent transition-transform duration-200 group-hover:rotate-45" />
              ) : (
                <Monitor className="w-3.5 h-3.5 text-accent transition-transform duration-200 group-hover:scale-110" />
              )}
            </button>
          </div>
        </div>
      </GlassSurface>
    </header>
  );
}
