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

export const navLinks = [
  { label: "Products", href: "/jni" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/#about" },
  { label: "Security", href: "/security" },
  { label: "Contact", href: "/contact" },
];

export const earlyAccess = { label: "Early access", href: "/contact?topic=early-smb" };

export const footerLinks = [
  { label: "jNI", href: "/jni" },
  { label: "Services", href: "/services" },
  { label: "Security", href: "/security" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

/** Every public route, for the sitemap. */
export const routes = [
  "/",
  "/jni",
  "/jni/small-business",
  "/jni/enterprise",
  "/services",
  "/security",
  "/contact",
  "/privacy",
  "/terms",
];
