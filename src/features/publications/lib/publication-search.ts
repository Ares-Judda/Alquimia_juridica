import { publicationCategories, type Publication, type PublicationCategory } from "@/src/content/publications";

export type PublicationFilter = "all" | PublicationCategory;
export function normalizeSearch(value: string): string {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

export function filterPublications(items: readonly Publication[], query: string, category: PublicationFilter): readonly Publication[] {
  const terms = normalizeSearch(query).split(/\s+/).filter(Boolean);
  return items.filter((item) => {
    if (category !== "all" && item.category !== category) return false;
    const searchable = normalizeSearch([item.title, item.description, item.attribution, publicationCategories[item.category], ...item.keywords].join(" "));
    return terms.every((term) => searchable.includes(term));
  });
}
