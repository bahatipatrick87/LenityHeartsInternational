import type { MetadataRoute } from "next";
import { articles } from "@/content/articles";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["/", 1, "weekly"],
    ["/donate", 0.9, "monthly"],
    ["/get-involved", 0.9, "monthly"],
    ["/about", 0.8, "monthly"],
    ["/programmes", 0.8, "monthly"],
    ["/team", 0.7, "monthly"],
    ["/stories", 0.7, "weekly"],
    ["/contact", 0.6, "yearly"],
  ];
  return [
    ...pages.map(([path, priority, changeFrequency]) => ({ url: `${site.url}${path}`, priority, changeFrequency })),
    ...articles
      .filter((a) => a.kind === "internal")
      .map((a) => ({ url: `${site.url}/stories/${a.slug}`, lastModified: a.date, priority: 0.6, changeFrequency: "yearly" as const })),
  ];
}
