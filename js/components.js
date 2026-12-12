/* ==========================================================================
   Piezas que se repiten en varias páginas.
   En el HTML se escribe <div data-c="nombre"></div> y aquí se sustituye por su
   contenido. Así la cabecera, el pie, etc. se cambian en un solo sitio.
   ========================================================================== */

const ICON = 'assets/icons/';
const IMG = 'assets/img/';
const arrow = (name = 'arrow-white-18') => `<img src="${ICON}${name}.svg" alt="" width="18" height="18">`;

/* Enlaces de toda la web */
const PAGES = { home: 'index.html', shop: 'tienda.html', collabs: 'collabs.html', about: 'about.html', account: 'cuenta.html', togo: 'para-llevar.html', cart: 'cesta.html', legal: 'legal.html' };

/* Logo: grano de café formado por las letras B y C (también en assets/icons/logo-bean.svg) */
const LOGO_MARK = `<svg viewBox="10 10 140 140" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g transform="rotate(-18 80 80)"><path d="M81 36 C75 58 91 102 81 124"/><path d="M84 22 C108 22 122 40 120 62 C119 74 110 80 95 80"/><path d="M95 80 C114 80 124 98 120 114 C116 132 100 140 82 138"/><path d="M71 25 C50 30 38 52 38 80 C38 108 50 130 71 135"/></g></svg>`;

const logo = (light) => `
  <a class="logo${light ? ' logo--light' : ''}" href="${PAGES.home}" aria-label="Brew&Co, inicio">
    <span class="logo__mark">${LOGO_MARK}</span><span class="logo__word">Brew&amp;Co</span>
  </a>`;

const components = {
  /* Logo sin enlace, para las tarjetas de la cuenta */
  brand: () => `<div class="logo"><span class="logo__mark">${LOGO_MARK}</span><span class="logo__word">Brew&amp;Co</span></div>`,

  header: () => `
    <header class="header">
      <div class="header__inner">
        ${logo()}
        <nav class="nav" id="nav" aria-label="Principal">
          ${[['Café', PAGES.shop], ['Para llevar', PAGES.togo], ['Colaboraciones', PAGES.collabs], ['Nosotros', PAGES.about]]
            .map(([t, h]) => `<a class="nav__link" href="${h}">${t}<span class="nav__line"></span></a>`).join('')}
        </nav>
        <div class="tools">
          <button class="tool menu-toggle" type="button" aria-label="Abrir el menú" aria-expanded="false" aria-controls="nav"><span class="menu-toggle__bars" aria-hidden="true"></span></button>
          <button class="tool" type="button" aria-label="Buscar"><img src="${ICON}search-20.svg" alt="" width="20" height="20"></button>
          <a class="tool" href="${PAGES.account}" aria-label="Mi cuenta"><img src="${ICON}user-20.svg" alt="" width="20" height="20"></a>
          <a class="tool" href="${PAGES.cart}" aria-label="Cesta"><img src="${ICON}bag-20.svg" alt="" width="20" height="20"><span class="tool__badge">2</span></a>
        </div>
      </div>
    </header>`,

  footer: () => `
    <footer class="footer">
      ${footerSticker()}
      <div class="footer__top">
        <div>
          ${logo(true)}
          <p class="footer__tagline">Buen café, ideas con ganas y objetos que merece la pena guardar. Hecho entre amigos desde 2026.</p>
        </div>
        <div class="footer__right">
          <div class="footer__cols">
            <div class="footer__col">
              <p class="footer__title">Explora</p>
              <ul class="footer__list footer__list--bold">
                <li><a href="${PAGES.shop}">Tienda de café</a></li>
                <li><a href="${PAGES.togo}">Para llevar</a></li>
                <li><a href="${PAGES.collabs}">Colaboraciones</a></li>
                <li><a href="${PAGES.about}">Nosotros</a></li>
              </ul>
            </div>
            <div class="footer__col">
              <p class="footer__title">Pásate a saludar</p>
              <ul class="footer__list">
                <li>hello@brewandco.com</li>
                <li>+34 912 345 678</li>
                <li>Calle del Café 123, Ciudad</li>
              </ul>
            </div>
          </div>
          <form class="news" onsubmit="return false">
            <p class="news__eyebrow">Lo bueno, a tu correo</p>
            <h3 class="news__title display">¿Novedades, lanzamientos y café gratis?</h3>
            <div class="news__field">
              <input type="email" placeholder="Tu correo electrónico" aria-label="Tu correo electrónico">
              <button type="submit" aria-label="Enviar"><img src="${ICON}arrow-black-20.svg" alt="" width="20" height="20"></button>
            </div>
            <p class="news__note">Sin spam. Solo novedades sabrosas.</p>
          </form>
        </div>
      </div>
      <div class="footer__bottom">
        <p>© 2026 Brew&amp;Co</p>
        <div class="footer__legal"><a href="${PAGES.legal}#privacidad">Privacidad</a><a href="${PAGES.legal}#condiciones">Condiciones</a><a href="${PAGES.legal}#cookies">Cookies</a></div>
        <p>Hecho con cafeína</p>
      </div>
    </footer>`,

  /* Banda inclinada. data-color: red | green | mauve · data-x: desplazamiento del texto · data-left: posición de la banda */
  marquee: ({ color = 'red', x = '-417.83', left = '0' }) => {
    const text = BANNER_TEXT[color].join('  ✦  ').concat('  ✦  ').repeat(5);
    return `
      <div class="marquee" aria-hidden="true">
        <div class="marquee__band marquee__band--${color}" style="left:${left}px">
          <div class="marquee__track display" style="left:${x}px"><span>${text}</span><span>${text}</span></div>
        </div>
      </div>`;
  },

  /* Filas de productos: la selección del inicio, o data-set="favs" para los favoritos de la tienda */
  products: ({ set }) => (set === 'favs' ? FAV_PRODUCTS : HOME_PRODUCTS).map(p => productCard(p)).join(''),

  /* Ficha de un café (producto.html?c=...) */
  productPage: () => productPage(),

  /* Carta de bebidas para llevar */
  drinks: () => DRINKS.map(drinkCard).join(''),

  /* Rejilla de la tienda */
  shopGrid: () => SHOP_PRODUCTS.map(p => productCard(p, [175.487, 220.984])).join(''),

  gallery: () => `
    <div class="gallery">
      <a class="art" data-type="collabs" href="${PAGES.collabs}" style="grid-column:1/span 6;grid-row:1/span 4">
        <img src="${IMG}collab-crowd.png" alt="Gente tomando café a la puerta de una cafetería" width="656" height="468">
        <div class="art__info">${artText('Noche de apertura', 'Mar 2026', 'collabs')}</div>
      </a>
      ${art('10/span 3', '1/span 2', [['collab-table', 0, -196.6, 317.4, 564.5]], 'Personas en un taller de café', 'events', 'Taller de latte art', 'May 2026')}
      <a class="art art--round" data-type="events" href="${PAGES.collabs}" style="grid-column:10/span 3;grid-row:3/span 2">
        <div class="art__clip"><div class="art__crop"><img src="${IMG}collab-iced.png" alt="Dos cafés con hielo"></div></div>
        <div class="art__info">${artText('Fiesta cafetera de barrio', 'Abr 2026', 'events')}</div>
      </a>
      <a class="art" data-type="videos" href="${PAGES.collabs}" style="grid-column:1/span 6;grid-row:5/span 2">
        <div class="art__crop"><img src="${IMG}collab-bags.png" alt="Bolsas de café de colores"></div>
        <div class="art__info">${artText('Serie de tuestes de color', 'Jun 2026', 'videos')}</div>
        <span class="art__play"><img src="${ICON}play-32.svg" alt="Reproducir" width="32" height="32"></span>
      </a>
      ${art('10/span 3', '5/span 2', [['collab-espresso-blend', 0, -41.6, 324.4, 295.3]], 'Mano sujetando una bolsa de café', 'collabs', 'Lanzamiento de Espresso Blend', 'Jul 2026')}
      ${art('7/span 3', '1/span 3', [['collab-pink-bag', -15.6, -60.6, 330, 495]], 'Bolsa de café rosa junto a cafés con hielo', 'collabs', 'Edición rosa', 'Ago 2026')}
      ${art('7/span 3', '4/span 3', [['collab-overhead', -19.6, -60.6, 392, 523]], 'Vista desde arriba de una cafetería llena', 'events', 'Mercadillo del domingo', 'Sep 2026')}
    </div>`,

  /* Círculo verde detrás del vaso del hero */
  heroShape: () => `
    <div class="hero__shape" aria-hidden="true">
      <svg width="480" height="480" viewBox="0 0 480 480">
        <circle cx="240" cy="240" r="240" style="fill:var(--green)"/>
      </svg>
    </div>`,

  /* Logo impreso sobre el vaso, con el texto curvado como si rodeara el plástico */
  cupPrint: () => `
    <svg class="hero__cup-print" width="392" height="560" viewBox="0 0 392 560" aria-hidden="true">
      <path id="cup-arc" d="M86 410Q196 432 306 410" fill="none"/>
      <g transform="translate(200 340) scale(.62) translate(-80 -80)" fill="none" style="stroke:var(--red)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-18 80 80)"><path d="M81 36 C75 58 91 102 81 124"/><path d="M84 22 C108 22 122 40 120 62 C119 74 110 80 95 80"/><path d="M95 80 C114 80 124 98 120 114 C116 132 100 140 82 138"/><path d="M71 25 C50 30 38 52 38 80 C38 108 50 130 71 135"/></g></g>
      <text class="wordmark" text-anchor="middle" font-size="36" letter-spacing="-1.6" style="fill:var(--brown)"><textPath href="#cup-arc" startOffset="50%">BREW&amp;CO</textPath></text>
      <text x="196" y="448" text-anchor="middle" font-size="9" letter-spacing="2.6" style="fill:var(--brown)">ICED LATTE</text>
    </svg>`,

  vibe: () => `
    <section class="vibe">
      <h2 class="vibe__title display">Nuestro rollo.</h2>
      ${vibePieces()}
    </section>`,

  /* Pegatina. data-name: stamp | plaque | seal | flower · data-x, data-y: posición · data-rot: giro · data-color: color de la pegatina */
  sticker: ({ name, x = 0, y = 0, rot = 0, c, ...options }) => `
    <div class="sticker" style="left:${x}px;top:${y}px;--rot:${rot}deg" aria-hidden="true">${STICKERS[name](options)}</div>`,
};

/* --- Pegatinas de la marca ---
   Formas: stamp, plaque, seal, flower, burst, ticket, bubble, combo.
   Cada una acepta su color y sus textos desde los atributos data- del HTML. */
const paint = color => `style="fill:var(--${color})"`;
const dieCut = 'stroke="#fff" stroke-width="4" stroke-linejoin="round"';
const inkFor = color => (['brown', 'red'].includes(color) ? '#fff' : 'var(--brown)');
/* Tamaño de letra que hace caber un texto en un ancho */
const fit = (text, width, max) => Math.min(max, width / (text.length * .58)).toFixed(1);

const FOOTER_STICKERS = {
  'index.html': { name: 'combo', x: 372, y: 70, rot: -7, color: 'mint', icon: 'cup', tag: 'OTRA TAZA', tagColor: 'red' },
  'cuenta.html': { name: 'flower', x: 372, y: 70, rot: 10, color: 'mint', lobes: '6', center: 'star' },
};

/* Pegatina del pie según la página; la tienda y Colaboraciones (ya lleva el sello del panel final) no llevan */
function footerSticker() {
  const options = FOOTER_STICKERS[location.pathname.split('/').pop() || 'index.html'];
  return options ? components.sticker(options) : '';
}

function bean(x, y, size, color, crease) {
  return `<g transform="translate(${x} ${y}) scale(${size}) rotate(35)"><ellipse rx="16" ry="22" style="fill:${color}"/><path d="M-1 -21C8 -8 -8 8 1 21" fill="none" style="stroke:${crease}" stroke-width="3" stroke-linecap="round"/></g>`;
}

function lineIcon(name, cx, cy, size, color) {
  return `<g transform="translate(${cx - 32 * size} ${cy - 32 * size}) scale(${size})" fill="none" style="stroke:${color}" stroke-width="${(3.4 / size).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round">${ICON_SHAPES[name]}</g>`;
}

/* Borde troquelado como el de un sello de correos */
function perforatedPath(w, h, r) {
  const edge = (length, step) => {
    const notches = Math.floor(length / (r * 3.3));
    const gap = (length - notches * 2 * r) / (notches + 1);
    return step(gap, notches);
  };
  const top = edge(w, (g, n) => `h${g}` + `a${r} ${r} 0 0 0 ${2 * r} 0h${g}`.repeat(n));
  const right = edge(h, (g, n) => `v${g}` + `a${r} ${r} 0 0 0 0 ${2 * r}v${g}`.repeat(n));
  const bottom = edge(w, (g, n) => `h${-g}` + `a${r} ${r} 0 0 0 ${-2 * r} 0h${-g}`.repeat(n));
  const left = edge(h, (g, n) => `v${-g}` + `a${r} ${r} 0 0 0 0 ${-2 * r}v${-g}`.repeat(n));
  return `M0 0${top}${right}${bottom}${left}Z`;
}

/* Formas calculadas con coordenadas polares */
function polarPath(cx, cy, radiusAt, steps = 160) {
  const points = Array.from({ length: steps }, (_, i) => {
    const angle = i / steps * Math.PI * 2;
    const r = radiusAt(angle, i);
    return `${(cx + r * Math.cos(angle)).toFixed(2)} ${(cy + r * Math.sin(angle)).toFixed(2)}`;
  });
  return `M${points.join('L')}Z`;
}
const flowerPath = (cx, cy, radius, lobes) => polarPath(cx, cy, a => radius * (1 + .13 * Math.cos(a * lobes)));
const burstPath = (cx, cy, outer, inner, tips) => polarPath(cx, cy, (a, i) => (i % 2 ? inner : outer), tips * 2);
const blobPath = (cx, cy, radius) => polarPath(cx, cy, a => radius * (1 + .1 * Math.cos(a * 3 + 1) + .06 * Math.cos(a * 5)));

const ICON_SHAPES = {
  bean: '<g transform="rotate(35 32 32)"><ellipse cx="32" cy="32" rx="15" ry="22"/><path d="M31 10C40 23 24 41 33 54"/></g>',
  drop: '<path d="M32 9C32 9 15 29 15 41A17 17 0 0 0 49 41C49 29 32 9 32 9Z"/>',
  cup: '<path d="M14 27H44V39A13 13 0 0 1 31 52H27A13 13 0 0 1 14 39Z"/><path d="M44 31H48A6 6 0 0 1 48 43H43"/><path d="M24 10C20 14 28 16 24 21"/><path d="M34 10C30 14 38 16 34 21"/>',
  sun: '<circle cx="32" cy="32" r="11"/><path d="M32 8V14M32 50V56M8 32H14M50 32H56M15 15L19 19M45 45L49 49M49 15L45 19M19 45L15 49"/>',
  star: '<path d="M32 8L39 24L56 26L43 38L47 55L32 46L17 55L21 38L8 26L25 24Z"/>',
};

let stickerCount = 0;
const STICKERS = {
  stamp: ({ color = 'green', top = 'PRIMER CAFÉ', big = '10% DTO.', small = 'EN TU PRIMER PEDIDO' }) => `
    <svg width="190" height="116" viewBox="0 0 190 116">
      <path d="${perforatedPath(190, 116, 5)}" ${paint(color)} ${dieCut}/>
      <g text-anchor="middle" style="fill:${inkFor(color)}">
        <text class="dm" x="95" y="32" font-size="11" letter-spacing="1.6">${top}</text>
        <text x="95" y="74" font-size="${fit(big, 160, 40)}" letter-spacing="-1">${big}</text>
        <text class="dm" x="95" y="94" font-size="8.5" letter-spacing="1.1">${small}</text>
      </g>
    </svg>`,

  plaque: ({ color = 'brown', line1 = 'PEQUEÑO RITUAL.', line2 = 'GRAN MOMENTO.' }) => `
    <svg width="240" height="130" viewBox="0 0 240 130">
      <path d="M12 30Q12 18 24 18H80C95 18 100 0 120 0C140 0 145 18 160 18H216Q228 18 228 30V118Q228 130 216 130H24Q12 130 12 118Z" ${paint(color)} ${dieCut}/>
      <g text-anchor="middle" style="fill:${inkFor(color)}">
        <text x="120" y="21" font-size="15">✦</text>
        <text x="120" y="63" font-size="${fit(line1, 190, 30)}" letter-spacing="-.6">${line1}</text>
        <text x="120" y="104" font-size="${fit(line2, 196, 40)}" letter-spacing="-1.2">${line2}</text>
      </g>
    </svg>`,

  seal: ({ color = 'blue', text = 'TUESTE CON GANAS|RECIÉN HECHO', center = 'bean' }) => {
    const id = `seal-${stickerCount++}`;
    const ink = inkFor(color);
    return `
    <svg width="160" height="160" viewBox="0 0 160 160">
      <circle cx="80" cy="80" r="76" ${paint(color)} ${dieCut}/>
      <path id="${id}" d="M80 80m-59 0a59 59 0 1 1 118 0a59 59 0 1 1 -118 0" fill="none"/>
      <text font-size="15" style="fill:${ink}"><textPath href="#${id}" textLength="366" lengthAdjust="spacing">${text.split('|').join(' ✦ ')} ✦</textPath></text>
      ${center === 'bean' ? bean(80, 80, 1.3, ink, `var(--${color})`) : lineIcon(center, 80, 80, 1.05, ink)}
    </svg>`;
  },

  flower: ({ color = 'green', lobes = '8', center = 'bean' }) => {
    const ink = inkFor(color);
    return `
    <svg width="130" height="130" viewBox="0 0 130 130">
      <path d="${flowerPath(65, 65, 56, Number(lobes))}" ${paint(color)} ${dieCut}/>
      ${center === 'bean' ? bean(65, 65, 1.25, ink, `var(--${color})`) : lineIcon(center, 65, 65, 1.05, ink)}
    </svg>`;
  },

  burst: ({ color = 'red', line1 = 'QUE', line2 = 'QUEMA' }) => `
    <svg width="150" height="150" viewBox="0 0 150 150">
      <path d="${burstPath(75, 75, 73, 59, 14)}" ${paint(color)} ${dieCut}/>
      <g text-anchor="middle" style="fill:${inkFor(color)}">
        <text x="75" y="71" font-size="${fit(line1, 88, 32)}" letter-spacing="-1">${line1}</text>
        <text x="75" y="100" font-size="${fit(line2, 92, 28)}" letter-spacing="-.8">${line2}</text>
      </g>
    </svg>`,

  ticket: ({ color = 'mint', top = 'ENTRADA', big = 'UNA TAZA MÁS', icon = 'cup' }) => {
    const ink = inkFor(color);
    return `
    <svg width="220" height="96" viewBox="0 0 220 96">
      <path d="M0 0H54a10 10 0 0 0 20 0H220V96H74a10 10 0 0 0 -20 0H0Z" ${paint(color)} ${dieCut}/>
      <path d="M64 16V80" fill="none" style="stroke:${ink}" stroke-width="2" stroke-dasharray="3 6" stroke-linecap="round"/>
      ${lineIcon(icon, 33, 48, .72, ink)}
      <g text-anchor="middle" style="fill:${ink}">
        <text class="dm" x="143" y="36" font-size="10" letter-spacing="1.6">${top}</text>
        <text x="143" y="67" font-size="${fit(big, 132, 26)}" letter-spacing="-.5">${big}</text>
      </g>
    </svg>`;
  },

  bubble: ({ color = 'blue', line1 = 'PERO PRIMERO,', line2 = 'CAFÉ.' }) => `
    <svg width="190" height="122" viewBox="0 0 190 122">
      <path d="M24 0H166A24 24 0 0 1 190 24V72A24 24 0 0 1 166 96H72L46 120L50 96H24A24 24 0 0 1 0 72V24A24 24 0 0 1 24 0Z" ${paint(color)} ${dieCut}/>
      <g text-anchor="middle" style="fill:${inkFor(color)}">
        <text x="95" y="42" font-size="${fit(line1, 150, 26)}" letter-spacing="-.5">${line1}</text>
        <text x="95" y="74" font-size="${fit(line2, 156, 30)}" letter-spacing="-.8">${line2}</text>
      </g>
    </svg>`,

  combo: ({ color = 'green', icon = 'cup', tag = 'OTRA TAZA', tagColor = 'red' }) => {
    const width = tag.length * 10.4 + 26;
    return `
    <svg width="176" height="150" viewBox="0 0 176 150">
      <path d="${blobPath(84, 64, 60)}" ${paint(color)} ${dieCut}/>
      ${lineIcon(icon, 84, 60, 1.35, 'var(--brown)')}
      <g transform="rotate(-6 88 124)">
        <rect x="${88 - width / 2}" y="106" width="${width}" height="34" rx="8" ${paint(tagColor)} ${dieCut}/>
        <text x="88" y="129" text-anchor="middle" font-size="17" letter-spacing="-.2" style="fill:${inkFor(tagColor)}">${tag}</text>
      </g>
    </svg>`;
  },

};

/* Iconos de "Our vibe": [icono, color, x sin física, x desde la que caen] */
const ICON_PIECES = [
  ['bean', 'blue', 430, 260],
  ['drop', 'mint', 522, 620],
  ['cup', 'base', 614, 980],
  ['sun', 'blue', 706, 1240],
];

function iconPiece([name, color, x, cx]) {
  return `
    <div class="pill pill--icon" data-w="84" data-h="84" data-cx="${cx}" data-round style="left:${x}px;top:72px" aria-hidden="true">
      <svg width="84" height="84" viewBox="0 0 64 64" stroke-linecap="round" stroke-linejoin="round">
        <g style="fill:var(--${color});stroke:var(--${color})" stroke-width="15">${ICON_SHAPES[name]}</g>
        <g fill="none" style="stroke:var(--brown)" stroke-width="3">${ICON_SHAPES[name]}</g>
      </svg>
    </div>`;
}

/* Cápsulas e iconos intercalados, para que caigan mezclados */
function vibePieces() {
  const pieces = PILLS.map(pill);
  ICON_PIECES.forEach((icon, i) => pieces.splice((i + 1) * 3 + i, 0, iconPiece(icon)));
  return pieces.join('');
}

/* Eslóganes y hashtags de los banners */
const BANNER_TEXT = {
  red: ['#BREWCREW', 'MUCHO CAFÉ. MÁS ENERGÍA.', '#SORBITOSFELICES', 'SORBE FUERTE. VIVE CURIOSO.'],
  green: ['#VIDADETAZA', 'BUEN GRANO. GRANDES IDEAS.', '#RITUALDIARIO', 'LA VIDA ES DEMASIADO CORTA PARA UN MAL CAFÉ'],
  mauve: ['#PRIMEROELCAFÉ', 'EXPRÉSATE CON UN EXPRESO', '#POSOSDEBUENROLLO', 'DESPIERTA, QUE HUELE A PLAN'],
};

/* Datos de una tarjeta para la cesta: nombre, foto, enlace, tipo, opciones por defecto y precio */
function cartData(name, img, price, cat = '') {
  const coffee = Boolean(COFFEES[slugOf(name)]);
  const drink = DRINKS.find(d => d.name === name);
  const options = coffee
    ? [formatsFor(cat || 'Grano entero', price)[0][0], ...(['Grano entero', 'Molido', ''].includes(cat) ? [cat === 'Molido' ? 'V60 y filtro' : 'En grano'] : [])].join(' · ')
    : `Normal${drink && NO_MILK.includes(drink.name) ? '' : ' · Entera'}`;
  return `data-name="${name}" data-img="${img}" data-link="${productLink(name)}" data-kind="${coffee ? 'coffee' : 'drink'}" data-options="${options}" data-price="${Number(price)}"`;
}

/* --- Ayudantes --- */
/* El recorte de Figma se pasa a porcentajes para que la foto se adapte al tamaño de la tarjeta.
   frame: medidas del marco de Figma sobre el que se definió el recorte */
function productCard({ img, l, t, w, h, isNew, cat = '', size = '', name, desc, price }, frame = [270, 340]) {
  const [fw, fh] = frame;
  const pct = (value, base) => `${(value / base * 100).toFixed(3)}%`;
  const crop = `left:${pct(l, fw)};top:${pct(t, fh)};width:${pct(w, fw)};height:${pct(h, fh)}`;
  return `
    <article class="card" data-cat="${cat}" data-size="${size}" ${cartData(name, `${IMG}${img}.png`, price, cat)}>
      <a class="card__link" href="${productLink(name)}" aria-label="Ver ${name}"></a>
      <div class="card__media">
        <div class="card__frame"><img src="${IMG}${img}.png" alt="${name}" style="${crop}"></div>
        ${isNew ? '<span class="card__new">NUEVO</span>' : ''}
        <button class="card__fav" type="button" aria-label="Añadir a favoritos"><img src="${ICON}heart-17.svg" alt=""></button>
        <button class="card__add" type="button" aria-label="Añadir a la cesta"><span class="card__plus" aria-hidden="true">+</span><span class="card__add-label" aria-hidden="true">Añadir</span></button>
      </div>
      <div class="card__info">
        <p class="card__cat">${cat || 'Café'}</p>
        <div class="card__row">
          <h3 class="card__name">${name}</h3>
          <p class="card__price">${price.replace('.', ',')} €</p>
        </div>
        <p class="card__desc">${desc}</p>
      </div>
    </article>`;
}

/* Etiqueta de cada pieza de la galería: tipo (como la categoría de las tarjetas), nombre y fecha */
const ART_TYPES = { collabs: 'Collab', events: 'Evento', videos: 'Vídeo' };
const artText = (name, date, type) => `<div class="art__meta"><span class="art__type">${ART_TYPES[type]}</span><span class="art__date">${date}</span></div><div class="art__name">${name}</div>`;

function art(col, row, layers, alt, type, name, date) {
  return `
    <a class="art" data-type="${type}" href="${PAGES.collabs}" style="grid-column:${col};grid-row:${row}">
      <div class="art__crop">${layers.map(([src]) => `<img src="${IMG}${src}.png" alt="${alt}">`).join('')}</div>
      <div class="art__info">${artText(name, date, type)}</div>
    </a>`;
}

/* Cápsulas de "Our vibe": [texto, color, x, y, ancho caja, alto caja, giro, grande|pequeña] */
const PILLS = [
  ['recién hecho', 'base', 199, 291, 220, 78, 0],
  ['#SorbitosFelices', 'red', 691, 239, 220, 78, 0, 'font-size:17px;line-height:25.5px;letter-spacing:-.34px'],
  ['#vidadetaza', 'blue', 549.85, 471.72, 232.294, 128.555, -13.9],
  ['NOVEDAD', 'red', 1029.29, 222.41, 233.418, 147.18, -19.57],
  ['2X1', 'mint', 1200, 412, 220, 78, 0],
  ['PEGATINA GRATIS', 'blue', 404, 136, 231.948, 125.789, 13.08],
  ['BUEN ROLLO', 'base', 718, 38, 233.414, 145.921, 19.17],
  ['#BREWCREW', 'base', 926.15, 471.58, 233.07, 136.922, -16.39],
  ['VIVE CURIOSO', 'mint', 447, 362, 227.948, 104.569, -7.09],
  ['QUE QUEMA', 'red', 54.6, 489.56, 202.801, 112.815, -14.11, 'small'],
  ['#RITUALDIARIO', 'mint', 78, 189, 231.316, 121.435, -11.83],
  ['#RITUALDIARIO', 'mint', 980, 15, 220, 78, 0],
];

function pill([text, color, x, y, bw, bh, rot, extra]) {
  const small = extra === 'small';
  const w = small ? 192 : 220, h = small ? 68.073 : 78;
  const size = small
    ? `width:${w}px;height:${h}px;padding:0 26.182px;border-radius:87.273px;font-size:18.33px;line-height:27.491px;`
    : (extra || '');
  const fitText = !extra && text.length > 12 ? `font-size:${(150 / (text.length * .6)).toFixed(1)}px;` : '';
  // Texto blanco solo sobre rojo; en los colores claros, marrón para que se lea mejor
  const ink = color === 'red' ? '#fff' : 'var(--brown)';
  return `<div class="pill display" data-w="${w}" data-h="${h}" data-cx="${x + bw / 2}" style="left:${x + (bw - w) / 2}px;top:${170 + (y + (bh - h) / 2) * .45}px;background:var(--${color});color:${ink};transform:rotate(${rot}deg);${size}${fitText}">${text}</div>`;
}

/* Recortes de imagen tal cual en Figma: x, y, ancho, alto */
const HOME_PRODUCTS = [
  { cat: 'Bebidas', name: 'Iced Caramel Latte', desc: 'Espresso, avena, caramelo salado', price: '5.50', img: 'product-cup-hand', l: -3, t: -8, w: 296, h: 369, isNew: true },
  { cat: 'Grano entero', name: 'Espresso Blend', desc: 'Chocolate negro, avellana, toffee', price: '16.00', img: 'shop-espresso', l: 0, t: -13.48, w: 276.522, h: 414.971 },
  { cat: 'Bebidas', name: 'Blue Velvet Latte', desc: 'Guisante azul, vainilla, avena', price: '6.00', img: 'product-iced-blue', l: 0, t: -8, w: 271, h: 383 },
  { cat: 'Grano entero', name: 'Maji Kenya', desc: 'Grosella negra, pomelo, miel', price: '18.50', img: 'shop-maji', l: 0, t: 0, w: 272, h: 340 },
];

/* Favoritos de los clientes, en la tienda */
const FAV_PRODUCTS = [
  { cat: 'Grano entero', name: 'Kindred House', desc: 'Cacao, cereza, almendra', price: '15.00', img: 'shop-kindred', l: -51, t: -72, w: 371.614, h: 484.678 },
  { cat: 'Molido', name: 'Crumb & Brew', desc: 'Caramelo, nuez, cuerpo suave', price: '13.00', img: 'shop-crumb', l: 0, t: 0, w: 298.4, h: 373 },
  { cat: 'Grano entero', name: 'Roasting Party', desc: 'Toffee, manzana roja, cacao', price: '14.50', img: 'shop-party', l: 0, t: 0, w: 347, h: 347 },
  { cat: 'Molido', name: 'Pepper Colombia', desc: 'Panela, naranja, té negro', price: '17.00', img: 'product-red-bag', l: -29, t: -57, w: 349, h: 466 },
];

const SHOP_PRODUCTS = [
  { name: 'Roasting Party', desc: 'Toffee, manzana roja, cacao', price: '14.50', img: 'shop-party', l: 0, t: 0, w: 225.227, h: 225.534, cat: 'Grano entero', size: '250g' },
  { name: 'Crumb & Brew', desc: 'Caramelo, nuez, cuerpo suave', price: '13.00', img: 'shop-crumb', l: 0, t: 0, w: 193.946, h: 242.433, cat: 'Molido', size: '500g' },
  { name: 'Espresso Blend', desc: 'Chocolate negro, avellana, toffee', price: '16.00', img: 'shop-espresso', l: 0, t: -8.76, w: 179.726, h: 269.711, cat: 'Grano entero', size: '1kg' },
  { name: 'Pepper Colombia', desc: 'Panela, naranja, té negro', price: '17.00', img: 'product-red-bag', l: -18.85, t: -37.05, w: 227.159, h: 302.878, cat: 'Molido', size: '250g' },
  { name: 'Twelve Capsules', desc: 'Intenso, a nuez, mucha crema', price: '9.50', img: 'shop-twelve', l: -8.45, t: 0, w: 198.845, h: 264.226, cat: 'Cápsulas', size: '500g' },
  { name: 'Maji Kenya', desc: 'Grosella negra, pomelo, miel', price: '18.50', img: 'shop-maji', l: 0, t: 0, w: 176.656, h: 220.984, cat: 'Grano entero', size: '500g' },
  { name: 'Nebula Noir', desc: 'Soluble, cacao negro, melaza', price: '11.00', img: 'bags-nebula', l: -8.45, t: 0, w: 198.077, h: 220.984, cat: 'Soluble', size: '250g' },
  { name: 'Kindred Pods', desc: 'Chocolate con leche, cereza', price: '10.50', img: 'shop-kindred', l: -33.15, t: -46.8, w: 241.532, h: 315.018, cat: 'Cápsulas', size: '1kg' },
];


/* --- Carta para llevar ---
   Cada bebida se dibuja como un vaso ilustrado (caliente o con hielo) con sus colores.
   cat: caliente | frio | matcha | sin-cafe · top/bottom: colores de la bebida · sleeve: faja del vaso caliente */
const DRINKS = [
  { name: 'Iced Caramel Latte', cat: 'frio', desc: 'Espresso, avena, caramelo salado', price: 5.5, cup: 'iced', top: '#7a4a2a', bottom: '#f1e6d6', bg: 'blue', photo: 'drink-card-iced-caramel.jpg' },
  { name: 'Cold brew', cat: 'frio', desc: 'Cold brew de 18 horas y leche fría', price: 3.8, cup: 'iced', top: '#4a2c1a', bottom: '#6b4026', bg: 'mint', photo: 'drink-card-iced-latte.jpg' },
  { name: 'Iced mocha', cat: 'frio', desc: 'Espresso, chocolate y leche fría', price: 5.2, cup: 'iced', top: '#5a3420', bottom: '#e8d6b8', bg: 'blue', photo: 'drink-card-iced-mocha.jpg' },
  { name: 'Mango Cold Brew', cat: 'frio', desc: 'Cold brew, mango y maracuyá', price: 6.5, cup: 'iced', top: '#5a3420', bottom: '#f2a33a', bg: 'green', photo: 'drink-card-mango.jpg' },
  { name: 'Iced matcha', cat: 'matcha', desc: 'Matcha con hielo y avena', price: 4.5, cup: 'iced', top: '#8fb34a', bottom: '#f3efe2', bg: 'blue', photo: 'drink-card-iced-matcha.jpg' },
  { name: 'Blue Velvet Latte', cat: 'sin-cafe', desc: 'Guisante azul, vainilla, avena', price: 6, cup: 'iced', top: '#6fa8dc', bottom: '#eaf2fb', bg: 'mint', photo: 'drink-card-blue-velvet.jpg' },
  { name: 'Nube de coco', cat: 'sin-cafe', desc: 'Leche de coco, espirulina azul y espuma', price: 5.8, cup: 'iced', top: '#eaf2fb', bottom: '#6fa8dc', bg: 'blue', photo: 'drink-card-blue-cloud.jpg' },
  { name: 'Taro latte', cat: 'sin-cafe', desc: 'Taro, perlas de tapioca y helado', price: 6.2, cup: 'iced', top: '#b9a3d6', bottom: '#efe6f5', bg: 'mint', photo: 'drink-card-taro.jpg' },
];

const euro = n => `${n.toFixed(2).replace('.', ',')} €`;
const LOGO_PATHS = LOGO_MARK.replace(/^<svg[^>]*>|<\/svg>$/g, '');

function cupArt(d, i) {
  const ink = 'style="stroke:var(--brown)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  const mark = (x, y) => `<g transform="translate(${x} ${y}) scale(.16) translate(-80 -80)" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round">${LOGO_PATHS}</g>`;
  if (d.cup === 'iced') {
    const body = 'M30 44L110 44L100 158Q99 164 93 164L47 164Q41 164 40 158Z';
    return `
    <svg viewBox="0 0 140 170" aria-hidden="true">
      <defs><clipPath id="cup-${i}"><path d="${body}"/></clipPath></defs>
      <path d="M82 46L98 6" fill="none" style="stroke:var(--red)" stroke-width="7" stroke-linecap="round"/>
      <path d="${body}" fill="#fff"/>
      <g clip-path="url(#cup-${i})">
        <rect x="20" y="62" width="100" height="56" fill="${d.top}"/>
        <rect x="20" y="118" width="100" height="50" fill="${d.bottom}"/>
        <rect x="46" y="58" width="22" height="20" rx="5" fill="#fff" opacity=".55" transform="rotate(-12 57 68)"/>
        <rect x="74" y="54" width="22" height="20" rx="5" fill="#fff" opacity=".55" transform="rotate(10 85 64)"/>
        <rect x="58" y="82" width="20" height="18" rx="5" fill="#fff" opacity=".45"/>
      </g>
      <path d="${body}" fill="none" ${ink}/>
      <path d="M24 37H116Q119 37 119 40V44H21V40Q21 37 24 37Z" fill="#fff" ${ink}/>
      ${mark(70, 140)}
    </svg>`;
  }
  const body = 'M34 46L106 46L98 160Q97 164 92 164L48 164Q43 164 42 160Z';
  return `
    <svg viewBox="0 0 140 170" aria-hidden="true">
      <defs><clipPath id="cup-${i}"><path d="${body}"/></clipPath></defs>
      <path d="M58 18Q52 12 58 6M80 18Q74 12 80 6" fill="none" style="stroke:var(--brown)" stroke-width="3" stroke-linecap="round" opacity=".45"/>
      <path d="${body}" fill="#fff"/>
      <rect x="20" y="88" width="100" height="42" clip-path="url(#cup-${i})" style="fill:var(--${d.sleeve})"/>
      <path d="${body}" fill="none" ${ink}/>
      <path d="M42 34Q44 24 54 24H86Q96 24 98 34" fill="#fff" ${ink}/>
      <rect x="28" y="34" width="84" height="13" rx="5" fill="#fff" ${ink}/>
      ${mark(70, 109)}
    </svg>`;
}

function drinkCard(d) {
  return `
    <article class="card" data-type="${d.cat}" ${cartData(d.name, `${IMG}${d.photo}`, d.price)}>
      <a class="card__link" href="producto.html?b=${slugOf(d.name)}" aria-label="Ver ${d.name}"></a>
      <div class="card__media">
        <div class="card__frame"><img src="${IMG}${d.photo}" alt="${d.name}" style="left:0;top:0;width:100%;height:100%"></div>
        <button class="card__fav" type="button" aria-label="Añadir a favoritos"><img src="${ICON}heart-17.svg" alt=""></button>
        <button class="card__add" type="button" aria-label="Añadir al pedido"><span class="card__plus" aria-hidden="true">+</span><span class="card__add-label" aria-hidden="true">Añadir</span></button>
      </div>
      <div class="card__info">
        <p class="card__cat">${DRINK_TYPES[d.cat]}</p>
        <div class="card__row">
          <h3 class="card__name">${d.name}</h3>
          <p class="card__price">${euro(d.price)}</p>
        </div>
        <p class="card__desc">${d.desc}</p>
      </div>
    </article>`;
}


/* --- Fichas de café ---
   Datos de cada café (inventados), por su nombre convertido en dirección: "Maji Kenya" → maji-kenya.
   roast: tueste de 1 (claro) a 5 (oscuro) · pairs: bebida de Para llevar con la que combina */
const COFFEES = {
  'roasting-party': { origin: 'Colombia', region: 'Huila', producer: 'Finca La Esperanza', variety: 'Caturra', process: 'Lavado', altitude: '1.700 m', roast: 3, notes: ['Toffee', 'Manzana roja', 'Cacao'], pairs: 'Iced Caramel Latte', story: 'Nuestro café de la casa: dulce, redondo y fácil de querer. El que servimos en barra cuando alguien no sabe qué pedir.' },
  'crumb-and-brew': { origin: 'Brasil', region: 'Cerrado Mineiro', producer: 'Fazenda Santa Inês', variety: 'Mundo Novo', process: 'Natural', altitude: '1.100 m', roast: 4, notes: ['Caramelo', 'Nuez', 'Cuerpo suave'], pairs: 'Iced mocha', story: 'Molido para cafetera de filtro y moka. Un café de todos los días, de los que huelen a desayuno largo.' },
  'espresso-blend': { origin: 'Brasil y Etiopía', region: 'Mogiana y Sidamo', producer: 'Varios productores', variety: 'Bourbon y heirloom', process: 'Natural y lavado', altitude: '1.200–1.900 m', roast: 4, notes: ['Chocolate negro', 'Avellana', 'Toffee'], pairs: 'Iced mocha', story: 'La mezcla de nuestra barra. Pensada para espresso, aguanta la leche sin perder el dulzor.' },
  'pepper-colombia': { origin: 'Colombia', region: 'Tolima', producer: 'Asociación Los Pinos', variety: 'Castillo', process: 'Honey', altitude: '1.900 m', roast: 2, notes: ['Panela', 'Naranja', 'Té negro'], pairs: 'Iced Caramel Latte', story: 'Un honey jugoso y brillante, con un final que recuerda al té. Nos encanta en frío.' },
  'twelve-capsules': { origin: 'Centroamérica', region: 'Honduras y Guatemala', producer: 'Varios productores', variety: 'Catuaí y Bourbon', process: 'Lavado', altitude: '1.400 m', roast: 4, notes: ['Intenso', 'Frutos secos', 'Mucha crema'], pairs: 'Iced mocha', story: 'Cápsulas compostables compatibles con Nespresso®. Nuestro espresso de siempre, en casa.' },
  'maji-kenya': { origin: 'Kenia', region: 'Nyeri', producer: 'Cooperativa Gikanda', variety: 'SL28 y SL34', process: 'Lavado', altitude: '1.800 m', roast: 2, notes: ['Grosella negra', 'Pomelo', 'Miel'], pairs: 'Cold brew', story: 'Un Kenia de manual: ácido, jugoso y lleno de fruta. Para quien quiere que el café le sorprenda.' },
  'nebula-noir': { origin: 'Brasil', region: 'Sul de Minas', producer: 'Varios productores', variety: 'Catuaí', process: 'Natural', altitude: '1.000 m', roast: 5, notes: ['Cacao negro', 'Melaza', 'Tostado'], pairs: 'Cold brew', story: 'Café soluble de especialidad: se disuelve en agua caliente y sabe a café de verdad. Para la oficina o el camping.' },
  'kindred-pods': { origin: 'Guatemala', region: 'Huehuetenango', producer: 'Finca El Injerto', variety: 'Bourbon', process: 'Lavado', altitude: '1.600 m', roast: 3, notes: ['Chocolate con leche', 'Cereza', 'Almendra'], pairs: 'Iced Caramel Latte', story: 'Nuestro Guatemala en cápsula compostable: dulce, equilibrado y con un punto de fruta roja.' },
  'kindred-house': { origin: 'Guatemala', region: 'Huehuetenango', producer: 'Finca El Injerto', variety: 'Bourbon', process: 'Lavado', altitude: '1.600 m', roast: 3, notes: ['Cacao', 'Cereza', 'Almendra'], pairs: 'Iced Caramel Latte', story: 'El favorito de nuestros clientes: dulce, equilibrado y con un punto de fruta roja. Va bien con todo.' },
};

const slugOf = name => name.toLowerCase().replace('&', 'and').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/* Formatos: el grano y el molido van por peso; las cápsulas y el soluble, por unidades o envase */
function formatsFor(cat, price) {
  const p = Number(price);
  if (cat === 'Cápsulas') return [['10 cápsulas', p], ['30 cápsulas', p * 2.7]];
  if (cat === 'Soluble') return [['100 g', p], ['250 g', p * 2.2]];
  return [['250 g', p], ['1 kg', p * 3.5]];
}
const GRINDS = ['En grano', 'Espresso', 'Moka', 'V60 y filtro', 'Aeropress', 'Prensa francesa', 'Cold brew'];
const RECIPES = {
  'Cápsulas': ['Usa el programa de espresso corto (40 ml).', 'Precalienta la taza con agua caliente.', 'Para un latte, añade 120 ml de leche texturizada.'],
  'Soluble': ['Disuelve 2 g (una cucharadita) en 150 ml de agua a 85 °C.', 'Remueve 10 segundos.', 'También funciona en frío: agua fría, hielo y a agitar.'],
  default: ['15 g de café molido medio-fino para 250 ml de agua a 93 °C.', 'Vierte 40 ml para el bloom y espera 30 segundos.', 'Sirve el resto en espiral; el total debe tardar unos 3 minutos.'],
};

/* Opciones de las bebidas para llevar */
const DRINK_TYPES = { frio: 'Con café', matcha: 'Matcha', 'sin-cafe': 'Sin café' };
const NO_MILK = ['Espresso', 'Mango Cold Brew'];
const MILKS = [['Entera', 0], ['Avena', .3], ['Almendra', .3], ['Sin lactosa', 0]];

/* Grupo de opciones. mode: single (una) o multi (varias). Cada opción: [texto, { price | add }] */
function choices(label, mode, options) {
  return `
    <div class="product__option">
      <p class="product__label">${label}</p>
      <div class="choices" data-mode="${mode}" role="group" aria-label="${label}">
        ${options.map(([text, value], i) => {
          const on = mode === 'single' && i === 0;
          const data = value.price !== undefined ? `data-price="${value.price}"` : `data-add="${value.add || 0}"`;
          const extra = value.add ? ` <small>+${euro(value.add)}</small>` : '';
          return `<button class="choice${on ? ' is-on' : ''}" type="button" ${data} aria-pressed="${on}">${text}${extra}</button>`;
        }).join('')}
      </div>
    </div>`;
}

const productLink = name => {
  if (COFFEES[slugOf(name)]) return `producto.html?c=${slugOf(name)}`;
  if (DRINKS.some(d => d.name === name)) return `producto.html?b=${slugOf(name)}`;
  return PAGES.togo;
};

/* Una sola ficha para cafés (?c=) y bebidas para llevar (?b=) */
function productPage() {
  const params = new URLSearchParams(location.search);
  const drink = params.has('b') && DRINKS.find(d => slugOf(d.name) === params.get('b'));
  return drink ? drinkPage(drink) : coffeePage(params.get('c'));
}

/* Partes comunes: cantidad + botón, desplegables y cabecera de texto */
const buyRow = label => `
  <div class="product__actions">
    <div class="product__qty" role="group" aria-label="Cantidad">
      <button type="button" data-step="-1" aria-label="Quitar uno">−</button><output>1</output><button type="button" data-step="1" aria-label="Añadir uno">+</button>
    </div>
    <button class="btn btn--red product__add" type="button">${label} <span class="btn__arrow"></span></button>
    <button class="card__fav product__fav" type="button" aria-label="Añadir a favoritos"><img src="${ICON}heart-17.svg" alt=""></button>
  </div>`;
const fold = (title, body, open) => `<details class="product__more"${open ? ' open' : ''}><summary>${title}</summary>${body}</details>`;
const tags = list => `<ul class="product__tags">${list.map((t, i) => `<li class="product__tag product__tag--${i % 3}">${t[0].toUpperCase() + t.slice(1)}</li>`).join('')}</ul>`;

function coffeePage(slug) {
  const all = [...SHOP_PRODUCTS, ...FAV_PRODUCTS, ...HOME_PRODUCTS];
  const product = all.find(p => slugOf(p.name) === slug && COFFEES[slug]) || all.find(p => COFFEES[slugOf(p.name)]);
  const info = COFFEES[slugOf(product.name)];
  const cat = product.cat || 'Grano entero';
  const formats = formatsFor(cat, product.price);
  const drink = DRINKS.find(d => d.name === info.pairs);
  const related = SHOP_PRODUCTS.filter(p => slugOf(p.name) !== slugOf(product.name)).slice(0, 4);
  document.title = `${product.name} · Brew&Co`;
  return `
    <nav class="crumbs" aria-label="Estás aquí"><a href="${PAGES.shop}">Café</a><span aria-hidden="true">/</span><span>${cat}</span><span aria-hidden="true">/</span><span aria-current="page">${product.name}</span></nav>
    <section class="product" data-name="${product.name}" data-img="${IMG}${product.img}.png" data-link="producto.html?c=${slugOf(product.name)}" data-kind="coffee">
      <div class="product__photo">
        <img src="${IMG}${product.img}.png" alt="${product.name}">
        ${product.isNew ? '<span class="card__new">NUEVO</span>' : ''}
      </div>
      <div class="product__buy">
        <header class="product__head">
          <p class="eyebrow">${info.origin} · ${info.region}</p>
          <h1 class="product__name display">${product.name}</h1>
          <p class="product__price" data-base="${formats[0][1]}">${euro(formats[0][1])}</p>
          ${tags(info.notes)}
          <p class="product__story">${info.story}</p>
        </header>
        <div class="product__roast" aria-label="Tueste ${info.roast} de 5">
          <p class="product__label">Tueste</p>
          <span class="product__beans" aria-hidden="true">${Array.from({ length: 5 }, (_, i) => `<i class="${i < info.roast ? 'on' : ''}"></i>`).join('')}</span>
          <span class="product__roast-name">${['Muy claro', 'Claro', 'Medio', 'Medio-oscuro', 'Oscuro'][info.roast - 1]}</span>
        </div>
        ${choices('Formato', 'single', formats.map(([label, price]) => [label, { price }]))}
        ${cat === 'Grano entero' || cat === 'Molido' ? `
        <label class="product__option">
          <span class="product__label">Molienda</span>
          <span class="sort__box product__grind"><select aria-label="Molienda">${GRINDS.map(g => `<option${cat === 'Molido' && g === 'V60 y filtro' ? ' selected' : ''}>${g}</option>`).join('')}</select><img src="${ICON}chevron-down.svg" alt="" width="10" height="6"></span>
        </label>` : ''}
        ${buyRow('Añadir a la cesta')}
        <p class="product__perks">Tostado esta semana · Envío gratis desde 30 € · +1 sello en tu tarjeta</p>
        <div class="product__folds">
          ${fold('Origen', `<dl class="product__facts"><dt>País</dt><dd>${info.origin}</dd><dt>Región</dt><dd>${info.region}</dd><dt>Productor</dt><dd>${info.producer}</dd><dt>Variedad</dt><dd>${info.variety}</dd><dt>Proceso</dt><dd>${info.process}</dd><dt>Altitud</dt><dd>${info.altitude}</dd></dl>`, true)}
          ${fold('Cómo prepararlo', `<ol class="product__recipe">${(RECIPES[cat] || RECIPES.default).map(s => `<li>${s}</li>`).join('')}</ol>`)}
          ${fold('Envíos y devoluciones', '<p class="product__text">Tostamos de lunes a jueves y enviamos en 24–48 h. Envío gratis a partir de 30 €. Si el café no te convence, te lo cambiamos.</p>')}
        </div>
      </div>
    </section>
    ${drink ? `
    <a class="pairs" href="producto.html?b=${slugOf(drink.name)}">
      <span class="pairs__art" style="background:var(--${drink.bg})">${drink.photo ? `<img src="${IMG}${drink.photo}" alt="">` : cupArt(drink, 'pair')}</span>
      <span class="pairs__text">
        <span class="eyebrow">Combina con</span>
        <span class="pairs__title display">Pruébalo en barra: ${drink.name}</span>
        <span>Es el café de nuestro ${drink.name.toLowerCase()}. Pídelo para llevar y recógelo sin hacer cola.</span>
      </span>
      <span class="see-all">Ver bebida ${arrow('arrow-brown-18')}</span>
    </a>` : ''}
    <section class="related">
      <h2 class="section-title display">También te gustará</h2>
      <div class="related__grid">${related.map(p => productCard(p, [175.487, 220.984])).join('')}</div>
    </section>`;
}

function drinkPage(d) {
  const index = DRINKS.indexOf(d);
  const coffee = !['matcha', 'sin-cafe'].includes(d.cat);
  const extras = [...(coffee ? [['Shot extra', { add: .5 }]] : []), ['Sirope de vainilla', { add: .4 }], ...(d.cup === 'iced' ? [['Poco hielo', {}]] : [])];
  const related = DRINKS.filter(other => other !== d && (other.cat === d.cat || other.cup === d.cup)).slice(0, 4);
  document.title = `${d.name} · Brew&Co`;
  return `
    <nav class="crumbs" aria-label="Estás aquí"><a href="${PAGES.togo}">Para llevar</a><span aria-hidden="true">/</span><span>${DRINK_TYPES[d.cat]}</span><span aria-hidden="true">/</span><span aria-current="page">${d.name}</span></nav>
    <section class="product" data-name="${d.name}" data-img="${IMG}${d.photo}" data-link="producto.html?b=${slugOf(d.name)}" data-kind="drink">
      ${d.photo ? `<div class="product__photo"><img src="${IMG}${d.photo}" alt="${d.name}"></div>` : `<div class="product__photo product__photo--art" style="background:var(--${d.bg})">${cupArt(d, `page-${index}`)}</div>`}
      <div class="product__buy">
        <header class="product__head">
          <p class="eyebrow">Para llevar · ${DRINK_TYPES[d.cat]}</p>
          <h1 class="product__name display">${d.name}</h1>
          <p class="product__price" data-base="${d.price}">${euro(d.price)}</p>
          ${tags(d.desc.split(/, | y /))}
        </header>
        ${choices('Tamaño', 'single', [['Normal · 240 ml', {}], ['Grande · 355 ml', { add: .6 }]])}
        ${NO_MILK.includes(d.name) ? '' : choices('Leche', 'single', MILKS.map(([m, add]) => [m, { add }]))}
        ${choices('Extras', 'multi', extras)}
        <div class="product__option product__pickup">
          <p class="product__label">Recogida</p>
          <span class="sort__box"><select aria-label="Tienda de recogida"><option>Brew&amp;Co Centro</option><option>Brew&amp;Co Barrio Norte</option></select><img src="${ICON}chevron-down.svg" alt="" width="10" height="6"></span>
          <span class="sort__box"><select aria-label="Hora de recogida"><option>Lo antes posible (10 min)</option><option>En 20 minutos</option><option>En 30 minutos</option></select><img src="${ICON}chevron-down.svg" alt="" width="10" height="6"></span>
        </div>
        ${buyRow('Añadir al pedido')}
        <p class="product__perks">Lista en unos 10 minutos · Paga online · +1 sello en tu tarjeta</p>
        <div class="product__folds">
          ${fold('Ingredientes', `<p class="product__text">${d.desc}. Preparada al momento en barra.</p>`, true)}
          ${fold('Alérgenos', `<p class="product__text">${NO_MILK.includes(d.name) ? 'Sin leche añadida.' : 'Contiene leche, salvo si eliges una bebida vegetal. La almendra contiene frutos de cáscara.'} Si tienes alguna alergia, avísanos al recoger.</p>`)}
        </div>
      </div>
    </section>
    <section class="related">
      <h2 class="section-title display">Más para llevar</h2>
      <div class="related__grid">${related.map(drinkCard).join('')}</div>
    </section>`;
}

/* --- Monta las piezas en la página --- */
document.querySelectorAll('[data-c]').forEach(el => {
  el.outerHTML = components[el.dataset.c](el.dataset);
});

/* --- Ajusta la página al ancho de la ventana ---
   Desde 900 px (cualquier ventana de ordenador, aunque Windows o el navegador amplíen la página)
   el lienzo de 1440 px se escala entero (--z = ancho / 1440), con el diseño de escritorio tal cual.
   Por debajo (tabletas y móviles), la página es fluida (css/responsive.css recoloca cada sección)
   y sigue a escala sin saltos: de 0,625 en 900 px sube poco a poco hasta 0,9 en 480 px.
   --vw guarda el ancho de la ventana. */
function pageScale(width, windowWidth = width) {
  const desk = 900 / 1440, phone = .9;
  // La decisión usa el ancho de la ventana con la barra de scroll (igual que las reglas @media);
  // la escala, el ancho útil sin ella, para que el lienzo quepa justo.
  if (windowWidth >= 900) return width / 1440;
  if (width >= 480) return desk + (900 - width) / 420 * (phone - desk);
  return phone;
}
function fitPage() {
  const width = document.documentElement.clientWidth;
  document.documentElement.style.setProperty('--z', pageScale(width, innerWidth));
  document.documentElement.style.setProperty('--vw', width);
}
fitPage();
addEventListener('resize', fitPage);
// También al aparecer la barra de scroll cuando la página crece después de cargar (por ejemplo, la cesta)
if ('ResizeObserver' in window) new ResizeObserver(fitPage).observe(document.documentElement);
