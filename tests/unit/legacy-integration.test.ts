import { describe, expect, it } from "vitest";
import { forensicServices, findForensicService } from "../../src/content/services";
import { filterForensicServices } from "../../src/features/services/lib/forensic-search";
import { isValidSpecialty } from "../../src/features/contact/lib/contact-options";
import { getPublicRoutes } from "../../src/lib/seo/routes";
import { findPublication } from "../../src/content/publications";
import { legacyProfile } from "../../src/content/legacy-profile";

describe("Integración IUSFORENCIS", () => {
  it.each(["antropologia-forense", "balistica-forense", "valuaciones"])("integra %s con disponibilidad pendiente, contacto y SEO", (slug) => {
    expect(findForensicService(slug)?.availability).toBe("confirm");
    expect(isValidSpecialty("forensic", slug)).toBe(true);
    expect(isValidSpecialty("legal", slug)).toBe(false);
    expect(getPublicRoutes()).toContain(`/peritajes/${slug}`);
  });
  it("conserva las siete especialidades y añade tres sin duplicados", () => {
    expect(forensicServices).toHaveLength(10);
    expect(new Set(forensicServices.map(({ slug }) => slug)).size).toBe(10);
  });
  it("busca múltiples términos sin acentos y por alcance", () => {
    expect(filterForensicServices(forensicServices, "firmas escritura", "documents").map(({ slug }) => slug)).toContain("grafoscopia");
    expect(filterForensicServices(forensicServices, "restos oseos", "identification").map(({ slug }) => slug)).toContain("antropologia-forense");
    expect(filterForensicServices(forensicServices, "zzzz", "all")).toEqual([]);
  });
  it("conserva los diez principios y la atribución curricular", () => {
    expect(findPublication("decalogo-del-perito")?.sections).toHaveLength(10);
    expect(legacyProfile.groups).toHaveLength(4);
  });
});
