/* ==========================================================================
   BREW&CO — interacciones
   1. Favoritos y cesta          4. Filtros de Collabs
   2. Sellos de fidelidad        5. Polaroids que se pueden mover
   3. Filtros de la tienda
   ========================================================================== */
(function () {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pageZoom = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--z')) || 1;
  const limit = (value, max) => Math.min(max, Math.max(-max, value));

  /* --- 1. Favoritos y cesta --- */
  const badge = document.querySelector('.tool__badge');

  function addToBag() {
    badge.textContent = Number(badge.textContent) + 1;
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
    tag.textContent = '+1';
    tag.style.left = `${x}px`;
    tag.style.top = `${y}px`;
    document.body.append(tag);

    tag.animate([
      { transform: 'translate(-50%, -50%) scale(.6)', opacity: 0 },
      { transform: 'translate(-50%, calc(-50% - 26px)) scale(1.1)', opacity: 1, offset: .22 },
      { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.5)`, opacity: .5 },
    ], { duration: 620, easing: 'cubic-bezier(.4, 0, .2, 1)' }).finished.then(() => {
      tag.remove();
      addToBag();
    });
  }

  document.addEventListener('click', event => {
    const fav = event.target.closest('.card__fav');
    if (fav) fav.classList.toggle('on');

    const add = event.target.closest('.card__add');
    if (add && badge) {
      if (reduceMotion) addToBag();
      else flyToBag(add);
    }
  });

  /* --- 2. Sellos de fidelidad: al hacer clic se estampa el siguiente --- */
  const emptyStamps = document.querySelectorAll('.stamp--empty');
  if (emptyStamps.length) {
    const star = document.querySelector('.stamp img');
    const total = document.querySelectorAll('.stamp').length;
    const countText = document.querySelector('.loyalty__count');
    const nextText = document.querySelector('.loyalty__next');

    emptyStamps.forEach(button => button.addEventListener('click', () => {
      if (!button.classList.contains('stamp--empty')) return;
      const next = document.querySelector('.stamp--empty');
      next.classList.remove('stamp--empty');
      next.classList.add('stamp--just');
      next.textContent = '';
      next.append(star.cloneNode());

      const filled = document.querySelectorAll('.stamp:not(.stamp--empty)').length;
      countText.textContent = `${filled}/${total} STAMPS`;
      if (filled === total) nextText.textContent = 'Free drink unlocked!';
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
      countText.textContent = active ? `${shown.length} ${shown.length === 1 ? 'product' : 'products'}` : allProducts;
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
      const type = chip.textContent.trim().toLowerCase();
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
