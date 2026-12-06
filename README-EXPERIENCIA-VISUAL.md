# Alquimia Jurídica — Refinamiento de la experiencia visual (09.2)

Actualización incremental del inicio, basada en las fases 01–09 y la integración de IUSFORENCIS. Inspiración estructural: https://tecnomedia.com.mx/ (consulta de contenido público; no se pudo reproducir su movimiento en un navegador). No se copia código, recursos ni identidad de Tecnomedia.

## Cambios
- Hero cinematográfico existente, con mejor jerarquía y acceso a áreas de atención. Conserva loading="eager" y fetchPriority="high". Consulta lleva al formulario real.
- Indicadores derivados de los arreglos de contenido: áreas jurídicas, especialidades del catálogo y publicaciones. No representan casos ganados ni años de experiencia.
- Tres pilares editoriales: Derecho, Ciencia pericial y Conocimiento.
- Explorador por categoría, alimentado por el catálogo existente, con indicación de disponibilidad pendiente y enlaces a fichas.
- Metodología vertical de cuatro etapas y cierre de contacto.
- Conserva segmentación de visitantes, presentación institucional, capacitación y publicaciones. Mantiene las anclas inicio, servicios, metodología y contacto.
- Animaciones GSAP ya existentes, ampliadas de forma progresiva; contenido visible sin animación, parallax limitado a escritorio y preferencia de movimiento reducido respetada. CSS Modules sin cambiar globals.css.

## Instalación
1. Integrar y respaldar la fase 09.1. Trabajar en una rama nueva, por ejemplo `feature/home-experience`.
2. Copiar `src` y `tests` a la raíz del proyecto actual. Revisar diferencias de los tres componentes reemplazados si se editaron localmente.
3. Ejecutar `npm run validate`, `npm run test:e2e` y `npm run test:a11y`. Para probar solo esta actualización: `npx playwright test tests/e2e/home-experience.spec.ts`.
4. Ejecutar `npm run dev` y revisar el inicio a 390, 768, 1024 y 1440 px. Comprobar navegación mediante teclado y movimiento reducido. Medir LCP y CLS con Lighthouse usando la compilación de producción.

No requiere dependencias nuevas. No se modifica layout, SEO, API, contenido, configuraciones, estilos globales ni recursos gráficos. No altera las rutas existentes. No se añaden nuevas rutas. Los textos de presentación son propuestas editoriales.

## Alcance de validación
Comprobación de sintaxis mediante TypeScript transpileModule, resolución de importaciones relativas, análisis sintáctico CSS con PostCSS e integridad del archivo ZIP. No sustituye la compilación de Next.js, las pruebas E2E o la auditoría de accesibilidad. El repositorio local del usuario no está disponible y no se ejecutó el sitio en navegador.
