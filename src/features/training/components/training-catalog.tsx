"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CalendarDays, Clock, GraduationCap, Search } from "lucide-react";
import { trainingFormats, type TrainingEvent, type TrainingStatus } from "@/src/content/training";
import styles from "./training.module.css";

const filters = [
  { value: "all", label: "Todas" },
  { value: "upcoming", label: "Próximas convocatorias" },
  { value: "archive", label: "Archivo histórico" },
] as const;

type Filter = "all" | TrainingStatus;
const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export function TrainingCatalog({ events }: { readonly events: readonly TrainingEvent[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const term = normalize(query);
  const results = events.filter((event) => (filter === "all" || event.status === filter) && normalize(`${event.title} ${event.description} ${trainingFormats[event.format]} ${event.topics.join(" ")}`).includes(term));
  const hasUpcoming = events.some((event) => event.status === "upcoming");
  return (
    <section id="agenda" className="light-section section-spacing" aria-labelledby="training-catalog-heading">
      <div className="site-container">
        <div className="section-heading"><p className="eyebrow">Educación continua</p><h2 id="training-catalog-heading">Agenda y archivo académico</h2></div>
        {!hasUpcoming && <div className={styles.notice}><CalendarDays size={26} aria-hidden="true" /><div><strong>Próximas convocatorias</strong><p>Por el momento no hay convocatorias publicadas. Consulta el archivo o solicita información sobre futuras actividades.</p></div><Link href="/#contacto" className="service-link">Solicitar información <ArrowRight size={17} aria-hidden="true" /></Link></div>}
        <div className="catalog-controls">
          <div className="catalog-search"><label htmlFor="training-search">Buscar actividad</label><div><Search size={19} aria-hidden="true" /><input id="training-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ej. dactiloscopía, cursos..." /></div></div>
          <div className="catalog-filters" role="group" aria-label="Filtrar actividades por estado">{filters.map(({ value, label }) => <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>{label}</button>)}</div>
        </div>
        <p className="catalog-count" role="status">{results.length} {results.length === 1 ? "actividad encontrada" : "actividades encontradas"}</p>
        {results.length ? <div className={styles.eventGrid}>{results.map((event) => (
          <article className={`catalog-card ${styles.eventCard}`} key={event.slug}>
            <div className="catalog-card-top"><span className="catalog-icon"><GraduationCap size={29} aria-hidden="true" /></span><span className={styles.eventStatus}>{event.status === "archive" ? "Archivo histórico" : "Próxima convocatoria"}</span></div>
            <span className="catalog-category">{trainingFormats[event.format]}</span>
            <h3>{event.title}</h3><p>{event.description}</p>
            <div className={styles.eventMeta}><span><CalendarDays size={17} aria-hidden="true" />{event.dateLabel}</span>{event.duration && <span><Clock size={17} aria-hidden="true" />{event.duration}</span>}</div>
            <Link className="service-link" href={`/capacitacion/${event.slug}`} aria-label={`Ver programa: ${event.title}`}>Ver programa <ArrowRight size={17} aria-hidden="true" /></Link>
          </article>
        ))}</div> : <div className="catalog-empty"><h3>{filter === "upcoming" && !hasUpcoming ? "Sin convocatorias publicadas" : "No encontramos actividades"}</h3><p>Consulta otras categorías o modifica tu búsqueda.</p><button className="catalog-reset" type="button" onClick={() => { setQuery(""); setFilter("all"); }}>Restablecer filtros</button></div>}
      </div>
    </section>
  );
}
