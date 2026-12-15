import type { NextConfig } from "next";

// Other domains that point at this deployment. Each one redirects permanently
// to the main domain, atyantra.com. (Also set these as redirect domains in the
// Vercel project's Domains settings.)
const otherHosts = ["www.atyantra.com", "atyantratech.com", "www.atyantratech.com"];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...otherHosts.map((host) => ({
        source: "/:path*",
        has: [{ type: "host" as const, value: host }],
        destination: "https://atyantra.com/:path*",
        permanent: true,
      })),
      // Old paths from the previous site.
      { source: "/contact/sales", destination: "/contact", permanent: true },
      { source: "/contact/security", destination: "/security#report", permanent: true },
      { source: "/trust", destination: "/security", permanent: true },
      { source: "/whitepaper", destination: "/jni", permanent: true },
      { source: "/about", destination: "/#about", permanent: true },
    ];
  },
};

export default nextConfig;
