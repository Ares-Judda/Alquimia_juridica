"use client";

import Link from "next/link";
import { ArrowLeft, RefreshCw } from "lucide-react";
import styles from "./route-state.module.css";

export default function RouteError({ reset }: Readonly<{ error: Error & { digest?: string }; reset: () => void }>) {
  return <main id="contenido" tabIndex={-1} className={styles.panel}>
    <div className={`site-container ${styles.inner}`}>
      <p className="eyebrow">Alquimia Jurídica · Abogados y Peritos</p>
      <p className={styles.code} aria-hidden="true">!</p>
      <h1 data-motion>No pudimos cargar esta sección.</h1>
      <span className="gold-rule" aria-hidden="true" />
      <p className={styles.description} data-motion>Ocurrió un inconveniente al mostrar el contenido. Puedes volver a intentarlo o regresar a la página principal.</p>
      <div className={styles.actions}>
        <button type="button" className="button button-gold" onClick={reset}><RefreshCw size={18} aria-hidden="true" /> Reintentar</button>
        <Link className="button button-outline" href="/"><ArrowLeft size={18} aria-hidden="true" /> Volver al inicio</Link>
      </div>
    </div>
  </main>;
}
