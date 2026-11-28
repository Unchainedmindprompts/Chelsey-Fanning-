#!/usr/bin/env node
/**
 * Syncs content/blog/*.mdx into lib/blog-markdown-index.json so lib/markdown.ts
 * (imported by Next.js 16 proxy.ts) can serve all 13 blog posts as clean
 * YAML-frontmattered Markdown without Node fs calls at request time.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BLOG_DIR = path.join(ROOT, "content", "blog");
const OUT_FILE = path.join(ROOT, "lib", "blog-markdown-index.json");

function extractScalar(fm, key, fallback = "") {
  const re = new RegExp(`^${key}:\\s*(.+)$`, "m");
  const m = fm.match(re);
  if (!m) return fallback;
  const raw = m[1].trim();
  if ((raw.startsWith('"') && raw.endsWith('"')) || (raw.startsWith("'") && raw.endsWith("'"))) {
    return raw.slice(1, -1).replace(/\\"/g, '"');
  }
  return raw;
}

const files = fs
  .readdirSync(BLOG_DIR)
  .filter((f) => f.endsWith(".mdx"))
  .sort();

const entries = files.map((file) => {
  const slug = file.replace(/\.mdx$/, "");
  const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  const fm = match ? match[1] : "";
  const body = (match ? match[2] : raw).trim();
  const date = extractScalar(fm, "date", "2026-01-01");
  const dateModified = extractScalar(fm, "dateModified", date);

  return {
    slug,
    title: extractScalar(fm, "title", slug),
    description: extractScalar(fm, "description", ""),
    date,
    dateModified,
    category: extractScalar(fm, "category", "General"),
    author: extractScalar(fm, "author", "Chelsey Fanning"),
    markdownBody: body,
  };
});

entries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

fs.writeFileSync(OUT_FILE, JSON.stringify(entries, null, 2) + "\n", "utf8");
console.log(`Synced ${entries.length} blog posts -> lib/blog-markdown-index.json`);
