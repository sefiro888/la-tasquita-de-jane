import { ico, img, grab, vapor, fuera } from '../plantilla.mjs';
import { PREGUNTAS } from '../test.mjs';
export default { archivo: 'que-tortilla-eres.html', id: 'test', og: 'compartir-test', titulo: '¿Qué tortilla eres? | La Tasquita de Jane', desc: 'Tres preguntas y te decimos cuál de los 21 sabores de La Tasquita de Jane va contigo. Hazlo y pásaselo a quien se come el último trozo.',
cuerpo: `
<section class="sec madera test"><div class="ancho">
 <div class="encab"><div><h1>¿Qué tortilla eres?</h1><p class="rot">Tres preguntas y salimos de dudas</p></div><p class="entrada">Hay 21 sabores en la lista y uno se parece a ti bastante más de lo que crees. Contesta sin pensarlo mucho.</p></div>
 <form class="hoja test-hoja" novalidate>${PREGUNTAS.map((p, i) => `
  <fieldset data-paso="${i}"${i ? ' hidden' : ''}><legend tabindex="-1"><span>Pregunta ${i + 1} de 3</span>${p.t}</legend><div class="test-fila">${grab(p.g, 230)}<div class="test-ops">${p.o.map(([v, t]) => `<label class="op"><input type="radio" name="p${i}" value="${v}"><span>${t}</span></label>`).join('')}</div></div></fieldset>`).join('')}
  <div class="test-pie"><button class="enlace atras" type="button" hidden>Volver a la anterior</button></div>
 </form>
 <div class="placa test-fin" hidden><div class="par"><div class="servida">${img('t-hero', 'Tortilla de papas entera sobre la tapa de un barril')}${vapor}<span class="etiqueta"></span></div>
  <div><p class="rot" data-lema></p><h2 tabindex="-1" data-sabor></h2><p class="entrada" data-retrato></p><div class="botones"><a class="boton" data-encargar href="tortillas.html">Encargar la mía</a><a class="boton linea" data-mandar ${fuera} href="https://wa.me/">${ico('wa')}Mandar mi resultado</a></div><p style="margin-top:1.4rem"><button class="enlace" type="button" data-otra>Hacerlo otra vez</button></p></div></div></div>
 <noscript><p class="entrada">Para hacer el test hace falta activar JavaScript. Mientras tanto, los 21 sabores están en la página de tortillas.</p></noscript>
</div></section>` };
