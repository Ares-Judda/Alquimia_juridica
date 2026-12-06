# Alquimia Jurídica — Fase 09.3: navegación premium

Actualización incremental sobre las fases 01–09, integración IUSFORENCIS y fase 09.2. No reemplaza `globals.css`, `layout.tsx`, `hero-section.tsx`, las rutas ni la configuración. No instala dependencias.

## Cambios
- Cabecera sticky con franja institucional y cuatro mega menús (Servicios, Peritajes, Nosotros, Conocimiento). Desde 1100 px muestra navegación de escritorio. En pantallas menores utiliza acordeones con scroll independiente. El botón de consulta permanece visible en escritorio y al final del menú móvil.
- Las diez especialidades se obtienen del catálogo existente, conservando los avisos de disponibilidad. Los enlaces jurídicos preseleccionan el área y especialidad en contacto. La ruta activa se destaca. Los menús se abren por clic o teclado, cierran con Escape, clic exterior, salida de foco o navegación. Escape devuelve el foco al botón. No se impone navegación de tipo menú de aplicación.
- Footer editorial con identidad y accesos agrupados. No se incorporan datos de contacto, resultados ni credenciales no confirmados.
- Refinamiento del hero, tarjetas, explorador y metodología (introducción sticky en escritorio, movimiento reducido y efectos discretos). Se conservan las imágenes, la carga eager del hero y las animaciones existentes.

## Instalar
1. Confirma que el árbol de trabajo esté limpio y que se hayan integrado las actualizaciones anteriores. Crea `feature/premium-navigation` desde tu rama de integración actual.
2. Detén el servidor y copia `src/` y `tests/` a la raíz, revisando diferencias si editaste localmente los archivos afectados. Copia este README si deseas conservar la documentación.
3. `npm run validate` y `npx playwright test tests/e2e/premium-navigation.spec.ts`.
4. `npm run test:e2e` y `npm run test:a11y`.
5. `npm run dev`; revisa 320, 390, 768, 1024, 1100, 1366, 1440 y 1920 px, teclado, foco, scroll y selección de servicios. La nueva prueba cubre apertura/cierre, navegación, selección, overflow y axe del panel abierto. No se ha ejecutado Playwright en el entorno de generación.

No modificar el aviso de privacidad ni habilitar el envío real de consultas hasta disponer de la configuración aprobada.

Commit sugerido: `feat: rediseñar navegación premium y refinar experiencia institucional`.
