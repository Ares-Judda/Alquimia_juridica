# Alquimia Jurídica — Fase 05

Actualización incremental sobre las fases 01–04. Sin dependencias adicionales.

## Instalación
Detener el servidor, verificar la rama feature/training-and-events y copiar la carpeta src sobre la del proyecto. Revisar las diferencias si se han hecho modificaciones locales a navigation.ts, footer.tsx o home-sections.tsx. No reemplazar configuraciones ni archivos ajenos al ZIP.

## Rutas
- /capacitacion — catálogo con búsqueda, filtros por estado y modalidades históricas de formación.
- /capacitacion/curso-dactiloscopia-2009 — ficha del programa histórico.
- /capacitacion/no-existe — 404.
- / — nuevo bloque de acceso a capacitación.

## Contenido
Editar src/content/training.ts para incorporar convocatorias verificadas. No hay convocatorias vigentes confirmadas. La ficha de 2009 se basa en https://serviciosjuridicopericiales.es.tl/EVENTOS.htm; las modalidades se basan en https://serviciosjuridicopericiales.es.tl/B-I-E-N-V-E-N-I-D-O-S.htm. No se migran antiguos precios, cuentas bancarias ni datos de inscripción. No se afirma que el evento se realizó: se conserva el programa publicado. La solicitud de información conduce al contacto existente, todavía provisional. Antes de publicar, actualizar los canales oficiales.

## Validar
npm run dev
npx tsc --noEmit
npx eslint .
npm run build

Probar búsqueda con/sin acentos, filtros, estado vacío, ficha, ruta inexistente, navegación móvil y enlaces del inicio. El paquete no incluye ni configura inscripciones, pagos o gestión administrativa.

## Git
Tras comprobar localmente: git add src; git diff --cached --stat; git commit -m "feat: incorporar centro de capacitación y archivo de eventos"; git push -u origin feature/training-and-events. Abrir PR hacia develop.
