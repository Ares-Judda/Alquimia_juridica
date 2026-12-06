# Arquitectura de software

## Decisión principal

Monolito modular en Next.js App Router con TypeScript estricto y React. El sistema no necesita microservicios, una base de datos ni un contenedor de inyección de dependencias en su alcance actual: presenta contenido editorial tipado y un caso de uso de contacto. Los módulos se organizan por capacidad y pueden extraerse cuando exista una necesidad real.

```mermaid
flowchart TD
  U[Visitante] --> A[App Router / páginas]
  A --> F[Features / componentes]
  F --> C[Contenido tipado]
  F --> L[Utilidades de búsqueda]
  A --> S[SEO / metadatos]
  A --> G[Experiencia global / temas]
  U --> R[POST /api/contact]
  R --> H[Orquestador del contacto]
  H --> V[Esquema compartido y política de entorno]
  H --> P[Adaptadores de proveedores]
  P --> T[Cloudflare Turnstile]
  P --> E[Resend]
```

## Responsabilidades y límites

| Capa | Responsabilidad | Reglas |
|---|---|---|
| `app` | Composición de rutas, metadatos, límites Suspense, adaptador HTTP | Evitar duplicar reglas de negocio y no ejecutar efectos de navegador aquí. |
| `features/*/components` | Presentación e interacción específica | Server Components por defecto; `use client` solo donde se requiere estado, eventos o APIs de navegador. |
| `features/*/lib` | Transformaciones, búsqueda y validación pura | Sin llamadas a proveedores ni credenciales. |
| `features/contact/server` | Política, procesamiento y adaptadores del contacto | No importar desde componentes cliente; credenciales únicamente en servidor. |
| `content` | Datos editoriales, tipos, identificadores | Sin dependencias de UI; agregar elementos sin romper slugs existentes. |
| `components` | UI compartida, navegación, experiencia y SEO | Evitar acoplamiento a una página concreta; datos de navegación derivados del catálogo. |
| `lib` / `config` | Utilidades transversales y configuración | Funciones pequeñas, tipadas y reutilizables. |

### Contacto

`route.ts` delega en `handleContact`. Este recibe configuración y dos operaciones inyectables (`verify`, `deliver`), lo que permite probar la lógica sin red. `resolveContactConfig` separa política pura de lectura de variables. `contact-schema.ts` se reutiliza en cliente y servidor. Los proveedores concretos importan `server-only`. El cliente recibe exclusivamente los datos públicos necesarios, no claves privadas. No hay almacenamiento propio de solicitudes.

### Catálogos y SEO

Los slugs de peritajes, cursos y publicaciones alimentan `generateStaticParams` y el sitemap. Los IDs jurídicos (`legal-1` a `legal-4`) son explícitos y estables para evitar que una reordenación cambie las solicitudes existentes. Los tres catálogos comparten normalización y coincidencia por términos; sus filtros de categoría son responsabilidad de cada módulo. No duplicar datos en el navbar. Las fichas dinámicas conservan Suspense y los metadatos dinámicos.

### Presentación y rendimiento

- `globals.css` conserva los estilos base; `experience.css` define superficies claro/oscuro y patrones de interacción globales. Los estilos específicos permanecen en CSS Modules. El orden de reglas importa: evitar reordenar cascadas sin una prueba visual.
- `SiteExperience` coordina observadores, efectos de puntero, progreso de lectura y limpieza de recursos. GSAP se reserva para el movimiento cinematográfico del Home. Motion/Framer Motion se retiró porque no había imports en `src` ni en pruebas.
- Imágenes WebP y `next/image`, tamaños responsive, prioridad de carga del Hero, contenido visible sin depender de animaciones, movimiento reducido, navegación y foco mediante teclado.
- Next/font descarga fuentes durante la compilación; el CI necesita acceso de red. No se incluyen archivos de fuentes en esta entrega.

## Convenciones de mantenimiento

Código e identificadores en inglés, contenido visible y documentación en español. Importación `@/` desde `src/`; relativos para módulos cercanos. No agregar `@/src/`. Identificadores estables para listas y rutas; evitar índices como identidad persistente. Documentar intención, límites, invariantes y decisiones, no comentar instrucciones obvias. TypeScript estricto, ESLint, archivo de bloqueo versionado y pruebas por cada cambio de comportamiento. No incorporar abstracciones, librerías o capas que no resuelvan un problema concreto.

### Agregar una especialidad

1. Añadir el registro y un slug único a `src/content/services.ts`; confirmar disponibilidad y alcance real.
2. Revisar icono en `forensic-catalog.tsx` (hay icono de respaldo); el menú, contacto y sitemap consumen los datos.
3. Agregar pruebas de búsqueda, contacto y navegación. Ejecutar `npm run validate:all` y revisar ambas paletas y tamaños de pantalla.

### Crecimiento futuro

Si se incorpora CMS, mantener una capa de acceso a contenido con las mismas estructuras y validación en el límite. Si se requiere persistencia de solicitudes, diseñar retención, autorización, trazabilidad y cifrado antes de almacenar datos personales. Si se incorpora administración, usar autenticación y autorización explícitas y no reutilizar el endpoint público para administrar datos. Evitar una migración a microservicios mientras no haya exigencias operativas medibles.
