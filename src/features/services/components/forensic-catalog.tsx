"use client";

import Link from "next/link";
import { ArrowRight, AudioLines, Bone, Calculator, Car, Dna, FileSearch, Fingerprint, PenLine, Search, ScanSearch, Target } from "lucide-react";
import { filterForensicServices } from "../lib/forensic-search";
import { useState } from "react";
import { forensicCategories, forensicServices, type ServiceCategory } from "../../../content/services";

const icons = { dactiloscopia: Fingerprint, grafoscopia: PenLine, documentoscopia: FileSearch, "transito-terrestre": Car, "criminalistica-de-campo": ScanSearch, "acustica-forense": AudioLines, "genetica-forense": Dna, "antropologia-forense": Bone, "balistica-forense": Target, valuaciones: Calculator };

export function ForensicCatalog() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ServiceCategory | "all">("all");
  const filtered = filterForensicServices(forensicServices, query, category);

  return (
    <section className="light-section section-spacing" aria-labelledby="specialties-title">
      <div className="site-container">
        <div className="section-heading"><p className="eyebrow">Conocimiento especializado</p><h2 id="specialties-title">Explora las especialidades</h2></div>
        <div className="catalog-controls">
          <div className="catalog-search"><label htmlFor="forensic-search">Buscar especialidad</label><div><Search size={20} aria-hidden="true" /><input id="forensic-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ej. firmas, huellas o documentos" /></div></div>
          <div className="catalog-filters" role="group" aria-label="Filtrar por categoría">
            <button type="button" aria-pressed={category === "all"} onClick={() => setCategory("all")}>Todas</button>
            {(Object.keys(forensicCategories) as ServiceCategory[]).map((key) => <button key={key} type="button" aria-pressed={category === key} onClick={() => setCategory(key)}>{forensicCategories[key]}</button>)}
          </div>
        </div>
        <p className="catalog-count" role="status">{filtered.length} {filtered.length === 1 ? "especialidad" : "especialidades"}</p>
        <div className="catalog-grid forensic-editorial-grid">
          {filtered.map((item) => {
            const Icon = icons[item.slug as keyof typeof icons] ?? FileSearch;
            return <article key={item.slug} className="catalog-card forensic-entry"><div className="catalog-card-top"><span className="forensic-entry-index" aria-hidden="true">{String(forensicServices.indexOf(item) + 1).padStart(2, "0")}</span><span className="catalog-icon"><Icon size={30} strokeWidth={1.5} aria-hidden="true" /></span><span className="catalog-category">{forensicCategories[item.category]}</span></div><h3>{item.title}</h3><p>{item.description}</p>{item.availability === "confirm" && <p><strong>Disponibilidad por confirmar</strong></p>}<Link className="service-link" href={`/peritajes/${item.slug}`} aria-label={`Conocer ${item.title}`}>Conocer especialidad <ArrowRight size={18} aria-hidden="true" /></Link></article>;
          })}
        </div>
        {filtered.length === 0 && <div className="catalog-empty"><h3>No encontramos coincidencias.</h3><p>Prueba otra búsqueda o consulta todas las especialidades.</p><button type="button" className="catalog-reset" onClick={() => { setQuery(""); setCategory("all"); }}>Restablecer filtros</button></div>}
        <p className="catalog-note">Consulta la disponibilidad y el alcance de cada servicio con el despacho.</p>
      </div>
    </section>
  );
}
