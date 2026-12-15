// Toont de laatste GoFundMe-stand uit updates/gofundme.json in #gfm (contactpagina).
(() => {
  const box = document.getElementById('gfm');
  if (!box) return;
  const EN = document.documentElement.lang === 'en';
  const loc = EN ? 'en-GB' : 'nl-NL';
  const euro = n => n.toLocaleString(loc, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  const datum = d => new Date(d + 'T12:00:00').toLocaleDateString(loc, { day: 'numeric', month: 'long', year: 'numeric' });
  fetch('updates/gofundme.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).then(g => {
    const s = g && Array.isArray(g.stand) ? g.stand.filter(x => x && x.datum && x.opgehaald >= 0).sort((a, b) => a.datum.localeCompare(b.datum)).pop() : null;
    if (!s || !(g.doel > 0)) return;
    const pct = Math.min(100, Math.round(100 * s.opgehaald / g.doel));
    box.querySelector('.gfm-tekst').textContent =
      EN ? euro(s.opgehaald) + ' of ' + euro(g.doel) + ' raised (' + pct + '%), updated ' + datum(s.datum) + '.'
         : euro(s.opgehaald) + ' van ' + euro(g.doel) + ' opgehaald (' + pct + '%), bijgewerkt op ' + datum(s.datum) + '.';
    const balk = box.querySelector('.progress');
    balk.firstElementChild.style.width = pct + '%';
    balk.setAttribute('aria-valuenow', pct);
    box.hidden = false;
  }).catch(() => {});
})();
