import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowDown, GraduationCap, Fingerprint, Globe, Network, Info } from "lucide-react";
import { legacyProfile } from "../../../content/legacy-profile";
import styles from "./legacy-profile.module.css";

const groupIcons = [GraduationCap, Fingerprint, Globe, Network] as const;
const disciplines = ["Derecho", "Criminalística", "Actividad pericial", "Capacitación"] as const;

export function LegacyProfessionalProfile() {
  return (
    <section className={`light-section section-spacing ${styles.section}`} aria-labelledby="legacy-profile-title">
      <div className="site-container">
        <article className={styles.profile}>
          <div className={styles.feature}>
            <div className={styles.intro} data-motion>
              <p className={styles.kicker}><span aria-hidden="true" /> Perfil profesional</p>
              <h2 id="legacy-profile-title">{legacyProfile.name}</h2>
              <p className={styles.lead}>Una trayectoria vinculada al derecho, la criminalística, la actividad pericial y la formación profesional.</p>
              <ul className={styles.tags} aria-label="Ámbitos de trayectoria">{disciplines.map(item => <li key={item}>{item}</li>)}</ul>
              <div className={styles.actions}>
                <Link href="/contacto" className="button button-gold">Solicitar orientación <ArrowRight size={18} aria-hidden="true" /></Link>
                <a href="#trayectoria-curricular" className={styles.secondary}>Explorar trayectoria <ArrowDown size={17} aria-hidden="true" /></a>
              </div>
            </div>
            <figure className={styles.portrait} data-motion>
              <div className={styles.frame}>
                <Image src={legacyProfile.portrait} alt="Retrato de archivo" width={640} height={426} sizes="(max-width: 800px) 90vw, (max-width: 1400px) 40vw, 540px" />
              </div>
              <figcaption><span className={styles.captionDot} aria-hidden="true" /> Fotografía de archivo profesional</figcaption>
            </figure>
          </div>
          <div id="trayectoria-curricular" className={styles.curriculum}>
            <div className={styles.curriculumHeading} data-motion>
              <div><p className={styles.kicker}><span aria-hidden="true" /> Conocimiento y experiencia</p><h3>Trayectoria <em>curricular.</em></h3></div>
              <p>Antecedentes de formación, práctica especializada y participación en la comunidad profesional.</p>
            </div>
            <p className={styles.notice}><Info size={19} strokeWidth={1.7} aria-hidden="true" /><span>Los cargos, acreditaciones y representaciones corresponden a antecedentes curriculares de archivo. Su vigencia actual está pendiente de verificación.</span></p>
            <div className={styles.groups}>
              {legacyProfile.groups.map((group, index) => {
                const Icon = groupIcons[index] ?? GraduationCap;
                return <section key={group.title} className={styles.group} data-motion data-glow aria-labelledby={`profile-group-${index}`}>
                  <div className={styles.groupTop}><span className={styles.icon}><Icon size={26} strokeWidth={1.5} aria-hidden="true" /></span><span className={styles.index} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span></div>
                  <h4 id={`profile-group-${index}`}>{group.title}</h4>
                  <ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul>
                </section>;
              })}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
