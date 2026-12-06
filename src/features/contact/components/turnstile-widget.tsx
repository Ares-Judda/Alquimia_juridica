"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

type Turnstile = {
  render(container: HTMLElement, options: {
    sitekey: string; action: string; theme: "light" | "dark" | "auto"; size: "flexible" | "compact";
    callback: (token: string) => void;
    "expired-callback": () => void;
    "error-callback": () => void;
  }): string;
  remove(id: string): void;
};
function getWidget() { return (window as Window & { turnstile?: Turnstile }).turnstile; }
export function TurnstileWidget({ siteKey, onToken }: { siteKey: string; onToken: (token: string) => void }) {
  const container = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const api = getWidget();
    if (!ready || !container.current || !api) return;
    const id = api.render(container.current, {
      sitekey: siteKey, action: "contact", theme: "auto", size: window.innerWidth <= 480 ? "compact" : "flexible",
      callback: (token) => { setFailed(false); onToken(token); },
      "expired-callback": () => onToken(""),
      "error-callback": () => { onToken(""); setFailed(true); },
    });
    return () => api.remove(id);
  }, [ready, siteKey, onToken]);
  return <div>
    <Script id="contact-turnstile" src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={() => setReady(true)} onError={() => { setFailed(true); onToken(""); }} />
    <div ref={container} aria-label="Verificación de seguridad" />
    {!ready && !failed && <p role="status">Cargando verificación de seguridad…</p>}
    {failed && <p role="alert">No se pudo completar la verificación. Recarga la página si el problema persiste.</p>}
  </div>;
}
