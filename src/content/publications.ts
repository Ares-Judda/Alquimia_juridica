export const publicationCategories = {
  ethics: "Ética profesional",
  research: "Investigación forense",
  legislation: "Legislación",
  technology: "Tecnología forense",
} as const;

export type PublicationCategory = keyof typeof publicationCategories;
export type PublicationStatus = "archive" | "guide";
export interface Publication {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly category: PublicationCategory;
  readonly status: PublicationStatus;
  readonly attribution: string;
  readonly sourceUrl: string;
  readonly sections: readonly { readonly heading: string; readonly paragraphs: readonly string[] }[];
  readonly keywords: readonly string[];
  readonly note?: string;
}

// Las fichas históricas son resúmenes editoriales, no reproducciones integrales.
export const publications: readonly Publication[] = [
  {
    slug: "decalogo-del-perito",
    title: "Decálogo del perito",
    description: "Una lectura de archivo sobre responsabilidad, honestidad y rigor en la práctica pericial.",
    category: "ethics", status: "archive",
    attribution: "Sitio histórico Servicios Juridicopericiales (sin autor individual indicado)",
    sourceUrl: "https://serviciosjuridicopericiales.es.tl/DECALOGO-DEL-PERITO.htm",
    keywords: ["ética", "dictamen", "justicia", "perito", "responsabilidad"],
    sections: [
      { heading: "01 · Dignidad profesional", paragraphs: ["Honrar el título y las responsabilidades de la profesión."] },
      { heading: "02 · Honestidad y lealtad", paragraphs: ["Ejercer con integridad y preservar la conciencia profesional."] },
      { heading: "03 · Preparación constante", paragraphs: ["Cultivar el conocimiento y la práctica cuidadosa."] },
      { heading: "04 · Precisión", paragraphs: ["Expresarse con claridad y ponderar las críticas."] },
      { heading: "05 · Trato respetuoso", paragraphs: ["Fomentar tolerancia, cordialidad y una actitud constructiva."] },
      { heading: "06 · Serenidad", paragraphs: ["Mantener el dominio del carácter ante dificultades y audiencias."] },
      { heading: "07 · Respeto a la función judicial", paragraphs: ["Reconocer los límites de la actuación pericial frente al magistrado."] },
      { heading: "08 · Verdad y justicia", paragraphs: ["Orientar el análisis hacia la verdad mediante la investigación científica."] },
      { heading: "09 · Diligencia", paragraphs: ["Evitar la inactividad y cumplir las responsabilidades del trabajo."] },
      { heading: "10 · Auxilio a la justicia", paragraphs: ["Reconocer que el perito actúa como auxiliar de la justicia."] },
    ],
    note: "Síntesis editorial de los diez principios recogidos en el proyecto anterior y en el documento histórico, sin fecha de publicación indicada. No constituye un código de ética oficial ni sustituye las obligaciones profesionales vigentes.",
  },
  {
    slug: "microlofoscopia-archivo",
    title: "El efecto bumerán de la microlofoscopía",
    description: "Ficha de archivo de una investigación sobre la autenticidad de impresiones dactilares y su discusión probatoria.",
    category: "research", status: "archive",
    attribution: "Samuel Alfonso Delgado Caballero, según la publicación histórica",
    sourceUrl: "https://serviciosjuridicopericiales.es.tl/INVESTIGACIONES-INTERESANTES.htm",
    keywords: ["dactiloscopía", "huellas", "lofoscopía", "microlofoscopía", "evidencia"],
    sections: [
      { heading: "Tema de la investigación", paragraphs: ["La publicación original aborda una propuesta del autor para distinguir las impresiones de origen biológico de reproducciones artificiales y examina las implicaciones de esa distinción para la interpretación de la prueba dactilar."] },
      { heading: "Contexto del documento", paragraphs: ["El artículo relaciona el análisis técnico con la discusión jurídica sobre autenticidad y valoración de evidencia. El sitio anterior atribuye el trabajo a un especialista colombiano y menciona una presentación en 2008."] },
    ],
    note: "Referencia histórica de una propuesta de su autor. Sus afirmaciones científicas y jurídicas no han sido verificadas ni se presentan como consenso actual. La ficha no avala afirmaciones de certeza absoluta ni sustituye una evaluación pericial independiente.",
  },
  {
    slug: "consulta-de-legislacion",
    title: "Guía de consulta de legislación mexicana",
    description: "Puntos de partida para localizar disposiciones y criterios en fuentes institucionales.",
    category: "legislation", status: "guide",
    attribution: "Guía editorial de consulta; basada en el directorio del sitio histórico",
    sourceUrl: "https://serviciosjuridicopericiales.es.tl/LEGISLACION.htm",
    keywords: ["leyes", "códigos", "jurisprudencia", "normativa", "México", "reformas"],
    sections: [
      { heading: "Identificar el ordenamiento", paragraphs: ["Distingue la materia y el ámbito territorial de la disposición que necesitas consultar. Utiliza los directorios institucionales para localizar el texto correspondiente."] },
      { heading: "Comprobar la vigencia", paragraphs: ["Consulta la publicación oficial y sus reformas, así como las disposiciones transitorias aplicables. La fecha de los hechos puede ser relevante al determinar qué versión corresponde al asunto."] },
      { heading: "Consultar criterios judiciales", paragraphs: ["El Semanario Judicial de la Federación es un punto de partida para consultar tesis y jurisprudencia. La aplicación de un criterio depende del asunto y del marco jurídico correspondiente."] },
    ],
    note: "Información general de consulta, no asesoría jurídica para un caso concreto. No se reproducen textos legales ni se garantiza su vigencia desde esta biblioteca.",
  },
];

export const legalResources = [
  { title: "Orden Jurídico Nacional", description: "Consulta de ordenamientos federales y locales.", institution: "Secretaría de Gobernación", href: "https://www.ordenjuridico.gob.mx/leyes.php" },
  { title: "Diario Oficial de la Federación", description: "Publicaciones oficiales y reformas federales.", institution: "Gobierno de México", href: "https://www.dof.gob.mx/" },
  { title: "Semanario Judicial de la Federación", description: "Consulta de tesis y jurisprudencia.", institution: "Suprema Corte de Justicia de la Nación", href: "https://sjf2.scjn.gob.mx/busqueda-principal-tesis" },
  { title: "Leyes federales", description: "Biblioteca de ordenamientos federales.", institution: "Cámara de Diputados", href: "https://www.diputados.gob.mx/LeyesBiblio/index.htm" },
] as const;

export function findPublication(slug: string): Publication | undefined {
  return publications.find((publication) => publication.slug === slug);
}
