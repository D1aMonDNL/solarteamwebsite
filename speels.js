// Speelse beweging: dingen verschijnen als ze in beeld komen, kaarten kantelen mee met de muis.
// Uit bij 'minder beweging'. Niet uitgesteld geladen, zodat .js-reveal er is voordat de pagina getekend wordt.
(() => {
  if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('js-reveal');
  const kaarten = '.tiles li, .sponsors > *, .team li, .feed li, .fotos li';

  document.addEventListener('DOMContentLoaded', () => {
    const io = new IntersectionObserver((items) => {
      for (const it of items) if (it.isIntersecting) { it.target.classList.add('in'); io.unobserve(it.target); }
    }, { rootMargin: '0px 0px 15% 0px' });  // al iets vóór het in beeld komt, zodat niets op zich laat wachten
    const doelen = document.querySelectorAll(`h1, h2, section > h3, section > p, section > .buttons, section > .points, section > .formula, ${kaarten}`);
    for (const el of doelen) {
      el.classList.add('reveal');
      // kaarten naast elkaar komen kort na elkaar binnen
      if (el.matches(kaarten)) el.style.setProperty('--vertraging', `${[...el.parentNode.children].indexOf(el) * 0.07}s`);
      io.observe(el);
    }
    // tijdlijn: hoe verder je scrolt, hoe meer stappen; de lijn loopt tot net voor de volgende stap
    const lijnen = [...document.querySelectorAll('.timeline')];
    const tijdlijn = () => {
      for (const ol of lijnen) {
        const r = ol.getBoundingClientRect();
        if (r.bottom < -innerHeight || r.top > 2 * innerHeight) continue;  // ver buiten beeld: niets te doen
        const stappen = [...ol.children];
        const van = innerHeight * 0.85, tot = innerHeight * 0.3;
        const p = Math.min(1, Math.max(0, (van - r.top) / (van - tot)));
        const n = Math.round(p * stappen.length);
        if (ol.dataset.n === String(n)) continue;  // zelfde stap als vorige keer
        ol.dataset.n = n;
        stappen.forEach((li, i) => li.classList.toggle('aan', i < n));
        const liggend = getComputedStyle(ol).display === 'grid';
        if (n >= stappen.length) ol.style.clipPath = liggend ? 'inset(-2rem -5% -2rem -5%)' : 'inset(0 -3rem 0 -3rem)';
        else if (liggend) ol.style.clipPath = `inset(-2rem ${ol.clientWidth - stappen[n].offsetLeft + 12}px -2rem -5%)`;
        else ol.style.clipPath = `inset(0 -3rem ${ol.clientHeight - stappen[n].offsetTop + 4}px -3rem)`;
      }
    };
    let gepland = false;
    const plan = () => { if (!gepland) { gepland = true; requestAnimationFrame(() => { gepland = false; tijdlijn(); }); } };
    addEventListener('scroll', plan, { passive: true });
    addEventListener('resize', () => { lijnen.forEach((ol) => delete ol.dataset.n); plan(); });
    tijdlijn();
  });

  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  let huidig = null;
  const loslaten = () => { if (huidig) { huidig.style.removeProperty('--rx'); huidig.style.removeProperty('--ry'); huidig = null; } };
  document.addEventListener('pointermove', (e) => {
    // een geopend teamlid (persoonlijke tekst) kantelt niet: rustig lezen
    const kaart = e.target.closest?.(kaarten);
    const k = kaart && !kaart.matches(':target') && !kaart.querySelector('details[open]') ? kaart : null;
    if (k !== huidig) loslaten();
    if (!k) return;
    huidig = k;
    const r = k.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    k.style.setProperty('--ry', `${(x * 10).toFixed(2)}deg`);
    k.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`);
  });
  document.addEventListener('pointerleave', loslaten);
})();
