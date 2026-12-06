import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo/metadata";
import { ServicePageHeading } from "@/features/services/components/service-page-heading";
import { ForensicCatalog } from "@/features/services/components/forensic-catalog";

export const metadata: Metadata = createPageMetadata({ title: "Servicios periciales", description: "Explora las especialidades periciales de Alquimia Jurídica y consulta su disponibilidad.", path: "/peritajes" });

export default function ForensicServicesPage() {
  return <main id="contenido" tabIndex={-1}><ServicePageHeading title="Servicios periciales" description="Análisis técnico y científico de la información y los elementos de prueba." /><ForensicCatalog /></main>;
}
