import type { MetadataRoute } from "next";
import { routes, SITE_URL } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path.startsWith("/jni") ? 0.8 : 0.5,
  }));
}
