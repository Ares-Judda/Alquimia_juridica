# Alquimia Jurídica — Fase 09: calidad y seguridad

Actualización incremental para fases 01–08, incluida la corrección V2 de SEO. No reemplaza `package.json`, `.gitignore`, `next.config.ts`, los archivos de contacto ni las correcciones de LCP y scroll. Copia todos los directorios, incluyendo `.github`.

## Instalación (PowerShell)

Detén cualquier servidor Next.js (las pruebas levantan otro en 127.0.0.1:3100 y no reutilizan servidores). Instala dependencias y navegador:

```powershell
npm install -D vitest@^4 @playwright/test@^1 @axe-core/playwright@^4
npx playwright install chromium
npm pkg set "scripts.test:unit=vitest run"
npm pkg set "scripts.test:e2e=playwright test tests/e2e"
npm pkg set "scripts.test:a11y=playwright test tests/accessibility"
npm pkg set "scripts.validate=npm run typecheck && npm run lint && npm run test:seo && npm run test:unit && npm run build"
```

Conserva los scripts previos (`typecheck`, `lint`, `test:seo`, `dev`, `build`). Añade a `.gitignore`, si no existen: `/playwright-report/`, `/test-results/`, `/playwright/.cache/`, `/coverage/`. Conserva `package-lock.json` y versiona las dependencias nuevas. No publiques `.env.local` ni los reportes que contengan información privada.

Integra `docs/quality/next-config.example.txt` en tu configuración actual: importa `getSecurityHeaders`, añade `poweredByHeader: false` y la función `headers`. Si ya existe `headers()`, combina las reglas; conserva `cacheComponents`, `turbopack.root` y cualquier otra configuración. No sustituir a ciegas. Sin esta integración fallará la prueba de encabezados.

## Ejecutar

```powershell
npm run validate
npm run test:e2e
npm run test:a11y
npm audit
npm audit --omit=dev
```

`validate` realiza pruebas unitarias y SEO además del build. Playwright usa exclusivamente un servidor de desarrollo temporal en puerto 3100, con modo mock y credenciales vacías. No hay envío de correo. No ejecutar build y Playwright simultáneamente. Para el informe de la última ejecución: `npx playwright show-report`. La auditoría axe puede detectar problemas reales; deben corregirse, no ocultarse. El informe de accesibilidad por sí solo no certifica WCAG.

GitHub Actions ejecuta las validaciones para PR hacia `main` o `develop` y push a ambas ramas, con Node 24 LTS, npm ci y Chromium. Incluye pruebas de accesibilidad como requisito de calidad. No requiere secretos de producción. La descarga de fuentes de `next/font` durante build requiere acceso a Google Fonts; si falla en CI revisar conectividad o migrar a fuentes locales en una fase separada. Recomendamos usar Node 24 LTS localmente también, sin cambiar tu entorno si ya funciona hasta comprobar compatibilidad.

Los cuatro encabezados de seguridad no sustituyen CSP, HSTS, validación de entradas, rate limiting distribuido ni controles de privacidad. No se incorporó CSP estricta para evitar romper scripts de Next.js y Turnstile sin una revisión específica. HSTS se debe activar en producción HTTPS cuando el dominio esté validado.

Consulta `docs/quality/acceptance.md` para las comprobaciones manuales y criterios de salida. Esta actualización no modifica el diseño ni despliega automáticamente.
