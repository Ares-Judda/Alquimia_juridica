import { publicationCategories, type Publication, type PublicationCategory } from "@/content/publications";
import { matchesSearch, searchTerms } from "@/lib/search/normalize";

export type PublicationFilter = "all" | PublicationCategory;
export { normalizeSearch } from "@/lib/search/normalize";

export function filterPublications(items: readonly Publication[], query: string, category: PublicationFilter): readonly Publication[] {
  const terms = searchTerms(query);
  return items.filter((item) => (category === "all" || item.category === category) &&
    matchesSearch(terms, [item.title, item.description, item.attribution, publicationCategories[item.category], ...item.keywords]));
}
