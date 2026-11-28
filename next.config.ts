import type { NextConfig } from "next";

const DISCOVERY_LINK_HEADER =
  '<https://chelseyfanning.com/llms.txt>; rel="llms-txt", <https://chelseyfanning.com/.well-known/agent.json>; rel="service-desc"';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [],
    formats: ["image/avif", "image/webp"],
  },

  pageExtensions: ["ts", "tsx", "js", "jsx", "mdx"],

  async rewrites() {
    return [
      {
        source: "/.well-known/agent.json",
        destination: "/agent.json",
      },
      {
        source: "/agents.json",
        destination: "/agent.json",
      },
    ];
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        // Guarantee prerendered HTML cached at the Vercel CDN edge always serves Vary: Accept + Link discovery
        source: "/((?!api|_next|\\.well-known|robots\\.txt|sitemap\\.xml|.*\\..*).*)",
        headers: [
          {
            key: "Vary",
            value:
              "rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch, Accept",
          },
          { key: "Link", value: DISCOVERY_LINK_HEADER },
        ],
      },
      {
        source: "/",
        headers: [
          {
            key: "Vary",
            value:
              "rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch, Accept",
          },
          { key: "Link", value: DISCOVERY_LINK_HEADER },
        ],
      },
    ];
  },
};

export default nextConfig;
