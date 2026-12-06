import { randomUUID } from "node:crypto";
import { getContactConfig } from "@/src/features/contact/lib/contact-config";
import { contactSchema } from "@/src/features/contact/lib/contact-schema";
import { sendContact, verifyChallenge } from "@/src/features/contact/lib/contact-delivery";

const MAX_BYTES = 16_384;
function reply(status: number, body: object) { return Response.json(body, { status, headers: { "Cache-Control": "no-store" } }); }
async function readBody(request: Request): Promise<unknown> {
  const reader = request.body?.getReader();
  if (!reader) throw new Error("Missing body");
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0, text = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_BYTES) { await reader.cancel(); throw new RangeError("Body too large"); }
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } finally { reader.releaseLock(); }
}
export async function POST(request: Request) {
  const config = getContactConfig();
  if (!config.enabled) return reply(503, { message: "El servicio de contacto todavía no está habilitado." });
  if (request.headers.get("origin") !== config.origin) return reply(403, { message: "Origen de solicitud no permitido." });
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") return reply(415, { message: "Formato de solicitud no admitido." });
  if (Number(request.headers.get("content-length")) > MAX_BYTES) return reply(413, { message: "La solicitud es demasiado extensa." });
  let body: unknown;
  try { body = await readBody(request); } catch (error) { return reply(error instanceof RangeError ? 413 : 400, { message: "No se pudo leer la solicitud." }); }
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return reply(400, { message: "Revisa los campos del formulario." });
  if (config.mock) return reply(200, { ok: true, mock: true, message: "Prueba local completada. No se envió ningún correo." });
  try {
    if (!(await verifyChallenge(parsed.data.token, config))) return reply(403, { message: "Completa nuevamente la verificación de seguridad." });
    await sendContact(parsed.data, config, randomUUID());
    return reply(200, { ok: true, mock: false, message: "Tu solicitud fue aceptada para envío. El despacho podrá ponerse en contacto contigo." });
  } catch {
    // No registrar datos personales, contenido del mensaje ni secretos del proveedor.
    return reply(503, { message: "No pudimos confirmar el envío. Inténtalo más tarde o utiliza otro canal de atención disponible." });
  }
}
