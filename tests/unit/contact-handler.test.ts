import { describe, expect, it } from "vitest";
import { handleContact, MAX_CONTACT_BYTES } from "@/features/contact/server/contact-handler";
import { resolveContactConfig } from "@/features/contact/server/contact-policy";

const origin = "https://contact.example.mx";
const production = {
  NODE_ENV: "production", CONTACT_SITE_ORIGIN: origin,
  RESEND_API_KEY: "synthetic", CONTACT_FROM_EMAIL: "from@example.com", CONTACT_TO_EMAIL: "to@example.com",
  CONTACT_TURNSTILE_SITE_KEY: "synthetic", CONTACT_TURNSTILE_SECRET_KEY: "synthetic", CONTACT_PRIVACY_URL: "/privacidad",
};
const valid = { name: "Persona de Prueba", email: "prueba@example.com", phone: "", area: "forensic", specialty: "grafoscopia", message: "Solicitud ficticia de información.", consent: true, website: "", token: "synthetic" };
const config = resolveContactConfig(production);
function request(body: string, overrides: Record<string, string> = {}) {
  return new Request(`${origin}/api/contact`, { method: "POST", body, headers: { origin, "content-type": "application/json", ...overrides } });
}
function providers(allowed = true, fail = false) {
  let verified = 0, delivered = 0;
  return {
    verify: async () => { verified++; return allowed; },
    deliver: async () => { delivered++; if (fail) throw new Error("Proveedor no disponible"); },
    counts: () => ({ verified, delivered }),
  };
}

describe("Configuración segura del contacto", () => {
  it("cierra producción sin credenciales y no admite mock en producción", () => {
    expect(resolveContactConfig({ NODE_ENV: "production", CONTACT_DEV_MOCK: "true" }).enabled).toBe(false);
    expect(resolveContactConfig({ ...production, CONTACT_DEV_MOCK: "true" }).enabled).toBe(false);
    expect(config.enabled).toBe(true);
  });
  it("bloquea envíos reales en desarrollo y preview", () => {
    expect(resolveContactConfig({ ...production, NODE_ENV: "development" }).enabled).toBe(false);
    expect(resolveContactConfig({ ...production, VERCEL_ENV: "preview" }).enabled).toBe(false);
  });
  it.each(["//external.test", "javascript:alert(1)", "http://external.test", "https://user:pass@example.com"])("rechaza aviso inseguro: %s", (value) => {
    expect(resolveContactConfig({ ...production, CONTACT_PRIVACY_URL: value }).enabled).toBe(false);
  });
});

describe("Procesamiento del contacto", () => {
  it("simula sin invocar proveedores", async () => {
    const mock = resolveContactConfig({ NODE_ENV: "development", CONTACT_DEV_MOCK: "true", CONTACT_SITE_ORIGIN: origin });
    const deps = providers();
    const response = await handleContact(request(JSON.stringify(valid)), mock, deps);
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ mock: true });
    expect(deps.counts()).toEqual({ verified: 0, delivered: 0 });
  });
  it.each([{ body: "{", status: 400 }, { body: "x".repeat(MAX_CONTACT_BYTES + 1), status: 413 }, { body: JSON.stringify({ ...valid, consent: false }), status: 400 }])("rechaza entrada inválida con $status", async ({ body, status }) => {
    const deps = providers();
    expect((await handleContact(request(body), config, deps)).status).toBe(status);
    expect(deps.counts()).toEqual({ verified: 0, delivered: 0 });
  });
  it("valida el origen y formato antes de llamar a proveedores", async () => {
    const deps = providers();
    expect((await handleContact(request(JSON.stringify(valid), { origin: "https://external.test" }), config, deps)).status).toBe(403);
    expect((await handleContact(request("{}", { "content-type": "text/plain" }), config, deps)).status).toBe(415);
    expect(deps.counts()).toEqual({ verified: 0, delivered: 0 });
  });
  it("no entrega si la verificación falla", async () => {
    const deps = providers(false);
    expect((await handleContact(request(JSON.stringify(valid)), config, deps)).status).toBe(403);
    expect(deps.counts()).toEqual({ verified: 1, delivered: 0 });
  });
  it("acepta una entrega verificada y no cachea la respuesta", async () => {
    const deps = providers();
    const response = await handleContact(request(JSON.stringify(valid)), config, deps);
    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(deps.counts()).toEqual({ verified: 1, delivered: 1 });
  });
  it("devuelve un error controlado si falla el proveedor", async () => {
    const response = await handleContact(request(JSON.stringify(valid)), config, providers(true, true));
    expect(response.status).toBe(503);
    expect(await response.text()).not.toContain("Proveedor no disponible");
  });
});
