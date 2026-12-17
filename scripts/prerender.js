// Renders every route to static HTML after `vite build`, plus sitemap.xml, robots.txt and 404.html.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');

const { render, routeMeta, PRERENDER_PATHS, SITEMAP_PATHS, SITE_URL } = await import(
  join(ssrDir, 'entry-server.js')
);

const template = await readFile(join(dist, 'index.html'), 'utf8');

const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const absolute = (path) => SITE_URL + path;

const setTag = (html, pattern, replacement) => {
  if (!pattern.test(html)) throw new Error(`Template is missing ${pattern}`);
  return html.replace(pattern, replacement);
};

const page = (path) => {
  const meta = routeMeta(path);
  const url = absolute(path);
  const title = escapeAttr(meta.title);
  const description = escapeAttr(meta.description);

  let html = template;
  html = setTag(html, /<title>.*?<\/title>/, `<title>${title}</title>`);
  html = setTag(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${description}" />`);
  html = setTag(html, /<meta name="robots" content="[^"]*" \/>/, `<meta name="robots" content="${meta.noindex ? 'noindex' : 'index, follow'}" />`);
  html = setTag(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`);
  html = setTag(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${title}" />`);
  html = setTag(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${description}" />`);
  html = setTag(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`);
  html = setTag(html, /<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${absolute('/og-image.jpg')}" />`);

  html = setTag(html, /<meta property="og:type" content="[^"]*" \/>/, `<meta property="og:type" content="${meta.ogType || 'website'}" />`);

  const jsonLd = (meta.jsonLd || [])
    .map((data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`)
    .join('');
  html = html.replace('<!--app-head-->', jsonLd);
  html = html.replace('<!--app-html-->', render(path));
  return html;
};

for (const path of PRERENDER_PATHS) {
  const file = path === '/' ? join(dist, 'index.html') : join(dist, path.slice(1), 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, page(path));
}

await writeFile(join(dist, '404.html'), page('/404'));

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${SITEMAP_PATHS.map((p) => `  <url><loc>${absolute(p)}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;
await writeFile(join(dist, 'sitemap.xml'), sitemap);
await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /carrito\nDisallow: /pedido\nDisallow: /api/\n\nSitemap: ${absolute('/sitemap.xml')}\n`);

await rm(ssrDir, { recursive: true, force: true });
console.log(`Prerendered ${PRERENDER_PATHS.length} pages + 404, sitemap.xml (${SITEMAP_PATHS.length} URLs), robots.txt`);
