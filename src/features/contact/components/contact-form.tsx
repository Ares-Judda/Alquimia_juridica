"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, LockKeyhole } from "lucide-react";
import { areaLabels, contactAreas, getSpecialties, type ContactArea } from "../lib/contact-options";
import { contactSchema } from "../lib/contact-schema";
import { TurnstileWidget } from "./turnstile-widget";
import styles from "./contact.module.css";

type Props = { enabled: boolean; mock: boolean; privacyUrl: string; siteKey: string; initialArea: ContactArea; initialSpecialty: string };
type Feedback = { kind: "error" | "success" | "info"; message: string };
export function ContactForm({ enabled, mock, privacyUrl, siteKey, initialArea, initialSpecialty }: Props) {
  const [area, setArea] = useState(initialArea);
  const [specialty, setSpecialty] = useState(initialSpecialty);
  const [token, setToken] = useState("");
  const [challengeVersion, setChallengeVersion] = useState(0);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [pending, setPending] = useState(false);
  const busy = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);
  const specialties = getSpecialties(area);
  // Espera a que el mensaje esté en el DOM antes de mover el foco.
  useEffect(() => { if (feedback) feedbackRef.current?.focus(); }, [feedback]);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!enabled || busy.current) return;
    const form = new FormData(event.currentTarget);
    const parsed = contactSchema.safeParse({
      name: form.get("name"), email: form.get("email"), phone: form.get("phone"), area,
      specialty, message: form.get("message"), consent: form.get("consent") === "on", website: form.get("website"), token,
    });
    if (!parsed.success) { setFeedback({ kind: "error", message: parsed.error.issues[0]?.message || "Revisa tus datos y acepta el aviso de privacidad." }); return; }
    if (!mock && !token) { setFeedback({ kind: "error", message: "Completa la verificación de seguridad." }); return; }
    busy.current = true; setPending(true); setFeedback(null);
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data), signal: AbortSignal.timeout(30000) });
      const result = await response.json() as { ok?: boolean; mock?: boolean; message?: string };
      if (!response.ok || result.ok !== true) { setFeedback({ kind: "error", message: result.message || "No se pudo confirmar el envío." }); return; }
      setFeedback({ kind: result.mock ? "info" : "success", message: result.message || "Solicitud aceptada para envío." });
      formRef.current?.reset(); setArea(initialArea); setSpecialty(initialSpecialty);
    } catch { setFeedback({ kind: "error", message: "No pudimos confirmar el envío. Revisa tu conexión antes de volver a intentarlo." }); }
    finally { busy.current = false; setPending(false); setToken(""); setChallengeVersion((version) => version + 1); }
  }
  return <form ref={formRef} className={styles.form} onSubmit={submit} aria-labelledby="form-heading">
    <p className="eyebrow">Atención personalizada</p><h2 id="form-heading" data-motion>Solicita información</h2>
    <p className={styles.muted}>Los campos marcados con * son obligatorios. No adjuntes documentos ni compartas datos sensibles, expedientes, contraseñas o información de terceros.</p>
    {mock && <p className={styles.info}>Modo de prueba local: utiliza datos ficticios. No se enviarán correos ni se contactará al despacho.</p>}
    {!enabled && <p className={styles.info}>El formulario está en preparación. El envío se habilitará cuando estén disponibles los canales oficiales y el aviso de privacidad.</p>}
    <fieldset disabled={pending} className={styles.fields}>
      <div className={styles.twoColumns}>
        <label>Nombre completo *<input name="name" autoComplete="name" required minLength={2} maxLength={100} placeholder="Tu nombre" /></label>
        <label>Correo electrónico *<input type="email" name="email" autoComplete="email" required maxLength={254} placeholder="nombre@correo.com" /></label>
      </div>
      <div className={styles.twoColumns}>
        <label>Teléfono (opcional)<input name="phone" type="tel" autoComplete="tel" maxLength={25} placeholder="Con código de país si corresponde" /></label>
        <label>Área de atención *<select name="area" value={area} onChange={(event) => { const next = event.target.value as ContactArea; setArea(next); setSpecialty(""); }}>{contactAreas.map((value) => <option key={value} value={value}>{areaLabels[value]}</option>)}</select></label>
      </div>
      {specialties.length > 0 && <label>Especialidad (opcional)<select name="specialty" value={specialty} onChange={(event) => setSpecialty(event.target.value)}><option value="">Necesito orientación para elegir</option>{specialties.map(({ id, label }) => <option value={id} key={id}>{label}</option>)}</select></label>}
      <label>¿Qué información necesitas? *<textarea name="message" required minLength={10} maxLength={600} rows={5} placeholder="Describe únicamente el tipo de servicio o información que necesitas." /><small>Entre 10 y 600 caracteres. Evita narrar detalles confidenciales.</small></label>
      <div className={styles.trap} aria-hidden="true"><label>No completar<input name="website" tabIndex={-1} autoComplete="off" defaultValue="" /></label></div>
      <label className={styles.consent}><input name="consent" type="checkbox" required disabled={!enabled} /><span>{mock ? "Acepto participar en esta prueba local con datos ficticios." : <>He leído {privacyUrl ? <a href={privacyUrl} target="_blank" rel="noopener noreferrer">el aviso de privacidad</a> : "el aviso de privacidad (pendiente de publicación)"} y acepto el tratamiento de mis datos para atender esta solicitud.</>}</span></label>
      {enabled && !mock && <TurnstileWidget key={challengeVersion} siteKey={siteKey} onToken={setToken} />}
      <button type="submit" className="button button-gold" disabled={!enabled || pending || (!mock && !token)}>{pending ? "Enviando solicitud…" : mock ? "Probar formulario" : "Enviar solicitud"}<ArrowRight size={18} aria-hidden="true" /></button>
    </fieldset>
    <div ref={feedbackRef} tabIndex={-1} className={styles.feedback} aria-live="polite" aria-atomic="true">{feedback && <p className={styles[feedback.kind]} role={feedback.kind === "error" ? "alert" : "status"}>{feedback.message}</p>}</div>
    <p className={styles.disclaimer}><LockKeyhole size={16} aria-hidden="true" /> Este formulario es de primer contacto; no constituye contratación, representación jurídica ni un sistema de atención de urgencias.</p>
  </form>;
}
