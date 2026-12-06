import { forensicCategories, type ForensicService, type ServiceCategory } from "../../../content/services";

function normalize(value: string) {
  return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("es-MX").trim();
}

export function filterForensicServices(items: readonly ForensicService[], query: string, category: ServiceCategory | "all") {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  return items.filter((item) => {
    if (category !== "all" && item.category !== category) return false;
    const text = normalize([item.title, item.description, forensicCategories[item.category], item.objective ?? "", ...item.scope, ...(item.examples ?? [])].join(" "));
    return terms.every((term) => text.includes(term));
  });
}
