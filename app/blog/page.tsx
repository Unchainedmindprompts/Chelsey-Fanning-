import type { Metadata } from "next";
import BlogGrid from "@/components/blog/BlogGrid";
import { generatePageMetadata } from "@/lib/metadata";
import { getAllPosts } from "@/lib/blog";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { BASE_URL } from "@/lib/business";
import {
  AGENT_REF,
  BUSINESS_REF,
  buildBreadcrumbNode,
  buildPageGraph,
  buildWebPageNode,
  serializeJsonLd,
  toNorthIdahoIso,
} from "@/lib/schema";

export const metadata: Metadata = generatePageMetadata({
  title: "North Idaho Real Estate Blog",
  description:
    "Insights, market updates, and advice for buyers and sellers in Post Falls, Coeur d'Alene, and all of North Idaho — from REALTOR® Chelsey Fanning.",
  path: "/blog",
  keywords: ["North Idaho real estate blog", "Post Falls housing market", "first time buyer tips Idaho"],
});

export default function BlogPage() {
  const posts = getAllPosts();
  const breadcrumbId = `${BASE_URL}/blog#breadcrumb`;
  const graph = buildPageGraph([
    buildWebPageNode({
      path: "/blog",
      type: ["Blog", "CollectionPage"],
      name: "North Idaho Real Estate Blog — Chelsey Fanning REALTOR®",
      description:
        "Honest takes on the North Idaho market, practical advice for buyers and sellers, and genuine local perspective.",
      breadcrumbId,
      extra: {
        author: AGENT_REF,
        blogPost: posts.map((p) => ({
          "@type": "BlogPosting",
          "@id": `${BASE_URL}/blog/${p.slug}#article`,
          headline: p.title,
          description: p.description,
          url: `${BASE_URL}/blog/${p.slug}`,
          datePublished: toNorthIdahoIso(p.date),
          dateModified: toNorthIdahoIso(p.dateModified ?? p.date),
          author: AGENT_REF,
          publisher: BUSINESS_REF,
        })),
      },
    }),
    buildBreadcrumbNode(breadcrumbId, [
      { name: "Home", url: BASE_URL },
      { name: "Blog" },
    ]),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(graph) }}
      />

      {/* Page hero */}
      <section className="pt-36 pb-16" style={{ backgroundColor: "var(--color-base)" }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <p
            className="text-sm font-semibold tracking-widest uppercase mb-4"
            style={{ color: "var(--color-primary)" }}
          >
            Local Knowledge
          </p>
          <h1 className="text-h1 mb-6" style={{ color: "var(--color-charcoal)" }}>
            North Idaho Real Estate Blog
          </h1>
          <p
            className="text-lg leading-relaxed max-w-2xl mx-auto"
            style={{ color: "var(--color-text)" }}
          >
            Honest takes on the North Idaho market, practical advice for buyers and sellers, and
            genuine local perspective — no fluff, no clickbait.
          </p>
        </div>
      </section>

      {/* Blog posts grid */}
      <SectionWrapper background="surface">
        <BlogGrid
          posts={posts.map(
            ({ slug, title, description, category, imageUrl, imageAlt, readingTime, date }) => ({
              slug,
              title,
              description,
              category,
              imageUrl,
              imageAlt,
              readingTime,
              date,
            })
          )}
        />
      </SectionWrapper>
    </>
  );
}
