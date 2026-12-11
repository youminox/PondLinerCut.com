import fs from "node:fs";
import path from "node:path";

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleProduct {
  name: string;
  badge?: string;
  materialGrade: string;
  bestFor: string;
  rollSizes: string;
  keySpecs: string[];
  pros: string[];
  cons: string[];
  analysis: string;
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
  priceRange?: string;
}

export interface ArticleTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleSection {
  id?: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    label: string;
    text: string;
  };
  table?: ArticleTable;
}

export interface ArticleData {
  slug: string;
  type: "informational" | "transactional";
  cluster: string;
  title: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords?: string[];
  searchIntentSummary: string;
  amazonProductFocus: string;
  linerSpecBadge?: {
    targetBuild: string;
    recommendedMaterial: string;
    keyCutDimensions: string;
    excavationNote: string;
  };
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  wordCount: number;
  requiresImage?: boolean;
  image?: string | null;
  imageAlt?: string | null;
  imageWidth?: number | null;
  imageHeight?: number | null;
  directAnswer: string;
  comparisonTable?: ArticleTable;
  products?: ArticleProduct[];
  sections: ArticleSection[];
  buyersGuide?: {
    heading: string;
    paragraphs: string[];
  };
  faqs: ArticleFaq[];
  relatedSlugs?: string[];
}

export interface ArticleIndexEntry {
  slug: string;
  type: "informational" | "transactional";
  cluster: string;
  title: string;
  metaDescription: string;
  primaryKeyword: string;
  wordCount: number;
  requiresImage: boolean;
  image: string | null;
  imageWidth: number | null;
  imageHeight: number | null;
  imageAlt: string | null;
  readTime: string;
  updatedAt: string;
}

const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");
const INDEX_PATH = path.join(process.cwd(), "src", "content", "articles-index.json");
const PUBLIC_DIR = path.join(process.cwd(), "public");

let cachedIndex: ArticleIndexEntry[] | null = null;

function hasExistingLocalImage(imgPath?: string | null): boolean {
  if (!imgPath || typeof imgPath !== "string") return false;
  const clean = imgPath.replace(/^\/+/, "");
  return fs.existsSync(path.join(PUBLIC_DIR, clean));
}

export function getAllArticleIndex(): ArticleIndexEntry[] {
  if (cachedIndex) return cachedIndex;

  if (fs.existsSync(INDEX_PATH)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(INDEX_PATH, "utf8")) as ArticleIndexEntry[];
      if (Array.isArray(parsed)) {
        cachedIndex = parsed.map((entry) => {
          const validImage =
            entry.type === "transactional" && Boolean(entry.image) && hasExistingLocalImage(entry.image)
              ? entry.image
              : null;
          return {
            ...entry,
            requiresImage: Boolean(entry.requiresImage && validImage),
            image: validImage,
            imageWidth: validImage ? entry.imageWidth || 840 : null,
            imageHeight: validImage ? entry.imageHeight || 560 : null,
            imageAlt: validImage ? entry.imageAlt || entry.title : null,
          };
        });
        return cachedIndex;
      }
    } catch {
      // Fallback to directory scan below
    }
  }

  if (!fs.existsSync(ARTICLES_DIR)) return [];
  const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json"));
  const list: ArticleIndexEntry[] = [];
  for (const file of files) {
    try {
      const art = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8")) as ArticleData;
      const validImage =
        art.type === "transactional" && Boolean(art.image) && hasExistingLocalImage(art.image)
          ? art.image!
          : null;
      list.push({
        slug: art.slug,
        type: art.type,
        cluster: art.cluster,
        title: art.title,
        metaDescription: art.metaDescription,
        primaryKeyword: art.primaryKeyword,
        wordCount: art.wordCount,
        requiresImage: Boolean(art.requiresImage && validImage),
        image: validImage,
        imageWidth: validImage ? art.imageWidth || 840 : null,
        imageHeight: validImage ? art.imageHeight || 560 : null,
        imageAlt: validImage ? art.imageAlt || art.title : null,
        readTime: art.readTime,
        updatedAt: art.updatedAt,
      });
    } catch {
      // skip malformed files
    }
  }
  cachedIndex = list;
  return cachedIndex;
}

export function getAllArticleSlugs(): string[] {
  return getAllArticleIndex().map((a) => a.slug);
}

export function getArticleBySlug(slug: string): ArticleData | null {
  const filePath = path.join(ARTICLES_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  try {
    const art = JSON.parse(fs.readFileSync(filePath, "utf8")) as ArticleData;
    const validImage =
      art.type === "transactional" && Boolean(art.image) && hasExistingLocalImage(art.image)
        ? art.image!
        : null;
    return {
      ...art,
      requiresImage: Boolean(art.requiresImage && validImage),
      image: validImage,
      imageWidth: validImage ? art.imageWidth || 840 : null,
      imageHeight: validImage ? art.imageHeight || 560 : null,
      imageAlt: validImage ? art.imageAlt || art.title : null,
    };
  } catch {
    return null;
  }
}

export function getArticlesByCluster(clusterId: string): ArticleIndexEntry[] {
  return getAllArticleIndex().filter((a) => a.cluster === clusterId);
}

/**
 * STRICT HOME GALLERY FILTER:
 * Returns ONLY transactional articles with requiresImage === true AND an existing local .webp file.
 */
export function getFeaturedTransactionalArticlesWithImages(limit = 20): ArticleIndexEntry[] {
  return getAllArticleIndex()
    .filter((a) => a.type === "transactional" && a.requiresImage === true && Boolean(a.image))
    .slice(0, limit);
}

export function getFeaturedInformationalArticles(limit = 6): ArticleIndexEntry[] {
  return getAllArticleIndex()
    .filter((a) => a.type === "informational")
    .slice(0, limit);
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 64);
}
