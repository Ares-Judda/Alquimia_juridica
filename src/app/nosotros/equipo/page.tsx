import type { Metadata } from "next";
import { ServicePageHeading } from "@/src/features/services/components/service-page-heading";
import { ProfessionalTeam, InstitutionalContact } from "@/src/features/institutional/components/institutional-sections";

export const metadata: Metadata = {
  title: "Equipo profesional",
  description: "Conoce las áreas jurídica y pericial de Alquimia Jurídica y solicita orientación profesional.",
};

export default function TeamPage() {
  return (
    <main id="contenido" tabIndex={-1}>
      <ServicePageHeading title="Equipo profesional" description="Una perspectiva jurídica y técnica para comprender las necesidades de cada asunto." parent={{ label: "Nosotros", href: "/nosotros" }} />
      <ProfessionalTeam />
      <InstitutionalContact />
    </main>
  );
}
