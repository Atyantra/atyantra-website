import type { Metadata } from "next";
import { PageHero } from "@/components/sections";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <PageHero
      label="404"
      title="This page does not exist."
      lede="The address may be mistyped, or the page may have moved."
      primary={{ label: "Go to the home page", href: "/" }}
      secondary={{ label: "See jNI", href: "/jni" }}
    />
  );
}
