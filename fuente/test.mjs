// ¿Qué tortilla eres? Tres preguntas y un sabor de la carta. La mezcla de respuestas está en TABLA.
export const PREGUNTAS = [
  { g: 'cafe', t: 'Entras por la puerta a las ocho. ¿Qué dices?', o: [['clasico', '«Lo de siempre, por favor»'], ['curioso', '«¿Qué hay hoy que no haya probado?»'], ['hambre', '«Ponme lo que sea, pero grande»'], ['tranquilo', '«Primero el café, y ya hablamos»']] },
  { g: 'sarten', t: '¿Qué no falta nunca en tu nevera?', o: [['queso', 'Queso, y del que huele'], ['embutido', 'Algo de embutido para picar'], ['huerta', 'Verdura, que luego me lo agradezco'], ['mar', 'Lo que traiga el mar, aunque sea en lata']] },
  { g: 'barril', t: 'Domingo sin planes. ¿Cómo acaba?', o: [['casa', 'En casa de mi madre, repitiendo plato'], ['isla', 'Carretera, mirador y mojo en los dedos'], ['fino', 'Mantel puesto y sobremesa larga'], ['fiesta', 'Asadero con amigos y el último cierra']] },
];
// Por lo que hay en la nevera y cómo acaba el domingo; dentro, un sabor por cada forma de entrar
export const TABLA = {
  queso: { casa: ['queso', 'cabracebolla', 'queso', 'queso'], isla: ['almogrote', 'almogrote', 'almogrote', 'almogrote'], fino: ['cabracebolla', 'trufa', 'trufa', 'trufa'], fiesta: ['queso', 'cabracebolla', 'almogrote', 'cabracebolla'] },
  embutido: { casa: ['serrano', 'morcillamanzana', 'lomobacon', 'pollo'], isla: ['chorizoteror', 'chorizoteror', 'chorizoteror', 'sobrasada'], fino: ['serrano', 'morcillamanzana', 'sobrasada', 'salami'], fiesta: ['salchichas', 'salami', 'chistorra', 'pollo'] },
  huerta: { casa: ['clasica', 'paisana', 'paisana', 'clasica'], isla: ['clasica', 'platano', 'platano', 'calabacin'], fino: ['ajoperejil', 'puerro', 'puerro', 'puerro'], fiesta: ['ajoperejil', 'platano', 'paisana', 'calabacin'] },
  mar: { casa: ['atun', 'calabacingambas', 'atun', 'atun'], isla: ['calabacingambas', 'calabacingambas', 'atun', 'calabacingambas'], fino: ['calabacingambas', 'calabacingambas', 'calabacingambas', 'calabacingambas'], fiesta: ['atun', 'calabacingambas', 'atun', 'atun'] },
};
// Cómo es cada uno: frase corta y retrato
export const RETRATOS = {
  clasica: ['No necesitas presentación', 'Caes bien a todo el mundo y no haces ruido para conseguirlo. Hay quien viene buscando novedades y acaba volviendo a ti. Tú ya lo sabías.'],
  trufa: ['Se te nota al entrar', 'Llegas y la mesa se calla un momento. Tienes gustos caros, pero sabes sentarte en una barra como la que más. Contigo la sobremesa dura el doble.'],
  almogrote: ['Carácter de La Gomera', 'Con mojo, con queso curado y sin pedir perdón. No eres para todo el mundo, y a los que les gustas les gustas mucho.'],
  chorizoteror: ['De aquí y a mucha honra', 'Vas a las romerías aunque llueva y conoces a alguien en cada pueblo. Donde estás tú hay pan, hay conversación y hay ganas de otra ronda.'],
  lomobacon: ['No te andas con tonterías', 'Dices las cosas claras y comes igual. Te llaman cuando hay que mover un sofá, y también cuando hay que celebrarlo después.'],
  calabacingambas: ['Mitad huerta, mitad mar', 'Parece que no pegas y luego resulta que sí. Se te da bien juntar gente que no se conocía y que todos salgan contentos.'],
  paisana: ['Hay sitio para todos', 'En tu casa siempre cabe uno más, y en tu plato también. Llevas de todo un poco y el conjunto funciona.'],
  serrano: ['Un valor seguro', 'Cumples lo que dices y llegas a la hora. No te hace falta llamar la atención: cuando faltas, se nota.'],
  atun: ['Siempre a mano', 'Resuelves cualquier cosa con lo que hay en la despensa. Tus amigos te llaman cuando todo se tuerce, y haces bien en presumir de ello.'],
  salchichas: ['Aquí se viene a reír', 'Te gusta lo que te gustaba con siete años y no piensas disculparte. En una fiesta, la primera bandeja que se vacía es la tuya.'],
  morcillamanzana: ['Dulce y salado a la vez', 'Tienes un punto que nadie espera. La gente te mira con duda, te prueba y luego no habla de otra cosa.'],
  puerro: ['Suave, pero no soso', 'Hablas bajito y se te escucha. Quien te conoce poco piensa que eres discreto; quien te conoce bien sabe que tienes mucha gracia.'],
  chistorra: ['La alegría del asadero', 'Donde hay humo, estás tú. Empiezas diciendo que te quedas un rato y al final cierras el sitio.'],
  cabracebolla: ['Fuerte por fuera, tierna por dentro', 'Tienes tu genio y tu lado dulce, y conviven bastante bien. Hay que darte un segundo bocado para entenderte del todo.'],
  salami: ['Vas por libre', 'Nunca pides lo que pide la mesa. Te da igual que te miren: el que prueba lo tuyo acaba cambiándote el plato.'],
  calabacin: ['Con calma se llega', 'Ni prisas ni aspavientos. Eres de los que se toman el café sentados y dejan el teléfono boca abajo.'],
  ajoperejil: ['Sencillez con mucha intención', 'Cuidas los detalles que otros ni ven. Con cuatro cosas bien puestas haces que cualquier sitio huela a casa.'],
  platano: ['Sol en el plato', 'Llegas con buen humor de serie. Al principio sorprendes, y a los cinco minutos nadie entiende cómo se podía vivir sin ti.'],
  sobrasada: ['Todo lo dejas mejor', 'Te arrimas a cualquier plan y lo mejoras. Dejas huella, a veces en la camisa.'],
  pollo: ['Buena gente', 'Te llevas bien con todos y no das problemas. A la hora de la verdad, eres quien se queda a recoger.'],
  queso: ['Un abrazo en forma de plato', 'Cariño sin medida y sin horario. Si alguien tiene un mal día, tú apareces con algo caliente.'],
};
