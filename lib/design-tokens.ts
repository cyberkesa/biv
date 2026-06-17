/**
 * Raw design values for non-CSS contexts (metadata, Image dimensions).
 * Color hex values must stay in sync with app/globals.css :root / .dark.
 *
 * Canonical CSS names: --background, --gold, --gold-grad-from|via|to, --on-gold
 */
export const DESIGN_TOKENS = {
  backgroundLight: "#f7f3eb",
  backgroundDark: "#0c0c0e",
  onGold: "#0c0c0e",
  heroMarkSize: 88,
  logoSizeSm: 32,
  logoSizeMd: 34,
  logoSizeLg: 36,
  goldGradLight: {
    from: "#7a5616",
    via: "#b8862a",
    to: "#dbb44a",
  },
  goldGradDark: {
    from: "#966b23",
    via: "#e6b94d",
    to: "#fff1b5",
  },
} as const;
