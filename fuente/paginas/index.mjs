import { ico, img, foto, vid, reels, tarjeta, comanda, cuadro, grab, filete, vapor, fuera } from '../plantilla.mjs';
import { SABORES, FAMILIAS, CIFRAS, IG, MAPA, PRECIOS, WA, TEL } from '../datos.mjs';
const avisos = ['Encargos en el ' + TEL, 'Menú casero distinto cada día, ' + PRECIOS.menu, 'Diez pulguitas y la siguiente es gratis', 'De lunes a viernes, de 7:00 a 17:00', 'Fines de semana, recogida de encargos', 'Sigue a @latasquitadejane'];
const tanda = avisos.map((a) => `<span>${a}</span>`).join(''), N = Object.fromEntries(SABORES);
const DICEN = ['Las que nadie discute. Si no conoces los gustos de la mesa, empieza por aquí.', 'Queso con mojo de La Gomera, chorizo de Teror y plátano de la tierra.', 'Contundentes. Con un trozo y un café llegas de sobra al mediodía.', 'Para los que se quedan con el borde del plato.', 'Las dos que saben a mar.'];
const fam = (i) => { const [h, l] = FAMILIAS[i]; return `<div><h3>${h}</h3><p>${DICEN[i]}</p><ul>${l.map((k) => `<li><a href="tortillas.html?sabor=${k}">${N[k]}</a></li>`).join('')}</ul></div>`; };
export default { archivo: 'index.html', id: 'inicio', titulo: 'La Tasquita de Jane | Tortillas por encargo en Las Palmas', desc: 'Tortillas recién hechas en 21 sabores, de 4 a 24 raciones, desayunos y menú casero en General Vives 51, Las Palmas de Gran Canaria. Encargos: 642 606 545.',
cuerpo: `
<section class="portada sec espuma"><div class="ancho">
 <div><h1>Aquí se viene por la tortilla</h1>
  <p class="rot">Alta, dorada y con la papa entera</p>
  <p class="entrada">Cristina enciende el fuego a las cuatro de la mañana. A las siete ya están en la vitrina: un trozo con el café, o una entera para llevar a casa con tu nombre puesto.</p>
  <p>Se hacen en tres tamaños y en 21 sabores, de la de cebolla de siempre a la de almogrote o la de plátano canario. La pequeña cuesta 18 € y da para cuatro o seis. La grande pesa casi nueve kilos, da para veinticuatro y hay que verla dar la vuelta.</p>
  <div class="botones"><a class="boton" href="tortillas.html">Encargar una tortilla</a><a class="boton linea" href="carta.html">Ver la carta</a></div>
  <div class="hoy-bar"><p class="estado" data-estado></p><p><a href="${MAPA}" ${fuera}>C/ General Vives, 51</a></p><p><a href="tel:+34642606545">${TEL}</a></p></div></div>
 <div class="servida"><div class="vuelo"><span class="giro">${img('t-hero', 'Tortilla de papas entera, dorada, servida sobre la tapa de un barril', 'loading="eager" fetchpriority="high"')}${img('t-mediana', '', 'loading="eager"')}</span></div>${vapor}<span class="etiqueta" aria-live="polite">Lleva tu nombre<br>cuando la encargas</span><button class="dar" type="button">Dale la vuelta</button></div>
</div></section>

<section class="sec negra"><div class="ancho">
 <div class="par ancha"><div><h2>Veintiún sabores, y el que se te ocurra</h2>
  <p class="rot">Papa, huevo y, a partir de ahí, lo que tú quieras</p>
  <p class="entrada">Todas empiezan igual: papas peladas a mano, huevos batidos y el fuego encendido de madrugada. Lo que cambia es lo que va dentro.</p>
  <p>Unas son las de siempre y otras nacen porque un cliente las pide y a ellas les da por probar. Toca la que te guste y te la dejamos elegida en el encargo. Y si entre las veintiuna no está la tuya, dilo en el mensaje.</p></div>
  ${foto('corteplato', 'Tortilla abierta por la mitad: se ve la papa entera por dentro', '', 'rueda')}</div>
 <div class="sabores">${[0, 2, 1, 3, 4].map(fam).join('')}</div>
 <ul class="comandas">${comanda('Si buscas lo de siempre', 'La de cebolla, el clásico de toda la vida. Es la que marca la tarifa y la que gusta a la mesa entera.', ['entera', 170])}${comanda('Si quieres más carácter', 'La de lomo y bacon, para cuando la de siempre se te queda corta. También la de chistorra, si vas con hambre.', ['sarten', 116])}${comanda('Si eres de aquí', 'La de almogrote, que ellas recomiendan a «quien sabe lo que es comer». Queso curado, mojo y nada de timidez.', ['trozo', 130])}${comanda('Si no la ves', 'Pídela. La de pata asada nació así: alguien la pidió, les sorprendió y ahora no se la quitan de la cabeza.', ['barril', 122])}</ul>
</div></section>

<section class="sec madera"><div class="ancho par ancha">
 <div class="hoja"><h2>Nueve kilos y una sola vuelta</h2><p class="rot">Si dudas, se cae</p>
  <p class="capital" style="margin-top:1.4rem">Hay un segundo, justo antes del giro, en el que todo podría salir mal. Un plato encima de la sartén, se respira, se agarra fuerte y se gira. Lo hacen cada madrugada y todavía contienen la respiración cuando llega el momento.</p>
  <p>Eso pasa cada madrugada en una cocina pequeña de General Vives, y es lo que ha llevado sus vídeos a millones de pantallas. El resto del día, esto es un bar de barrio donde te saludan por tu nombre y saben cómo tomas el café.</p>
  <dl class="horas"><div><dt>4:00</dt><dd>Se pelan las papas, se baten los huevos y se repasa la lista de encargos pegada en la pared.</dd></div><div><dt>7:00</dt><dd>Se abre la puerta. La vitrina está llena, la plancha caliente y ya hay gente esperando.</dd></div><div><dt>13:00</dt><dd>Sale el menú casero, distinto cada día, con tres primeros y tres segundos a elegir.</dd></div><div><dt>17:00</dt><dd>Se cierra al público. El local queda para quien lo haya reservado.</dd></div></dl>
  <a class="enlace" href="nosotras.html">Conoce a Cristina, a Jane y al equipo</a></div>
 ${vid('vuelta', 'Una tortilla de nueve kilos en el momento de darle la vuelta', 'vuelta', 'cuadro')}
</div></section>

<section class="sec negra" id="cuantos"><div class="ancho">
 <div class="cuenta"><div><h2><label for="gente">¿Cuántos van a comer?</label></h2><p class="rot">Ni te quedes corto ni comas tortilla tres días</p><p>Mueve la barra y te decimos qué tortillas pedir y cuánto cuestan, buscando siempre la combinación más barata que llega para todos.</p></div>
  <div class="mando"><output for="gente" id="gente-n">40</output><input type="range" id="gente" min="2" max="60" value="40"></div></div>
 <div class="mesa" aria-hidden="true"></div>
 <div class="resultado"><p id="gente-r" role="status"></p><a class="boton" id="gente-wa" ${fuera} href="${WA('Hola, quiero encargar tortillas.')}">${ico('wa')}Encargar por WhatsApp</a></div>
 <p class="nota">Contando una ración por persona. Precios de la tortilla de cebolla; otros sabores pueden variar. El total te lo confirman ellas.</p>
</div></section>
<div class="avisos"><div class="cinta"><div>${tanda}</div><div aria-hidden="true">${tanda}</div></div><button type="button" class="pausa-cinta">Parar</button></div>

<section class="sec barril"><div class="ancho">
 <div class="encab"><div><h2>Y si vienes a la barra</h2><p class="rot">De siete a cinco hay algo para cada rato</p></div><p class="entrada">Aquí se entra con prisa y se sale habiendo contado media vida. Elige la hora y pide como en casa.</p></div>
 <div class="momentos">
  <div class="hoja chica">${img('plato', 'Desayuno con huevos fritos, aguacate, beicon y pan tostado')}<span class="chapa">${PRECIOS.desayuno}</span><h3>El desayuno</h3><p>Zumo de naranja natural, una pulguita y tu café o cortado. Es el de los que entran a trabajar y no quieren empezar el día con una galleta.</p><p>Si traes más hambre, hay platos con huevos fritos, aguacate y tostadas, o un buen trozo de tortilla con pan.</p></div>
  <div class="hoja chica">${img('pulgajamon', 'Pulguita de jamón y queso tierno')}<h3>La pulguita</h3><p>«No debería depender de lo que hay en la vitrina, sino de lo que tú tienes ganas de comer». Dilo en la barra y te la montan en el momento.</p><p>Jamón, queso tierno, tortilla, pollo mechado, membrillo… Con diez selladas en la tarjeta, la siguiente es gratis.</p></div>
  <div class="hoja chica">${img('garbanzos', 'Cazuela de garbanzos con chorizo')}<span class="chapa">${PRECIOS.menu}</span><h3>El menú</h3><p>Primero, segundo, pan, bebida y postre o café. Potajes, cremas, ropa vieja, pescado a la portuguesa: comida de la que se moja pan.</p><p>Cambia todos los días. Y si solo tienes media hora, hay plato único por ${PRECIOS.unico}.</p></div>
 </div>
 <div class="botones" style="margin-top:2.6rem"><a class="boton negro" href="carta.html">Ver la carta entera</a><a class="boton linea" href="${WA('Hola, ¿qué hay hoy de menú?')}" ${fuera}>${ico('wa')}Preguntar el menú de hoy</a></div>
</div></section>

<section class="sec coral reto"><div class="ancho par estrecha">${grab('trozo', 400)}<div><h2>¿Qué tortilla eres?</h2><p class="rot">Tres preguntas y salimos de dudas</p><p class="entrada">Hay quien es de cebolla de toda la vida y quien lleva un almogrote dentro sin saberlo. Contesta tres preguntas, te decimos tu sabor y se lo mandas a quien se come siempre el último trozo.</p><div class="botones"><a class="boton negro" href="que-tortilla-eres.html">Hacer el test</a></div></div></div></section>

<section class="sec madera"><div class="ancho">
 <div class="encab"><div><h2>@latasquitadejane</h2><p class="rot">La cocina por dentro, con el delantal puesto</p><p class="entrada">El giro, las madrugadas, las bromas de Pili y Mili y el sabor nuevo de la semana. ${CIFRAS.ig} personas las siguen en Instagram y ${CIFRAS.fb} en Facebook. El menú de cada día lo cuelgan en las historias.</p></div><div class="botones"><a class="boton" href="${IG}" ${fuera}>${ico('ig')}Seguir en Instagram</a></div></div>
 ${reels(6)}<p class="tras"><a class="enlace" href="escaparate.html">Ver los doce vídeos</a></p>
</div></section>

<section class="partida negra"><figure>${img('mesa', 'Mesa larga montada en el salón para una celebración')}</figure>
 <div><h2>El salón, para los tuyos</h2><p class="rot">Cierran el local y se quedan ustedes</p><p>Cumpleaños, comuniones, cenas de empresa o esa comida familiar que en casa no cabe. Por la tarde o en fin de semana, La Tasquita se cierra para tu grupo.</p><p>Eliges los platos de su carta para grupos, ellas ponen la mesa y, si quieres, traen decorador para los globos y las flores. Y si prefieres celebrarlo en otro sitio, te preparan las bandejas para llevar.</p><div class="botones"><a class="boton" href="celebraciones.html">Ver celebraciones</a></div></div></section>

<section class="sec coral"><div class="ancho par"><div><h2>Al que repite se le nota</h2><p class="rot">Pide tu tarjeta en la barra</p><p class="entrada">Te la sellan en cada visita, y cuando la completas te llevas lo tuyo.</p><p>Con diez pulguitas, la siguiente es gratis. Con diez menús, el número once te cuesta ${PRECIOS.once} en vez de ${PRECIOS.menu}. Cabe en la cartera, no caduca en vacaciones y no hay que bajarse ninguna aplicación.</p></div>${tarjeta('Menú del día', `El nº 11, por ${PRECIOS.once}`)}</div></section>

<section class="sec barril"><div class="ancho"><div class="encab"><div><h2>Lo que se cuenta de ellas</h2><p class="rot">Guardado, como los recortes de la abuela</p></div></div><div class="recortes">
 <div class="recorte"><h3>La Provincia</h3><b>Un local pequeño con la vitrina llena</b><p>En julio de 2026 el periódico les dedicó un reportaje. Contaba cómo cada mañana llenan la vitrina de tortillas de almogrote, de perejil o de salchicha, además de su menú diario.</p></div>
 <div class="recorte"><h3>Televisión Canaria</h3><b>Las tortillas, a la báscula</b><p>El programa «Una Hora Menos» las visitó en junio de 2026. Las pesaron ante la cámara: la mayor se acercó a los nueve kilos.</p></div>
 <div class="recorte"><h3>Google</h3><b>50 de 66, con cinco estrellas</b><p>Son las reseñas del último año. Lo que más se repite: la variedad de tortillas y el trato.</p><a class="enlace" href="${MAPA}" ${fuera}>Leer las reseñas</a></div></div></div></section>

<section class="partida madera vuelta"><div><h2>Busca los dos barriles</h2><p class="rot">En la esquina con Martínez de Escobar</p><p>Están sobre la puerta, junto a las letras doradas, en el 51 de General Vives. Santa Catalina, a pie de calle. Cuando se abre la puerta, a las siete, ellas llevan ya tres horas de sartenes.</p><p>De lunes a viernes se abre de 7:00 a 17:00. Los sábados y domingos solo se entregan encargos y se hacen celebraciones reservadas.</p><div class="botones"><a class="boton" href="${MAPA}" ${fuera}>Cómo llegar</a><a class="boton linea" href="tel:+34642606545">Llamar al ${TEL}</a></div></div><figure>${img('fachadanoche', 'La fachada de La Tasquita de Jane encendida de noche')}</figure></section>` };
