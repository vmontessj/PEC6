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

const logo = (light) => `
  <a class="logo${light ? ' logo--light' : ''}" href="${PAGES.home}" aria-label="Brew&Co, inicio">
    <span class="logo__mark">X</span><span class="logo__word">Brew&amp;Co</span>
  </a>`;

const components = {
  header: () => `
    <header class="header">
      <div class="header__inner">
        ${logo()}
        <nav class="nav" aria-label="Principal">
          ${[['Coffee', PAGES.shop], ['Merch', PAGES.shop], ['Collaborations', PAGES.collabs], ['About us', PAGES.about]]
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
      <div class="footer__top">
        <div>
          ${logo(true)}
          <p class="footer__tagline">Good coffee, loud ideas, and objects worth keeping. Placeholder brand text goes here.</p>
        </div>
        <div class="footer__right">
          <div class="footer__cols">
            <div class="footer__col">
              <p class="footer__title">Explore</p>
              <ul class="footer__list footer__list--bold">
                <li><a href="${PAGES.shop}">Shop Coffee</a></li>
                <li><a href="${PAGES.shop}">Shop Merch</a></li>
                <li><a href="${PAGES.collabs}">Collaborations</a></li>
                <li><a href="${PAGES.about}">About us</a></li>
              </ul>
            </div>
            <div class="footer__col">
              <p class="footer__title">Come say hi</p>
              <ul class="footer__list">
                <li>hello@brand.com</li>
                <li>+00 123 456 789</li>
                <li>123 Coffee Street, City</li>
              </ul>
            </div>
          </div>
          <form class="news" onsubmit="return false">
            <p class="news__eyebrow">Get the good stuff</p>
            <h3 class="news__title serifless">News, drops &amp; free coffee?</h3>
            <div class="news__field">
              <input type="email" placeholder="Your email address" aria-label="Your email address">
              <button type="submit" aria-label="Enviar"><img src="${ICON}arrow-black-20.svg" alt="" width="20" height="20"></button>
            </div>
            <p class="news__note">No spam. Just tasty updates.</p>
          </form>
        </div>
      </div>
      <div class="footer__bottom">
        <p>© 2025 BRAND NAME</p>
        <div class="footer__legal"><a href="#">Privacy</a><a href="#">Terms</a><a href="#">Cookies</a></div>
        <p>MADE WITH CAFFEINE</p>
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

  /* Filas de productos de la página de inicio. data-set="popular" muestra Most popular */
  products: ({ set }) => (set === 'popular' ? POPULAR_PRODUCTS : HOME_PRODUCTS).map(p => productCard(p)).join(''),

  /* Rejilla de la tienda */
  shopGrid: () => [SHOP_PRODUCTS.slice(0, 4), SHOP_PRODUCTS.slice(4)]
    .map(row => `<div class="shop-grid__row">${row.map(p => productCard(p, true)).join('')}</div>`).join(''),

  gallery: () => `
    <div class="gallery">
      <a class="art" href="${PAGES.collabs}" style="grid-column:1/span 6;grid-row:1/span 4">
        <img src="${IMG}collab-crowd.png" alt="Gente tomando café a la puerta de una cafetería" width="656" height="468">
        <div class="art__info art__info--wide" style="left:10px;top:407px;bottom:auto;transform:none">${artText()}</div>
      </a>
      ${art('10/span 3', '1/span 2', [['collab-overhead', -19.6, -60.6, 392, 523], ['collab-table', 1.4, -196.6, 316, 562]], 'Personas en un taller de café')}
      <a class="art art--round" href="${PAGES.collabs}" style="grid-column:10/span 3;grid-row:3/span 2">
        <div class="art__clip"><div class="art__crop"><img src="${IMG}collab-iced.png" alt="Dos cafés con hielo" style="left:-14.6px;top:-89.6px;width:329px;height:541px"></div></div>
        <div class="art__label">Coffee Block Party</div>
      </a>
      <a class="art" href="${PAGES.collabs}" style="grid-column:1/span 6;grid-row:5/span 2">
        <div class="art__crop" style="width:652px"><img src="${IMG}collab-bags.png" alt="Bolsas de café de colores" style="left:-19.6px;top:.4px;width:704px;height:469px"></div>
        <div class="art__info art__info--wide">${artText()}</div>
        <span class="art__play"><img src="${ICON}play-32.svg" alt="Reproducir" width="32" height="32"></span>
      </a>
      ${art('10/span 3', '5/span 2', [['collab-espresso-blend', 1.4, -41.6, 323, 294]], 'Mano sujetando una bolsa de café')}
      ${art('7/span 3', '1/span 3', [['collab-pink-bag', -19.6, -60.6, 330, 495]], 'Bolsa de café rosa junto a cafés con hielo')}
      ${art('7/span 3', '4/span 3', [['collab-overhead', -19.6, -60.6, 392, 523]], 'Vista desde arriba de una cafetería llena')}
    </div>`,

  vibe: () => `
    <section class="vibe">
      <h2 class="vibe__title serifless">Our vibe.</h2>
      ${PILLS.map(pill).join('')}
    </section>`,
};

/* Eslóganes y hashtags de los banners */
const BANNER_TEXT = {
  red: ['#BREWCREW', 'BIG COFFEE. BIGGER ENERGY.', '#SIPSIPHOORAY', 'SIP LOUD. STAY CURIOUS.'],
  green: ['#MUGLIFE', 'GOOD BEANS. LOUD IDEAS.', '#DAILYRITUAL', 'LIFE’S TOO SHORT FOR BAD COFFEE'],
  mauve: ['#BUTFIRSTBREW', 'ESPRESSO YOURSELF', '#GOODMOODGROUNDS', 'WAKE UP AND SMELL THE FUN'],
};

/* --- Ayudantes --- */
function productCard({ img, l, t, w, h, isNew, r }, small) {
  return `
    <article class="card${small ? ' card--sm' : ''}">
      <div class="card__media">
        <div class="card__frame"${r ? ` style="border-radius:${r}px"` : ''}><img src="${IMG}${img}.png" alt="Morning Fuel" style="left:${l}px;top:${t}px;width:${w}px;height:${h}px"></div>
        ${isNew ? '<span class="card__new">NEW</span>' : ''}
        <button class="card__fav" type="button" aria-label="Añadir a favoritos"><img src="${ICON}${small ? 'heart-11' : 'heart-17'}.svg" alt=""></button>
      </div>
      <div class="card__info">
        <div>
          <p class="card__cat">Coffee</p>
          <h3 class="card__name">Morning Fuel</h3>
          <p class="card__desc">Bla bla bla</p>
        </div>
        <div class="card__row">
          <p class="card__price">$14.00</p>
          <button class="card__add" type="button" aria-label="Añadir a la cesta">+</button>
        </div>
      </div>
    </article>`;
}

const artText = () => `<div class="art__name">Studio Collab 01</div><div class="art__date">APR 2025</div>`;

function art(col, row, layers, alt) {
  return `
    <a class="art" href="${PAGES.collabs}" style="grid-column:${col};grid-row:${row}">
      <div class="art__crop">${layers.map(([src, l, t, w, h]) => `<img src="${IMG}${src}.png" alt="${alt}" style="left:${l}px;top:${t}px;width:${w}px;height:${h}px">`).join('')}</div>
      <div class="art__info">${artText()}</div>
    </a>`;
}

/* Cápsulas de "Our vibe": [texto, color, x, y, ancho caja, alto caja, giro, grande|pequeña] */
const PILLS = [
  ['freshbrew', 'green', 199, 291, 220, 78, 0],
  ['#SipSipHooray', 'red', 691, 239, 220, 78, 0, 'font-size:17px;line-height:25.5px;letter-spacing:-.34px'],
  ['#muglife', 'blue', 549.85, 471.72, 232.294, 128.555, -13.9],
  ['NEW DROP', 'red', 1029.29, 222.41, 233.418, 147.18, -19.57],
  ['2X1', 'mint', 1200, 412, 220, 78, 0],
  ['FREE STICKER', 'blue', 404, 136, 231.948, 125.789, 13.08],
  ['GOOD MOOD', 'green', 718, 38, 233.414, 145.921, 19.17],
  ['#BREWCREW', 'green', 926.15, 471.58, 233.07, 136.922, -16.39],
  ['STAY CURIOUS', 'mint', 447, 362, 227.948, 104.569, -7.09],
  ['HOT STUFF', 'red', 54.6, 489.56, 202.801, 112.815, -14.11, 'small'],
  ['DAILYRITUAL', 'mint', 78, 189, 231.316, 121.435, -11.83],
  ['DAILYRITUAL', 'mint', 980, 15, 220, 78, 0],
];

function pill([text, color, x, y, bw, bh, rot, extra]) {
  const small = extra === 'small';
  const w = small ? 192 : 220, h = small ? 68.073 : 78;
  const size = small
    ? `width:${w}px;height:${h}px;padding:0 26.182px;border-width:2.618px;border-radius:87.273px;filter:drop-shadow(0 3.491px 0 #000);font-size:18.33px;line-height:27.491px;`
    : (extra || '');
  return `<div class="pill display" data-w="${w}" data-h="${h}" data-cx="${x + bw / 2}" style="left:${x + (bw - w) / 2}px;top:${y + (bh - h) / 2}px;background:var(--${color});transform:rotate(${rot}deg);${size}">${text}</div>`;
}

/* Recortes de imagen tal cual en Figma: x, y, ancho, alto */
const HOME_PRODUCTS = [
  { img: 'product-cup-hand', l: -3, t: -8, w: 296, h: 369, isNew: true, r: 22 },
  { img: 'product-iced-blue', l: 0, t: -8, w: 271, h: 383 },
  { img: 'product-red-bag', l: -29, t: -57, w: 349, h: 466 },
  { img: 'product-straw-cup', l: 11, t: -32, w: 281, h: 422 },
];

const POPULAR_PRODUCTS = [
  { img: 'shop-espresso', l: 0, t: -13.48, w: 276.522, h: 414.971, isNew: true, r: 22 },
  { img: 'shop-party', l: 0, t: 0, w: 347, h: 347 },
  { img: 'shop-maji', l: 0, t: 0, w: 272, h: 340 },
  { img: 'shop-kindred', l: -51, t: -72, w: 371.614, h: 484.678 },
];

const SHOP_PRODUCTS = [
  { img: 'shop-party', l: 0, t: 0, w: 225.227, h: 225.534 },
  { img: 'shop-crumb', l: 0, t: 0, w: 193.946, h: 242.433 },
  { img: 'shop-espresso', l: 0, t: -8.76, w: 179.726, h: 269.711 },
  { img: 'product-red-bag', l: -18.85, t: -37.05, w: 227.159, h: 302.878 },
  { img: 'shop-twelve', l: -8.45, t: 0, w: 198.845, h: 264.226 },
  { img: 'shop-maji', l: 0, t: 0, w: 176.656, h: 220.984 },
  { img: 'bags-nebula', l: -8.45, t: 0, w: 198.077, h: 220.984 },
  { img: 'shop-kindred', l: -33.15, t: -46.8, w: 241.532, h: 315.018 },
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
