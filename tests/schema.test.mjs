import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
import {
  AGENT_ID,
  BASE_URL,
  BUSINESS_ID,
  EXP_REALTY_ID,
  LOGO_ID,
  TEAM_ID,
  WEBSITE_ID,
  buildHomepageGraph,
  buildPageGraph,
  serializeJsonLd,
  toNorthIdahoIso,
} from "../lib/schema.ts";

test("serializeJsonLd escapes < as \\u003c to prevent script-breakout injection", () => {
  const out = serializeJsonLd({ html: "</script><script>alert(1)</script>" });
  assert.ok(!out.includes("</script>"));
  assert.ok(out.includes("\\u003c/script>"));
});

test("toNorthIdahoIso emits accurate America/Los_Angeles PST (-08:00) and PDT (-07:00) offsets", () => {
  assert.equal(toNorthIdahoIso("2026-01-15"), "2026-01-15T12:00:00-08:00");
  assert.equal(toNorthIdahoIso("2025-11-20"), "2025-11-20T12:00:00-08:00");
  assert.equal(toNorthIdahoIso("2026-07-13"), "2026-07-13T12:00:00-07:00");
  assert.equal(toNorthIdahoIso("2026-05-14"), "2026-05-14T12:00:00-07:00");
});

test("homepage @graph places #business (RealEstateAgent + Organization) before #exp-realty with complete address, contactPoint, logo, and knowsAbout", () => {
  const homepage = buildHomepageGraph();
  const graph = homepage["@graph"];
  assert.ok(Array.isArray(graph));

  const bizIdx = graph.findIndex((n) => n["@id"] === BUSINESS_ID);
  const expIdx = graph.findIndex((n) => n["@id"] === EXP_REALTY_ID);
  const agentIdx = graph.findIndex((n) => n["@id"] === AGENT_ID);
  const siteIdx = graph.findIndex((n) => n["@id"] === WEBSITE_ID);
  const teamIdx = graph.findIndex((n) => n["@id"] === TEAM_ID);

  assert.ok(bizIdx >= 0 && expIdx > bizIdx, "#business must appear before #exp-realty");
  assert.ok(agentIdx >= 0 && siteIdx >= 0);
  assert.equal(teamIdx, -1, "#lifestyle-north-realty must not be emitted on /");

  const biz = graph[bizIdx];
  assert.deepEqual(biz["@type"], ["RealEstateAgent", "Organization"]);
  assert.equal(biz.name, "Chelsey Fanning");
  assert.equal(biz.logo["@id"], LOGO_ID);
  assert.equal(biz.logo.url, `${BASE_URL}/logo.png`);
  assert.equal(biz.logo.width, 512);
  assert.equal(biz.logo.height, 512);
  assert.equal(biz.address.addressLocality, "Post Falls");
  assert.equal(biz.address.addressRegion, "ID");
  assert.equal(biz.address.postalCode, "83854");
  assert.ok(Array.isArray(biz.contactPoint) && biz.contactPoint.length > 0);
  assert.equal(biz.contactPoint[0].email, "cfanning.realtor@gmail.com");
  assert.ok(Array.isArray(biz.knowsAbout) && biz.knowsAbout.includes("North Idaho real estate"));
  assert.equal(biz.aggregateRating, undefined, "No ungrounded aggregateRating on #business");
  assert.equal(biz.subjectOf, undefined, "No dangling /experience#webpage subjectOf on /");

  const exp = graph[expIdx];
  assert.equal(exp["@type"], "Organization");
  assert.equal(exp.address.addressLocality, "Post Falls");
  assert.ok(Array.isArray(exp.contactPoint) && exp.contactPoint.length > 0);

  const agent = graph[agentIdx];
  assert.equal(agent["@type"], "Person");
  assert.equal(agent.hasCredential.identifier, "SP47170");
  assert.deepEqual(agent.worksFor, { "@id": EXP_REALTY_ID });
  assert.equal(agent.affiliation, undefined, "No dangling team affiliation when #lifestyle-north-realty is omitted");
});

test("buildPageGraph({ includeTeam: true }) adds #lifestyle-north-realty with PostalAddress and ContactPoint on /about", () => {
  const aboutGraph = buildPageGraph([], { includeTeam: true })["@graph"];
  const team = aboutGraph.find((n) => n["@id"] === TEAM_ID);
  const agent = aboutGraph.find((n) => n["@id"] === AGENT_ID);
  assert.ok(team, "#lifestyle-north-realty must exist when includeTeam is true");
  assert.equal(team.address.addressLocality, "Post Falls");
  assert.ok(Array.isArray(team.contactPoint) && team.contactPoint.length > 0);
  assert.deepEqual(agent.affiliation, { "@id": TEAM_ID });
});

test("public/logo.png and public/og-default.jpg exist on disk and app/layout.tsx emits 0 JSON-LD scripts while every page.tsx emits <= 1", () => {
  assert.ok(fs.existsSync(path.join(ROOT, "public/logo.png")), "public/logo.png must exist");
  assert.ok(fs.existsSync(path.join(ROOT, "public/og-default.jpg")), "public/og-default.jpg must exist");

  const layout = fs.readFileSync(path.join(ROOT, "app/layout.tsx"), "utf8");
  assert.equal(
    (layout.match(/application\/ld\+json/g) || []).length,
    0,
    "app/layout.tsx must emit 0 JSON-LD script tags"
  );

  const pages = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name === "page.tsx") pages.push(full);
    }
  }
  walk(path.join(ROOT, "app"));

  for (const page of pages) {
    const src = fs.readFileSync(page, "utf8");
    const scriptCount = (src.match(/application\/ld\+json/g) || []).length;
    const compCount = (src.match(/<HomepageSchema\b/g) || []).length;
    assert.equal(
      scriptCount + compCount,
      1,
      `${page} must emit exactly 1 JSON-LD script (found ${scriptCount + compCount})`
    );
  }
});
