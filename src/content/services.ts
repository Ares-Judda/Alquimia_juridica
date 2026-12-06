export type ServiceCategory = "identification" | "documents" | "technical" | "biological";

export interface ForensicService {
  slug: string;
  title: string;
  category: ServiceCategory;
  description: string;
  scope: readonly string[];
}

export const forensicCategories: Record<ServiceCategory, string> = {
  identification: "Identificación",
  documents: "Documentos y firmas",
  technical: "Análisis técnico",
  biological: "Genética",
};

export const forensicServices: readonly ForensicService[] = [
  { slug: "dactiloscopia", title: "Dactiloscopía", category: "identification", description: "Estudio y comparación de impresiones dactilares con fines de identificación.", scope: ["Examen de impresiones disponibles", "Comparación de características dactilares", "Documentación de hallazgos"] },
  { slug: "grafoscopia", title: "Grafoscopía", category: "documents", description: "Examen de escritura y firmas para valorar sus características y posibles correspondencias.", scope: ["Cotejo de firmas", "Análisis de muestras de escritura", "Evaluación de características gráficas"] },
  { slug: "documentoscopia", title: "Documentoscopía", category: "documents", description: "Estudio técnico de documentos y de posibles modificaciones o irregularidades materiales.", scope: ["Examen de documentos", "Análisis de posibles alteraciones", "Registro de observaciones técnicas"] },
  { slug: "transito-terrestre", title: "Tránsito terrestre", category: "technical", description: "Análisis técnico de los elementos disponibles relacionados con hechos de tránsito.", scope: ["Revisión de indicios y documentación", "Análisis de daños y condiciones del hecho", "Valoración técnica de la información disponible"] },
  { slug: "criminalistica-de-campo", title: "Criminalística de campo", category: "technical", description: "Estudio técnico del lugar de intervención y de los indicios asociados a un hecho.", scope: ["Observación y documentación", "Análisis de indicios disponibles", "Interpretación técnica de hallazgos"] },
  { slug: "acustica-forense", title: "Acústica forense", category: "technical", description: "Estudio especializado de registros sonoros según las condiciones y el objetivo del análisis.", scope: ["Revisión del material sonoro", "Análisis de características acústicas", "Documentación de resultados y limitaciones"] },
  { slug: "genetica-forense", title: "Genética forense en paternidad", category: "biological", description: "Orientación sobre estudios genéticos de parentesco y sus posibles aplicaciones periciales.", scope: ["Orientación sobre el estudio solicitado", "Valoración de requisitos de identificación y muestras", "Consulta sobre disponibilidad de laboratorios especializados"] },
];

export function findForensicService(slug: string) {
  return forensicServices.find((service) => service.slug === slug);
}

export const legalServices = [
  { title: "Asesoría y consultoría jurídica", description: "Orientación sobre asuntos legales y valoración de alternativas de actuación." },
  { title: "Contratos y convenios", description: "Orientación y elaboración de instrumentos jurídicos conforme a las necesidades del asunto." },
  { title: "Accidentes y recuperación de vehículos", description: "Atención jurídica relacionada con hechos de tránsito y gestiones de recuperación vehicular." },
  { title: "Procedimientos y trámites", description: "Orientación y gestiones ante las autoridades e instituciones que correspondan al asunto." },
] as const;
