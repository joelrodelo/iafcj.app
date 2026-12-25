export type { BlogPost, BlogPostMetadata } from '../types';
import type { BlogPost, BlogPostMetadata } from '../types';

// Import posts metadata
import postsMetadata from '../posts/posts.json';

// For now, we'll load markdown files dynamically
// In production, you might want to use a build-time plugin
const loadMarkdownContent = async (slug: string): Promise<string | null> => {
  try {
    // Try to fetch from public folder first (for production)
    const response = await fetch(`/posts/${slug}.md`);
    if (response.ok) {
      return await response.text();
    }
    
    // Fallback: try to import directly (for development with Vite)
    // This requires the markdown files to be in public/posts/ or handled by a plugin
    return null;
  } catch (error) {
    console.error(`Error loading markdown for ${slug}:`, error);
    return null;
  }
};

export const getAllPosts = (): BlogPostMetadata[] => {
  return [...postsMetadata].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );
};

// Artículos ya descargados en esta visita, por slug. Permite que BlogPostPage
// pinte el artículo en su primer render, sin pasar por "Cargando...".
const cache = new Map<string, BlogPost>();
export const getCachedPost = (slug = ''): BlogPost | null => cache.get(slug) ?? null;

export const getPostBySlug = async (slug: string): Promise<BlogPost | null> => {
  const cached = getCachedPost(slug);
  if (cached) return cached;

  const metadata = postsMetadata.find(p => p.slug === slug);
  if (!metadata) {
    return null;
  }

  // Try to load markdown content
  const markdown = await loadMarkdownContent(slug);

  if (!markdown) {
    // Sin el .md no hay artículo real que mostrar. Devolver metadata con
    // relleno horneaba páginas de dos párrafos que el prerender daba por
    // buenas (encontraban su `article h1`) — exactamente el thin content que
    // afectó la revisión de AdSense. null hace que BlogPostPage muestre
    // "Post no encontrado" (sin <article>), así que el prerender falla fuerte
    // en esa ruta en vez de hornear una página vacía en silencio.
    return null;
  }

  const post = {
    ...metadata,
    content: markdown.trim(),
  };
  cache.set(slug, post);
  return post;
};

// Synchronous version for initial load (returns metadata only)
export const getPostMetadataBySlug = (slug: string): BlogPostMetadata | null => {
  return postsMetadata.find(p => p.slug === slug) || null;
};
