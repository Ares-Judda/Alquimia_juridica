import { forensicCategories, type ForensicService, type ServiceCategory } from "@/content/services";
import { matchesSearch, searchTerms } from "@/lib/search/normalize";

export function filterForensicServices(
  items: readonly ForensicService[], query: string, category: ServiceCategory | "all",
): readonly ForensicService[] {
  const terms = searchTerms(query);
  return items.filter((item) => (category === "all" || item.category === category) &&
    matchesSearch(terms, [item.title, item.description, forensicCategories[item.category], item.objective ?? "", ...item.scope, ...(item.examples ?? [])]));
}
