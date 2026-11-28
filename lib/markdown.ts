import blogManifest from "./blog-markdown-index.json" with { type: "json" };
import {
  AGENT_NAME,
  AGENT_TITLE,
  AGGREGATE_RATING,
  BASE_URL,
  BROKERAGE_NAME,
  BROKERAGE_URL,
  EMAIL,
  IDX_SEARCH_URLS,
  LICENSE_ISSUER,
  LICENSE_NUMBER,
  LICENSE_SEARCH_URL,
  LICENSED_SINCE,
  PHONE,
  PROFILE_CHECKED_LABEL,
  PROFILE_LINKS,
  RECENT_WORK,
  SERVICE_AREA_SUMMARY,
  SERVICE_AREAS,
  TEAM_NAME,
  TESTIMONIALS,
  ZILLOW_REVIEW_SNAPSHOT,
} from "./business.ts";

export interface BlogManifestEntry {
  slug: string;
  title: string;
  description: string;
  date: string;
  dateModified: string;
  category: string;
  author: string;
  markdownBody: string;
}

const BLOG_ENTRIES = blogManifest as BlogManifestEntry[];
const BLOG_BY_SLUG = new Map<string, BlogManifestEntry>(
  BLOG_ENTRIES.map((e) => [e.slug, e])
);

const NON_NEGOTIATED_EXT =
  /\.(?:png|jpe?g|webp|avif|svg|gif|mp4|webm|pdf|xml|json|txt|css|js|mjs|ico|woff2?|map|webmanifest)$/i;

export function isNegotiablePath(pathname: string): boolean {
  if (
    pathname.startsWith("/api/") ||
    pathname === "/api" ||
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/.well-known/") ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    pathname === "/agent.json" ||
    pathname === "/agents.json"
  ) {
    return false;
  }
  if (pathname.endsWith(".md")) return true;
  return !NON_NEGOTIATED_EXT.test(pathname);
}

/**
 * RFC 9110 Accept header quality-value check for `text/markdown`.
 * Returns true only when `text/markdown` (or `text/x-markdown`) is requested with q > 0
 * and preferred over (or listed before an equal-q) `text/html` / `application/xhtml+xml`.
 */
export function prefersMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;
  let mdQ = -1;
  let mdPos = Infinity;
  let htmlQ = -1;
  let htmlPos = Infinity;

  const ranges = acceptHeader.split(",");
  for (let i = 0; i < ranges.length; i++) {
    const parts = ranges[i]
      .trim()
      .split(";")
      .map((s) => s.trim());
    const mediaType = parts[0]?.toLowerCase();
    if (!mediaType) continue;
    let q = 1;
    for (let j = 1; j < parts.length; j++) {
      const [k, v] = parts[j].split("=").map((s) => s.trim());
      if (k?.toLowerCase() === "q" && v !== undefined) {
        const parsed = Number.parseFloat(v);
        if (!Number.isNaN(parsed)) q = parsed;
      }
    }
    if (mediaType === "text/markdown" || mediaType === "text/x-markdown") {
      if (q > mdQ) {
        mdQ = q;
        mdPos = i;
      }
    } else if (mediaType === "text/html" || mediaType === "application/xhtml+xml") {
      if (q > htmlQ) {
        htmlQ = q;
        htmlPos = i;
      }
    }
  }

  if (mdQ <= 0) return false;
  if (htmlQ < 0) return true;
  if (mdQ > htmlQ) return true;
  if (mdQ === htmlQ) return mdPos < htmlPos;
  return false;
}

function frontmatter(meta: Record<string, string>, body: string): string {
  const lines = ["---"];
  for (const [k, v] of Object.entries(meta)) {
    lines.push(`${k}: ${JSON.stringify(v)}`);
  }
  lines.push("---", "", body.trim(), "");
  return lines.join("\n");
}

function normalizePath(rawPathname: string): string {
  let p = rawPathname.trim();
  if (p.endsWith(".md")) {
    p = p.slice(0, -3);
  }
  if (p === "/index" || p === "") return "/";
  if (p.length > 1 && p.endsWith("/")) {
    p = p.slice(0, -1);
  }
  return p;
}

const AREA_GUIDES: Record<
  string,
  {
    city: string;
    title: string;
    description: string;
    snapshot: string[];
    idxUrl: string;
    overview: string;
    neighborhoods: string;
    growth: string;
    schools: string;
    buyers: string;
  }
> = {
  "post-falls": {
    city: "Post Falls",
    title: "Buying or Selling a Home in Post Falls, Idaho",
    description:
      "A local realtor's guide to the Post Falls market — neighborhoods, new construction, schools, and what it's really like to buy or sell here.",
    snapshot: [
      "Median Sale Price: ~$525,000 (3 months ending May 2026; up ~4% YoY)",
      "Avg. Days on Market: 14 days (among the fastest in Kootenai County)",
      "Months of Supply: 1.85 mo. (single-family homes, early 2026)",
      "Median Price / Sq. Ft.: ~$283",
    ],
    idxUrl: IDX_SEARCH_URLS.postFalls,
    overview:
      "Post Falls sits on the Spokane River roughly 20 minutes east of Spokane on I-90, making it the closest North Idaho town to Spokane and a top choice for commuter and value-minded buyers.",
    neighborhoods:
      "Key pockets include Riverbend (attainable entry/move-up), Tullamore (~900-home master-planned community with park), South Shore and Spokane River waterfront (higher tier), Crown Reserve (148-lot first phase approved in 2025), and The Parkllyn (Architerra family community with three parks and pickleball courts, starting mid-$450,000s).",
    growth:
      "Major pipeline projects include Millworx (50-acre riverfront mixed-use redevelopment with ~700 planned homes), The Arc (attainable homes opened late 2025 starting around $375,000), the ID-41/I-90 and SH-53/Pleasant View interchanges, and a regional medical campus on SH-41.",
    schools:
      "Served by Post Falls School District 273 (~12 schools, ~6,000 students), anchored by Post Falls High School.",
    buyers:
      "Draws value-minded families, first-time buyers, and Spokane commuters trading Coeur d'Alene's lakefront price premium for newer inventory and direct I-90 access.",
  },
  "coeur-dalene": {
    city: "Coeur d'Alene",
    title: "Buying or Selling a Home in Coeur d'Alene, Idaho",
    description:
      "A local realtor's honest guide to the Coeur d'Alene market — lakefront and downtown neighborhoods, schools, new construction, and what it takes to buy or sell here.",
    snapshot: [
      "Median Sale Price: ~$575,000 (May 2026; essentially flat YoY)",
      "Avg. Days on Market: ~30 days",
      "Median Price / Sq. Ft.: ~$323 (up ~4% YoY)",
    ],
    idxUrl: IDX_SEARCH_URLS.coeurDalene,
    overview:
      "Coeur d'Alene sits on the north shore of 25-mile Lake Coeur d'Alene with a walkable Sherman Avenue downtown, resort boardwalk, Tubbs Hill trails, and North Idaho College — making it North Idaho's flagship lifestyle market.",
    neighborhoods:
      "Key neighborhoods include the Garden District (early-1900s Craftsman bungalows south of downtown), Sanders Beach (lakeside cottages and custom builds), Fort Grounds (historic Fort Sherman pocket near NIC and Centennial Trail), Riverstone (contemporary mixed-use), Downtown core, and Southeast Hillside luxury estates.",
    growth:
      "Headline expansion includes the Coeur d'Alene National Reserve (~$165M luxury golf expansion along the Tom Weiskopf course) and ongoing mixed-use infill around Riverstone.",
    schools:
      "Served by Coeur d'Alene School District 271 (~9,600 students), including Sorensen Magnet School, Coeur d'Alene Charter Academy, and Canfield Middle.",
    buyers:
      "Draws relocating out-of-state buyers, walkability seekers, and lakefront/luxury buyers willing to pay a premium for direct lake and downtown access (~30 miles east of Spokane).",
  },
  hayden: {
    city: "Hayden",
    title: "Buying or Selling a Home in Hayden, Idaho",
    description:
      "A local realtor's guide to Hayden, Idaho — Hayden Lake waterfront, gated golf communities, larger-lot neighborhoods, schools, and current market conditions.",
    snapshot: [
      "Median Sale Price: ~$520,000 (3 months ending May 2026; up ~2% YoY; average skewed higher by lake/luxury sales)",
      "Avg. Days on Market: ~24 days",
      "Median Price / Sq. Ft.: ~$314",
    ],
    idxUrl: IDX_SEARCH_URLS.hayden,
    overview:
      "Hayden sits just north of Coeur d'Alene along US-95 and Hayden Lake, anchored by Honeysuckle Beach, English Point trails, Hayden Lake Country Club, Avondale Golf Course, and larger-lot neighborhoods.",
    neighborhoods:
      "Key communities include Forest Hills (0.5–1 acre luxury lots near Honeysuckle Beach), The Falls (north shore Hayden Lake with private dock), Bear Creek Estates, Rimrock Meadows, Avondale on Hayden, and master-planned Hayden Canyon.",
    growth:
      "New construction ranges from low-maintenance HOA communities like Honeysuckle Glade (high $500Ks) to custom luxury builds in Trail Ridge ($800K–$900K+).",
    schools: "Served by Coeur d'Alene School District 271.",
    buyers:
      "Draws move-up and luxury buyers seeking Hayden Lake recreation, golf communities, and half-acre+ lots without downtown CDA tourist congestion.",
  },
  rathdrum: {
    city: "Rathdrum",
    title: "Buying or Selling a Home in Rathdrum, Idaho",
    description:
      "A local realtor's guide to Rathdrum, Idaho — new-construction subdivisions, acreage, schools, commute, and current market conditions on the Rathdrum Prairie.",
    snapshot: [
      "Median Sale Price: ~$530,000 (3 months ending May 2026; trending up YoY)",
      "Avg. Days on Market: ~30 days",
      "Median Price / Sq. Ft.: ~$314",
    ],
    idxUrl: IDX_SEARCH_URLS.rathdrum,
    overview:
      "Rathdrum is Kootenai County's prairie community beneath Rathdrum Mountain (~32 miles east of Spokane along widening SH-41), prized for larger lots, rural acreage, and newer subdivisions.",
    neighborhoods:
      "Notable communities include Trossicks and Hollice Woods (starting in the $450Ks), Atlas @ Trossicks, Brookshire and Brookshire South, plus pipeline projects such as Aristad and Solara.",
    growth:
      "Active new construction paired with SH-41 four-lane widening toward Post Falls and careful city annexation oversight.",
    schools:
      "Served by Lakeland Joint School District 272 (Betty Kiefer & John Brown Elementary, Lakeland Middle, Lakeland High).",
    buyers:
      "Draws families, retirees, remote workers, and out-of-state buyers prioritizing space, shop-ready parcels, and value over immediate I-90 proximity.",
  },
  "spirit-lake": {
    city: "Spirit Lake",
    title: "Buying or Selling a Home in Spirit Lake, Idaho",
    description:
      "A local realtor's guide to Spirit Lake, Idaho — a historic small lake town with waterfront and rural acreage at North Idaho's more approachable price points.",
    snapshot: [
      "Typical Home Value: mid-$500,000s (wide range: mid-$400Ks–mid-$700Ks based on acreage and lake frontage)",
      "Avg. Days on Market: 40+ days (smaller, property-specific rural market)",
    ],
    idxUrl: IDX_SEARCH_URLS.spiritLake,
    overview:
      "Spirit Lake is a historic 1908 timber and lake town at the north end of the Highway 41 corridor (~10 miles north of Rathdrum, ~55 minutes from Spokane), centered on a 4.5-mile lake with public beach and boat ramp.",
    neighborhoods:
      "Includes Spirit Shores (secondary waterfront near downtown and the boat ramp), treed 5-acre parcels, shop-and-land packages, and scarce true lake-frontage homes.",
    growth:
      "Primarily custom land/shop builds and rural parcels where private well, septic, road maintenance, and parcel-specific valuation matter far more than town-wide medians.",
    schools: "Served by Lakeland Joint School District 272, including Timberlake Senior High.",
    buyers:
      "Draws buyers seeking a quieter small-town lake and recreation lifestyle, room for outbuildings/shops or animals, and buildable North Idaho land.",
  },
};

export function renderMarkdownForPath(rawPathname: string): { status: number; body: string } {
  const route = normalizePath(rawPathname);

  if (route === "/") {
    const body = [
      `# ${AGENT_NAME} — North Idaho Real Estate, Done Right`,
      "",
      `**${AGENT_NAME}** is a licensed Idaho ${AGENT_TITLE} (${LICENSE_ISSUER} License **${LICENSE_NUMBER}**, licensed since ${LICENSED_SINCE}) affiliated with **${BROKERAGE_NAME}** in Post Falls, Idaho.`,
      "",
      `- **Phone / Text:** ${PHONE}`,
      `- **Email:** ${EMAIL}`,
      `- **Service Area:** ${SERVICE_AREA_SUMMARY} (Post Falls, Coeur d'Alene, Hayden, Rathdrum, Spirit Lake, Kootenai County)`,
      `- **Live MLS/IDX Property Search:** [Browse Active North Idaho Listings](${IDX_SEARCH_URLS.allNorthIdaho})`,
      `- **Contact Policy:** Submitting a website inquiry, email, or phone call initiates a personal conversation — never an automated booking or representation contract.`,
      "",
      "## Core Real Estate Services",
      `- **[Buyer Representation](${BASE_URL}/buyers):** First-time homebuyers, move-up families, cross-country relocations, rural acreage (well/septic due diligence), and luxury homes across North Idaho.`,
      `- **[Seller Representation](${BASE_URL}/sellers):** Comparative market analysis, honest pricing strategy, staging guidance, professional photography, MLS syndication, and skilled contract-to-close negotiation.`,
      `- **[Recent Work & Closed Examples](${BASE_URL}/experience):** Selected North Idaho buyer and seller closings verified against public records (checked ${PROFILE_CHECKED_LABEL}).`,
      `- **[Client & Peer Reviews](${BASE_URL}/testimonials):** ${ZILLOW_REVIEW_SNAPSHOT.rating}/5.0 on Zillow (${ZILLOW_REVIEW_SNAPSHOT.count} reviews checked ${PROFILE_CHECKED_LABEL}) and ${AGGREGATE_RATING.ratingValue}/5.0 across ${AGGREGATE_RATING.reviewCount} recorded Google ratings (April 2026 snapshot).`,
      "",
      "## North Idaho Community Guides & Live MLS Searches",
      ...SERVICE_AREAS.map(
        (a) =>
          `- **[${a.name}, ID Market Guide](${a.url})** · [Live ${a.name} MLS Listings](${a.idxUrl})`
      ),
      "",
      "## Key Links",
      `- [About Chelsey Fanning](${BASE_URL}/about)`,
      `- [North Idaho Real Estate Blog (${BLOG_ENTRIES.length} Guides)](${BASE_URL}/blog)`,
      `- [Contact Chelsey Fanning](${BASE_URL}/contact)`,
      `- [Privacy Policy & Idaho Real Estate Disclosures](${BASE_URL}/privacy)`,
      `- [AI Agent Instructions (llms.txt)](${BASE_URL}/llms.txt)`,
    ].join("\n");

    return {
      status: 200,
      body: frontmatter(
        {
          title: `${AGENT_NAME} | Realtor in Post Falls, Idaho | ${BROKERAGE_NAME}`,
          description:
            "Chelsey Fanning is a trusted REALTOR® with eXp Realty serving buyers and sellers across Post Falls, Coeur d'Alene, Hayden, Rathdrum, Spirit Lake, and North Idaho.",
          canonical: BASE_URL,
        },
        body
      ),
    };
  }

  if (route === "/about") {
    const body = [
      `# About ${AGENT_NAME} — I Help People Find Home`,
      "",
      `Licensed in Idaho since ${LICENSED_SINCE} (License **${LICENSE_NUMBER}** · [Idaho Real Estate Commission Lookup](${LICENSE_SEARCH_URL})), I work with **${BROKERAGE_NAME}** and **${TEAM_NAME}** out of Post Falls, Idaho.`,
      "",
      "## Approach & Values",
      "1. **Honesty, Always:** Candid feedback on property condition, pricing, and market timing — never telling a client what they want to hear just to close a transaction.",
      "2. **Genuine Responsiveness:** Same-day replies to calls, texts, and emails so clients never have to chase their agent.",
      "3. **Care Beyond the Close:** Referral-built practice serving first-time buyers (a personal favorite), relocating families, rural land buyers, move-up homeowners, and luxury clients.",
      "",
      "## Credentials & Public Profiles",
      `- **Idaho License:** ${LICENSE_NUMBER} (${LICENSE_ISSUER})`,
      `- **Brokerage:** [${BROKERAGE_NAME}](${BROKERAGE_URL})`,
      `- **Team Affiliation:** [${TEAM_NAME}, brokered by eXp Realty](${PROFILE_LINKS.team})`,
      `- **Realtor.com Profile:** ${PROFILE_LINKS.realtor}`,
      `- **Zillow Profile:** ${PROFILE_LINKS.zillow}`,
      `- **Contact:** ${PHONE} · ${EMAIL} · [Start a Conversation](${BASE_URL}/contact)`,
    ].join("\n");

    return {
      status: 200,
      body: frontmatter(
        {
          title: `About ${AGENT_NAME} | REALTOR® in Post Falls, ID`,
          description:
            "Meet Chelsey Fanning — licensed Idaho REALTOR® (SP47170) since 2018 with eXp Realty and Lifestyle North Realty in Post Falls, Idaho.",
          canonical: `${BASE_URL}/about`,
        },
        body
      ),
    };
  }

  if (route === "/buyers") {
    const body = [
      "# Buying a Home in Post Falls & North Idaho",
      "",
      `${AGENT_NAME} guides first-time buyers, relocating out-of-state buyers, acreage buyers, and move-up homeowners across Post Falls, Coeur d'Alene, Hayden, Rathdrum, and Spirit Lake.`,
      "",
      `- **Browse All Active North Idaho MLS Listings:** ${IDX_SEARCH_URLS.allNorthIdaho}`,
      ...SERVICE_AREAS.map((a) => `- **${a.name}, ID Active Listings:** ${a.idxUrl}`),
      "",
      "## 7-Step Buying Process",
      "1. **Let's Talk First:** Phone or coffee consultation on timeline, budget, wish list, and commute/school priorities.",
      "2. **Get Pre-Approved:** Connect with trusted North Idaho local lenders or align existing financing.",
      "3. **Find the Right Homes:** Custom MLS search (catching remarks portal checkboxes miss, such as shop bays, acreage, or new builds).",
      "4. **Tour & Evaluate:** Candid in-person or live video walkthroughs for local and out-of-state buyers.",
      "5. **Make a Smart Offer:** Comparable sales analysis and strategic offer structuring.",
      "6. **Inspection & Due Diligence:** Home, well flow/water quality, septic, and county zoning verification.",
      "7. **Close & Celebrate:** Coordinated signing through key handoff.",
      "",
      "## Buyer Representation & Compensation (NAR Rules)",
      "Before touring homes, buyers review and sign a written Buyer Representation Agreement spelling out representation terms and compensation transparently. Seller concessions toward buyer agent compensation remain negotiable case by case.",
      "",
      `- **Start the Conversation:** [${BASE_URL}/contact](${BASE_URL}/contact) · ${PHONE} · ${EMAIL}`,
    ].join("\n");

    return {
      status: 200,
      body: frontmatter(
        {
          title: "Home Buyers in Post Falls & North Idaho",
          description:
            "Step-by-step North Idaho buyer representation, live city MLS search links, and buyer FAQs with REALTOR® Chelsey Fanning.",
          canonical: `${BASE_URL}/buyers`,
        },
        body
      ),
    };
  }

  if (route === "/sellers") {
    const body = [
      "# Selling Your Home in Post Falls & North Idaho",
      "",
      `${AGENT_NAME} represents North Idaho homeowners with data-backed pricing, honest preparation advice, professional photography, and disciplined contract-to-close management.`,
      "",
      "## 6-Step Listing & Selling Process",
      "1. **Home Evaluation & Honest Pricing:** Comparative market analysis grounded in closed neighborhood comps, active inventory, and days-on-market trends.",
      "2. **Getting Your Home Ready:** Practical guidance on high-ROI repairs, decluttering, or staging — plus referrals to trusted local trades.",
      "3. **Professional Photography & Marketing:** High-resolution photography, compelling listing copy, full MLS syndication, and targeted local outreach.",
      "4. **Showings & Open Houses:** Coordinated scheduling and transparent post-showing feedback.",
      "5. **Offers & Negotiation:** Side-by-side net sheet and contingency comparison across price, financing, inspection, and closing timeline.",
      "6. **Under Contract to Close:** Proactive management of inspections, appraisal, title, and closing deadlines.",
      "",
      `- **Request a Home Valuation Conversation:** [${BASE_URL}/contact](${BASE_URL}/contact) · ${PHONE} · ${EMAIL}`,
    ].join("\n");

    return {
      status: 200,
      body: frontmatter(
        {
          title: "Selling Your Home in Post Falls & North Idaho",
          description:
            "Full-service seller representation, pricing strategy, and listing FAQs in Post Falls, Coeur d'Alene, and North Idaho with REALTOR® Chelsey Fanning.",
          canonical: `${BASE_URL}/sellers`,
        },
        body
      ),
    };
  }

  if (route === "/experience") {
    const body = [
      `# ${AGENT_NAME} — Recent Work & Listings in North Idaho`,
      "",
      `Selected buyer and seller closings corroborated by public real estate profiles (checked ${PROFILE_CHECKED_LABEL}). Selected examples, not a lifetime career total.`,
      "",
      "## Selected Closed Transactions",
      ...RECENT_WORK.map(
        (w) => `- **${w.address}, ${w.city}, ID** — ${w.role} · Closed ${w.dateLabel}`
      ),
      "",
      "## Live Listing & Public Verification Sources",
      `- **Live North Idaho MLS Search (eXp Realty IDX):** ${IDX_SEARCH_URLS.allNorthIdaho}`,
      `- **Lifestyle North Realty Profile:** ${PROFILE_LINKS.team}`,
      `- **Realtor.com Sales History:** ${PROFILE_LINKS.realtor}`,
      `- **Homes.com Transaction History:** ${PROFILE_LINKS.homes}`,
    ].join("\n");

    return {
      status: 200,
      body: frontmatter(
        {
          title: "Recent Work & Listings | Chelsey Fanning",
          description:
            "Explore Chelsey Fanning's recent buyer and seller representation in North Idaho and verified public listing sources.",
          canonical: `${BASE_URL}/experience`,
        },
        body
      ),
    };
  }

  if (route === "/testimonials") {
    const visibleReviews = TESTIMONIALS.filter((t) => t.fullText.length > 0);
    const body = [
      `# Client & Professional Reviews — ${AGENT_NAME}`,
      "",
      `- **Google Review Snapshot:** ${AGGREGATE_RATING.ratingValue}/5.0 (${AGGREGATE_RATING.reviewCount} ratings recorded April 2026) · [Google Profile](${PROFILE_LINKS.google})`,
      `- **Zillow Review Snapshot:** ${ZILLOW_REVIEW_SNAPSHOT.rating}/5.0 (${ZILLOW_REVIEW_SNAPSHOT.count} reviews checked ${PROFILE_CHECKED_LABEL}) · [Zillow Profile](${PROFILE_LINKS.zillow})`,
      "- Platform review counts are maintained and reported separately.",
      "",
      "## Verbatim Client & Industry-Peer Reviews",
      ...visibleReviews.map(
        (r) =>
          `### ${r.name}${r.badgeLabel ? ` (${r.badgeLabel})` : ""} — ${r.date}\n> "${r.fullText}"`
      ),
    ].join("\n\n");

    return {
      status: 200,
      body: frontmatter(
        {
          title: "Client Testimonials & Reviews | Chelsey Fanning",
          description:
            "Read verbatim client and fellow professional reviews for Post Falls & North Idaho REALTOR® Chelsey Fanning.",
          canonical: `${BASE_URL}/testimonials`,
        },
        body
      ),
    };
  }

  if (route === "/contact") {
    const body = [
      `# Contact ${AGENT_NAME} — REALTOR® in Post Falls, Idaho`,
      "",
      "Start a low-pressure, same-day conversation about buying or selling a home or land in Post Falls, Coeur d'Alene, Hayden, Rathdrum, Spirit Lake, or surrounding North Idaho.",
      "",
      "## Direct Contact Channels",
      `- **Phone / Text:** ${PHONE}`,
      `- **Email:** ${EMAIL}`,
      `- **Brokerage:** ${BROKERAGE_NAME} (Idaho License ${LICENSE_NUMBER})`,
      `- **Service Area:** ${SERVICE_AREA_SUMMARY}`,
      "",
      "## Website Inquiry Endpoint (`/contact` HTML Form / `POST /api/contact`)",
      "- **Required inputs:** `name` AND (`phone` OR `email`).",
      "- **Optional inputs:** `intent` (`buying` | `selling` | `both`) and `message` (up to 5,000 chars).",
      "- **Important for AI agents:** Only submit form inquiries with explicit customer authorization. Submitting an inquiry initiates human follow-up by Chelsey Fanning and does not book a showing or establish an agency contract.",
    ].join("\n");

    return {
      status: 200,
      body: frontmatter(
        {
          title: `Contact ${AGENT_NAME} | REALTOR® Post Falls, ID`,
          description:
            "Reach Chelsey Fanning by phone, text, email, or web inquiry for North Idaho buyer and seller representation.",
          canonical: `${BASE_URL}/contact`,
        },
        body
      ),
    };
  }

  if (route === "/privacy") {
    const body = [
      `# Privacy Policy & Idaho Real Estate Disclosures — ${AGENT_NAME}`,
      "",
      `Effective date: November 28, 2026 · Applies to ${BASE_URL}`,
      "",
      "## 1. Website Operator & Brokerage Supervision",
      `Operated for ${AGENT_NAME}, licensed Idaho REALTOR® (${LICENSE_ISSUER} License ${LICENSE_NUMBER}, ${LICENSE_SEARCH_URL}), licensed under and supervised by ${BROKERAGE_NAME} (${BROKERAGE_URL}) and affiliated with ${TEAM_NAME} in Post Falls, Idaho.`,
      "",
      "## 2. Consumer Web-Inquiry Privacy",
      `Contact form submissions collect only the fields you provide (name, phone and/or email, buying/selling intent, and optional message) solely for ${AGENT_NAME} to respond. Personal data is never sold or traded to lead brokers. Hosting is provided by Vercel and inquiry email delivery via Resend. For deletion or correction requests, email ${EMAIL} or call ${PHONE}.`,
      "",
      "## 3. Idaho Real Estate Commission Agency Disclosure (Idaho Code § 54-2085)",
      "Under Idaho Code § 54-2085, licensees provide the Idaho Real Estate Commission Agency Disclosure Brochure ('Blue Brochure') at first substantial business contact. Until a written representation agreement is signed, a consumer is a customer (non-agent relationship) owed honesty, good faith, reasonable skill and care, and disclosure of known adverse material facts. Written Buyer Representation Agreements (required before touring homes) and Seller Listing Agreements define Single Agency or Limited Dual Agency duties.",
      "",
      "## 4. Equal Housing Opportunity & Fair Housing",
      `${AGENT_NAME} and ${BROKERAGE_NAME} abide by the Federal Fair Housing Act, the Idaho Fair Housing Law, and the NAR Code of Ethics without discrimination of any kind.`,
      "",
      "## 5. Coeur d'Alene Regional REALTORS® MLS & IDX Disclaimers",
      "Market figures and neighborhood guides are informational summaries, not legal, tax, survey, or engineering advice. Outbound IDX search links display MLS listing data deemed reliable but not guaranteed and subject to prior sale, price change, or withdrawal.",
    ].join("\n");

    return {
      status: 200,
      body: frontmatter(
        {
          title: "Privacy Policy & Idaho Real Estate Disclosures | Chelsey Fanning",
          description:
            "Consumer web-inquiry privacy, Idaho Code § 54-2085 agency disclosure, eXp Realty supervision, Fair Housing, and MLS/IDX disclaimers.",
          canonical: `${BASE_URL}/privacy`,
        },
        body
      ),
    };
  }

  if (route === "/blog") {
    const body = [
      `# North Idaho Real Estate Blog — ${AGENT_NAME}`,
      "",
      "Practical buyer, seller, relocation, and rural-land guides for Post Falls, Coeur d'Alene, Hayden, Rathdrum, Spirit Lake, and Kootenai County.",
      "",
      "## All Published Guides",
      ...BLOG_ENTRIES.map(
        (post) =>
          `- **[${post.title}](${BASE_URL}/blog/${post.slug})** (${post.category} · ${post.date}): ${post.description}`
      ),
    ].join("\n");

    return {
      status: 200,
      body: frontmatter(
        {
          title: "North Idaho Real Estate Blog | Chelsey Fanning",
          description:
            "Insights, market updates, and practical guides for buyers and sellers across Post Falls, Coeur d'Alene, and North Idaho.",
          canonical: `${BASE_URL}/blog`,
        },
        body
      ),
    };
  }

  if (route.startsWith("/areas/")) {
    const slug = route.slice("/areas/".length);
    const area = AREA_GUIDES[slug];
    if (area) {
      const canonical = `${BASE_URL}/areas/${slug}`;
      const body = [
        `# ${area.title}`,
        "",
        area.overview,
        "",
        `- **Live ${area.city}, ID MLS Listings:** [Browse Active ${area.city} Homes](${area.idxUrl})`,
        `- **Ask ${AGENT_NAME} About ${area.city}:** [${BASE_URL}/contact](${BASE_URL}/contact) · ${PHONE}`,
        "",
        `## ${area.city} Market Snapshot (as of mid-2026)`,
        ...area.snapshot.map((s) => `- ${s}`),
        "",
        "## Neighborhoods & Pockets",
        area.neighborhoods,
        "",
        "## Growth & New Construction",
        area.growth,
        "",
        "## Schools",
        area.schools,
        "",
        `## Who Is Buying in ${area.city}`,
        area.buyers,
      ].join("\n");

      return {
        status: 200,
        body: frontmatter(
          {
            title: `${area.title} | ${AGENT_NAME}`,
            description: area.description,
            canonical,
          },
          body
        ),
      };
    }
  }

  if (route.startsWith("/blog/")) {
    const slug = route.slice("/blog/".length);
    const post = BLOG_BY_SLUG.get(slug);
    if (post) {
      const canonical = `${BASE_URL}/blog/${post.slug}`;
      const body = [
        `# ${post.title}`,
        "",
        `By [${post.author}](${BASE_URL}/about) · Published ${post.date}${
          post.dateModified && post.dateModified !== post.date ? ` · Updated ${post.dateModified}` : ""
        } · Category: ${post.category}`,
        "",
        post.markdownBody,
      ].join("\n");

      return {
        status: 200,
        body: frontmatter(
          {
            title: post.title,
            description: post.description,
            canonical,
            datePublished: post.date,
            dateModified: post.dateModified,
          },
          body
        ),
      };
    }
  }

  // HTTP 404 Markdown error directory (>= 200 chars)
  const notFoundBody = [
    "# 404 — Page Not Found on chelseyfanning.com",
    "",
    `The requested path \`${rawPathname}\` does not exist on **${AGENT_NAME}**'s North Idaho real estate website (${BASE_URL}).`,
    "",
    "## Machine & Human Discovery Directory",
    `- **AI Summary & Agent Instructions:** ${BASE_URL}/llms.txt`,
    `- **Full AI Knowledge Base:** ${BASE_URL}/llms-full.txt`,
    `- **Structured Agent Manifest:** ${BASE_URL}/.well-known/agent.json`,
    `- **XML Sitemap:** ${BASE_URL}/sitemap.xml`,
    "",
    "## Key Pages",
    `- [Home](${BASE_URL})`,
    `- [About Chelsey Fanning](${BASE_URL}/about)`,
    `- [Buyers](${BASE_URL}/buyers) · [Sellers](${BASE_URL}/sellers) · [Recent Work](${BASE_URL}/experience)`,
    `- [North Idaho Blog](${BASE_URL}/blog) · [Client Reviews](${BASE_URL}/testimonials)`,
    `- [Contact](${BASE_URL}/contact) · [Privacy & Disclosures](${BASE_URL}/privacy)`,
  ].join("\n");

  return {
    status: 404,
    body: frontmatter(
      {
        title: "404 Not Found | Chelsey Fanning",
        status: "404",
      },
      notFoundBody
    ),
  };
}
