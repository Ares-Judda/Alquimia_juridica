import { describe, expect, it } from "vitest";
import { getSecurityHeaders } from "../../src/config/security-headers";
import { absoluteSiteUrl, getSeoConfig, parseSiteOrigin } from "../../src/config/seo";
import { getPublicRoutes } from "../../src/lib/seo/routes";
import { serializeStructuredData } from "../../src/lib/seo/structured-data";

const origin = "https://seo-check.example.mx";
describe("Seguridad y SEO", () => {
  it("rechaza dominios inseguros y credenciales embebidas", () => {
    for (const bad of ["http://example.mx", "https://localhost", "https://user:pass@seo-check.example.mx", `${origin}/path`]) expect(parseSiteOrigin(bad)).toBeUndefined();
  });
  it("no permite redirecciones externas mediante rutas internas", () => {
    for (const bad of ["//external.test", "/\\external.test", "https://external.test"]) expect(() => absoluteSiteUrl(bad, origin)).toThrow();
  });
  it("no indexa desarrollo ni vistas previas", () => {
    const config = { SEO_SITE_URL: origin, SEO_ALLOW_INDEXING: "true" };
    expect(getSeoConfig({ ...config, NODE_ENV: "development" }).indexable).toBe(false);
    expect(getSeoConfig({ ...config, NODE_ENV: "production", VERCEL_ENV: "preview" }).indexable).toBe(false);
    expect(getSeoConfig({ ...config, NODE_ENV: "production" }).indexable).toBe(true);
  });
  it("no publica rutas privadas ni duplicadas en el inventario", () => {
    const routes = getPublicRoutes();
    expect(new Set(routes).size).toBe(routes.length);
    expect(routes).toContain("/peritajes/grafoscopia");
    expect(routes.some((route) => route.startsWith("/api") || route.includes("["))).toBe(false);
  });
  it("escapa cierres de script en JSON-LD", () => {
    const payload = { title: "</script><script>alert(1)</script>" };
    const serialized = serializeStructuredData(payload);
    expect(serialized).not.toContain("<");
    expect(JSON.parse(serialized)).toEqual(payload);
  });
  it("define encabezados de protección sin duplicados", () => {
    const headers = new Map(getSecurityHeaders().map(({ key, value }) => [key.toLowerCase(), value]));
    expect(headers.size).toBe(getSecurityHeaders().length);
    expect(headers.get("x-frame-options")).toBe("DENY");
    expect(headers.get("x-content-type-options")).toBe("nosniff");
    expect(headers.get("referrer-policy")).toBe("strict-origin-when-cross-origin");
    expect(headers.get("permissions-policy")).toContain("camera=()");
  });
});
