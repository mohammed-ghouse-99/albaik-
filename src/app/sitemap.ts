import type { MetadataRoute } from "next";
import { restaurant } from "@/config/restaurant";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = restaurant.siteUrl || "https://example.com";
  const now = new Date();

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/menu`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];
}
