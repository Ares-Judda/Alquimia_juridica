import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Fingerprint, Scale, ShieldCheck, Microscope, LockKeyhole, MessageSquareText, UserRound } from "lucide-react";
import { institutional, professionals } from "../../../content/institutional";
import styles from "./institutional.module.css";

const valueIcons = [ShieldCheck, Microscope, LockKeyhole, MessageSquareText] as const;

export function InstitutionalPreview() {
  return (
    <section id="nosotros" className="light-section section-spacing" aria-labelledby="about-heading">
      <div className={`site-container ${styles.editorialGrid}`}>
        <div className={styles.emblemPanel} data-motion>
          <Image src="/logos/crest-transparent.webp" alt="" width={323} height={421} className={styles.emblem} />
          <span className={styles.emblemCaption}>Derecho · Ciencia · Estrategia</span>
        </div>
        <div className={styles.editorialCopy} data-motion>
          <p className="eyebrow">Confianza y respaldo</p>
          <h2 id="about-heading">{institutional.positioning}</h2>
          <span className="gold-rule" aria-hidden="true" />
          <p>{institutional.introduction}</p>
          <ul className={styles.highlights}>
            <li><Scale size={21} aria-hidden="true" /> Orientación jurídica</li>
            <li><Fingerprint size={21} aria-hidden="true" /> Enfoque pericial</li>
            <li><ShieldCheck size={21} aria-hidden="true" /> Responsabilidad profesional</li>
          </ul>
          <Link href="/nosotros" className={`button button-gold ${styles.action}`}>Conoce el despacho <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

export function InstitutionalPurpose() {
  return (
    <section className="light-section section-spacing" aria-labelledby="purpose-heading">
      <div className={`site-container ${styles.editorialGrid}`}>
        <div className={styles.editorialCopy} data-motion>
          <p className="eyebrow">Nuestra identidad</p>
          <h2 id="purpose-heading" data-motion>Dos disciplinas. Un mismo propósito.</h2>
          <span className="gold-rule" aria-hidden="true" />
          <p>{institutional.introduction}</p>
          <div className={styles.purposeGrid}>
            <article><h3>Misión</h3><p>{institutional.purpose}</p></article>
            <article><h3>Visión</h3><p>{institutional.vision}</p></article>
          </div>
        </div>
        <div className={`${styles.emblemPanel} ${styles.owlPanel}`} data-motion>
          <Image src="/textures/forensic-owl.webp" alt="" width={640} height={626} className={styles.owl} />
          <span className={styles.emblemCaption}>Observación · Conocimiento · Análisis</span>
        </div>
      </div>
    </section>
  );
}

export function InstitutionalValues() {
  return (
    <section className="dark-section section-spacing" aria-labelledby="values-heading">
      <div className="site-container">
        <div className="section-heading"><p className="eyebrow">Nuestra filosofía</p><h2 id="values-heading">Principios que orientan nuestro trabajo</h2></div>
        <div className={styles.valuesGrid}>
          {institutional.values.map((value, index) => {
            const Icon = valueIcons[index] ?? ShieldCheck;
            return <article key={value.title} className={styles.valueCard} data-glow><Icon size={32} strokeWidth={1.5} aria-hidden="true" /><h3>{value.title}</h3><p>{value.description}</p></article>;
          })}
        </div>
      </div>
    </section>
  );
}

export function InstitutionalHistory() {
  return (
    <section className="light-section section-spacing" aria-labelledby="history-heading">
      <div className={`site-container ${styles.historyGrid}`}>
        <div className={styles.editorialCopy} data-motion>
          <p className="eyebrow">Trayectoria institucional</p>
          <h2 id="history-heading">Del conocimiento compartido a una nueva presencia digital.</h2>
          <span className="gold-rule" aria-hidden="true" />
          <p>La nueva plataforma reúne la propuesta jurídica y pericial del despacho y retoma el trabajo de sus sitios anteriores, con una organización actualizada y una navegación más clara.</p>
          <a className="service-link" href={institutional.legacySite}>Consultar el sitio histórico <ArrowRight size={18} aria-hidden="true" /></a>
        </div>
        <div className={styles.historySteps}>
          <article><span>01</span><div><h3>Conocimiento jurídico y pericial</h3><p>Una propuesta que integra ambas disciplinas.</p></div></article>
          <article><span>02</span><div><h3>Difusión especializada</h3><p>Servicios, recursos y contenidos de consulta en la web histórica.</p></div></article>
          <article><span>03</span><div><h3>Alquimia Jurídica</h3><p>Una nueva experiencia digital centrada en los servicios y la orientación profesional.</p></div></article>
        </div>
      </div>
    </section>
  );
}

export function ProfessionalTeam() {
  return (
    <section className="light-section section-spacing" aria-labelledby="team-heading">
      <div className="site-container">
        <div className="section-heading"><p className="eyebrow">Equipo profesional</p><h2 id="team-heading">Conocimiento desde distintas disciplinas</h2></div>
        <div className={styles.disciplineGrid}>
          <article data-glow><Scale size={34} strokeWidth={1.5} aria-hidden="true" /><h3>Área jurídica</h3><p>Orientación legal, análisis de alternativas y atención de asuntos jurídicos.</p><Link href="/servicios" className="service-link">Servicios jurídicos <ArrowRight size={18} aria-hidden="true" /></Link></article>
          <article data-glow><Fingerprint size={34} strokeWidth={1.5} aria-hidden="true" /><h3>Área pericial</h3><p>Conocimiento técnico y análisis especializado de elementos relevantes para cada asunto.</p><Link href="/peritajes" className="service-link">Especialidades periciales <ArrowRight size={18} aria-hidden="true" /></Link></article>
        </div>
        {professionals.length > 0 ? (
          <div className={styles.profilesGrid}>
            {professionals.map((person) => (
              <article key={person.id} className={styles.profile} data-glow>
                <div className={styles.portrait}>
                  {person.portrait ? <Image src={person.portrait} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw" className={styles.portraitImage} /> : <UserRound size={70} strokeWidth={1} aria-hidden="true" />}
                </div>
                <div className={styles.profileBody}>
                  <p className="eyebrow">{person.area === "legal" ? "Área jurídica" : "Área pericial"}</p>
                  <h3>{person.name}</h3><p className={styles.role}>{person.role}</p><p>{person.biography}</p>
                  {person.specialties.length > 0 && <><h4>Especialidades</h4><ul>{person.specialties.map((item) => <li key={item}>{item}</li>)}</ul></>}
                  {!!person.credentials?.length && <><h4>Credenciales</h4><ul>{person.credentials.map((item) => <li key={item}>{item}</li>)}</ul></>}
                </div>
              </article>
            ))}
          </div>
        ) : <p className={styles.teamNote}>Para conocer al profesional adecuado para tu asunto, solicita información directamente al despacho.</p>}
      </div>
    </section>
  );
}

export function InstitutionalContact({ showTeamLink = false }: { showTeamLink?: boolean }) {
  return (
    <section className="dark-section section-spacing" aria-labelledby="institutional-contact-heading">
      <div className="site-container about-copy" data-motion>
        <p className="eyebrow">Atención profesional</p>
        <h2 id="institutional-contact-heading">Conversemos sobre tu situación.</h2>
        <p>Conoce el alcance de nuestros servicios y solicita orientación.</p>
        <div className={styles.contactActions}>
          <Link href="/contacto" className="button button-gold">Solicitar información <ArrowRight size={18} aria-hidden="true" /></Link>
          {showTeamLink && <Link href="/nosotros/equipo" className="button button-outline">Conocer al equipo</Link>}
        </div>
      </div>
    </section>
  );
}
