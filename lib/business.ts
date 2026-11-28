import { TESTIMONIALS, AGGREGATE_RATING, type Testimonial, type TestimonialCategory } from "../content/testimonials.ts";

// ─────────────────────────────────────────────────────────────────────────────
// Canonical Business Facts — Chelsey Fanning (Single Source of Truth)
// Both visible JSX components, lib/schema.ts, and lib/markdown.ts read from
// this module so copy, structured data, and AI discovery files cannot drift.
// ─────────────────────────────────────────────────────────────────────────────

export const BASE_URL = "https://chelseyfanning.com";

export const AGENT_NAME = "Chelsey Fanning";
export const PRACTICE_NAME = "Chelsey Fanning";
export const PRACTICE_DISPLAY_NAME = "Chelsey Fanning | REALTOR® | eXp Realty";
export const SITE_NAME = "Chelsey Fanning · Realtor · Post Falls, ID";
export const AGENT_TITLE = "REALTOR®";

export const LICENSE_NUMBER = "SP47170";
export const LICENSE_STATE = "ID";
export const LICENSE_LABEL = `Idaho Real Estate License ${LICENSE_NUMBER}`;
export const LICENSE_ISSUER = "Idaho Real Estate Commission";
export const LICENSE_SEARCH_URL = "https://edopl.idaho.gov/OnlineServices/?link=PubSearch";
export const LICENSED_SINCE = 2018;

export const BROKERAGE_NAME = "eXp Realty";
export const BROKERAGE_URL = "https://www.exprealty.com";

export const TEAM_NAME = "Lifestyle North Realty";
export const TEAM_URL = "https://lifestylenorthrealty.com";
export const TEAM_AGENT_URL = "https://lifestylenorthrealty.com/agent/chelsey-fanning";

export const PHONE = "208-755-6079";
export const PHONE_E164 = "+1-208-755-6079";
export const PHONE_HREF = "tel:2087556079";
export const EMAIL = "cfanning.realtor@gmail.com";
export const SERVICE_AREA_SUMMARY = "Serving Post Falls, Coeur d'Alene & North Idaho";

// Service-area posture (Sept 22 owner preference: city-level Post Falls, ID — no street address)
export const POSTAL_ADDRESS = {
  "@type": "PostalAddress",
  addressLocality: "Post Falls",
  addressRegion: "ID",
  postalCode: "83854",
  addressCountry: "US",
} as const;

export const KNOWS_ABOUT = [
  "North Idaho real estate",
  "Post Falls real estate",
  "Coeur d'Alene real estate",
  "Buyer representation",
  "Seller representation",
  "North Idaho relocation",
] as const;

export const PROFILE_CHECKED = "2026-09-22";
export const PROFILE_CHECKED_LABEL = "September 22, 2026";

export const PROFILE_LINKS = {
  team: TEAM_AGENT_URL,
  teamHome: TEAM_URL,
  expAgent: "https://www.exprealty.com/agents-search/Chelsey-Fanning_bcde9e92-9fd2-11f0-b1d9-b78ca4428fb6",
  expIdx: "https://chelseyfanning.exprealty.com",
  zillow: "https://www.zillow.com/profile/ChelseyFanning/",
  realtor: "https://www.realtor.com/realestateagents/5bc7b0ea76e8ec0011336928",
  homes: "https://www.homes.com/real-estate-agents/chelsey-fanning/q63yz7z/",
  licenseSearch: LICENSE_SEARCH_URL,
  google: "https://www.google.com/maps?cid=12136521311608031068",
  bing: "https://www.bing.com/maps?ss=ypid.YN4C9F60D2EBC9BE8F",
  yelp: "https://www.yelp.com/biz/chelsey-fanning-exp-realty-post-falls",
  bbb: "https://www.bbb.org/us/id/post-falls/profile/real-estate-agent/chelsey-fanning-realtor-1296-1000195312",
  facebook: "https://www.facebook.com/cfanningrealtor",
  instagram: "https://www.instagram.com/life_with_chels",
} as const;

export const PRACTICE_SAME_AS = [
  PROFILE_LINKS.google,
  PROFILE_LINKS.bing,
  PROFILE_LINKS.yelp,
  PROFILE_LINKS.bbb,
] as const;

export const CHELSEA_SAME_AS = [
  PROFILE_LINKS.team,
  PROFILE_LINKS.zillow,
  PROFILE_LINKS.homes,
  PROFILE_LINKS.realtor,
  PROFILE_LINKS.facebook,
  PROFILE_LINKS.instagram,
  PROFILE_LINKS.expAgent,
] as const;

// Live-verified outbound MLS/IDX URLs (verified Nov 28, 2026: > 0 active listings, zero broken filters)
export const IDX_SEARCH_URLS = {
  allNorthIdaho:
    "https://chelseyfanning.exprealty.com/index.php?advanced=1&display=&custombox=&types%5B%5D=1&types%5B%5D=2&types%5B%5D=3&types%5B%5D=4&types%5B%5D=5&types%5B%5D=9&types%5B%5D=12&beds=0&baths=0&min=0&max=100000000&rtype=map#rslt",
  postFalls:
    "https://chelseyfanning.exprealty.com/index.php?advanced=1&display=Post+Falls&pak=city%3Ag30_c2kz6zng&statuses%5B%5D=0&statuses%5B%5D=57&custombox=&types%5B%5D=1&types%5B%5D=2&types%5B%5D=3&types%5B%5D=4&types%5B%5D=5&types%5B%5D=9&types%5B%5D=12&beds=0&baths=0&min=0&max=100000000&rtype=map#rslt",
  coeurDalene:
    "https://chelseyfanning.exprealty.com/index.php?advanced=1&display=Coeur+d%27Alene&pak=city%3Ag30_c2kzqk60&statuses%5B%5D=0&statuses%5B%5D=57&custombox=&types%5B%5D=1&types%5B%5D=2&types%5B%5D=3&types%5B%5D=4&types%5B%5D=5&types%5B%5D=9&types%5B%5D=12&beds=0&baths=0&min=0&max=100000000&rtype=map#rslt",
  hayden:
    "https://chelseyfanning.exprealty.com/index.php?advanced=1&display=Hayden&pak=city%3Ag30_c2kzy0h0&statuses%5B%5D=0&statuses%5B%5D=57&custombox=&types%5B%5D=1&types%5B%5D=2&types%5B%5D=3&types%5B%5D=4&types%5B%5D=5&types%5B%5D=9&types%5B%5D=12&beds=0&baths=0&min=0&max=100000000&rtype=map#rslt",
  rathdrum:
    "https://chelseyfanning.exprealty.com/index.php?advanced=1&display=Rathdrum&pak=city%3Ag30_c2kzujd7&statuses%5B%5D=0&statuses%5B%5D=57&custombox=&types%5B%5D=1&types%5B%5D=2&types%5B%5D=3&types%5B%5D=4&types%5B%5D=5&types%5B%5D=9&types%5B%5D=12&beds=0&baths=0&min=0&max=100000000&rtype=map#rslt",
  spiritLake:
    "https://chelseyfanning.exprealty.com/index.php?advanced=1&display=Spirit+Lake&pak=city%3Ag30_c2sbuegq&statuses%5B%5D=0&statuses%5B%5D=57&custombox=&types%5B%5D=1&types%5B%5D=2&types%5B%5D=3&types%5B%5D=4&types%5B%5D=5&types%5B%5D=9&types%5B%5D=12&beds=0&baths=0&min=0&max=100000000&rtype=map#rslt",
  teamAll: "https://lifestylenorthrealty.com/home-search/listings",
  teamPostFalls: "https://lifestylenorthrealty.com/home-search/listings/v2/id/post-falls",
  teamCoeurDalene: "https://lifestylenorthrealty.com/home-search/listings/v2/id/coeur-d-alene",
  teamHayden: "https://lifestylenorthrealty.com/home-search/listings/v2/id/hayden",
  teamRathdrum: "https://lifestylenorthrealty.com/home-search/listings/v2/id/rathdrum",
  teamSpiritLake: "https://lifestylenorthrealty.com/home-search/listings/v2/id/spirit-lake",
} as const;

export const SERVICE_AREAS = [
  {
    name: "Post Falls",
    slug: "post-falls",
    sameAs: "https://en.wikipedia.org/wiki/Post_Falls,_Idaho",
    url: `${BASE_URL}/areas/post-falls`,
    idxUrl: IDX_SEARCH_URLS.postFalls,
    teamIdxUrl: IDX_SEARCH_URLS.teamPostFalls,
  },
  {
    name: "Coeur d'Alene",
    slug: "coeur-dalene",
    sameAs: "https://en.wikipedia.org/wiki/Coeur_d%27Alene,_Idaho",
    url: `${BASE_URL}/areas/coeur-dalene`,
    idxUrl: IDX_SEARCH_URLS.coeurDalene,
    teamIdxUrl: IDX_SEARCH_URLS.teamCoeurDalene,
  },
  {
    name: "Hayden",
    slug: "hayden",
    sameAs: "https://en.wikipedia.org/wiki/Hayden,_Idaho",
    url: `${BASE_URL}/areas/hayden`,
    idxUrl: IDX_SEARCH_URLS.hayden,
    teamIdxUrl: IDX_SEARCH_URLS.teamHayden,
  },
  {
    name: "Rathdrum",
    slug: "rathdrum",
    sameAs: "https://en.wikipedia.org/wiki/Rathdrum,_Idaho",
    url: `${BASE_URL}/areas/rathdrum`,
    idxUrl: IDX_SEARCH_URLS.rathdrum,
    teamIdxUrl: IDX_SEARCH_URLS.teamRathdrum,
  },
  {
    name: "Spirit Lake",
    slug: "spirit-lake",
    sameAs: "https://en.wikipedia.org/wiki/Spirit_Lake,_Idaho",
    url: `${BASE_URL}/areas/spirit-lake`,
    idxUrl: IDX_SEARCH_URLS.spiritLake,
    teamIdxUrl: IDX_SEARCH_URLS.teamSpiritLake,
  },
] as const;

export const NAP = {
  name: AGENT_NAME,
  title: AGENT_TITLE,
  brokerage: BROKERAGE_NAME,
  phone: PHONE,
  email: EMAIL,
  serviceArea: SERVICE_AREA_SUMMARY,
  url: BASE_URL,
} as const;

export const ZILLOW_REVIEW_SNAPSHOT = {
  rating: "5.0",
  count: 13,
  checked: PROFILE_CHECKED,
} as const;

export const RECENT_WORK = [
  {
    id: "pinegrove",
    address: "5999 N Pinegrove Dr",
    city: "Coeur d'Alene",
    role: "Seller representation",
    closed: "2026-08-17",
    dateLabel: "August 17, 2026",
  },
  {
    id: "gavin",
    address: "6643 N Gavin Loop",
    city: "Coeur d'Alene",
    role: "Co-listing agent",
    closed: "2026-07-27",
    dateLabel: "July 27, 2026",
  },
  {
    id: "kidd-island",
    address: "5774 W Kidd Island Rd",
    city: "Coeur d'Alene",
    role: "Seller representation",
    closed: "2026-07-13",
    dateLabel: "July 13, 2026",
  },
  {
    id: "minam",
    address: "1435 N Minam Loop",
    city: "Post Falls",
    role: "Buyer representation",
    closed: "2026-03-20",
    dateLabel: "March 20, 2026",
  },
] as const;

// Verified pixel dimensions of active public assets so OG metadata and JSON-LD never drift
export const IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  "/og-default.jpg": { width: 1200, height: 630 },
  "/logo.png": { width: 512, height: 512 },
  "/chelsey-hero-periwinkle.jpeg": { width: 523, height: 800 },
  "/chelsea-about.jpeg": { width: 832, height: 1248 },
  "/acreage-near-coeur-dalene-hero.webp": { width: 1536, height: 1024 },
  "/buyer-negotiation-north-idaho-hero.webp": { width: 1672, height: 941 },
  "/images/blog/5-things-sellers-coeur-dalene-know-before-listing.webp": { width: 1440, height: 810 },
  "/images/blog/buying-land-north-idaho-out-of-state.webp": { width: 1440, height: 810 },
  "/images/blog/buying-selling-same-time-north-idaho.webp": { width: 1440, height: 810 },
  "/images/blog/complete-first-time-homebuyer-guide-post-falls-idaho.webp": { width: 1440, height: 810 },
  "/images/blog/how-to-find-best-realtor-post-falls-coeur-dalene-north-idaho.webp": { width: 1440, height: 810 },
  "/images/blog/little-things-that-make-big-difference-real-estate.webp": { width: 1440, height: 810 },
  "/images/blog/relocating-north-idaho-how-to-buy-home-from-across-country.webp": { width: 1440, height: 810 },
  "/images/blog/what-former-realtor-looks-for-choosing-real-estate-agent.webp": { width: 1440, height: 810 },
  "/images/blog/what-it-actually-feels-like-to-work-with-the-right-realtor.webp": { width: 1440, height: 810 },
  "/images/blog/what-jumbo-loan-lender-looks-for-luxury-real-estate-agent.webp": { width: 1440, height: 810 },
  "/images/blog/why-north-idaho-fastest-growing-market-pacific-northwest.webp": { width: 1440, height: 810 },
};

export function resolveImageDimensions(imagePath: string): { width: number; height: number } {
  const rel = imagePath.startsWith(BASE_URL) ? imagePath.slice(BASE_URL.length) : imagePath;
  return IMAGE_DIMENSIONS[rel] ?? { width: 1200, height: 630 };
}

export { TESTIMONIALS, AGGREGATE_RATING, type Testimonial, type TestimonialCategory };
