// Gera um HTML completo para cada página, para o Google ler o conteúdo sem JavaScript.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
// O CSS vai dentro do HTML: a primeira tela aparece sem esperar outro arquivo.
const template = fs
  .readFileSync(path.join(dist, 'index.html'), 'utf-8')
  .replace(/<link rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/, (_, href) => `<style>${fs.readFileSync(path.join(dist, href), 'utf-8')}</style>`);
const { render, PAGE_META, SITE_URL } = await import(
  pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href
);

// O GitHub Pages serve /sobre como /sobre/, então os links canônicos terminam em barra.
const pageUrl = (route) => `${SITE_URL}${route === '/' ? '/' : `${route}/`}`;

const escapeAttr = (value) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

const withMeta = (html, route) => {
  const meta = PAGE_META[route];
  const url = pageUrl(route);
  return html
    .replace(/<title>.*?<\/title>/, `<title>${meta.title}</title>`)
    .replace(/(<meta name="description" content=")[^"]*"/, `$1${escapeAttr(meta.description)}"`)
    .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${url}"`)
    .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`)
    .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${escapeAttr(meta.title)}"`)
    .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${escapeAttr(meta.description)}"`);
};

const routes = Object.keys(PAGE_META);
for (const route of routes) {
  let html = withMeta(template, route).replace('<!--app-html-->', () => render(route));
  // Na página inicial, a foto da abertura vem antes de tudo.
  if (route === '/') html = html.replace('<!-- Google Analytics', '<link rel="preload" as="image" type="image/webp" media="(max-width: 699px)" href="/images/jessica-rosa-planejando-atendimento.webp" imagesrcset="/images/jessica-rosa-planejando-atendimento-800.webp 800w, /images/jessica-rosa-planejando-atendimento-1100.webp 1100w, /images/jessica-rosa-planejando-atendimento.webp 1400w" imagesizes="100vw" fetchpriority="high" />\n    <link rel="preload" as="image" type="image/webp" media="(min-width: 700px)" href="/images/jessica-rosa-fisioterapeuta-abertura.webp" imagesrcset="/images/jessica-rosa-fisioterapeuta-abertura-900.webp 900w, /images/jessica-rosa-fisioterapeuta-abertura.webp 1500w" imagesizes="54vw" fetchpriority="high" />\n    <!-- Google Analytics');
  const outDir = route === '/' ? dist : path.join(dist, route);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html);
  console.log(`pré-renderizado: ${route}`);
}

// 404: sem conteúdo pré-renderizado e fora do índice do Google.
fs.writeFileSync(
  path.join(dist, '404.html'),
  template.replace('<head>', '<head>\n    <meta name="robots" content="noindex" />')
);

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((route) => `  <url><loc>${pageUrl(route)}</loc><lastmod>${today}</lastmod></url>`)
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log('sitemap.xml e 404.html gerados');
