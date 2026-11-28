#!/usr/bin/env node
/**
 * Rendered-HTML JSON-LD @graph & DOM Parity Gate (postbuild).
 *
 * Inspects every prerendered .html route in .next/server/app and enforces:
 *   1. Zero prerendered 404 fallbacks on built routes.
 *   2. Exactly 1 <script type="application/ld+json"> block per route with @graph.
 *   3. Per-route @id integrity: zero duplicate definitions and zero dangling
 *      https://chelseyfanning.com/... @id pointers inside each page's own @graph.
 *   4. Pure bare { "@id": "..." } stubs (no extra sibling keys on reference stubs).
 *   5. #business (['RealEstateAgent', 'Organization']) appears BEFORE #exp-realty,
 *      both carry PostalAddress + ContactPoint, #business has 512x512 /logo.png,
 *      no self-serving aggregateRating on #business, and #lifestyle-north-realty
 *      is emitted ONLY on /about.
 *   6. FAQ_DOM_PARITY: Every FAQPage Question.name appears visibly in the HTML DOM.
 *   7. ARTICLE_OG_IMAGE_MISMATCH: BlogPosting.image.url matches <meta property="og:image">.
 *   8. Explicit ISO-8601 timezone offsets on all datePublished / dateModified / datePosted.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const APP_DIR = path.join(ROOT, ".next", "server", "app");
const ORIGIN = "https://chelseyfanning.com";

if (!fs.existsSync(APP_DIR)) {
  console.error("✗ Missing .next/server/app — run `npm run build` first.");
  process.exit(1);
}

function collectHtmlFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectHtmlFiles(full, out);
    } else if (entry.name.endsWith(".html") && !entry.name.startsWith("_")) {
      out.push(full);
    }
  }
  return out;
}

function extractJsonLdBlocks(html) {
  const blocks = [];
  const re = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    blocks.push({ raw: m[1], parsed: JSON.parse(m[1]) });
  }
  return blocks;
}

function decodeHtmlText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&rsquo;|&#x27;|&#39;|&apos;/g, "'")
    .replace(/&ldquo;|&rdquo;|&quot;/g, '"')
    .replace(/&ndash;/g, "–")
    .replace(/&mdash;/g, "—")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const files = collectHtmlFiles(APP_DIR).sort();
const failures = [];

for (const file of files) {
  const rel = "/" + path.relative(APP_DIR, file).replace(/\.html$/, "").replace(/^index$/, "");
  const route = rel === "/" ? "/" : rel.replace(/\/index$/, "");
  const html = fs.readFileSync(file, "utf8");

  if (html.includes("NEXT_HTTP_ERROR_FALLBACK;404")) {
    failures.push(`[${route}] Prerendered HTML contains a 404 fallback.`);
    continue;
  }

  let blocks;
  try {
    blocks = extractJsonLdBlocks(html);
  } catch (err) {
    failures.push(`[${route}] Invalid JSON inside <script type="application/ld+json">: ${err.message}`);
    continue;
  }

  if (blocks.length !== 1) {
    failures.push(`[${route}] Expected exactly 1 JSON-LD script tag, found ${blocks.length}.`);
    continue;
  }

  const rootObj = blocks[0].parsed;
  const graph = rootObj["@graph"];
  if (!Array.isArray(graph)) {
    failures.push(`[${route}] JSON-LD root object must use a unified @graph array.`);
    continue;
  }

  // Per-route @id definitions vs references
  const defs = new Map();
  const refs = [];

  function walkNode(node) {
    if (Array.isArray(node)) {
      node.forEach((item) => walkNode(item));
      return;
    }
    if (!node || typeof node !== "object") return;

    const keys = Object.keys(node);
    const id = node["@id"];
    if (typeof id === "string") {
      if (id.includes("www.chelseyfanning.com")) {
        failures.push(`[${route}] www-leak in @id: ${id}`);
      }
      const meaningful = keys.filter((k) => !["@id", "@type", "@context"].includes(k));
      if (node["@type"] && meaningful.length > 0) {
        defs.set(id, (defs.get(id) ?? 0) + 1);
      } else {
        refs.push({ id, keys });
        if (keys.length > 1) {
          failures.push(
            `[${route}] Impure @id stub for ${id} carries extra sibling keys: ${keys.join(", ")}`
          );
        }
      }
    }

    // Check explicit ISO-8601 timezone offsets on date fields
    for (const dateKey of ["datePublished", "dateModified", "datePosted"]) {
      if (typeof node[dateKey] === "string") {
        if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/.test(node[dateKey])) {
          failures.push(
            `[${route}] ${dateKey} lacks explicit ISO-8601 timezone offset: "${node[dateKey]}"`
          );
        }
      }
    }

    for (const [k, v] of Object.entries(node)) {
      if (k === "@id" || k === "@type" || k === "@context") continue;
      walkNode(v);
    }
  }

  graph.forEach((n) => walkNode(n));

  for (const [id, count] of defs.entries()) {
    if (count > 1) {
      failures.push(`[${route}] Duplicate @id definition (${count}x) in @graph: ${id}`);
    }
  }

  for (const { id } of refs) {
    if (id.startsWith(ORIGIN) && !defs.has(id)) {
      failures.push(`[${route}] Dangling per-route @id reference (not defined in @graph): ${id}`);
    }
  }

  // Entity ordering & completeness checks
  const bizIdx = graph.findIndex((n) => n?.["@id"] === `${ORIGIN}/#business`);
  const expIdx = graph.findIndex((n) => n?.["@id"] === `${ORIGIN}/#exp-realty`);
  const teamIdx = graph.findIndex((n) => n?.["@id"] === `${ORIGIN}/#lifestyle-north-realty`);

  if (bizIdx < 0) {
    failures.push(`[${route}] Missing #business entity in @graph.`);
  } else {
    const biz = graph[bizIdx];
    const types = Array.isArray(biz["@type"]) ? biz["@type"] : [biz["@type"]];
    if (!types.includes("RealEstateAgent") || !types.includes("Organization")) {
      failures.push(
        `[${route}] #business @type must include both RealEstateAgent and Organization (got ${JSON.stringify(biz["@type"])}).`
      );
    }
    if (!biz.address || !biz.contactPoint) {
      failures.push(`[${route}] #business missing PostalAddress or contactPoint.`);
    }
    if (biz.logo?.url !== `${ORIGIN}/logo.png` || biz.logo?.width !== 512 || biz.logo?.height !== 512) {
      failures.push(`[${route}] #business.logo must be 512x512 ${ORIGIN}/logo.png.`);
    }
    if (biz.aggregateRating) {
      failures.push(`[${route}] Self-serving aggregateRating is prohibited on #business.`);
    }
  }

  if (expIdx < 0) {
    failures.push(`[${route}] Missing #exp-realty Organization node in @graph.`);
  } else {
    if (bizIdx > expIdx) {
      failures.push(`[${route}] #business must appear BEFORE #exp-realty in @graph.`);
    }
    const exp = graph[expIdx];
    if (!exp.address || !exp.contactPoint) {
      failures.push(`[${route}] #exp-realty Organization missing PostalAddress or contactPoint.`);
    }
  }

  if (route === "/about") {
    if (teamIdx < 0) {
      failures.push(`[/about] Expected #lifestyle-north-realty Organization node on /about.`);
    } else {
      const team = graph[teamIdx];
      if (!team.address || !team.contactPoint) {
        failures.push(`[/about] #lifestyle-north-realty missing PostalAddress or contactPoint.`);
      }
    }
  } else if (teamIdx >= 0) {
    failures.push(`[${route}] #lifestyle-north-realty must only appear on /about.`);
  }

  // FAQ_DOM_PARITY check
  const visibleText = decodeHtmlText(html);
  for (const node of graph) {
    if (node?.["@type"] === "FAQPage" && Array.isArray(node.mainEntity)) {
      for (const q of node.mainEntity) {
        if (typeof q?.name === "string" && !visibleText.includes(q.name)) {
          failures.push(
            `[${route}] FAQ_DOM_PARITY failure — question not found in visible DOM: "${q.name}"`
          );
        }
      }
    }

    // ARTICLE_OG_IMAGE_MISMATCH check
    if (node?.["@type"] === "BlogPosting") {
      const ogMatch =
        html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) ??
        html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i);
      const ogImage = ogMatch?.[1];
      const articleImage = node.image?.url;
      if (!ogImage || ogImage !== articleImage) {
        failures.push(
          `[${route}] ARTICLE_OG_IMAGE_MISMATCH — BlogPosting.image.url (${articleImage}) !== og:image (${ogImage}).`
        );
      }
    }
  }
}

if (failures.length > 0) {
  console.error(`\n✗ Rendered schema & parity audit FAILED (${failures.length} issue(s)):\n`);
  for (const f of failures) console.error(`  • ${f}`);
  process.exit(1);
}

console.log(
  `✓ Rendered schema & DOM parity audit PASSED across ${files.length} prerendered HTML routes (1 @graph/route, 0 dangling @ids, 100% FAQ & OG parity).`
);
