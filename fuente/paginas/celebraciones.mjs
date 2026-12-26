import { ico, img, foto, vid, duda, cuadro, comanda, grab, filete, reels, fuera } from '../plantilla.mjs';
// De su propia carta de eventos, publicada en su ficha de Google
const SUG = [['Quesos y papas', ['Papas arrugadas', 'Queso a la plancha o frito', 'Hummus']], ['Carnes', ['Chorizo parrillero', 'Fingers de pollo', 'Dátiles con bacon', 'Solomillo de cerdo', 'Carne de cabra', 'Estofado de ternera', 'Albóndigas', 'Solomillo de ternera', 'Secreto ibérico', 'Codillo de cerdo', 'Ropa vieja']], ['Mariscos y pescado', ['Tacos de pescado', 'Mejillones al vapor', 'Tartaleta de cangrejo y piña', 'Salpicón de marisco', 'Aguacate con gambas', 'Pulpo a la gallega o frito', 'Gambas al ajillo', 'Calamares saharianos', 'Pescado a la portuguesa']], ['Verduras y ensaladas', ['Ensaladilla', 'Berenjenas rebozadas', 'Papas bravas', 'Tomate aliñado', 'Ensalada de cogollos', 'Huevos rellenos', 'Pimientos de Padrón', 'Pastel de verano', 'Pisto de verdura', 'Ensalada de pasta', 'Calabacín o champiñones salteados', 'Coliflor rebozada', 'Calabacín relleno']], ['Y siempre', ['Tortilla española', 'Empanadilla de atún']]];
const MOTIVOS = ['Cumpleaños', 'bautizos', 'primeras comuniones', 'aniversarios', 'bodas', 'orlas', 'despedidas', 'cenas de empresa', 'fiestas temáticas', 'una tarde entre amigas'];
export default { archivo: 'celebraciones.html', id: 'celebraciones', titulo: 'Celebraciones y catering en Las Palmas | La Tasquita de Jane', desc: 'Celebra en el local de La Tasquita de Jane o llévate el catering: tortillas, croquetas, sándwiches y pata asada. Presupuesto por WhatsApp sin compromiso.',
cuerpo: `
<section class="partida negra vuelta"><div><h1>Celébralo aquí</h1><p class="rot">Se cierra la puerta y empieza lo suyo</p><p class="entrada">Hay celebraciones que no caben en cualquier sitio. Esta casa se cierra para ti y los tuyos, con la mesa puesta, comida de verdad y nadie mirando el reloj.</p><p>Tú dices cuántos son, qué les gusta y cuánto quieren gastar. Ellas te montan el menú, el salón y, si hace falta, los globos.</p><div class="botones"><a class="boton" href="#presupuesto">Pedir presupuesto</a><a class="boton linea" href="#carta-grupos">Ver los platos</a></div></div><figure>${img('picoteo', 'Mesa de picoteo con jamón, pimientos de Padrón y tacos de tortilla', 'loading="eager"')}</figure></section>

<section class="sec barril"><div class="ancho"><div class="par arriba estrecha"><div><h2>Para lo que tengan que celebrar</h2><p class="rot">O para nada en concreto</p></div><div><ul class="motivos">${MOTIVOS.map((m) => `<li>${m}</li>`).join('')}</ul><p style="margin-top:1.4rem">Juntarte con la gente que quieres, sin motivo especial, también vale. Con una mesa larga y algo en medio, el resto sale solo.</p></div></div>
 <div class="modos">
  <div class="hoja chica">${img('mesa', 'Mesa larga montada en el salón')}<h3>El salón, en fin de semana</h3><p>Sábados y domingos el bar no abre al público, así que el local entero queda para tu grupo: la barra, el salón y la cocina trabajando solo para ustedes.</p><p>Se monta mesa larga o picoteo de pie, según cuántos sean.</p></div>
  <div class="hoja chica">${img('salon', 'El salón de La Tasquita')}<h3>Entre semana, desde las cinco</h3><p>«Cerramos a las cinco, pero eso no significa que la tarde tenga que terminar ahí».</p><p>Reservas y el salón sigue abierto solo para ustedes: la merienda de un cumpleaños, la salida del trabajo, una tarde de amigas.</p></div>
  <div class="hoja chica">${img('catering2', 'Tabla de quesos y bandejas de catering')}<h3>Para llevar, donde quieras</h3><p>Tortillas, croquetas, tablas de queso, sándwiches y pata asada, en bandejas.</p><p>Las recoges listas para poner en la mesa de casa o de la oficina. Tú pones los vasos y te quedas con el mérito.</p></div>
 </div></div></section>

<section class="sec madera tablon" id="carta-grupos"><div class="ancho"><div class="placa">
 <div class="placa-cab">${img('logo-claro', '')}<div><h2>La carta para grupos</h2><p class="rot">Todo al centro y a repartir</p><p class="entrada">Elijan entre estos platos o cuéntenles qué tienen en mente. No es una lista cerrada: si falta algo, se habla.</p></div></div>
 <div class="repertorio">${SUG.map(([h, l]) => `<div><h3>${h}</h3><ul>${l.map((x) => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>
 <p class="nota">Incluye una bebida por persona o barra libre de dos horas, según el menú que elijan. Las condiciones y el precio van en el presupuesto.</p></div></div></section>

<section class="sec negra"><div class="ancho par">
 ${cuadro('cuarenta', 'Globos de un cuarenta cumpleaños en el local', 'Un cuarenta cumpleaños, en el local', 'alta')}
 <div><h2>Qué entra y qué se añade</h2><p class="rot">Se habla antes y no hay sustos después</p><dl class="horas anchas" style="margin-top:2rem"><div><dt>El menú</dt><dd>Individual, con plato para cada uno, o de picoteo, con todo al centro. Se ajusta a lo que quieras gastar.</dd></div><div><dt>La bebida</dt><dd>Una por persona o barra libre de dos horas, según el menú que elijan.</dd></div><div><dt>La decoración</dt><dd>Trabajan con decorador para globos, números luminosos, flores y fiestas temáticas. Dilo al pedir presupuesto.</dd></div><div><dt>La tortilla</dt><dd>Entera, para cortarla delante de todos, o en tacos. Se elige sabor, igual que en los encargos.</dd></div></dl></div>
</div></section>

<section class="sec coral dicho cita"><div class="ancho">${grab('barril', 150)}<blockquote>«Son las dos y cuarto de la mañana y ya estamos aquí. Croquetas, tortillas, sándwiches, pensando en cada celebración que ustedes nos confían».</blockquote><p>Jane y Cristina, en Instagram</p></div></section>

<section class="sec negra"><div class="ancho"><div class="encab"><div><h2>Así han quedado otras</h2><p class="rot">Bandejas que han salido de esta cocina</p></div></div><div class="trio">
 ${cuadro('catering1', 'Bandejas de catering con croquetas y pata asada', 'Croquetas y pata asada')}${cuadro('catering3', 'Tablas de quesos y sándwiches', 'Quesos y sándwiches')}${cuadro('cogollos', 'Cogollos aliñados en platos para compartir', 'Cogollos para el centro')}</div></div></section>

<section class="sec madera"><div class="ancho par arriba"><div class="fijo"><h2>Cuéntales tu idea</h2><p class="rot">Preguntar no compromete a nada</p><p class="entrada">Con el número de personas y el día ya te pueden preparar una propuesta.</p>
 <ol class="pasos" style="margin-top:2rem"><li><h3>Rellena lo que sepas</h3><p>El resto se puede decidir después.</p></li><li><h3>Envíalo por WhatsApp</h3><p>El mensaje se escribe solo con tus datos.</p></li><li><h3>Recibe la propuesta</h3><p>Con menú, precio y lo que incluye. Se retoca hasta que encaje.</p></li></ol></div>
 <form id="presupuesto" class="hoja" novalidate>
  <div class="campo"><label for="que">¿Qué celebras?</label><select id="que" name="que"><option>Un cumpleaños</option><option>Una cena de empresa</option><option>Una comida familiar</option><option>Una comunión o un bautizo</option><option>Un aniversario o una boda</option><option>Una despedida</option><option>Una orla</option><option>Una fiesta temática</option><option>Una tarde de amigas</option><option>Otra cosa</option></select></div>
  <div class="campo"><label for="donde">¿Dónde?</label><select id="donde" name="donde"><option>En La Tasquita</option><option>En otro sitio, con catering</option><option>Aún no lo sé</option></select></div>
  <div class="campo"><label for="personas">¿Cuántas personas?</label><input id="personas" name="personas" type="number" inputmode="numeric" min="1" max="500"></div>
  <div class="campo"><label for="cuando">¿Qué día?</label><input id="cuando" name="fecha" type="date"></div>
  <div class="campo"><label for="notas">Cuéntales cómo lo imaginas</label><textarea id="notas" name="notas" maxlength="600"></textarea></div>
  <p class="fallo" role="alert"></p><button class="boton grande">${ico('wa')}Pedir presupuesto por WhatsApp</button></form></div></section>

<section class="sec barril"><div class="ancho"><div class="hoja"><div class="par arriba estrecha"><div><h2>Preguntas de quien organiza</h2><p class="rot">Para dormir tranquilo</p>${grab('zumo', 190).replace('class="grab"', 'class="grab al-pie"')}</div><div class="dudas">
 ${duda('¿Cuánta gente cabe?', 'Depende de cómo se monte: no es lo mismo una mesa larga que un picoteo de pie. Di cuántos son y te dirán si el salón les queda bien.')}
 ${duda('¿Cuánto cuesta?', 'No hay un precio único. Lo que marca la diferencia son los platos, la bebida y la decoración. Si les dices un tope por persona, ajustan el menú a esa cifra.')}
 ${duda('¿Con cuánto tiempo hay que reservar?', 'Cuanto antes, mejor. En cuanto tengas el día, escríbeles, aunque te falte cerrar el número de personas.')}
 ${duda('¿Se puede llevar tarta o música?', 'Pregúntalo al reservar. Cuéntales qué quieres llevar y te dicen cómo hacerlo.')}
 ${duda('Hay gente con alergias o que no come carne', 'Ponlo en el mensaje. Hay bastante donde elegir en verduras, ensaladas, quesos y pescado, y es mejor tenerlo en cuenta desde el principio.')}
</div></div></div></div></section>` };
