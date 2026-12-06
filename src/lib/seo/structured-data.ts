import { absoluteSiteUrl, siteIdentity } from "@/src/config/seo";

export type Breadcrumb = Readonly<{ name: string; path: string }>;

export function createOrganizationGraph(origin: string) {
  const url = absoluteSiteUrl("/", origin);
  const organizationId = `${url}#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: siteIdentity.name,
        description: siteIdentity.description,
        url,
        logo: absoluteSiteUrl(siteIdentity.logo, origin),
      },
      {
        "@type": "WebSite",
        "@id": `${url}#website`,
        name: siteIdentity.name,
        url,
        inLanguage: "es-MX",
        publisher: { "@id": organizationId },
      },
    ],
  };
}

export function createBreadcrumbData(origin: string, items: readonly Breadcrumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: absoluteSiteUrl(path, origin),
    })),
  };
}

// Impide cerrar la etiqueta script mediante texto procedente del contenido.
export function serializeStructuredData(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
