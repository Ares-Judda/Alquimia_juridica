import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ServicePageHeading } from "../../features/services/components/service-page-heading";

type Props = {
  title: string;
  description: string;
  parent: { label: string; href: string };
};

/** Shared URL-independent fallback for dynamic editorial pages. */
export function DetailLoading({ title, description, parent }: Props) {
  return (
    <>
      <ServicePageHeading title={title} description={description} parent={parent} />
      <section className="light-section section-spacing" aria-label="Preparando contenido">
        <div className="site-container detail-grid">
          <div className="detail-copy">
            <p className="eyebrow">Alquimia Jurídica</p>
            <p role="status">Cargando información…</p>
            <Link href={parent.href} className="service-link">
              <ArrowLeft size={18} aria-hidden="true" /> Volver a {parent.label.toLowerCase()}
            </Link>
          </div>
          <aside className="detail-aside" aria-label="Atención profesional">
            <p className="eyebrow">Atención profesional</p>
            <h2>¿Necesitas orientación?</h2>
            <p>Consulta nuestras áreas de atención jurídica y pericial.</p>
            <Link href="/contacto" className="button button-gold">Contactar al despacho</Link>
          </aside>
        </div>
      </section>
    </>
  );
}
