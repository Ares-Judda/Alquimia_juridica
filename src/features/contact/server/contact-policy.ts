/** Configuración pura: permite probar el cierre seguro sin leer el entorno real. */
export type ContactEnvironment = Readonly<Record<string, string | undefined>>;

function safeNotice(value: string): string {
  if (/^\/(?!\/)[^\\\s\u0000-\u001f\u007f]*$/.test(value)) return value;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : "";
  } catch { return ""; }
}

function safeOrigin(value: string, development: boolean): string {
  try {
    const url = new URL(value);
    const local = development && url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname);
    return url.origin === value && (url.protocol === "https:" || local) ? value : "";
  } catch { return ""; }
}

const emailPattern = /^[^\s@<>\r\n]+@[^\s@<>\r\n]+\.[^\s@<>\r\n]+$/;

export function resolveContactConfig(environment: ContactEnvironment) {
  const read = (key: string) => environment[key]?.trim() || "";
  const development = environment.NODE_ENV === "development";
  const mock = development && read("CONTACT_DEV_MOCK") === "true";
  const origin = safeOrigin(read("CONTACT_SITE_ORIGIN"), development) || (mock ? "http://localhost:3000" : "");
  const apiKey = read("RESEND_API_KEY");
  const from = read("CONTACT_FROM_EMAIL");
  const to = read("CONTACT_TO_EMAIL");
  const siteKey = read("CONTACT_TURNSTILE_SITE_KEY");
  const secret = read("CONTACT_TURNSTILE_SECRET_KEY");
  const privacyUrl = safeNotice(read("CONTACT_PRIVACY_URL"));
  const phone = read("CONTACT_WHATSAPP_NUMBER");
  // El modo de desarrollo y los previews nunca pueden enviar correos reales.
  const production = environment.NODE_ENV === "production" &&
    !["preview", "development"].includes(environment.VERCEL_ENV ?? "");
  const live = production && read("CONTACT_DEV_MOCK") !== "true" && apiKey &&
    emailPattern.test(from) && emailPattern.test(to) && siteKey && secret && privacyUrl;
  const enabled = Boolean(origin && (mock || live));
  return {
    mock, origin, apiKey, from, to, siteKey, secret, privacyUrl, enabled,
    whatsapp: production && /^[1-9]\d{7,14}$/.test(phone)
      ? `https://wa.me/${phone}?text=${encodeURIComponent("Hola, quisiera información sobre los servicios de Alquimia Jurídica.")}` : ""
  };
}

export type ContactConfig = ReturnType<typeof resolveContactConfig>;
