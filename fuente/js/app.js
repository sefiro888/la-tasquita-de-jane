import { PREGUNTAS, TABLA, RETRATOS } from '../test.mjs';
import { TALLAS, EXTRAS, MENUS, SABORES } from '../datos.mjs';
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const wa = (t) => `https://wa.me/34642606545?text=${encodeURIComponent(t)}`;
const abrir = (t) => window.open(wa(t), '_blank', 'noopener');
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const lista = (a) => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' y ' + a.at(-1);

/* Cabecera: la marca aparece en la barra cuando el cartel ya no se ve */
new IntersectionObserver((e) => document.body.classList.toggle('pegado', !e.at(-1).isIntersecting)).observe($('.cartel'));
const menu = $('.menu');
$('.abre-menu').addEventListener('click', () => menu.showModal());
$('.cerrar', menu).addEventListener('click', () => menu.close());

/* Abierto o cerrado, en hora de Canarias */
const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Atlantic/Canary', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map((x) => [x.type, x.value]));
const dia = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), hora = +p.hour + p.minute / 60, laboral = dia > 0 && dia < 6, si = laboral && hora >= 7 && hora < 17;
$$('[data-estado]').forEach((e) => {
  e.classList.toggle('si', si);
  e.textContent = si ? 'Abierto ahora, hasta las 17:00' : laboral && hora < 7 ? 'Cerrado ahora. Abre hoy a las 7:00' : `Cerrado ahora. Abre ${dia >= 5 ? 'el lunes' : 'mañana'} a las 7:00`;
});
/* El cartel: con el bar abierto, las letras se encienden; con el bar cerrado se queda a media luz */
document.documentElement.classList.toggle('abierto', si); document.documentElement.classList.toggle('cerrado', !si);
if (si) {
  const luz = $('.cartel picture').cloneNode(true), s = $('source', luz), i = $('img', luz);
  s.srcset = 'assets/img/cartel-luz-movil.webp'; i.src = 'assets/img/cartel-luz.webp'; i.alt = ''; luz.className = 'luz';
  i.decode().catch(() => {}).then(() => { $('.cartel picture').after(luz); });
}
$(`.semana [data-d="${dia}"]`)?.classList.add('hoy');

/* Vídeos: se cargan y suenan solo a la vista; siempre se pueden pausar */
$$('.video').forEach((c) => {
  const v = $('video', c), b = $('.pausa', c); let parado = quieto;
  const pinta = () => { b.textContent = parado ? 'Ver vídeo' : 'Pausar'; };
  const ver = () => { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); };
  pinta();
  b.addEventListener('click', () => { parado = !parado; parado ? v.pause() : ver(); pinta(); });
  new IntersectionObserver((e) => { if (e.at(-1).isIntersecting) { if (!parado) ver(); } else v.pause(); }, { threshold: 0.2 }).observe(c);
});
const cinta = $('.avisos');
cinta && $('button', cinta).addEventListener('click', (e) => { e.target.textContent = cinta.classList.toggle('parada') ? 'Mover' : 'Parar'; });

/* Portada: darle la vuelta a la tortilla. En cada giro sale un sabor para probar */
const dar = $('.dar');
if (dar) {
  const giro = $('.giro'), vuelo = $('.vuelo'), et = $('.servida .etiqueta'), caras = $$('img', giro), fotos = ['t-hero', 't-mediana', 't-grande'], orden = [...SABORES].sort(() => Math.random() - 0.5); let n = 0;
  const voltea = () => {
    if (!n && !quieto) { giro.classList.add('gorda'); giro.insertAdjacentHTML('beforeend', Array.from({ length: 12 }, (_, i) => `<i style="--z:${-31 + i * 5.6}px;--l:${0.8 + 0.18 * Math.sin(i / 11 * Math.PI)}"></i>`).join('')); void giro.offsetWidth; }
    n++; const [id, s] = orden[n % orden.length], c = caras[n % 2]; c.src = `assets/img/${fotos[n % 3]}.webp`;
    if (quieto) { caras[0].hidden = n % 2; caras[1].style.transform = 'none'; } else { giro.style.transform = `rotateX(${n * 180}deg)`; vuelo.classList.remove('salta'); void vuelo.offsetWidth; vuelo.classList.add('salta'); }
    et.innerHTML = `¿Y si hoy toca ${s[0].toLowerCase() + s.slice(1)}?<a href="tortillas.html?sabor=${id}">Encargar esta</a>`;
    dar.textContent = 'Otra vuelta';
  };
  vuelo.addEventListener('animationend', () => vuelo.classList.remove('salta'));
  dar.addEventListener('click', voltea); vuelo.addEventListener('click', voltea);
}

/* ¿Cuántos van a comer? La combinación más barata que llega para todos */
const gente = $('#gente');
if (gente) {
  const IMG = { G: ['t-hero', 866, 797], M: ['t-mediana', 545, 460], P: ['t-grande', 704, 697] }, NOM = { G: ['una grande', 'grandes'], M: ['una mediana', 'medianas'], P: ['una pequeña', 'pequeñas'] }, NUM = ['', '', 'dos', 'tres', 'cuatro', 'cinco'];
  const mejor = (n) => {
    let m = null;
    for (let G = 0; G < 5; G++) for (let M = 0; M < 5; M++) for (let P = 0; P < 5; P++) {
      const o = { G, M, P }, k = Object.keys(o), da = k.reduce((s, x) => s + o[x] * TALLAS[x][3], 0); if (da < n) continue;
      const c = { o, piezas: G + M + P, precio: k.reduce((s, x) => s + o[x] * TALLAS[x][1], 0), de: k.reduce((s, x) => s + o[x] * TALLAS[x][2], 0), a: da };
      if (!m || c.precio < m.precio || (c.precio === m.precio && c.piezas < m.piezas)) m = c;
    }
    return m;
  };
  let antes = '';
  const pinta = () => {
    const n = +gente.value, m = mejor(n), dicho = lista(Object.keys(m.o).filter((k) => m.o[k]).map((k) => m.o[k] === 1 ? NOM[k][0] : `${NUM[m.o[k]]} ${NOM[k][1]}`)), clave = Object.values(m.o).join();
    $('#gente-n').textContent = n; gente.style.setProperty('--v', (n - 2) / 58 * 100 + '%');
    $('#gente-r').textContent = `${dicho[0].toUpperCase() + dicho.slice(1)}: de ${m.de} a ${m.a} raciones por ${m.precio} €`;
    $('#gente-wa').href = wa(`Hola, somos ${n} y quiero encargar ${dicho} de tortilla (${m.precio} € según la web). ¿Qué sabores me recomiendan?`);
    if (clave !== antes) { antes = clave; const mesa = $('.mesa'); mesa.style.setProperty('--n', Object.keys(m.o).reduce((s, k) => s + m.o[k] * TALLAS[k][5], 0)); mesa.innerHTML = Object.keys(m.o).flatMap((k) => Array(m.o[k]).fill(`<img src="assets/img/${IMG[k][0]}.webp" width="${IMG[k][1]}" height="${IMG[k][2]}" alt="" style="--t:${TALLAS[k][5]}">`)).join(''); }
  };
  gente.addEventListener('input', pinta); pinta();
}

/* ¿Qué tortilla eres? */
const test = $('.test-hoja');
if (test) {
  const pasos = $$('[data-paso]', test), fin = $('.test-fin'), atras = $('.atras', test), nombre = Object.fromEntries(SABORES); let k = 0;
  const ver = (n, foco) => { k = n; pasos.forEach((p, i) => { p.hidden = i !== k; }); atras.hidden = !k; test.hidden = false; fin.hidden = true; if (foco) { $('legend', pasos[k]).focus({ preventScroll: true }); if (test.getBoundingClientRect().top < 60) test.scrollIntoView({ behavior: quieto ? 'auto' : 'smooth' }); } };
  const resultado = (id, foco) => {
    const s = nombre[id], de = id === 'paisana' ? 'la paisana' : s[0].toLowerCase() + s.slice(1), [lema, retrato] = RETRATOS[id], url = `${location.href.split(/[?#]/)[0]}?soy=${id}`;
    $('[data-lema]', fin).textContent = lema; $('[data-sabor]', fin).textContent = `Eres de ${id === 'clasica' ? 'cebolla' : de}`; $('[data-retrato]', fin).textContent = retrato; $('.etiqueta', fin).textContent = s;
    $('[data-encargar]', fin).href = `tortillas.html?sabor=${id}`; $('[data-mandar]', fin).href = `https://wa.me/?text=${encodeURIComponent(`He hecho el test y soy de ${id === 'clasica' ? 'cebolla' : de}: «${lema}». ¿Y tú, cuál eres?\n${url}`)}`;
    test.hidden = true; fin.hidden = false; if (foco) { $('[data-sabor]', fin).focus({ preventScroll: true }); fin.scrollIntoView({ block: 'center', behavior: quieto ? 'auto' : 'smooth' }); }
  };
  const sigue = () => {
    if (!$(':checked', pasos[k])) return;
    if (k < 2) return ver(k + 1, 1);
    const [a, b, c] = pasos.map((p) => $(':checked', p).value);
    resultado(TABLA[b][c][PREGUNTAS[0].o.findIndex(([v]) => v === a)], 1);
  };
  /* Con ratón o dedo se avanza al tocar; con teclado, las flechas eligen y Intro confirma */
  test.addEventListener('click', (e) => { if (e.target.matches('input') && e.detail) setTimeout(sigue, quieto ? 0 : 220); });
  test.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('input')) { e.preventDefault(); e.target.checked = true; sigue(); } });
  test.addEventListener('submit', (e) => { e.preventDefault(); sigue(); });
  atras.addEventListener('click', () => ver(k - 1, 1));
  $('[data-otra]', fin).addEventListener('click', () => { test.reset(); history.replaceState(null, '', location.pathname); ver(0, 1); });
  const soy = new URLSearchParams(location.search).get('soy'); if (soy && Object.hasOwn(RETRATOS, soy)) resultado(soy);
}

/* Encargo */
const pedido = $('#pedido form');
if (pedido) {
  const q = new URLSearchParams(location.search), marca = (n, v) => { const i = v && $$(`[name=${n}]`, pedido).find((x) => x.value === v); if (i) i.checked = true; };
  marca('sabor', q.get('sabor')); marca('talla', q.get('talla'));
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, min = new Date(); min.setDate(min.getDate() + 2); pedido.fecha.min = iso(min);
  const lee = () => { const d = new FormData(pedido), t = TALLAS[d.get('talla')], x = d.get('extra'); return { t, x, s: $('[name=sabor]:checked', pedido).dataset.n, g: d.get('gusto').trim(), f: d.get('fecha'), n: d.get('nombre').trim(), total: t[1] + EXTRAS[x][1] }; };
  const pinta = () => { const o = lee(); $('.plato-pedido').style.setProperty('--t', o.t[5]); $('.total span').innerHTML = `<strong>${o.s}</strong><br>${o.t[0]}, de ${o.t[2]} a ${o.t[3]} raciones`; $('.total b').textContent = o.total + ' €'; $('#campo-gusto').hidden = o.x !== 'uno'; $('.plato-pedido .etiqueta').textContent = o.n || 'Tu nombre aquí'; };
  pedido.addEventListener('input', pinta); pinta();
  pedido.addEventListener('submit', (e) => {
    e.preventDefault(); const o = lee(), falla = (t, c) => { $('.fallo', pedido).textContent = t; c?.focus(); };
    if (o.x === 'uno' && !o.g) return falla('Escribe qué ingrediente quieres añadir.', pedido.gusto);
    if (!o.f) return falla('Elige el día de recogida.', pedido.fecha);
    if (o.f < pedido.fecha.min) return falla('Piden dos días de antelación. Elige otro día o llama al 642 606 545.', pedido.fecha);
    falla('');
    const d = new Date(o.f + 'T12:00').toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' }), x = o.x === 'nada' ? '' : `\nAñadir: ${o.x === 'uno' ? o.g : EXTRAS[o.x][0]}`;
    abrir(`Hola, quiero encargar una tortilla:\n${o.s}, ${o.t[0].toLowerCase()} (${o.t[2]} a ${o.t[3]} raciones)${x}\nRecogida: ${d}\nA nombre de: ${o.n || '(lo digo ahora)'}\nPrecio que marca la web: ${o.total} €. ¿Me lo confirman?`);
  });
}

/* Pulguita */
const ing = $$('[name=ing]');
if (ing.length) {
  const f = $('.frase'), b = $('#pulga-wa');
  const pinta = () => { const s = ing.filter((i) => i.checked).map((i) => i.value.toLowerCase()); f.textContent = s.length ? `Pulguita de ${lista(s)}.` : 'Marca lo que lleva la tuya.'; b.hidden = !s.length; b.href = wa(`Hola, quiero una pulguita de ${lista(s)}. ¿Me dicen precio?`); };
  ing.forEach((i) => i.addEventListener('change', pinta)); pinta();
}

/* Menús ya servidos */
const hoja = $('#menu-hoja');
if (hoja) {
  let k = 0; const caja = $('.numeros'), otro = $('#otro-menu'), ul = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;
  const pinta = () => { hoja.innerHTML = `<h3>De primero</h3>${ul(MENUS[k][0])}<h3>De segundo</h3>${ul(MENUS[k][1])}`; $$('[data-m]', caja).forEach((b) => b.setAttribute('aria-pressed', +b.dataset.m === k)); };
  caja.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; k = b === otro ? (k + 1) % MENUS.length : +b.dataset.m; pinta(); });
  pinta();
}

/* Índice de la carta: marca la parte que se está leyendo */
const indice = $('.indice');
if (indice) {
  const as = $$('a', indice), partes = as.map((a) => $(a.hash));
  const mira = () => {
    let k = -1; partes.forEach((p, i) => { if (p.getBoundingClientRect().top < innerHeight * 0.4) k = i; });
    as.forEach((a, i) => { if (i === k) { if (!a.hasAttribute('aria-current')) { a.setAttribute('aria-current', 'true'); const u = $('ul', indice); u.scrollTo({ left: a.offsetLeft - u.offsetLeft - 40, behavior: quieto ? 'auto' : 'smooth' }); } } else a.removeAttribute('aria-current'); });
  };
  let en; addEventListener('scroll', () => { en ??= requestAnimationFrame(() => { en = null; mira(); }); }, { passive: true }); mira();
}

/* Platos en grande */
const visor = $('.visor');
if (visor) {
  const bs = $$('.bodegon button'); let k = 0;
  const pinta = () => { const i = $('img', bs[k]), g = $('img', visor); g.src = i.src; g.alt = i.alt; $('b', visor).textContent = $('b', bs[k]).textContent; $('span', visor).textContent = $('span', bs[k]).textContent; };
  const pasa = (n) => { k = (k + n + bs.length) % bs.length; pinta(); };
  bs.forEach((b, i) => b.addEventListener('click', () => { k = i; pinta(); visor.showModal(); }));
  $('.antes', visor).addEventListener('click', () => pasa(-1)); $('.despues', visor).addEventListener('click', () => pasa(1)); $('.cerrar', visor).addEventListener('click', () => visor.close());
  visor.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') pasa(-1); if (e.key === 'ArrowRight') pasa(1); });
  visor.addEventListener('click', (e) => { if (e.target === visor) visor.close(); });
}

/* Presupuesto */
const pre = $('#presupuesto');
pre?.addEventListener('submit', (e) => {
  e.preventDefault(); const d = new FormData(pre), f = $('.fallo', pre);
  if (!d.get('personas')) { f.textContent = 'Escribe cuántas personas serán, aunque sea aproximado.'; pre.personas.focus(); return; }
  f.textContent = '';
  const cuando = d.get('fecha') ? new Date(d.get('fecha') + 'T12:00').toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' }) : 'por decidir';
  abrir(`Hola, quiero pedir presupuesto:\nQué celebramos: ${d.get('que')}\nDónde: ${d.get('donde')}\nPersonas: ${d.get('personas')}\nFecha: ${cuando}\n${d.get('notas') ? 'Lo imagino así: ' + d.get('notas') : ''}`.trim());
});

$$('[data-hasta]').forEach((e) => { if (new Date() > new Date(e.dataset.hasta + 'T23:59:59')) e.remove(); });
$('#ver-mapa')?.addEventListener('click', (e) => {
  const i = document.createElement('iframe'); i.title = 'Mapa de La Tasquita de Jane';
  i.src = 'https://www.google.com/maps?q=' + encodeURIComponent("La Tasquita D'Jane, Calle General Vives 51, 35007 Las Palmas de Gran Canaria") + '&output=embed';
  const m = e.target.closest('.mapa'); m.classList.add('abierto'); m.replaceChildren(i);
});
