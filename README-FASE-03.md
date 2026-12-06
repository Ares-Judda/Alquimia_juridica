# Alquimia Jurídica — Fase 03

Actualización incremental sobre las fases 01 y 02. Copiar `src/` y `public/` a la raíz del proyecto existente y aceptar reemplazar los archivos coincidentes. No eliminar carpetas ni reemplazar `package.json`, `next.config.ts` o el lockfile.

## Requisitos

Dependencias de la fase 01: `gsap`, `@gsap/react`, `lucide-react`. Si faltan: `npm install gsap @gsap/react lucide-react`.

## Ejecución

```powershell
npm run dev
```

En otra terminal, validar `npx tsc --noEmit`, `npx eslint .` y, tras detener el servidor, `npm run build`.

## Cambios

- Hero con fondo WebP independiente, generado como ilustración, no fotografía del despacho. No tiene textos de interfaz incrustados.
- Escudo original recortado con máscara alfa manual; no es un rediseño ni una vectorización. El nombre sigue como texto HTML en el encabezado.
- Búho aportado por el usuario como marca de agua secundaria, grano de papel y detalles dorados.
- Animaciones de entrada, scroll reveal y parallax moderado con GSAP y CSS. El parallax solo se activa en escritorio con puntero preciso y sin preferencia de movimiento reducido. Limpieza de efectos al desmontar el componente.
- Las páginas y fichas de las fases previas permanecen sin cambios. El enlace Conocer servicios ahora dirige a `/servicios`.

## Validación

Se comprobó sintaxis de los TS/TSX de esta actualización mediante transpileModule de TypeScript y la integridad de los recursos WebP. No se ejecutó compilación completa ni pruebas de navegador contra las dependencias del proyecto local.

Probar el inicio y la navegación a `/servicios`, `/peritajes`, `/peritajes/grafoscopia`; verificar escritorio, tablet, móvil, navegación por teclado y movimiento reducido. Confirmar la composición del hero antes de publicar. Los contactos y servicios vigentes requieren validación del propietario.
