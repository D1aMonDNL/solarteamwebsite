// Feed van de pagina Updates: Instagram-posts (updates/instagram.json, automatisch gevuld)
// en GoFundMe-mijlpalen (afgeleid uit updates/gofundme.json), van nieuw naar oud.

// Eén feedbericht per stand waarin een nieuwe honderd of een procent-mijlpaal is gehaald.
function gfmItems(g) {
  const stand = (g && Array.isArray(g.stand) ? g.stand : [])
    .filter(s => s && s.datum && s.opgehaald >= 0)
    .sort((a, b) => a.datum.localeCompare(b.datum));
  const items = [];
  let hoogste = 0;
  for (const s of stand) {
    const honderd = Math.floor(s.opgehaald / 100) * 100;
    const mijlpaal = g.doel > 0 ? [100, 75, 50, 25].find(m => hoogste < g.doel * m / 100 && s.opgehaald >= g.doel * m / 100) : undefined;
    if (honderd > Math.floor(hoogste / 100) * 100 || mijlpaal) items.push({ type: 'gofundme', date: s.datum, bedrag: honderd, mijlpaal });
    hoogste = Math.max(hoogste, s.opgehaald);
  }
  return items;
}

if (typeof module !== 'undefined') module.exports = { gfmItems };

if (typeof document !== 'undefined') {
  const EN = document.documentElement.lang === 'en';
  const loc = EN ? 'en-GB' : 'nl-NL';
  const datum = d => new Date(d + 'T12:00:00').toLocaleDateString(loc, { day: 'numeric', month: 'long', year: 'numeric' });
  const euro = n => n.toLocaleString(loc, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  const laad = f => fetch(f, { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).catch(() => null);
  const el = (tag, props, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const TITEL = EN
    ? { 100: 'Our goal has been reached!', 75: 'Three quarters of our goal reached', 50: 'Halfway to our goal', 25: 'A quarter of our goal reached' }
    : { 100: 'Ons doel is bereikt!', 75: 'Driekwart van ons doel bereikt', 50: 'Halverwege ons doel', 25: 'Een kwart van ons doel bereikt' };
  const GFM = 'https://www.gofundme.com/f/solarteam-hydrovolt';

  Promise.all([laad('updates/instagram.json'), laad('updates/gofundme.json')]).then(([ig, g]) => {
    const items = [
      ...(Array.isArray(ig) ? ig.map(p => ({ type: 'instagram', ...p })) : []),
      ...(g ? gfmItems(g) : []),
    ].sort((a, b) => b.date.localeCompare(a.date));
    const feed = document.getElementById('feed');
    for (const it of items) {
      const meta = el('p', { className: 'feed-meta' }, el('time', { dateTime: it.date, textContent: datum(it.date) }), ' · ' + (it.type === 'instagram' ? 'Instagram' : 'GoFundMe'));
      const li = el('li', {}, meta);
      if (it.type === 'instagram') {
        li.append(
          el('a', { href: it.link, rel: 'noopener' }, el('img', { src: it.image, alt: it.caption ? it.caption.slice(0, 120) : 'Instagram post', loading: 'lazy' })),
          el('p', { className: 'feed-tekst', textContent: it.caption }),
          el('a', { href: it.link, rel: 'noopener', textContent: EN ? 'View on Instagram' : 'Bekijk op Instagram' }));
      } else {
        li.append(
          el('h3', { textContent: it.mijlpaal ? TITEL[it.mijlpaal] : euro(it.bedrag) + (EN ? ' raised' : ' opgehaald') }),
          el('p', { className: 'feed-tekst', textContent: EN
            ? 'Our team has now raised ' + euro(it.bedrag) + (g.doel > 0 ? ' of our ' + euro(g.doel) + ' goal' : '') + '. Thank you to everyone who supports us!'
            : 'Ons team heeft nu ' + euro(it.bedrag) + ' opgehaald' + (g.doel > 0 ? ' van het doel van ' + euro(g.doel) : '') + '. Dank aan iedereen die ons steunt!' }),
          el('a', { href: GFM, rel: 'noopener', textContent: EN ? 'Support us on GoFundMe' : 'Steun ons via GoFundMe' }));
      }
      feed.append(li);
    }
    document.getElementById('feed-leeg').hidden = items.length > 0;
  });
}
