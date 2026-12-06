import Link from "next/link";
import { ArrowRight, BookOpen, ExternalLink } from "lucide-react";
import { legalResources, publications } from "@/src/content/publications";
import { PublicationCard } from "./publication-card";
import styles from "./publications.module.css";

export function LegalLibrary() {
  return <section id="biblioteca" className={`dark-section section-spacing ${styles.library}`} aria-labelledby="library-heading"><div className="site-container">
    <div className="section-heading"><p className="eyebrow">Fuentes institucionales</p><h2 id="library-heading">Biblioteca jurídica</h2></div>
    <p className={styles.libraryIntro}>Accede a los portales de consulta normativa. Verifica la vigencia y el ámbito de aplicación de cada disposición en la fuente correspondiente.</p>
    <div className={styles.resourceGrid}>{legalResources.map((resource) => <article className={styles.resource} data-glow key={resource.href}><BookOpen size={28} strokeWidth={1.4} aria-hidden="true" /><p className={styles.institution}>{resource.institution}</p><h3>{resource.title}</h3><p>{resource.description}</p><a href={resource.href} className={styles.resourceLink} aria-label={`Consultar ${resource.title}`}>Consultar fuente <ExternalLink size={16} aria-hidden="true" /></a></article>)}</div>
    <p className={styles.libraryNote}>Estos enlaces conducen a sitios externos. Alquimia Jurídica no administra sus contenidos.</p>
  </div></section>;
}

export function PublicationsPreview() {
  return <section className={`light-section section-spacing ${styles.preview}`} aria-labelledby="home-publications-heading"><div className="site-container">
    <div className={styles.previewHeading} data-motion><div><p className="eyebrow">Biblioteca y publicaciones</p><h2 id="home-publications-heading">El conocimiento como punto de partida.</h2><p>Explora referencias jurídicas, investigaciones y materiales del archivo pericial.</p></div><Link className="button button-gold" href="/publicaciones">Explorar biblioteca <ArrowRight size={18} aria-hidden="true" /></Link></div>
    <div className={styles.grid}>{publications.slice(0, 3).map((publication) => <PublicationCard key={publication.slug} publication={publication} />)}</div>
  </div></section>;
}
