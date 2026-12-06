"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { publicationCategories, type Publication } from "@/src/content/publications";
import { filterPublications, type PublicationFilter } from "@/src/features/publications/lib/publication-search";
import { PublicationCard } from "./publication-card";
import styles from "./publications.module.css";

const filters = [{ value: "all", label: "Todas" }, ...Object.entries(publicationCategories).map(([value, label]) => ({ value: value as keyof typeof publicationCategories, label }))] as const;

export function PublicationCatalog({ items }: { readonly items: readonly Publication[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<PublicationFilter>("all");
  const results = filterPublications(items, query, category);
  return <section className="light-section section-spacing" aria-labelledby="publications-heading"><div className="site-container">
    <div className="section-heading"><p className="eyebrow">Revista digital</p><h2 id="publications-heading">Derecho y ciencia en perspectiva</h2></div>
    <div className="catalog-controls">
      <div className="catalog-search"><label htmlFor="publication-search">Buscar publicación</label><div><Search size={19} aria-hidden="true" /><input id="publication-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ej. huellas, legislación, ética..." /></div></div>
      <div className="catalog-filters" role="group" aria-label="Categorías de publicaciones">{filters.map(({ value, label }) => <button key={value} type="button" aria-pressed={category === value} onClick={() => setCategory(value)}>{label}</button>)}</div>
    </div>
    <p className="catalog-count" role="status">{results.length} {results.length === 1 ? "publicación encontrada" : "publicaciones encontradas"}</p>
    {results.length > 0 ? <div className={styles.grid}>{results.map((publication) => <PublicationCard key={publication.slug} publication={publication} />)}</div> : <div className="catalog-empty"><h3>No encontramos publicaciones</h3><p>Prueba otros términos o explora una categoría diferente.</p><button type="button" className="catalog-reset" onClick={() => { setQuery(""); setCategory("all"); }}>Restablecer filtros</button></div>}
  </div></section>;
}
