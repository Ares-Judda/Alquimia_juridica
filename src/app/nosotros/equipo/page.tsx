import { LegacyProfessionalProfile } from "../../../features/institutional/components/legacy-profile";
import { BreadcrumbJsonLd } from "../../../components/seo/structured-data";
import type { Metadata } from "next";
import { createPageMetadata } from "../../../lib/seo/metadata";
import { ServicePageHeading } from "../../../features/services/components/service-page-heading";
import { ProfessionalTeam, InstitutionalContact } from "../../../features/institutional/components/institutional-sections";

export const metadata: Metadata = createPageMetadata({
  title: "Equipo profesional",
  description: "Conoce las áreas jurídica y pericial de Alquimia Jurídica y solicita orientación profesional.", path: "/nosotros/equipo"
});

export default function TeamPage() {
  return (
    <main id="contenido" tabIndex={-1}>
      <BreadcrumbJsonLd items={[{ name: "Inicio", path: "/" }, { name: "Nosotros", path: "/nosotros" }, { name: "Equipo profesional", path: "/nosotros/equipo" }]} />
      <ServicePageHeading title="Equipo profesional" description="Una perspectiva jurídica y técnica para comprender las necesidades de cada asunto." parent={{ label: "Nosotros", href: "/nosotros" }} />
      <LegacyProfessionalProfile />
      <ProfessionalTeam />
      <InstitutionalContact />
    </main>
  );
}
