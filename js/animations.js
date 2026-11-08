/* ==========================================================================
   BREW&CO — animaciones con JavaScript
   1. Página actual en la navegación   5. Banners que reaccionan al scroll
   2. Favoritos y cesta                6. Parallax de la portada
   3. Títulos letra a letra            7. Cápsulas que caen con física
   4. Aparición al hacer scroll
   ========================================================================== */

const root = document.documentElement;
const canAnimate = !matchMedia('(prefers-reduced-motion: reduce)').matches;
if (canAnimate) root.classList.add('anim');

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

/* --- 1. Página actual --- */
const here = location.pathname.split('/').pop() || 'index.html';
const currentLink = document.querySelector(`.nav__link[href="${here}"]`);
if (currentLink) currentLink.setAttribute('aria-current', 'page');

/* --- 2. Favoritos y cesta --- */
const badge = document.querySelector('.tool__badge');
document.addEventListener('click', e => {
  const fav = e.target.closest('.card__fav');
  if (fav) fav.classList.toggle('on');

  if (e.target.closest('.card__add') && badge) {
    badge.textContent = Number(badge.textContent) + 1;
    badge.classList.remove('bump');
    void badge.offsetWidth; // reinicia la animación
    badge.classList.add('bump');
  }
});

if (canAnimate) {
  /* --- 3. Títulos letra a letra --- */
  function splitTitle(el) {
    el.setAttribute('aria-label', el.textContent.trim());
    let i = 0;
    const wrapChars = word => {
      const box = document.createElement('span');
      box.className = 'word';
      box.setAttribute('aria-hidden', 'true');
      [...word].forEach(c => {
        const ch = document.createElement('span');
        ch.className = 'ch';
        ch.style.setProperty('--i', i++);
        ch.textContent = c;
        box.append(ch);
      });
      return box;
    };
    [...el.childNodes].forEach(node => {
      if (node.nodeType !== Node.TEXT_NODE) return;
      const frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach(part => {
        if (!part) return;
        frag.append(/\s/.test(part) ? document.createTextNode(part) : wrapChars(part));
      });
      node.replaceWith(frag);
    });
    el.classList.add('split');
    el.dataset.letters = i;
  }
  const titles = document.querySelectorAll('.section-title, .page-hero__title, .hero__title, .about-hero__title, .timeline__title');
  titles.forEach(splitTitle);

  const titleObserver = new IntersectionObserver(entries => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.add('in');
      setTimeout(() => target.classList.add('done'), target.dataset.letters * 24 + 900);
      titleObserver.unobserve(target);
    });
  }, { threshold: .2 });
  titles.forEach(t => titleObserver.observe(t));

  /* --- 4. Aparición al hacer scroll --- */
  const items = document.querySelectorAll('.card, .art, .highlight, .milestone, .panel, .loyalty, .polaroid, .quote, .chapter, .visit__map');
  const stamps = document.querySelectorAll('.stamp');
  [...items, ...stamps].forEach(el => {
    const siblings = [...el.parentElement.children];
    el.style.setProperty('--d', `${Math.min(siblings.indexOf(el), 8) * 80}ms`);
    el.classList.add('reveal');
  });
  stamps.forEach(s => s.classList.add('reveal--pop'));

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.add('in');
      setTimeout(() => target.classList.add('done'), 1700);
      revealObserver.unobserve(target);
    });
  }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* --- 5. Banners: aceleran y se inclinan con el scroll --- */
  const bands = [...document.querySelectorAll('.marquee__band')].map(band => {
    const animation = band.querySelector('.marquee__track').getAnimations()[0];
    // Se empieza muy avanzado para poder retroceder al subir por la página
    if (animation) animation.currentTime = 56000 * 400 + Math.random() * 56000;
    return { band, animation };
  });

  let lastY = scrollY;
  let velocity = 0;
  function onFrame() {
    const delta = scrollY - lastY;
    lastY = scrollY;
    velocity += (delta - velocity) * .12;
    bands.forEach(({ band, animation }) => {
      if (animation) animation.playbackRate = clamp(1 + velocity * .35, -8, 10);
      band.style.setProperty('--tilt', `${clamp(velocity * .05, -1.3, 1.3)}deg`);
    });
    if (window.vibeScrollKick) window.vibeScrollKick(delta);
    requestAnimationFrame(onFrame);
  }
  requestAnimationFrame(onFrame);

  /* --- 6. Parallax de la portada --- */
  const hero = document.querySelector('.hero');
  if (hero) {
    const bg = hero.querySelector('.hero__bg');
    const card = hero.querySelector('.hero__card');
    let tx = 0, ty = 0, x = 0, y = 0;
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - .5;
      ty = (e.clientY - r.top) / r.height - .5;
    });
    hero.addEventListener('pointerleave', () => { tx = 0; ty = 0; });
    (function parallax() {
      x += (tx - x) * .08;
      y += (ty - y) * .08;
      bg.style.transform = `scale(1.04) translate(${x * -22}px, ${y * -16}px)`;
      card.style.transform = `translate(${x * 16}px, ${y * 12}px)`;
      requestAnimationFrame(parallax);
    })();
  }

  /* --- 7. Cápsulas de "Our vibe" con física (Matter.js) --- */
  const vibe = document.querySelector('.vibe');
  if (vibe && window.Matter) startVibe(vibe);
}

function startVibe(section) {
  const { Engine, Bodies, Body, Composite, Constraint } = Matter;
  const W = 1440, H = 650;
  root.classList.add('physics');

  const engine = Engine.create({ gravity: { x: 0, y: 1.7 } });

  const solid = { isStatic: true, friction: .8 };
  Composite.add(engine.world, [
    Bodies.rectangle(W / 2, H + 60, W * 2, 120, solid),
    Bodies.rectangle(-60, -H, 120, H * 6, solid),
    Bodies.rectangle(W + 60, -H, 120, H * 6, solid),
  ]);

  // Cada cápsula es un cuerpo físico; el HTML solo copia su posición
  const items = [...section.querySelectorAll('.pill')].map(el => {
    const w = Number(el.dataset.w), h = Number(el.dataset.h);
    const body = Bodies.rectangle(Number(el.dataset.cx), -200, w, h, {
      chamfer: { radius: h / 2 - 1 },
      restitution: .36, friction: .55, frictionAir: .011, density: .0024,
    });
    return { el, body, w, h };
  });

  function paint() {
    items.forEach(({ el, body, w, h }) => {
      el.style.transform = `translate(${body.position.x - w / 2}px, ${body.position.y - h / 2}px) rotate(${body.angle}rad)`;
      // La sombra gira con la cápsula: se compensa para que siempre caiga hacia abajo
      el.style.boxShadow = `${4 * Math.sin(body.angle)}px ${4 * Math.cos(body.angle)}px 0 #000`;
    });
  }

  // Coloca las cápsulas por encima de la sección, separadas para que caigan una a una
  function drop() {
    items.forEach(({ body }, i) => {
      Body.setPosition(body, { x: body.position.x, y: -140 - i * 150 });
      Body.setAngle(body, (Math.random() - .5) * 1.4);
      Body.setVelocity(body, { x: (Math.random() - .5) * 4, y: 4 });
      Body.setAngularVelocity(body, (Math.random() - .5) * .14);
      Composite.add(engine.world, body);
    });
    section.classList.add('live');
    paint();
  }

  // Bucle con paso fijo: solo corre mientras la sección se ve
  let visible = false, dropped = false, last = 0, pending = 0;
  const STEP = 1000 / 60;
  function tick(now) {
    if (!visible) return;
    pending += Math.min(now - last, 50);
    last = now;
    while (pending >= STEP) {
      // Lastre: en el aire tienden a enderezarse para aterrizar con el texto legible
      items.forEach(({ body }) => {
        if (body.speed > 2.5) Body.setAngularVelocity(body, body.angularVelocity - Math.sin(body.angle) * .0065);
      });
      Engine.update(engine, STEP);
      pending -= STEP;
    }
    paint();
    requestAnimationFrame(tick);
  }
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !dropped) { dropped = true; drop(); }
    const wasVisible = visible;
    visible = entry.isIntersecting;
    if (visible && !wasVisible) { last = performance.now(); requestAnimationFrame(tick); }
  }, { threshold: .3 }).observe(section);

  // Posición del puntero en el sistema de 1440 × 650
  const toLocal = e => {
    const r = section.getBoundingClientRect();
    const s = r.width / W;
    return { x: clamp((e.clientX - r.left) / s, 10, W - 10), y: clamp((e.clientY - r.top) / s, -40, H - 10) };
  };

  // Arrastrar y lanzar; un clic corto hace saltar la cápsula
  let grab = null;
  items.forEach(item => {
    item.el.addEventListener('pointerdown', e => {
      const p = toLocal(e);
      const constraint = Constraint.create({
        pointA: p, bodyB: item.body,
        pointB: { x: p.x - item.body.position.x, y: p.y - item.body.position.y },
        length: 0, stiffness: .1, damping: .08,
      });
      Composite.add(engine.world, constraint);
      grab = { constraint, item, sx: e.clientX, sy: e.clientY, moved: false };
      item.el.classList.add('drag');
      item.el.setPointerCapture(e.pointerId);
    });
    item.el.addEventListener('pointermove', e => {
      if (!grab || grab.item !== item) return;
      grab.constraint.pointA = toLocal(e);
      if (Math.hypot(e.clientX - grab.sx, e.clientY - grab.sy) > 5) grab.moved = true;
    });
    const release = () => {
      if (!grab || grab.item !== item) return;
      Composite.remove(engine.world, grab.constraint);
      if (!grab.moved) {
        Body.setVelocity(item.body, { x: (Math.random() - .5) * 8, y: -22 });
        Body.setAngularVelocity(item.body, (Math.random() - .5) * .35);
      }
      item.el.classList.remove('drag');
      grab = null;
    };
    item.el.addEventListener('pointerup', release);
    item.el.addEventListener('pointercancel', release);
  });

  // El cursor empuja las cápsulas al pasar rápido
  let prev = null;
  section.addEventListener('pointermove', e => {
    const p = toLocal(e);
    if (prev && !grab) {
      const speed = Math.hypot(p.x - prev.x, p.y - prev.y);
      if (speed > 6) items.forEach(({ body }) => {
        const dx = body.position.x - p.x, dy = body.position.y - p.y;
        const d = Math.hypot(dx, dy) || 1;
        if (d > 190) return;
        const push = (1 - d / 190) * Math.min(speed * .28, 9);
        Body.setVelocity(body, { x: body.velocity.x + dx / d * push, y: body.velocity.y + dy / d * push - 1 });
      });
    }
    prev = p;
  });
  section.addEventListener('pointerleave', () => { prev = null; });

  // Un scroll fuerte hace botar la pila
  let cooldown = 0;
  window.vibeScrollKick = delta => {
    if (cooldown > 0) cooldown--;
    if (!visible || !dropped || cooldown || Math.abs(delta) < 45) return;
    cooldown = 28;
    items.forEach(({ body }) => {
      Body.setVelocity(body, { x: body.velocity.x + (Math.random() - .5) * 5, y: body.velocity.y - clamp(Math.abs(delta) * .16, 6, 15) });
      Body.setAngularVelocity(body, body.angularVelocity + (Math.random() - .5) * .16);
    });
  };
}
