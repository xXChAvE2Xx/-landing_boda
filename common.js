// Datos de config.js que comparten la portada y los términos.
(() => {
  const { appUrl, precioPro, personasGratis, legal } = window.LANDING;
  const all = (sel, fn) => document.querySelectorAll(sel).forEach(fn);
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
