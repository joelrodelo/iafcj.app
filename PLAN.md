---
proyecto: iafcj.app-main
estado: activo
url_publica: https://iafcj.app
publicado: true
fizzy_board: null
actualizado: 2026-09-04
---

# PLAN — church/iafcj.app-main

> Estado: activo · Última revisión: 2026-09-04
> App/landing de la IAFCJ con blog en Markdown. Publicado en https://iafcj.app (Vercel `iafcj.app`), público e indexable.

## Pendientes

### 🔴 Bloquea publicar

- [ ] **Contenido sin señales de autoría (E-E-A-T).** Los 18 posts están firmados
      por "Equipo IAFCJ App" — no hay persona real, ni bio, ni página de autor.
      Es de las primeras cosas que revisa un evaluador de AdSense al juzgar
      "quién está detrás de esto".
  - Evidencia: `posts/posts.json` → los 18 registros tienen
    `"author": "Equipo IAFCJ App"`. No existe ruta de autor en `App.tsx`.
  - Joel: decir quién firma (nombre, bio corta y foto). Con eso se hace la página de autor.

- [ ] **Cero imágenes en todo el blog.** 18 artículos, ninguno con una sola
      imagen. Refuerza la lectura de "contenido generado en masa" que ya
      disparó el rechazo.
  - Evidencia: `grep -c '!\[' public/posts/*.md` → 0 en los 18 archivos.
    `public/` no contiene ningún `.png`/`.jpg`/`.webp`.
  - 2026-12-11 (rama `claude/taller`, sin push): 4 capturas reales del himnario en la guía paso a paso. Los otros 17 siguen sin imagen.
  - **Hallazgo:** varios artículos describen funciones que el himnario no tiene (verificado en el código de `church/himnario`): acordes, búsqueda por número o autor, favoritos, modo oscuro, modo sin conexión, tamaño de letra y sincronización. La guía paso a paso quedó corregida. 2026-12-12: Joel pidió borrar `guia-uso-himnario-digital`, `nuevas-funcionalidades-himnario`, `lanzamiento-himnario-digital` y `beneficios-himnario-digital`; borrados en `claude/taller` (`posts.json` y los `.md`; quedan 14 posts, sitemap con 20 URLs, `npm run build` y `npm test` verdes), **sin push**: sus URLs dan 404 hasta que `claude/taller` llegue a `main` y se despliegue. Joel: decir si se fusiona y se hace push.

- [ ] **Blog dormido desde febrero.** Último post: 2026-02-14. Casi 6 meses sin
      publicar en un sitio que pide monetización.
  - Evidencia: `max(date)` sobre `posts/posts.json` = `2026-02-14`.
    Distribución: 12 posts en ene-2025, 6 en feb-2026, nada después.
  - 2026-12-11: no se redactaron artículos con IA a propósito: reforzaría el motivo del rechazo. Joel: dar tema y material propio (servicios, historia local, entrevistas) y se les da forma.

**Revisado el 2026-08-18 y confirmado que sigue igual**: `posts/posts.json`
sin cambios desde febrero, 0 imágenes en los 18 `.md`, sin ruta de autor.

**Los tres son contenido, y ninguno se puede cerrar sin Joel.** Vale decirlo
explícito para que no vuelvan a aparecer como "trabajo técnico pendiente":

1. **Autoría**: hace falta una persona real — nombre, bio, foto — y quién la
   firma es decisión de la iglesia. Inventar un autor plausible para pasar la
   revisión de AdSense sería exactamente lo que esa revisión busca detectar.
   Lo técnico (ruta `/autor/<slug>`, `author` por post, schema `Person`) es
   media tarde de trabajo, y arranca en cuanto haya un nombre.
2. **Imágenes**: 18 artículos sin una sola. Necesita fotos reales de la
   congregación o una decisión de qué usar; el trabajo técnico es el después.
3. **Blog dormido**: seis meses sin publicar. Es escribir, no programar.

**Ventana**: la revisión de AdSense se puede pedir a partir del **2026-08-02**.
La violación de política ya está cerrada (ver changelog); lo que queda arriba es
contenido, y es lo único que mueve la aguja antes de mañana.

### 🟢 Ideas (no comprometidas)

- [ ] **Página de autor** (`/autor/<slug>`) con bio y foto, enlazada desde cada
      post. Cierra el pendiente de E-E-A-T de forma estructural en vez de solo
      cambiar el string del autor.
- [ ] **`llms.txt`** para describir el sitio a buscadores generativos.
- [ ] **Contenido que solo este sitio puede tener**: fotos de servicios,
      historia local de la congregación, entrevistas. Es lo único que Google
      llama "valor añadido" y lo que ningún ajuste técnico sustituye.

### 🟡 Calidad / deuda

- [x] **Deps: falta red de seguridad.** Sin tests, el sweep de `scripts/deps.md` es a ciegas. Agregar un smoke test (build + ruta crítica) antes de actualizar paquetería.
  - Hecho 2026-11-08: `build.test.mjs` (`node:test`, sin deps nuevas) corre el build completo y hace assert sobre `dist/` (título de home, h1 de un post, sitemap). Correr con `npm test` (o `node --test build.test.mjs`); tarda ~50 s y necesita Chrome local. Comprobado: 4/4 verdes.


## Changelog

### Cerrado antes del 2026-09-04, fecha sin registrar

> Bajados de «Pendientes» el 2026-09-04 por `/rodelo-plan`. Estaban
> marcados `- [x]` pero seguían arriba, contra la regla de la casa.
> La fecha real de cada uno no quedó registrada en su momento.

- [x] **`og:image` y el logo del schema apuntan a archivos que no existen** —
      resuelto, ver changelog 2026-08-02.

- [x] **`react-router-dom` con 2 advisories de severidad alta** — resuelto, ver
      changelog 2026-08-02.

- [x] **`vite.config.ts` inyecta claves de un scaffold muerto** — resuelto, ver
      changelog 2026-08-02.

- [x] **El fallback de `getPostBySlug` puede prerenderizar una página vacía** —
      resuelto, ver changelog 2026-08-02.

- [x] **Doble fuente de verdad en los posts** — resuelto, ver changelog
      2026-08-02.

- [x] **Tres guías de blog contradictorias en la raíz** — resuelto, ver
      changelog 2026-08-02.

- [x] **Sin CI** — resuelto, ver changelog 2026-08-02.

- [x] **Tailwind desde CDN en producción** — resuelto, ver changelog 2026-08-02.

### 2026-08-02 — 6 pendientes técnicos, ninguno de contenido

- [x] **`react-router-dom` con advisories de severidad alta.** Bump a `^7.18.2`
  (dentro del rango semver ya declarado, no rompe la API). Cerró 8 de 9
  advisories: el turbo-stream RCE y el XSS de redirects prerenderizados que
  originaron esta tarjeta. Queda 1 advisory alto (`GHSA-qwww-vcr4-c8h2`, "RSC
  Mode CSRF Bypass") que exige React Router 8 — **no se forzó**: el proyecto
  usa `<BrowserRouter>` de SPA plano (`index.tsx:4,15`), sin modo RSC ni
  `react-router.config.ts`, así que la vulnerabilidad no aplica a como corre
  este código. Build + prerender de las 24 rutas verificado tras el bump.
- [x] **`og:image` y el logo del schema apuntaban a archivos que no existen** —
  ya estaba resuelto desde el 2026-08-01 (`9de59b4`, antes de esta sesión).
  Verificado con `curl -sI`: `content-type: image/png`, 200 en ambos.
- [x] **`vite.config.ts` inyectaba claves de un scaffold muerto** — mismo commit
  `9de59b4`, ya no están. Verificado leyendo el archivo completo.
- [x] **Tailwind desde CDN en producción** — mismo commit `9de59b4`: Tailwind
  pasó a ser dependencia real (`^3.4.19`) compilada en el build. Verificado:
  cero referencias a `cdn.tailwindcss.com` en el repo.
- [x] **El fallback de `getPostBySlug` puede prerenderizar una página vacía.**
  `blogLoader.ts` ahora devuelve `null` si el `.md` no carga, en vez de rellenar
  con `# título + excerpt`. `BlogPostPage` ya mostraba "Post no encontrado"
  (sin `<article>`) para el caso `null` — no hacía falta tocar esa parte. El
  prerender espera el selector `article h1` con timeout de 10s: si el post no
  existe, la ruta falla el build en vez de hornear una página de dos párrafos.
  Verificado: build completo, 24/24 rutas OK, sin fallback activado.
- [x] **Doble fuente de verdad en los posts.** Los 18 `.md` de `public/posts/`
  traían un bloque `--- ... ---` que nadie parseaba (`stripFrontmatter` lo
  descartaba con regex): se borró de los 18 archivos y se eliminó
  `stripFrontmatter()` de `blogLoader.ts` (ya no hace falta, no hay nada que
  quitar). `posts.json` queda como única fuente de metadata.
- [x] **Tres guías de blog contradictorias.** `GUIA-BLOG.md` describía el
  sistema viejo (editar `index.html` por número de línea), que ya no existe
  desde el 2026-08-01. `INSTALACION-BLOG.md` mandaba instalar `gray-matter`,
  nunca usado. Las dos se borraron. `GUIA-BLOG-NUEVA.md` se reescribió como
  `GUIA-BLOG.md` único, corregido en dos puntos que ya no eran ciertos: sin
  frontmatter (se acaba de quitar) y el `.md` va directo en `public/posts/`,
  no en `posts/` + copia (esa carpeta solo tiene `posts.json`).
- [x] **Sin CI.** `.github/workflows/ci.yml`: `typecheck` + build completo
  (incluye el prerender con Chromium, instalado vía `browser-actions/setup-chrome@v2`
  + `PUPPETEER_EXECUTABLE_PATH`) en cada push a `main` y cada PR. De paso salió
  un bug preexistente que habría roto el primer run: `blogLoader.ts` no
  exportaba el tipo `BlogPost` que `pages/BlogPostPage.tsx` importaba —
  confirmado con `git stash` que ya fallaba antes de esta sesión. Un `export
  type` lo arregla. `npm run typecheck` limpio.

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
