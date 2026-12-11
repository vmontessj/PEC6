/* ==========================================================================
   Cortina de color entre páginas. Se carga en el <head> para que la página
   nueva empiece ya cubierta y no se vea un parpadeo.
   ========================================================================== */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const COLORS = {
    'index.html': '#543928',
    'tienda.html': '#c7243a',
    'producto.html': '#c7243a',
    'collabs.html': '#95c6e6',
    'about.html': '#c0d47f',
    'cuenta.html': '#8ad0bb',
    'cesta.html': '#c7243a',
    'legal.html': '#543928',
    '404.html': '#543928',
    'para-llevar.html': '#c0d47f',
  };
  const root = document.documentElement;
  const pageOf = path => path.split('/').pop() || 'index.html';

  /* Al llegar: la cortina con la que se salió de la página anterior se retira */
  let incoming = null;
  try {
    incoming = sessionStorage.getItem('curtain');
    sessionStorage.removeItem('curtain');
  } catch (error) { /* sin almacenamiento, la página carga sin cortina */ }

  if (incoming) {
    root.style.setProperty('--curtain', incoming);
    root.classList.add('curtain-in');
    addEventListener('DOMContentLoaded', () => {
      requestAnimationFrame(() => root.classList.add('curtain-out'));
      setTimeout(() => root.classList.remove('curtain-in', 'curtain-out'), 400);
    });
  }

  /* Al salir: una cortina del color de la página de destino cubre la pantalla */
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const link = event.target.closest('a[href]');
    if (!link || link.target) return;
    const url = new URL(link.href);
    const page = pageOf(url.pathname);
    if (url.origin !== location.origin || !COLORS[page] || page === pageOf(location.pathname)) return;

    event.preventDefault();
    const curtain = document.createElement('div');
    curtain.className = 'curtain';
    curtain.style.background = COLORS[page];
    document.body.append(curtain);

    let gone = false;
    const go = () => {
      if (gone) return;
      gone = true;
      try { sessionStorage.setItem('curtain', COLORS[page]); } catch (error) { /* sigue sin cortina */ }
      location.href = link.href;
    };
    curtain.addEventListener('animationend', go, { once: true });
    setTimeout(go, 260);
  });

  /* Al volver con el botón "atrás" no debe quedar la cortina puesta */
  addEventListener('pageshow', event => {
    if (event.persisted) document.querySelectorAll('.curtain').forEach(curtain => curtain.remove());
  });
})();
