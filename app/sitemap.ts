import type { MetadataRoute } from "next";
import { archiveArticles } from "@/lib/data";

const siteUrl = "https://kcaleb-archive.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/archive", "/characters", "/gallery"].map(
    (path) => ({
      url: `${siteUrl}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    })
  );

  const articleRoutes = archiveArticles.map((a) => ({
    url: `${siteUrl}/archive/${a.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...articleRoutes];
}
