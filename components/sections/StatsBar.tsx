import React from "react";
import Link from "next/link";
import { PROFILE_LINKS, ZILLOW_REVIEW_SNAPSHOT } from "@/lib/business";

const STATS = [
  {
    value: `${ZILLOW_REVIEW_SNAPSHOT.rating}★`,
    label: "Zillow Rating",
    detail: "13 reviews · checked September 22, 2026",
    href: PROFILE_LINKS.zillow,
    external: true,
  },
  {
    value: "2018",
    label: "Licensed Since",
    detail: "Get to know Chelsey",
    href: "/about",
    external: false,
  },
  {
    value: "Recent Work",
    label: "Buyers & Sellers",
    detail: "Explore local transactions and listings",
    href: "/experience",
    external: false,
  },
];

export default function StatsBar() {
  return (
    <section style={{ backgroundColor: "var(--color-surface)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5">
        <div
          className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x"
          style={{ borderColor: "rgba(196,185,172,0.4)" } as React.CSSProperties}
        >
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center text-center py-5 md:py-4 md:px-8 fade-in-up"
            >
              <p className="text-3xl font-medium mb-1" style={{ color: "var(--color-primary)" }}>
                {stat.value}
              </p>
              <p className="text-sm font-semibold mb-1" style={{ color: "var(--color-charcoal)" }}>
                {stat.label}
              </p>
              <p className="text-xs" style={{ color: "var(--color-muted)" }}>
                {stat.external ? (
                  <a
                    href={stat.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    {stat.detail}
                  </a>
                ) : (
                  <Link href={stat.href} className="underline">
                    {stat.detail}
                  </Link>
                )}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
