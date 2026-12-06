import { describe, expect, it } from "vitest";
import { publications, findPublication } from "../../src/content/publications";
import { filterPublications, normalizeSearch } from "../../src/features/publications/lib/publication-search";

describe("Biblioteca jurídica", () => {
  it("normaliza acentos y mayúsculas", () => expect(normalizeSearch("  ÉTICA  ")).toBe("etica"));
  it("devuelve todo sin filtros", () => expect(filterPublications(publications, "", "all")).toEqual(publications));
  it("encuentra una publicación sin acentos", () => expect(filterPublications(publications, "DECALOGO", "all").map((item) => item.slug)).toContain("decalogo-del-perito"));
  it("combina múltiples palabras y categoría", () => expect(filterPublications(publications, "huellas evidencia", "research").map((item) => item.slug)).toContain("microlofoscopia-archivo"));
  it("excluye categorías incompatibles", () => expect(filterPublications(publications, "huellas", "ethics")).toEqual([]));
  it("devuelve un arreglo vacío si no hay coincidencias", () => expect(filterPublications(publications, "zzzzzzzz", "all")).toEqual([]));
  it("resuelve fichas reales y rechaza las desconocidas", () => {
    expect(findPublication("decalogo-del-perito")?.category).toBe("ethics");
    expect(findPublication("no-existe")).toBeUndefined();
  });
});
