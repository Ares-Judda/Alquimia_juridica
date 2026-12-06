import { describe, expect, it } from "vitest";
import { matchesSearch, normalizeSearch, searchTerms } from "@/lib/search/normalize";
import { trainingEvents } from "@/content/training";
import { filterTrainingEvents } from "@/features/training/lib/training-search";

describe("Búsqueda compartida", () => {
  it("normaliza espacios, acentos y mayúsculas", () => expect(normalizeSearch("  ÉTICA  ")).toBe("etica"));
  it("busca términos independientes y acepta consulta vacía", () => {
    expect(matchesSearch(searchTerms("firmas escritura"), ["Escritura y firmas"])).toBe(true);
    expect(matchesSearch(searchTerms("firmas ausente"), ["Escritura y firmas"])).toBe(false);
    expect(matchesSearch(searchTerms("   "), [])).toBe(true);
  });
  it("conserva los filtros de capacitación", () => {
    expect(filterTrainingEvents(trainingEvents, "DACTILOSCOPIA", "archive")).toHaveLength(1);
    expect(filterTrainingEvents(trainingEvents, "", "upcoming")).toHaveLength(0);
  });
});
