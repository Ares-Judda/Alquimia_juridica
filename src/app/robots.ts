import type { MetadataRoute } from "next";
import { absoluteSiteUrl, getSeoConfig } from "@/src/config/seo";

export default function robots(): MetadataRoute.Robots {
  const { origin, indexable } = getSeoConfig();
  return {
    // Permitimos rastrear páginas públicas para que el buscador pueda leer noindex.
    // robots.txt no es un control de acceso ni una medida de confidencialidad.
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    ...(origin && indexable ? { sitemap: absoluteSiteUrl("/sitemap.xml", origin) } : {}),
  };
}
