import Link from "next/link";
import { generatePageMetadata } from "@/lib/metadata";
import {
  BASE_URL,
  IDX_SEARCH_URLS,
  PROFILE_CHECKED_LABEL,
  PROFILE_LINKS,
  RECENT_WORK,
} from "@/lib/business";
import {
  AGENT_REF,
  buildBreadcrumbNode,
  buildPageGraph,
  buildWebPageNode,
  serializeJsonLd,
} from "@/lib/schema";
import SectionWrapper from "@/components/ui/SectionWrapper";
import ContactCTA from "@/components/sections/ContactCTA";

export const metadata = generatePageMetadata({
  title: "Recent Work & Listings",
  description:
    "Explore Chelsey Fanning's recent buyer and seller representation in North Idaho, live MLS listing search links, and professional background.",
  path: "/experience",
});

export default function ExperiencePage() {
  const breadcrumbId = `${BASE_URL}/experience#breadcrumb`;
  const schema = buildPageGraph(
    [
      buildWebPageNode({
        path: "/experience",
        type: "CollectionPage",
        name: "Chelsey Fanning — Recent Work & Listings",
        description:
          "Selected closed North Idaho real estate transactions and live MLS listing sources for REALTOR® Chelsey Fanning.",
        breadcrumbId,
        about: AGENT_REF,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: RECENT_WORK.map((work, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "CreativeWork",
              "@id": `${BASE_URL}/experience#${work.id}`,
              name: `${work.address}, ${work.city} — ${work.role}`,
              description: `Closed ${work.dateLabel}. ${work.role} by Chelsey Fanning.`,
              about: AGENT_REF,
              citation: [PROFILE_LINKS.realtor, PROFILE_LINKS.homes],
            },
          })),
        },
      }),
      buildBreadcrumbNode(breadcrumbId, [
        { name: "Home", url: BASE_URL },
        { name: "Recent Work" },
      ]),
    ],
    { onExperiencePage: true }
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
      />
      <section className="pt-36 pb-16" style={{ backgroundColor: "var(--color-base)" }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <p
            className="text-sm font-semibold uppercase tracking-widest mb-4"
            style={{ color: "var(--color-primary)" }}
          >
            Experience in North Idaho
          </p>
          <h1 className="text-h1 mb-6">Local homes. Different goals. Personal attention.</h1>
          <p className="text-lg leading-relaxed">
            From a first home in Post Falls to a sale in Coeur d&apos;Alene, each move comes with its
            own decisions. Here are selected examples of Chelsey&apos;s recent work, with links to
            the public records behind them.
          </p>
          <p className="text-sm mt-5" style={{ color: "var(--color-muted)" }}>
            Public profiles checked {PROFILE_CHECKED_LABEL}. Selected transactions, not a complete
            career total.
          </p>
        </div>
      </section>
      <SectionWrapper background="surface">
        <h2 className="text-h2 mb-8">Recently closed</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {RECENT_WORK.map((work) => (
            <article
              key={work.id}
              id={work.id}
              className="rounded-2xl p-8 border"
              style={{
                backgroundColor: "var(--color-white)",
                borderColor: "rgba(196,185,172,0.3)",
              }}
            >
              <p
                className="text-xs font-semibold uppercase tracking-widest mb-4"
                style={{ color: "var(--color-primary)" }}
              >
                {work.role}
              </p>
              <h3 className="text-h3 mb-2">{work.address}</h3>
              <p className="mb-4">{work.city}, Idaho</p>
              <p className="text-sm mb-5">
                Closed <time dateTime={work.closed}>{work.dateLabel}</time>
              </p>
              <div className="flex flex-wrap gap-4 text-sm underline">
                <a
                  href={PROFILE_LINKS.realtor}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--color-primary)" }}
                >
                  Realtor.com sales history
                </a>
                <a
                  href={PROFILE_LINKS.homes}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--color-primary)" }}
                >
                  Homes.com transaction history
                </a>
              </div>
            </article>
          ))}
        </div>
      </SectionWrapper>
      <SectionWrapper background="base">
        <div className="max-w-3xl">
          <h2 className="text-h2 mb-5">Looking for something on the market?</h2>
          <p className="leading-relaxed mb-5">
            Search live North Idaho MLS listings directly through Chelsey&apos;s eXp Realty IDX
            portal, or view her active and sold history on public real estate directories.
          </p>
          <div className="flex flex-wrap gap-4 mb-10">
            <a
              href={IDX_SEARCH_URLS.allNorthIdaho}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full px-6 py-3 text-sm font-semibold"
              style={{ backgroundColor: "var(--color-primary)", color: "white" }}
            >
              Search Live North Idaho Listings →
            </a>
            <a
              href={PROFILE_LINKS.team}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full px-6 py-3 border text-sm font-semibold"
              style={{ borderColor: "var(--color-primary)", color: "var(--color-primary)" }}
            >
              View Team Agent Profile →
            </a>
            <a
              href={PROFILE_LINKS.realtor}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full px-6 py-3 border text-sm font-semibold"
              style={{ borderColor: "var(--color-primary)", color: "var(--color-primary)" }}
            >
              See Realtor.com Profile →
            </a>
          </div>
          <h2 className="text-h3 mb-4">The people behind the transactions</h2>
          <p className="leading-relaxed mb-4">
            An address only tells part of the story. Clients describe the communication, preparation
            and follow-through that helped them make their move.
          </p>
          <div className="flex flex-wrap gap-6 underline font-semibold" style={{ color: "var(--color-primary)" }}>
            <Link href="/testimonials">Read the reviews →</Link>
            <Link href="/about">Meet Chelsey →</Link>
          </div>
        </div>
      </SectionWrapper>
      <ContactCTA />
    </>
  );
}
