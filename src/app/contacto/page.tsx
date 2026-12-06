import type { Metadata } from "next";
import { createPageMetadata } from "../../lib/seo/metadata";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { ArrowUpRight, Mail, MessageCircle, Scale, ShieldCheck } from "lucide-react";
import { ServicePageHeading } from "../../features/services/components/service-page-heading";
import { ContactForm } from "../../features/contact/components/contact-form";
import { getContactConfig } from "../../features/contact/server/contact-config";
import { isContactArea, isValidSpecialty } from "../../features/contact/lib/contact-options";
import styles from "../../features/contact/components/contact.module.css";

export const metadata: Metadata = createPageMetadata({ title: "Contacto y atención profesional", description: "Solicita información sobre asesoría jurídica, especialidades periciales y capacitación de Alquimia Jurídica.", path: "/contacto" });
type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };
async function ContactContent({ searchParams }: Props) {
  await connection();
  const params = await searchParams;
  const area = isContactArea(params.area) ? params.area : "general";
  const specialty = typeof params.specialty === "string" && isValidSpecialty(area, params.specialty) ? params.specialty : "";
  const config = getContactConfig();
  return <div className={`site-container ${styles.grid}`}>
    <ContactForm key={`${area}:${specialty}`} enabled={config.enabled} mock={config.mock} privacyUrl={config.privacyUrl} siteKey={config.siteKey} initialArea={area} initialSpecialty={specialty} />
    <aside className={styles.aside} aria-labelledby="channels-heading">
      <p className="eyebrow">Alquimia Jurídica</p><h2 id="channels-heading" data-motion>Cada consulta comienza con una conversación.</h2><p>Selecciona el área de atención para orientar tu solicitud. La disponibilidad, condiciones y alcance se acuerdan directamente con el despacho.</p>
      <div className={styles.channel}><Mail size={25} aria-hidden="true" /><div><h3>Solicitud de información</h3><p>Utiliza el formulario para iniciar el contacto.</p></div></div>
      {config.whatsapp && !config.mock && <a className={styles.channel} href={config.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={25} aria-hidden="true" /><div><h3>WhatsApp</h3><p>Iniciar conversación con el despacho <ArrowUpRight size={15} aria-hidden="true" /></p></div></a>}
      <Link className={styles.channel} href="/peritajes"><Scale size={25} aria-hidden="true" /><div><h3>Explora nuestras especialidades</h3><p>Conoce los servicios antes de realizar tu consulta.</p></div></Link>
      <div className={styles.channel}><ShieldCheck size={25} aria-hidden="true" /><div><h3>Cuida tu información</h3><p>No envíes pruebas ni documentos confidenciales por este formulario o por mensajería inicial.</p></div></div>
      {config.privacyUrl && <a className={styles.noticeLink} href={config.privacyUrl}>Consultar aviso de privacidad <ArrowUpRight size={15} aria-hidden="true" /></a>}
    </aside>
  </div>;
}
export default function ContactPage({ searchParams }: Props) {
  return <main id="contenido" tabIndex={-1}>
    <ServicePageHeading title="Contacto y atención profesional" description="Cuéntanos qué tipo de orientación necesitas. Derecho y conocimiento pericial para comprender los siguientes pasos." />
    <section className="light-section section-spacing" aria-label="Formulario y canales de atención"><Suspense fallback={<div className="site-container" role="status">Preparando el formulario de contacto…</div>}><ContactContent searchParams={searchParams} /></Suspense></section>
  </main>;
}
