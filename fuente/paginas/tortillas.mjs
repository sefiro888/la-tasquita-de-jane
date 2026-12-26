import { ico, img, foto, duda, cuadro, comanda, grab, filete, vapor, fuera } from '../plantilla.mjs';
import { SABORES, FAMILIAS, TALLAS, EXTRAS } from '../datos.mjs';
const N = Object.fromEntries(SABORES);
const talla = ([v, [n, e, a, b]], i) => `<label class="talla"><input type="radio" name="talla" value="${v}"${i ? '' : ' checked'}><b>${n}</b><span>De ${a} a ${b} raciones</span><strong>${e} €</strong></label>`;
const op = (n, v, t, c) => `<label class="op"><input type="radio" name="${n}" value="${v}"${c ? ' checked' : ''} data-n="${t}"><span>${t}</span></label>`;
const PARA = { P: 'Una cena en casa, un almuerzo de oficina entre pocos o el capricho de un domingo. Cabe en la nevera, si es que sobra.', M: 'Un cumpleaños en familia o la reunión del departamento. Es la que resuelve casi todo cuando son más de diez.', G: 'La mesa entera. Es la de los vídeos: hacen falta dos manos, un plato enorme y no dudar para darle la vuelta.' };
export default { archivo: 'tortillas.html', id: 'tortillas', titulo: 'Encargar tortilla en Las Palmas: 3 tamaños y 21 sabores | La Tasquita de Jane', desc: 'Encarga tu tortilla de 4 a 24 raciones desde 18 €. Trufa, almogrote, chorizo de Teror, plátano canario y 17 sabores más. Recogida en General Vives 51.',
cuerpo: `
<section class="pedido madera" id="pedido">
 <div class="muestra"><div class="fija"><h1>Encarga tu tortilla</h1><p class="rot">Con tu nombre en la etiqueta</p>
  <div class="plato-pedido">${img('t-hero', '', 'loading="eager"')}<span class="etiqueta" aria-hidden="true">Tu nombre aquí</span>${vapor}</div><p class="total"><span></span><b></b></p></div></div>
 <form class="hoja" novalidate>
  <p class="entrada">Elige tamaño, sabor y día. Al terminar se abre WhatsApp con el encargo escrito y tú lo envías.</p>
  <fieldset><legend>Tamaño</legend><div class="tallas">${Object.entries(TALLAS).map(talla).join('')}</div></fieldset>
  <fieldset><legend>Sabor</legend>${FAMILIAS.map(([h, l], i) => `<h3 class="subfam">${h}</h3><div class="ops">${l.map((v, j) => op('sabor', v, N[v], !i && !j)).join('')}</div>`).join('')}<p class="nota">¿No ves el tuyo? Escríbelo en el mensaje de WhatsApp: también las hacen al gusto.</p></fieldset>
  <fieldset><legend>¿Le añades algo?</legend><div class="ops">${Object.entries(EXTRAS).map(([v, [n, e]], i) => op('extra', v, n + (e ? `, ${e} €` : ''), !i)).join('')}</div>
   <div class="campo" id="campo-gusto" hidden><label for="gusto">¿Qué ingrediente?</label><input id="gusto" name="gusto" maxlength="60"></div></fieldset>
  <fieldset><legend>Recogida</legend><div class="dos"><div class="campo"><label for="fecha">Día</label><input type="date" id="fecha" name="fecha" required></div><div class="campo"><label for="nombre">A nombre de</label><input id="nombre" name="nombre" maxlength="24" autocomplete="given-name"></div></div><p class="nota">Piden dos días de antelación. Si te corre prisa, llama al 642 606 545.</p></fieldset>
  <p class="fallo" role="alert"></p><button class="boton grande">${ico('wa')}Encargar por WhatsApp</button>
  <p class="nota">Los precios son los de la tortilla de cebolla; otros sabores pueden variar. El total te lo confirman ellas.</p>
 </form>
</section>

<section class="sec negra"><div class="ancho"><div class="encab"><div><h2>¿Qué tamaño pido?</h2><p class="rot">Mejor que sobre un trozo para mañana</p></div><p class="entrada">Cuenta una ración por persona si hay más cosas en la mesa. Si la tortilla es la comida, sube un tamaño.</p></div>
 <div class="tamanos">${['P', 'M', 'G'].map((k, i) => { const [n, e, a, b, p] = TALLAS[k]; return `<div>${grab('entera', [210, 300, 420][i], 1)}<h3>${n}</h3><strong>${e} €</strong><p><b>De ${a} a ${b} raciones, ${p}.</b></p><p>${PARA[k]}</p></div>`; }).join('')}</div>
 <p class="tras">Sobre ese precio, un ingrediente más son 5 €, el chorizo ibérico 12 € y el jamón ibérico 20 €. <a href="index.html#cuantos">Si son muchos, calcula aquí la combinación.</a></p></div></section>

<section class="sec barril"><div class="ancho"><div class="hoja">
 <div class="sello">${grab('trozo', 250)}<div><h2>Cómo acertar con el sabor</h2><p class="rot">Según Cristina, que las presenta una a una</p></div></div>${filete}
 <dl class="fichas"><div><dt>Cebolla</dt><dd>Lo clásico de toda la vida. Es la que nunca falla cuando no conoces los gustos de todos, y la que marca el precio de la tarifa.</dd></div><div><dt>Lomo y bacon</dt><dd>Si quieres algo con más carácter. Buena para llevar a una comida donde la tortilla no va de acompañante.</dd></div><div><dt>Almogrote</dt><dd>El queso curado con mojo de La Gomera, dentro de la tortilla. Para «quien sabe lo que es comer», dicen ellas.</dd></div><div><dt>Ajo y perejil</dt><dd>Para quien cuida cada detalle. Sencilla y con olor a cocina de casa.</dd></div><div><dt>Salchichas</dt><dd>Tiene su historia: Cristina la hace, pero no la prueba. Se fía de lo que dicen los demás, y dicen que sí.</dd></div><div><dt>Pata asada</dt><dd>La próxima. Alguien la pidió, les sorprendió y ahora no pueden dejar de pensar en ella. Pregunta si ya ha salido.</dd></div></dl>
 <p style="margin-top:2rem"><a class="enlace" href="https://www.instagram.com/reel/DZsnnsECbK3/" ${fuera}>Ver el vídeo de los sabores en Instagram</a><br><a class="enlace" href="que-tortilla-eres.html">¿Sigues dudando? Haz el test: qué tortilla eres</a></p></div></div></section>

<section class="sec madera"><div class="ancho"><div class="encab"><div><h2>Del mensaje a tu mesa</h2><p class="rot">Así viaja tu encargo por la cocina</p></div><p class="entrada">No hay formularios que se pierden: hay una lista de papel pegada en la pared, y tu nombre está en ella.</p></div>
 <ul class="comandas">${comanda('Escribe con dos días', 'Manda tamaño, sabor y día desde esta página, o llama. En fechas señaladas, cuanto antes: las bandejas se llenan y se vacían casi al mismo tiempo.', 0, 1)}${comanda('Espera su respuesta', 'Te confirman sabor, precio y hora. Hasta que no contesten, no está encargada.', 0, 2)}${comanda('La hacen esa madrugada', 'Tu nombre va en la lista de la pared, y tu tortilla sale del fuego ese mismo día, no el anterior.', 0, 3)}${comanda('Ven a por ella', 'Te espera envuelta y con la etiqueta en General Vives, 51. También sábados y domingos, a la hora que acuerden.', 0, 4)}</ul></div></section>

<section class="sec negra"><div class="ancho"><div class="encab"><div><h2>Una mañana de encargos</h2><p class="rot">Antes de que abra la puerta</p></div></div><div class="trio">
 ${cuadro('filas', 'Tortillas de encargo sobre las mesas', 'Las mesas hacen de mostrador')}
 ${cuadro('connombre2', 'Tortilla envuelta con la etiqueta de quien la recoge', 'Esta ya tiene dueño')}
 ${cuadro('variedad', 'Tortillas de distintos sabores sobre la mesa, cada una de un color', 'Cada color, un sabor')}</div></div></section>

<section class="sec madera"><div class="ancho"><div class="hoja"><div class="par arriba estrecha"><div><h2>Dudas de siempre</h2><p class="rot">Lo que más preguntan</p>${grab('sarten', 260).replace('class="grab"', 'class="grab al-pie"')}</div><div class="dudas">
 ${duda('¿Hacen tortillas sin cebolla?', 'Sí, con cebolla o sin ella. Dilo en el mensaje de WhatsApp y te contestan.')}
 ${duda('¿Puede ser mitad de un sabor y mitad de otro?', 'Pregúntales al encargar. Si son muchos, suele salir mejor pedir dos tortillas de tamaños distintos: hay más variedad y se reparten mejor.')}
 ${duda('¿Puedo recogerla un domingo?', 'Sí. Los fines de semana el bar no abre al público, pero los encargos se entregan. Queda la hora con ellas por WhatsApp.')}
 ${duda('¿Puedo probar un trozo antes de encargar?', 'Claro. De lunes a viernes, de 7:00 a 17:00, la vitrina tiene tortillas del día y te cortan de la que quieras.')}
 ${duda('La necesito para mañana, ¿hay algo que hacer?', 'Llama al 642 606 545. No lo prometen, pero si queda hueco o alguna hecha, te lo dicen al momento.')}
 ${duda('¿Cambia el precio según el sabor?', 'Puede cambiar. La tarifa publicada es la de cebolla. Con ingredientes más caros, como el ibérico, el suplemento va aparte, y el total te lo confirman antes de cerrar el encargo.')}
 ${duda('Tengo una alergia, ¿qué hago?', 'Cuéntalo al encargar, antes de confirmar el sabor. La tortilla siempre lleva huevo, y en la misma cocina se trabaja con lácteos, gluten, pescado y marisco.')}
</div></div></div></div></section>` };
