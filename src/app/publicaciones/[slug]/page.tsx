import { Suspense } from "react";
import { DetailLoading } from "../../../components/layout/detail-loading";
import { BreadcrumbJsonLd } from "../../../components/seo/structured-data";
import type { Metadata } from "next";
import { createPageMetadata } from "../../../lib/seo/metadata";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { findPublication, publications, publicationCategories } from "../../../content/publications";
import { ServicePageHeading } from "../../../features/services/components/service-page-heading";
import { PublicationCard } from "../../../features/publications/components/publication-card";
import styles from "../../../features/publications/components/publications.module.css";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return publications.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const publication = findPublication((await params).slug);
  if (!publication) notFound();
  return createPageMetadata({ title: publication.title, description: publication.description, path: `/publicaciones/${publication.slug}`, type: "article" });
}

export default function PublicationDetailPage({ params }: Props) {
  return (
    <main id="contenido" tabIndex={-1}>
      <Suspense fallback={<DetailLoading title="Publicación jurídica y pericial" description="Preparando el contenido de la publicación." parent={{ label: "Publicaciones", href: "/publicaciones" }} />}>
        <PublicationDetailContent params={params} />
      </Suspense>
    </main>
  );
}

async function PublicationDetailContent({ params }: Props) {
  const publication = findPublication((await params).slug);
  if (!publication) notFound();
  const related = publications.filter((item) => item.slug !== publication.slug).slice(0, 2);
  return <>
      <BreadcrumbJsonLd items={[{ name: "Inicio", path: "/" }, { name: "Publicaciones", path: "/publicaciones" }, { name: publication.title, path: `/publicaciones/${publication.slug}` }]} />
    <ServicePageHeading title={publication.title} description={publication.description} parent={{ label: "Publicaciones", href: "/publicaciones" }} />
    <section className="light-section section-spacing" aria-label="Contenido de la publicación"><div className="site-container detail-grid">
      <article className={styles.article}>
        <p className="eyebrow">{publicationCategories[publication.category]} · {publication.status === "archive" ? "Archivo histórico" : "Guía de consulta"}</p>
        {publication.note && <aside className={styles.notice}><strong>Nota editorial</strong><p>{publication.note}</p></aside>}
        {publication.sections.map((section) => <section className={styles.articleSection} key={section.heading}><h2 data-motion>{section.heading}</h2>{section.paragraphs.map((paragraph, index) => <p key={index} data-motion>{paragraph}</p>)}</section>)}
        <Link className="service-link" href="/publicaciones"><ArrowLeft size={17} aria-hidden="true" /> Volver a publicaciones</Link>
      </article>
      <aside className="detail-aside"><p className="eyebrow">Referencia documental</p><h2>Fuente original</h2><p>{publication.attribution}</p><a className="button button-outline" href={publication.sourceUrl}>Consultar publicación original <ExternalLink size={17} aria-hidden="true" /></a><p>Para consultar normativa y criterios actuales, visita las fuentes institucionales de la biblioteca.</p><Link className="button button-gold" href="/publicaciones#biblioteca">Ir a biblioteca jurídica</Link></aside>
    </div></section>
    {related.length > 0 && <section className={`light-section section-spacing ${styles.preview}`} aria-labelledby="related-heading"><div className="site-container"><div className="section-heading"><p className="eyebrow">Continuar explorando</p><h2 id="related-heading">Otras publicaciones</h2></div><div className={styles.grid}>{related.map((item) => <PublicationCard key={item.slug} publication={item} />)}</div></div></section>}
  </>;
}
