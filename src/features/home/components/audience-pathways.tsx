import Link from "next/link";
import { ArrowRight, GraduationCap, Scale } from "lucide-react";
import styles from "./audience-pathways.module.css";

export function AudiencePathways() {
  return <section className={`light-section ${styles.section}`} aria-labelledby="audience-heading">
    <div className="site-container">
      <div className="section-heading"><p className="eyebrow">Encuentra tu camino</p><h2 id="audience-heading">¿Qué podemos hacer por ti?</h2></div>
      <div className={styles.grid}>
        <article data-glow className={styles.card}><Scale size={33} strokeWidth={1.5} aria-hidden="true" /><h3>Necesito asesoría o un peritaje</h3><p>Explora las áreas de atención jurídica y pericial y solicita orientación para tu situación.</p><div className={styles.actions}><Link href="/servicios" className="service-link">Servicios jurídicos <ArrowRight size={17} aria-hidden="true" /></Link><Link href="/peritajes" className="service-link">Especialidades periciales <ArrowRight size={17} aria-hidden="true" /></Link></div></article>
        <article data-glow className={`${styles.card} ${styles.dark}`}><GraduationCap size={33} strokeWidth={1.5} aria-hidden="true" /><h3>Busco formación o recursos profesionales</h3><p>Consulta actividades académicas, publicaciones y perfiles profesionales del despacho.</p><div className={styles.actions}><Link href="/capacitacion">Explorar capacitación <ArrowRight size={17} aria-hidden="true" /></Link><Link href="/publicaciones">Consultar biblioteca <ArrowRight size={17} aria-hidden="true" /></Link><Link href="/nosotros/equipo">Conocer el equipo <ArrowRight size={17} aria-hidden="true" /></Link></div></article>
      </div>
    </div>
  </section>;
}
