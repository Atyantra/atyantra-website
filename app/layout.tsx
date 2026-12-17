import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { SITE_URL } from "@/content/site";
import { FRAME } from "@/lib/ui";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

// Mono partner for meta, figures and the evidence label tags (unslop direction).
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const description =
  "Atyantra builds technology products. Our first is jNI, a network troubleshooting AI that finds why a network is broken and shows the evidence.";

export const viewport: Viewport = { themeColor: "#e8edf3" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Atyantra",
    template: "%s · Atyantra",
  },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Atyantra",
    title: "Atyantra",
    description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: "Atyantra", description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${plexMono.variable}`}>
      <body className="font-sans text-ink antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Nav />
        <main id="main" className={FRAME}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
