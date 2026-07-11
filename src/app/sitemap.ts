import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: SITE.url,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
      alternates: { languages: { de: SITE.url, en: `${SITE.url}/en` } },
    },
    { url: `${SITE.url}/en`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE.url}/impressum`, lastModified: now, priority: 0.2 },
    { url: `${SITE.url}/datenschutz`, lastModified: now, priority: 0.2 },
    { url: `${SITE.url}/agb`, lastModified: now, priority: 0.2 },
  ];
}
