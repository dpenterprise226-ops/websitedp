import type { MetadataRoute } from "next";
import { siteData } from "@/data/siteData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://dpintech.com";

  const staticRoutes = [
    "",
    "/servicios",
    "/productos/pixnuby",
    "/nosotros",
    "/trabajos",
    "/blog",
    "/contacto",
    "/privacidad",
    "/aviso-legal",
    "/cookies",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const serviceRoutes = siteData.services.map((s) => ({
    url: `${baseUrl}/servicios/${s.slug}`,
    lastModified: new Date(),
  }));

  const blogRoutes = siteData.blogPosts.map((p) => ({
    url: `${baseUrl}/blog/${p.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes];
}
