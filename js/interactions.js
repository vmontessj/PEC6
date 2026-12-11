/* ==========================================================================
   BREW&CO — interacciones
   1. Favoritos y cesta          4. Filtros de Collabs
   2. Tarjeta de sellos        5. Polaroids que se pueden mover
   3. Filtros de la tienda
   ========================================================================== */
(function () {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pageZoom = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--z')) || 1;
  const limit = (value, max) => Math.min(max, Math.max(-max, value));

  /* --- 1. Favoritos y cesta ---
     La cesta se guarda en el navegador (localStorage) para que se mantenga al cambiar de página.
     Cada línea: { id, name, img, link, kind: coffee | drink, options, price (unidad), qty } */
  const badge = document.querySelector('.tool__badge');
  const CART_KEY = 'brewco-cart';
  const euro = n => `${n.toFixed(2).replace('.', ',')} €`;
  let cart = null;
  try { cart = JSON.parse(localStorage.getItem(CART_KEY)); } catch (error) { /* sin almacenamiento: cesta de ejemplo */ }
  if (!Array.isArray(cart)) {
    // Primera visita: la cesta empieza con dos productos de ejemplo, como el "2" del icono
    cart = [
      { id: 'maji-kenya|250 g · En grano', name: 'Maji Kenya', img: 'assets/img/shop-maji.png', link: 'producto.html?c=maji-kenya', kind: 'coffee', options: '250 g · En grano', price: 18.5, qty: 1 },
      { id: 'iced-caramel-latte|Normal · Avena', name: 'Iced Caramel Latte', img: 'assets/img/drink-card-iced-caramel.jpg', link: 'producto.html?b=iced-caramel-latte', kind: 'drink', options: 'Normal · Avena', price: 5.8, qty: 1 },
    ];
  }
  const saveCart = () => { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (error) { /* se pierde al recargar */ } };
  const cartCount = () => cart.reduce((sum, item) => sum + item.qty, 0);
  const showCount = () => {
    if (!badge) return;
    badge.textContent = cartCount();
    badge.hidden = cartCount() === 0;
    badge.parentElement.setAttribute('aria-label', `Cesta, ${cartCount()} productos`);
  };
  showCount();

  function addToCart(item, count) {
    const line = cart.find(other => other.id === item.id);
    if (line) line.qty += count;
    else cart.push({ ...item, qty: count });
    saveCart();
  }

  function bumpBadge() {
    showCount();
    badge.classList.remove('bump');
    void badge.offsetWidth; // reinicia la animación
    badge.classList.add('bump');
  }

  // Un "+N" sale del botón y vuela hasta el icono de la cesta
  function flyToBag(button, count) {
    const from = button.getBoundingClientRect();
    const to = badge.getBoundingClientRect();
    const x = from.left + from.width / 2;
    const y = from.top + from.height / 2;
    const dx = to.left + to.width / 2 - x;
    const dy = Math.max(to.top + to.height / 2, 18) - y;

    const tag = document.createElement('span');
    tag.className = 'fly';
    tag.textContent = `+${count}`;
    tag.style.left = `${x}px`;
    tag.style.top = `${y}px`;
    document.body.append(tag);

    tag.animate([
      { transform: 'translate(-50%, -50%) scale(.6)', opacity: 0 },
      { transform: 'translate(-50%, calc(-50% - 26px)) scale(1.1)', opacity: 1, offset: .22 },
      { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.5)`, opacity: .5 },
    ], { duration: 620, easing: 'cubic-bezier(.4, 0, .2, 1)' }).finished.then(() => {
      tag.remove();
      bumpBadge();
    });
  }

  // Qué se añade: desde una tarjeta (sus data-) o desde la ficha (con las opciones elegidas)
  function itemFrom(button) {
    const page = button.closest('.product');
    if (page) {
      const picked = [...page.querySelectorAll('.choice.is-on')].map(c => c.firstChild.textContent.trim());
      const grind = page.querySelector('.product__grind select');
      const options = [...picked, ...(grind ? [grind.value] : [])].join(' · ');
      return { id: `${page.dataset.link}|${options}`, name: page.dataset.name, img: page.dataset.img, link: page.dataset.link, kind: page.dataset.kind, options, price: Number(button.dataset.unit) };
    }
    const card = button.closest('.card');
    const { name, img, link, kind, options, price } = card.dataset;
    return { id: `${link}|${options}`, name, img, link, kind, options, price: Number(price) };
  }

  document.addEventListener('click', event => {
    const fav = event.target.closest('.card__fav');
    if (fav) fav.classList.toggle('on');

    const add = event.target.closest('.card__add, .product__add');
    if (add && badge) {
      const count = Number(add.dataset.qty || 1);
      addToCart(itemFrom(add), count);
      if (reduceMotion) bumpBadge();
      else flyToBag(add, count);
    }
  });

  /* --- 1b. Página de la cesta --- */
  const cartRoot = document.getElementById('cart');
  if (cartRoot) {
    const FREE_SHIPPING = 30;
    const SHIPPING = 3.9;
    let discount = 0;
    let message = '';

    const row = item => `
      <article class="cart-item">
        <a class="cart-item__img" href="${item.link}"><img src="${item.img}" alt=""></a>
        <div class="cart-item__info">
          <a class="cart-item__name" href="${item.link}">${item.name}</a>
          <p class="cart-item__opts">${item.options}</p>
          <p class="cart-item__unit">${euro(item.price)} / ud.</p>
        </div>
        <div class="product__qty" role="group" aria-label="Cantidad de ${item.name}">
          <button type="button" data-act="-1" data-id="${item.id}" aria-label="Quitar uno">−</button><output>${item.qty}</output><button type="button" data-act="1" data-id="${item.id}" aria-label="Añadir uno">+</button>
        </div>
        <p class="cart-item__total">${euro(item.price * item.qty)}</p>
        <button class="cart-item__remove" type="button" data-act="remove" data-id="${item.id}" aria-label="Quitar ${item.name} de la cesta">×</button>
      </article>`;

    const group = (title, note, items) => items.length ? `
      <section class="cart-group">
        <header class="cart-group__head"><h2 class="cart-group__title display">${title}</h2><p>${note}</p></header>
        ${items.map(row).join('')}
      </section>` : '';

    function render() {
      const drinks = cart.filter(item => item.kind === 'drink');
      const coffees = cart.filter(item => item.kind !== 'drink');
      const sum = list => list.reduce((total, item) => total + item.price * item.qty, 0);
      const subtotal = sum(cart);
      const coffeeTotal = sum(coffees);
      const shipping = coffees.length && coffeeTotal < FREE_SHIPPING ? SHIPPING : 0;
      const off = subtotal * discount;
      const total = subtotal - off + shipping;
      const stamps = drinks.reduce((n, item) => n + item.qty, 0);
      const missing = FREE_SHIPPING - coffeeTotal;
      const units = cartCount();

      if (!cart.length) {
        cartRoot.innerHTML = `
          <div class="cart-head"><p class="eyebrow">Tu pedido</p><h1 class="cart-title display">Tu cesta</h1></div>
          <div class="cart-empty">
            <p class="cart-empty__title display">Tu cesta está vacía</p>
            <p>Llénala de buen café para casa o pide algo para llevar.</p>
            <div class="cart-empty__actions">
              <a class="btn btn--red" href="tienda.html">Ver cafés <span class="btn__arrow"></span></a>
              <a class="btn btn--white" href="para-llevar.html">Pedir para llevar <span class="btn__arrow"></span></a>
            </div>
          </div>`;
        return;
      }

      cartRoot.innerHTML = `
        <div class="cart-head">
          <p class="eyebrow">Tu pedido</p>
          <h1 class="cart-title display">Tu cesta</h1>
          <p class="cart-count">${units} ${units === 1 ? 'producto' : 'productos'}</p>
        </div>
        <div class="cart-layout">
          <div class="cart-lists">
            ${group('Para llevar', 'Recogida en Brew&amp;Co Centro · Lo antes posible (10 min)', drinks)}
            ${group('Envío a casa', 'Tostamos esta semana y enviamos en 24–48 h', coffees)}
          </div>
          <aside class="cart-summary" aria-label="Resumen del pedido">
            <h2 class="cart-summary__title display">Resumen</h2>
            ${coffees.length ? `
            <div class="cart-free">
              <p>${missing > 0 ? `Te faltan <b>${euro(missing)}</b> en café para el envío gratis` : '<b>¡Tienes envío gratis!</b>'}</p>
              <div class="progress__bar" aria-hidden="true"><div class="progress__fill" style="width:${Math.min(100, coffeeTotal / FREE_SHIPPING * 100)}%"></div></div>
            </div>` : ''}
            <dl class="cart-sums">
              <dt>Subtotal</dt><dd>${euro(subtotal)}</dd>
              ${discount ? `<dt>Descuento PRIMERCAFE</dt><dd>−${euro(off)}</dd>` : ''}
              ${coffees.length ? `<dt>Envío</dt><dd>${shipping ? euro(shipping) : 'Gratis'}</dd>` : ''}
              ${drinks.length ? '<dt>Recogida en tienda</dt><dd>Gratis</dd>' : ''}
              <dt class="cart-sums__total">Total</dt><dd class="cart-sums__total">${euro(total)}</dd>
            </dl>
            ${stamps ? `<p class="cart-stamps">★ Con este pedido sumas <b>${stamps} ${stamps === 1 ? 'sello' : 'sellos'}</b> en tu tarjeta</p>` : ''}
            <form class="cart-code" data-act="code">
              <input type="text" placeholder="Código de descuento" aria-label="Código de descuento">
              <button class="btn btn--white" type="submit">Aplicar</button>
            </form>
            <button class="btn btn--red cart-pay" type="button" data-act="pay">Finalizar compra <span class="btn__arrow"></span></button>
            ${message ? `<p class="cart-msg" role="status">${message}</p>` : ''}
            <p class="cart-safe">Pago seguro · Tarjeta, Bizum o PayPal</p>
          </aside>
        </div>`;
    }

    cartRoot.addEventListener('click', event => {
      const button = event.target.closest('[data-act]');
      if (!button || button.tagName === 'FORM') return;
      const line = cart.find(item => item.id === button.dataset.id);
      if (button.dataset.act === 'remove') cart = cart.filter(item => item !== line);
      else if (button.dataset.act === 'pay') message = 'Esto es una demo: el pago no está activo.';
      else if (line) line.qty = Math.max(1, Math.min(10, line.qty + Number(button.dataset.act)));
      saveCart();
      showCount();
      render();
    });
    cartRoot.addEventListener('submit', event => {
      event.preventDefault();
      const code = event.target.querySelector('input').value.trim().toUpperCase();
      discount = code === 'PRIMERCAFE' ? .1 : 0;
      message = code === 'PRIMERCAFE' ? 'Código aplicado: 10 % de descuento en tu primer pedido.' : 'Ese código no existe. Prueba con PRIMERCAFE.';
      render();
    });
    render();
  }

  /* --- 2. Tarjeta de sellos ---
     Los sellos no se pulsan: los da cada compra. Aquí se dibujan a partir de
     data-stamps y, al aparecer la tarjeta, caen en cascada como un tampón. */
  const stampsBox = document.querySelector('.stamps[data-stamps]');
  if (stampsBox) {
    const got = Number(stampsBox.dataset.stamps);
    const total = Number(stampsBox.dataset.total);
    const num = document.querySelector('.progress__num');
    const fill = document.querySelector('.progress__fill');
    const left = document.querySelector('[data-left]');
    const tilts = [-8, 6, -4, 9, -6, 4, -9, 7, -3, 5];

    const filled = [];
    let next = null;
    for (let i = 1; i <= total; i++) {
      const stamp = document.createElement('div');
      if (i <= got) {
        stamp.className = 'stamp';
        stamp.style.setProperty('--r', `${tilts[i - 1]}deg`);
        stamp.innerHTML = '<img src="assets/icons/star-81.svg" alt="">';
        filled.push(stamp);
      } else {
        stamp.className = 'stamp stamp--empty';
        stamp.textContent = i;
        if (!next) next = stamp;
      }
      stampsBox.append(stamp);
    }
    stampsBox.setAttribute('role', 'img');
    stampsBox.setAttribute('aria-label', `${got} de ${total} sellos`);

    const remaining = total - got;
    left.textContent = remaining === 0
      ? '¡Tu próxima bebida es gratis!'
      : `Te ${remaining === 1 ? 'queda 1 sello' : `quedan ${remaining} sellos`} para tu bebida gratis`;

    const show = count => {
      num.textContent = count;
      fill.style.width = `${count / total * 100}%`;
    };

    if (reduceMotion || !document.documentElement.classList.contains('anim')) {
      show(got);
    } else {
      show(0);
      filled.forEach(stamp => stamp.classList.add('stamp--wait'));
      const step = 110;   // ms entre un sello y el siguiente
      const start = 250;  // pequeña pausa antes del primero
      const watcher = new IntersectionObserver(entries => {
        if (!entries[0].isIntersecting) return;
        watcher.disconnect();
        filled.forEach((stamp, i) => {
          stamp.style.setProperty('--delay', `${start + i * step}ms`);
          stamp.classList.replace('stamp--wait', 'stamp--drop');
          setTimeout(() => show(i + 1), start + i * step + 220); // cuenta cuando el sello "golpea"
        });
        if (next) {
          next.style.setProperty('--delay', `${start + got * step + 150}ms`);
          next.classList.add('stamp--next');
        }
      }, { threshold: .5 });
      watcher.observe(stampsBox);
    }
  }

  /* --- 2b. Para llevar: filtro por tipo de bebida (el tamaño se elige en la ficha) --- */
  const drinks = [...document.querySelectorAll('.menu .card')];
  document.querySelectorAll('.drink-chips .chip').forEach(chip => chip.addEventListener('click', () => {
    const type = chip.dataset.type;
    drinks.forEach(drink => {
      const show = type === 'all' || drink.dataset.type === type;
      if (show && drink.hidden && !reduceMotion) drink.animate({ opacity: [0, 1], transform: ['scale(.96)', 'none'] }, { duration: 320, easing: 'ease-out' });
      drink.hidden = !show;
    });
  }));

  /* --- 2c. Ficha de producto (cafés y bebidas) ---
     Precio = el del formato elegido (data-price) o el base, más los suplementos (data-add), por la cantidad */
  const product = document.querySelector('.product');
  if (product) {
    const price = product.querySelector('.product__price');
    const qtyOut = product.querySelector('.product__qty output');
    const addButton = product.querySelector('.product__add');
    let qty = 1;
    const update = () => {
      const picked = [...product.querySelectorAll('.choice.is-on')];
      const fixed = picked.find(c => c.dataset.price);
      const unit = (fixed ? Number(fixed.dataset.price) : Number(price.dataset.base))
        + picked.reduce((sum, c) => sum + Number(c.dataset.add || 0), 0);
      price.textContent = euro(unit * qty);
      qtyOut.textContent = qty;
      addButton.dataset.qty = qty;
      addButton.dataset.unit = unit;
    };
    product.querySelectorAll('.choices').forEach(group => {
      const options = group.querySelectorAll('.choice');
      options.forEach(option => option.addEventListener('click', () => {
        const single = group.dataset.mode === 'single';
        options.forEach(other => {
          const on = other === option ? (single || !other.classList.contains('is-on')) : (single ? false : other.classList.contains('is-on'));
          other.classList.toggle('is-on', on);
          other.setAttribute('aria-pressed', on);
        });
        update();
      }));
    });
    product.querySelectorAll('.product__qty button').forEach(step => step.addEventListener('click', () => {
      qty = Math.min(10, Math.max(1, qty + Number(step.dataset.step)));
      update();
    }));
    update();
  }

  /* --- 3. Filtros de la tienda --- */
  const filterToggle = document.querySelector('.toolbar__toggle');
  if (filterToggle) {
    const panel = document.getElementById('filters');
    const count = filterToggle.querySelector('.toolbar__badge');
    const boxes = [...panel.querySelectorAll('input[type="checkbox"]')];
    const cards = [...document.querySelectorAll('.shop-grid .card')];
    const countText = document.querySelector('.toolbar__count');
    const empty = document.querySelector('.shop-empty');
    const allProducts = countText.textContent;

    const picked = group => [...group.querySelectorAll('input:checked')].map(box => box.parentElement.textContent.trim());

    function applyFilters() {
      const [categories, sizes] = [...panel.querySelectorAll('.filter')].map(picked);
      const active = categories.length + sizes.length;
      const before = new Map(cards.filter(card => !card.hidden).map(card => [card, card.getBoundingClientRect()]));

      cards.forEach(card => {
        const okCategory = !categories.length || categories.includes(card.dataset.cat);
        const okSize = !sizes.length || sizes.includes(card.dataset.size);
        card.hidden = !(okCategory && okSize);
      });

      const shown = cards.filter(card => !card.hidden);
      count.textContent = active;
      count.hidden = !active;
      countText.textContent = active ? `${shown.length} ${shown.length === 1 ? 'producto' : 'productos'}` : allProducts;
      empty.hidden = shown.length > 0;
      document.querySelector('.shop-more').hidden = active > 0;
      document.querySelector('.shop-favs').hidden = active > 0; // al filtrar solo queda la rejilla

      if (reduceMotion) return;
      // Cada tarjeta se desliza desde donde estaba hasta su nuevo sitio
      const zoom = pageZoom();
      shown.forEach(card => {
        const old = before.get(card);
        if (!old) {
          card.animate({ opacity: [0, 1], transform: ['scale(.94)', 'none'] }, { duration: 320, easing: 'ease-out' });
          return;
        }
        const now = card.getBoundingClientRect();
        const dx = (old.left - now.left) / zoom;
        const dy = (old.top - now.top) / zoom;
        if (dx || dy) card.animate({ transform: [`translate(${dx}px, ${dy}px)`, 'none'] }, { duration: 420, easing: 'cubic-bezier(.22, 1, .36, 1)' });
      });
    }

    filterToggle.addEventListener('click', () => {
      const open = panel.classList.toggle('open');
      panel.inert = !open;
      filterToggle.setAttribute('aria-expanded', open);
    });
    panel.addEventListener('change', applyFilters);
    const clearAll = () => {
      boxes.forEach(box => { box.checked = false; });
      applyFilters();
    };
    panel.querySelector('.filters__clear').addEventListener('click', clearAll);
    empty.querySelector('button').addEventListener('click', clearAll);
  }

  /* --- 4. Filtros de Collabs: lo que no coincide se atenúa sin romper el mosaico --- */
  const chips = document.querySelectorAll('.chip');
  chips.forEach(chip => {
    chip.setAttribute('aria-pressed', chip.classList.contains('chip--on'));
    chip.addEventListener('click', () => {
      chips.forEach(other => {
        other.classList.toggle('chip--on', other === chip);
        other.setAttribute('aria-pressed', other === chip);
      });
      const type = chip.dataset.type; // el filtro va por data-type, no por el texto
      document.querySelectorAll('.gallery .art').forEach(piece => {
        piece.classList.toggle('art--off', type !== 'all' && piece.dataset.type !== type);
      });
    });
  });

  /* --- 5. Polaroids: se pueden mover un poco y vuelven a su sitio --- */
  if (!reduceMotion) {
    document.querySelectorAll('.polaroid').forEach(photo => {
      let start = null;
      photo.addEventListener('pointerdown', event => {
        start = { x: event.clientX, y: event.clientY };
        photo.classList.add('polaroid--held');
        photo.setPointerCapture(event.pointerId);
      });
      photo.addEventListener('pointermove', event => {
        if (!start) return;
        const zoom = pageZoom();
        const x = limit((event.clientX - start.x) / zoom * .6, 70);
        const y = limit((event.clientY - start.y) / zoom * .6, 70);
        photo.style.translate = `${x}px ${y}px`;
      });
      const release = () => {
        if (!start) return;
        start = null;
        photo.classList.remove('polaroid--held');
        photo.style.translate = '';
      };
      photo.addEventListener('pointerup', release);
      photo.addEventListener('pointercancel', release);
    });
  }
})();
