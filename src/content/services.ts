export type ServiceCategory = "identification" | "documents" | "technical" | "biological";

export interface ForensicService {
  slug: string;
  title: string;
  category: ServiceCategory;
  description: string;
  scope: readonly string[];
  objective?: string;
  examples?: readonly string[];
  availability?: "confirm";
}

export const forensicCategories: Record<ServiceCategory, string> = {
  identification: "Identificación",
  documents: "Documentos y firmas",
  technical: "Análisis técnico",
  biological: "Genética",
};

export const forensicServices: readonly ForensicService[] = [
  { slug: "dactiloscopia", title: "Dactiloscopía", category: "identification", description: "Estudio y comparación de impresiones dactilares con fines de identificación.", scope: ["Examen de impresiones disponibles", "Comparación de características dactilares", "Documentación de hallazgos"], objective: "Valorar correspondencias entre impresiones dactilares para contribuir a la identificación.", examples: ["Comparación de impresiones en documentos", "Examen de características de crestas papilares"] },
  { slug: "grafoscopia", title: "Grafoscopía", category: "documents", description: "Examen de escritura y firmas para valorar sus características y posibles correspondencias.", scope: ["Cotejo de firmas", "Análisis de muestras de escritura", "Evaluación de características gráficas"], objective: "Valorar posibles correspondencias de autoría mediante comparación de escritura y firmas.", examples: ["Firmas cuestionadas", "Manuscritos y documentos de comparación"] },
  { slug: "documentoscopia", title: "Documentoscopía", category: "documents", description: "Estudio técnico de documentos y de posibles modificaciones o irregularidades materiales.", scope: ["Examen de documentos", "Análisis de posibles alteraciones", "Registro de observaciones técnicas"], objective: "Examinar la integridad material y posibles alteraciones de un documento.", examples: ["Documentos cuestionados", "Evaluación de modificaciones materiales"] },
  { slug: "transito-terrestre", title: "Tránsito terrestre", category: "technical", description: "Análisis técnico de los elementos disponibles relacionados con hechos de tránsito.", scope: ["Revisión de indicios y documentación", "Análisis de daños y condiciones del hecho", "Valoración técnica de la información disponible"], objective: "Analizar las circunstancias y la dinámica de un hecho vial con los elementos disponibles.", examples: ["Colisiones y volcaduras", "Análisis de daños y reconstrucción técnica"] },
  { slug: "criminalistica-de-campo", title: "Criminalística de campo", category: "technical", description: "Estudio técnico del lugar de intervención y de los indicios asociados a un hecho.", scope: ["Observación y documentación", "Análisis de indicios disponibles", "Interpretación técnica de hallazgos"], objective: "Documentar e interpretar indicios para contribuir a la comprensión de un hecho.", examples: ["Análisis del lugar de intervención", "Valoración de consistencia entre indicios y documentación"] },
  { slug: "acustica-forense", title: "Acústica forense", category: "technical", description: "Estudio especializado de registros sonoros según las condiciones y el objetivo del análisis.", scope: ["Revisión del material sonoro", "Análisis de características acústicas", "Documentación de resultados y limitaciones"], objective: "Evaluar material sonoro y documentar sus características y limitaciones.", examples: ["Registros sonoros disponibles", "Consultas sobre características acústicas"] },
  { slug: "genetica-forense", title: "Genética forense en paternidad", category: "biological", description: "Orientación sobre estudios genéticos de parentesco y sus posibles aplicaciones periciales.", scope: ["Orientación sobre el estudio solicitado", "Valoración de requisitos de identificación y muestras", "Consulta sobre disponibilidad de laboratorios especializados"], objective: "Orientar sobre estudios de parentesco y sus requisitos técnicos.", examples: ["Pruebas de paternidad", "Consulta sobre laboratorios especializados"] },
  { "slug": "antropologia-forense", "title": "Antropología forense", "category": "identification", "description": "Estudio de elementos antropológicos y morfológicos relacionados con la identificación humana.", "objective": "Contribuir a la identificación humana mediante la valoración especializada de elementos antropológicos disponibles.", "scope": ["Valoración de características antropológicas", "Estudio especializado de restos óseos", "Consulta de documentación y referencias de identificación"], "examples": ["Consultas de identificación humana", "Valoración de elementos antropométricos"], "availability": "confirm" },
  { "slug": "balistica-forense", "title": "Balística forense", "category": "technical", "description": "Valoración especializada de evidencia balística en asuntos de interés jurídico.", "objective": "Contribuir a la interpretación pericial de evidencia balística dentro del alcance acordado.", "scope": ["Examen especializado de elementos disponibles", "Valoración de documentación técnica", "Interpretación y registro de hallazgos"], "examples": ["Consulta de evidencia balística", "Revisión de antecedentes técnicos"], "availability": "confirm" },
  { "slug": "valuaciones", "title": "Valuaciones", "category": "technical", "description": "Valoración técnica de bienes muebles y daños a partir de sus características y documentación.", "objective": "Estimar el valor de bienes o daños conforme al propósito y elementos disponibles.", "scope": ["Revisión de características de bienes", "Valoración de daños y documentación", "Estimación técnica sujeta a metodología aplicable"], "examples": ["Vehículos y daños materiales", "Bienes muebles"], "availability": "confirm" },
];

export function findForensicService(slug: string) {
  return forensicServices.find((service) => service.slug === slug);
}

export const legalServices = [
  { id: "legal-1", title: "Asesoría y consultoría jurídica", description: "Orientación sobre asuntos legales y valoración de alternativas de actuación." },
  { id: "legal-2", title: "Contratos y convenios", description: "Orientación y elaboración de instrumentos jurídicos conforme a las necesidades del asunto." },
  { id: "legal-3", title: "Accidentes y recuperación de vehículos", description: "Atención jurídica relacionada con hechos de tránsito y gestiones de recuperación vehicular." },
  { id: "legal-4", title: "Procedimientos y trámites", description: "Orientación y gestiones ante las autoridades e instituciones que correspondan al asunto, incluidas consultas en materia de consumo y asuntos laborales, según competencia y disponibilidad." },
] as const;
