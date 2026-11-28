import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/metadata";
import {
  BASE_URL,
  BROKERAGE_NAME,
  EMAIL,
  LICENSE_NUMBER,
  NAP,
  PHONE_HREF,
  PROFILE_LINKS,
  SERVICE_AREAS,
} from "@/lib/business";
import {
  buildBreadcrumbNode,
  buildPageGraph,
  buildWebPageNode,
  serializeJsonLd,
} from "@/lib/schema";
import ContactForm from "./ContactForm";

export const metadata: Metadata = generatePageMetadata({
  title: "Contact Chelsey Fanning",
  description:
    "Get in touch with Chelsey Fanning, REALTOR® — Post Falls, Idaho. Call, email, or send a message. Whether you're buying or selling, the conversation starts here.",
  path: "/contact",
  keywords: [
    "contact Chelsey Fanning",
    "real estate agent Post Falls Idaho",
    "North Idaho realtor contact",
  ],
});

export default function ContactPage() {
  const breadcrumbId = `${BASE_URL}/contact#breadcrumb`;
  const graph = buildPageGraph([
    buildWebPageNode({
      path: "/contact",
      type: "ContactPage",
      name: "Contact Chelsey Fanning — REALTOR® Post Falls, Idaho",
      description:
        "Reach licensed Idaho REALTOR® Chelsey Fanning (eXp Realty, License SP47170) by phone, email, or message for buyer and seller representation across Post Falls, Coeur d'Alene, and North Idaho.",
      breadcrumbId,
    }),
    buildBreadcrumbNode(breadcrumbId, [
      { name: "Home", url: BASE_URL },
      { name: "Contact" },
    ]),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(graph) }}
      />

      <section className="pt-36 pb-20" style={{ backgroundColor: "var(--color-base)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left: Info */}
            <div className="lg:pt-4">
              <p
                className="text-sm font-semibold tracking-widest uppercase mb-4"
                style={{ color: "var(--color-primary)" }}
              >
                Let&apos;s Connect
              </p>
              <h1 className="text-h1 mb-6" style={{ color: "var(--color-charcoal)" }}>
                Ready to Talk?
              </h1>
              <p className="text-base leading-relaxed mb-10" style={{ color: "var(--color-text)" }}>
                No pressure, no scripts. Just an honest conversation about your goals in Post Falls,
                Coeur d&apos;Alene, or anywhere in North Idaho. I respond to all messages the same
                day — usually within a few hours.
              </p>

              {/* NAP */}
              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: "var(--color-surface)" }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--color-primary)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.36a2 2 0 0 1 2-2.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-0.5" style={{ color: "var(--color-charcoal)" }}>
                      Phone or Text
                    </p>
                    <a
                      href={PHONE_HREF}
                      className="text-base hover:underline font-medium"
                      style={{ color: "var(--color-primary)" }}
                    >
                      {NAP.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: "var(--color-surface)" }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--color-primary)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-0.5" style={{ color: "var(--color-charcoal)" }}>
                      Email
                    </p>
                    <a
                      href={`mailto:${EMAIL}`}
                      className="text-base hover:underline font-medium"
                      style={{ color: "var(--color-primary)" }}
                    >
                      {EMAIL}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: "var(--color-surface)" }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--color-primary)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-0.5" style={{ color: "var(--color-charcoal)" }}>
                      Service Area &amp; Brokerage
                    </p>
                    <p className="text-base" style={{ color: "var(--color-text)" }}>
                      {NAP.serviceArea}
                    </p>
                    <p className="text-sm mt-0.5" style={{ color: "var(--color-muted)" }}>
                      {BROKERAGE_NAME} · Post Falls, ID · License {LICENSE_NUMBER}
                    </p>
                  </div>
                </div>
              </div>

              {/* Verified North Idaho Service Area card (replaces placeholder centroid iframe) */}
              <div
                className="rounded-2xl p-6 border"
                style={{
                  backgroundColor: "var(--color-surface)",
                  borderColor: "rgba(196,185,172,0.35)",
                }}
              >
                <p
                  className="text-xs font-semibold uppercase tracking-widest mb-2"
                  style={{ color: "var(--color-primary-dark)" }}
                >
                  Communities Served Across Kootenai County
                </p>
                <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--color-text)" }}>
                  Based in Post Falls, I meet clients by appointment across North Idaho — coffee,
                  video call, property walk-throughs, or relocation tours.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {SERVICE_AREAS.map((area) => (
                    <Link
                      key={area.slug}
                      href={`/areas/${area.slug}`}
                      className="text-xs font-semibold px-3 py-1.5 rounded-full border hover:underline"
                      style={{
                        backgroundColor: "var(--color-white)",
                        borderColor: "rgba(196,185,172,0.5)",
                        color: "var(--color-primary)",
                      }}
                    >
                      {area.name}, ID
                    </Link>
                  ))}
                </div>
                <a
                  href={PROFILE_LINKS.google}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold underline"
                  style={{ color: "var(--color-primary-dark)" }}
                >
                  View verified Google Business Profile &amp; service map ↗
                </a>
              </div>
            </div>

            {/* Right: Form */}
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
