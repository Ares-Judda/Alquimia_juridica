import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo/metadata";
import { publications } from "@/content/publications";
import { ServicePageHeading } from "@/features/services/components/service-page-heading";
import { PublicationCatalog } from "@/features/publications/components/publication-catalog";
import { LegalLibrary } from "@/features/publications/components/publication-sections";

export const metadata: Metadata = createPageMetadata({ title: "Biblioteca jurídica y publicaciones", description: "Consulta artículos de archivo, materiales jurídicos y periciales y fuentes institucionales de legislación.", path: "/publicaciones" });

export default function PublicationsPage() {
  return <main id="contenido" tabIndex={-1}>
    <ServicePageHeading title="Biblioteca y publicaciones" description="Un espacio para explorar el conocimiento jurídico y pericial, recuperar nuestro archivo y consultar fuentes de información." />
    <PublicationCatalog items={publications} />
    <LegalLibrary />
  </main>;
}
