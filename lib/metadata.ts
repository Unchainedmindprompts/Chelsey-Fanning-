import type { Metadata } from "next";
import { BASE_URL, SITE_NAME, resolveImageDimensions } from "./business.ts";

const DEFAULT_OG_IMAGE = "/og-default.jpg";

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  ogImageUrl?: string;
  ogImageAlt?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
  keywords?: string[];
}

export function generatePageMetadata({
  title,
  description,
  path,
  ogImageUrl = DEFAULT_OG_IMAGE,
  ogImageAlt,
  ogImageWidth,
  ogImageHeight,
  keywords = [],
}: PageMetaInput): Metadata {
  const url = path === "/" || path === "" ? BASE_URL : `${BASE_URL}${path}`;
  const fullImgUrl = ogImageUrl.startsWith("http") ? ogImageUrl : `${BASE_URL}${ogImageUrl}`;
  const dims = resolveImageDimensions(fullImgUrl);
  const width = ogImageWidth ?? dims.width;
  const height = ogImageHeight ?? dims.height;

  return {
    title,
    description,
    keywords: [
      "Chelsey Fanning",
      "Realtor Post Falls Idaho",
      "North Idaho real estate",
      "Coeur d'Alene real estate agent",
      "eXp Realty Idaho",
      ...keywords,
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      images: [
        {
          url: fullImgUrl,
          width,
          height,
          alt: ogImageAlt ?? title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [
        {
          url: fullImgUrl,
          alt: ogImageAlt ?? title,
        },
      ],
    },
  };
}
