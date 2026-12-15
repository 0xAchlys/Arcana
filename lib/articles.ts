import { reader } from "./keystatic-reader";
import { ArticleKind, ArticleCategory, HTBDifficulty } from "./taxonomy";
import { ArticleMeta } from "@/types";

function calculateReadingTime(textOrBody: unknown): number {
  if (!textOrBody) return 1;
  const str = typeof textOrBody === "string" ? textOrBody : JSON.stringify(textOrBody);
  const words = str.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

function resolveHtbDifficulty(item: { category?: string; htbDifficulty?: string | null }): HTBDifficulty | undefined {
  if (item.htbDifficulty && item.htbDifficulty !== "none") {
    return item.htbDifficulty as HTBDifficulty;
  }
  if (item.category === "htb-low") return "low";
  if (item.category === "htb-medium") return "medium";
  if (item.category === "htb-hard") return "hard";
  if (item.category === "htb-insane") return "insane";
  return undefined;
}

export type ArticleCollection = "writeups" | "notes" | "research";

interface ArticleSource {
  title: string;
  description: string;
  kind?: ArticleKind | null;
  category: ArticleCategory;
  tags?: readonly unknown[] | null;
  date?: string | null;
  published?: boolean;
  coverImage?: string | null;
  relatedSlugs?: readonly unknown[] | null;
  htbDifficulty?: string | null;
}

function resolveArticleKind(
  collection: ArticleCollection,
  kind?: ArticleKind | null
): ArticleKind {
  return kind || (
    collection === "research" ? "research" : collection === "notes" ? "note" : "writeup"
  );
}

type HtbArticle = Pick<ArticleMeta, "category" | "tags" | "htbDifficulty">;

export function isHtbWriteup(article: HtbArticle): boolean {
  return Boolean(article.htbDifficulty) ||
    article.category === "htb" ||
    article.category.startsWith("htb-") ||
    article.tags.some((tag) => tag.toLowerCase() === "htb");
}

export function matchesHtbOverviewTier(
  article: HtbArticle,
  difficulty: HTBDifficulty
): boolean {
  return article.category === `htb-${difficulty}` ||
    article.tags.some((tag) => tag.toLowerCase() === difficulty);
}

export function matchesHtbDifficulty(
  article: HtbArticle,
  difficulty: HTBDifficulty
): boolean {
  return isHtbWriteup(article) && (
    article.htbDifficulty === difficulty ||
    article.category === `htb-${difficulty}` ||
    article.tags.some((tag) =>
      tag.toLowerCase() === difficulty ||
      (difficulty === "low" && tag.toLowerCase() === "easy")
    )
  );
}

function createArticleMeta(
  collection: ArticleCollection,
  slug: string,
  item: ArticleSource,
  body: unknown,
  kind = resolveArticleKind(collection, item.kind)
): ArticleMeta {
  return {
    slug,
    title: item.title,
    description: item.description,
    kind,
    category: item.category,
    tags: item.tags
      ? item.tags.filter((tag): tag is string => typeof tag === "string")
      : [],
    date: item.date || "",
    published: Boolean(item.published),
    coverImage: item.coverImage || undefined,
    relatedSlugs: item.relatedSlugs
      ? item.relatedSlugs.filter((relatedSlug): relatedSlug is string => typeof relatedSlug === "string")
      : [],
    readingTime: calculateReadingTime(body),
    htbDifficulty: resolveHtbDifficulty(item),
  };
}

export async function getArticles(kind?: ArticleKind): Promise<ArticleMeta[]> {
  const results: ArticleMeta[] = [];

  // Determine collections to read based on kind
  const collectionsToRead: ArticleCollection[] = kind
    ? kind === "writeup"
      ? ["writeups"]
      : kind === "note"
      ? ["notes"]
      : ["research"]
    : ["writeups", "notes", "research"];

  for (const coll of collectionsToRead) {
    try {
      const slugs = await reader.collections[coll].list();
      for (const slug of slugs) {
        const item = await reader.collections[coll].read(slug);
        if (!item) continue;

        const resolvedKind = resolveArticleKind(coll, item.kind);

        if (kind && resolvedKind !== kind) {
          continue;
        }

        const body = await item.body();
        results.push(createArticleMeta(coll, slug, item, body, resolvedKind));
      }
    } catch {
      // Return accumulated or empty array if directory not yet populated
    }
  }

  // Sort descending by date
  return results.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export async function getArticleBySlug(
  collection: ArticleCollection,
  slug: string
) {
  try {
    const item = await reader.collections[collection].read(slug);
    if (!item) return null;

    const body = await item.body();
    const meta = createArticleMeta(collection, slug, item, body);
    return {
      meta,
      body,
    };
  } catch {
    return null;
  }
}

