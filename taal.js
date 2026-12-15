// Kiest bij een bezoek de taal van het systeem (Nederlands -> NL, anders EN), tenzij de bezoeker
// eerder zelf op NL/EN klikte; die keuze wordt onthouden. Zoekmachines worden niet doorgestuurd.
function taalDoel(pad, isEn, wil) {
  const p = pad.endsWith('/') ? pad + 'index.html' : pad;
  const doel = wil === 'en' ? p.replace(/(-en)?(\.html)?$/, '-en$2') : p.replace(/-en(\.html)?$/, '$1');
  return (wil === 'en') === isEn || doel === p ? null : doel;
}

if (typeof module !== 'undefined') module.exports = { taalDoel };

if (typeof document !== 'undefined') {
  let keuze = null;
  try { keuze = localStorage.getItem('taal'); } catch (e) {}
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a.lang');
    if (a) try { localStorage.setItem('taal', a.hreflang); } catch (err) {}
  });
  if (!/bot|crawl|spider|slurp/i.test(navigator.userAgent)) {
    const systeem = (navigator.languages && navigator.languages[0]) || navigator.language || '';
    const wil = keuze === 'nl' || keuze === 'en' ? keuze : (/^nl\b/i.test(systeem) ? 'nl' : 'en');
    const doel = taalDoel(location.pathname, document.documentElement.lang === 'en', wil);
    if (doel) location.replace(doel + location.search + location.hash);
  }
}
