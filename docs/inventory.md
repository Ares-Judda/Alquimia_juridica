# Inventario completo de archivos

Archivos de proyecto originales: 133. Archivos finales: 141 (incluidos este inventario y su CSV).

El inventario compara SHA-256 del contenido original y final. Las carpetas regenerables y `.git` se excluyen de la comparación de fuentes. Los archivos movidos aparecen una sola vez.

| Estado | Cantidad |
|---|---:|
| Consolidado | 2 |
| Eliminado | 9 |
| Modificado | 68 |
| Movido sin cambios | 16 |
| Movido y modificado | 2 |
| Nuevo | 19 |
| Sin cambios | 36 |

## Exclusiones del ZIP (no eliminar Git ni secretos)

| Ruta | Archivos originales excluidos | Motivo |
|---|---:|---|
| `.git` | 451 | Conservar historial Git local; no se entrega una nueva historia. |
| `.next` | 1,239 | Caché y compilación de Next. |
| `next-env.d.ts` | 1 | Generado por Next. |
| `node_modules` | 29,162 | Recrear con npm ci. |
| `playwright-report` | 1 | Reporte generado. |
| `test-results` | 1 | Resultados generados. |
| `tsconfig.tsbuildinfo` | 1 | Caché incremental de TypeScript. |

No se encontró `.env.local` en el ZIP original. Si existe en tu computadora, consérvalo. No eliminar `.git` ni archivos privados por el hecho de no aparecer en el entregable.

## Eliminaciones y consolidaciones

- `contact.env.example` — Plantilla consolidada en `.env.example`.
- `docs/quality/next-config.example.txt` — Archivo obsoleto de configuración; documentación vigente en README y docs.
- `public/file.svg` — Recurso gráfico sin referencias en las fuentes vigentes.
- `public/globe.svg` — Recurso gráfico sin referencias en las fuentes vigentes.
- `public/images/hero/legal-forensic.webp` — Recurso gráfico sin referencias en las fuentes vigentes.
- `public/logos/crest.webp` — Recurso gráfico sin referencias en las fuentes vigentes.
- `public/next.svg` — Recurso gráfico sin referencias en las fuentes vigentes.
- `public/vercel.svg` — Recurso gráfico sin referencias en las fuentes vigentes.
- `public/window.svg` — Recurso gráfico sin referencias en las fuentes vigentes.
- `seo.env.example` — Plantilla consolidada en `.env.example`.
- `src/config/navigation.ts` — Navegación anterior sin imports; reemplazada por navigation-content.ts.

## Movido sin cambios

- `README-EDITORIAL-09-5.md` → `docs/history/README-EDITORIAL-09-5.md`
- `README-EDITORIAL-09-6.md` → `docs/history/README-EDITORIAL-09-6.md`
- `README-EXPERIENCIA-VISUAL.md` → `docs/history/README-EXPERIENCIA-VISUAL.md`
- `README-FASE-01.md` → `docs/history/README-FASE-01.md`
- `README-FASE-02.md` → `docs/history/README-FASE-02.md`
- `README-FASE-03.md` → `docs/history/README-FASE-03.md`
- `README-FASE-04.md` → `docs/history/README-FASE-04.md`
- `README-FASE-05.md` → `docs/history/README-FASE-05.md`
- `README-FASE-06.md` → `docs/history/README-FASE-06.md`
- `README-FASE-07.md` → `docs/history/README-FASE-07.md`
- `README-FASE-08.md` → `docs/history/README-FASE-08.md`
- `README-FASE-09.md` → `docs/history/README-FASE-09.md`
- `README-FIX-INSTANT.md` → `docs/history/README-FIX-INSTANT.md`
- `README-INTEGRACION-IUSFORENCIS.md` → `docs/history/README-INTEGRACION-IUSFORENCIS.md`
- `README-PREMIUM-09-3.md` → `docs/history/README-PREMIUM-09-3.md`
- `README-THEME-MOTION-09-4.md` → `docs/history/README-THEME-MOTION-09-4.md`

## Movido y modificado

- `src/features/contact/lib/contact-config.ts` → `src/features/contact/server/contact-config.ts`
- `src/features/contact/lib/contact-delivery.ts` → `src/features/contact/server/contact-delivery.ts`

## Modificado

- `.github/workflows/quality.yml`
- `.gitignore`
- `AGENTS.md`
- `README.md`
- `docs/quality/acceptance.md`
- `eslint.config.mjs`
- `next.config.ts`
- `package-lock.json`
- `package.json`
- `scripts/check-seo.mjs`
- `src/app/api/contact/route.ts`
- `src/app/capacitacion/[slug]/page.tsx`
- `src/app/capacitacion/page.tsx`
- `src/app/contacto/page.tsx`
- `src/app/experience.css`
- `src/app/globals.css`
- `src/app/nosotros/equipo/page.tsx`
- `src/app/nosotros/page.tsx`
- `src/app/page.tsx`
- `src/app/peritajes/page.tsx`
- `src/app/publicaciones/[slug]/page.tsx`
- `src/app/publicaciones/page.tsx`
- `src/app/robots.ts`
- `src/app/route-state.module.css`
- `src/app/servicios/page.tsx`
- `src/app/sitemap.ts`
- `src/components/experience/site-experience.tsx`
- `src/components/layout/footer.module.css`
- `src/components/layout/footer.tsx`
- `src/components/layout/header.module.css`
- `src/components/layout/header.tsx`
- `src/components/layout/navigation-content.ts`
- `src/components/seo/structured-data.tsx`
- `src/config/seo.ts`
- `src/content/services.ts`
- `src/features/contact/components/contact-form.tsx`
- `src/features/contact/components/contact.module.css`
- `src/features/contact/components/turnstile-widget.tsx`
- `src/features/contact/lib/contact-options.ts`
- `src/features/home/components/audience-pathways.module.css`
- `src/features/home/components/experience-sections.tsx`
- `src/features/home/components/experience.module.css`
- `src/features/home/components/forensic-explorer.tsx`
- `src/features/home/components/hero-section.tsx`
- `src/features/home/components/home-motion.tsx`
- `src/features/home/components/home-sections.tsx`
- `src/features/institutional/components/institutional-sections.tsx`
- `src/features/institutional/components/institutional.module.css`
- `src/features/institutional/components/legacy-profile.module.css`
- `src/features/institutional/components/legacy-profile.tsx`
- `src/features/publications/components/publication-card.tsx`
- `src/features/publications/components/publication-catalog.tsx`
- `src/features/publications/components/publication-sections.tsx`
- `src/features/publications/components/publications.module.css`
- `src/features/publications/lib/publication-search.ts`
- `src/features/services/components/service-page-heading.tsx`
- `src/features/services/lib/forensic-search.ts`
- `src/features/training/components/training-catalog.tsx`
- `src/features/training/components/training-sections.tsx`
- `src/features/training/components/training.module.css`
- `src/lib/seo/metadata.ts`
- `src/lib/seo/routes.ts`
- `src/lib/seo/structured-data.ts`
- `tests/e2e/legacy-integration.spec.ts`
- `tests/e2e/premium-navigation.spec.ts`
- `tests/unit/legacy-integration.test.ts`
- `tsconfig.json`
- `vitest.config.ts`

## Sin cambios

- `playwright.config.ts`
- `public/images/hero/legal-forensic-cinematic.webp`
- `public/images/seo/institutional-logo.png`
- `public/images/seo/social-preview.jpg`
- `public/images/team/julietina-rivera.webp`
- `public/logos/crest-transparent.webp`
- `public/textures/forensic-owl.webp`
- `public/textures/paper-grain.webp`
- `src/app/apple-icon.png`
- `src/app/error.tsx`
- `src/app/favicon.ico`
- `src/app/layout.tsx`
- `src/app/not-found.tsx`
- `src/app/peritajes/[slug]/page.tsx`
- `src/components/experience/theme-store.ts`
- `src/components/experience/theme-toggle.tsx`
- `src/components/layout/detail-loading.tsx`
- `src/config/security-headers.ts`
- `src/content/institutional.ts`
- `src/content/legacy-profile.ts`
- `src/content/publications.ts`
- `src/content/training.ts`
- `src/features/contact/lib/contact-schema.ts`
- `src/features/home/components/audience-pathways.tsx`
- `src/features/services/components/forensic-catalog.tsx`
- `tests/accessibility/audit.spec.ts`
- `tests/accessibility/dark-theme.spec.ts`
- `tests/e2e/contact.spec.ts`
- `tests/e2e/editorial-design.spec.ts`
- `tests/e2e/editorial-shell.spec.ts`
- `tests/e2e/home-experience.spec.ts`
- `tests/e2e/navigation.spec.ts`
- `tests/e2e/theme-motion.spec.ts`
- `tests/unit/contact.test.ts`
- `tests/unit/publications.test.ts`
- `tests/unit/security-seo.test.ts`

## Nuevo

- `.editorconfig`
- `.env.example`
- `.gitattributes`
- `.github/dependabot.yml`
- `.nvmrc`
- `docs/architecture.md`
- `docs/history/README.md`
- `docs/inventory.csv`
- `docs/inventory.md`
- `docs/migration.md`
- `docs/operations.md`
- `docs/quality/refactor-validation.md`
- `docs/security.md`
- `src/features/contact/server/contact-handler.ts`
- `src/features/contact/server/contact-policy.ts`
- `src/features/training/lib/training-search.ts`
- `src/lib/search/normalize.ts`
- `tests/unit/contact-handler.test.ts`
- `tests/unit/search.test.ts`
