/* ==========================================================================
   Cortina entre páginas: la pantalla se llena de líquido del color de la página
   de destino, como una taza, y al llegar el nivel baja (estilos en css/animations.css).
   Se carga en el <head> para que la página nueva empiece ya cubierta y no se vea un parpadeo.
   ========================================================================== */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // El líquido es siempre café (marrón de la marca): ninguna cabecera es marrón, así que al
  // vaciarse siempre se nota el cambio. Solo estas páginas tienen transición.
  const COFFEE = '#543928';
  const PAGES = ['index.html', 'tienda.html', 'producto.html', 'cesta.html', 'collabs.html',
    'cuenta.html', 'para-llevar.html', 'about.html', 'legal.html', '404.html'];
  const COLORS = Object.fromEntries(PAGES.map(page => [page, COFFEE]));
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
      // En cuanto existe la página, el mismo líquido de la salida (con su ola y su espuma)
      // toma el relevo de la capa del <head> y se vacía con el rebote
      const liquid = document.createElement('div');
      liquid.className = 'curtain curtain--out';
      liquid.style.setProperty('--c', incoming);
      liquid.setAttribute('aria-hidden', 'true');
      document.body.append(liquid);
      root.classList.remove('curtain-in');
      setTimeout(() => liquid.remove(), 1000);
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
    curtain.style.setProperty('--c', COLORS[page]);
    document.body.append(curtain);

    let gone = false;
    const go = () => {
      if (gone) return;
      gone = true;
      try { sessionStorage.setItem('curtain', COLORS[page]); } catch (error) { /* sigue sin cortina */ }
      location.href = link.href;
    };
    curtain.addEventListener('animationend', event => { if (event.animationName === 'pour-up') go(); });
    setTimeout(go, 560);
  });

  /* Al volver con el botón "atrás" no debe quedar la cortina puesta */
  addEventListener('pageshow', event => {
    if (event.persisted) document.querySelectorAll('.curtain').forEach(curtain => curtain.remove());
  });
})();
