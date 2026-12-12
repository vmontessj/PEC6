/* ==========================================================================
   BREW&CO — animaciones con JavaScript
   1. Página actual en la navegación   4. Banners y cronología con el scroll
   2. Títulos letra a letra            5. Cápsulas que caen con física
   3. Aparición al hacer scroll
   ========================================================================== */

const root = document.documentElement;
const canAnimate = !matchMedia('(prefers-reduced-motion: reduce)').matches;
if (canAnimate) root.classList.add('anim');

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

/* --- 1. Página actual --- */
const here = location.pathname.split('/').pop() || 'index.html';
const currentLink = document.querySelector(`.nav__link[href="${here === 'producto.html' ? (location.search.includes('b=') ? 'para-llevar.html' : 'tienda.html') : here}"]`);
if (currentLink) currentLink.setAttribute('aria-current', 'page');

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
  const titles = document.querySelectorAll('.section-title, .page-hero__title, .hero__title, .timeline__title, .vibe__title, .collab-cta__title');
  titles.forEach(splitTitle);

  const titleObserver = new IntersectionObserver(entries => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.add('in');
      setTimeout(() => target.classList.add('done'), target.dataset.letters * 18 + 700);
      titleObserver.unobserve(target);
    });
  }, { threshold: .2 });
  titles.forEach(t => titleObserver.observe(t));

  /* --- 4. Aparición al hacer scroll ---
     Solo los bloques grandes y sueltos, todos a la vez y con un movimiento corto.
     Las tarjetas, rejillas y listas ya no aparecen en cascada (decisión de la autora). */
  document.querySelectorAll('.highlight, .quote, .chapter, .visit__map').forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.add('in');
      setTimeout(() => target.classList.add('done'), 1300);
      revealObserver.unobserve(target);
    });
  }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* --- 5. Banners: avanzan siempre a la misma velocidad, sin depender del scroll --- */
  document.querySelectorAll('.marquee__track').forEach(track => {
    const animation = track.getAnimations()[0];
    // Cada banner empieza en un punto distinto para que no vayan sincronizados
    if (animation) animation.currentTime = Math.random() * 56000;
  });

  // La línea de la cronología se dibuja con el scroll y enciende cada hito al llegar
  const timelineLine = document.querySelector('.timeline__line');
  const timelineDots = [...document.querySelectorAll('.milestone__num')];
  function drawTimeline() {
    if (!timelineLine) return;
    const top = timelineLine.getBoundingClientRect().top;
    const progress = clamp((innerHeight * .95 - top) / (innerHeight * .35), 0, 1);
    timelineLine.style.clipPath = `inset(-2px ${(1 - progress) * 100}% -2px 0)`;
    timelineDots.forEach((dot, i) => dot.classList.toggle('lit', progress >= i / (timelineDots.length - 1) * .98));
  }
  drawTimeline();

  let lastY = scrollY;
  function onFrame() {
    const delta = scrollY - lastY;
    lastY = scrollY;
    if (delta) drawTimeline();
    if (window.vibeScrollKick) window.vibeScrollKick(delta);
    requestAnimationFrame(onFrame);
  }
  requestAnimationFrame(onFrame);

  /* --- 6. Cápsulas de "Our vibe" con física (Matter.js) --- */
  const vibe = document.querySelector('.vibe');
  if (vibe && window.Matter) startVibe(vibe);

  /* --- 7. 404: el vaso volcado derrama granos de café al pulsarlo (Matter.js) --- */
  const lost = document.querySelector('.lost');
  if (lost && window.Matter) startSpill(lost);
}

function startVibe(section) {
  const { Engine, Bodies, Body, Composite, Constraint } = Matter;
  // Mundo de la física: 1440 × 520 en escritorio. En pantallas estrechas se ensancha la sección
  // a escala (s) para que las cápsulas quepan y se dibujan más pequeñas en la misma proporción.
  let W = 1440, H = 520, s = 1;
  const measure = () => {
    const fluid = innerWidth < 900;
    s = fluid ? Math.min(1, Math.max(.58, section.clientWidth / 1100)) : 1;
    W = fluid ? section.clientWidth / s : 1440;
    H = fluid ? section.clientHeight / s : 520;
  };
  measure();
  root.classList.add('physics');

  const engine = Engine.create({ gravity: { x: 0, y: 1 } });

  const solid = { isStatic: true, friction: .8 };
  const floor = Bodies.rectangle(W / 2, H + 60, 8000, 120, solid);
  const leftWall = Bodies.rectangle(-60, 0, 120, 8000, solid);
  const rightWall = Bodies.rectangle(W + 60, 0, 120, 8000, solid);
  Composite.add(engine.world, [floor, leftWall, rightWall]);
  addEventListener('resize', () => {
    measure();
    Body.setPosition(floor, { x: W / 2, y: H + 60 });
    Body.setPosition(rightWall, { x: W + 60, y: 0 });
  });

  // Cada cápsula es un cuerpo físico; el HTML solo copia su posición
  const items = [...section.querySelectorAll('.pill')].map(el => {
    const w = Number(el.dataset.w), h = Number(el.dataset.h), cx = Number(el.dataset.cx);
    const round = 'round' in el.dataset;
    const material = { restitution: .18, friction: .6, frictionAir: .022, density: .0024 };
    const body = round
      ? Bodies.circle(cx, -200, w / 2, material)
      : Bodies.rectangle(cx, -200, w, h, { ...material, chamfer: { radius: h / 2 - 1 } });
    return { el, body, w, h, round, cx };
  });

  function paint() {
    items.forEach(({ el, body, w, h, round }) => {
      el.style.transform = `translate(${body.position.x * s - w / 2}px, ${body.position.y * s - h / 2}px) rotate(${body.angle}rad)${s < 1 ? ` scale(${s})` : ''}`;
      // La sombra gira con la cápsula: se compensa para que siempre caiga hacia abajo
      if (!round) el.style.boxShadow = `${3 * Math.sin(body.angle)}px ${3 * Math.cos(body.angle)}px 0 var(--brown)`;
    });
  }

  // Coloca las cápsulas por encima de la sección, separadas para que caigan una a una
  function drop() {
    items.forEach(({ body, cx, w }, i) => {
      Body.setPosition(body, { x: clamp(cx / 1440 * W, w / 2 + 10, W - w / 2 - 10), y: -140 - i * 150 });
      Body.setAngle(body, (Math.random() - .5) * 1.4);
      Body.setVelocity(body, { x: (Math.random() - .5) * 1.5, y: 1 });
      Body.setAngularVelocity(body, (Math.random() - .5) * .05);
      Composite.add(engine.world, body);
    });
    section.classList.add('live');
    paint();
  }

  // Bucle con paso fijo: solo corre mientras la sección se ve
  let visible = false, dropped = false, last = 0, pending = 0;
  const STEP = 1000 / 60;
  const MAX_SPEED = 24;
  function tick(now) {
    if (!visible) return;
    pending += Math.min(now - last, 50);
    last = now;
    while (pending >= STEP) {
      // Lastre: en el aire tienden a enderezarse para aterrizar con el texto legible
      items.forEach(({ body }) => {
        if (body.speed > 2.5) Body.setAngularVelocity(body, body.angularVelocity - Math.sin(body.angle) * .0065);
        // Límite de velocidad: un lanzamiento fuerte no puede atravesar las paredes
        if (body.speed > MAX_SPEED) {
          const slow = MAX_SPEED / body.speed;
          Body.setVelocity(body, { x: body.velocity.x * slow, y: body.velocity.y * slow });
        }
        if (Math.abs(body.angularVelocity) > .5) Body.setAngularVelocity(body, Math.sign(body.angularVelocity) * .5);
        // Si alguna pieza se escapa de la zona, vuelve a caer desde arriba
        if (body.position.x < -80 || body.position.x > W + 80 || body.position.y > H + 150) {
          Body.setPosition(body, { x: clamp(body.position.x, 120, W - 120), y: -120 });
          Body.setVelocity(body, { x: 0, y: 2 });
        }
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
        length: 0, stiffness: .04, damping: .12,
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
        Body.setVelocity(item.body, { x: (Math.random() - .5) * 3, y: -11 });
        Body.setAngularVelocity(item.body, (Math.random() - .5) * .12);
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
      if (speed > 9) items.forEach(({ body }) => {
        const dx = body.position.x - p.x, dy = body.position.y - p.y;
        const d = Math.hypot(dx, dy) || 1;
        if (d > 150) return;
        const push = (1 - d / 150) * Math.min(speed * .09, 3);
        Body.setVelocity(body, { x: body.velocity.x + dx / d * push, y: body.velocity.y + dy / d * push - .3 });
      });
    }
    prev = p;
  });
  section.addEventListener('pointerleave', () => { prev = null; });

  // Un scroll fuerte hace botar la pila
  let cooldown = 0;
  window.vibeScrollKick = delta => {
    if (cooldown > 0) cooldown--;
    if (!visible || !dropped || cooldown || Math.abs(delta) < 70) return;
    cooldown = 28;
    items.forEach(({ body }) => {
      Body.setVelocity(body, { x: body.velocity.x + (Math.random() - .5) * 2, y: body.velocity.y - clamp(Math.abs(delta) * .06, 3, 7) });
      Body.setAngularVelocity(body, body.angularVelocity + (Math.random() - .5) * .06);
    });
  };
}

function startSpill(section) {
  const { Engine, Bodies, Body, Composite } = Matter;
  const cup = section.querySelector('.lost__cup');
  const mouth = section.querySelector('.lost__mouth');
  const layer = document.createElement('div');
  layer.className = 'spill';
  layer.setAttribute('aria-hidden', 'true');
  section.append(layer);

  // El mundo mide lo mismo que la sección (en píxeles de la página, antes de la escala)
  let W = section.offsetWidth, H = section.offsetHeight;
  const engine = Engine.create({ enableSleeping: true });
  const solid = { isStatic: true, friction: .9 };
  const floor = Bodies.rectangle(W / 2, H + 50, 8000, 100, solid);
  const leftWall = Bodies.rectangle(-50, H / 2, 100, 8000, solid);
  const rightWall = Bodies.rectangle(W + 50, H / 2, 100, 8000, solid);
  Composite.add(engine.world, [floor, leftWall, rightWall]);
  addEventListener('resize', () => {
    W = section.offsetWidth; H = section.offsetHeight;
    Body.setPosition(floor, { x: W / 2, y: H + 50 });
    Body.setPosition(rightWall, { x: W + 50, y: H / 2 });
    beans.forEach(bean => Body.set(bean.body, 'isSleeping', false));
    run();
  });

  // Convierte un punto de la pantalla a coordenadas de la sección
  const toLocal = (x, y) => {
    const r = section.getBoundingClientRect();
    const k = r.width / section.offsetWidth;
    return { x: (x - r.left) / k, y: (y - r.top) / k };
  };

  const beans = [];
  const MAX_BEANS = 150;
  function addBean() {
    const m = mouth.getBoundingClientRect();
    const c = cup.getBoundingClientRect();
    const at = toLocal(m.left, m.top);
    const center = toLocal(c.left + c.width / 2, c.top + c.height / 2);
    // Salen por la boca del vaso, en la dirección en la que apunta, con algo de dispersión
    const dx = at.x - center.x, dy = at.y - center.y, len = Math.hypot(dx, dy) || 1;
    const speed = 4 + Math.random() * 4;
    const body = Bodies.rectangle(at.x + (Math.random() - .5) * 30, at.y + (Math.random() - .5) * 30, 13, 17,
      { chamfer: { radius: 6 }, restitution: .35, friction: .5, frictionAir: .012, density: .002 });
    Body.setVelocity(body, { x: dx / len * speed + (Math.random() - .5) * 3, y: dy / len * speed - 2 - Math.random() * 3 });
    Body.setAngle(body, Math.random() * Math.PI);
    Body.setAngularVelocity(body, (Math.random() - .5) * .4);
    Composite.add(engine.world, body);
    const el = document.createElement('span');
    el.className = 'bean';
    layer.append(el);
    beans.push({ body, el });
    // Si hay demasiados, desaparecen los más antiguos
    if (beans.length > MAX_BEANS) {
      const old = beans.shift();
      Composite.remove(engine.world, old.body);
      old.el.remove();
    }
  }

  function paint() {
    beans.forEach(({ body, el }) => {
      el.style.transform = `translate(${body.position.x - 6.5}px, ${body.position.y - 8.5}px) rotate(${body.angle}rad)`;
    });
  }

  // El bucle solo corre mientras algún grano se mueve
  let running = false, last = 0, pending = 0;
  const STEP = 1000 / 60;
  function tick(now) {
    pending += Math.min(now - last, 50);
    last = now;
    while (pending >= STEP) { Engine.update(engine, STEP); pending -= STEP; }
    paint();
    if (beans.some(({ body }) => !body.isSleeping)) requestAnimationFrame(tick);
    else running = false;
  }
  function run() {
    if (running) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(tick);
  }

  // Cada clic vuelca el vaso un poco más y derrama un puñado de granos, uno tras otro
  cup.addEventListener('click', () => {
    cup.classList.remove('is-tipping');
    void cup.offsetWidth;
    cup.classList.add('is-tipping');
    for (let i = 0; i < 18; i++) setTimeout(() => { addBean(); run(); }, 120 + i * 28);
  });
}
