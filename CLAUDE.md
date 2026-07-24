# iafcj-app

App/landing principal de la Iglesia Apostólica de la Fe en Cristo Jesús (IAFCJ). Incluye blog con posts en Markdown y navegación por secciones.

## Stack

- React 19 + Vite 6 + TypeScript
- React Router v7
- react-markdown + remark-gfm — renderizado de contenido
- Lucide React
- puppeteer-core + @sparticuz/chromium — prerenderizado post-build
- Tailwind **desde CDN** en `index.html`, no como dependencia

## Comandos

```bash
npm run dev      # Servidor de desarrollo (localhost:5173)
npm run build    # Build de producción → dist/
npm run preview  # Preview del build
```

## Estructura

```
iafcj.app-main/
├── App.tsx          # Root component y config de Router
├── index.tsx        # Entry point
├── pages/           # Vistas principales (Home, Blog, Sección, etc.)
├── components/      # Componentes reutilizables
├── posts/           # Artículos en Markdown (con frontmatter)
├── utils/           # Helpers — parseo de posts, fechas
├── types.ts         # TypeScript types globales
├── metadata.json    # Metadatos de la app/sitio
└── public/          # Assets estáticos
```

## Contenido del blog

Dos piezas: `posts/posts.json` es el índice (slug, título, fecha, categoría, extracto, autor) y el cuerpo de cada artículo es un `.md` que `utils/blogLoader.ts` trae con `fetch(/posts/<slug>.md)` en tiempo de ejecución. **No hay frontmatter y `gray-matter` no está instalado** — publicar un post exige tocar los dos lugares.

`npm run build` corre `scripts/prerender.mjs`: levanta el preview, visita cada ruta con Chromium headless y escribe el HTML renderizado en `dist/<ruta>/index.html`. Las rutas estáticas están listadas en ese script; las del blog salen de `posts.json`.

`vite.config.ts` sigue inyectando `process.env.API_KEY` y `GEMINI_API_KEY` — residuo del scaffold de Google AI Studio. Nada del código los usa; se pueden borrar.

## Deploy

Vercel + Vite. Config en `vercel.json`.
