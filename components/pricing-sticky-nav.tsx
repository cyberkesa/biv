"use client";

import { useEffect, useState } from "react";
import { PRICING_NAV } from "@/lib/pricing";

export function PricingStickyNav() {
  const [active, setActive] = useState(PRICING_NAV[0]?.id ?? "");

  useEffect(() => {
    const sections = PRICING_NAV.map(({ id }) => document.getElementById(id)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );

    sections.forEach((el) => observer.observe(el!));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="no-scrollbar sticky top-header-offset z-sticky-subnav -mx-4 mb-section-header overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <nav
        aria-label="Разделы прайса"
        className="glass inline-flex min-w-max snap-x snap-mandatory gap-2 rounded-full p-1.5"
      >
        {PRICING_NAV.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
            }}
            className={`shrink-0 snap-start rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
              active === id ? "btn-gold shadow-gold-hover" : "text-muted hover:text-gold hover:bg-gold-muted/10"
            }`}
          >
            {label}
          </a>
        ))}
      </nav>
    </div>
  );
}
