import Link from "next/link";
import { ArrowUpRight, BookOpen, Fingerprint, Scale, GraduationCap, Search, Microscope, ClipboardList, ShieldCheck } from "lucide-react";
import { forensicServices, legalServices } from "../../../content/services";
import { publications } from "../../../content/publications";
import styles from "./experience.module.css";

const pillars = [
  { title: "Derecho", label: "Orientación y estrategia jurídica", description: "Asesoría, contratos, convenios y atención de asuntos jurídicos.", icon: Scale, href: "/servicios", link: "Explorar servicios jurídicos", tags: ["Consultoría", "Contratos", "Gestiones"] },
  { title: "Ciencia pericial", label: "Análisis especializado de la prueba", description: "Examen técnico de documentos, firmas, huellas y otros elementos relevantes.", icon: Fingerprint, href: "/peritajes", link: "Explorar peritajes", tags: ["Grafoscopía", "Documentoscopía", "Identificación"] },
  { title: "Conocimiento", label: "Formación y actualización profesional", description: "Actividades académicas, investigaciones y materiales de consulta jurídica y forense.", icon: GraduationCap, href: "/capacitacion", link: "Explorar formación", tags: ["Cursos", "Archivo académico", "Publicaciones"] },
] as const;

const steps = [
  { title: "Escuchamos", description: "Comprendemos la situación, tus necesidades y los objetivos de la consulta.", icon: Search },
  { title: "Analizamos", description: "Revisamos los elementos jurídicos y técnicos disponibles, así como sus limitaciones.", icon: Microscope },
  { title: "Diseñamos una estrategia", description: "Valoramos alternativas y definimos el alcance de la actuación profesional.", icon: ClipboardList },
  { title: "Damos seguimiento", description: "Acompañamos el asunto conforme al servicio y alcance acordados.", icon: ShieldCheck },
] as const;

export function KnowledgeOverview() {
  const indicators = [
    { value: legalServices.length, label: "Áreas de atención jurídica", href: "/servicios", icon: Scale },
    { value: forensicServices.length, label: "Especialidades en catálogo", href: "/peritajes", icon: Fingerprint },
    { value: publications.length, label: "Publicaciones para consultar", href: "/publicaciones", icon: BookOpen },
  ];
  return <section className={styles.overview} aria-label="Contenido de Alquimia Jurídica">
    <div className={`site-container ${styles.overviewGrid}`} data-experience-group>
      {indicators.map(({ value, label, href, icon: Icon }) => <Link className={styles.indicator} data-motion data-glow key={href} href={href}>
        <Icon size={24} strokeWidth={1.5} aria-hidden="true" /><span className={styles.number}>{String(value).padStart(2, "0")}</span><span className={styles.indicatorLabel}>{label}</span><ArrowUpRight size={17} aria-hidden="true" />
      </Link>)}
    </div>
  </section>;
}

export function ExperiencePillars() {
  return <section id="servicios" className={`light-section section-spacing ${styles.pillars}`} aria-labelledby="services-heading">
    <div className="site-container">
      <div className={styles.sectionIntro} data-motion>
        <div><p className="eyebrow">Nuestras áreas de atención</p><h2 id="services-heading">Tres dimensiones.<br /><em>Un mismo propósito.</em></h2></div>
        <p>Unimos la práctica jurídica, el análisis pericial y la difusión del conocimiento. Encuentra el área que responde a tu necesidad.</p>
      </div>
      <div className={styles.pillarGrid} data-experience-group>
        {pillars.map(({ title, label, description, icon: Icon, href, link, tags }, index) => <article key={href} className={styles.pillar} data-glow>
          <div className={styles.pillarTop}><Icon size={38} strokeWidth={1.3} aria-hidden="true" /><span aria-hidden="true">0{index + 1}</span></div>
          <p className={styles.pillarLabel}>{label}</p><h3>{title}</h3><p className={styles.pillarDescription}>{description}</p>
          <ul className={styles.tags}>{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
          <Link className={styles.pillarLink} href={href}>{link}<ArrowUpRight size={19} aria-hidden="true" /></Link>
        </article>)}
      </div>
      <div className={styles.consultationLine} data-motion><p>¿No sabes qué servicio necesitas?</p><Link href="/contacto">Solicitar orientación <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
    </div>
  </section>;
}

export function ExperienceMethod() {
  return <section id="metodologia" className={`dark-section section-spacing ${styles.method}`} aria-labelledby="method-heading">
    <div className={`site-container ${styles.methodLayout}`}>
      <div className={styles.methodIntro} data-experience-group><p className="eyebrow">Nuestra metodología</p><h2 id="method-heading" data-motion>Escuchar primero.<br /><em>Actuar con fundamento.</em></h2><p>Una atención orientada a comprender el asunto antes de definir una estrategia. Cada etapa se adapta a las características del caso.</p><Link href="/nosotros" className="button button-outline">Conocer el despacho <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
      <ol className={styles.timeline} data-experience-group>
        {steps.map(({ title, description, icon: Icon }, index) => <li key={title} data-motion><span className={styles.stepIcon}><Icon size={24} strokeWidth={1.5} aria-hidden="true" /></span><div><span className={styles.stepNumber}>ETAPA 0{index + 1}</span><h3>{title}</h3><p>{description}</p></div></li>)}
      </ol>
    </div>
  </section>;
}
