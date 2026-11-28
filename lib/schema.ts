import {
  AGENT_NAME,
  AGENT_TITLE,
  BASE_URL,
  BROKERAGE_NAME,
  BROKERAGE_URL,
  CHELSEA_SAME_AS,
  EMAIL,
  KNOWS_ABOUT,
  LICENSE_ISSUER,
  LICENSE_LABEL,
  LICENSE_NUMBER,
  LICENSE_SEARCH_URL,
  LICENSED_SINCE,
  NAP,
  PHONE_E164,
  POSTAL_ADDRESS,
  PRACTICE_DISPLAY_NAME,
  PRACTICE_NAME,
  PRACTICE_SAME_AS,
  PROFILE_LINKS,
  SERVICE_AREAS,
  TEAM_NAME,
  TEAM_URL,
  resolveImageDimensions,
} from "./business.ts";

// ─────────────────────────────────────────────────────────────────────────────
// Unified Single-@graph JSON-LD Architecture (Kodecite Foundation + Real Estate)
//
// 1. Every route emits EXACTLY ONE <script type="application/ld+json"> via
//    buildPageGraph([...]) + serializeJsonLd() (< escaped as \u003c).
// 2. Three distinct real-world entities (never collapsed):
//    - #business   ['RealEstateAgent', 'Organization'] (placed FIRST in @graph)
//    - #agent      Person (Idaho License SP47170, worksFor #exp-realty)
//    - #exp-realty Organization (locally controlled brokerage node)
//    - #lifestyle-north-realty Organization (included ONLY on /about where named)
// 3. Shared entities are referenced strictly via pure bare { "@id": "..." } stubs.
// ─────────────────────────────────────────────────────────────────────────────

export {
  AGENT_NAME,
  BASE_URL,
  BROKERAGE_NAME,
  BROKERAGE_URL,
  CHELSEA_SAME_AS,
  LICENSE_LABEL,
  LICENSE_NUMBER,
  NAP,
  PRACTICE_NAME,
  PRACTICE_SAME_AS,
  SERVICE_AREAS,
};

export const BUSINESS_ID = `${BASE_URL}/#business`;
export const LOGO_ID = `${BASE_URL}/#logo`;
export const AGENT_ID = `${BASE_URL}/#agent`;
export const WEBSITE_ID = `${BASE_URL}/#website`;
export const WEBPAGE_ID = `${BASE_URL}/#webpage`;
export const PRIMARY_IMAGE_ID = `${BASE_URL}/#primaryimage`;
export const EXP_REALTY_ID = `${BASE_URL}/#exp-realty`;
export const TEAM_ID = `${BASE_URL}/#lifestyle-north-realty`;

export const DEFAULT_OG_IMAGE_URL = `${BASE_URL}/og-default.jpg`;
export const LOGO_IMAGE_URL = `${BASE_URL}/logo.png`;
export const HERO_IMAGE_URL = `${BASE_URL}/chelsey-hero-periwinkle.jpeg`;

// Pure bare { "@id": "..." } stubs — zero extra sibling properties
export const BUSINESS_REF = { "@id": BUSINESS_ID } as const;
export const PRACTICE_REF = BUSINESS_REF;
export const LOGO_REF = { "@id": LOGO_ID } as const;
export const AGENT_REF = { "@id": AGENT_ID } as const;
export const EXP_REALTY_REF = { "@id": EXP_REALTY_ID } as const;
export const TEAM_REF = { "@id": TEAM_ID } as const;
export const WEBSITE_REF = { "@id": WEBSITE_ID } as const;
export const PRIMARY_IMAGE_REF = { "@id": PRIMARY_IMAGE_ID } as const;

export const SERVICE_AREA_SCHEMA = [
  ...SERVICE_AREAS.map((city) => ({
    "@type": "City",
    name: city.name,
    sameAs: city.sameAs,
    url: city.url,
  })),
  { "@type": "AdministrativeArea", name: "Kootenai County, ID" },
  { "@type": "Place", name: "North Idaho" },
];

export const PRACTICE_CONTACT_POINT = {
  "@type": "ContactPoint",
  contactType: "buyer and seller inquiries",
  telephone: PHONE_E164,
  email: EMAIL,
  url: `${BASE_URL}/contact`,
  areaServed: [
    "Post Falls, ID",
    "Coeur d'Alene, ID",
    "Hayden, ID",
    "Rathdrum, ID",
    "Spirit Lake, ID",
    "Kootenai County, ID",
    "North Idaho",
  ],
  availableLanguage: ["English"],
} as const;

const PRACTICE_DESCRIPTION =
  "Customer-facing North Idaho real estate practice of licensed Idaho REALTOR® Chelsey Fanning (License SP47170), affiliated with eXp Realty. Serving buyers and sellers across Post Falls, Coeur d'Alene, Hayden, Rathdrum, and Spirit Lake. Website contact initiates a personal conversation, not an automated booking.";

const AGENT_DESCRIPTION =
  `Chelsey Fanning is a licensed Idaho REALTOR® (License ${LICENSE_NUMBER}), licensed since ${LICENSED_SINCE}, with eXp Realty in Post Falls, Idaho. She represents home buyers and sellers across Post Falls, Coeur d'Alene, Hayden, Rathdrum, Spirit Lake, and North Idaho, including first-time buyers, relocating families, rural acreage buyers, and luxury-home clients.`;

/**
 * Converts a YYYY-MM-DD date (or full ISO string) into an explicit North Idaho
 * Pacific Time (`America/Los_Angeles`) ISO-8601 timestamp (`-08:00` PST / `-07:00` PDT).
 */
export function toNorthIdahoIso(dateStr: string): string {
  if (/T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/.test(dateStr)) {
    return dateStr;
  }
  const ymd = dateStr.slice(0, 10);
  const probe = new Date(`${ymd}T20:00:00Z`); // Noon in Pacific Time
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    timeZoneName: "longOffset",
  }).formatToParts(probe);
  const tzPart = parts.find((p) => p.type === "timeZoneName")?.value ?? "GMT-08:00";
  const offset = tzPart.replace("GMT", "") || "-08:00";
  return `${ymd}T12:00:00${offset}`;
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function buildImageObject(imagePathOrUrl: string, alt?: string, id?: string) {
  const fullUrl = imagePathOrUrl.startsWith("http")
    ? imagePathOrUrl
    : `${BASE_URL}${imagePathOrUrl}`;
  const { width, height } = resolveImageDimensions(fullUrl);
  return {
    "@type": "ImageObject",
    ...(id ? { "@id": id } : {}),
    url: fullUrl,
    contentUrl: fullUrl,
    width,
    height,
    ...(alt ? { caption: alt } : {}),
  };
}

export function buildPracticeNode(options: { onExperiencePage?: boolean } = {}) {
  return {
    "@type": ["RealEstateAgent", "Organization"],
    "@id": BUSINESS_ID,
    name: PRACTICE_NAME,
    alternateName: PRACTICE_DISPLAY_NAME,
    description: PRACTICE_DESCRIPTION,
    url: BASE_URL,
    logo: {
      "@type": "ImageObject",
      "@id": LOGO_ID,
      url: LOGO_IMAGE_URL,
      contentUrl: LOGO_IMAGE_URL,
      width: 512,
      height: 512,
      caption: "Chelsey Fanning, REALTOR®",
    },
    image: buildImageObject(DEFAULT_OG_IMAGE_URL, "Chelsey Fanning — REALTOR® in Post Falls, Idaho"),
    telephone: PHONE_E164,
    email: EMAIL,
    address: POSTAL_ADDRESS,
    contactPoint: [PRACTICE_CONTACT_POINT],
    areaServed: SERVICE_AREA_SCHEMA,
    knowsAbout: [...KNOWS_ABOUT],
    founder: AGENT_REF,
    employee: AGENT_REF,
    sameAs: [...PRACTICE_SAME_AS],
    ...(options.onExperiencePage
      ? { subjectOf: { "@id": `${BASE_URL}/experience#webpage` } }
      : {}),
  };
}

export function buildWebSiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: "Chelsey Fanning | REALTOR® | North Idaho",
    url: BASE_URL,
    inLanguage: "en-US",
    publisher: BUSINESS_REF,
  };
}

export function buildPersonNode(options: { includeTeam?: boolean } = {}) {
  return {
    "@type": "Person",
    "@id": AGENT_ID,
    name: AGENT_NAME,
    jobTitle: AGENT_TITLE,
    hasOccupation: { "@type": "Occupation", name: "Real Estate Agent" },
    description: options.includeTeam
      ? `${AGENT_DESCRIPTION} Affiliated with ${TEAM_NAME}, brokered by eXp Realty.`
      : AGENT_DESCRIPTION,
    url: `${BASE_URL}/about`,
    image: buildImageObject(HERO_IMAGE_URL, "Chelsey Fanning, REALTOR® in Post Falls, Idaho"),
    telephone: PHONE_E164,
    email: EMAIL,
    address: POSTAL_ADDRESS,
    knowsAbout: [...KNOWS_ABOUT],
    sameAs: [...CHELSEA_SAME_AS],
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Real Estate License",
      identifier: LICENSE_NUMBER,
      url: LICENSE_SEARCH_URL,
      recognizedBy: {
        "@type": "Organization",
        name: LICENSE_ISSUER,
      },
    },
    worksFor: EXP_REALTY_REF,
    ...(options.includeTeam ? { affiliation: TEAM_REF } : {}),
    mainEntityOfPage: `${BASE_URL}/about`,
  };
}

export function buildExpRealtyNode() {
  return {
    "@type": "Organization",
    "@id": EXP_REALTY_ID,
    name: BROKERAGE_NAME,
    url: BROKERAGE_URL,
    sameAs: BROKERAGE_URL,
    address: POSTAL_ADDRESS,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "brokerage inquiries",
        telephone: PHONE_E164,
        email: EMAIL,
        url: `${BASE_URL}/contact`,
        areaServed: "ID",
        availableLanguage: ["English"],
      },
    ],
  };
}

export function buildTeamNode() {
  return {
    "@type": "Organization",
    "@id": TEAM_ID,
    name: TEAM_NAME,
    url: TEAM_URL,
    sameAs: TEAM_URL,
    parentOrganization: EXP_REALTY_REF,
    address: POSTAL_ADDRESS,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "team real estate inquiries",
        telephone: PHONE_E164,
        email: EMAIL,
        url: `${BASE_URL}/contact`,
        areaServed: "North Idaho",
        availableLanguage: ["English"],
      },
    ],
  };
}

export interface PageGraphOptions {
  includeTeam?: boolean;
  onExperiencePage?: boolean;
}

/**
 * Builds the single unified JSON-LD `@graph` for a route.
 * `#business` (`['RealEstateAgent', 'Organization']`) is ALWAYS placed before
 * `#exp-realty` so `is-agentic` evaluates "Chelsey Fanning" first.
 */
export function buildPageGraph(
  routeNodes: readonly Record<string, unknown>[],
  options: PageGraphOptions = {}
) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildPracticeNode({ onExperiencePage: options.onExperiencePage }),
      buildWebSiteNode(),
      buildPersonNode({ includeTeam: options.includeTeam }),
      buildExpRealtyNode(),
      ...(options.includeTeam ? [buildTeamNode()] : []),
      ...routeNodes,
    ],
  };
}

export function buildWebPageNode(input: {
  path: string;
  id?: string;
  name: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "ProfilePage" | "ContactPage" | "CollectionPage" | string[];
  breadcrumbId?: string;
  imageUrl?: string;
  imageAlt?: string;
  mainEntity?: Record<string, unknown>;
  about?: Record<string, unknown> | Array<Record<string, unknown>>;
  extra?: Record<string, unknown>;
}): Record<string, unknown> {
  const url = input.path === "" || input.path === "/" ? BASE_URL : `${BASE_URL}${input.path}`;
  const pageId = input.id ?? `${url}#webpage`;
  const imgUrl = input.imageUrl ?? DEFAULT_OG_IMAGE_URL;
  return {
    "@type": input.type ?? "WebPage",
    "@id": pageId,
    url,
    name: input.name,
    description: input.description,
    inLanguage: "en-US",
    isPartOf: WEBSITE_REF,
    publisher: BUSINESS_REF,
    about: input.about ?? BUSINESS_REF,
    primaryImageOfPage: buildImageObject(imgUrl, input.imageAlt ?? input.name),
    ...(input.mainEntity ? { mainEntity: input.mainEntity } : {}),
    ...(input.breadcrumbId ? { breadcrumb: { "@id": input.breadcrumbId } } : {}),
    ...(input.extra ?? {}),
  };
}

export function buildBreadcrumbNode(
  id: string,
  items: ReadonlyArray<{ name: string; url?: string }>
): Record<string, unknown> {
  return {
    "@type": "BreadcrumbList",
    "@id": id,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      ...(item.url ? { item: item.url } : {}),
    })),
  };
}

export function buildFAQNode(
  faqs: ReadonlyArray<{ question: string; answer: string }>,
  id: string,
  pageId: string
): Record<string, unknown> {
  return {
    "@type": "FAQPage",
    "@id": id,
    isPartOf: { "@id": pageId },
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildServiceNode(service: {
  id: string;
  name: string;
  serviceType: string;
  description: string;
  url: string;
}): Record<string, unknown> {
  return {
    "@type": "Service",
    "@id": service.id,
    name: service.name,
    serviceType: service.serviceType,
    description: service.description,
    url: service.url,
    provider: BUSINESS_REF,
    areaServed: SERVICE_AREA_SCHEMA,
  };
}

export function buildArticleNode(article: {
  title: string;
  description: string;
  slug: string;
  datePublished: string;
  dateModified?: string;
  imageUrl?: string;
  imageAlt?: string;
  about?: Array<Record<string, unknown>>;
  mentions?: Array<Record<string, unknown>>;
}): Record<string, unknown> {
  const url = `${BASE_URL}/blog/${article.slug}`;
  const imgPath = article.imageUrl ?? DEFAULT_OG_IMAGE_URL;
  const node: Record<string, unknown> = {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: article.title,
    description: article.description,
    url,
    inLanguage: "en-US",
    datePublished: toNorthIdahoIso(article.datePublished),
    dateModified: toNorthIdahoIso(article.dateModified ?? article.datePublished),
    author: AGENT_REF,
    publisher: BUSINESS_REF,
    image: buildImageObject(imgPath, article.imageAlt ?? article.title),
    mainEntityOfPage: url,
    isPartOf: { "@id": `${url}#webpage` },
  };
  if (article.about?.length) node.about = article.about;
  if (article.mentions?.length) node.mentions = article.mentions;
  return node;
}

export function buildHomepageGraph() {
  const homePageNode = buildWebPageNode({
    path: "/",
    id: WEBPAGE_ID,
    name: "Chelsey Fanning | Realtor in Post Falls, Idaho | eXp Realty",
    description:
      "Chelsey Fanning is a trusted REALTOR® with eXp Realty, serving buyers and sellers across Post Falls, Coeur d'Alene, Hayden, Rathdrum, Spirit Lake, and North Idaho. Licensed since 2018.",
    imageUrl: DEFAULT_OG_IMAGE_URL,
    imageAlt: "Chelsey Fanning — REALTOR® in Post Falls, Idaho",
    about: [BUSINESS_REF, AGENT_REF],
    mainEntity: BUSINESS_REF,
  });
  return buildPageGraph([homePageNode]);
}

export { PROFILE_LINKS };
