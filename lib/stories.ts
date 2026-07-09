import fs from "fs";
import path from "path";

export interface Story {
  /** Filename without extension */
  slug: string;
  title: string;
  /** YYYY-MM-DD */
  date: string;
  excerpt: string;
  /** Optional path under public/, e.g. "/images/drinks/latte-art.jpg" */
  image?: string;
  published: boolean;
}

/**
 * Minimal frontmatter parser (flat `key: value` pairs between --- fences) —
 * kept dependency-free on purpose. Runs at build time only.
 */
function parseFrontmatter(raw: string): Record<string, string> {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const fields: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (!kv) continue;
    fields[kv[1]] = kv[2].trim().replace(/^["']|["']$/g, "");
  }
  return fields;
}

/** Published stories, newest first. Unpublished files are never returned. */
export function getPublishedStories(): Story[] {
  const dir = path.join(process.cwd(), "content", "stories");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const fm = parseFrontmatter(fs.readFileSync(path.join(dir, f), "utf-8"));
      return {
        slug: f.replace(/\.md$/, ""),
        title: fm.title ?? "",
        date: fm.date ?? "",
        excerpt: fm.excerpt ?? "",
        image: fm.image || undefined,
        published: fm.published === "true",
      };
    })
    .filter((s) => s.published && s.title && s.date)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function formatStoryDate(date: string): string {
  const d = new Date(`${date}T00:00:00`);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}
