import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { platformPages, solutionPages } from "@/lib/content";
import { docs } from "@/lib/docs";

const fixedRoutes = [
  "",
  "/platform",
  "/editions",
  "/solutions",
  "/how-it-works",
  "/deploy",
  "/architecture",
  "/security",
  "/docs",
  "/roadmap",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/product-tour",
];
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...fixedRoutes,
    ...docs.slice(1).map(({ id }) => `/docs/${id}`),
    ...platformPages.map(({ slug }) => `/platform/${slug}`),
    ...solutionPages.map(({ slug }) => `/solutions/${slug}`),
  ];
  return paths.map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: path === "/roadmap" || path === "/docs" ? "monthly" : "yearly",
    priority:
      path === "" ? 1 : path.startsWith("/platform") || path.startsWith("/solutions") ? 0.8 : 0.6,
  }));
}
