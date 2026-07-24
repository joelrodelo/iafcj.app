# IAFCJ App

Sitio principal de la **Iglesia Apostólica de la Fe en Cristo Jesús**: página de
inicio, blog y secciones informativas. Es la puerta de entrada a las herramientas
digitales de la comunidad.

🔗 **[iafcj.app](https://iafcj.app)**

## Características

- **Blog en Markdown** — los metadatos viven en `posts/posts.json` y el cuerpo de
  cada artículo en un `.md` que se carga bajo demanda. Sin CMS ni base de datos
- **Prerenderizado para buscadores** — tras el build, cada ruta se visita con
  Chromium headless y se guarda su HTML ya renderizado, para que los crawlers
  reciban contenido real y no el shell vacío de la SPA
- **SEO por página** — metadatos gestionados con un hook propio (`utils/useSEO.ts`)
- **Redirecciones** de rutas antiguas configuradas en `vercel.json`

## Stack

React 19 · Vite 6 · TypeScript · React Router 7 · `react-markdown` + `remark-gfm`

Tailwind se carga desde CDN (`cdn.tailwindcss.com`) en `index.html`, no como
dependencia del proyecto.

## Correr en local

Requiere Node.js.

```bash
npm install
npm run dev       # http://localhost:5173
```

No hace falta ninguna variable de entorno ni API key.

```bash
npm run build     # vite build + prerenderizado → dist/
npm run preview   # Sirve el build de producción
```

> `npm run build` necesita Chromium para el paso de prerenderizado
> (`scripts/prerender.mjs`, vía `puppeteer-core`).

## Estructura

```
├── App.tsx              # Root component y configuración del router
├── index.tsx            # Entry point
├── pages/               # Home, Blog, BlogPost, Acerca de, Contacto
├── components/          # Header, ToolCard, blog/, páginas legales
├── posts/
│   ├── posts.json       # Índice de posts (slug, título, fecha, categoría…)
│   └── *.md             # Contenido de cada artículo
├── utils/
│   ├── blogLoader.ts    # Carga y parseo de posts
│   └── useSEO.ts        # Metadatos por página
├── scripts/prerender.mjs
└── vercel.json          # Build, redirecciones y rewrites de la SPA
```

## Publicar un artículo

1. Crear el `.md` en `posts/` con su frontmatter
2. Agregar la entrada correspondiente en `posts/posts.json`
3. Commit y push — Vercel construye y prerenderiza la nueva ruta

Guía detallada en [`GUIA-BLOG-NUEVA.md`](GUIA-BLOG-NUEVA.md).

## Deploy

Vercel, configurado en `vercel.json`. El `rewrite` manda todo a `index.html`
excepto `robots.txt`, `sitemap.xml`, `ads.txt` y `assets/`.
