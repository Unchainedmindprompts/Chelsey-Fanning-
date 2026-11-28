import HomepageSchema from "@/components/schema/HomepageSchema";
import type { Metadata } from "next";
import RecentWorkPreview from "@/components/sections/RecentWorkPreview";
import Hero from "@/components/sections/Hero";
import StatsBar from "@/components/sections/StatsBar";
import WhoIWorkWith from "@/components/sections/WhoIWorkWith";
import FeaturedTestimonials from "@/components/sections/FeaturedTestimonials";
import AboutPreview from "@/components/sections/AboutPreview";
import NorthIdahoSection from "@/components/sections/NorthIdahoSection";
import ContactCTA from "@/components/sections/ContactCTA";
import { BASE_URL, KNOWS_ABOUT, SITE_NAME } from "@/lib/business";

export const metadata: Metadata = {
  title: "Chelsey Fanning | Realtor in Post Falls, Idaho | eXp Realty",
  description:
    "Chelsey Fanning is a trusted REALTOR® with eXp Realty, serving buyers and sellers across Post Falls, Coeur d'Alene, Hayden, Rathdrum, Spirit Lake, and North Idaho. Licensed since 2018.",
  keywords: ["Chelsey Fanning", ...KNOWS_ABOUT],
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: "Chelsey Fanning | Realtor in Post Falls, Idaho",
    description:
      "From your first home to your forever home — Chelsey Fanning brings expertise, honesty, and genuine care to every transaction in North Idaho.",
    url: BASE_URL,
    siteName: SITE_NAME,
    type: "website",
    images: [
      {
        url: `${BASE_URL}/og-default.jpg`,
        width: 1200,
        height: 630,
        alt: "Chelsey Fanning — REALTOR® in Post Falls, Idaho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chelsey Fanning | Realtor in Post Falls, Idaho",
    description:
      "From your first home to your forever home — Chelsey Fanning brings expertise, honesty, and genuine care to every transaction in North Idaho.",
    images: [`${BASE_URL}/og-default.jpg`],
  },
};

export default function HomePage() {
  return (
    <>
      <HomepageSchema />
      <Hero />
      <StatsBar />
      <WhoIWorkWith />
      <FeaturedTestimonials />
      <RecentWorkPreview />
      <AboutPreview />
      <NorthIdahoSection />
      <ContactCTA />
    </>
  );
}
