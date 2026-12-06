import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AudiencePathways } from "./audience-pathways";
import { PublicationsPreview } from "../../publications/components/publication-sections";
import { TrainingPreview } from "../../training/components/training-sections";
import { InstitutionalPreview } from "../../institutional/components/institutional-sections";
import { ExperiencePillars, KnowledgeOverview, ExperienceMethod } from "./experience-sections";
import { ForensicExplorer } from "./forensic-explorer";
import styles from "./experience.module.css";

export function HomeSections() {
  return <>
    <KnowledgeOverview />
    <ExperiencePillars />
    <ForensicExplorer />
    <ExperienceMethod />
    <InstitutionalPreview />
    <AudiencePathways />
    <TrainingPreview />
    <PublicationsPreview />
    <section id="contacto" className={`dark-section section-spacing ${styles.contact}`} aria-labelledby="contact-heading">
      <div className={`site-container ${styles.contactLayout}`} data-experience-group>
        <div><p className="eyebrow">Contacto · Atención profesional</p><h2 id="contact-heading">Toda estrategia comienza<br/><em>con una conversación.</em></h2><p>Cuéntanos qué tipo de orientación necesitas. Te indicaremos los siguientes pasos según el servicio solicitado.</p></div>
        <Link className="button button-gold" href="/contacto">Solicitar información <ArrowRight size={18} aria-hidden="true"/></Link>
      </div>
    </section>
  </>;
}
