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
      <div className="site-container catalog-heading-layout">
        <div className="catalog-heading-copy">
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
        <div className="catalog-heading-art" aria-hidden="true">
          <svg viewBox="0 0 360 280" fill="none" focusable="false">
            <g stroke="currentColor" strokeWidth=".8">
              <circle cx="180" cy="140" r="112" opacity=".3" />
              <circle cx="180" cy="140" r="92" opacity=".65" />
              <circle cx="180" cy="140" r="69" strokeDasharray="2 7" />
              <ellipse cx="180" cy="140" rx="145" ry="48" transform="rotate(-35 180 140)" opacity=".55" />
              <ellipse cx="180" cy="140" rx="145" ry="48" transform="rotate(35 180 140)" opacity=".35" />
              <path d="M180 10V270M30 140H330M180 64 256 140 180 216 104 140Z" opacity=".35" />
            </g>
            <g fill="currentColor"><circle cx="180" cy="48" r="3" /><circle cx="272" cy="140" r="3" /><circle cx="88" cy="140" r="2" /><circle cx="180" cy="232" r="2" /></g>
          </svg>
          <span className="catalog-art-mark">AQ<span>·</span></span>
          <span className="catalog-art-caption">Derecho / Ciencia / Estrategia</span>
        </div>
      </div>
    </section>
  );
}
