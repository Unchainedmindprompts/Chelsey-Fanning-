import { buildHomepageGraph, serializeJsonLd } from "@/lib/schema";

export default function HomepageSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildHomepageGraph()) }}
    />
  );
}
