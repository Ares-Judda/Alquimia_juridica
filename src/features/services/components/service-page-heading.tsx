import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface ServicePageHeadingProps {
  title: string;
  description: string;
  parent?: { label: string; href: string };
}

export function ServicePageHeading({ title, description, parent }: ServicePageHeadingProps) {
  return (
    <section className="catalog-hero" aria-labelledby="catalog-title">
      <div className="site-container">
        <nav aria-label="Ruta de navegación" className="breadcrumbs">
          <Link href="/">Inicio</Link><ChevronRight size={14} aria-hidden="true" />
          {parent && <><Link href={parent.href}>{parent.label}</Link><ChevronRight size={14} aria-hidden="true" /></>}
          <span aria-current="page">{title}</span>
        </nav>
        <p className="eyebrow catalog-kicker">Alquimia Jurídica · Abogados y Peritos</p>
        <h1 id="catalog-title">{title}</h1>
        <span className="gold-rule" aria-hidden="true" />
        <p className="catalog-intro">{description}</p>
      </div>
    </section>
  );
}
