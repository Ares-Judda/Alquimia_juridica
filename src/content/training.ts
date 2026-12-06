export const trainingFormats = {
  course: "Curso",
  workshop: "Taller",
  diploma: "Diplomado",
  conference: "Conferencia",
  seminar: "Seminario",
  congress: "Congreso",
  symposium: "Simposio",
} as const;

export type TrainingFormat = keyof typeof trainingFormats;
export type TrainingStatus = "upcoming" | "archive";

export interface TrainingEvent {
  readonly slug: string;
  readonly title: string;
  readonly format: TrainingFormat;
  readonly status: TrainingStatus;
  readonly description: string;
  readonly dateLabel: string;
  readonly duration?: string;
  readonly topics: readonly string[];
  readonly sourceUrl?: string;
}

// Las convocatorias vigentes se incorporan únicamente después de su confirmación.
export const trainingEvents: readonly TrainingEvent[] = [
  {
    slug: "curso-dactiloscopia-2009",
    title: "Curso teórico-práctico de dactiloscopía",
    format: "course",
    status: "archive",
    description: "Programa histórico de formación en identificación dactilar y actividad pericial.",
    dateLabel: "Febrero de 2009",
    duration: "20 horas",
    topics: [
      "Fundamentos de criminalística y fotografía forense.",
      "Marco jurídico de la actividad pericial y sistemas de identificación.",
      "Clasificación y estudio de registros dactilares.",
      "Documentación de indicios y presentación de dictámenes.",
      "Introducción a los sistemas automatizados de identificación.",
    ],
    sourceUrl: "https://serviciosjuridicopericiales.es.tl/EVENTOS.htm",
  },
];

export function findTrainingEvent(slug: string): TrainingEvent | undefined {
  return trainingEvents.find((event) => event.slug === slug);
}

export const trainingAreas = [
  { title: "Cursos y talleres", description: "Formación teórica y práctica en temas jurídicos y periciales." },
  { title: "Seminarios y diplomados", description: "Programas de educación continua y actualización especializada." },
  { title: "Conferencias, congresos y simposios", description: "Espacios de intercambio y difusión del conocimiento profesional." },
] as const;
