// Speelse beweging: dingen verschijnen als ze in beeld komen, kaarten kantelen mee met de muis.
// Uit bij 'minder beweging'. Niet uitgesteld geladen, zodat .js-reveal er is voordat de pagina getekend wordt.
(() => {
  if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('js-reveal');
  const kaarten = '.tiles li, .sponsors > *, .team li, .feed li, .fotos li';

  document.addEventListener('DOMContentLoaded', () => {
    const io = new IntersectionObserver((items) => {
      for (const it of items) if (it.isIntersecting) { it.target.classList.add('in'); io.unobserve(it.target); }
    }, { rootMargin: '0px 0px -8% 0px' });
    const doelen = document.querySelectorAll(`h1, h2, section > h3, section > p, section > .buttons, section > .points, section > .formula, section > .timeline, ${kaarten}`);
    for (const el of doelen) {
      el.classList.add('reveal');
      // kaarten naast elkaar komen kort na elkaar binnen
      if (el.matches(kaarten)) el.style.setProperty('--vertraging', `${[...el.parentNode.children].indexOf(el) * 0.12}s`);
      io.observe(el);
    }
    // stappen van de tijdlijn kort na elkaar
    document.querySelectorAll('.timeline li').forEach((li, i) => li.style.setProperty('--vertraging', `${0.15 + i * 0.14}s`));
  });

  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  let huidig = null;
  const loslaten = () => { if (huidig) { huidig.style.removeProperty('--rx'); huidig.style.removeProperty('--ry'); huidig = null; } };
  document.addEventListener('pointermove', (e) => {
    const k = e.target.closest?.(kaarten);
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
