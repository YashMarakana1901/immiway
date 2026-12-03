import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { visaServices } from "@/data/visas";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/trade-courses",
    "/skills-assessment",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/code-of-conduct",
  ].map((route) => ({
    url: `${siteConfig.url}${route}`,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : route === "/services" ? 0.9 : 0.7,
  }));

  const serviceRoutes = visaServices.map((visa) => ({
    url: `${siteConfig.url}/services/${visa.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...serviceRoutes];
}

