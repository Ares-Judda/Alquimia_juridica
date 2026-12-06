import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, ArrowUp } from "lucide-react";
import styles from "./footer.module.css";

const footerGroups = [
  { title: "Áreas de atención", links: [{ label: "Servicios jurídicos", href: "/servicios" }, { label: "Especialidades periciales", href: "/peritajes" }, { label: "Metodología", href: "/#metodologia" }] },
  { title: "El despacho", links: [{ label: "Nosotros", href: "/nosotros" }, { label: "Equipo profesional", href: "/nosotros/equipo" }, { label: "Contacto", href: "/contacto" }] },
  { title: "Conocimiento", links: [{ label: "Capacitación y eventos", href: "/capacitacion" }, { label: "Publicaciones", href: "/publicaciones" }, { label: "Biblioteca jurídica", href: "/publicaciones#biblioteca" }] },
] as const;

export function Footer() {
  return <footer className={styles.footer}>
    <div className={`site-container ${styles.inner}`}>
      <div className={styles.upper} data-motion>
        <div className={styles.orbit} aria-hidden="true"><span /><span /><span /></div>
        <div className={styles.upperCopy}><p className={styles.kicker}>Atención jurídica y pericial</p><p className={styles.headline}>El siguiente paso <em>comienza contigo.</em></p></div>
        <Link href="/contacto" className={styles.cta}>Solicitar orientación <span><ArrowRight size={20} aria-hidden="true" /></span></Link>
      </div>
      <div className={styles.body}>
        <div className={styles.identity} data-motion>
          <Link href="/" className={styles.brand} aria-label="Alquimia Jurídica, inicio"><Image src="/logos/crest-transparent.webp" alt="" width={323} height={421} sizes="50px" className={styles.crest} /><span><strong>Alquimia Jurídica</strong><small>Abogados y Peritos</small></span></Link>
          <p>Derecho, conocimiento técnico y estrategia profesional.</p>
          <span className={styles.signature}>Derecho <span>·</span> Ciencia <span>·</span> Estrategia</span>
        </div>
        <nav aria-label="Navegación del pie de página" className={styles.links}>
          {footerGroups.map(group => <div key={group.title} data-motion><p className={styles.groupTitle}>{group.title}</p><ul>{group.links.map(link => <li key={link.href}><Link href={link.href}>{link.label}<ArrowUpRight size={12} aria-hidden="true" /></Link></li>)}</ul></div>)}
        </nav>
      </div>
      <div className={styles.bottom}><span>© Alquimia Jurídica · Abogados y Peritos</span><span>Información general; no sustituye una consulta profesional.</span><a className={styles.backTop} href="#contenido">Volver arriba <ArrowUp size={16} aria-hidden="true" /></a></div>
    </div>
  </footer>;
}
