/** Normaliza texto en español para búsquedas insensibles a acentos y mayúsculas. */
export function normalizeSearch(value: string): string {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase("es-MX").trim();
}

/** Todos los términos deben estar presentes, sin exigir un orden concreto. */
export function searchTerms(query: string): readonly string[] {
  return normalizeSearch(query).split(/\s+/).filter(Boolean);
}

export function matchesSearch(terms: readonly string[], fields: readonly string[]): boolean {
  if (terms.length === 0) return true;
  const text = normalizeSearch(fields.join(" "));
  return terms.every((term) => text.includes(term));
}
