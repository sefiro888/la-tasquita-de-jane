# Web de La Tasquita de Jane

- **Verla:** abre `web/index.html` con doble clic.
- **Publicada en:** https://sefiro888.github.io/la-tasquita-de-jane/ (GitHub Pages). Cada cambio que se sube a la rama `main` se publica solo en un par de minutos.
- **En otro alojamiento:** sube el contenido de la carpeta `web/`. No necesita servidor ni base de datos.
- **Versiones anteriores:** el paseo en 3D está en `version-anterior/` la azul en `version-anterior/azul/` y la de fondos blancos en `version-anterior/blanca/`.

## Cambiar cosas

El código está en `fuente/`. Hace falta Node.js. La primera vez, dentro de esa carpeta: `npm install`. Después de cada cambio: `npm run build`.

| Qué | Dónde |
|---|---|
| Teléfono, redes, seguidores, sabores, reels y todos los precios | `fuente/datos.mjs` |
| Textos de cada página | `fuente/paginas/` |
| Menús de ejemplo (pizarra y lista de platos) | `MENUS` en `fuente/datos.mjs` |
| Platos para picar, con foto y descripción | `PLATOS` en `fuente/paginas/carta.mjs` |
| Carta de eventos | `SUG` en `fuente/paginas/celebraciones.mjs` |
| Colores (salen del logo) y letras | principio de `fuente/css/estilo.css` |
| Preguntas y resultados del test «¿Qué tortilla eres?» | `fuente/test.mjs` |
| Dominio (activa sitemap e imagen al compartir) | `DOMINIO` en `fuente/plantilla.mjs` |

## Antes de publicar

- [ ] Confirmar precios con ellas. En su tarifa impresa, 18, 30 y 45 € son para la de cebolla.
- [ ] Confirmar la tarjeta de fidelidad: diez pulguitas y una gratis; menú nº 11 por 8 €. Falta saber el premio de la de desayunos.
- [ ] Que revisen las respuestas de «Dudas» de cada página y las descripciones de los platos, escritas a partir de sus publicaciones y sus fotos.
- [ ] Confirmar que la carta de eventos y la barra libre de dos horas siguen vigentes (salen de su ficha de Google).
- [ ] Añadir aviso legal y política de privacidad con los datos fiscales del negocio.
- [ ] Si se compra un dominio propio, cambiarlo en `DOMINIO` y en los ajustes de GitHub Pages.
- [ ] Si tienen un premio, añadirlo con nombre, año y enlace.
- [ ] El aviso del sorteo de Nochevieja desaparece solo después del 31 de diciembre de 2026.

`material-redes/` guarda lo descargado de Instagram, Facebook (`fotos-grandes`, 144) y su ficha de Google (37, solo las que subieron ellas). No hace falta subirla.

La ficha de Google hereda reseñas del bar anterior del mismo local. Por eso la web no cita la nota global, sino las del último año.
