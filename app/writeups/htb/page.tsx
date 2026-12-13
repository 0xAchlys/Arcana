import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { KnowledgeBaseLayout } from "@/components/layout/KnowledgeBaseLayout";
import { getArticles } from "@/lib/articles";
import { StayTuned } from "@/components/content/StayTuned";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "HTB Writeups",
  description:
    "Hack The Box machine walkthroughs, initial access footholds, and privilege escalation notes across all difficulty tiers.",
};

interface DifficultyTier {
  id: "low" | "medium" | "hard" | "insane";
  numeral: string;
  title: "Low" | "Medium" | "Hard" | "Insane";
  href: string;
  description: string;
}

const HTB_TIERS: DifficultyTier[] = [
  {
    id: "low",
    numeral: "I",
    title: "Low",
    href: "/writeups/htb/low",
    description:
      "Reconnaissance fundamentals, common CVE exploitation, misconfigurations, and standard privilege escalation.",
  },
  {
    id: "medium",
    numeral: "II",
    title: "Medium",
    href: "/writeups/htb/medium",
    description:
      "Multi-step attack paths, custom web app exploits, network pivoting, and Active Directory initial footholds.",
  },
  {
    id: "hard",
    numeral: "III",
    title: "Hard",
    href: "/writeups/htb/hard",
    description:
      "Chained exploits, source code review, binary reverse engineering, and domain privilege escalation.",
  },
  {
    id: "insane",
    numeral: "IV",
    title: "Insane",
    href: "/writeups/htb/insane",
    description:
      "Complex cryptography, advanced exploitation techniques, and multi-forest Active Directory environments.",
  },
];

export default async function HTBOverviewPage() {
  const allWriteups = await getArticles("writeup");
  const htbWriteups = allWriteups.filter(
    (w) =>
      Boolean(w.htbDifficulty) ||
      w.category === "htb" ||
      w.category?.startsWith("htb-") ||
      w.tags?.some((t) => t.toLowerCase() === "htb")
  );

  return (
    <KnowledgeBaseLayout>
      <div className="space-y-10">
        {/* Editorial Header */}
        <header className="space-y-4 border-b border-border pb-6">
          <div className="flex items-center justify-between text-xs font-mono text-text-secondary">
            <div className="flex items-center gap-1.5">
              <Link href="/writeups" className="hover:text-accent inline-flex items-center gap-1 transition-colors">
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>writeups</span>
              </Link>
              <span>/</span>
              <span className="text-text-primary font-semibold">htb</span>
            </div>

            <span>{htbWriteups.length} {htbWriteups.length === 1 ? "machine" : "machines"}</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-text-primary">
            Hack The Box
          </h1>

          <p className="font-sans text-sm sm:text-base text-text-secondary leading-relaxed max-w-2xl">
            Walkthroughs, initial access footholds, and privilege escalation notes for retired Hack The Box machines organized by difficulty tier.
          </p>
        </header>

        {/* Difficulty Tiers Grid */}
        <section className="space-y-4">
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-text-secondary">
            <span className="text-accent">§</span> Difficulty Tiers
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {HTB_TIERS.map((tier, idx) => {
              const count = htbWriteups.filter(
                (w) =>
                  w.category === `htb-${tier.id}` ||
                  w.tags?.some((t) => t.toLowerCase() === tier.id)
              ).length;

              return (
                <Link
                  key={tier.id}
                  href={tier.href}
                  style={{ animationDelay: `${idx * 35}ms` }}
                  className="group arcana-card-hover animate-card-in border border-border bg-surface/40 hover:bg-surface hover:border-accent/45 rounded-md p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="font-serif italic text-lg text-accent font-semibold">
                        {tier.numeral}.
                      </span>
                      <span className="text-[11px] text-text-secondary">
                        {count} {count === 1 ? "machine" : "machines"}
                      </span>
                    </div>

                    <h2 className="font-serif text-2xl font-semibold text-text-primary group-hover:text-accent transition-colors">
                      {tier.title} Machines
                    </h2>

                    <p className="font-sans text-xs sm:text-sm text-text-secondary leading-relaxed">
                      {tier.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-border/50 text-[11px] font-mono text-text-secondary group-hover:text-accent transition-colors">
                    <span>Browse tier</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Published Writeups */}
        {htbWriteups.length === 0 ? (
          <StayTuned
            title="Hack The Box Writeups"
            category="htb"
            description="Machine walkthroughs are being prepared in accordance with HTB disclosure rules for retired machines."
            returnUrl="/writeups"
            returnLabel="Back to Writeups"
          />
        ) : (
          <section className="space-y-4">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-text-secondary">
              <span className="text-accent">§</span> Published Machines
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {htbWriteups.map((item, idx) => (
                <Link
                  key={item.slug}
                  href={`/writeups/${item.slug}`}
                  style={{ animationDelay: `${Math.min(idx * 35, 245)}ms` }}
                  className="group arcana-card-hover animate-card-in border border-border bg-surface/40 hover:bg-surface hover:border-accent/45 rounded-md p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-text-secondary">
                      <span className="uppercase tracking-wider text-[10px] text-accent font-semibold">
                        {item.htbDifficulty || item.category}
                      </span>
                      <div className="flex items-center gap-3">
                        {item.date && (
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {item.date}
                          </span>
                        )}
                        {item.readingTime && (
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {item.readingTime} min
                          </span>
                        )}
                      </div>
                    </div>

                    <h3 className="font-serif text-2xl font-semibold text-text-primary group-hover:text-accent transition-colors">
                      {item.title}
                    </h3>

                    {item.description && (
                      <p className="font-sans text-xs sm:text-sm text-text-secondary leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-border/50 text-[11px] font-mono text-text-secondary/80 group-hover:text-accent transition-colors">
                    <span className="truncate">
                      {item.tags?.slice(0, 3).join(" · ") || "htb"}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </KnowledgeBaseLayout>
  );
}
