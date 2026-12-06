# Alquimia Jurídica — Fase 09.5: composición editorial

Actualización incremental para la fase 09.4, después de integrar IUSFORENCIS, la navegación premium y el hotfix de Suspense. No sustituye el proyecto completo.

## Cambios
- Inicio: Bento asimétrico de tres pilares (desde 900 px), explorador pericial en una superficie unificada, accesos para clientes y profesionales, metodología y cierre de contacto.
- Páginas internas: cabeceras editoriales con geometría SVG decorativa, tipografía y jerarquía revisadas. Motivo oculto en móvil y movimiento breve solo con puntero preciso y sin preferencia de movimiento reducido.
- Servicios: composición 7/5 y 5/7 para las cuatro áreas actuales; si cambia la cantidad, se conserva la cuadrícula normal.
- Peritajes: índice estable del catálogo de diez especialidades, iconos diferenciados y fichas de lectura horizontal en escritorio. La numeración no representa prioridad ni acreditaciones.
- Publicaciones: una apertura editorial de mayor tamaño cuando hay al menos tres resultados; recursos legislativos con separadores en lugar de cajas repetitivas.
- Nosotros y equipo: composición de valores abierta, panel del escudo con arco, retrato y acordeones refinados sin recortar el contenido curricular.
- Capacitación, contacto y errores: superficies y controles de radios amplios, menos bordes redundantes.
- Ambos temas reutilizan tokens de 09.4, sin nuevos colores de texto sobre superficies no verificadas. Se conserva el sistema de scroll y puntero, sin añadir dependencias o listeners globales.

## Integración
1. Crea una rama desde la versión que ya contiene 09.4.
2. Copia `src/` y `tests/` conservando la estructura. Revisa diferencias si modificaste archivos localmente.
3. Con el servidor detenido, ejecuta `npm run validate`.
4. Ejecuta `npx playwright test tests/e2e/editorial-design.spec.ts` y después `npm run test:e2e` y `npm run test:a11y`.
5. Inicia `npm run dev` y revisa visualmente en ambos temas. Comprueba especialmente tamaños 320, 390, 768, 1024 y 1440 px.

No se modifican el layout, navbar, footer, API, seguridad, archivos de datos, SEO, temas, dependencias ni rutas dinámicas. Se actualiza `experience.css` conservando las reglas originales de 09.4.

## Validación y límites
Se comprobó sintaxis de CSS mediante PostCSS y de TS/TSX mediante el compilador de TypeScript en modo de transpilación aislada. Se añadieron cuatro pruebas E2E, no ejecutadas aquí. El intento de abrir una maqueta estática derivada del código en Chromium no terminó; no hay validación visual ni compilación de Next.js confirmadas. Esta entrega se basa en los ZIP acumulados, no en la copia local de GitHub.

## Commit sugerido
`feat: modernizar composiciones editoriales y superficies interactivas del sitio`
