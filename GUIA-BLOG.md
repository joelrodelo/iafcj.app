# Guía para escribir nuevos posts del blog

El blog usa dos piezas por artículo. Los dos hay que tocarlos para publicar un post nuevo:

1. **`posts/posts.json`** — el índice: slug, título, fecha, categoría, extracto, autor.
2. **`public/posts/<slug>.md`** — el cuerpo del artículo, en Markdown puro.

No hay una tercera copia ni frontmatter que sincronizar: `posts.json` es la
única fuente de metadata, y el `.md` es solo el cuerpo.

## Paso 1: agregar la entrada en `posts/posts.json`

```json
{
  "slug": "mi-nuevo-post",
  "title": "Título del Post",
  "date": "2026-08-02",
  "category": "Actualización",
  "excerpt": "Una descripción corta del post que aparecerá en la lista del blog.",
  "author": "Equipo IAFCJ App"
}
```

El orden en el JSON no importa: los posts se ordenan por fecha, más recientes
primero. El slug debe ser en minúsculas, con guiones en lugar de espacios.

## Paso 2: escribir el cuerpo en `public/posts/<slug>.md`

**Sin frontmatter.** El archivo empieza directo con el contenido:

```markdown
Aquí va el párrafo de apertura del post.

## Sección 1

Puedes usar **negritas**, *cursivas*, [enlaces](https://ejemplo.com) e
imágenes: `![Alt text](/images/mi-imagen.jpg)`.

### Subsección

- Listas con viñetas
- Otro item
```

Si el `.md` trae un bloque `--- ... ---` al inicio, se muestra como texto
crudo en el artículo — `utils/blogLoader.ts` ya no lo descarta, porque
`posts.json` cubre esos mismos campos.

## Paso 3: verificar

1. `npm run dev` y abrir `/blog` — el post nuevo debe aparecer en la lista.
2. Abrir `/blog/<slug>` y confirmar que el contenido carga.
3. `npm run build` corre el prerender con Chromium headless sobre las 24+
   rutas. Si el `.md` no existe o no carga, `getPostBySlug` devuelve `null`,
   la página muestra "Post no encontrado" y **el build falla** en esa ruta en
   vez de hornear una página vacía — es la señal de que falta el archivo.

## Categorías con color propio

`Lanzamiento` (azul) · `Actualización` (verde) · `Desarrollo` (morado) ·
`Mejoras` (naranja). Cualquier otra categoría se muestra en gris.

## Formato de fecha

ISO: `YYYY-MM-DD` (ej. `2026-08-02`).
