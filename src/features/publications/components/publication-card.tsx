import Link from "next/link";
import { ArrowRight, BookOpen, Fingerprint, Landmark, Microscope } from "lucide-react";
import { publicationCategories, type Publication } from "@/src/content/publications";
import styles from "./publications.module.css";

const categoryIcons = { ethics: BookOpen, research: Fingerprint, legislation: Landmark, technology: Microscope };

export function PublicationCard({ publication }: { readonly publication: Publication }) {
  const Icon = categoryIcons[publication.category];
  return <article data-glow className={styles.card}>
    <div className={styles.cardArt} aria-hidden="true"><span className={styles.artRing}><Icon size={52} strokeWidth={1.15} /></span><span>{publicationCategories[publication.category]}</span></div>
    <div className={styles.cardBody}>
      <div className={styles.cardMeta}><span>{publicationCategories[publication.category]}</span><span>{publication.status === "archive" ? "Archivo histórico" : "Guía de consulta"}</span></div>
      <h3><Link href={`/publicaciones/${publication.slug}`}>{publication.title}</Link></h3>
      <p>{publication.description}</p>
      <Link className="service-link" href={`/publicaciones/${publication.slug}`} aria-label={`Leer ficha: ${publication.title}`}>Leer ficha <ArrowRight size={17} aria-hidden="true" /></Link>
    </div>
  </article>;
}
