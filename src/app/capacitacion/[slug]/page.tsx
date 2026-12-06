import { Suspense } from "react";
import { DetailLoading } from "../../../components/layout/detail-loading";
import { BreadcrumbJsonLd } from "../../../components/seo/structured-data";
import type { Metadata } from "next";
import { createPageMetadata } from "../../../lib/seo/metadata";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { findTrainingEvent, trainingEvents, trainingFormats } from "../../../content/training";
import { ServicePageHeading } from "../../../features/services/components/service-page-heading";
import styles from "../../../features/training/components/training.module.css";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return trainingEvents.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const event = findTrainingEvent((await params).slug);
  if (!event) notFound();
  return createPageMetadata({ title: event.title, description: event.description, path: `/capacitacion/${event.slug}` });
}

export default function TrainingDetailPage({ params }: Props) {
  return (
    <main id="contenido" tabIndex={-1}>
      <Suspense fallback={<DetailLoading title="Actividad académica" description="Preparando el programa y la información de la actividad." parent={{ label: "Capacitación", href: "/capacitacion" }} />}>
        <TrainingDetailContent params={params} />
      </Suspense>
    </main>
  );
}

async function TrainingDetailContent({ params }: Props) {
  const event = findTrainingEvent((await params).slug);
  if (!event) notFound();
  const isArchive = event.status === "archive";
  return <>
      <BreadcrumbJsonLd items={[{ name: "Inicio", path: "/" }, { name: "Capacitación", path: "/capacitacion" }, { name: event.title, path: `/capacitacion/${event.slug}` }]} />
    <ServicePageHeading title={event.title} description={event.description} parent={{ label: "Capacitación", href: "/capacitacion" }} />
    <section className="light-section section-spacing" aria-labelledby="program-heading"><div className="site-container detail-grid">
      <article className="detail-copy"><p className="eyebrow">{isArchive ? "Archivo académico" : "Programa académico"}</p><h2 id="program-heading">Contenido temático</h2>
        <ul className="detail-list">{event.topics.map((topic) => <li key={topic}><Check size={19} aria-hidden="true" /><span>{topic}</span></li>)}</ul>
        {isArchive && <div className={styles.archiveNote}><strong>Programa histórico.</strong> Esta actividad fue anunciada en 2009. No constituye una convocatoria vigente ni confirma la realización del curso. Las condiciones originales no se aplican a futuras actividades.</div>}
        {event.sourceUrl && <p className={styles.backLink}><a className="service-link" href={event.sourceUrl}>Consultar publicación original <ArrowRight size={17} aria-hidden="true" /></a></p>}
        <div className={styles.backLink}><Link className="service-link" href="/capacitacion"><ArrowLeft size={17} aria-hidden="true" /> Volver a capacitación</Link></div>
      </article>
      <aside className="detail-aside"><p className="eyebrow">Información de la actividad</p><h2>{isArchive ? "Edición histórica" : "Próxima convocatoria"}</h2>
        <dl className={styles.detailFacts}><div><dt>Tipo de actividad</dt><dd>{trainingFormats[event.format]}</dd></div><div><dt>Fecha</dt><dd>{event.dateLabel}</dd></div>{event.duration && <div><dt>Duración anunciada</dt><dd>{event.duration}</dd></div>}</dl>
        <p>{isArchive ? "Consulta con el despacho la posibilidad de futuras ediciones." : "Consulta la disponibilidad y condiciones con el despacho."}</p>
        <Link className="button button-gold" href="/#contacto">Solicitar información <ArrowRight size={18} aria-hidden="true" /></Link>
      </aside>
    </div></section>
  </>;
}
