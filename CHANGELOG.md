# Changelog — IAFCJ App

Registro de cambios del proyecto. El formato más reciente aparece primero.

---

## 2026-04-05 — Refactor: simplificación y limpieza de código

### Componentes

- **Nuevo: `LegalPageLayout.tsx`** — componente compartido que extrae el boilerplate idéntico de las páginas legales (contenedor, padding, botón "Volver al inicio"). Elimina ~25 líneas duplicadas.
- **`PrivacyPolicy.tsx`** — migrado a `LegalPageLayout`; eliminados imports no usados (`ArrowLeft`, prop `onBack`).
- **`TermsOfService.tsx`** — migrado a `LegalPageLayout`; eliminados imports no usados (`ArrowLeft`).

### Páginas

- **`ContactPage.tsx`** — corregido enlace obsoleto `/acerca-de` → `/nosotros` (consistencia con el resto del sitio).
- **`Home.tsx`** — comentario en el array `tools` reescrito para expresar solo el *por qué* (cumplimiento Google Ads), no el *qué*.

### Contenido / Assets

- **`/posts/*.md`** — eliminados 15 archivos Markdown duplicados. La fuente de verdad para el contenido del blog es `/public/posts/`; `/posts/` conserva únicamente `posts.json` (importado en tiempo de compilación).

---

## 2026-02-07 — SEO y contenido: términos, rutas y blog

### Rutas

- Agregada ruta `/nosotros` como URL canónica de la página Acerca de (`AboutPage`).
- Agregada ruta `/terminos` para la nueva página de Términos de Servicio.
- Header actualizado: enlace "Nosotros" apunta a `/nosotros`.
- Footer actualizado: enlace "Acerca de" → "Nosotros" + nuevo enlace "Términos".

### Componentes / Páginas

- **Nuevo: `TermsOfService.tsx`** — página de Términos de Servicio con 8 secciones (aceptación, descripción, propiedad intelectual, uso aceptable, limitaciones, modificaciones, legislación, contacto).
- **`AboutPage.tsx`** — nueva sección "¿Quiénes Somos?", párrafo aclaratorio en Misión, actualizado canonical a `/nosotros`, email de contacto visible.
- **`ContactPage.tsx`** — email `contacto@iafcj.app` ahora visible; texto simplificado.
- **`Home.tsx`** — eliminadas herramientas "Próximamente" del grid; agregado botón CTA directo al Himnario Digital; URL del himnario corregida a `https://`.

### Blog — nuevos posts

- `novedades-iafcj-app-2026` — Novedades en IAFCJ App: Lo que viene este año
- `como-usar-himnario-paso-a-paso` — Cómo usar el Himnario Digital: Guía paso a paso
- `tecnologia-adoracion-2026` — Tecnología y adoración en 2026: Tendencias para la iglesia digital

---

## 2026-02-04 — SEO técnico

- `index.html` — ajustes de meta tags.
- `sitemap.xml` — ampliado con nuevas rutas.
- `vercel.json` — reglas de reescritura/redirección añadidas.
- `useSEO.ts` — mejoras al hook (canonical, og:url).
- Eliminado `public/privacidad/index.html` (reemplazado por la ruta React `/privacidad`).

---

## 2026-01-18 — Contenido: nuevos posts y expansión de Home

### Blog — nuevos posts

- `como-planificar-servicio-alabanza` — Cómo planificar un servicio de alabanza
- `mejores-practicas-iglesia-digital` — Mejores prácticas para la iglesia digital
- `tecnologia-ministro-iglesia` — Tecnología para el ministro de la iglesia

### Páginas

- **`Home.tsx`** — contenido expandido para cumplir requisitos de AdSense.

---

## 2025 — Historial anterior (resumen)

| Fecha aprox. | Descripción |
| :----------- | :---------- |
| dic 2025 | Integración Google Analytics |
| dic 2025 | Open Graph y Twitter meta tags |
| nov 2025 | Página de Política de Privacidad |
| nov 2025 | Sitemap y robots.txt |
| oct 2025 | Migración a React + Vite (desde HTML estático) |
| oct 2025 | Integración Google AdSense (ads.txt, meta tag verificación) |
