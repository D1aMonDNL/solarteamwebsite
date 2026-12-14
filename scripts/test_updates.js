// Controle van gfmItems in updates.js. Draaien: node scripts/test_updates.js
const assert = require('assert');
const { gfmItems } = require('../updates.js');

// eerste stand: 417 van 1800 -> €400 en de 25%-mijlpaal (450) nog niet
assert.deepStrictEqual(gfmItems({ doel: 1800, stand: [{ datum: '2026-12-15', opgehaald: 417 }] }),
  [{ type: 'gofundme', date: '2026-12-15', bedrag: 400, mijlpaal: undefined }]);

const g = { doel: 1800, stand: [
  { datum: '2026-12-20', opgehaald: 460 },   // 25% (450) gehaald, geen nieuwe honderd
  { datum: '2026-12-15', opgehaald: 417 },   // volgorde in het bestand maakt niet uit
  { datum: '2026-12-22', opgehaald: 480 },   // niets nieuws -> geen bericht
  { datum: '2026-12-30', opgehaald: 950 },   // €900 en 50% (900)
  { datum: '2027-01-05', opgehaald: 940 },   // terugbetaling: geen dubbel bericht
  { datum: '2027-02-01', opgehaald: 1800 },  // doel bereikt (75% en 100% tegelijk -> hoogste)
] };
assert.deepStrictEqual(gfmItems(g).map(i => [i.date, i.bedrag, i.mijlpaal]), [
  ['2026-12-15', 400, undefined],
  ['2026-12-20', 400, 25],
  ['2026-12-30', 900, 50],
  ['2027-02-01', 1800, 100],
]);
assert.deepStrictEqual(gfmItems({ doel: null, stand: [{ datum: '2026-12-15', opgehaald: 99 }] }), []);  // onder de €100, geen doel
assert.deepStrictEqual(gfmItems({ doel: 1800, stand: [{ datum: '2026-12-15', opgehaald: 100 }] })[0].bedrag, 100);  // precies op de grens
assert.deepStrictEqual(gfmItems(null), []);
console.log('ok');
