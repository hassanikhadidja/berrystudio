import type { MetadataRoute } from "next";
import { contentUpdated, publicProjects, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/contact", ...publicProjects.map((project) => `/projects/${project.slug}`)];
  return pages.map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: contentUpdated,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
