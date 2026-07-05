# iafcj-app

App/landing principal de la Iglesia Apostólica de la Fe en Cristo Jesús (IAFCJ). Incluye blog con posts en Markdown y navegación por secciones.

## Stack

- React 19 + Vite + TypeScript
- React Router v7
- gray-matter — parseo de frontmatter en posts Markdown
- react-markdown + remark-gfm — renderizado de contenido
- Lucide React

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

Los posts viven en `posts/` como archivos Markdown con frontmatter. gray-matter los parsea al cargar la app. No hay CMS — el contenido se edita directamente en los archivos `.md`.

## Deploy

Vercel + Vite. Config en `vercel.json`.
