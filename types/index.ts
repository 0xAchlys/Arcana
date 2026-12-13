import type {
  ArticleCategory,
  ArticleKind,
  HTBDifficulty,
} from "@/lib/taxonomy";

export type { ArticleCategory, ArticleKind, HTBDifficulty };

export interface ArticleMeta {
  kind: ArticleKind;
  title: string;
  slug: string;
  description: string;
  category: ArticleCategory;
  tags: string[];
  date: string;
  published: boolean;
  coverImage?: string;
  relatedSlugs?: string[];
  readingTime?: number;
  htbDifficulty?: HTBDifficulty;
}

export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: 1 | 2 | 3; text: string }
  | { type: "orderedList"; items: string[] }
  | { type: "unorderedList"; items: string[] }
  | { type: "quote"; text: string; source?: string }
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "gallery"; images: { src: string; alt: string }[] }
  | { type: "warning"; text: string }
  | { type: "note"; text: string }
  | { type: "tip"; text: string }
  | { type: "lab"; target: string; difficulty: "easy" | "medium" | "hard"; objective: string }
  | { type: "finding"; text: string; severity?: string }
  | { type: "mitigation"; text: string }
  | { type: "code"; language: string; code: string; filename?: string }
  | { type: "terminal"; title?: string; commands: { cmd: string; output?: string }[] }
  | { type: "fileTree"; tree: string }
  | { type: "divider" }
  | { type: "callout"; text: string }
  | { type: "twoColumn"; left: ContentBlock[]; right: ContentBlock[] };

export interface TOCItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface RelatedItem {
  title: string;
  href: string;
  category?: string;
  kind?: ArticleKind | "project";
}
