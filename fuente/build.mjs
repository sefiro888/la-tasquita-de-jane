// Genera la web en ../web  ·  npm install && npm run build
import { writeFileSync, copyFileSync, mkdirSync, readdirSync } from 'node:fs';
import { build } from 'esbuild';
import { pathToFileURL } from 'node:url';
import { marco, DOMINIO } from './plantilla.mjs';

const SAL = new URL('../web/', import.meta.url);
mkdirSync(new URL('assets/js/', SAL), { recursive: true });
mkdirSync(new URL('assets/css/', SAL), { recursive: true });

const hechas = [];
for (const f of readdirSync(new URL('./paginas/', import.meta.url)).filter((x) => x.endsWith('.mjs'))) {
  const p = (await import(pathToFileURL(new URL('./paginas/' + f, import.meta.url).pathname.slice(process.platform === 'win32' ? 1 : 0).replaceAll('%20', ' ')).href)).default;
  writeFileSync(new URL(p.archivo, SAL), marco(p).replace(/(\d) €/g, '$1\u00a0€')); // que el precio no se parta en dos líneas
  hechas.push(p.archivo);
}
copyFileSync(new URL('./css/estilo.css', import.meta.url), new URL('assets/css/estilo.css', SAL));
const js = { bundle: true, minify: true, format: 'iife', charset: 'utf8', target: 'es2021', logLevel: 'warning', absWorkingDir: decodeURIComponent(new URL('.', import.meta.url).pathname).replace(/^\/(\w:)/, '$1'), nodePaths: (process.env.NODE_PATH || '').split(';').filter(Boolean) };
await build({ ...js, entryPoints: ['js/app.js'], outfile: '../web/assets/js/app.js' });
if (DOMINIO) {
  writeFileSync(new URL('sitemap.xml', SAL), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${hechas.filter((h) => h !== '404.html').map((h) => `<url><loc>${DOMINIO}/${h === 'index.html' ? '' : h}</loc></url>`).join('')}</urlset>`);
  writeFileSync(new URL('robots.txt', SAL), `User-agent: *\nAllow: /\nSitemap: ${DOMINIO}/sitemap.xml\n`);
}
console.log('Páginas:', hechas.join(', '));
