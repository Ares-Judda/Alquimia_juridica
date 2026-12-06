import { getSeoConfig } from "@/src/config/seo";
import { createBreadcrumbData, createOrganizationGraph, serializeStructuredData, type Breadcrumb } from "@/src/lib/seo/structured-data";

function JsonLd({ data }: Readonly<{ data: object }>) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeStructuredData(data) }} />;
}

export function OrganizationJsonLd() {
  const { origin, indexable } = getSeoConfig();
  if (!origin || !indexable) return null;
  return <JsonLd data={createOrganizationGraph(origin)} />;
}

export function BreadcrumbJsonLd({ items }: Readonly<{ items: readonly Breadcrumb[] }>) {
  const { origin, indexable } = getSeoConfig();
  if (!origin || !indexable || items.length < 2) return null;
  return <JsonLd data={createBreadcrumbData(origin, items)} />;
}
