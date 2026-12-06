import type { Metadata } from "next";
import { ServicePageHeading } from "@/src/features/services/components/service-page-heading";
import { ForensicCatalog } from "@/src/features/services/components/forensic-catalog";

export const metadata: Metadata = { title: "Servicios periciales", description: "Explora las especialidades periciales de Alquimia Jurídica y consulta su disponibilidad." };

export default function ForensicServicesPage() {
  return <main id="contenido" tabIndex={-1}><ServicePageHeading title="Servicios periciales" description="Análisis técnico y científico de la información y los elementos de prueba." /><ForensicCatalog /></main>;
}
