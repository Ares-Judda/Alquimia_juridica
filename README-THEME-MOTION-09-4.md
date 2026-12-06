# Alquimia Jurídica — Fase 09.4: Dual Theme & Global Motion

## Aplicación

Parche incremental basado en las fases 01–09, integración IUSFORENCIS, 09.2, 09.3 y hotfix de navegación instantánea. No contiene `package.json`, `.env`, `next.config.ts`, recursos gráficos ni dependencias. Copia `src/` y `tests/` sobre el proyecto; si hay cambios locales, revisa el diff antes. Se conservan `Suspense`, `generateMetadata`, `generateStaticParams`, las fichas, el formulario, el SEO, la configuración de seguridad, la imagen eager del Hero y el scroll suave de Next.js. El layout mantiene `data-scroll-behavior="smooth"`.

## Tema

- Modo claro: marfil, azul y dorado oscuro, con navbar claro y barra institucional azul.
- Modo oscuro: azul profundo, tarjetas azul pizarra, dorado claro y texto marfil. Los bloques cinematográficos y el footer mantienen el carácter de marca.
- Botón Sol/Luna visible en escritorio y móvil, desde todas las rutas. `aria-pressed` comunica el estado oscuro. La primera visita sigue la preferencia del sistema; el botón guarda la elección bajo `alquimia-theme` en localStorage. Cambio sincronizado entre pestañas y tolerancia a almacenamiento bloqueado.
- Un script estático de inicialización en el layout evita esperar a React para decidir el tema. `suppressHydrationWarning` se limita a `<html>` porque su atributo cambia antes de la hidratación. Si se añade una CSP estricta en producción, autorizar el hash del script (o usar la estrategia CSP aprobada); no habilitar unsafe-inline globalmente.
- Los colores se centralizan en `src/app/experience.css`. Los colores de marca `--navy`, `--ivory`, `--gold`, `--gold-light` se conservan y se introducen tokens de superficie, contraste, borde y feedback.

## Movimiento

- Un controlador persistente `SiteExperience` observa la aparición de elementos editoriales, tarjetas y detalles en todas las familias de rutas, incluyendo contenido dinámico. Usa IntersectionObserver, Web Animations API, MutationObserver y ResizeObserver; los listeners se limpian al desmontarse. No oculta contenido ni cambia el scroll nativo. GSAP conserva la entrada y el parallax del Hero; se evita repetir los efectos del Home.
- Luz radial que sigue la posición del puntero en tarjetas, indicadores y paneles seleccionados, no un cursor personalizado. Se calcula como máximo una vez por frame. Microinteracciones en botones, enlaces, iconos, campos, filtros y acordeones. Barra de progreso dorada global de lectura.
- Movimiento reducido: se cancela la animación de entrada, se suprime el brillo del puntero y se oculta el progreso. La navegación con teclado conserva foco visible; una entrada en curso se cancela si recibe foco. El tema funciona independientemente del movimiento.
- Navbar de escritorio desde 1200 px para alojar el control de tema, menú compacto por debajo; ajuste de ancho a 320 px. No se modifican los datos de navegación.

## Pruebas

Detener el servidor antes de `npm run validate` y Playwright. No se instalan dependencias adicionales; se presupone la fase 09 aplicada.

```powershell
npm run validate
npx playwright test tests/e2e/theme-motion.spec.ts
npx playwright test tests/accessibility/dark-theme.spec.ts
npm run dev
```

Si el navegador no está instalado: `npx playwright install chromium`. Las pruebas existentes de accesibilidad y navegación se mantienen. Revisar ambos temas en escritorio, móvil, formularios, paneles abiertos y fichas dinámicas. Revisar Lighthouse y rendimiento real en una compilación de producción.

## Alcance verificado

Se comprobó la sintaxis de 24 archivos TS/TSX y 10 CSS, 56 importaciones relativas y 18 escenarios simulados de la lógica de tema (preferencia inicial, almacenamiento bloqueado, persistencia lógica, sincronización y limpieza). Se realizó typecheck estricto aislado del store. No se dispone de la instalación de Next.js, Vitest y Playwright de tu proyecto: no se ha ejecutado el build, las nuevas pruebas E2E, auditorías axe ni revisión visual en navegador. No se garantiza conformidad WCAG o puntuación Lighthouse antes de las pruebas reales. La protección del formulario y los servicios externos no se modifican.
