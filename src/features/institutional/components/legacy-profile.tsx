import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { legacyProfile } from "../../../content/legacy-profile";
import styles from "./legacy-profile.module.css";

export function LegacyProfessionalProfile() {
  return (
    <section className="light-section section-spacing" aria-labelledby="legacy-profile-title">
      <div className={`site-container ${styles.layout}`}>
        <div className={styles.portrait} data-motion>
          <Image src={legacyProfile.portrait} alt="Retrato de archivo" width={640} height={426} sizes="(max-width: 767px) 100vw, 35vw" />
          <p>Reseña curricular · Archivo profesional</p>
        </div>
        <article className={styles.copy}>
          <p className="eyebrow">Trayectoria profesional</p>
          <h2 data-motion id="legacy-profile-title">{legacyProfile.name}</h2>
          <p>{legacyProfile.summary}</p>
          <p className={styles.notice}>Información recuperada del proyecto anterior. Los cargos, acreditaciones y representaciones corresponden a antecedentes curriculares; su vigencia no está verificada.</p>
          {legacyProfile.groups.map((group) => <details key={group.title} className={styles.group}><summary>{group.title}</summary><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></details>)}
          <Link href="/contacto" className="button button-gold">Solicitar orientación <ArrowRight size={18} aria-hidden="true" /></Link>
        </article>
      </div>
    </section>
  );
}
