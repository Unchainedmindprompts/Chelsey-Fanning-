import type { MetadataRoute } from "next";
import { BASE_URL, SERVICE_AREAS } from "@/lib/business";
import { getAllPosts } from "@/lib/blog";
import { toNorthIdahoIso } from "@/lib/schema";

export default function sitemap(): MetadataRoute.Sitemap {
  const coreRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE_URL}/about`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/buyers`, changeFrequency: "monthly", priority: 1.0 },
    { url: `${BASE_URL}/sellers`, changeFrequency: "monthly", priority: 1.0 },
    { url: `${BASE_URL}/experience`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/testimonials`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/blog`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/contact`, changeFrequency: "monthly", priority: 1.0 },
    { url: `${BASE_URL}/privacy`, changeFrequency: "yearly", priority: 0.5 },
  ];

  const areaRoutes: MetadataRoute.Sitemap = SERVICE_AREAS.map((area) => ({
    url: area.url,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const blogRoutes: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: toNorthIdahoIso(post.dateModified ?? post.date),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...coreRoutes, ...areaRoutes, ...blogRoutes];
}
