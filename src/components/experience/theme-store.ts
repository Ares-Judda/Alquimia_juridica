export type Theme = "light" | "dark";
export const THEME_KEY = "alquimia-theme";
const EVENT = "alquimia-theme-change";
const QUERY = "(prefers-color-scheme: dark)";

// Script estático, sin interpolación de datos del usuario. Se ejecuta antes de la hidratación.
export const themeBootstrap = `(()=>{const root=document.documentElement;let saved;try{saved=localStorage.getItem(${JSON.stringify(THEME_KEY)})}catch{}const manual=saved==='light'||saved==='dark';root.dataset.theme=manual?saved:matchMedia(${JSON.stringify(QUERY)}).matches?'dark':'light';root.dataset.themePreference=manual?'manual':'system'})()`;

export function getTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}
export function getServerTheme(): Theme { return "light"; }
export function subscribeTheme(callback: () => void) {
  window.addEventListener(EVENT, callback);
  return () => window.removeEventListener(EVENT, callback);
}
function applyTheme(theme: Theme, manual: boolean) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.dataset.themePreference = manual ? "manual" : "system";
  window.dispatchEvent(new Event(EVENT));
}
export function toggleTheme() {
  const theme = getTheme() === "dark" ? "light" : "dark";
  try { window.localStorage.setItem(THEME_KEY, theme); } catch { /* La sesión sigue funcionando sin almacenamiento. */ }
  applyTheme(theme, true);
}
export function connectTheme() {
  const media = window.matchMedia(QUERY);
  function onSystemChange() {
    if (document.documentElement.dataset.themePreference !== "manual") applyTheme(media.matches ? "dark" : "light", false);
  }
  function onStorage(event: StorageEvent) {
    if (event.key !== THEME_KEY && event.key !== null) return;
    const saved = event.newValue;
    if (saved === "light" || saved === "dark") applyTheme(saved, true);
    else applyTheme(media.matches ? "dark" : "light", false);
  }
  if (!document.documentElement.dataset.theme) onSystemChange();
  media.addEventListener("change", onSystemChange);
  window.addEventListener("storage", onStorage);
  return () => { media.removeEventListener("change", onSystemChange); window.removeEventListener("storage", onStorage); };
}
