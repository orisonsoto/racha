'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const PUB = path.join(__dirname, '..', 'public');
const F = (ca) => 'FALLA: ' + ca;

test('RACHA-STATS CA7: enlace Estadisticas en index y pagina /stats.html con su script', () => {
  const idx = fs.readFileSync(path.join(PUB, 'index.html'), 'utf8');
  assert.ok(idx.includes('<a href="/stats.html">Estadisticas</a>'), F('CA7') + ' enlace');
  const pag = path.join(PUB, 'stats.html');
  assert.ok(fs.existsSync(pag), F('CA7') + ' stats.html');
  assert.ok(fs.readFileSync(pag, 'utf8').includes('stats.js'), F('CA7') + ' carga stats.js');
  assert.ok(fs.existsSync(path.join(PUB, 'stats.js')), F('CA7') + ' stats.js');
});
