import "server-only";

function read(key: string) { return process.env[key]?.trim() || ""; }
function safeNotice(value: string) {
  if (/^\/(?!\/)[^\\\s]*$/.test(value)) return value;
  try { const url = new URL(value); return url.protocol === "https:" && !url.username && !url.password ? url.href : ""; } catch { return ""; }
}
function safeOrigin(value: string) {
  try { const url = new URL(value); return url.origin === value && (url.protocol === "https:" || (process.env.NODE_ENV === "development" && url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname))) ? value : ""; } catch { return ""; }
}
const emailPattern = /^[^\s@<>\r\n]+@[^\s@<>\r\n]+\.[^\s@<>\r\n]+$/;
export function getContactConfig() {
  const mock = process.env.NODE_ENV === "development" && read("CONTACT_DEV_MOCK") === "true";
  const origin = safeOrigin(read("CONTACT_SITE_ORIGIN")) || (mock ? "http://localhost:3000" : "");
  const apiKey = read("RESEND_API_KEY");
  const from = read("CONTACT_FROM_EMAIL");
  const to = read("CONTACT_TO_EMAIL");
  const siteKey = read("CONTACT_TURNSTILE_SITE_KEY");
  const secret = read("CONTACT_TURNSTILE_SECRET_KEY");
  const privacyUrl = safeNotice(read("CONTACT_PRIVACY_URL"));
  const phone = read("CONTACT_WHATSAPP_NUMBER");
  const enabled = Boolean(origin && (mock || (apiKey && emailPattern.test(from) && emailPattern.test(to) && siteKey && secret && privacyUrl)));
  return { mock, origin, apiKey, from, to, siteKey, secret, privacyUrl, enabled, whatsapp: /^[1-9]\d{7,14}$/.test(phone) ? `https://wa.me/${phone}?text=${encodeURIComponent("Hola, quisiera información sobre los servicios de Alquimia Jurídica.")}` : "" };
}
