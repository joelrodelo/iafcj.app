// Smoke test: build completo (vite + prerender) y asserts sobre el HTML de dist/.
// Correr: npm test   (o: node --test build.test.mjs). Necesita Chrome local o PUPPETEER_EXECUTABLE_PATH.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(p, 'utf-8');

test('npm run build termina sin errores', () => {
  const r = spawnSync('npm', ['run', 'build'], { encoding: 'utf-8' });
  assert.equal(r.status, 0, (r.stdout + r.stderr).slice(-2000));
});

test('home prerenderizada con su título', () => {
  assert.match(read('dist/index.html'), /<title>IAFCJ App[^<]*<\/title>/);
});

test('un post del blog prerenderizado con su h1', () => {
  const [post] = JSON.parse(read('posts/posts.json'));
  const html = read(`dist/blog/${post.slug}/index.html`);
  assert.ok(html.includes('<h1'), 'falta el h1 del post');
  assert.ok(html.includes(post.title.slice(0, 20)), 'falta el título del post');
});

test('sitemap incluye la home y las rutas del blog', () => {
  const xml = read('dist/sitemap.xml');
  const posts = JSON.parse(read('posts/posts.json'));
  assert.ok(xml.includes('<loc>https://iafcj.app/</loc>'));
  assert.equal((xml.match(/<loc>/g) || []).length, 6 + posts.length);
});
