import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo/metadata";
import { ServicePageHeading } from "@/features/services/components/service-page-heading";
import { TrainingCatalog } from "@/features/training/components/training-catalog";
import { TrainingAreas } from "@/features/training/components/training-sections";
import { trainingEvents } from "@/content/training";

export const metadata: Metadata = createPageMetadata({
  title: "Capacitación y eventos",
  description: "Consulta convocatorias y el archivo académico de formación jurídica y pericial de Alquimia Jurídica.", path: "/capacitacion"
});

export default function TrainingPage() {
  return <main id="contenido" tabIndex={-1}>
    <ServicePageHeading title="Capacitación y eventos" description="Educación continua, actualización profesional y difusión del conocimiento jurídico y pericial." />
    <TrainingCatalog events={trainingEvents} />
    <TrainingAreas />
  </main>;
}
