import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo/metadata";
import Link from "next/link";
import { ArrowRight, Scale, FileText, Car, Landmark } from "lucide-react";
import { legalServices } from "@/content/services";
import { ServicePageHeading } from "@/features/services/components/service-page-heading";

export const metadata: Metadata = createPageMetadata({ title: "Servicios jurídicos", description: "Conoce las áreas de orientación jurídica, contratos, convenios y gestiones de Alquimia Jurídica.", path: "/servicios" });
const icons: Record<string, typeof Scale> = { "legal-1": Scale, "legal-2": FileText, "legal-3": Car, "legal-4": Landmark };

export default function LegalServicesPage() {
  return (
    <main id="contenido" tabIndex={-1}>
      <ServicePageHeading title="Servicios jurídicos" description="Orientación y estrategia legal con un enfoque profesional y multidisciplinario." />
      <section className="light-section section-spacing" aria-labelledby="legal-heading"><div className="site-container"><div className="section-heading"><p className="eyebrow">Áreas de atención</p><h2 id="legal-heading">Conoce nuestros servicios</h2></div><div className="catalog-grid legal-catalog-grid">{legalServices.map((item) => { const Icon = icons[item.id] ?? Scale; return <article className="catalog-card" key={item.id}><span className="catalog-icon"><Icon size={30} strokeWidth={1.5} aria-hidden="true" /></span><h3>{item.title}</h3><p>{item.description}</p><Link className="service-link" href={`/contacto?area=legal&specialty=${item.id}`} aria-label={`Consultar ${item.title}`}>Solicitar información <ArrowRight size={18} aria-hidden="true" /></Link></article>; })}</div><p className="catalog-note">Consulta la disponibilidad y el alcance de cada servicio con el despacho.</p></div></section>
      <section className="dark-section section-spacing"><div className="site-container about-copy"><p className="eyebrow">Derecho y ciencia</p><h2>Conoce también las especialidades periciales.</h2><p>Explora el catálogo de servicios técnicos.</p><Link className="button button-gold" href="/peritajes">Explorar peritajes <ArrowRight size={18} aria-hidden="true" /></Link></div></section>
    </main>
  );
}
