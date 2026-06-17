/**
 * Canonical UI token names ↔ CSS variables ↔ Tailwind utilities.
 * Source of truth for values: app/globals.css (:root / .dark).
 */

export const UI_TOKEN_MAP = {
  color: {
    bg: { css: "--background", tw: "bg-background" },
    fg: { css: "--foreground", tw: "text-foreground" },
    surface: { css: "--card", tw: "bg-card" },
    muted: { css: "--muted-foreground", tw: "text-muted" },
    gold: { css: "--gold", tw: "text-gold" },
    goldMuted: { css: "--gold-muted", tw: "bg-gold-muted" },
    goldFrom: { css: "--gold-grad-from", tw: "from-gold-from" },
    goldVia: { css: "--gold-grad-via", tw: "from-gold-via" },
    goldTo: { css: "--gold-grad-to", tw: "to-gold-to" },
    onGold: { css: "--on-gold", tw: "text-on-gold" },
  },
  spacing: {
    sectionY: { css: "--space-section-y", tw: "section-y" },
    sectionHeader: { css: "--space-section-header", tw: "mb-section-header" },
    card: { css: "--space-card", tw: "card-p" },
    grid: { css: "--space-grid", tw: "gap-grid" },
    gridMd: { css: "--space-grid-md", tw: "gap-grid-md" },
    gridSm: { css: "--space-grid-sm", tw: "gap-grid-sm" },
    gridLg: { css: "--space-grid-lg", tw: "gap-grid-lg" },
    bentoGap: { css: "--space-bento-gap", tw: "gap-bento-gap" },
  },
  typography: {
    display: { css: "--text-display", tw: "text-display" },
    section: { css: "--text-section", tw: "text-section" },
    lead: { css: "--text-lead", tw: "text-lead" },
    eyebrow: { css: "--text-eyebrow", tw: "text-eyebrow" },
    label: { css: "--text-label", tw: "text-label" },
  },
  zIndex: {
    raised: { css: "--z-raised", tw: "z-raised" },
    stickySubnav: { css: "--z-sticky-subnav", tw: "z-sticky-subnav" },
    overlay: { css: "--z-overlay", tw: "z-overlay" },
    header: { css: "--z-header", tw: "z-header" },
  },
} as const;

/** Legacy Tailwind aliases in globals.css @theme — deprecated; use canonical names in code. */
export const UI_TOKEN_ALIASES = {
  "accent-gold": "gold",
  "accent-gold-muted": "gold-muted",
  slate: "muted",
  "gold-primary": "gold-via",
  "gold-dark": "gold-from",
  "gold-light": "gold-to",
  dark: "on-gold",
} as const;
