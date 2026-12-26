import fs from 'fs';
import { TEL, WA, IG, FB, TT, MAPA, REELS } from './datos.mjs';
// Cuando haya dominio, escríbelo aquí (sin barra final) y vuelve a generar: activa sitemap, canonical e imagen al compartir.
export const DOMINIO = 'https://sefiro888.github.io/la-tasquita-de-jane';

export const ico = (n) => `<svg class="ico" aria-hidden="true"><use href="#${n}"/></svg>`;
// Lee el ancho y el alto de cada foto para que la página no dé saltos al cargar
const medida = (f) => {
  const b = fs.readFileSync(new URL(`../web/assets/img/${f}.webp`, import.meta.url)), t = b.toString('latin1', 12, 16);
  if (t === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (t === 'VP8L') { const n = b.readUInt32LE(21); return [1 + (n & 0x3fff), 1 + ((n >> 14) & 0x3fff)]; }
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
};
export const img = (f, alt, x = '') => { const [w, h] = medida(f); return `<img src="assets/img/${f}.webp" alt="${alt}" width="${w}" height="${h}" ${x.includes('loading') ? '' : 'loading="lazy"'} decoding="async" ${x}>`; };
export const foto = (f, alt, pie = '', c = '') => `<figure${c ? ` class="${c}"` : ''}>${img(f, alt)}${pie ? `<figcaption>${pie}</figcaption>` : ''}</figure>`;
// Grabado a tinta (negro) o en oro, para lo oscuro
export const grab = (n, w = 200, oro) => img(`g-${n}${oro ? '-oro' : ''}`, '', `class="grab" style="--w:${w}px"`);
export const cuadro = (f, alt, pie = '', c = '') => foto(f, alt, pie, ('cuadro ' + c).trim());
export const comanda = (t, txt, g, n) => `<li><div class="comanda">${n ? `<span class="num">${n}</span>` : ''}${g ? grab(...g) : ''}<h3>${t}</h3><p>${txt}</p></div></li>`;
// Vapor que sube de la tortilla recién hecha
export const vapor = '<span class="vapor" aria-hidden="true"><i></i><i></i><i></i></span>';
export const filete = `<div class="filete" aria-hidden="true">${img('g-barril', '')}</div>`;
export const vid = (f, etiqueta, poster, c) => `<div class="video${c ? ' ' + c : ''}"><video data-src="assets/video/${f}.mp4" muted loop playsinline preload="none" aria-label="${etiqueta}" poster="assets/img/${poster}.webp"></video><button class="pausa" type="button">Pausar</button></div>`;
export const reel = ([id, r, t, d], x) => `<li><a class="reel" href="https://www.instagram.com/reel/${id}/" target="_blank" rel="noopener">${img(r, '')}<b>${t}</b>${x ? `<span>${d}</span>` : ''}</a></li>`;
export const reels = (n, x) => `<ul class="reels">${REELS.slice(0, n).map((y) => reel(y, x)).join('')}</ul>`;
export const duda = (p, r) => `<details name="dudas"><summary>${p}</summary><p>${r}</p></details>`;
// La tarjeta de fidelidad: diez sellos con el logo y el premio
export const tarjeta = (que, premio) => `<div class="tarjeta" role="img" aria-label="Tarjeta de fidelidad de ${que}: con diez sellos, ${premio}"><p>${que}</p><div>${Array(10).fill('<i></i>').join('')}<em>${premio}</em></div></div>`;
export const encargar = WA('Hola, quiero encargar una tortilla.');
export const linea = (n, d, p) => `<li><span class="que"><b>${n}</b>${d ? `<span>${d}</span>` : ''}</span><i aria-hidden="true"></i><strong>${p}</strong></li>`;
export const fuera = 'target="_blank" rel="noopener"';

const NAV = [['tortillas', 'Tortillas'], ['carta', 'Carta'], ['celebraciones', 'Celebraciones'], ['nosotras', 'Nosotras'], ['escaparate', 'Instagram'], ['visitanos', 'Visítanos']];
const SIMBOLOS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="ig" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5.2"/><circle cx="12" cy="12" r="4.2"/></g><circle cx="17.2" cy="6.8" r="1.35" fill="currentColor"/></symbol>
<symbol id="wa" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M3.4 20.6 4.7 16A9 9 0 1 1 8 19.3Z"/><path fill="currentColor" d="M9.2 7.4c.5-.3 1 0 1.200.5l.5 1.200c.1.4 0 .7-.3 1l-.4.5c.7 1.300 1.700 2.300 3.100 2.900l.6-.6c.3-.3.6-.3 1-.2l1.200.6c.4.2.6.7.4 1.100-.5 1.200-1.700 1.800-2.900 1.400-3-.9-5.200-3.200-5.700-5.900-.2-1 .4-2 1.300-2.500Z"/></symbol>
</defs></svg>`;

const LD = {
  '@context': 'https://schema.org', '@type': 'Restaurant', name: 'La Tasquita de Jane', servesCuisine: ['Española', 'Canaria', 'Tortilla española'], telephone: '+34 642 606 545', priceRange: '€',
  address: { '@type': 'PostalAddress', streetAddress: 'Calle General Vives, 51', postalCode: '35007', addressLocality: 'Las Palmas de Gran Canaria', addressRegion: 'Las Palmas', addressCountry: 'ES' },
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:00', closes: '17:00' }],
  sameAs: [IG, FB, TT],
  ...(DOMINIO && { url: DOMINIO, image: DOMINIO + '/assets/img/compartir.jpg' }),
};

export function marco({ archivo, id, titulo, desc, cuerpo, og = 'compartir' }) {
  const act = (k) => (k === id ? ' aria-current="page"' : ''), casa = id === 'inicio';
  const cartel = `<picture><source media="(max-width: 700px)" srcset="assets/img/cartel-movil.webp" width="1200" height="474"><img src="assets/img/cartel.webp" alt="La Tasquita de Jane: letras doradas sobre madera, con dos barriles" width="3600" height="494" fetchpriority="high"></picture>`;
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${titulo}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#000000">
<meta property="og:type" content="website"><meta property="og:locale" content="es_ES"><meta property="og:site_name" content="La Tasquita de Jane">
<meta property="og:title" content="${titulo}"><meta property="og:description" content="${desc}">${DOMINIO ? `
<meta property="og:image" content="${DOMINIO}/assets/img/${og}.jpg"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${og === 'compartir' ? 'Tortilla de papas entera bajo el cartel de La Tasquita de Jane' : '¿Qué tortilla eres? El test de La Tasquita de Jane'}"><meta property="og:url" content="${DOMINIO}/${archivo === 'index.html' ? '' : archivo}"><meta name="twitter:card" content="summary_large_image">${id === 'perdida' ? `<meta name="robots" content="noindex"><script>if (location.protocol !== 'file:') document.write('<base href="${DOMINIO}/">')</script>` : ''}<link rel="canonical" href="${DOMINIO}/${archivo === 'index.html' ? '' : archivo}">` : ''}
<link rel="icon" href="assets/img/icono.png">
<link rel="apple-touch-icon" href="assets/img/icono.png">
<link rel="preload" href="assets/fonts/faustina-latin-800-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/estilo.css">
<script type="application/ld+json">${JSON.stringify(LD)}</script>
</head>
<body data-pagina="${id}">
<a class="saltar" href="#contenido">Saltar al contenido</a>
${SIMBOLOS}
<header class="cartel${casa ? '' : ' corto'}">${casa ? cartel : `<a href="index.html">${cartel}</a>`}</header>
<div class="toldo">
  <a class="marca" href="index.html" aria-label="La Tasquita de Jane, inicio">${img('logo', '', 'loading="eager"')}</a>
  <nav aria-label="Principal">${NAV.map(([k, t]) => `<a href="${k}.html"${act(k)}>${t}</a>`).join('')}</nav>
  <a class="boton" href="tortillas.html">Encargar<span>&nbsp;tortilla</span></a>
  <button class="abre-menu" type="button" aria-haspopup="dialog">Menú</button>
</div>
<main id="contenido">
${cuerpo}
</main>
<footer class="pie">
  <div class="ancho cols">
    <div class="firma">${img('logo-claro', 'Logotipo de La Tasquita de Jane: un barril dentro de un círculo de tinta')}<p>Tortillas hechas a mano desde las cuatro de la mañana. Desayunos, pulguitas y menú casero en Las Palmas de Gran Canaria.</p></div>
    <div><h2>Dónde y cuándo</h2><p><a href="${MAPA}" ${fuera}>Calle General Vives, 51<br>35007 Las Palmas de Gran Canaria</a></p><p>De lunes a viernes, de 7:00 a 17:00.<br>Sábados y domingos, solo encargos y celebraciones reservadas.</p></div>
    <div><h2>Encargos</h2><p><a href="tel:+34642606545">${TEL}</a><br><a href="${encargar}" ${fuera}>Escribir por WhatsApp</a></p><p>Piden dos días de antelación para las tortillas enteras.</p></div>
    <div><h2>En la web</h2><p>${[...NAV, ['que-tortilla-eres', '¿Qué tortilla eres?']].map(([k, t]) => `<a href="${k}.html">${t}</a>`).join('<br>')}</p></div>
    <div><h2>Síguelas</h2><p><a href="${IG}" ${fuera}>Instagram</a><br><a href="${FB}" ${fuera}>Facebook</a><br><a href="${TT}" ${fuera}>TikTok</a></p></div>
  </div>
  <p class="ancho fin">Esta web no usa cookies. El mapa de Google se carga solo si lo abres.</p>
</footer>
<dialog class="menu" aria-label="Menú"><button class="cerrar" type="button">Cerrar</button>${img('logo-claro', '')}<nav>${[['index', 'Inicio'], ...NAV, ['que-tortilla-eres', '¿Qué tortilla eres?']].map(([k, t]) => `<a href="${k}.html"${k === id || (id === 'test' && k === 'que-tortilla-eres') || (casa && k === 'index') ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav><p><a href="tel:+34642606545">Llamar al ${TEL}</a></p></dialog>
<script src="assets/js/app.js"></script>
</body>
</html>`;
}
