# Memoria del proyecto: WEB IA

Este archivo es la memoria del proyecto. Claude lo lee al empezar cada sesión en esta carpeta.
Mantenlo al día: cuando se tome una decisión o cambie algo importante, se apunta aquí.

## Objetivo

- Página web desarrollada únicamente con IA.
- El propósito es conseguir animaciones e interacciones creativas y llamativas, de un nivel que la autora, como aprendiz de programación, todavía no podría hacer por su cuenta.

## Cómo trabajamos

- Idioma: español, con explicaciones claras para alguien que está aprendiendo a programar.
- Antes de escribir código, proponer qué animación e interacción va en cada sección, para que la autora elija.
- El código lo escribe la IA. La autora dirige el diseño y las decisiones.

## Diseño

- Fuente del diseño: archivo de Figma de la autora, accesible con el conector de Figma (conectado el 2026-11-08).
- Figma define cómo se ve la web. El movimiento hay que definirlo aparte.

### Enlaces de Figma (archivo PEC-3, fileKey 8WornZkg7vtI24cfamkueK)

- Inicio: nodo 34-2248 → `index.html`
- Tienda de café: nodo 34-2864 → `tienda.html`
- About us: nodo 34-3559 → `about.html`
- Account: nodo 34-4383 → `cuenta.html`
- Collabs: nodo 34-4734 → `collabs.html`

### Foundations

- Marca: Brew&Co. Lienzo de 1440 px.
- Colores: rojo #c7243a, marrón #543928, azul #95c6e6, verde #c0d47f, menta #8ad0bb, malva #684b4b.
- Fuentes: Bricolage Grotesque, DM Sans e Inter. El logo usa Braah One y el código de barras de la tarjeta, Cousine.

## Animaciones

- Dirección actual (2026-11-09): marca divertida, creativa y colorida, sin predominio del blanco y negro, con un aspecto algo más limpio. Personalidad con etiquetas y pegatinas, y sin redondear todas las esquinas. Se depuran animaciones, no se eliminan en bloque.
- Se quedan: insignia que oscila, flor que gira, aparición con scroll solo en bloques grandes sueltos (destacados, cita, capítulo y mapa), sin cascada y los tres banners. La imagen del hero es totalmente estática, también en el hover de la tarjeta, y la tarjeta no sigue al ratón. El hover de productos debe ser más reducido.
- Los estados hover están en la página "UI KIT IA (ASSETS)" de Figma (nodo 2-2) como variantes de color. No tienen datos de animación: los tiempos los decide la IA.
- `css/animations.css`: hover y keyframes. `js/animations.js`: títulos letra a letra, aparición con scroll, banners y física.
- Las cápsulas de "Our vibe" usan Matter.js 0.20.0 desde cdnjs. Sin conexión se quedan en su posición de Figma.
- Eslóganes y hashtags de los banners: `BANNER_TEXT` en `js/components.js`.
- Con "reducir movimiento" activado en el sistema, se desactivan las animaciones continuas.

## Código

- HTML, CSS y JavaScript puros: el equipo no tiene Node ni Python.
- `css/styles.css`: todos los estilos. `js/components.js`: cabecera, pie, bandas, tarjetas y galería, que se repiten.
- `js/interactions.js`: favoritos, cesta, sellos, filtros y polaroids. `js/curtain.js`: cortina de color entre páginas, se carga en el `<head>`.
- `assets/icons` y `assets/img`: recursos con nombres legibles.
- Ver la web: configuración `web` de `.claude/launch.json`, en http://localhost:8420. Abrir los HTML con doble clic también debería funcionar.
- Web adaptable: desde 900 px de ventana `js/components.js` escala el lienzo de 1440 px con `zoom` (--z) y se ve el diseño de escritorio; por debajo (tabletas y móviles) la página es fluida, con escala de 0,625 a 0,9 sin saltos, y `css/responsive.css` recoloca cada sección (cortes en 899, 699, 559 y 399 px: como la página va a escala 0,6–0,9, la versión de móvil solo entra bajo 560 px). La escala se recalcula también cuando aparece la barra de scroll (`ResizeObserver`). Bajo 900 px el menú es un botón desplegable.
- No hay sección de merch (se quitó del menú el 2026-12-11). Las bebidas se piden en `para-llevar.html`; la tienda solo vende café.

## Pendiente de decidir

- Tecnología: si hay alguna obligatoria o se elige libremente.

## Memoria académica

- Documento para entregar: https://claude.ai/artifact/Ccccwynq9ddg5614kWdec5
- Al avanzar en el proyecto, añadir una fila al "Diario de trabajo con la IA" y completar las secciones que correspondan.
- Solo se escriben hechos reales del proyecto. Las conclusiones personales las aporta la autora.

## Registro de decisiones

- 2026-12-12: puntos 9 y 11 del plan de interacciones creativas, elegidos por la autora. Pegatinas que se despegan: al pasar el ratón se dobla la esquina inferior derecha de la propia forma (no la del recuadro, que se notaba como un rectángulo transparente, corregido a petición de la autora): `js/interactions.js` mide el punto de la silueta más abajo a la derecha (`--k`) y el pliegue avanza desde ahí; lo doblado se recorta y encima aparece el reverso blanco reflejado, con una copia gris que se desvanece hacia la punta como sombra (`.sticker__back`, `.sticker__shade`; `--peel` animado con `@property` en `css/animations.css`). En reposo no se recorta nada. Despegado sutil (a petición de la autora): se levanta poco (18 % del lado corto + 8 px), en 0,6 s con curva suave sin rebote y con una sombra del reverso clara; al quitar el ratón vuelve en 0,9 s, despacio al empezar y al acabar (antes el recorte desaparecía de golpe porque solo existía con el ratón encima; ahora está siempre activo y en reposo no corta nada). Sombras: la de la pegatina no cambia al pasar el ratón (va en el dibujo, `.sticker > svg`, y no en toda la pegatina), y la esquina doblada (`.sticker__flap`, dentro de `.sticker__back`) lleva su propia sombra suave y clara en vez de la dura marrón. Solo con ratón; ahora las pegatinas reciben el ratón en su recuadro. 404 con café derramado: el emoji pasa a ser un vaso para llevar dibujado en SVG (blanco, faja marrón y punto rojo), volcado; al pulsarlo se tambalea y derrama 18 granos que caen con Matter.js (`startSpill` en `js/animations.js`, cargado en `404.html`) y se amontonan en el suelo de la sección, como mucho 150. Los granos no tapan los botones. Sin conexión o con "reducir movimiento", el vaso no derrama.

- 2026-12-12: puntero de la marca, a petición de la autora: una flecha sencilla y redondeada, marrón con contorno blanco (`assets/icons/cursor.svg`) y, sobre enlaces, botones y todo lo que se pulsa, la misma flecha en rojo (`cursor-red.svg`). Se probó antes un granito de café, pero se veía tosco. La punta es el punto que hace clic. Solo con ratón (`@media (hover: hover) and (pointer: fine)` en `css/styles.css`); los campos de texto mantienen el cursor de escribir y las cápsulas y polaroids, la mano de arrastrar. Los `cursor: pointer` usan la variable `--pointer`.

- 2026-12-12: el líquido de la transición es siempre café (#543928) en todas las páginas, con la ola de espuma color caramelo (#c8996a) como la crema de un espresso, a petición de la autora: ninguna cabecera es marrón, así que siempre contrasta. Sustituye al reparto de colores por página (café, rojo y azul).

- 2026-12-12: transición líquida mejorada, a petición de la autora: fuera las gotitas; la llegada usa el mismo líquido que la salida (un `.curtain--out` creado en `js/curtain.js` toma el relevo de la capa del `<head>`), así la ola clara de espuma se ve también al vaciarse; y la superficie "chapotea" mientras se mueve (la ola se levanta, se aplana y se calma, `slosh`). Salida 0,5 s, llegada con rebote 0,75 s. Los títulos de cabecera blancos van sin sombra.

- 2026-12-12: a petición de la autora: el líquido de la transición ya no es del color de la cabecera ni del banner de la página de destino (`COLORS` en `js/curtain.js`: café #543928 para inicio, Café, ficha, legal y 404; rojo para Colaboraciones, Cuenta y cesta; azul para Para llevar y Nosotros); y los títulos de las cabeceras azul, menta y verde pasan a blanco (sin sombra, decisión de la autora). Los de cabecera crema (Nosotros y Legal) siguen en marrón, porque el blanco no se vería.

- 2026-12-12: la transición líquida gana un efecto "boing" y gotitas, a petición de la autora: al llegar a la página, el nivel baja de golpe (30 % de la pantalla), rebota hacia arriba (19 %) y luego se va del todo, en 0,7 s; justo en el rebote saltan 9 gotitas de la superficie, de tamaño y altura variables, que viajan con el líquido (`.curtain-drops`, creadas en `js/curtain.js`).

- 2026-12-12: "Transición que se sirve" (punto 4 del plan de interacciones creativas, elegido por la autora): la cortina entre páginas pasa a ser un líquido del color de la página de destino que sube desde abajo con una ola en la superficie y una ola más clara detrás (la espuma), en 0,42 s; al llegar, el nivel baja con la ola en 0,38 s. La ola es una máscara SVG repetida que se desplaza en bucle (`--wave-shape` en `css/animations.css`); `js/curtain.js` pasa el color en `--c`. Con "reducir movimiento" no hay cortina.

- 2026-12-11: `README.md` para la entrega (punto 2 del enunciado): herramientas de IA, prompts principales (copiados literalmente de las conversaciones), partes generadas con IA, cambios manuales y comparación con el proyecto manual. Los apartados 4 (si hubo retoques a mano) y 5 (comparación) llevan avisos "Pendiente de la autora" porque solo ella puede completarlos.

- 2026-12-11: cabecera fija con fondo sólido (`--base`) en vez de translúcida con desenfoque, a petición de la autora: al pasar sobre las cabeceras de color (rojo en la tienda, azul en Colaboraciones…) se teñía de rosa o del color de debajo.

- 2026-12-11: el botón "+ Añadir" de las tarjetas (café y bebidas) pasa a rojo siempre, a petición de la autora; al pasar el ratón se oscurece a #a51d30.

- 2026-12-11: la versión de móvil (hero apilado, tarjetas a 2 columnas) entra ahora bajo 560 px y no bajo 768 px, a petición de la autora: como la página va a escala, una ventana de 760 px tiene sitio para unos 1100 px de contenido y el hero apilado quedaba con la tarjeta estirada y vacía. Entre 560 y 899 px se ve el hero con tarjeta y vaso lado a lado; bajo 700 px los pedidos de la cuenta van en formato compacto y la galería a 2 columnas; en móvil la tarjeta del hero no pasa de 460 px de ancho.

- 2026-12-11: el diseño de escritorio se ve desde 900 px de ventana (antes 1024), a petición de la autora: con el escalado de Windows y el zoom del navegador su ventana completa mide menos de 1024 px y salía la versión de tableta. Ahora hay un solo cambio, en 900 px, el mismo punto en que el menú pasa a botón (antes había dos saltos). Arreglos: la decisión usa el ancho con barra de scroll, igual que el CSS, y la escala se recalcula al aparecer la barra (la cesta se salía 15 px por la derecha porque se dibuja después de cargar).

- 2026-12-11: el diseño de escritorio vuelve a verse desde 1024 px (a petición de la autora: en su portátil a pantalla completa, con el escalado de Windows, la ventana mide menos de 1200 px y salía la versión de tableta). Por debajo de 1024 px sigue la versión fluida, con escala continua (0,71 en 1024 px, 0,83 en 768 px y 0,9 en móvil).

- 2026-12-11: márgenes cuidados en la web adaptable (a petición de la autora): todo el contenido respeta el mismo margen lateral (`--gutter`) y se alinea con el logo. En Nosotros los bloques de historia y visita ya no se encogen centrados (ocupan todo el ancho, y las polaroids van de dos en dos en tableta), y la foto de la cabecera se centra con sitio para sus etiquetas y destellos, que ya no se cortan en el borde. Comprobado de 320 a 1180 px en las diez páginas: nada roza ni se sale del borde salvo los banners, que van a sangre a propósito.

- 2026-12-11: escala continua en todos los anchos (a petición de la autora, el contenido se veía demasiado grande al estrechar la ventana). Antes, por debajo de 1200 px la página pasaba de golpe de escala 0,83 a 1 y todo crecía; ahora `pageScale()` mantiene 0,83 hasta 768 px y sube poco a poco hasta 0,9 en móvil (480 px o menos), así nada da saltos. La ficha de producto en anchos medios usa foto cuadrada y columnas 5:6 para que la foto no domine. Probadas las diez páginas de 320 a 1200 px sin desbordes.

- 2026-12-11: web totalmente adaptable (a petición de la autora, en vez de una versión móvil aparte). Desde 1200 px se mantiene el diseño de escritorio escalado; por debajo, `css/responsive.css` (enlazado en todas las páginas) lo vuelve fluido: menú en botón desplegable bajo 900 px, hero con el vaso arriba y la tarjeta debajo en móvil, tarjetas a 3 y 2 columnas, galería de collabs a 3, 2 y 1 columnas, destacados, historia, polaroids, cronología y visita de Nosotros en columna, cuenta con el menú lateral como fila de pastillas y carnés apilados, ficha, cesta y legal a una columna. Las pegatinas se ocultan fuera del escritorio (están colocadas con coordenadas de 1440 px). La física de "Nuestro rollo" mide la sección y encoge las cápsulas en pantallas estrechas. Probado de 320 a 1440 px sin desbordes.

- 2026-12-11: cerrar huecos (bloque 1 del plan de mejoras). Buscador de la cabecera: la lupa (o la tecla "/") abre un `<dialog>` que busca en vivo en cafés (`SHOP_PRODUCTS`), bebidas (`DRINKS`) y páginas, sin tildes ni mayúsculas; Enter abre el primer resultado. Favoritos guardados en `localStorage` (`brewco-favs`, por nombre) en tarjetas y fichas, y listados en "Tus favoritos" de la cuenta con las mismas tarjetas. Cuenta: el menú lateral lleva a cada bloque, "Cómo funciona" despliega las reglas de los sellos y "Cerrar sesión" vuelve al inicio. Nueva `legal.html` (privacidad, condiciones y cookies, con aviso de que la marca es ficticia) enlazada desde el pie; "Hagamos algo" de Colaboraciones abre el correo. Nueva `404.html` ("Se nos ha caído el café"); el servidor local `.claude/serve.ps1` la sirve cuando una página no existe, igual que haría GitHub Pages.

- 2026-12-11: fuera la aparición en cascada al hacer scroll (a petición de la autora, era demasiado): tarjetas, rejillas, cronología, paneles, tarjeta de sellos y polaroids aparecen ya colocadas. Solo los bloques grandes sueltos (`.highlight`, `.quote`, `.chapter`, `.visit__map`) entran con un fundido corto de 14 px, todos a la vez.

- 2026-12-11: fotos de bebidas `drink-card-*.jpg` regeneradas con menos luz (a petición de la autora, se veían quemadas): el script ya no aclara toda la foto para dejar el fondo blanco, solo blanquea los píxeles parecidos al fondo (tomado de las dos esquinas más claras, para que una mano en la esquina no lo falsee) y el vaso conserva su luz original. Fuera la pegatina de bocadillo "Pero primero, café." de "Lo más destacado" del inicio.

- 2026-12-11: fase 3 del plan de limpieza visual (imagen coherente), hasta donde llega el código: las fotos de café (tarjetas, favoritos y ficha) llevan un mismo tono suave y cálido con un filtro CSS, para que convivan aunque vengan de sesiones distintas; las bebidas no, porque ya están normalizadas sobre blanco. La insignia "Recién hecho" del hero pasa de menta a verde, para que el hero tenga un solo verde. Animaciones decorativas más tranquilas: la insignia oscila 4–8° cada 5 s (antes 4–13° cada 2,6 s), la pegatina de los destacados se balancea cada 5 s y el aviso del botón de vídeo late 3 veces en vez de siempre. Pendiente de la autora: fotos de café con el mismo encuadre y fondo (o recortarlas con una herramienta de IA) y fotos sin logos de otras marcas (La Levrie, Cozy Time y similares).

- 2026-12-11: fase 2 del plan de limpieza visual (orden y respiración): `--space-1` 40 px y `--space-3` 128 px. Dos radios: `--r-box` 16 px (tarjetas, fotos, paneles, carnés, recompensas) y `--r-ctrl` redondo del todo (botones, campos, chips, etiquetas); la foto de Nosotros deja la forma de hoja. Todas las rejillas de tarjetas a 4 columnas con 32 px entre columnas y 48 px entre filas (el inicio pasa de flex a rejilla). Cabecera fija al hacer scroll, translúcida con desenfoque, filo suave y menú a 16 px con más separación; el resumen de la cesta se queda bajo ella. Pie más ligero: más relleno, letra de 16 px, títulos atenuados, boletín sin caja blanca y franja inferior sin mayúsculas; la pegatina del pie va entre el lema y las columnas, y Nosotros ya no lleva (chocaba con la del final de la página).

- 2026-12-11: fase 1 del plan de limpieza visual (quitar ruido): un solo banner por página (fuera el verde y el malva del inicio y el rojo del final de Nosotros), casi rectos (±0,5°) y más lentos (80 s por vuelta). Como mucho una pegatina por pantalla: fuera la placa y la gota de Colaboraciones, el sello de la cabecera de Cuenta y el ticket de Para llevar. Menú, botones, chips, "Ver todo", filtros y enlaces pequeños sin mayúsculas, a 13–15 px y sin espaciado extra. Sombra dura solo en el botón rojo principal y en las piezas tipo pegatina (tarjeta del hero, cápsulas, pegatinas); los botones blancos, el aviso de sellos, la etiqueta NUEVO, las recompensas y la cronología van sin ella, y los carnés de Cuenta llevan una sombra suave.

- 2026-12-11: hero más limpio (punto 1 del plan de limpieza): se mantienen la foto con velo, el círculo verde, el vaso y la tarjeta con su insignia (decisión de la autora); se quitan la flor giratoria y los trazos blancos (flecha, destellos y líneas de movimiento, antiguo componente `heroDoodles`).

- 2026-12-11: página de cesta completa (`cesta.html`, a petición de la autora en vez de un panel lateral). La cesta se guarda en `localStorage` (`brewco-cart`) y empieza con dos productos de ejemplo; el icono de la cabecera es un enlace a la cesta y su número es el total real. Las tarjetas (`cartData()` en `js/components.js`) y las fichas (`data-` en `.product`) llevan nombre, foto, enlace, tipo, opciones y precio; desde la ficha se guardan las opciones elegidas. La página agrupa "Para llevar" (recogida) y "Envío a casa" (cafés), con cantidad, quitar, subtotal, envío 3,90 € o gratis desde 30 € en café con barra de progreso, recogida gratis, sellos que se suman, código PRIMERCAFE (10 %) y "Finalizar compra" como demo; con la cesta vacía muestra enlaces a Café y Para llevar.

- 2026-12-11: las tarjetas de bebida usan el mismo diseño que las de café (`.card`: foto a sangre, favorito, "+" que se despliega en "Añadir", etiqueta de tipo, nombre y precio en una línea), a petición de la autora. El tamaño se elige en la ficha, no en la tarjeta. Los filtros de Para llevar usan `data-type`. Fuera los estilos `.drink*` antiguos.

- 2026-12-11: fotos de bebidas normalizadas en `assets/img/drink-card-*.jpg` (600 × 750, fondo blanco puro, vaso centrado, de la misma altura y apoyado en la misma línea), generadas desde las originales con un script de la IA que mide el vaso de cada foto a mano. Las originales se conservan (las `product-*` siguen usándose en las tarjetas del inicio).

- 2026-12-11: la cabecera y la cortina de Para llevar pasan de malva a verde (`.page-hero--green`, #c0d47f) porque el malva no gustaba a la autora; la pegatina "Sin colas" pasa a rojo para contrastar.

- 2026-12-11: Para llevar sin la sección "Así de fácil" y solo con las 8 bebidas que tienen foto (se quitan las ilustradas, decisión de la autora). Filtros: Todo / Con café / Matcha / Sin café. Fotos más grandes (hueco de 400 px) y la del taro recortada para que no quede pequeña. "Combina con" de los cafés apunta ahora a bebidas con foto.

- 2026-12-11: cinco fotos nuevas de la autora, renombradas en `assets/img/drink-*.jpg`: Iced matcha, Cold brew (ahora con leche fría), y tres bebidas nuevas para aprovecharlas: Iced mocha (fríos), Nube de coco y Taro latte (sin café). La carta tiene 15 bebidas; `photo` guarda el nombre del archivo con su extensión. Siguen ilustradas las calientes (flat white, cappuccino, espresso, matcha latte, chai, chocolate) y el matcha de fresa: faltan fotos.

- 2026-12-11: las bebidas con foto propia la usan en la carta, en su ficha y en "Combina con" (campo `photo` en `DRINKS`): Iced Caramel Latte (`product-cup-hand`), Mango Cold Brew (`product-straw-cup`) y Blue Velvet Latte (`product-iced-blue`), a petición de la autora. Las otras nueve siguen con vaso ilustrado hasta tener fotos. Hueco de imagen de las tarjetas de bebida a 300 px de alto.

- 2026-12-11: la ficha sirve también para las bebidas (`producto.html?b=slug`, `drinkPage()`): vaso ilustrado grande sobre su color, tamaño Normal 240 ml / Grande 355 ml, leche (avena y almendra +0,30 €; no en espresso ni cold brew), extras (shot extra solo en bebidas con café, sirope, poco hielo en frías), tienda y hora de recogida, ingredientes y alérgenos, y "Más para llevar". Todas las tarjetas de bebida enlazan a su ficha y el menú marca PARA LLEVAR. Ficha más limpia (decisión de la autora): sin pegatinas sobre la foto ni bordes fuertes; notas de cata como etiquetas de color bajo el precio, opciones en pastillas `.choice` (grupos de una o varias) que recalculan el precio, ventajas en una línea discreta y desplegables con líneas finas.

- 2026-12-11: ficha de producto (`producto.html?c=slug`, generada por `productPage()` con los datos de `COFFEES` en `js/components.js`, todos inventados): migas, foto grande con las notas de cata como pegatinas, origen y región, historia, precio, tueste de 1 a 5 en granos, formato (250 g / 1 kg; 10 / 30 cápsulas; 100 / 250 g de soluble) y cantidad que actualizan el precio, molienda por método solo en grano y molido, "Añadir a la cesta" (el +N vuela a la cesta), ventajas, desplegables Origen / Cómo prepararlo / Envíos, bloque "Combina con" que enlaza a una bebida de Para llevar y "También te gustará". Todas las tarjetas de producto enlazan a su ficha (las de bebidas, a Para llevar); en la ficha el menú marca CAFÉ.

- 2026-12-11: fuera MERCH (no había página). Menú: CAFÉ (tienda de grano, molido, cápsulas y soluble; el favorito que era bebida pasa a ser la bolsa Crumb & Brew) · PARA LLEVAR (nueva `para-llevar.html`, cabecera y cortina verdes) · COLABORACIONES · NOSOTROS. Para llevar: barra de pedido (tienda y hora de recogida), filtros Todo / Café caliente / Fríos / Matcha / Sin café, carta de 12 bebidas (`DRINKS` en `js/components.js`) dibujadas como vasos ilustrados SVG (caliente con faja o con hielo y pajita) porque no hay fotos de cada bebida, tamaño Normal/Grande que cambia el precio, "Añadir" con el +1 a la cesta y tres pasos "Así de fácil". El destacado de merch del inicio pasa a "Pide online" y enlaza a Para llevar.

- 2026-12-11: movimientos más sutiles a petición de la autora: el logo solo se inclina -10° al pasar el ratón (antes giraba 360° y crecía) y los iconos de buscar, cuenta y cesta solo cambian a un fondo verde suave, sin crecer ni girar. Títulos grandes con más aire entre letras (H2 de -4,16 a -1,5 px; cabeceras de -9 a -2 px). Limpieza: fuera CSS sin uso (botones menta y verde, `serifless`, `nowrap`, banda verde, `panels`…), el código de sellos antiguo de `animations.js`, la imagen `account-order.png` y el icono `heart-11.svg`; el logo de las tarjetas de la cuenta es el componente `brand` en vez de SVG repetido. Pegatinas de Collabs recolocadas para no tapar el título.

- 2026-12-11: vaso del hero mejorado sin foto nueva (la autora no tenía una mejor): `assets/img/hero-latte.png` pasa de 454 × 649 a 908 × 1298 px (doble resolución para pantallas de alta densidad), ampliado con interpolación bicúbica y enfoque suave, con el contorno rehecho (máscara suavizada y recortada ~1 px para quitar el halo y los dientes del recorte automático). Además lleva un contorno blanco de pegatina horneado en la imagen, trazado sobre una silueta suavizada (no copia los dientes de la foto) de unos 7 px de grosor (4 px sobre la foto y 3 px hacia fuera, decisión de la autora), como las pegatinas troqueladas de la marca; silueta muy suavizada (esquinas redondeadas, laterales rectos, hielo en una sola onda) para que las líneas queden limpias; la imagen es de 944 × 1334 px con margen y `.hero__cup img` la compensa en el CSS. Pesa ~1,9 MB. Una foto original en alta resolución seguiría dando más detalle; también se puede reescalar con IA en Figma Weave si la autora vincula su cuenta.

- 2026-12-11: toda la web en español (`lang="es"`) con el glosario aprobado por la autora: eslóganes adaptados ("EXPRÉSATE CON UN EXPRESO", "#POSOSDEBUENROLLO"…), menú CAFÉ · MERCH · COLABORACIONES · NOSOTROS, títulos, pegatinas, cápsulas y pie. Se mantienen en inglés los nombres de producto (Iced Caramel Latte, Maji Kenya…), "Brew&Co" y #BREWCREW. Precios en euros con formato español (14,50 €, se convierte en `productCard`). Categorías traducidas también en los datos (`cat`) porque los filtros comparan el texto; los chips de Collabs filtran por `data-type`. Ajustes por longitud: cápsulas largas reducen su letra solas, título de Nosotros a 132 px, título del capítulo a 30 px y título de la cronología sin ancho fijo. Figma sigue en inglés.

- 2026-12-11: rama `cuenta-y-espanol`. Página de cuenta rediseñada y ya en español: carné de socio con los datos (iniciales en lugar de foto, sello "Brew crew", nombre, nº de socio, socio desde, tienda favorita, cumpleaños, código de barras) junto a la tarjeta de sellos, ambas de 500 × 318 px, giradas y solapadas como sobre una mesa; al pasar el ratón se enderezan y suben en 0,7 s con curva suave (decisión de la autora). Correo y teléfono en una línea con "Editar datos"; recompensas en una fila de tres. El progreso es un aviso en cápsula verde encima de la tarjeta ("¡Ya llevas 7 de 10 sellos!…" con barra y "Cómo funciona"), no una columna (decisión de la autora). La tarjeta no lleva pegatina porque tapaba la página. Los sellos ya no se pulsan (los da cada compra): `js/interactions.js` los dibuja desde `data-stamps`/`data-total` del HTML y, al aparecer la tarjeta, caen en cascada como un tampón (110 ms entre sellos, ~1 s en total) mientras sube el contador; el siguiente hueco late una vez. Datos completados y coherentes: recompensas con fecha futura, bloqueadas con "Te falta…", pedidos de 2026 con productos reales, estados y precios en euros. Plan pendiente: punto 1 (vaso del hero, a la espera de una foto en alta resolución de la autora) y punto 5 (traducir el resto de la web, con glosario de eslóganes y moneda a confirmar).

- 2026-11-11: nuevo símbolo del logo: grano de café formado por una C (lado izquierdo) y una B (raja en S suelta como trazo vertical y dos curvas a la derecha), girado -18°, línea redondeada. Sustituye a la X del círculo rojo en cabecera, pie y tarjeta de fidelidad (`LOGO_MARK` en `js/components.js`), con el círculo ampliado a 52 px y el grano a 38 px para darle protagonismo. En el vaso del hero va solo el grano en rojo, sin círculo y grande (unos 75 px), sobre el texto BREW&CO (decisión de la autora). Archivos: `assets/icons/logo-bean.svg` (marrón), `logo-bean-cream.svg` (crema) y `favicon.svg` (círculo rojo), enlazado como favicon en las cinco páginas. Diseñado a partir de referencias de la autora; ella lo podrá redibujar en Figma.

- 2026-11-11: fase 5 de armonía (legibilidad y contenido): tamaños mínimos de texto (etiquetas en mayúsculas 11 px, texto pequeño 13 px, párrafos 16 px; navegación 13 px, pie 11–14 px). Productos con nombre, notas de sabor y precio propios en `HOME_PRODUCTS`, `FAV_PRODUCTS` y `SHOP_PRODUCTS` (inventados); nombres y descripciones largos se recortan con puntos suspensivos. Collabs con nombre y fecha propios en 2026 (la marca existe desde 2026), cronología con fechas y sin títulos repetidos, pies de polaroid, subtítulo del hero, pie y datos de la cuenta sin textos de relleno. La historia de About es un borrador de la IA colocado de forma provisional (enlaza con la cronología y repite el "borrowed grinder" como hilo conductor); la autora lo revisará.

- 2026-11-11: fase 4 de armonía (componentes): tarjeta de producto con la categoría como etiqueta de contorno (usa `cat` si existe), más aire y un filo marrón suave. Pies de foto de collabs como franja crema pegada al borde inferior, con nombre a 13 px y fecha a 11 px (antes chapas flotantes de 8–10 px). Pegatinas ancladas a bordes y esquinas: el sello de Cuenta pasa de la barra lateral al borde de la tarjeta de fidelidad, la flor de About a la esquina de la primera polaroid y el sello de Collabs al borde superior del bloque rojo; se quitan "Second cup" (Cuenta), "Stay loud" (About) y la flor del bloque rojo de Collabs.

- 2026-11-11: fase 3 de armonía (cabeceras): Tienda, Collabs, Cuenta y About comparten `.page-hero`: 400 px de alto, antetítulo, título de 112 px y subtítulo abajo a la izquierda, y fondo del color de su cortina (tienda roja, collabs azul, cuenta menta, about verde). Texto blanco solo sobre rojo; en colores claros, tinta marrón. About usa la variante destacada `.page-hero--feature` (690 px como el hero del inicio, título de 150 px), porque es la página del equipo y no comercial (decisión de la autora): fondo crema (`.page-hero--base`) en vez de verde y foto grande a la derecha sobre un círculo verde, como el vaso del inicio, con destellos rojo y marrón (la autora descartó el verde de fondo y el cuadrado azul) y las etiquetas SINCE 2026 y MADE WITH LOVE en sus esquinas, y tras la cabecera va un banner malva. Cuenta pasa de tres a dos pegatinas.

- 2026-11-11: fase 2 de armonía (ritmo del inicio): "Your favourites" y "Most popular" se combinan en una sola selección de 4 productos, "Our coffee bar" (`HOME_PRODUCTS`), sobre la banda azul; se probaron pestañas y un interruptor, pero la autora prefirió una selección fija. La tienda gana un bloque "Customer favourites" (`FAV_PRODUCTS`, panel azul sobre la rejilla) que se oculta al filtrar sobre la banda azul; se elimina la banda verde de Most popular. "Our vibe" tiene fondo verde y las cápsulas e icono verdes pasan a color `base`. Botones de destacados corregidos ("Shop coffee", "Shop merch" a la tienda). Secuencia de color: marrón, azul, base, base, verde, marrón, separadas por los tres banners. Pegatina del sello movida a x 1000.

- 2026-11-11: fase 1 de armonía visual (sistema base): variables `--ink` (marrón, sustituye a todo el negro puro), `--base` (#fefefc, casi blanco; antes #f4f3f0, #faf8f4 y #fdfcf9, aclarado a petición de la autora), `--gutter` (48 px, contenido de 1344 px), `--space-1/2/3` (32/64/96 px) y `--r-box`/`--r-ctrl` (10/6 px; fotos rectas). Todos los títulos en Bricolage gruesa (se acaban los títulos finos) con H2 a 64 px. Botones: rojo principal y blanco con contorno secundario (desaparecen los menta y verde). Plan pendiente: fase 2 ritmo del inicio, fase 3 cabeceras de página, fase 4 componentes, fase 5 legibilidad y contenido.

- 2026-11-11: tienda sin pegatinas (tampoco en el pie; `FOOTER_STICKERS` sin entrada para `tienda.html`), fondo de productos gris claro #f4f3f0 en vez de azul y más aire: cabecera 72 px de relleno, márgenes laterales de 64 px y separación entre tarjetas de 32 × 48 px.

- 2026-11-11: hero: el recorte verde pasa a ser un círculo opaco de 480 px detrás del vaso, la flecha se redibuja con curvas continuas y el logo vuelve al centro del vaso aunque la tarjeta lo tape en parte (decisión de la autora).

- 2026-11-11: hero ajustado: recorte verde translúcido (opacidad 0,72, sin sombra; `mix-blend-mode` no se pintaba sobre la foto), tarjeta en left 300 / top 200 montada unos 160 px sobre el vaso, y logo del vaso desplazado a la zona visible.

- 2026-11-11: hero rehecho para que parezca una sola pieza: tarjeta más pequeña (560 px, título 60 px), vaso ladeado 9° sobre un recorte verde poligonal con sombra marrón, logo impreso en el vaso con texto curvado y fusión multiply, y trazos blancos (flecha de la tarjeta al vaso, destellos y líneas de movimiento). Sustituye a la mancha menta y la etiqueta redonda.

- 2026-11-11: hero con vaso de iced latte (`assets/img/hero-latte.png`, recortado de una foto aportada por la autora), mancha menta, etiqueta con el logo y velo marrón al 35 % sobre la foto. La tarjeta pasa a left 260 px para que tarjeta y vaso queden centrados; el vaso entra tras la tarjeta y flota despacio. Se quitan las pegatinas "Sunny sip" y "Hot stuff" del hero.

- 2026-11-11: "Our vibe" pasa de 650 a 520 px de alto (CSS y constante H de la física), para reducir el espacio en blanco.

- 2026-11-11: los banners avanzan siempre a velocidad constante y con su inclinación fija; ya no aceleran, frenan ni se inclinan con el scroll.
- 2026-11-11: cápsulas de "Our vibe" con relleno de color, borde y sombra marrones y texto marrón salvo en rojo. Los iconos conservan su recorte de color original, sin borde ni sombra (decisión de la autora). Caída y empuje del ratón más suaves y lentos. Etiqueta NEW más grande, en rojo, y hover de tarjetas más pausado (elevación 0,7 s y zoom 1,2 s).
- 2026-11-09: inicio con menos pegatinas. En "Our vibe" no hay pegatinas fijas, y los cuatro iconos caen e interactúan junto a las cápsulas (única excepción a "pegatinas sin animación").
- 2026-11-09: cortina entre páginas acelerada (0,2 s al salir y 0,24 s al entrar). Colección de pegatinas ampliada con estallido, ticket, bocadillo y combinación de icono y etiqueta, y textos y colores variables mediante atributos `data-` (repartidas por las cinco páginas y el pie, sin animación ni tapar tarjetas).
- 2026-11-09: fase 4 aplicada: cortina de color al cambiar de página, "+1" que vuela a la cesta, sellos estampables (no se guardan al recargar), filtros reales en tienda (categorías y tamaños de ejemplo en `SHOP_PRODUCTS`) y en Collabs (atenúan para no romper el mosaico), cronología que se dibuja con el scroll y polaroids que se mueven y vuelven a su sitio. Las pegatinas siguen sin animación.
- 2026-11-09: fase 3 aplicada: pegatinas SVG propias (sello troquelado, placa, sello circular, flor con grano e iconos) en `STICKERS` de `js/components.js`, colocadas con `data-c="sticker"` y coordenadas en cada HTML. Máximo unas dos por pantalla, sin animación y sin tapar tarjetas ni fotos (decisión de la autora). Faltan las ilustraciones con personas, a dibujar por la autora en Figma. Siguiente: fase 4.
- 2026-11-09: tarjeta de producto rediseñada (foto a sangre, nombre y precio en una línea, "+" que se despliega en "Add to bag"). Tienda con cabecera compacta, filtros en un panel que se abre con un botón y cuatro columnas a todo el ancho; se quita la paginación por redundante con "Load more". Los filtros aún no filtran productos.
- 2026-11-09: fase 2 aplicada en código (Figma ya no coincide): fotos con esquinas rectas o casi rectas, bordes más finos y sombras duras solo en botones, cápsulas y piezas tipo pegatina (tarjeta del hero, cita). Mapa de About a todo el ancho, sin franja verde. Plan pendiente: fase 3 (pegatinas) y fase 4 (momentos creativos).
- 2026-11-09: fase 1 aplicada: imagen del hero fija, aparición y títulos más limpios, hover de productos reducido y Most popular con productos propios.
- 2026-11-08: añadidos hover de Figma, zoom en collabs, banners con eslóganes en movimiento y cápsulas con física.
- 2026-11-08: web maquetada en código fiel a Figma, cinco páginas enlazadas y sin animaciones. Siguiente paso: proponer animaciones por sección.
- 2026-11-08: creada la memoria académica como documento editable.
- 2026-11-08: inicio del proyecto. Carpeta vacía, Figma conectado, aún sin leer el diseño.
