import { forensicServices, legalServices, forensicCategories } from "../../content/services";

export interface NavigationLink {
  readonly label: string;
  readonly href: string;
  readonly description?: string;
  readonly note?: string;
}
interface NavigationSection { readonly title: string; readonly links: readonly NavigationLink[] }
export interface NavigationGroup {
  readonly id: string;
  readonly label: string;
  readonly title: string;
  readonly description: string;
  readonly href: string;
  readonly action: string;
  readonly paths: readonly string[];
  readonly columns: readonly (readonly NavigationSection[])[];
}
function forensicSection(category: keyof typeof forensicCategories): NavigationSection {
  return {
    title: forensicCategories[category],
    links: forensicServices.filter((service) => service.category === category).map((service) => ({
      label: service.title, href: `/peritajes/${service.slug}`,
      ...(service.availability === "confirm" ? { note: "Consultar disponibilidad" } : {}),
    })),
  };
}
export const navigationGroups: readonly NavigationGroup[] = [
  {
    id: "legal", label: "Servicios", title: "Derecho con estrategia.", description: "Conoce las áreas de orientación jurídica y encuentra el siguiente paso para tu asunto.", href: "/servicios", action: "Ver servicios jurídicos", paths: ["/servicios"],
    columns: [[{ title: "Áreas de atención", links: legalServices.map((service, index) => ({ label: service.title, href: `/contacto?area=legal&specialty=legal-${index + 1}`, description: service.description })) }],
      [{ title: "Empieza aquí", links: [{ label: "Todos los servicios jurídicos", href: "/servicios", description: "Consulta el alcance de cada área." }, { label: "Nuestra metodología", href: "/#metodologia", description: "Conoce cómo abordamos cada asunto." }, { label: "Solicitar orientación", href: "/contacto?area=legal", description: "Cuéntanos qué tipo de atención necesitas." }] }]],
  },
  {
    id: "forensic", label: "Peritajes", title: "La evidencia importa.", description: "Explora el catálogo de especialidades y conoce el alcance de los análisis técnicos.", href: "/peritajes", action: "Ver catálogo pericial", paths: ["/peritajes"],
    columns: [[forensicSection("identification"), forensicSection("documents")], [forensicSection("technical")], [forensicSection("biological"), { title: "Orientación", links: [{ label: "¿Qué peritaje necesito?", href: "/contacto?area=forensic", description: "Consulta el alcance y disponibilidad." }] }]],
  },
  {
    id: "about", label: "Nosotros", title: "Conocimiento y criterio.", description: "Conoce la identidad, la trayectoria y el enfoque multidisciplinario de Alquimia Jurídica.", href: "/nosotros", action: "Conocer el despacho", paths: ["/nosotros"],
    columns: [[{ title: "El despacho", links: [{ label: "Quiénes somos", href: "/nosotros", description: "Identidad, filosofía y principios de trabajo." }, { label: "Equipo profesional", href: "/nosotros/equipo", description: "Trayectoria y perfiles profesionales." }] }], [{ title: "Cómo trabajamos", links: [{ label: "Metodología de atención", href: "/#metodologia", description: "De la primera consulta a la estrategia." }, { label: "Contacto profesional", href: "/contacto", description: "Encuentra el canal de atención adecuado." }] }]],
  },
  {
    id: "knowledge", label: "Conocimiento", title: "El saber se comparte.", description: "Formación, publicaciones y recursos institucionales para acercarte al derecho y la ciencia pericial.", href: "/publicaciones", action: "Explorar publicaciones", paths: ["/capacitacion", "/publicaciones"],
    columns: [[{ title: "Educación continua", links: [{ label: "Capacitación y eventos", href: "/capacitacion", description: "Actividades y archivo académico." }, { label: "Curso histórico de dactiloscopía", href: "/capacitacion/curso-dactiloscopia-2009", description: "Consulta el programa de archivo." }] }], [{ title: "Biblioteca y revista", links: [{ label: "Publicaciones", href: "/publicaciones", description: "Artículos y materiales de consulta." }, { label: "Biblioteca jurídica", href: "/publicaciones#biblioteca", description: "Fuentes institucionales de legislación." }, { label: "Decálogo del perito", href: "/publicaciones/decalogo-del-perito", description: "Principios de responsabilidad profesional." }] }]],
  },
];

export function isNavigationPath(pathname: string, href: string): boolean {
  if (href.includes("#") || href.includes("?")) return false;
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}
