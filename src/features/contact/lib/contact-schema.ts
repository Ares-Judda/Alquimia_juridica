import { z } from "zod";
import { contactAreas, isValidSpecialty } from "./contact-options";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Escribe tu nombre.").max(100, "Máximo 100 caracteres.").regex(/^[\p{L}\p{M}\p{Zs}.'’\-]+$/u, "Utiliza letras y espacios para tu nombre.").refine((value) => /\p{L}/u.test(value), "Escribe un nombre válido."),
  email: z.string().trim().max(254).email("Introduce un correo válido."),
  phone: z.string().trim().max(25).refine((value) => value === "" || (/^\+?[\d ()-]+$/.test(value) && value.replace(/\D/g, "").length >= 10 && value.replace(/\D/g, "").length <= 15), "Introduce un teléfono de 10 a 15 dígitos."),
  area: z.enum(contactAreas),
  specialty: z.string().max(100),
  message: z.string().trim().min(10, "Describe brevemente qué información necesitas (al menos 10 caracteres).").max(600, "Máximo 600 caracteres."),
  consent: z.literal(true),
  website: z.string().max(0, "No se pudo validar la solicitud."),
  token: z.string().max(2048),
}).strict().superRefine((data, ctx) => {
  if (!isValidSpecialty(data.area, data.specialty)) ctx.addIssue({ code: "custom", path: ["specialty"], message: "Selecciona una especialidad válida." });
});
export type ContactInput = z.infer<typeof contactSchema>;
