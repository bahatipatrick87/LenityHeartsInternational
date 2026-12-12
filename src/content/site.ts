/**
 * Organisation-wide facts used across pages, metadata and structured data.
 * Update contact details here once and every page follows.
 */

function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export const site = {
  name: "Lenity Hearts Organisation",
  shortName: "LHO",
  motto: "We Rise by Lifting Others.",
  tagline: "Building Stronger Communities, Together.",
  description:
    "A community-based organisation in Luweero District, Uganda, working with communities to create practical solutions through participation, empowerment and locally driven action.",
  url: resolveSiteUrl(),
  /** False until the site has a public address (NEXT_PUBLIC_SITE_URL or Vercel); QR codes stay hidden until then. */
  hasPublicUrl: !/^https?:\/\/(localhost|127\.|0\.0\.0\.0)/.test(resolveSiteUrl()),
  /** Contact office. */
  location: "Kampala, Uganda",
  /** Registered community base (constitution, Article 1). */
  base: {
    short: "Luweero District, Uganda",
    full: "Kazinga village, Bamugolodde parish, Butuntumula sub-county, Katikamu North, Luweero District",
  },
  email: "lenityheartsinternational@gmail.com",
  phones: [
    { display: "+256 784 686 120", href: "tel:+256784686120" },
    { display: "+256 759 489 853", href: "tel:+256759489853" },
  ],
  forms: {
    volunteer: "https://forms.gle/AoCMkNr7xcnEngNb9",
    membership: "https://forms.gle/iYtmfEG7q2q3J7M28",
  },
  social: {
    youtube: "https://www.youtube.com/@lenityhearts",
  },
  /** Official registration statement for the footer, e.g. "Registered NGO in Uganda — Reg. No. …". Leave null until confirmed. */
  registration: null as string | null,
} as const;

export type NavItem = {
  href: string;
  label: string;
  /** Dropdown entries (desktop menu) and indented sub-links (mobile menu). */
  children?: { href: string; label: string; description: string }[];
  /** Text of the dropdown's closing "see everything" link to `href`. */
  overviewLabel?: string;
};

export const mainNav: NavItem[] = [
  { href: "/", label: "Home" },
  {
    href: "/about",
    label: "About",
    overviewLabel: "About LHO",
    children: [
      { href: "/about#who-we-are", label: "Who we are", description: "Our story and how we work with communities" },
      { href: "/about#vision", label: "Vision, mission & values", description: "What we believe and work towards" },
      { href: "/team", label: "Our team", description: "The people leading LHO's work" },
      { href: "/team#governance", label: "Governance & accountability", description: "How LHO is run, and how money is controlled" },
      { href: "/team#safeguarding", label: "Safeguarding", description: "Keeping children and vulnerable people safe" },
    ],
  },
  {
    href: "/programmes",
    label: "Programmes",
    overviewLabel: "View all programmes",
    children: [
      { href: "/programmes#focus", label: "Our areas of focus", description: "Eight ways we work alongside communities" },
      { href: "/programmes#hei", label: "Hearts for the Earth (HEI)", description: "Fruit trees in schools for nutrition and climate action" },
      { href: "/programmes#menstrual-health", label: "Menstrual Health & MHASI 2026", description: "Dignity, health education and advocacy for girls" },
      { href: "/programmes#see", label: "Skills for Economic Empowerment", description: "Learn. Apply. Earn. Thrive." },
    ],
  },
  { href: "/stories", label: "Stories" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "/contact", label: "Contact" },
];

/** Builds a mailto: link with an encoded subject and optional body. */
export function mailto(subject: string, body?: string): string {
  const params = new URLSearchParams({ subject });
  if (body) params.set("body", body);
  // URLSearchParams encodes spaces as "+", which mail clients show literally.
  return `mailto:${site.email}?${params.toString().replace(/\+/g, "%20")}`;
}
