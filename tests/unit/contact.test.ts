import { describe, expect, it } from "vitest";
import { contactSchema } from "../../src/features/contact/lib/contact-schema";
import { getSpecialties, isContactArea, isValidSpecialty } from "../../src/features/contact/lib/contact-options";

const valid = {
  name: "Persona de Prueba", email: "prueba@example.com", phone: "",
  area: "forensic", specialty: "grafoscopia", message: "Solicito información de prueba.",
  consent: true, website: "", token: "",
};

describe("Esquema de contacto", () => {
  it("acepta una solicitud válida y recorta espacios", () => {
    expect(contactSchema.parse({ ...valid, name: "  María José  " }).name).toBe("María José");
  });
  it("acepta teléfono opcional y número internacional", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
    expect(contactSchema.safeParse({ ...valid, phone: "+52 222 123 4567" }).success).toBe(true);
  });
  it.each([
    { name: "123" }, { name: "--" }, { name: "A" }, { name: "A".repeat(101) },
    { email: "incorrecto" }, { phone: "123" }, { phone: "abc1234567890" },
    { area: "unknown" }, { specialty: "no-existe" }, { area: "legal" },
    { message: "Corto" }, { message: "x".repeat(601) }, { consent: false },
    { website: "spam" }, { token: "x".repeat(2049) }, { extra: "dato inesperado" },
  ])("rechaza datos inválidos: %j", (changes) => {
    expect(contactSchema.safeParse({ ...valid, ...changes }).success).toBe(false);
  });
  it("admite los límites de longitud del mensaje", () => {
    for (const length of [10, 600]) expect(contactSchema.safeParse({ ...valid, message: "a".repeat(length) }).success).toBe(true);
  });
});

describe("Áreas y especialidades", () => {
  it("reconoce las cuatro áreas válidas", () => {
    for (const area of ["general", "legal", "forensic", "training"]) expect(isContactArea(area)).toBe(true);
    for (const invalid of ["", "FORENSIC", null, [], 1]) expect(isContactArea(invalid)).toBe(false);
  });
  it("mantiene la relación entre área y especialidad", () => {
    expect(isValidSpecialty("forensic", "grafoscopia")).toBe(true);
    expect(isValidSpecialty("legal", "grafoscopia")).toBe(false);
    expect(isValidSpecialty("training", "grafoscopia")).toBe(false);
    expect(isValidSpecialty("general", "")).toBe(true);
    expect(getSpecialties("legal").length).toBeGreaterThan(0);
    expect(getSpecialties("training")).toEqual([]);
  });
});
