# Corrección de navegación instantánea — Next.js 16.5

Copiar `src/` a la raíz del proyecto. Se actualizan las tres fichas dinámicas y se agrega un fallback institucional compartido. No se modifica el navbar, Cache Components, SEO, datos ni dependencias. Se conservan `generateStaticParams`, `generateMetadata`, `notFound()` y las fichas de la integración IUSFORENCIS. Se usan imports relativos para evitar diferencias de alias.

Detener el servidor, ejecutar `Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue` en PowerShell, luego `npm run dev`. Probar navegación desde el navbar y los catálogos hacia valuaciones, grafoscopía, el curso de dactiloscopía y el decálogo; comprobar recarga directa y URL inexistente. Ejecutar `npm run validate` con el servidor detenido. Una respuesta 404 transmitida mediante streaming puede tener HTTP 200 con UI de no encontrado; comprobar también los metadatos noindex en rutas inexistentes.

Verificación local del parche: sintaxis TSX, preservación del contenido y resolución de imports relativos sobre la copia acumulada. No se ejecutó Next.js ni Playwright en el entorno de creación.
