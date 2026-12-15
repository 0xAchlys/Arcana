import React from "react";
import type { Metadata } from "next";
import { ArchiveIndexPage } from "@/components/content/ArchiveIndexPage";
import { getArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Writeups",
  description: "Walkthroughs, CTF challenges, machine writeups, and security lab guides.",
};

export default async function WriteupsPage() {
  const writeups = await getArticles("writeup");

  return (
    <ArchiveIndexPage
      ordinal="I"
      title="Security Writeups"
      description="End-to-end attack path walkthroughs, Hack The Box machines, and reproducible lab investigations."
      articles={writeups}
      basePath="/writeups"
      fallbackTag="walkthrough"
    />
  );
}
