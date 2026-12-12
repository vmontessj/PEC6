# Brew&Co — web desarrollada con IA
Para este proyecto he terminado de diseñar con IA la propuesta que hice en la PEC 3 utilizando Figma. 
Mi objetivo era crear una web para una supuesta marca de café en la que también pudieras hacer pedidos de café (grano) y bebidas (estilo Starbucks). Quería que la página tuviera un estilo más desenfadado y divertido en comparación a la página que he trabajado manualmente. 

La propuesta de la PEC se basaba en dejar fluir la IA, en mi caso Claude Code, y aprender a trabajar con ella y explorar las posibilidades y opciones que esta nos puede aportar. En mi caso no he incluido ninguna animación complicada o elementos 3d complejos, ya que quería intentar hacer un producto que después pudiera comparar con la competencia real. 

Mi objetivo ha sido desarrollar con Claude Code la página web para Brew&Co buscando un resultado completo, creativo y un aspecto divertido, manteniendo bajo supervisión la IA para que el resultado quedara pulido y limpio. 

Web de Brew&Co, una marca ficticia de café de especialidad, desarrollada **únicamente con inteligencia artificial** a partir de un diseño propio en Figma (PEC-3).

Por lo que como metodología no he usado solo unos pocos promts, sino que según avanzada realizada una examinación completa del resultado y realizaba una lista de cambios y propuestas. Además, normalmente también le proponía a Claude Code desarrollar, según lo que obtenido, planes de mejora, optimización, de comparación con la competencia y limpieza y coherencia visual. 


| Página | Archivo |
|---|---|
| Inicio | `index.html` |
| Café (tienda de grano, molido, cápsulas y soluble) | `tienda.html` |
| Para llevar (bebidas para recoger) | `para-llevar.html` |
| Ficha de producto (cafés y bebidas) | `producto.html?c=…` / `producto.html?b=…` |
| Cesta | `cesta.html` |
| Colaboraciones | `collabs.html` |
| Nosotros | `about.html` |
| Mi espacio (cuenta) | `cuenta.html` |
| Legal y página de error | `legal.html`, `404.html` |

---

## 1. Herramientas de IA utilizadas

| Herramienta | Para qué se ha usado |
|---|---|
| **Claude Code** App de escritorio de Claude | Herramienta principal. Ha escrito todo el código, ha propuesto los planes de animación y de mejora visual, ha generado textos y datos de ejemplo, ha procesado las imágenes con scripts propios y ha hecho los commits en GitHub. |
| **Conector de Figma** (dentro de Claude Code) | Leer directamente el archivo de Figma PEC-3: medidas, colores, fuentes, imágenes y los estados *hover* de la página "UI KIT IA (ASSETS)", para maquetar la web fiel al diseño original que hice. |
| **Navegador integrado de Claude** | Probar la web en cada paso: capturas, comprobación de errores en la consola, pruebas de los botones, de la cesta y del buscador, y medidas automáticas en distintos anchos de pantalla (de 320 a 1440 px) para la versión adaptable. |
| **Claude Docs** | Redactar y mantener la memoria académica y el "Diario de trabajo con la IA". |
| **Memoria del proyecto (`CLAUDE.md`)** | Archivo que la IA lee al empezar cada sesión, con los objetivos, las decisiones tomadas y el registro de cambios, para no perder el contexto entre conversaciones. |

---

## 2. Prompts principales

A lo largo del proyecto he ido mandando diferentes prompts para ir mejorando y planteando diferentes posibles interacciones o "añadidos" estéticos que le dieran personalidad y diferenciaran a la web. 

**Punto de partida (8-11-2026)**
> Tengo que hacer una página web desarrollada únicamente con IA. El propósito del proyecto es generar animaciones e interacciones creativas y llamativas que, como aprendiz de programación, no sería ahora mismo capaz de hacer sola. Tengo el archivo de Figma creado, no sé si puedo pasarte el archivo directamente o es mejor mandarte capturas de las páginas que he construido y sus colores y foundations.

> Esta es la página web que he creado para mi marca de café. Por ahora me gustaría que la desarrolláramos con código tal cuál la he creado en figma, para que a partir de ese punto de partida podamos probar y proponer diferentes animaciones o interacciones. […] Cada una de ellas deberá estar conectada por los botones/enlaces de la barra de navegación. […]

**Primeras animaciones (8-11-2026)**
> animaciones e interacciones grado bajo: quiero que los botones en hover se animen como estan en figma […] me gustaria que en hover las imágenes de los videos de la parte de colaboraciones hicieran un pequeño zoom. Animación media, los banners que están en rojo y verde cortando y dividiendo las secciones, deben de contener eslóganes de la marca y algún # […] las cajitas de colores con # del final me gustaría que cayeran como virutas con peso […] En sí quiero crear una página moderna, juguetona y llamativa.

**Cambio de dirección: limpio pero creativo (9-11-2026)**
> […] quiero intentar que brew&co sea una marca divertida y creativa cuya página web sea interesante y llamativa, pero no quiero caer en los tópicos de sobrecargar la web. Quiero conseguir un aspecto impecable y limpio. Que las animaciones se vean limpias y concretas. […] No me parece mala idea añadir personalidad con etiquetas así o pegatinas. […]

> Quiero que sea colorida, no quiero que haya un predominio de blanco y negro, pero quiero que se vea algo más limpia. […] Quiero animaciones y una sensación creativa, pero no quiero quitar todas las animaciones.

**Hero con vaso de café (11-11-2026)**
> En el hero […] Quisiera añadir un vaso de café al hero. No quiero deshacerme de la tarjeta que está puesta, y me gustaria que se conservase una foto de fondo. Pero quiero implementar algo más llamativo. Un vaso de café o matcha con el logo de la marca que se tape un poquito por la tarjeta del hero pero que añada personalidad a ese primer vistazo en la web.

**Plan de armonía visual (11-11-2026)**
> Puedes, según todo lo que hemos hecho y la página web diseñada actualmente, hacerme un plan analizando la composición de las páginas para poder mejorar a nivel visual la web. Quiero mejorar la armonía visual de las secciones y componentes […] Todo esto sin perder los ideales principales de la página (creatividad, diversión, originalidad, etc) […]

**Símbolo del logo (11-11-2026)**
> He pensado en crear un icono que forme parte de la imágen del logo para la marca, puedes sugerirme propuestas? me gusta el estilo que te mando

**Cuenta, sellos animados y web en español (11-12-2026)**
> […] Cuando el usuario entre en esa página, la tarjeta de puntos se rellena hasta los puntos que tiene, como si se colocaran los sellos encima de los puntos en cascada. Tiene que ser una animción sencilla y no muy larga, pero que le de vida a esa parte. […] Toda la página en su conjunto debe de estar en epañol […]

**Tienda y Para llevar (11-12-2026)**
> Mejoras: Hazme un plan de mejoras tanto de diseño como posibles añadidos a la web, comparando la web con su posible competencia de mercado en internet. […] Quita el botón de merch ya que no sirve de nada. En le apartado de café deben venderse por un lado, al café de llevar […] Y por otro lado, el café en bean. […]

**Web adaptable (11-12-2026)**
>  […]hacer que sea totalmente responsive según vaya movimiento y cambiando el tamaño de la pantalla del navegador. 

---

## 3. Partes generadas con IA

En mi caso he dejado que la IA se encargara de todo para poder ver el potencial y desarrollo de Claude como se propuso en clase. 

**Código**
- **HTML** de las diez páginas (~880 líneas), maquetado a partir de Figma con el conector.
- **CSS** (~1.250 líneas): `css/styles.css` (estilos), `css/animations.css` (*hover* y animaciones) y `css/responsive.css` (versión adaptable).
- **JavaScript** (~1.650 líneas):
  - `js/components.js`: cabecera, pie, tarjetas, galería, pegatinas, fichas de producto y escalado de la página.
  - `js/animations.js`: títulos letra a letra, aparición con scroll, banners y física de "Nuestro rollo".
  - `js/interactions.js`: buscador, favoritos, cesta, sellos, filtros y polaroids que se arrastran.
  - `js/curtain.js`: cortina de color al cambiar de página.

**Animaciones e interacciones**
- Banners con eslóganes en movimiento.
- Cápsulas y pegatinas que caen con física y se pueden empujar con el ratón.
- Cortina de color entre páginas.
- "+1" que vuela a la cesta.
- Sellos de la tarjeta de fidelidad que caen como un tampón.
- Cronología que se dibuja con el scroll.
- Polaroids que se mueven y vuelven a su sitio.
- Estados *hover* (los colores salen de Figma; los tiempos los decidió la IA).

**Funcionalidad**
- Cesta y favoritos guardados en el navegador (`localStorage`).
- Buscador en vivo.
- Filtros de la tienda.
- Fichas de producto con opciones que recalculan el precio.
- Código de descuento.
- Página 404.
- Web adaptable a móvil, tableta y escritorio.

**Diseño gráfico**
- Pegatinas en SVG: sello troquelado, sello circular, flor con grano e iconos.
- Vasos de bebida ilustrados (ya no se usan).
- Símbolo del logo (grano de café formado por una C y una B): la IA lo dibujó a partir de referencias de estilo que le pasé y de mis correcciones.

**Imágenes**, procesadas con scripts escritos por la IA:
- Vaso del hero recortado de una foto mía, a doble resolución y con contorno blanco de pegatina.
- Fotos de bebidas normalizadas: mismo tamaño, fondo blanco y vaso centrado.
- Las fotos originales proceden de mi archivo de Figma o las aporté yo.

**Textos**
- Traducción de toda la web al español.
- Eslóganes y hashtags de los banners.
- Nombres, notas de cata, precios y datos de los productos (inventados).
- Datos de ejemplo de la cuenta.
- Página legal.
- Borrador de la historia de "Nosotros".

**Documentación**
- `CLAUDE.md` (memoria del proyecto).
- Memoria académica y diario de trabajo.
- Este README.

---

## 4. Cambios realizados manualmente

Los únicos cambios que se puede considerar que han sido a mano son los diferentes prompts y redirecciones que he ido tomando a lo largo de este mes de trabajo. Además de la búsqueda de múltiples referencias, estudio de otras webs y su composición y las imágenes que están en la web. 

---

## 5. Comparación con el proyecto manual

