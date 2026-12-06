import type { Metadata } from "next";
import { ServicePageHeading } from "@/src/features/services/components/service-page-heading";
import { InstitutionalPurpose, InstitutionalValues, InstitutionalHistory, InstitutionalContact } from "@/src/features/institutional/components/institutional-sections";

export const metadata: Metadata = {
  title: "Nosotros",
  description: "Conoce la identidad, el enfoque jurídico y pericial y los principios de Alquimia Jurídica.",
};

export default function AboutPage() {
  return (
    <main id="contenido" tabIndex={-1}>
      <ServicePageHeading title="Sobre Alquimia Jurídica" description="Derecho, conocimiento técnico y orientación profesional en una misma propuesta." />
      <InstitutionalPurpose />
      <InstitutionalValues />
      <InstitutionalHistory />
      <InstitutionalContact showTeamLink />
    </main>
  );
}
