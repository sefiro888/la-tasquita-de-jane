import { ico, img, foto, duda, cuadro, comanda, grab, fuera } from '../plantilla.mjs';
import { MAPA, TEL, WA, PRECIOS } from '../datos.mjs';
const d = [[1, 'Lunes'], [2, 'Martes'], [3, 'Miércoles'], [4, 'Jueves'], [5, 'Viernes'], [6, 'Sábado'], [0, 'Domingo']];
export default { archivo: 'visitanos.html', id: 'visitanos', titulo: 'Horario y cómo llegar | La Tasquita de Jane, General Vives 51', desc: 'La Tasquita de Jane está en Calle General Vives 51, 35007 Las Palmas de Gran Canaria. Abre de lunes a viernes de 7:00 a 17:00. Teléfono 642 606 545.',
cuerpo: `
<section class="partida negra vuelta"><div><h1>General Vives, 51</h1><p class="rot">Donde los dos barriles</p><p class="entrada">En Santa Catalina, haciendo esquina con Martínez de Escobar. El código postal es el 35007, por si se lo dices a un taxi o al navegador.</p><p>No tiene pérdida: madera oscura, letras doradas y dos barriles colgados sobre la puerta.</p><p class="estado" data-estado></p><div class="botones"><a class="boton" href="${MAPA}" ${fuera}>Cómo llegar</a><a class="boton linea" href="tel:+34642606545">Llamar al ${TEL}</a></div></div><figure>${img('esquina', 'La Tasquita vista desde la calle, en la esquina de General Vives', 'loading="eager"')}</figure></section>

<section class="sec madera tablon"><div class="ancho par arriba"><div class="placa puerta"><h2>Horario</h2>
 <table class="semana" style="margin-top:1.2rem"><caption class="oculto">Horario semanal</caption><tbody>${d.map(([k, n]) => `<tr data-d="${k}"><th scope="row">${n}</th><td>${k >= 1 && k <= 5 ? 'De 7:00 a 17:00' : 'Encargos y reservas'}</td></tr>`).join('')}</tbody></table></div>
 <div><h2>Se abre temprano</h2><p class="rot">Y se cierra a media tarde</p><p class="entrada">Entre semana, de siete a cinco, sin parar a mediodía. Es horario de bar de barrio: el de la gente que madruga.</p><p>El fin de semana no se abre al público. Se entregan encargos y se hacen celebraciones reservadas, así que puede que veas luz y la puerta cerrada: están trabajando.</p><p>En vacaciones y festivos puede cambiar. Lo avisan siempre en Instagram.</p><div class="botones"><a class="boton linea" href="${WA('Hola, tengo una pregunta:')}" ${fuera}>${ico('wa')}Preguntarles por WhatsApp</a></div></div></div></section>

<section class="sec barril"><div class="ancho"><div class="encab"><div><h2>A qué hora te conviene venir</h2><p class="rot">Cada rato tiene su gente</p></div></div>
 <ul class="comandas">${comanda('A las siete', 'La vitrina entera para ti. A esa hora ya suele haber gente esperando en la puerta, y las tortillas acaban de salir.', ['trozo', 140])}${comanda('A media mañana', `Desayuno completo por ${PRECIOS.desayuno}, o un trozo de tortilla con el café. El rato de sentarse.`, ['cafe', 118])}${comanda('A la una', `Sale el menú, a ${PRECIOS.menu}. Si vas con prisa, plato único por ${PRECIOS.unico}.`, ['sarten', 116])}${comanda('Antes de las cinco', 'Último café y recogida de encargos entre semana. Después se cierra la puerta.', ['barraquito', 108])}</ul></div></section>

<section class="partida negra"><figure>${img('salon', 'El salón de La Tasquita un día de diario')}</figure><div class="mapa"><h2>En el mapa</h2><p class="rot">A pie de calle, en Santa Catalina</p><p>El mapa es de Google y usa sus cookies, así que se carga solo si tú quieres.</p><p>Si prefieres ir directo, el botón «Cómo llegar» de arriba abre la ruta en tu teléfono.</p><button class="boton" type="button" id="ver-mapa">Cargar el mapa</button></div></section>

<section class="sec madera"><div class="ancho"><div class="hoja"><div class="par arriba estrecha"><div><h2>Antes de venir</h2><p class="rot">Cuatro cosas rápidas</p>${grab('pulguita', 240).replace('class="grab"', 'class="grab al-pie"')}</div><div class="dudas">
 ${duda('¿Hace falta reservar para desayunar o almorzar?', `Puedes venir sin más. Si son un grupo, llama antes al ${TEL} y pregunta si te guardan sitio.`)}
 ${duda('Vengo a recoger una tortilla, ¿a dónde voy?', 'A la barra. Da el nombre con el que la encargaste y la tienes preparada, con su etiqueta.')}
 ${duda('¿Y si es sábado o domingo?', 'La puerta puede estar cerrada aunque estén dentro. Ve a la hora que acordaste por WhatsApp y, si no ves a nadie, llama.')}
 ${duda('¿Se puede tomar solo un café?', 'Claro. Mucha gente entra a eso y se queda a la conversación.')}
</div></div></div></div></section>` };
