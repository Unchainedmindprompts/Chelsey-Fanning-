import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/metadata";
import {
  AGENT_NAME,
  BASE_URL,
  BROKERAGE_NAME,
  BROKERAGE_URL,
  EMAIL,
  LICENSE_ISSUER,
  LICENSE_NUMBER,
  LICENSE_SEARCH_URL,
  PHONE,
  PHONE_HREF,
  TEAM_NAME,
} from "@/lib/business";
import {
  buildBreadcrumbNode,
  buildPageGraph,
  buildWebPageNode,
  serializeJsonLd,
} from "@/lib/schema";

export const metadata: Metadata = generatePageMetadata({
  title: "Privacy Policy & Idaho Real Estate Disclosures",
  description:
    "Consumer privacy policy, Idaho Real Estate Commission agency disclosure (Idaho Code § 54-2085), eXp Realty brokerage supervision, Fair Housing policy, and MLS/IDX disclaimers for Chelsey Fanning.",
  path: "/privacy",
  keywords: [
    "Chelsey Fanning privacy policy",
    "Idaho real estate agency disclosure",
    "eXp Realty Idaho disclosures",
  ],
});

export default function PrivacyPage() {
  const breadcrumbId = `${BASE_URL}/privacy#breadcrumb`;
  const graph = buildPageGraph([
    buildWebPageNode({
      path: "/privacy",
      name: "Privacy Policy & Idaho Real Estate Disclosures — Chelsey Fanning",
      description:
        "Plain-English consumer privacy policy, Idaho Real Estate Commission agency relationships disclosure, eXp Realty brokerage supervision, Fair Housing commitment, and MLS/IDX data terms.",
      breadcrumbId,
    }),
    buildBreadcrumbNode(breadcrumbId, [
      { name: "Home", url: BASE_URL },
      { name: "Privacy & Disclosures" },
    ]),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(graph) }}
      />

      <section className="pt-36 pb-20" style={{ backgroundColor: "var(--color-base)" }}>
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <p
            className="text-sm font-semibold tracking-widest uppercase mb-4"
            style={{ color: "var(--color-primary)" }}
          >
            Consumer Privacy &amp; Regulatory Information
          </p>
          <h1 className="text-h1 mb-6" style={{ color: "var(--color-charcoal)" }}>
            Privacy Policy &amp; Idaho Real Estate Disclosures
          </h1>
          <p className="text-base leading-relaxed mb-4" style={{ color: "var(--color-muted)" }}>
            Effective date: November 28, 2026 · Applies to{" "}
            <span className="font-medium" style={{ color: "var(--color-charcoal)" }}>
              chelseyfanning.com
            </span>
          </p>

          <div className="space-y-10 mt-10 text-base leading-relaxed" style={{ color: "var(--color-text)" }}>
            <section>
              <h2 className="text-h3 mb-3" style={{ color: "var(--color-charcoal)" }}>
                1. Who Operates This Website &amp; Brokerage Supervision
              </h2>
              <p className="mb-3">
                This website is operated for the customer-facing real estate practice of{" "}
                <strong>{AGENT_NAME}</strong>, a licensed Idaho REALTOR® ({LICENSE_ISSUER} License{" "}
                <strong>{LICENSE_NUMBER}</strong>,{" "}
                <a
                  href={LICENSE_SEARCH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                  style={{ color: "var(--color-primary)" }}
                >
                  verify license status online
                </a>
                ). {AGENT_NAME} is licensed under and supervised by{" "}
                <a
                  href={BROKERAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                  style={{ color: "var(--color-primary)" }}
                >
                  {BROKERAGE_NAME}
                </a>{" "}
                and affiliated with {TEAM_NAME} in Post Falls, Idaho, serving buyers and sellers
                across Kootenai County and North Idaho.
              </p>
              <p>
                Submitting an inquiry through this website, calling{" "}
                <a href={PHONE_HREF} className="underline" style={{ color: "var(--color-primary)" }}>
                  {PHONE}
                </a>
                , or emailing{" "}
                <a
                  href={`mailto:${EMAIL}`}
                  className="underline"
                  style={{ color: "var(--color-primary)" }}
                >
                  {EMAIL}
                </a>{" "}
                is a request for a conversation — it does not create an agency relationship, a
                representation agreement, or a confirmed appointment.
              </p>
            </section>

            <section>
              <h2 className="text-h3 mb-3" style={{ color: "var(--color-charcoal)" }}>
                2. Consumer Web-Inquiry Privacy
              </h2>
              <p className="mb-3">
                When you use the{" "}
                <Link href="/contact" className="underline" style={{ color: "var(--color-primary)" }}>
                  contact form
                </Link>
                , we collect only the details you choose to share: your name, phone number and/or
                email address, whether you are considering buying or selling, and any message notes.
              </p>
              <ul className="list-disc pl-6 space-y-2 mb-3">
                <li>
                  <strong>How we use your information:</strong> Solely so {AGENT_NAME} can reply to
                  your real estate inquiry and follow up on the goals you asked about.
                </li>
                <li>
                  <strong>No sale of personal data:</strong> We never sell, rent, or trade your
                  contact details to third-party lead brokers or marketing lists.
                </li>
                <li>
                  <strong>Service providers:</strong> Website hosting is provided by Vercel and
                  transactional inquiry email delivery is handled via Resend. When you click an
                  external property search link to{" "}
                  <span className="font-medium">chelseyfanning.exprealty.com</span> or{" "}
                  <span className="font-medium">lifestylenorthrealty.com</span>, those IDX portals
                  apply their own account registration and privacy terms.
                </li>
                <li>
                  <strong>Data deletion or correction:</strong> To request deletion or correction of
                  any message you sent through this website, email{" "}
                  <a
                    href={`mailto:${EMAIL}`}
                    className="underline"
                    style={{ color: "var(--color-primary)" }}
                  >
                    {EMAIL}
                  </a>{" "}
                  or call{" "}
                  <a href={PHONE_HREF} className="underline" style={{ color: "var(--color-primary)" }}>
                    {PHONE}
                  </a>
                  .
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-h3 mb-3" style={{ color: "var(--color-charcoal)" }}>
                3. Idaho Real Estate Commission Agency Disclosure (Idaho Code § 54-2085)
              </h2>
              <p className="mb-3">
                Under Idaho law (<strong>Idaho Code § 54-2085</strong>), real estate licensees are
                required to provide prospective buyers and sellers with the Idaho Real Estate
                Commission Agency Disclosure Brochure (commonly called the &ldquo;Blue
                Brochure&rdquo;) at the first substantial business contact.
              </p>
              <p className="mb-3">
                Until a written representation agreement is signed by both parties, a licensee works
                with a consumer as a <strong>non-agent (customer)</strong>, owing duties of honesty,
                good faith, reasonable skill and care, and disclosure of all adverse material facts
                actually known or reasonably ascertainable by the licensee. When you sign a written{" "}
                <strong>Buyer Representation Agreement</strong> (required prior to touring homes
                under current industry and MLS rules) or a written{" "}
                <strong>Seller Listing Agreement</strong>, {BROKERAGE_NAME} and {AGENT_NAME}{" "}
                represent your interests as a client under the agency relationship specified in that
                written agreement (Single Agency or Limited Dual Agency with Assigned Agents, only
                with informed written consent).
              </p>
              <p>
                If your property is currently listed with another real estate brokerage or you are
                already under an exclusive buyer representation agreement with another broker,
                nothing on this website is intended as a solicitation of that relationship.
              </p>
            </section>

            <section>
              <h2 className="text-h3 mb-3" style={{ color: "var(--color-charcoal)" }}>
                4. Equal Housing Opportunity &amp; Fair Housing Policy
              </h2>
              <p>
                {AGENT_NAME} and {BROKERAGE_NAME} fully support the principles of the Federal Fair
                Housing Act (Title VIII of the Civil Rights Act of 1968, as amended), the Americans
                with Disabilities Act, the Idaho Fair Housing Law, and the National Association of
                REALTORS® Code of Ethics. Real estate services are provided without discrimination
                based on race, color, religion, sex, handicap/disability, familial status, national
                origin, sexual orientation, or gender identity.
              </p>
            </section>

            <section>
              <h2 className="text-h3 mb-3" style={{ color: "var(--color-charcoal)" }}>
                5. Coeur d&apos;Alene Regional REALTORS® MLS, IDX &amp; Market Data Disclaimers
              </h2>
              <p className="mb-3">
                Market snapshots, neighborhood price ranges, school district references, commute
                estimates, and educational guides published on{" "}
                <span className="font-medium">chelseyfanning.com</span> are informational summaries
                compiled in good faith and are <strong>not</strong> legal, tax, lending, survey,
                zoning, or engineering advice. Buyers and sellers should verify parcel zoning, school
                attendance boundaries, HOA covenants, square footage, lot lines, private well logs,
                and septic permits directly with Kootenai County, Panhandle Health District, the
                applicable school district, and licensed inspectors.
              </p>
              <p>
                Outbound property search links connect to authorized IDX search portals powered by
                data from the Coeur d&apos;Alene Regional REALTORS® Multiple Listing Service
                (CRMLS/Selkirk/Intermountain participating feeds) through {BROKERAGE_NAME}. Listing
                information on external IDX portals is deemed reliable but is not guaranteed accurate
                by the MLS or {BROKERAGE_NAME}, is provided exclusively for consumers&apos; personal,
                non-commercial use to identify prospective properties for purchase, and remains
                subject to prior sale, price change, or withdrawal without notice.
              </p>
            </section>

            <section
              className="rounded-2xl p-6 border"
              style={{
                backgroundColor: "var(--color-surface)",
                borderColor: "rgba(196,185,172,0.4)",
              }}
            >
              <h2 className="text-h4 mb-2" style={{ color: "var(--color-charcoal)" }}>
                Questions About Privacy or Agency Representation?
              </h2>
              <p className="text-sm mb-3" style={{ color: "var(--color-text)" }}>
                Contact {AGENT_NAME}, REALTOR® ({BROKERAGE_NAME}, Idaho License {LICENSE_NUMBER})
                directly:
              </p>
              <p className="text-sm font-medium">
                <a href={PHONE_HREF} className="underline" style={{ color: "var(--color-primary)" }}>
                  {PHONE}
                </a>{" "}
                ·{" "}
                <a
                  href={`mailto:${EMAIL}`}
                  className="underline"
                  style={{ color: "var(--color-primary)" }}
                >
                  {EMAIL}
                </a>{" "}
                ·{" "}
                <Link href="/contact" className="underline" style={{ color: "var(--color-primary)" }}>
                  Contact Page →
                </Link>
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
