// Toont de GoFundMe-voortgang uit updates/gofundme.json in #gfm; mijlpalen alleen als #gfm-mijlpalen op de pagina staat.
(() => {
  const box = document.getElementById('gfm');
  if (!box) return;
  const euro = n => n.toLocaleString('nl-NL', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  const datum = d => new Date(d + 'T12:00:00').toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' });
  fetch('updates/gofundme.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).then(g => {
    if (!g || !(g.doel > 0) || !(g.opgehaald >= 0)) return;
    const pct = Math.min(100, Math.round(100 * g.opgehaald / g.doel));
    box.querySelector('.gfm-tekst').textContent =
      euro(g.opgehaald) + ' van ' + euro(g.doel) + ' opgehaald (' + pct + '%)' + (g.bijgewerkt ? ', bijgewerkt op ' + datum(g.bijgewerkt) : '') + '.';
    const balk = box.querySelector('.progress');
    balk.firstElementChild.style.width = pct + '%';
    balk.setAttribute('aria-valuenow', pct);
    const lijst = document.getElementById('gfm-mijlpalen');
    if (lijst) for (const m of [25, 50, 75, 100]) {
      if (pct < m) break;
      const li = document.createElement('li');
      li.append(Object.assign(document.createElement('strong'), { textContent: m === 100 ? 'Doel bereikt' : m + '% van ons doel bereikt' }));
      lijst.prepend(li);
    }
    box.hidden = false;
  }).catch(() => {});
})();
