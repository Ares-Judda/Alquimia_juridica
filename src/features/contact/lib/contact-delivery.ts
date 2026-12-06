import "server-only";
import type { ContactInput } from "./contact-schema";
import { areaLabels, getSpecialties } from "./contact-options";
import type { getContactConfig } from "./contact-config";

type Config = ReturnType<typeof getContactConfig>;
export async function verifyChallenge(token: string, config: Config) {
  if (!token) return false;
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST", body: new URLSearchParams({ secret: config.secret, response: token }), cache: "no-store", signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("Verification unavailable");
  const result = await response.json() as { success?: boolean; hostname?: string; action?: string };
  return result.success === true && result.hostname === new URL(config.origin).hostname && result.action === "contact";
}
export async function sendContact(data: ContactInput, config: Config, reference: string) {
  const specialty = getSpecialties(data.area).find(({ id }) => id === data.specialty)?.label || "Sin especificar";
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST", cache: "no-store", signal: AbortSignal.timeout(12000),
    headers: { Authorization: `Bearer ${config.apiKey}`, "Content-Type": "application/json", "Idempotency-Key": reference },
    body: JSON.stringify({
      from: config.from, to: [config.to], reply_to: data.email,
      subject: `Nueva solicitud de contacto · ${areaLabels[data.area]}`,
      text: [`Referencia: ${reference}`, `Nombre: ${data.name}`, `Correo: ${data.email}`, `Teléfono: ${data.phone || "No proporcionado"}`, `Área: ${areaLabels[data.area]}`, `Especialidad: ${specialty}`, "", "Mensaje:", data.message, "", `Aceptación del aviso: ${new Date().toISOString()}`, `Aviso: ${config.privacyUrl}`].join("\n"),
    }),
  });
  if (!response.ok) throw new Error("Delivery unavailable");
  const result = await response.json() as { id?: string };
  if (!result.id) throw new Error("Missing delivery acknowledgement");
}
