import { forensicServices, legalServices } from "@/src/content/services";

export const contactAreas = ["general", "legal", "forensic", "training"] as const;
export type ContactArea = (typeof contactAreas)[number];
export const areaLabels: Record<ContactArea, string> = {
  general: "Información general", legal: "Asesoría jurídica", forensic: "Servicios periciales", training: "Capacitación y eventos",
};
export function isContactArea(value: unknown): value is ContactArea {
  return typeof value === "string" && contactAreas.some((area) => area === value);
}
export function getSpecialties(area: ContactArea) {
  if (area === "forensic") return forensicServices.map(({ slug, title }) => ({ id: slug, label: title }));
  if (area === "legal") return legalServices.map(({ title }, index) => ({ id: `legal-${index + 1}`, label: title }));
  return [];
}
export function isValidSpecialty(area: ContactArea, value: string) {
  return value === "" || getSpecialties(area).some(({ id }) => id === value);
}
