import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, ArrowDown } from "lucide-react";

import styles from "./experience.module.css";

export function HeroSection() {
  return (
    <section id="inicio" className={`hero hero-cinematic ${styles.hero}`} aria-labelledby="hero-heading">
      <div className="hero-art" aria-hidden="true">
        <Image src="/images/hero/legal-forensic-cinematic.webp" alt="" fill sizes="100vw" loading="eager" fetchPriority="high" className="hero-image" />
      </div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-emblem" aria-hidden="true">
        <Image src="/logos/crest-transparent.webp" alt="" width={323} height={421} sizes="(max-width: 767px) 140px, 24vw" className="hero-crest" />
      </div>
      <div className="site-container hero-inner">
        <div className="hero-copy">
          <p data-hero-reveal className="eyebrow hero-eyebrow">Derecho · Ciencia · Estrategia</p>
          <h1 data-hero-reveal id="hero-heading">Estrategia jurídica<br className="hero-break" /> con <em>respaldo pericial</em></h1>
          <span data-hero-reveal className="gold-rule" aria-hidden="true" />
          <p data-hero-reveal className="hero-description">Integramos la práctica del derecho con el análisis técnico y científico de la prueba para brindar soluciones jurídicas fundamentadas y estratégicas.</p>
          <div data-hero-reveal className="hero-actions">
            <Link href="/contacto" className="button button-gold"><CalendarDays size={20} aria-hidden="true" /> Solicitar consulta</Link>
            <Link href="/servicios" className="button button-outline">Conocer servicios <ArrowRight size={19} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
      <div className={`site-container ${styles.heroBottom}`}><a href="#servicios" className={styles.scrollCue}><ArrowDown size={17} aria-hidden="true" /> Explorar áreas de atención</a><span className={styles.heroSignature}>DERECHO <span aria-hidden="true">/</span> CIENCIA <span aria-hidden="true">/</span> ESTRATEGIA</span></div>
    </section>
  );
}
