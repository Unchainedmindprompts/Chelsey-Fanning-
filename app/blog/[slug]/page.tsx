import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { getAllPosts, getPostBySlug, type ListingFrontmatter } from "@/lib/blog";
import { generatePageMetadata } from "@/lib/metadata";
import { BASE_URL, resolveImageDimensions } from "@/lib/business";
import {
  AGENT_REF,
  DEFAULT_OG_IMAGE_URL,
  buildArticleNode,
  buildBreadcrumbNode,
  buildFAQNode,
  buildPageGraph,
  buildWebPageNode,
  serializeJsonLd,
  toNorthIdahoIso,
} from "@/lib/schema";
import ReviewCallout from "@/components/blog/ReviewCallout";

export const dynamicParams = false;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return generatePageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${slug}`,
    ogImageUrl: post.imageUrl ?? "/og-default.jpg",
    ogImageAlt: post.imageAlt ?? post.title,
    keywords: post.tags,
  });
}

function buildListingNode(listing: ListingFrontmatter, slug: string): Record<string, unknown> {
  const node: Record<string, unknown> = {
    "@type": "RealEstateListing",
    "@id": `${BASE_URL}/blog/${slug}#listing`,
    name: listing.address,
    datePosted: toNorthIdahoIso(listing.datePosted),
    offers: {
      "@type": "Offer",
      price: String(listing.price),
      priceCurrency: "USD",
      availability:
        listing.status === "active"
          ? "https://schema.org/InStock"
          : "https://schema.org/SoldOut",
      seller: AGENT_REF,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: listing.streetAddress,
      addressLocality: listing.addressLocality,
      addressRegion: listing.addressRegion,
      postalCode: listing.postalCode,
      addressCountry: "US",
    },
    numberOfBedrooms: listing.beds,
    numberOfBathroomsTotal: listing.baths,
    floorSize: { "@type": "QuantitativeValue", value: listing.sqft, unitCode: "FTK" },
    subjectOf: { "@id": `${BASE_URL}/blog/${slug}#article` },
  };
  if (listing.yearBuilt) node.yearBuilt = listing.yearBuilt;
  if (listing.acres) node.lotSize = { "@type": "QuantitativeValue", value: listing.acres, unitText: "acres" };
  if (listing.url) node.url = listing.url;
  if (listing.mlsId) node.identifier = listing.mlsId;
  return node;
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const publishedIso = toNorthIdahoIso(post.date);
  const modifiedIso = toNorthIdahoIso(post.dateModified ?? post.date);

  const formattedDate = new Date(publishedIso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "America/Los_Angeles",
  });

  const pageId = `${BASE_URL}/blog/${post.slug}#webpage`;
  const breadcrumbId = `${BASE_URL}/blog/${post.slug}#breadcrumb`;
  const articleId = `${BASE_URL}/blog/${post.slug}#article`;
  const imageUrl = post.imageUrl ?? DEFAULT_OG_IMAGE_URL;
  const imageDims = resolveImageDimensions(imageUrl);

  const routeNodes: Record<string, unknown>[] = [
    buildWebPageNode({
      path: `/blog/${post.slug}`,
      id: pageId,
      name: post.title,
      description: post.description,
      breadcrumbId,
      imageUrl,
      imageAlt: post.imageAlt ?? post.title,
      mainEntity: { "@id": articleId },
    }),
    buildBreadcrumbNode(breadcrumbId, [
      { name: "Home", url: BASE_URL },
      { name: "Blog", url: `${BASE_URL}/blog` },
      { name: post.title, url: `${BASE_URL}/blog/${post.slug}` },
    ]),
    buildArticleNode({
      title: post.title,
      description: post.description,
      slug: post.slug,
      datePublished: post.date,
      dateModified: post.dateModified,
      imageUrl,
      imageAlt: post.imageAlt,
      about: post.about,
      mentions: post.mentions,
    }),
  ];

  if (post.faqs && post.faqs.length > 0) {
    routeNodes.push(buildFAQNode(post.faqs, `${BASE_URL}/blog/${post.slug}#faq`, pageId));
  }
  if (post.listing) {
    routeNodes.push(buildListingNode(post.listing, post.slug));
  }

  const graph = buildPageGraph(routeNodes);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(graph) }}
      />

      <article style={{ backgroundColor: "var(--color-base)" }}>
        {/* Article header */}
        <header className="pt-36 pb-12" style={{ backgroundColor: "var(--color-base)" }}>
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav className="mb-8 text-sm" aria-label="Breadcrumb">
              <ol className="flex items-center gap-2" style={{ color: "var(--color-muted)" }}>
                <li>
                  <Link href="/" className="hover:underline" style={{ color: "var(--color-primary)" }}>
                    Home
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link href="/blog" className="hover:underline" style={{ color: "var(--color-primary)" }}>
                    Blog
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li className="truncate max-w-xs" aria-current="page">
                  {post.title}
                </li>
              </ol>
            </nav>

            {/* Category */}
            <span
              className="inline-block text-xs font-semibold uppercase tracking-wide px-3 py-1 rounded-full mb-6"
              style={{
                backgroundColor: "rgba(75,94,147,0.12)",
                color: "var(--color-primary-dark)",
              }}
            >
              {post.category}
            </span>

            <h1 className="text-h1 mb-6" style={{ color: "var(--color-charcoal)" }}>
              {post.title}
            </h1>

            <div
              className="flex flex-wrap items-center gap-4 text-sm"
              style={{ color: "var(--color-muted)" }}
            >
              <span>
                By{" "}
                <Link href="/about" className="hover:underline font-medium" style={{ color: "var(--color-primary)" }}>
                  {post.author}
                </Link>
              </span>
              <span>·</span>
              <time dateTime={publishedIso}>{formattedDate}</time>
              <span>·</span>
              <span>{post.readingTime} min read</span>
              {post.dateModified && post.dateModified !== post.date && (
                <span>
                  Updated{" "}
                  <time dateTime={modifiedIso}>
                    {new Date(modifiedIso).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                      timeZone: "America/Los_Angeles",
                    })}
                  </time>
                </span>
              )}
            </div>
          </div>
        </header>

        {post.imageUrl && (
          <div className="max-w-5xl mx-auto px-6 lg:px-8 mb-12">
            <Image
              src={post.imageUrl}
              alt={post.imageAlt ?? post.title}
              width={imageDims.width}
              height={imageDims.height}
              sizes="(max-width: 1024px) 100vw, 960px"
              className="w-full h-auto rounded-2xl"
            />
          </div>
        )}

        {/* Article body — split at FAQ heading to inject ReviewCallout */}
        {(() => {
          const FAQ_HEADING = "## Frequently Asked Questions";
          const splitIdx = post.content.indexOf(FAQ_HEADING);
          const bodyContent = splitIdx !== -1 ? post.content.slice(0, splitIdx) : post.content;
          const faqContent = splitIdx !== -1 ? post.content.slice(splitIdx) : null;

          const mdxOptions = { mdxOptions: { remarkPlugins: [remarkGfm] } };

          return (
            <div className="max-w-3xl mx-auto px-6 lg:px-8 pb-24 prose prose-lg">
              <MDXRemote source={bodyContent} options={mdxOptions} />

              {post.reviewSource && <ReviewCallout review={post.reviewSource} />}

              {faqContent && <MDXRemote source={faqContent} options={mdxOptions} />}
            </div>
          );
        })()}

        {/* Post footer */}
        <div
          className="border-t"
          style={{ borderColor: "rgba(196,185,172,0.3)", backgroundColor: "var(--color-surface)" }}
        >
          <div className="max-w-3xl mx-auto px-6 lg:px-8 py-12">
            <div
              className="rounded-2xl p-8 flex flex-col md:flex-row items-start md:items-center gap-6"
              style={{
                backgroundColor: "var(--color-primary)",
                color: "var(--color-white)",
              }}
            >
              <div className="flex-1">
                <p className="text-xl font-semibold mb-2">
                  Questions about buying or selling in North Idaho?
                </p>
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.92)" }}>
                  I&apos;m always happy to talk — no pressure, no scripts.
                </p>
              </div>
              <Link
                href="/contact"
                className="flex-shrink-0 px-6 py-3 rounded-full font-semibold text-sm transition-all hover:opacity-90"
                style={{
                  backgroundColor: "var(--color-white)",
                  color: "var(--color-primary)",
                }}
              >
                Let&apos;s Talk
              </Link>
            </div>

            <div className="mt-8 text-center">
              <Link
                href="/blog"
                className="text-sm font-medium hover:underline"
                style={{ color: "var(--color-primary)" }}
              >
                ← Back to all posts
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
