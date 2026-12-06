import { AudiencePathways } from "./audience-pathways";
import { PublicationsPreview } from "../../publications/components/publication-sections";
import { TrainingPreview } from "../../training/components/training-sections";
import Link from "next/link";
import { InstitutionalPreview } from "../../institutional/components/institutional-sections";
import { ArrowRight, Scale, FlaskConical, FileSearch, Search, Microscope, ClipboardList, ShieldCheck } from "lucide-react";

const services = [
  { title: "Asesoría y representación jurídica", description: "Orientación legal, contratos, convenios y atención de asuntos jurídicos.", icon: Scale, href: "/servicios" },
  { title: "Servicios periciales", description: "Análisis especializado de documentos, firmas, huellas y otros elementos de prueba.", icon: FlaskConical, href: "/peritajes" },
  { title: "Consultoría y análisis de prueba", description: "Evaluación de información jurídica y técnica para orientar la estrategia del caso.", icon: FileSearch, href: "/contacto" },
];
const steps = [
  { title: "Análisis del caso", description: "Comprender la situación y sus necesidades.", icon: Search },
  { title: "Investigación y peritaje", description: "Examinar los elementos técnicos pertinentes.", icon: Microscope },
  { title: "Estrategia jurídica", description: "Definir las alternativas de actuación.", icon: ClipboardList },
  { title: "Actuación y seguimiento", description: "Dar seguimiento conforme al alcance acordado.", icon: ShieldCheck },
];

export function HomeSections() {
  return (
    <>
      <AudiencePathways />
      <section id="servicios" className="light-section section-spacing" aria-labelledby="services-heading">
        <div className="site-container">
          <div className="section-heading"><p className="eyebrow">Nuestros servicios</p><h2 id="services-heading">Soluciones jurídicas y periciales integrales</h2></div>
          <div className="services-grid">
            {services.map(({ title, description, icon: Icon, href }) => (
              <article className="service-card" key={title}>
                <Icon className="service-icon" size={42} strokeWidth={1.5} aria-hidden="true" />
                <div><h3>{title}</h3><p>{description}</p><Link className="service-link" href={href} aria-label={`Conocer más sobre ${title}`}>Conocer más <ArrowRight size={17} aria-hidden="true" /></Link></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="metodologia" className="dark-section section-spacing" aria-labelledby="method-heading">
        <div className="site-container">
          <div className="section-heading"><p className="eyebrow">Nuestra metodología</p><h2 id="method-heading">Un proceso riguroso, estratégico y con base técnica</h2></div>
          <ol className="method-grid">
            {steps.map(({ title, description, icon: Icon }, index) => <li key={title}><span className="method-icon"><Icon size={30} strokeWidth={1.5} aria-hidden="true" /></span><h3>{index + 1}. {title}</h3><p>{description}</p></li>)}
          </ol>
        </div>
      </section>
      <InstitutionalPreview />
      <TrainingPreview />
      <PublicationsPreview />
      <section id="contacto" className="dark-section section-spacing" aria-labelledby="contact-heading">
        <div className="site-container about-copy">
          <p className="eyebrow">Contacto</p><h2 id="contact-heading">Hablemos de tu caso.</h2><p>Cuéntanos qué tipo de orientación necesitas. Te indicaremos los siguientes pasos según el servicio solicitado.</p><Link className="button button-gold" href="/contacto">Solicitar información <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
