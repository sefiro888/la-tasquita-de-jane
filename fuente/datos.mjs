// Todo lo que cambia con el tiempo está aquí: precios, sabores, cifras y enlaces.
export const TEL = '642 606 545';
export const WA = (t) => `https://wa.me/34642606545?text=${encodeURIComponent(t)}`;
export const IG = 'https://www.instagram.com/latasquitadejane/';
export const FB = 'https://www.facebook.com/p/La-Tasquita-de-Jane-61585301442334/';
export const TT = 'https://www.tiktok.com/@latasquitadejane';
export const MAPA = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('La Tasquita de Jane, Calle General Vives 51, 35007 Las Palmas de Gran Canaria');
export const CIFRAS = { ig: '11,1 mil', fb: '55 mil', tt: '7.500', fecha: 'diciembre de 2026' };
export const SABORES = [
  ['clasica', 'Clásica con cebolla'], ['trufa', 'Trufa'], ['almogrote', 'Almogrote'], ['chorizoteror', 'Chorizo de Teror'], ['lomobacon', 'Lomo y bacon'],
  ['calabacingambas', 'Calabacín y gambas'], ['paisana', 'Paisana'], ['serrano', 'Jamón serrano'], ['atun', 'Atún'], ['salchichas', 'Salchichas'],
  ['morcillamanzana', 'Morcilla y manzana'], ['puerro', 'Puerro'], ['chistorra', 'Chistorra'], ['cabracebolla', 'Rulo de cabra y cebolla caramelizada'],
  ['salami', 'Salami'], ['calabacin', 'Calabacín'], ['ajoperejil', 'Ajo y perejil'], ['platano', 'Plátano canario'], ['sobrasada', 'Sobrasada'], ['pollo', 'Pollo'], ['queso', 'Queso'],
];
// Código del vídeo, portada, título y de qué va
export const REELS = [
  ['DgqVp4_zXej', 'r1', '¿Te atreves a darle la vuelta a nueve kilos?', 'Ellas todavía contienen la respiración cada vez que llega ese momento.'],
  ['DZsnnsECbK3', 'r2', 'Cristina presenta sus tortillas', 'Una a una, para quien no sabe cuál elegir. La de salchicha tiene historia.'],
  ['DdHbn6Hj78m', 'r6', 'El giro que todo el mundo quería ver', 'Un plato encima de la sartén y una decisión que no admite dudas.'],
  ['DbTkJG8D5xu', 'r12', 'Mira el punto', 'Ni seca ni deshecha. Cristina lo enseña con un trozo recién cortado.'],
  ['DdRuyw1gdzl', 'r3', 'Las dos y cuarto de la mañana', 'Croquetas, tortillas y sándwiches para las celebraciones del día siguiente.'],
  ['DZ5iOwUP3-S', 'r4', 'Durmieron poco y no se arrepienten', 'Jane y Cristina, solas en la cocina desde la una y media, con la lista de encargos pegada en la pared.'],
  ['DZp_iItlQVv', 'r10', 'Cuatro de la mañana', 'La cocina en silencio, el primer café y varias tortillas que entregar antes de mediodía.'],
  ['DfknMehBrUA', 'r11', '¿Cómo te trata Cristina?', '«Dicen por ahí que trato fatal a la gente…». Responden los clientes.'],
  ['DfQA8JBFAl9', 'r5', 'Todo empieza con un «¡Buenos días!»', 'Mientras preparan tu café ya estás contando cómo va la mañana.'],
  ['DeufEariRF3', 'r8', 'Detrás hay un equipo', 'Una prepara, otra organiza, otra atiende. Y qué suerte haberse encontrado.'],
  ['DeTjXqjkqZS', 'r9', 'Sábado de encargos', 'Preparar una tortilla sabiendo que alguien la espera para compartirla.'],
  ['DhGXS2iqVlM', 'r7', 'Pili y Mili se cuidan entre ellas', 'Compañeras, risas y una mano cuando hace falta.'],
];
// Tarifa: nombre, precio, raciones (de, a), peso y tamaño en pantalla
export const TALLAS = { G: ['Grande', 45, 22, 24, 'entre 8 y 9 kilos', 1], M: ['Mediana', 30, 15, 17, 'casi 7 kilos', 0.86], P: ['Pequeña', 18, 4, 6, 'casi 3 kilos', 0.62] };
export const EXTRAS = { nada: ['Así está bien', 0], uno: ['Un ingrediente más', 5], chorizo: ['Chorizo ibérico', 12], jamon: ['Jamón ibérico', 20] };
export const PRECIOS = { desayuno: '5,50 €', menu: '13,95 €', unico: '10,50 €', once: '8 €' };

// Los 21 sabores, por familias (el código es el de SABORES)
export const FAMILIAS = [
  ['De toda la vida', ['clasica', 'paisana', 'calabacin', 'ajoperejil', 'puerro']],
  ['Con sabor canario', ['almogrote', 'chorizoteror', 'platano']],
  ['Con embutido y carne', ['lomobacon', 'serrano', 'chistorra', 'sobrasada', 'morcillamanzana', 'salchichas', 'salami', 'pollo']],
  ['Con queso o trufa', ['cabracebolla', 'queso', 'trufa']],
  ['Con pescado y marisco', ['calabacingambas', 'atun']],
];
// Menús que ya han servido, copiados de su pizarra y de sus publicaciones: primeros y segundos
export const MENUS = [
  [['Caldo de huevo', 'Salpicón de marisco', 'Tomates aliñados'], ['Costillas a la barbacoa', 'Pota en salsa', 'Pechuga empanada con salsa de champiñones']],
  [['Moros y cristianos', 'Revuelto de champiñones', 'Ensaladilla rusa'], ['Albóndigas en salsa', 'Delicias de pollo', 'Atún en adobo']],
  [['Garbanzada', 'Ensalada de pollo', 'Arroz tres delicias'], ['Pescado a la portuguesa', 'Huevos rotos con chistorra', 'Pechuga empanada con salsa de pimienta']],
  [['Crema de calabaza', 'Garbanzos con acelgas', 'Salteado de champiñones'], ['Costillas a la barbacoa', 'Jamoncitos en salsa', 'Croquetas variadas']],
  [['Crema de calabacín', 'Ensalada de col', 'Pimientos rellenos'], ['Chuleta a la plancha', 'Pescado a la portuguesa', 'Espaguetis con verduras']],
  [['Potaje de verduras', 'Ensaladilla rusa', 'Revuelto de champiñones'], ['Ropa vieja', 'Hígado a la plancha', 'Croquetas de cangrejo y gambas']],
  [['Crema de calabaza', 'Queso a la plancha', 'Pisto de verduras'], ['Arroz a la cubana', 'Costillas a la barbacoa', 'Tacos de pescado']],
  [['Crema de verduras', 'Ensaladilla rusa', 'Ensalada mixta'], ['Delicias de pollo', 'Arroz con pescado', 'Hígado encebollado']],
  [['Crema de calabacín', 'Judías con atún', 'Huevos rellenos de pollo'], ['Pollo al horno', 'Huevos rotos con serrano', 'Macarrones con atún']],
  [['Sopa de marisco', 'Ensaladilla rusa', 'Tomates aliñados'], ['Ropa vieja', 'Solomillo de cerdo a la plancha', 'Macarrones con gambas y calabacín']],
  [['Crema de calabacín', 'Ensaladilla rusa con aguacate', 'Revuelto de champiñones'], ['Jamoncitos en salsa', 'Pescado empanado', 'Hamburguesa']],
  [['Moros y cristianos', 'Ensalada de rúcula', 'Ensaladilla rusa'], ['Lasaña de atún', 'Huevos rotos con chistorra', 'Pollo al horno con mostaza']],
];
