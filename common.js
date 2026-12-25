// Datos de config.js que comparten la portada y los términos.
(() => {
  const { appUrl, precioPro, personasGratis, legal, registro } = window.LANDING;
  const all = (sel, fn) => document.querySelectorAll(sel).forEach(fn);
  // Registro cerrado: los botones para crear cuenta llevan a dejar el correo
  if (registro === false) {
    all('[data-closed-only]', (n) => { n.hidden = false; });
    all('[data-app="/registro"]:not([data-keep])', (a) => {
      a.removeAttribute('aria-label');
      a.textContent = a.closest('table') ? 'Avísame' : 'Avísame cuando abran'; // en la tabla no cabe en celular
    });
    all('[data-signup-note]', (n) => { n.textContent = 'Todavía no abrimos cuentas nuevas. Déjanos tu correo y te avisamos.'; });
  }
  all('[data-app]', (a) => { a.href = appUrl + a.dataset.app; });
  all('[data-price]', (n) => { n.textContent = precioPro; });
  all('[data-limit]', (n) => { n.textContent = personasGratis; });
  all('[data-legal]', (n) => {
    const value = legal[n.dataset.legal].trim();
    if (value) { n.textContent = value; return; }
    n.textContent = `[falta: ${n.textContent}]`;
    n.className = 'missing';
    document.getElementById('missing').hidden = false;
  });

  // En pantallas anchas el contenido de los documentos legales va siempre abierto
  const toc = document.querySelector('.toc details');
  if (toc) {
    const wide = matchMedia('(min-width: 60rem)');
    const sync = () => { toc.open = wide.matches; };
    sync();
    wide.addEventListener('change', sync);
  }
})();
