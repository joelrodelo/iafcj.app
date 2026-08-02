// Snapshot post-build: visita cada ruta con Chromium headless y escribe el HTML
// ya renderizado en dist/<ruta>/index.html. La SPA (router, blogLoader, etc.)
// no cambia — esto solo le da al crawler el HTML final en vez del shell vacío.
import { spawn } from 'node:child_process';
import { mkdir, writeFile, readFile, access } from 'node:fs/promises';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const PORT = 4173;
const BASE_URL = `http://localhost:${PORT}`;
const SITE_URL = 'https://iafcj.app';
const DIST_DIR = path.resolve(process.cwd(), 'dist');

const STATIC_ROUTES = ['/', '/blog', '/privacidad', '/acerca-de', '/contacto', '/terminos'];

// Scripts de terceros que inyectan DOM en runtime. Si corren durante el
// prerender, su markup queda horneado en el HTML estático (slots <ins> de
// AdSense, iframes de doubleclick/recaptcha) y luego el script real inyecta
// otro encima en el navegador del visitante. Bloquearlos también evita que
// cada build dispare 24 pageviews falsos a Analytics.
const BLOCKED_HOSTS = [
  'googlesyndication.com',
  'doubleclick.net',
  'googletagmanager.com',
  'google-analytics.com',
  'google.com/recaptcha',
];

function isBlocked(url) {
  return BLOCKED_HOSTS.some((host) => url.includes(host));
}

async function getBlogRoutes() {
  const raw = await readFile(path.resolve(process.cwd(), 'posts/posts.json'), 'utf-8');
  const posts = JSON.parse(raw);
  return posts.map((p) => `/blog/${p.slug}`);
}

function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const tryOnce = async () => {
      try {
        const res = await fetch(url);
        if (res.ok) return resolve();
      } catch {
        // server not up yet
      }
      if (Date.now() - start > timeoutMs) {
        return reject(new Error(`Timed out waiting for ${url}`));
      }
      setTimeout(tryOnce, 300);
    };
    tryOnce();
  });
}

function outputPathFor(route) {
  if (route === '/') return path.join(DIST_DIR, 'index.html');
  return path.join(DIST_DIR, route.replace(/^\//, ''), 'index.html');
}

// Selector que confirma que el contenido real ya se pintó (no solo el shell).
function waitSelectorFor(route) {
  if (route.startsWith('/blog/')) return 'article h1';
  if (route === '/blog') return '#root';
  return '#root';
}

async function fileExists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

// El contenedor de build de Vercel (y funciones serverless en general) es un
// Linux mínimo sin las librerías que el Chrome normal de Puppeteer necesita
// (falla con "libnspr4.so: cannot open shared object file"). @sparticuz/chromium
// trae un binario de Chromium empaquetado específicamente para ese entorno.
// En local, usamos el Chrome/Chromium ya instalado en la máquina.
async function getLaunchOptions() {
  if (process.env.VERCEL) {
    const { default: chromium } = await import('@sparticuz/chromium');
    return {
      args: chromium.args,
      executablePath: await chromium.executablePath(),
      headless: true,
    };
  }

  if (process.env.PUPPETEER_EXECUTABLE_PATH) {
    return {
      headless: true,
      executablePath: process.env.PUPPETEER_EXECUTABLE_PATH,
      // Los runners de GitHub Actions no traen user namespaces sin privilegios
      // habilitados, así que el sandbox de Chrome revienta con "No usable
      // sandbox". Solo se relaja en CI — el prerender visita únicamente rutas
      // propias, ningún contenido de terceros.
      args: process.env.CI ? ['--no-sandbox', '--disable-setuid-sandbox'] : [],
    };
  }

  const candidates = [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium-browser',
    '/usr/bin/chromium',
  ];
  for (const candidate of candidates) {
    if (await fileExists(candidate)) {
      return { headless: true, executablePath: candidate };
    }
  }

  throw new Error(
    'No se encontró Chrome/Chromium local. Define PUPPETEER_EXECUTABLE_PATH ' +
    'con la ruta a tu navegador antes de correr npm run build.'
  );
}

// Genera dist/sitemap.xml desde la misma lista de rutas que se prerenderiza,
// reemplazando el que vite copia de public/. Una sola fuente de verdad: un post
// nuevo en posts.json entra al sitemap automáticamente en el siguiente build.
async function writeSitemap(routes) {
  const today = new Date().toISOString().slice(0, 10);
  const entries = routes
    .map((route) => {
      const loc = route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`;
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`;
    })
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
  await writeFile(path.join(DIST_DIR, 'sitemap.xml'), xml, 'utf-8');
  console.log(`✓ sitemap.xml generado con ${routes.length} URLs`);
}

async function main() {
  const routes = [...STATIC_ROUTES, ...(await getBlogRoutes())];

  const preview = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], {
    stdio: 'inherit',
  });

  const cleanup = () => {
    preview.kill();
  };
  process.on('exit', cleanup);

  try {
    await waitForServer(BASE_URL);

    const browser = await puppeteer.launch(await getLaunchOptions());
    const failures = [];

    for (const route of routes) {
      const page = await browser.newPage();
      await page.setRequestInterception(true);
      page.on('request', (req) => {
        if (isBlocked(req.url())) req.abort();
        else req.continue();
      });
      try {
        await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle0', timeout: 30000 });
        await page.waitForSelector(waitSelectorFor(route), { timeout: 10000 });
        // El título/meta se actualizan en un useEffect posterior al render del
        // contenido (utils/useSEO.ts) — esperar a que salga del estado "Cargando...".
        await page.waitForFunction(() => !document.title.startsWith('Cargando'), { timeout: 10000 });
        const html = await page.content();

        const outPath = outputPathFor(route);
        await mkdir(path.dirname(outPath), { recursive: true });
        await writeFile(outPath, html, 'utf-8');
        console.log(`✓ prerendered ${route} -> ${path.relative(process.cwd(), outPath)}`);
      } catch (err) {
        console.error(`✗ failed to prerender ${route}:`, err.message);
        failures.push(route);
      } finally {
        await page.close();
      }
    }

    await browser.close();

    if (failures.length > 0) {
      console.error(`\nPrerender falló en ${failures.length} ruta(s): ${failures.join(', ')}`);
      process.exitCode = 1;
    } else {
      await writeSitemap(routes);
      console.log(`\nPrerender OK — ${routes.length} rutas.`);
    }
  } finally {
    cleanup();
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
