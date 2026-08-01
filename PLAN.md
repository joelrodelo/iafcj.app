---
proyecto: iafcj.app-main
estado: activo
url_publica: https://iafcj.app
publicado: true
fizzy_board: null
actualizado: 2026-08-01
---

# PLAN — church/iafcj.app-main

> Estado: activo · Última revisión: 2026-08-01
> App/landing de la IAFCJ con blog en Markdown. Publicado en https://iafcj.app (Vercel `iafcj.app`), público e indexable.

## Pendientes

### 🔴 Bloquea publicar

- [ ] **Contenido sin señales de autoría (E-E-A-T).** Los 18 posts están firmados
      por "Equipo IAFCJ App" — no hay persona real, ni bio, ni página de autor.
      Es de las primeras cosas que revisa un evaluador de AdSense al juzgar
      "quién está detrás de esto".
  - Evidencia: `posts/posts.json` → los 18 registros tienen
    `"author": "Equipo IAFCJ App"`. No existe ruta de autor en `App.tsx`.

- [ ] **Cero imágenes en todo el blog.** 18 artículos, ninguno con una sola
      imagen. Refuerza la lectura de "contenido generado en masa" que ya
      disparó el rechazo.
  - Evidencia: `grep -c '!\[' public/posts/*.md` → 0 en los 18 archivos.
    `public/` no contiene ningún `.png`/`.jpg`/`.webp`.

- [ ] **Blog dormido desde febrero.** Último post: 2026-02-14. Casi 6 meses sin
      publicar en un sitio que pide monetización.
  - Evidencia: `max(date)` sobre `posts/posts.json` = `2026-02-14`.
    Distribución: 12 posts en ene-2025, 6 en feb-2026, nada después.

- [ ] **`og:image` y el logo del schema apuntan a archivos que no existen.**
      Ambas URLs devuelven 200 pero con `content-type: text/html` — es el
      rewrite de `vercel.json` sirviendo el SPA. Structured data inválido y
      previews sociales rotos.
  - Evidencia: `curl -sI https://iafcj.app/og.png` y `/logo.png` →
    `content-type: text/html; charset=utf-8`. Referenciados en
    `index.html` (`<meta property="og:image">` y el JSON-LD `Organization`).

**Ventana**: la revisión de AdSense se puede pedir a partir del **2026-08-02**.
La violación de política ya está cerrada (ver changelog); lo que queda arriba es
contenido, y es lo único que mueve la aguja antes de mañana.

### 🟡 Calidad / deuda

- [ ] **`react-router-dom` con 2 advisories de severidad alta.** Incluye RCE por
      deserialización en el turbo-stream vendorizado y XSS almacenado vía header
      `Location` sin escapar en redirects prerenderizados — este último toca
      directamente el flujo de prerender del proyecto.
  - Evidencia: `npm audit --omit=dev` → `react-router` 6.0.0–8.2.0 y
    `react-router-dom` 7.0.0-pre.0–7.14.1, ambos `high`. Instalado: `^7.12.0`.
    Hay fix disponible.

- [ ] **`vite.config.ts` inyecta claves de un scaffold muerto.** Define
      `process.env.API_KEY` y `process.env.GEMINI_API_KEY` en el bundle. Residuo
      de Google AI Studio; ningún archivo del proyecto los lee.
  - Evidencia: `vite.config.ts:11-13`. `grep -r GEMINI_API_KEY` no devuelve
    ningún uso en `pages/`, `components/`, `utils/`.

- [ ] **El fallback de `getPostBySlug` puede prerenderizar una página vacía.** Si
      el `fetch` del `.md` falla, devuelve `# título + excerpt` como cuerpo. El
      prerender igual encuentra su `article h1`, da el snapshot por bueno y
      escribe una página de dos párrafos a `dist/`. Justo el tipo de página que
      cuenta como thin content.
  - Evidencia: `utils/blogLoader.ts:47-54`; el selector de espera está en
    `scripts/prerender.mjs` (`waitSelectorFor` → `'article h1'`).

- [ ] **Doble fuente de verdad en los posts.** Cada artículo declara title, date,
      excerpt y slug dos veces: en `posts/posts.json` y en el frontmatter del
      `.md`. Solo se lee el JSON; el frontmatter se descarta con un regex. Nada
      impide que se desincronicen.
  - Evidencia: `utils/blogLoader.ts:33-37` (`stripFrontmatter`) descarta el
    bloque sin parsearlo. Los 18 `.md` en `public/posts/` traen frontmatter.

- [ ] **Tres guías de blog contradictorias en la raíz.** `GUIA-BLOG.md`,
      `GUIA-BLOG-NUEVA.md` e `INSTALACION-BLOG.md` describen sistemas distintos.
      La de instalación manda a instalar `gray-matter`, que no es dependencia ni
      se usa.
  - Evidencia: `grep -l gray-matter *.md` → `INSTALACION-BLOG.md`.
    `package.json` no lo lista. El parseo real es el regex de `blogLoader.ts`.

- [ ] **Sin CI.** No hay `.github/`. El build incluye un prerender con Chromium
      headless que puede romperse en silencio; hoy solo se detecta al desplegar.
  - Evidencia: `ls -d .github` → no existe.

- [ ] **Tailwind desde CDN en producción.** `cdn.tailwindcss.com` compila en el
      navegador en cada visita. El propio Tailwind lo marca como solo para
      desarrollo.
  - Evidencia: `index.html:84`.

### 🟢 Ideas (no comprometidas)

- [ ] **Página de autor** (`/autor/<slug>`) con bio y foto, enlazada desde cada
      post. Cierra el pendiente de E-E-A-T de forma estructural en vez de solo
      cambiar el string del autor.
- [ ] **`llms.txt`** para describir el sitio a buscadores generativos.
- [ ] **Contenido que solo este sitio puede tener**: fotos de servicios,
      historia local de la congregación, entrevistas. Es lo único que Google
      llama "valor añadido" y lo que ningún ajuste técnico sustituye.

## Changelog

### 2026-08-01

- [x] **Eliminado el sitio estático duplicado y oculto de `index.html`.**
      2340 líneas con copias completas de home, nosotros, privacidad, índice de
      blog, 4 posts y 4 páginas "guía", más un nav duplicado — un parche
      anterior a `scripts/prerender.mjs` que quedó huérfano. Vivía en el shell
      base, así que las 24 rutas servían las 12 páginas duplicadas, y el
      prerender las horneaba ocultas (`style="display: none;"`) en cada URL.
      Contenido duplicado + texto oculto: la causa probable del rechazo de
      AdSense por "Low value content". `index.html` 141,774 B → 4,490 B.
      Verificado en producción: 0 elementos ocultos en las 24 rutas. — `0e57e83`
- [x] **`robots.txt` reducido a `Allow: /`.** Hacía `Allow:` de 4 rutas de guía
      que `vercel.json` redirige 301 a `/`. Los 301 se conservan a propósito:
      son la señal correcta para URLs ya indexadas. — `0e57e83`
- [x] **Corregido `hidden md:block` en la portada.** El
      `.hidden { display: none !important }` que existía para ocultar el sitio
      estático le ganaba a Tailwind, así que el salto de línea de `Home.tsx:48`
      nunca aparecía en md+. — `0e57e83`
- [x] **Bloqueados los scripts de terceros durante el prerender.** AdSense y
      Analytics corrían dentro del snapshot, horneando en el HTML estático un
      slot `<ins class="adsbygoogle">` e iframes de googleads, doubleclick y
      recaptcha que no están en el código. El slot quedaba servido dos veces.
      De paso, cada build ya no dispara 24 pageviews falsos a Analytics. —
      `364a5af`
