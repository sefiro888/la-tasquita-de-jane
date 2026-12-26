import { ico, img, foto, tarjeta, duda, cuadro, grab, filete, fuera } from '../plantilla.mjs';
import { WA, IG, PRECIOS, TALLAS, MENUS, TEL } from '../datos.mjs';
const ING = ['Jamón serrano', 'Queso tierno', 'Tortilla de papas', 'Tortilla francesa', 'Chorizo', 'Pollo mechado', 'Guacamole', 'Membrillo', 'Sobrasada', 'Cebolla caramelizada', 'Tomate', 'Huevo', 'Calabacín', 'Vegetal con atún'];
const l = (n, d, p) => `<li><span class="que"><b>${n}</b>${d ? `<span>${d}</span>` : ''}</span>${p ? `<i aria-hidden="true"></i><strong>${p}</strong>` : ''}</li>`;
const PARTES = [['desayunos', 'Desayunos'], ['pulguita', 'Pulguitas'], ['tortilla', 'Tortilla'], ['menu', 'Menú del día'], ['picar', 'Para picar'], ['dulce', 'Postres'], ['tarjeta', 'Tarjeta']];
const PLATOS = [
  ['gambaspapas', 'Gambas con papas', 'Gambas doradas sobre papas en rodajas, para compartir y mojar pan.'],
  ['berenjenas', 'Berenjenas con miel', 'Bastones rebozados, crujientes, con hilo de miel por encima.'],
  ['calamares', 'Calamares saharianos', 'Con papas fritas. Están también en su carta para grupos.'],
  ['costillas', 'Costillas a la barbacoa', 'También salen a menudo en el menú del día.'],
  ['pulpo', 'Pulpo', 'A la gallega o frito, según el día.'],
  ['huevosrotos', 'Huevos rotos', 'Con papas. Unas veces con chistorra, otras con jamón serrano.'],
  ['croquetasbarra', 'Croquetas', 'Variadas. Han salido también de cangrejo y gambas.'],
  ['carnecabra', 'Carne con papas y ajos', 'A la plancha, con ajo dorado por encima.'],
  ['gambas', 'Gambas al ajillo', 'En su sartén, recién apartadas del fuego.'],
  ['chorizo', 'Chorizo parrillero', 'Servido en pizarra, para ir pinchando.'],
  ['ensaladillarusa', 'Ensaladilla', 'En cazuela de barro. La que más se repite entre los primeros del menú.'],
  ['padron', 'Pimientos de Padrón', 'Con sal gorda y una copa al lado.'],
  ['cogollos', 'Ensalada de cogollos', 'En platos para el centro de la mesa.'],
  ['brocheta', 'Brochetas', 'De carne con pimiento y cebolla.'],
  ['tequenos', 'Tequeños', 'Palitos de queso fritos, con su salsa.'],
  ['montaditos', 'Montaditos', 'Surtidos, cada uno con lo suyo.'],
];
const TIPOS = [
  ['De cuchara', /^(Caldo|Garban|Crema|Potaje|Sopa)/], ['Ensaladas y platos fríos', /^(Salpic|Tomates|Ensalad|Judías|Huevos rellenos)/], ['Arroz y pasta', /^(Moros|Arroz|Espag|Macarr|Lasaña)/],
  ['Pescado', /^(Pota |Atún|Pescado|Tacos)/], ['Huevos y croquetas', /^(Huevos rotos|Croquetas)/], ['Verduras y plancha', /^(Revuelto|Salteado|Pimientos|Queso|Pisto)/], ['Carne', /./],
];
const cuenta = {}; MENUS.flat(2).forEach((p) => { cuenta[p] = (cuenta[p] || 0) + 1; });
const grupos = TIPOS.map(([h]) => [h, []]);
Object.keys(cuenta).sort((a, b) => cuenta[b] - cuenta[a] || a.localeCompare(b, 'es')).forEach((p) => grupos[TIPOS.findIndex(([, r]) => r.test(p))][1].push(p));

export default { archivo: 'carta.html', id: 'carta', titulo: 'Carta: desayunos, pulguitas, tortillas y menú del día | La Tasquita de Jane', desc: 'La carta de La Tasquita de Jane con precios: desayuno 5,50 €, menú del día 13,95 €, tortillas desde 18 €, pulguitas al gusto y platos para picar en Las Palmas.',
cuerpo: `
<section class="sec madera tablon"><div class="ancho"><div class="placa">
 <div class="placa-cab">${img('logo-claro', 'Logotipo de La Tasquita de Jane', 'loading="eager"')}<div><h1>La carta</h1><p class="entrada">Cocina de casa, hecha en el día. Se desayuna desde las siete, se almuerza de menú y, a cualquier hora, hay tortilla. Lo que sale para picar cambia de un día a otro.</p></div></div>
 <div class="columnas">
  <div><h2>Por la mañana</h2><ul class="precios">${l('Desayuno', 'Zumo natural, pulguita y café o cortado', PRECIOS.desayuno)}${l('Pulguita a tu gusto', 'Tú dices qué lleva y te dan el precio', '')}${l('Trozo de tortilla con pan', 'De las que haya ese día en la vitrina', '')}${l('Café, cortado o barraquito', 'El equipo se formó como barista en 2026', '')}</ul></div>
  <div><h2>A mediodía</h2><ul class="precios">${l('Menú del día', 'Primero, segundo, pan, bebida y postre o café', PRECIOS.menu)}${l('Plato único', 'Para quien va con el tiempo justo', PRECIOS.unico)}${l('El menú nº 11', 'Con la tarjeta de fidelidad completa', PRECIOS.once)}${l('Para picar', 'Pregunta en la barra qué ha salido hoy', '')}</ul></div>
  <div><h2>Tortillas enteras</h2><ul class="precios">${['P', 'M', 'G'].map((k) => l(TALLAS[k][0], `De ${TALLAS[k][2]} a ${TALLAS[k][3]} raciones`, TALLAS[k][1] + ' €')).join('')}${l('Un ingrediente más', '', '+5 €')}${l('Con chorizo ibérico', '', '+12 €')}${l('Con jamón ibérico', '', '+20 €')}</ul></div>
 </div>
 <p class="nota">Lo que aparece sin precio te lo dicen en la barra o en el <a href="tel:+34642606545">${TEL}</a>. La tarifa de tortillas es la de cebolla; otros sabores pueden variar. Si tienes alguna alergia, avisa antes de pedir.</p>
</div></div></section>

<nav class="indice" aria-label="Partes de la carta"><ul class="ancho">${PARTES.map(([k, t]) => `<li><a href="#${k}">${t}</a></li>`).join('')}</ul></nav>

<section class="sec barril" id="desayunos"><div class="ancho">
 <div class="encab"><div><h2>Desayunos</h2><p class="rot">Buenos días, ¿lo de siempre?</p></div><p class="entrada">Entras, saludas y, mientras te hacen el café, ya estás contando cómo va la mañana. Desde las siete, y sin mirar el reloj de nadie.</p></div>
 <div class="momentos">
  <div class="hoja chica">${img('desayuno', 'Pulguita de tomate con zumo de naranja y café')}<span class="chapa">${PRECIOS.desayuno}</span><h3>El desayuno</h3><p>Zumo de naranja natural, una pulguita y café o cortado. Es lo que piden los que entran con el tiempo contado y aun así quieren desayunar sentados.</p><p>La pulguita la eliges tú: la que veas en la vitrina o la que se te antoje.</p></div>
  <div class="hoja chica">${img('huevosjamon', 'Plancha con huevos fritos, jamón, aguacate y pan tostado')}<h3>Huevos, jamón y tostadas</h3><p>Dos huevos fritos, jamón, aguacate y pan tostado, con el café al lado.</p><p>Para los que no perdonan, o para los que saben que hoy no van a poder parar a almorzar.</p></div>
  <div class="hoja chica">${img('pinchocafe', 'Trozo de tortilla con pan y un cortado')}<h3>Trozo de tortilla</h3><p>Alto, jugoso y con su pan. Parece pequeño hasta que lo tienes delante.</p><p>Pregunta qué sabores han salido esta mañana: casi nunca hay solo uno.</p></div>
 </div>
 <div class="hoja bebidas">
  <div>${grab('cafe', 190)}<h3>El café</h3><p class="rot">Con su crema y sin prisas</p><p>Solo, cortado o con leche. En abril de 2026 el equipo se fue a hacer un curso de barista con Café Candelas, así que fíjate en el dibujo de la crema antes de meter la cuchara.</p></div>
  <div>${grab('barraquito', 180)}<h3>El barraquito</h3><p class="rot">El café que se toma por capas</p><p>Leche condensada, café y espuma, con su canela por encima. Es de Canarias y aquí lo ponen en vaso, para que se vean los pisos. Se remueve al final o no se remueve: en eso no se mete nadie.</p></div>
  <div>${grab('zumo', 170)}<h3>El zumo</h3><p class="rot">De naranja, y de naranjas</p><p>Exprimido, servido en el vaso de la casa, con el barril y el nombre puestos. Entra en el precio del desayuno, al lado de la pulguita y del café.</p></div>
 </div>
</div></section>

<section class="sec madera" id="pulguita"><div class="ancho par arriba ancha">
 <div class="hoja"><div class="sello">${grab('pulguita', 210)}<div><h2>Pulguitas a tu gusto</h2><p class="rot">Tú mandas, ellas montan</p></div></div>
  <p class="entrada" style="margin-top:1.6rem">Aquí no trabajan con una lista cerrada. Cada mañana llenan la vitrina, y si entre todas no está la tuya, te la hacen.</p>
  <p>Marca lo que te apetece y mándala por WhatsApp para saber el precio, o dila tal cual en la barra.</p>
  <div class="ops">${ING.map((n) => `<label class="op"><input type="checkbox" name="ing" value="${n}"><span>${n}</span></label>`).join('')}</div>
  <p class="frase mano" role="status"></p><a class="boton negro" id="pulga-wa" ${fuera} hidden>${ico('wa')}Pedirla por WhatsApp</a></div>
 <div>${cuadro('mostrador', 'Vitrina con pulguitas de pan recién hechas', 'La vitrina, a primera hora')}<p style="margin-top:1.4rem">De jamón, de queso, de tortilla, de pollo, vegetales. Con diez selladas en tu tarjeta, la siguiente es gratis, así que conviene pedir la tarjeta el primer día.</p></div>
</div></section>

<section class="sec negra" id="tortilla"><div class="ancho par">
 ${foto('trozo', 'Trozo de tortilla alto y jugoso junto a un cortado', '', 'rueda')}
 <div><h2>La tortilla</h2><p class="rot">Por la que se viene</p><p class="entrada">Ni seca ni deshecha. Dorada por fuera, jugosa por dentro y con la papa entera, que se nota al cortarla.</p>
  <p>En la vitrina hay varias cada día y te cortan un trozo de la que quieras. Las enteras se encargan con dos días y se recogen envueltas, con tu nombre en la etiqueta. Hay 21 sabores, tres tamaños y siempre se puede pedir algo que no esté en la lista.</p>
  <p class="mano" style="color:var(--oro)">Un día cualquiera: «Hoy nuestras tortillas especiales son de atún, puerros y chorizos».</p>
  <div class="botones"><a class="boton" href="tortillas.html">Encargar una entera</a></div></div>
</div></section>

<section class="sec madera" id="menu"><div class="ancho">
 <div class="par arriba"><div><h2>El menú del día</h2><p class="rot">Comida de la que se moja pan</p><p class="entrada">Tres primeros y tres segundos a elegir, con pan, bebida y postre o café, por ${PRECIOS.menu}. Mañana, otros seis.</p>
  <p>Lo piensan para que te siente bien: algo de cuchara, algo fresco, carne, pescado. «Hay una diferencia entre comer y comer bien, y se nota en cómo te sientes tres horas después».</p>
  <p>El de hoy lo cuelgan en las historias de Instagram y lo escriben en la pizarra de la puerta. En esta tienes doce que ya han servido, para que te hagas una idea.</p>
  <div class="botones"><a class="boton" href="${WA('Hola, ¿qué hay hoy de menú?')}" ${fuera}>${ico('wa')}Preguntar el de hoy</a><a class="boton linea" href="${IG}" ${fuera}>${ico('ig')}Ver sus historias</a></div></div>
  <div><div class="pizarra"><div id="menu-hoja" aria-live="polite"></div><p class="pie-menu">Pan, bebida y postre o café, ${PRECIOS.menu}</p></div>
   <div class="numeros" role="group" aria-label="Menús que ya han servido">${MENUS.map((_, i) => `<button type="button" data-m="${i}" aria-label="Menú ${i + 1}">${i + 1}</button>`).join('')}<button class="enlace" type="button" id="otro-menu">Ver otro menú</button></div></div></div>
 <div class="hoja" style="margin-top:clamp(3.5rem,7vw,6rem)"><div class="encab"><div><h2>Lo que ha pasado por la pizarra</h2><p class="rot">Busca el tuyo</p></div><p class="entrada">Los ${Object.keys(cuenta).length} platos de esos doce menús, juntos. Si tu favorito está aquí, pregunta cuándo vuelve.</p></div>
 <div class="repertorio">${grupos.map(([h, a]) => `<div><h3>${h}</h3><ul>${a.map((p) => `<li>${p}${cuenta[p] > 2 ? ` <small>(${cuenta[p]} veces)</small>` : ''}</li>`).join('')}</ul></div>`).join('')}</div></div>
</div></section>

<section class="sec negra" id="picar"><div class="ancho"><div class="encab"><div><h2>Para picar</h2><p class="rot">Al centro y sin repartir turnos</p></div><p class="entrada">Raciones para poner en medio. No salen todas el mismo día: pregunta en la barra qué hay hoy, o pídelas para un grupo.</p></div>
 <ul class="bodegon">${PLATOS.map(([f, n, d]) => `<li><button type="button">${img(f, n)}<b>${n}</b><span>${d}</span></button></li>`).join('')}</ul>
 <p class="tras"><a class="enlace" href="celebraciones.html">Ver la carta completa para grupos</a></p></div></section>

<section class="sec barril" id="dulce"><div class="ancho"><div class="encab"><div><h2>Y de postre</h2><p class="rot">Siempre queda un hueco</p></div><p class="entrada">El postre entra en el menú; si prefieres café, lo cambias. Estos son algunos de los que han pasado por la vitrina.</p></div>
 <div class="momentos">
  <div class="hoja chica">${img('tarta', 'Porciones de tarta casera')}<h3>Tarta casera</h3><p>Cortada en porciones altas, con crocante por encima. De las que se piden «para compartir» y luego nadie comparte.</p></div>
  <div class="hoja chica">${img('tartachoco', 'Porciones de tarta de chocolate')}<h3>Tarta de chocolate</h3><p>Con hilo de chocolate por encima, por si el de dentro no bastaba. Con un cortado al lado.</p></div>
  <div class="hoja chica">${img('bizcocho', 'Bizcocho partido')}<h3>Bizcocho</h3><p>Alto y esponjoso. Más de media mañana que de sobremesa, pero aquí no se le piden explicaciones a nadie.</p></div></div>
 <p class="tras entrada">También sale coulant de chocolate, que se sirve tibio. Pregunta en la barra cuál hay hoy.</p></div></section>

<section class="sec coral" id="tarjeta"><div class="ancho"><div class="encab"><div><h2>La tarjeta de los que repiten</h2><p class="rot">Diez sellos y te toca</p></div><p class="entrada">Cabe en la cartera y te la sellan en cada visita. Pídela en la barra: hay de desayunos, de pulguitas y de menús.</p></div>
 <div class="tarjetas">${tarjeta('Pulguitas', 'La siguiente, gratis')}${tarjeta('Menú del día', `El nº 11, por ${PRECIOS.once}`)}</div></div></section>

<section class="sec madera"><div class="ancho"><div class="hoja"><div class="par arriba estrecha"><div><h2>Antes de pedir</h2><p class="rot">Pregunta sin miedo</p>${grab('sarten', 260).replace('class="grab"', 'class="grab al-pie"')}</div><div class="dudas">
 ${duda('¿Cómo sé qué hay hoy?', `Mira las historias de @latasquitadejane, escribe por WhatsApp o llama al ${TEL}. La pizarra de la puerta se cambia cada mañana.`)}
 ${duda('Tengo una alergia o una intolerancia', 'Dilo antes de pedir y te explican qué lleva cada plato. En la misma cocina se trabaja con huevo, gluten, lácteos, pescado y marisco, así que no des nada por hecho.')}
 ${duda('¿Se puede comer sin carne?', 'Casi todos los días hay cremas, ensaladas, revueltos o pisto, y varias tortillas son solo de huevo y verdura. Pregunta por los caldos de cuchara, que a veces llevan carne.')}
 ${duda('¿Puedo llevarme la comida?', 'Las tortillas y las pulguitas salen a diario para llevar. Para el menú, pregúntales en la barra.')}
 ${duda('¿Sirven cenas?', 'No. El bar cierra a las 17:00. A partir de esa hora solo se abre para grupos que hayan reservado.')}
</div></div></div></div></section>
<dialog class="visor" aria-label="Plato en grande"><img src="data:," alt=""><div><p><b></b><span></span></p><button type="button" class="antes">Anterior</button><button type="button" class="despues">Siguiente</button><button type="button" class="cerrar">Cerrar</button></div></dialog>` };
