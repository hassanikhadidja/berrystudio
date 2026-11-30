import type { MetadataRoute } from "next";
import { contentUpdated, projects, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/contact", ...projects.map((project) => `/projects/${project.slug}`)];
  return pages.map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: contentUpdated,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
