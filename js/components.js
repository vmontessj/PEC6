/* ==========================================================================
   Piezas que se repiten en varias páginas.
   En el HTML se escribe <div data-c="nombre"></div> y aquí se sustituye por su
   contenido. Así la cabecera, el pie, etc. se cambian en un solo sitio.
   ========================================================================== */

const ICON = 'assets/icons/';
const IMG = 'assets/img/';
const arrow = (name = 'arrow-white-18') => `<img src="${ICON}${name}.svg" alt="" width="18" height="18">`;

/* Enlaces de toda la web */
const PAGES = { home: 'index.html', shop: 'tienda.html', collabs: 'collabs.html', about: 'about.html', account: 'cuenta.html' };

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
        <nav class="nav" aria-label="Principal">
          ${[['Café', PAGES.shop], ['Merch', PAGES.shop], ['Colaboraciones', PAGES.collabs], ['Nosotros', PAGES.about]]
            .map(([t, h]) => `<a class="nav__link" href="${h}">${t}<span class="nav__line"></span></a>`).join('')}
        </nav>
        <div class="tools">
          <button class="tool" type="button" aria-label="Buscar"><img src="${ICON}search-20.svg" alt="" width="20" height="20"></button>
          <a class="tool" href="${PAGES.account}" aria-label="Mi cuenta"><img src="${ICON}user-20.svg" alt="" width="20" height="20"></a>
          <button class="tool" type="button" aria-label="Cesta, 2 productos"><img src="${ICON}bag-20.svg" alt="" width="20" height="20"><span class="tool__badge">2</span></button>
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
                <li><a href="${PAGES.shop}">Tienda de merch</a></li>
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
        <p>© 2026 BREW&amp;CO</p>
        <div class="footer__legal"><a href="#">Privacidad</a><a href="#">Condiciones</a><a href="#">Cookies</a></div>
        <p>HECHO CON CAFEÍNA</p>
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

  /* Rejilla de la tienda */
  shopGrid: () => SHOP_PRODUCTS.map(p => productCard(p, [175.487, 220.984])).join(''),

  gallery: () => `
    <div class="gallery">
      <a class="art" data-type="collabs" href="${PAGES.collabs}" style="grid-column:1/span 6;grid-row:1/span 4">
        <img src="${IMG}collab-crowd.png" alt="Gente tomando café a la puerta de una cafetería" width="656" height="468">
        <div class="art__info art__info--wide">${artText('Noche de apertura', 'MAR 2026')}</div>
      </a>
      ${art('10/span 3', '1/span 2', [['collab-table', 0, -196.6, 317.4, 564.5]], 'Personas en un taller de café', 'events', 'Taller de latte art', 'MAY 2026')}
      <a class="art art--round" data-type="events" href="${PAGES.collabs}" style="grid-column:10/span 3;grid-row:3/span 2">
        <div class="art__clip"><div class="art__crop"><img src="${IMG}collab-iced.png" alt="Dos cafés con hielo" style="left:-14.6px;top:-89.6px;width:329px;height:541px"></div></div>
        <div class="art__label">Fiesta cafetera de barrio</div>
      </a>
      <a class="art" data-type="videos" href="${PAGES.collabs}" style="grid-column:1/span 6;grid-row:5/span 2">
        <div class="art__crop"><img src="${IMG}collab-bags.png" alt="Bolsas de café de colores" style="left:-19.6px;top:.4px;width:704px;height:469px"></div>
        <div class="art__info art__info--wide">${artText('Serie de tuestes de color', 'JUN 2026')}</div>
        <span class="art__play"><img src="${ICON}play-32.svg" alt="Reproducir" width="32" height="32"></span>
      </a>
      ${art('10/span 3', '5/span 2', [['collab-espresso-blend', 0, -41.6, 324.4, 295.3]], 'Mano sujetando una bolsa de café', 'collabs', 'Lanzamiento de Espresso Blend', 'JUL 2026')}
      ${art('7/span 3', '1/span 3', [['collab-pink-bag', -15.6, -60.6, 330, 495]], 'Bolsa de café rosa junto a cafés con hielo', 'collabs', 'Edición rosa', 'AGO 2026')}
      ${art('7/span 3', '4/span 3', [['collab-overhead', -19.6, -60.6, 392, 523]], 'Vista desde arriba de una cafetería llena', 'events', 'Mercadillo del domingo', 'SEP 2026')}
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

  /* Trazos blancos: una flecha que va de la tarjeta al vaso, destellos y líneas de movimiento */
  heroDoodles: () => {
    const sparkle = (x, y, r, fill) => `<path d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z" style="fill:${fill}"/>`;
    return `
    <div class="hero__doodles" aria-hidden="true">
      <svg width="1440" height="690" viewBox="0 0 1440 690" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M600 116C632 64 704 44 738 76C760 98 742 128 716 116C690 104 704 62 752 52C800 42 846 64 866 112"/>
        <path d="M850.8 102.4L866 112L869.9 94.4"/>
        <path d="M1180 296L1216 284M1182 324L1222 324M1180 352L1216 364"/>
        <g stroke="none">
          ${sparkle(1214, 132, 26, '#fff')}
          ${sparkle(1190, 520, 16, 'var(--red)')}
          ${sparkle(708, 596, 18, '#fff')}
        </g>
      </svg>
    </div>`;
  },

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
  'index.html': { name: 'combo', x: 400, y: 62, rot: -7, color: 'mint', icon: 'cup', tag: 'OTRA TAZA', tagColor: 'red' },
  'collabs.html': { name: 'burst', x: 430, y: 66, rot: -8, color: 'blue', line1: 'MENUDO', line2: 'GRANO' },
  'cuenta.html': { name: 'flower', x: 440, y: 76, rot: 10, color: 'mint', lobes: '6', center: 'star' },
  'about.html': { name: 'ticket', x: 395, y: 92, rot: -5, color: 'blue', top: 'PASE BREW', big: 'HASTA PRONTO', icon: 'sun' },
};

/* Pegatina del pie según la página; la tienda no lleva */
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

/* --- Ayudantes --- */
/* El recorte de Figma se pasa a porcentajes para que la foto se adapte al tamaño de la tarjeta.
   frame: medidas del marco de Figma sobre el que se definió el recorte */
function productCard({ img, l, t, w, h, isNew, cat = '', size = '', name, desc, price }, frame = [270, 340]) {
  const [fw, fh] = frame;
  const pct = (value, base) => `${(value / base * 100).toFixed(3)}%`;
  const crop = `left:${pct(l, fw)};top:${pct(t, fh)};width:${pct(w, fw)};height:${pct(h, fh)}`;
  return `
    <article class="card" data-cat="${cat}" data-size="${size}">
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

const artText = (name, date) => `<div class="art__name">${name}</div><div class="art__date">${date}</div>`;

function art(col, row, layers, alt, type, name, date) {
  return `
    <a class="art" data-type="${type}" href="${PAGES.collabs}" style="grid-column:${col};grid-row:${row}">
      <div class="art__crop">${layers.map(([src, l, t, w, h]) => `<img src="${IMG}${src}.png" alt="${alt}" style="left:${l}px;top:${t}px;width:${w}px;height:${h}px">`).join('')}</div>
      <div class="art__info">${artText(name, date)}</div>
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
  { cat: 'Bebidas', name: 'Mango Cold Brew', desc: 'Mango, maracuyá', price: '6.50', img: 'product-straw-cup', l: 11, t: -32, w: 281, h: 422 },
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

/* --- Monta las piezas en la página --- */
document.querySelectorAll('[data-c]').forEach(el => {
  el.outerHTML = components[el.dataset.c](el.dataset);
});

/* --- Ajusta el lienzo de 1440 px al ancho de la ventana --- */
function fitPage() {
  document.documentElement.style.setProperty('--z', document.documentElement.clientWidth / 1440);
}
fitPage();
addEventListener('resize', fitPage);
