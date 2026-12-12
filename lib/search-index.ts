import fs from "fs/promises";
import path from "path";
import { getArticles } from "./articles";

export interface SearchItem {
  id: string;
  title: string;
  description: string;
  url: string;
  kind: "project" | "writeup" | "note" | "research" | "lab-report" | "page";
  category?: string;
  tags?: string[];
}

const STATIC_PAGES: SearchItem[] = [
  {
    id: "page-readme",
    title: "Home",
    description: "Arcana security codex overview and navigation guide.",
    url: "/",
    kind: "page",
    category: "home",
    tags: ["codex", "overview", "home"],
  },
  {
    id: "page-writeups",
    title: "Writeups",
    description: "Security writeups, challenge solutions, walkthroughs, and lab notes.",
    url: "/writeups",
    kind: "page",
    category: "writeups",
    tags: ["writeups", "walkthroughs", "security"],
  },
  {
    id: "page-writeups-htb",
    title: "Hack The Box Writeups",
    description: "Hack The Box machine walkthroughs, initial access footholds, and privilege escalation notes across all tiers.",
    url: "/writeups/htb",
    kind: "writeup",
    category: "writeups",
    tags: ["htb", "hackthebox", "machines", "writeups", "ctf"],
  },
  {
    id: "page-notes",
    title: "Notes & Cheatsheets",
    description: "Technical notes, syntax cheat sheets, command references, and practical guides.",
    url: "/notes",
    kind: "page",
    category: "notes",
    tags: ["notes", "cheatsheets", "commands"],
  },
  {
    id: "page-research",
    title: "Security Research",
    description: "Security research, vulnerability analysis, technical papers, and lab experiments.",
    url: "/research",
    kind: "page",
    category: "research",
    tags: ["research", "papers", "labs"],
  },
  {
    id: "page-about",
    title: "About Arcana",
    description: "Purpose, Greek arcanum origin, knowledge taxonomy, and architecture of Arcana.",
    url: "/about",
    kind: "page",
    category: "about",
    tags: ["about", "codex", "taxonomy", "arcana"],
  },
];

export async function generateSearchIndex(): Promise<SearchItem[]> {
  const items: SearchItem[] = [...STATIC_PAGES];

  // Articles (writeups, notes, research)
  try {
    const articles = await getArticles();
    for (const article of articles) {
      const section =
        article.kind === "writeup"
          ? "writeups"
          : article.kind === "note"
          ? "notes"
          : "research";

      items.push({
        id: `${article.kind}-${article.slug}`,
        title: article.title,
        description: article.description || `${article.kind}: ${article.title}`,
        url: `/${section}/${article.slug}`,
        kind: article.kind,
        category: article.category,
        tags: article.tags,
      });
    }
  } catch (error) {
    console.warn("[search-index] Warning reading articles:", error);
  }

  // Write index to public/search-index.json
  const publicDir = path.resolve(process.cwd(), "public");
  await fs.mkdir(publicDir, { recursive: true });
  const outputPath = path.join(publicDir, "search-index.json");
  await fs.writeFile(outputPath, JSON.stringify(items, null, 2), "utf-8");

  return items;
}
