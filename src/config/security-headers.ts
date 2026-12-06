// Encabezados base compatibles con la generación estática y el widget Turnstile.
// CSP y HSTS se configurarán tras verificar el dominio y el entorno de producción.
export function getSecurityHeaders() {
  return [
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  ];
}
