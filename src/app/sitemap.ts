import type { MetadataRoute } from "next";
import { restaurant } from "@/config/restaurant";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = restaurant.siteUrl || "https://example.com";
  const now = new Date();

  const routes = [
    { path: "", priority: 1 },
    { path: "/menu", priority: 0.9 },
    { path: "/about", priority: 0.8 },
    { path: "/family-dining", priority: 0.85 },
    { path: "/offers", priority: 0.8 },
    { path: "/visit-us", priority: 0.85 },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: route.priority,
  }));
}
