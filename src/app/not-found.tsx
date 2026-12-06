import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import styles from "./route-state.module.css";

export default function NotFound() {
  return <main id="contenido" tabIndex={-1} className={styles.panel}>
    <div className={`site-container ${styles.inner}`}>
      <p className="eyebrow">Alquimia Jurídica · Abogados y Peritos</p>
      <p className={styles.code} aria-hidden="true">404</p>
      <h1 data-motion>Página no encontrada.</h1>
      <span className="gold-rule" aria-hidden="true" />
      <p className={styles.description} data-motion>La dirección puede haber cambiado o el contenido ya no está disponible. Te invitamos a continuar explorando nuestros servicios.</p>
      <div className={styles.actions}>
        <Link className="button button-gold" href="/"><ArrowLeft size={18} aria-hidden="true" /> Volver al inicio</Link>
        <Link className="button button-outline" href="/peritajes"><Search size={18} aria-hidden="true" /> Explorar peritajes</Link>
      </div>
    </div>
  </main>;
}
