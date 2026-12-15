import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ContourField } from "@/components/ContourField";
import { SITE_URL } from "@/content/site";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const description =
  "Atyantra builds technology products. Our first is jNI, a network troubleshooting AI that finds why a network is broken and shows the evidence.";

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
    <html lang="en" className={inter.variable}>
      <body className="font-sans text-ink antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <ContourField />
        <div className="relative z-10">
          <Nav />
          <main id="main">{children}</main>
        </div>
        <Footer />
      </body>
    </html>
  );
}
