import type { MetadataRoute } from "next";
import { absoluteSiteUrl, getSeoConfig } from "@/config/seo";
import { getPublicRoutes } from "@/lib/seo/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const { origin, indexable } = getSeoConfig();
  if (!origin || !indexable) return [];
  // No inventamos fechas de modificación para el material histórico.
  return getPublicRoutes().map((path) => ({ url: absoluteSiteUrl(path, origin) }));
}
