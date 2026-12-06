import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap, UsersRound } from "lucide-react";
import { trainingAreas } from "@/content/training";
const styles = {
  areas: "training-areas",
  areaIntro: "training-area-intro",
  areaGrid: "training-area-grid",
  areaCard: "training-area-card",
  preview: "training-preview",
  previewGrid: "training-preview-grid",
  previewArt: "training-preview-art",
  previewRule: "training-preview-rule",
  previewCopy: "training-preview-copy",
};

const icons = [BookOpen, GraduationCap, UsersRound] as const;

export function TrainingAreas() {
  return <section className={`dark-section section-spacing ${styles.areas}`} aria-labelledby="training-areas-heading"><div className="site-container">
    <div className="section-heading"><p className="eyebrow">Formación especializada</p><h2 id="training-areas-heading">Conocimiento que fortalece la práctica</h2></div>
    <p className={styles.areaIntro}>Modalidades de formación presentes en la oferta histórica del despacho. Las fechas, disponibilidad y condiciones de nuevas actividades se comunicarán en sus convocatorias.</p>
    <div className={styles.areaGrid}>{trainingAreas.map((area, index) => { const Icon = icons[index] ?? BookOpen; return <article className={styles.areaCard} data-glow key={area.title}><Icon size={36} strokeWidth={1.4} aria-hidden="true" /><h3>{area.title}</h3><p>{area.description}</p></article>; })}</div>
  </div></section>;
}

export function TrainingPreview() {
  return <section className={`light-section section-spacing ${styles.preview}`} aria-labelledby="home-training-heading"><div className={`site-container ${styles.previewGrid}`}>
    <div className={styles.previewArt} data-motion data-glow aria-hidden="true"><GraduationCap size={100} strokeWidth={1} /><span>EDUCACIÓN CONTINUA</span><span className={styles.previewRule} /></div>
    <div className={styles.previewCopy} data-motion><p className="eyebrow">Capacitación y eventos</p><h2 id="home-training-heading">El conocimiento también se comparte.</h2><p>Explora el archivo académico y las futuras convocatorias de formación jurídica y pericial.</p><Link className="button button-gold" href="/capacitacion">Explorar capacitación <ArrowRight size={18} aria-hidden="true" /></Link></div>
  </div></section>;
}
