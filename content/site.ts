// Company facts and navigation. Values marked PLACEHOLDER wait on the founder
// (see docs/rework-2026-12.md, section 7).

export const SITE_URL = "https://atyantra.com";

export const company = {
  // PLACEHOLDER: founder to confirm the legal entity name.
  legalName: "Atyantra Technologies LLC",
  // PLACEHOLDER: founder to confirm.
  locations: "India and USA",
  email: {
    sales: "sales@atyantra.io",
    security: "ciso@atyantra.io",
  },
};

export type NavItem = { label: string; href: string; note?: string };
export type NavGroup = { label: string; href?: string; items?: NavItem[] };

/** Main navigation, grouped like the Cloudflare reference. */
export const nav: NavGroup[] = [
  {
    label: "Products",
    items: [
      { label: "jNI", href: "/jni", note: "Network troubleshooting AI · pre-launch" },
      { label: "How jNI works", href: "/jni/how-it-works", note: "Checks, evidence labels and rules" },
    ],
  },
  {
    label: "Solutions",
    items: [
      { label: "Small and medium business", href: "/jni/small-business", note: "Offices up to about 500 devices" },
      { label: "Enterprise", href: "/jni/enterprise", note: "Multi-site networks · pilots planned" },
    ],
  },
  { label: "Services", href: "/services" },
  {
    label: "Company",
    items: [
      { label: "About", href: "/about", note: "Who we are and how we build" },
      { label: "Security", href: "/security", note: "How jNI handles your network" },
      { label: "Contact", href: "/contact", note: "Early access, pilots, consulting" },
    ],
  },
];

export const earlyAccess = { label: "Early access", href: "/contact?topic=early-smb" };

export const footerGroups: { label: string; items: NavItem[] }[] = [
  {
    label: "Product",
    items: [
      { label: "jNI", href: "/jni" },
      { label: "How jNI works", href: "/jni/how-it-works" },
      { label: "Small and medium business", href: "/jni/small-business" },
      { label: "Enterprise", href: "/jni/enterprise" },
    ],
  },
  {
    label: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Security", href: "/security" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    label: "Legal",
    items: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

/** Every public route, for the sitemap. */
export const routes = [
  "/",
  "/jni",
  "/jni/how-it-works",
  "/jni/small-business",
  "/jni/enterprise",
  "/services",
  "/about",
  "/security",
  "/contact",
  "/privacy",
  "/terms",
];
