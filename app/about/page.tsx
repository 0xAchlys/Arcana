import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { KnowledgeBaseLayout } from "@/components/layout/KnowledgeBaseLayout";
import { ScrambleTitle } from "@/components/animation/ScrambleTitle";
import { getArticles } from "@/lib/articles";
import { ArrowRight, BookOpen, Compass, FileCode2, FileText, FlaskConical, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "About Arcana",
  description:
    "About Arcana: its purpose, classical arcanum inspiration, security taxonomy, and archival architecture.",
};

export default async function AboutPage() {
  const allArticles = await getArticles();
  const writeupCount = allArticles.filter((a) => a.kind === "writeup").length;
  const noteCount = allArticles.filter((a) => a.kind === "note").length;
  const researchCount = allArticles.filter((a) => a.kind === "research").length;

  return (
    <KnowledgeBaseLayout showProgress>
      <article className="space-y-12 arcana-prose">
        {/* Editorial Masthead */}
        <header className="space-y-4 border-b border-border pb-8">
          <div className="flex items-center gap-2 text-accent font-mono text-[11px] uppercase tracking-[0.22em]">
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            <span>§ Colophon &amp; Purpose</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-text-primary">
            <ScrambleTitle text="About Arcana" />
          </h1>

          <p className="font-serif italic text-lg sm:text-xl text-text-secondary leading-relaxed max-w-2xl">
            From the classical <span className="text-text-primary">arcanum</span>, a sanctuary for closely kept craft, hidden mechanics, and verified field knowledge.
          </p>
        </header>

        {/* Section 1: Purpose */}
        <section className="space-y-4">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-text-primary flex items-center gap-2.5">
            <Compass className="w-4 h-4 text-accent shrink-0" />
            <span>Why This Codex Exists</span>
          </h2>

          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            <strong className="text-text-primary font-medium">Arcana</strong> is a dedicated cybersecurity knowledge base and technical notebook. Rather than acting as a personal portfolio or social feed, its sole purpose is to preserve clear, reproducible documentation on how systems break, how persistence and privilege escalation work under the hood, and how defensive telemetry observes those behaviors.
          </p>

          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            Every entry is written to be practical under pressure: minimal fluff, explicit command syntax, verifiable lab steps, and clean cross-references organized by security domain.
          </p>
        </section>

        {/* Section 2: Taxonomy */}
        <section className="space-y-5">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-text-primary">
            How the Archive Is Structured
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <Link href="/writeups" className="arcana-pillar p-5 flex flex-col justify-between gap-4 group">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <FileCode2 className="w-4 h-4 text-accent" />
                  <span className="text-text-secondary">{writeupCount} entries</span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-text-primary group-hover:text-accent transition-colors">
                  I. Writeups
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Full attack-path walkthroughs, CTF challenges, Hack The Box machines, and lab teardowns from enumeration to root.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-mono text-accent">
                Browse Writeups <ArrowRight className="w-3 h-3" />
              </span>
            </Link>

            <Link href="/notes" className="arcana-pillar p-5 flex flex-col justify-between gap-4 group">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <FileText className="w-4 h-4 text-accent" />
                  <span className="text-text-secondary">{noteCount} entries</span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-text-primary group-hover:text-accent transition-colors">
                  II. Field Notes
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Focused technical references covering Linux internals, persistence vectors, Active Directory, Cloud IAM, and Red Team tradecraft.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-mono text-accent">
                Browse Notes <ArrowRight className="w-3 h-3" />
              </span>
            </Link>

            <Link href="/research" className="arcana-pillar p-5 flex flex-col justify-between gap-4 group">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <FlaskConical className="w-4 h-4 text-accent" />
                  <span className="text-text-secondary">{researchCount} entries</span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-text-primary group-hover:text-accent transition-colors">
                  III. Research
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Longer-form vulnerability studies, protocol experiments, threat modeling, and detection engineering analysis.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-mono text-accent">
                Browse Research <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          </div>
        </section>

        {/* Section 3: Principles & Architecture */}
        <section className="space-y-5">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-text-primary flex items-center gap-2.5">
            <Shield className="w-4 h-4 text-accent shrink-0" />
            <span>Principles &amp; Architecture</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="arcana-frame p-5 space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-wider text-accent">
                01 · Reproducibility Over Claims
              </div>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                Notes and walkthroughs document exact commands, file paths, and observed outputs so techniques can be verified in isolated lab environments.
              </p>
            </div>

            <div className="arcana-frame p-5 space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-wider text-accent">
                02 · Static Permanence
              </div>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                Authored as file-backed Markdoc/Markdown via Keystatic and compiled into a fast, zero-tracker static Next.js export with instant client-side search (`⌘K`).
              </p>
            </div>
          </div>
        </section>

        {/* Colophon */}
        <footer className="pt-6 border-t border-border flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-text-secondary">
          <span>
            Maintained by{" "}
            <a
              href="https://github.com/0xachlys"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-primary hover:text-accent underline underline-offset-4"
            >
              0xachlys
            </a>
          </span>
          <Link href="/" className="text-accent hover:underline inline-flex items-center gap-1">
            Return to Codex <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </footer>
      </article>
    </KnowledgeBaseLayout>
  );
}
