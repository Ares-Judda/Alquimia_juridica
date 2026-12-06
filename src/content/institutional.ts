export const institutional = {
  name: "Alquimia Jurídica",
  subtitle: "Abogados y Peritos",
  positioning: "El derecho y el conocimiento pericial, en una misma estrategia.",
  introduction: "Integramos la orientación jurídica con el análisis técnico de los elementos relevantes de cada asunto, para comprender sus particularidades y definir alternativas de actuación.",
  purpose: "Brindar orientación jurídica y pericial con claridad, responsabilidad y atención a las necesidades de cada caso.",
  vision: "Fortalecer una práctica interdisciplinaria que acerque el conocimiento jurídico y técnico a quienes necesitan orientación profesional.",
  legacySite: "https://serviciosjuridicopericiales.es.tl/",
  values: [
    { title: "Ética profesional", description: "Actuar con responsabilidad y respeto a las obligaciones de cada disciplina." },
    { title: "Rigor técnico", description: "Fundamentar el análisis en información pertinente y métodos apropiados." },
    { title: "Confidencialidad", description: "Tratar la información de cada consulta con discreción y cuidado." },
    { title: "Claridad", description: "Comunicar el alcance, las alternativas y las limitaciones de cada servicio." },
  ],
} as const;

export type ProfessionalArea = "legal" | "forensic";

export interface Professional {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly area: ProfessionalArea;
  readonly biography: string;
  readonly specialties: readonly string[];
  readonly credentials?: readonly string[];
  readonly portrait?: string;
}

// Incorporar exclusivamente perfiles autorizados y credenciales verificadas.
// Las fotografías deben contar con autorización y estar en public/images/team/.
export const professionals: readonly Professional[] = [];
