import { forensicServices } from "@/content/services";
import { trainingEvents } from "@/content/training";
import { publications } from "@/content/publications";

export function getPublicRoutes(): readonly string[] {
  return [...new Set([
    "/", "/nosotros", "/nosotros/equipo", "/servicios", "/peritajes",
    "/capacitacion", "/publicaciones", "/contacto",
    ...forensicServices.map(({ slug }) => `/peritajes/${slug}`),
    ...trainingEvents.map(({ slug }) => `/capacitacion/${slug}`),
    ...publications.map(({ slug }) => `/publicaciones/${slug}`),
  ])];
}
