import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { KnowledgeBaseLayout } from "@/components/layout/KnowledgeBaseLayout";
import { getArticles } from "@/lib/articles";
import { StayTuned } from "@/components/content/StayTuned";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";

const VALID_DIFFICULTIES = ["low", "medium", "hard", "insane"] as const;
type Difficulty = (typeof VALID_DIFFICULTIES)[number];

interface DifficultyPageProps {
  params: Promise<{ difficulty: string }>;
}

const TIER_META: Record<Difficulty, { title: string; numeral: string; description: string }> = {
  low: {
    title: "Low Difficulty",
    numeral: "I",
    description:
      "Reconnaissance fundamentals, common CVE exploitation, default configurations, and foundational privilege escalation.",
  },
  medium: {
    title: "Medium Difficulty",
    numeral: "II",
    description:
      "Multi-step attack paths, web application vulnerabilities, network pivoting, and Active Directory initial footholds.",
  },
  hard: {
    title: "Hard Difficulty",
    numeral: "III",
    description:
      "Chained exploits, source code review, binary reverse engineering, and domain privilege escalation.",
  },
  insane: {
    title: "Insane Difficulty",
    numeral: "IV",
    description:
      "Complex cryptography, advanced exploitation techniques, and multi-forest Active Directory environments.",
  },
};

export const dynamicParams = false;

export async function generateStaticParams() {
  return VALID_DIFFICULTIES.map((difficulty) => ({ difficulty }));
}

export async function generateMetadata({ params }: DifficultyPageProps): Promise<Metadata> {
  const { difficulty } = await params;
  if (!VALID_DIFFICULTIES.includes(difficulty as Difficulty)) {
    return { title: "Not Found" };
  }

  const meta = TIER_META[difficulty as Difficulty];
  return {
    title: `HTB ${meta.title}`,
    description: meta.description,
  };
}

export default async function HTBDifficultyPage({ params }: DifficultyPageProps) {
  const { difficulty } = await params;

  if (!VALID_DIFFICULTIES.includes(difficulty as Difficulty)) {
    notFound();
  }

  const tier = TIER_META[difficulty as Difficulty];
  const allWriteups = await getArticles("writeup");
  const matchingWriteups = allWriteups.filter((w) => {
    const isHtb =
      Boolean(w.htbDifficulty) ||
      w.category === "htb" ||
      w.category?.startsWith("htb-") ||
      w.tags?.some((t) => t.toLowerCase() === "htb");

    if (!isHtb) return false;

    return (
      w.htbDifficulty === difficulty ||
      w.category === `htb-${difficulty}` ||
      w.tags?.some(
        (t) =>
          t.toLowerCase() === difficulty ||
          (difficulty === "low" && t.toLowerCase() === "easy")
      )
    );
  });

  return (
    <KnowledgeBaseLayout>
      <div className="space-y-10">
        {/* Editorial Header */}
        <header className="space-y-4 border-b border-border pb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-text-secondary">
            <div className="flex items-center gap-1.5">
              <Link href="/writeups" className="hover:text-accent inline-flex items-center gap-1 transition-colors">
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>writeups</span>
              </Link>
              <span>/</span>
              <Link href="/writeups/htb" className="hover:text-accent transition-colors">
                htb
              </Link>
              <span>/</span>
              <span className="text-text-primary font-semibold">{difficulty}</span>
            </div>

            <span>
              {matchingWriteups.length} {matchingWriteups.length === 1 ? "machine" : "machines"}
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-text-primary">
            <span className="text-accent italic mr-2">{tier.numeral}.</span>
            {tier.title}
          </h1>

          <p className="font-sans text-sm sm:text-base text-text-secondary leading-relaxed max-w-2xl">
            {tier.description}
          </p>

          {/* Tier Switcher */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {VALID_DIFFICULTIES.map((d) => {
              const isCurrent = d === difficulty;
              return (
                <Link
                  key={d}
                  href={`/writeups/htb/${d}`}
                  className={`px-3 py-1 rounded-md text-xs font-mono uppercase tracking-wider border transition-all duration-150 ${
                    isCurrent
                      ? "bg-accent-subtle text-accent border-accent/40 font-semibold"
                      : "bg-surface/40 border-border text-text-secondary hover:text-text-primary hover:border-border-focus"
                  }`}
                >
                  {d}
                </Link>
              );
            })}
          </div>
        </header>

        {/* Machine Writeups */}
        {matchingWriteups.length === 0 ? (
          <StayTuned
            title={`HTB ${tier.title}`}
            category={`htb-${difficulty}`}
            description={`No published walkthroughs yet in the ${tier.title} tier.`}
            returnUrl="/writeups/htb"
            returnLabel="Back to HTB Tiers"
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {matchingWriteups.map((machine, idx) => (
              <Link
                key={machine.slug}
                href={`/writeups/${machine.slug}`}
                style={{ animationDelay: `${Math.min(idx * 35, 245)}ms` }}
                className="group arcana-card-hover animate-card-in border border-border bg-surface/40 hover:bg-surface hover:border-accent/45 rounded-md p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-mono text-text-secondary">
                    <span className="font-serif italic text-base text-text-secondary/50 group-hover:text-accent transition-colors">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="flex items-center gap-3">
                      {machine.date && (
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {machine.date}
                        </span>
                      )}
                      {machine.readingTime && (
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {machine.readingTime} min
                        </span>
                      )}
                    </div>
                  </div>

                  <h2 className="font-serif text-2xl font-semibold text-text-primary group-hover:text-accent transition-colors">
                    {machine.title}
                  </h2>

                  {machine.description && (
                    <p className="font-sans text-xs sm:text-sm text-text-secondary leading-relaxed line-clamp-2">
                      {machine.description}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-border/50 text-[11px] font-mono text-text-secondary/80 group-hover:text-accent transition-colors">
                  <span className="truncate">
                    {machine.tags?.slice(0, 3).join(" · ") || `htb-${difficulty}`}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </KnowledgeBaseLayout>
  );
}
