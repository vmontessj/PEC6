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

  /* --- 1. Favoritos y cesta --- */
  const badge = document.querySelector('.tool__badge');

  function addToBag(count = 1) {
    badge.textContent = Number(badge.textContent) + count;
    badge.classList.remove('bump');
    void badge.offsetWidth; // reinicia la animación
    badge.classList.add('bump');
  }

  // Un "+1" sale del botón y vuela hasta el icono de la cesta
  function flyToBag(button) {
    const from = button.getBoundingClientRect();
    const to = badge.getBoundingClientRect();
    const x = from.left + from.width / 2;
    const y = from.top + from.height / 2;
    const dx = to.left + to.width / 2 - x;
    const dy = Math.max(to.top + to.height / 2, 18) - y;

    const tag = document.createElement('span');
    tag.className = 'fly';
    const count = Number(button.dataset.qty || 1);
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
      addToBag(count);
    });
  }

  document.addEventListener('click', event => {
    const fav = event.target.closest('.card__fav');
    if (fav) fav.classList.toggle('on');

    const add = event.target.closest('.card__add, .drink__add, .product__add');
    if (add && badge) {
      if (reduceMotion) addToBag(Number(add.dataset.qty || 1));
      else flyToBag(add);
    }
  });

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

  /* --- 2b. Para llevar: tamaño de la bebida y filtro por tipo --- */
  const drinks = [...document.querySelectorAll('.drink')];
  if (drinks.length) {
    const euro = n => `${n.toFixed(2).replace('.', ',')} €`;
    drinks.forEach(drink => {
      const sizes = drink.querySelectorAll('.drink__size');
      sizes.forEach(size => size.addEventListener('click', () => {
        sizes.forEach(other => {
          other.classList.toggle('drink__size--on', other === size);
          other.setAttribute('aria-pressed', other === size);
        });
        drink.querySelector('.drink__price').textContent = euro(Number(drink.dataset.price) + Number(size.dataset.extra));
      }));
    });
    document.querySelectorAll('.drink-chips .chip').forEach(chip => chip.addEventListener('click', () => {
      const type = chip.dataset.type;
      drinks.forEach(drink => {
        const show = type === 'all' || drink.dataset.cat === type;
        if (show && drink.hidden && !reduceMotion) drink.animate({ opacity: [0, 1], transform: ['scale(.96)', 'none'] }, { duration: 320, easing: 'ease-out' });
        drink.hidden = !show;
      });
    }));
  }

  /* --- 2c. Ficha de producto (cafés y bebidas) ---
     Precio = el del formato elegido (data-price) o el base, más los suplementos (data-add), por la cantidad */
  const product = document.querySelector('.product');
  if (product) {
    const price = product.querySelector('.product__price');
    const qtyOut = product.querySelector('.product__qty output');
    const addButton = product.querySelector('.product__add');
    const euro = n => `${n.toFixed(2).replace('.', ',')} €`;
    let qty = 1;
    const update = () => {
      const picked = [...product.querySelectorAll('.choice.is-on')];
      const fixed = picked.find(c => c.dataset.price);
      const unit = (fixed ? Number(fixed.dataset.price) : Number(price.dataset.base))
        + picked.reduce((sum, c) => sum + Number(c.dataset.add || 0), 0);
      price.textContent = euro(unit * qty);
      qtyOut.textContent = qty;
      addButton.dataset.qty = qty;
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
