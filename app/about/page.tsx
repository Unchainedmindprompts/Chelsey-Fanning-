import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  BASE_URL,
  BROKERAGE_URL,
  LICENSE_NUMBER,
  PROFILE_LINKS,
  TEAM_NAME,
} from "@/lib/business";
import { generatePageMetadata } from "@/lib/metadata";
import SectionWrapper from "@/components/ui/SectionWrapper";
import ContactCTA from "@/components/sections/ContactCTA";
import {
  AGENT_REF,
  buildBreadcrumbNode,
  buildPageGraph,
  buildWebPageNode,
  serializeJsonLd,
} from "@/lib/schema";

export const metadata: Metadata = generatePageMetadata({
  title: "About Chelsey Fanning",
  description:
    "Meet Chelsey Fanning — a REALTOR® with eXp Realty who calls Post Falls, Idaho home. Learn about her approach, her values, and why first-time buyers are her favorite clients.",
  path: "/about",
  ogImageUrl: "/chelsea-about.jpeg",
  ogImageAlt: "Chelsey Fanning, REALTOR® — Post Falls, Idaho",
  keywords: ["Chelsey Fanning realtor bio", "Post Falls Idaho real estate agent", "eXp Realty Post Falls"],
});

const VALUES = [
  {
    title: "Honesty, Always",
    body: "I'll never tell you what you want to hear just to make a deal happen. If a house has problems, if the price is off, if the timing isn't right — you'll know it from me first. You deserve the truth.",
  },
  {
    title: "Genuine Responsiveness",
    body: "Real estate moves fast. I return calls and messages the same day, every time. You shouldn't have to chase down your agent when it matters most.",
  },
  {
    title: "Care Beyond the Close",
    body: "My job doesn't end at closing. Many of my clients become friends. I'm genuinely invested in your experience, not just your transaction.",
  },
];

export default function AboutPage() {
  const breadcrumbId = `${BASE_URL}/about#breadcrumb`;
  const graph = buildPageGraph(
    [
      buildWebPageNode({
        path: "/about",
        type: "ProfilePage",
        name: "About Chelsey Fanning — REALTOR® in Post Falls, Idaho",
        description:
          "Meet Chelsey Fanning, a licensed Idaho REALTOR® (SP47170) since 2018 with eXp Realty and Lifestyle North Realty in Post Falls, Idaho.",
        breadcrumbId,
        imageUrl: "/chelsea-about.jpeg",
        imageAlt: "Chelsey Fanning, REALTOR® — Post Falls, Idaho",
        mainEntity: AGENT_REF,
        about: AGENT_REF,
      }),
      buildBreadcrumbNode(breadcrumbId, [
        { name: "Home", url: BASE_URL },
        { name: "About" },
      ]),
    ],
    { includeTeam: true }
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(graph) }}
      />

      {/* Hero section */}
      <section className="pt-36 pb-20" style={{ backgroundColor: "var(--color-base)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Photo */}
            <div className="order-last lg:order-first relative">
              <div className="relative aspect-[3/4] max-w-md mx-auto lg:mx-0 rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/chelsea-about.jpeg"
                  alt="Chelsey Fanning, REALTOR® — Post Falls, Idaho"
                  fill
                  priority
                  sizes="(max-width: 1024px) 80vw, 40vw"
                  className="object-cover object-center"
                />
              </div>
            </div>

            {/* Content */}
            <div>
              <p
                className="text-sm font-semibold tracking-widest uppercase mb-4"
                style={{ color: "var(--color-primary)" }}
              >
                My Story
              </p>
              <h1 className="text-h1 mb-6" style={{ color: "var(--color-charcoal)" }}>
                I&apos;m Chelsey. I Help People Find Home.
              </h1>
              <div className="space-y-5 text-base leading-relaxed" style={{ color: "var(--color-text)" }}>
                <p>
                  I became a real estate agent because I genuinely believe that where you live
                  shapes everything — your mornings, your kids&apos; futures, your daily sense of
                  belonging. That&apos;s not a small thing, and I don&apos;t treat it like one.
                </p>
                <p>
                  I&apos;ve been licensed since 2018, helping buyers and sellers across North Idaho,
                  and I still get excited about every single transaction. Closing day hasn&apos;t gotten
                  old. Watching a first-time buyer get their keys? That never gets old.
                </p>
                <p>
                  First-time buyers are — honestly — my favorite clients. I know that&apos;s not what
                  most agents say, but I mean it. There&apos;s something about walking someone through
                  the biggest financial decision of their life and watching them realize they can do
                  this — it&apos;s the best part of my job.
                </p>
                <p>
                  I also work with move-up buyers, sellers, and clients in the luxury market. Every
                  transaction is different, and every client gets the same level of dedication. My
                  business is almost entirely built on referrals — which tells me I&apos;m doing something right.
                </p>
                <p>
                  I&apos;m based in Post Falls, which means I know this area the way only a local can.
                  If you want an agent who actually lives here, loves it here, and knows the difference
                  between neighborhoods, schools, and what&apos;s coming to market before it&apos;s listed
                  — let&apos;s talk.
                </p>
              </div>

              <div className="mt-8">
                <p className="text-sm font-medium" style={{ color: "var(--color-muted)" }}>
                  Licensed with{" "}
                  <a
                    href={BROKERAGE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold hover:underline"
                    style={{ color: "var(--color-primary)" }}
                  >
                    eXp Realty
                  </a>
                  {" · "}
                  <a
                    href={PROFILE_LINKS.team}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                    style={{ color: "var(--color-primary)" }}
                  >
                    View my team profile and listings →
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionWrapper background="surface">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-h2 mb-5">Experience you can look into</h2>
          <p className="text-base leading-relaxed mb-5" style={{ color: "var(--color-text)" }}>
            Licensed since 2018, I work with eXp Realty and {TEAM_NAME}. My work includes first
            homes, relocation, land purchases and helping homeowners sell and move on to their next
            chapter.
          </p>
          <dl className="grid sm:grid-cols-2 gap-6 mb-6">
            <div>
              <dt className="font-semibold">Idaho real estate license</dt>
              <dd>
                {LICENSE_NUMBER} ·{" "}
                <a
                  href={PROFILE_LINKS.licenseSearch}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                  style={{ color: "var(--color-primary-dark)" }}
                >
                  Idaho license lookup
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold">Team affiliation</dt>
              <dd>
                <a
                  href={PROFILE_LINKS.team}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                  style={{ color: "var(--color-primary-dark)" }}
                >
                  {TEAM_NAME}, brokered by eXp Realty
                </a>
              </dd>
            </div>
          </dl>
          <div className="flex flex-wrap gap-6 text-sm font-semibold">
            <Link href="/experience" className="underline" style={{ color: "var(--color-primary-dark)" }}>
              Explore recent work →
            </Link>
            <Link href="/testimonials" className="underline" style={{ color: "var(--color-primary-dark)" }}>
              Read client and professional feedback →
            </Link>
            <a
              href={PROFILE_LINKS.realtor}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
              style={{ color: "var(--color-primary-dark)" }}
            >
              View Realtor.com profile →
            </a>
          </div>
        </div>
      </SectionWrapper>

      {/* Values section */}
      <SectionWrapper background="surface">
        <div className="text-center mb-14">
          <h2 className="text-h2" style={{ color: "var(--color-charcoal)" }}>
            What I Stand For
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {VALUES.map((value) => (
            <div
              key={value.title}
              className="rounded-2xl p-8"
              style={{
                backgroundColor: "var(--color-white)",
                border: "1px solid rgba(196,185,172,0.3)",
              }}
            >
              <h3 className="text-h4 mb-4" style={{ color: "var(--color-charcoal)" }}>
                {value.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--color-text)" }}>
                {value.body}
              </p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper background="base">
        <div className="max-w-2xl mx-auto text-center">
          <p
            className="text-base leading-relaxed italic"
            style={{ color: "var(--color-muted)", fontSize: "1.1rem" }}
          >
            &ldquo;I became a realtor because I love people, and I love North Idaho. Getting to
            combine both every day? That&apos;s the job.&rdquo;
          </p>
          <p className="mt-3 text-sm font-semibold" style={{ color: "var(--color-charcoal)" }}>
            — Chelsey Fanning
          </p>
        </div>
      </SectionWrapper>

      <ContactCTA />
    </>
  );
}
