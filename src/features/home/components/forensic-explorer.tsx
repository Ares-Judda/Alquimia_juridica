"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Fingerprint, FileSearch, Microscope, Dna } from "lucide-react";
import { forensicCategories, forensicServices, type ServiceCategory } from "../../../content/services";
import styles from "./experience.module.css";

const categories = ["identification", "documents", "technical", "biological"] as const satisfies readonly ServiceCategory[];
const icons = { identification: Fingerprint, documents: FileSearch, technical: Microscope, biological: Dna } as const;

export function ForensicExplorer() {
  const [category, setCategory] = useState<ServiceCategory>("documents");
  const services = forensicServices.filter(service => service.category === category);
  const Icon = icons[category];
  return <section className={`section-spacing ${styles.explorer}`} aria-labelledby="explorer-heading">
    <div className="site-container">
      <div className={styles.sectionIntro} data-motion><div><p className="eyebrow">Explorador pericial</p><h2 id="explorer-heading">La evidencia, <em>desde distintas perspectivas.</em></h2></div><p>Selecciona un campo de análisis para descubrir sus especialidades y consultar los alcances de cada una.</p></div>
      <div className={styles.explorerGrid}>
        <div className={styles.categoryList} role="group" aria-label="Campos de análisis">
          {categories.map((item, index) => { const CategoryIcon = icons[item]; return <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)} className={styles.categoryButton}><span className={styles.categoryIndex}>0{index + 1}</span><CategoryIcon size={22} strokeWidth={1.5} aria-hidden="true" /><span>{forensicCategories[item]}</span><ArrowRight size={17} aria-hidden="true" /></button> })}
        </div>
        <div className={styles.explorerPanel} data-motion data-glow>
          <div key={category} className={styles.panelContent}>
            <div className={styles.panelHeading}><Icon size={44} strokeWidth={1.2} aria-hidden="true" /><div><p className="eyebrow">Campo de análisis</p><h3>{forensicCategories[category]}</h3></div></div>
            <p role="status" className={styles.resultCount}>{services.length} {services.length === 1 ? "especialidad disponible para consulta" : "especialidades disponibles para consulta"} en el catálogo.</p>
            <ul className={styles.explorerResults}>{services.map(service => <li key={service.slug}><Link href={`/peritajes/${service.slug}`}><span><strong>{service.title}</strong><span>{service.description}</span>{service.availability === "confirm" && <small>Disponibilidad por confirmar</small>}</span><ArrowUpRight size={19} aria-hidden="true" /></Link></li>)}</ul>
            <Link href="/peritajes" className={styles.panelLink}>Ver catálogo completo <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </div>
  </section>;
}
