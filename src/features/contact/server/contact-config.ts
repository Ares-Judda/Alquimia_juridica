import "server-only";
import { resolveContactConfig } from "./contact-policy";

/** Mantiene credenciales y lectura de variables fuera del bundle del navegador. */
export function getContactConfig() {
  return resolveContactConfig(process.env);
}
