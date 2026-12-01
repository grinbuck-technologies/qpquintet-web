/**
 * CONTENT RULE: Do not name "spices and masalas" (or any other specific
 * commodity) as the company's current focus, primary activity, or defining
 * category anywhere on the site outside of the Focus Areas section's
 * explicit "starting point, not our identity" framing. The company's
 * positioning is deliberately category-agnostic. When writing new copy,
 * do not reintroduce commodity-specific framing as a shorthand for "what
 * the company does."
 */

/** Core company identity used for page titles, metadata, and body copy. */
export const siteConfig = {
  name: "QP Quintet Ventures Canada Inc.",
  tagline: "Trade & Investment",
  description:
    "QP Quintet Ventures Canada Inc. is a bidirectional trade and investment company building the commercial channels, distribution infrastructure, and capital pathways connecting Canada and India. Our first trade lines are in active development, with capability designed to extend across categories as opportunity leads.",
  contactEmail: "admin@qpquintet.ca",
  headOfficeLocation: "Victoria, Canada",
} as const;

/** Canonical route paths, referenced instead of hardcoded strings throughout the app. */
export const routes = {
  home: "/",
  about: "/about",
  bulkOrder: "/bulk-order",
  contact: "/contact",
} as const;

/** A single entry in the primary site navigation. */
export interface NavLink {
  href: string;
  label: string;
  /** Rendered as the header's single filled button. Only one link should set this. */
  primary?: boolean;
}

/** Links rendered in the primary site navigation, in display order. */
export const navLinks: NavLink[] = [
  { href: routes.about, label: "About" },
  { href: routes.contact, label: "Contact", primary: true },
];

/** A single labeled fact shown in the trade-facts strip. */
export interface TradeFact {
  label: string;
  value: string;
}

/** Trade facts displayed in the homepage facts band, in display order. */
export const tradeFacts = {
  corridor: { label: "Trade corridor", value: "Canada ⇆ India" },
  framework: { label: "Framework", value: "India-Canada CEPA" },
  offices: { label: "Offices", value: "Victoria · Kolkata · Gurugram" },
  status: { label: "Status", value: "First trade lines in development" },
} satisfies Record<string, TradeFact>;

/** One end of the trade corridor, plotted on the globe from real coordinates and labelled by country only. */
export interface CorridorEnd {
  label: string;
  /** Decimal degrees, north positive. Anchored on the head office city of that end. */
  lat: number;
  /** Decimal degrees, east positive. */
  lon: number;
}

/** The two ends of the corridor: Canada at Victoria, India at Kolkata. */
export const CORRIDOR_ENDS = {
  canada: { label: "Canada", lat: 48.4284, lon: -123.3656 },
  india: { label: "India", lat: 22.5726, lon: 88.3639 },
} as const satisfies Record<string, CorridorEnd>;

/** Brand colours for one entity's official QP lockup (matches /public/logo). */
export interface LockupPalette {
  q: readonly string[];
  p: readonly string[];
  text: string;
  rule: string;
}

/** One of the two legal entities that form either end of the corridor. */
export interface Entity {
  id: "canada" | "india";
  legalName: string;
  lockupName: string;
  lockupSuffix: string;
  country: string;
  basedIn: string;
  palette: LockupPalette;
}

/** The Canadian and Indian entities, used by the header, footer, home and About pages. */
export const ENTITIES = {
  canada: {
    id: "canada",
    legalName: "QP Quintet Ventures Canada Inc.",
    lockupName: "Quintet Ventures",
    lockupSuffix: "CANADA INC.",
    country: "Canada",
    basedIn: "Victoria, BC",
    palette: {
      q: ["#7a0010", "#C8102E", "#e86060", "#ffffff", "#e03030", "#C8102E", "#ff9999", "#ffffff"],
      p: ["#7a0010", "#C8102E", "#e86060", "#ffffff", "#e03030", "#C8102E", "#7a0010"],
      text: "#C8102E",
      rule: "rgba(200,16,46,0.55)",
    },
  },
  india: {
    id: "india",
    legalName: "QP Quintet Enterprises Private Limited",
    lockupName: "Quintet Enterprises",
    lockupSuffix: "PRIVATE LIMITED",
    country: "India",
    basedIn: "Kolkata · Gurugram",
    palette: {
      q: ["#cc6600", "#FF9933", "#ffcc88", "#ffffff", "#ffbb55", "#FF9933", "#ffe0c0", "#ffffff"],
      p: ["#0a4d0a", "#138808", "#4ccc4c", "#ffffff", "#2eaa2e", "#138808", "#0a4d0a"],
      text: "#FF9933",
      rule: "rgba(255,153,51,0.5)",
    },
  },
} as const satisfies Record<string, Entity>;
