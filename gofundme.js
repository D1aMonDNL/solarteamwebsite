// Toont de laatste GoFundMe-stand uit updates/gofundme.json in #gfm (contactpagina).
(() => {
  const box = document.getElementById('gfm');
  if (!box) return;
  const euro = n => n.toLocaleString('nl-NL', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  const datum = d => new Date(d + 'T12:00:00').toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' });
  fetch('updates/gofundme.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).then(g => {
    const s = g && Array.isArray(g.stand) ? g.stand.filter(x => x && x.datum && x.opgehaald >= 0).sort((a, b) => a.datum.localeCompare(b.datum)).pop() : null;
    if (!s || !(g.doel > 0)) return;
    const pct = Math.min(100, Math.round(100 * s.opgehaald / g.doel));
    box.querySelector('.gfm-tekst').textContent =
      euro(s.opgehaald) + ' van ' + euro(g.doel) + ' opgehaald (' + pct + '%), bijgewerkt op ' + datum(s.datum) + '.';
    const balk = box.querySelector('.progress');
    balk.firstElementChild.style.width = pct + '%';
    balk.setAttribute('aria-valuenow', pct);
    box.hidden = false;
  }).catch(() => {});
})();
