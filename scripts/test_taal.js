// Controle van taalDoel in taal.js. Draaien: node scripts/test_taal.js
const assert = require('assert');
const { taalDoel } = require('../taal.js');
assert.strictEqual(taalDoel('/', false, 'en'), '/index-en.html');
assert.strictEqual(taalDoel('/team.html', false, 'en'), '/team-en.html');
assert.strictEqual(taalDoel('/team-en.html', true, 'nl'), '/team.html');
assert.strictEqual(taalDoel('/team', false, 'en'), '/team-en');          // GitHub Pages zonder .html
assert.strictEqual(taalDoel('/team-en', true, 'nl'), '/team');
assert.strictEqual(taalDoel('/team.html', false, 'nl'), null);           // al de goede taal
assert.strictEqual(taalDoel('/team-en.html', true, 'en'), null);
assert.strictEqual(taalDoel('/index-en.html', false, 'nl'), null);       // lang en pad tegenstrijdig: niets doen, geen lus
assert.strictEqual(taalDoel('/home/x/updates.html', false, 'en'), '/home/x/updates-en.html'); // lokaal bestand
console.log('ok');
