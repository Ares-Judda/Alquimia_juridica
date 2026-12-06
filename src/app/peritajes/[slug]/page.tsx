import { BreadcrumbJsonLd } from "@/src/components/seo/structured-data";
import type { Metadata } from "next";
import { createPageMetadata } from "@/src/lib/seo/metadata";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { findForensicService, forensicCategories, forensicServices } from "@/src/content/services";
import { ServicePageHeading } from "@/src/features/services/components/service-page-heading";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return forensicServices.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = findForensicService((await params).slug);
  if (!service) notFound();
  return createPageMetadata({ title: service.title, description: service.description, path: `/peritajes/${service.slug}` });
}

export default async function ForensicDetailPage({ params }: Props) {
  const service = findForensicService((await params).slug);
  if (!service) notFound();
  return (
    <main id="contenido" tabIndex={-1}>
      <BreadcrumbJsonLd items={[{ name: "Inicio", path: "/" }, { name: "Peritajes", path: "/peritajes" }, { name: service.title, path: `/peritajes/${service.slug}` }]} />
      <ServicePageHeading title={service.title} description={service.description} parent={{ label: "Peritajes", href: "/peritajes" }} />
      <section className="light-section section-spacing" aria-labelledby="scope-heading">
        <div className="site-container detail-grid">
          <article className="detail-copy"><p className="eyebrow">{forensicCategories[service.category]}</p><h2 id="scope-heading">Aspectos que puede comprender el análisis</h2><ul className="detail-list">{service.scope.map((item) => <li key={item}><Check size={19} aria-hidden="true" /><span>{item}</span></li>)}</ul><p>La metodología y el alcance dependen del objetivo de la consulta, de los elementos disponibles y de la valoración profesional. No se garantiza un resultado determinado.</p><Link href="/peritajes" className="service-link"><ArrowLeft size={18} aria-hidden="true" /> Volver a las especialidades</Link></article>
          <aside className="detail-aside"><p className="eyebrow">Atención profesional</p><h2>¿Necesitas orientación?</h2><p>Consulta con el despacho la viabilidad, disponibilidad y condiciones del servicio.</p><Link href={`/contacto?area=forensic&specialty=${encodeURIComponent(service.slug)}`} className="button button-gold">Solicitar información <ArrowRight size={18} aria-hidden="true" /></Link></aside>
        </div>
      </section>
    </main>
  );
}
