export const siteIdentity = {
  name: "Alquimia Jurídica",
  fullName: "Alquimia Jurídica | Abogados y Peritos",
  description: "Servicios jurídicos y periciales. Conocimiento del derecho, análisis técnico y estrategia profesional.",
  locale: "es_MX",
  socialImage: "/images/seo/social-preview.jpg",
  logo: "/images/seo/institutional-logo.png",
} as const;

type SeoEnvironment = {
  SEO_SITE_URL?: string;
  SEO_ALLOW_INDEXING?: string;
  NODE_ENV?: string;
  VERCEL_ENV?: string;
};

// El dominio canónico debe ser un origen HTTPS, sin credenciales, rutas ni parámetros.
export function parseSiteOrigin(value: string | undefined): string | undefined {
  if (!value?.trim()) return undefined;
  try {
    const url = new URL(value.trim());
    const host = url.hostname.toLowerCase();
    if (url.protocol !== "https:" || url.username || url.password ||
        url.pathname !== "/" || url.search || url.hash || url.port ||
        !host.includes(".") || host.endsWith(".localhost") || host.endsWith(".local") ||
        host.endsWith(".test") || host.endsWith(".invalid") || host.endsWith(".example") ||
        host === "example.com" || host === "example.org" || host === "example.net" ||
        /^\d+\.\d+\.\d+\.\d+$/.test(host)) return undefined;
    return url.origin;
  } catch {
    return undefined;
  }
}

export function getSeoConfig(environment: SeoEnvironment = {
  SEO_SITE_URL: process.env.SEO_SITE_URL,
  SEO_ALLOW_INDEXING: process.env.SEO_ALLOW_INDEXING,
  NODE_ENV: process.env.NODE_ENV,
  VERCEL_ENV: process.env.VERCEL_ENV,
}) {
  const origin = parseSiteOrigin(environment.SEO_SITE_URL);
  const isPreview = environment.VERCEL_ENV === "preview" || environment.VERCEL_ENV === "development";
  const indexable = Boolean(origin && environment.NODE_ENV === "production" &&
    environment.SEO_ALLOW_INDEXING?.trim() === "true" && !isPreview);
  return { origin, indexable };
}

export function absoluteSiteUrl(path: string, origin: string): string {
  if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) {
    throw new Error("Expected an internal absolute path.");
  }
  const url = new URL(path, origin);
  if (url.origin !== origin) throw new Error("Unexpected external URL.");
  return url.href;
}
