# Criterios de calidad y salida de la fase 09

| ID | Escenario | Criterio |
|---|---|---|
| QA-01 | Tipos y lint | Sin errores. |
| QA-02 | Pruebas unitarias y SEO | Todas las aserciones pasan. |
| QA-03 | Compilación | Build de producción completo. |
| QA-04 | Navegación y búsqueda | Rutas y filtros operativos; estado vacío y 404. |
| QA-05 | Contacto | Simulación exitosa; rechazo de origen, datos, tamaño y formato inválidos. |
| QA-06 | Accesibilidad | Auditoría axe sin infracciones y revisión manual con teclado, zoom 200%, lector de pantalla, contraste y movimiento reducido. No equivale a certificación WCAG. |
| QA-07 | Rendimiento | Medir Lighthouse en build de producción (móvil y escritorio, varias corridas); metas orientativas LCP ≤ 2.5 s, INP ≤ 200 ms en campo, CLS ≤ 0.1. |
| QA-08 | Dependencias | Ejecutar npm audit y revisar hallazgos; no usar npm audit fix --force sin revisión. |
| QA-09 | Seguridad | Encabezados HTTP verificados, ausencia de credenciales en Git, control antispam real y aviso de privacidad aprobado antes de habilitar el contacto. |
| QA-10 | Despliegue | CI verde, aprobación de contenido, dominio HTTPS, pruebas de correo controladas y plan de reversión. |

Pendiente: CSP en modo Report-Only antes de aplicar una política restrictiva (considerar Next.js, GSAP y Turnstile); HSTS y limitación distribuida de solicitudes en hosting/CDN una vez definido el dominio; pruebas reales de correo y verificación antispam, revisión manual de accesibilidad, mediciones de rendimiento y validación de enlaces externos. Esta fase no configura despliegue automático ni asegura cumplimiento legal.
