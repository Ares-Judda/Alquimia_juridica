import { randomUUID } from "node:crypto";
import { contactSchema, type ContactInput } from "../lib/contact-schema";
import type { ContactConfig } from "./contact-policy";

export const MAX_CONTACT_BYTES = 16_384;
class BodyTooLargeError extends Error { }

type Dependencies = Readonly<{
  verify: (token: string, config: ContactConfig) => Promise<boolean>;
  deliver: (data: ContactInput, config: ContactConfig, reference: string) => Promise<void>;
}>;

function reply(status: number, body: { message: string; ok?: boolean; mock?: boolean }) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

/** Limita bytes reales incluso si Content-Length no existe o es incorrecto. */
async function readBody(request: Request): Promise<unknown> {
  const reader = request.body?.getReader();
  if (!reader) throw new Error("Missing body");
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let text = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_CONTACT_BYTES) throw new BodyTooLargeError();
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } catch (error) {
    // Cancelar el stream no debe ocultar la clasificación del error original.
    void reader.cancel().catch(() => undefined);
    throw error;
  } finally { reader.releaseLock(); }
}

/** Orquesta el caso de uso. Los proveedores son inyectables para pruebas sin red. */
export async function handleContact(request: Request, config: ContactConfig, dependencies: Dependencies): Promise<Response> {
  if (!config.enabled) return reply(503, { message: "El servicio de contacto todavía no está habilitado." });
  if (request.headers.get("origin") !== config.origin) return reply(403, { message: "Origen de solicitud no permitido." });
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return reply(415, { message: "Formato de solicitud no admitido." });
  }
  if (Number(request.headers.get("content-length")) > MAX_CONTACT_BYTES) {
    return reply(413, { message: "La solicitud es demasiado extensa." });
  }
  let body: unknown;
  try { body = await readBody(request); }
  catch (error) { return reply(error instanceof BodyTooLargeError ? 413 : 400, { message: "No se pudo leer la solicitud." }); }
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return reply(400, { message: "Revisa los campos del formulario." });
  if (config.mock) return reply(200, { ok: true, mock: true, message: "Prueba local completada. No se envió ningún correo." });
  try {
    if (!parsed.data.token || !(await dependencies.verify(parsed.data.token, config))) {
      return reply(403, { message: "Completa nuevamente la verificación de seguridad." });
    }
    await dependencies.deliver(parsed.data, config, randomUUID());
    return reply(200, { ok: true, mock: false, message: "Tu solicitud fue aceptada para envío. El despacho podrá ponerse en contacto contigo." });
  } catch {
    // No exponer datos personales, contenido del mensaje ni secretos de proveedores.
    return reply(503, { message: "No pudimos confirmar el envío. Inténtalo más tarde o utiliza otro canal de atención disponible." });
  }
}
