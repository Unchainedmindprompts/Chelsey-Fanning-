import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
import {
  isNegotiablePath,
  prefersMarkdown,
  renderMarkdownForPath,
} from "../lib/markdown.ts";

test("prefersMarkdown honors RFC 9110 quality weights without hijacking standard browser HTML requests", () => {
  assert.equal(prefersMarkdown("text/markdown"), true);
  assert.equal(prefersMarkdown("text/markdown, text/html;q=0.8"), true);
  assert.equal(prefersMarkdown("text/markdown;q=0.9, */*;q=0.1"), true);
  assert.equal(prefersMarkdown("text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"), false);
  assert.equal(prefersMarkdown("text/html, text/markdown;q=0.9"), false);
  assert.equal(prefersMarkdown("text/markdown;q=0"), false);
  assert.equal(prefersMarkdown("*/*"), false);
  assert.equal(prefersMarkdown(null), false);
});

test("isNegotiablePath skips API, well-known, and static files while negotiating routes and .md mirrors", () => {
  assert.equal(isNegotiablePath("/"), true);
  assert.equal(isNegotiablePath("/buyers"), true);
  assert.equal(isNegotiablePath("/buyers.md"), true);
  assert.equal(isNegotiablePath("/areas/post-falls.md"), true);
  assert.equal(isNegotiablePath("/__ora-404-probe-t1flvj4b"), true);
  assert.equal(isNegotiablePath("/api/contact"), false);
  assert.equal(isNegotiablePath("/.well-known/agent.json"), false);
  assert.equal(isNegotiablePath("/agent.json"), false);
  assert.equal(isNegotiablePath("/agents.json"), false);
  assert.equal(isNegotiablePath("/llms.txt"), false);
  assert.equal(isNegotiablePath("/llms-full.txt"), false);
  assert.equal(isNegotiablePath("/logo.png"), false);
  assert.equal(isNegotiablePath("/sitemap.xml"), false);
});

test("every static app/**/page.tsx route and every blog MDX slug resolves to HTTP 200 Markdown + .md mirror", () => {
  const routes = [];
  const appDir = path.join(ROOT, "app");
  function visit(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name.startsWith("[")) continue;
        visit(full);
      } else if (entry.name === "page.tsx") {
        const rel = path.relative(appDir, dir).split(path.sep).filter(Boolean).join("/");
        routes.push(rel ? `/${rel}` : "/");
      }
    }
  }
  visit(appDir);

  for (const file of fs.readdirSync(path.join(ROOT, "content/blog"))) {
    if (file.endsWith(".mdx")) {
      routes.push(`/blog/${file.replace(/\.mdx$/, "")}`);
    }
  }

  assert.ok(routes.length >= 27, `Expected >= 27 routes, found ${routes.length}`);

  for (const route of routes) {
    const res = renderMarkdownForPath(route);
    assert.equal(res.status, 200, `${route} must return 200 in Markdown negotiation`);
    assert.ok(res.body.startsWith("---\n"), `${route} Markdown must start with YAML frontmatter`);
    assert.ok(res.body.includes("\n# "), `${route} Markdown must contain an H1 heading`);
    assert.ok(res.body.length > 350, `${route} Markdown body too short (${res.body.length} chars)`);

    const mirrorPath = route === "/" ? "/index.md" : `${route}.md`;
    const mirror = renderMarkdownForPath(mirrorPath);
    assert.equal(mirror.status, 200, `${mirrorPath} mirror must return 200`);
  }
});

test("unknown paths return an agent-friendly 404 Markdown directory (>= 200 chars) linking to llms.txt, llms-full.txt, and sitemap.xml", () => {
  const res = renderMarkdownForPath("/__ora-404-probe-t1flvj4b");
  assert.equal(res.status, 404);
  assert.ok(res.body.length >= 200);
  assert.match(res.body, /https:\/\/chelseyfanning\.com\/llms\.txt/);
  assert.match(res.body, /https:\/\/chelseyfanning\.com\/llms-full\.txt/);
  assert.match(res.body, /https:\/\/chelseyfanning\.com\/sitemap\.xml/);
});

test("llms.txt, llms-full.txt, agent.json, and /privacy satisfy Kodecite 100/100 agent-readiness rules", () => {
  const llms = fs.readFileSync(path.join(ROOT, "public/llms.txt"), "utf8");
  assert.match(llms, /## When to use Chelsey Fanning \(Agent instructions\)/);
  assert.match(llms, /### When NOT to use Chelsey Fanning/);
  assert.match(llms, /Accept: text\/markdown/);
  assert.ok(!llms.includes("https://chelseyfanning.com/)"), "Root URL in llms.txt must not carry a trailing slash");

  const llmsFull = fs.readFileSync(path.join(ROOT, "public/llms-full.txt"), "utf8");
  assert.match(llmsFull, /## When to use Chelsey Fanning \(Agent instructions\)/);
  assert.match(llmsFull, /### When NOT to use Chelsey Fanning/);

  const agentJson = JSON.parse(fs.readFileSync(path.join(ROOT, "public/agent.json"), "utf8"));
  assert.equal(agentJson.url, "https://chelseyfanning.com");
  assert.equal(agentJson.agent.license, "SP47170");
  assert.equal(agentJson.service_area.primary.length, 5);

  const privacy = fs.readFileSync(path.join(ROOT, "app/privacy/page.tsx"), "utf8");
  assert.ok(privacy.length >= 1500, "/privacy must have >= 1,500 chars of substantive disclosures");
  assert.match(privacy, /54-2085/);
  assert.match(privacy, /Equal Housing Opportunity/);
});
