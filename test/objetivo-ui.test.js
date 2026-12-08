'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const PUB = path.join(__dirname, '..', 'public');
const F = (ca) => 'FALLA: ' + ca;
const app = () => fs.readFileSync(path.join(PUB, 'app.js'), 'utf8');
const css = () => fs.readFileSync(path.join(PUB, 'styles.css'), 'utf8');

test('RACHA-OBJETIVO CA9: la tarjeta tiene campo Objetivo y muestra N % de M dias', () => {
  const a = app();
  assert.ok(a.includes('objetivoPct'), F('CA9') + ' usa objetivoPct');
  assert.ok(a.includes('/objetivo'), F('CA9') + ' llama a la API');
  assert.ok(a.includes('Objetivo'), F('CA9') + ' etiqueta Objetivo');
  assert.ok(a.includes('% de'), F('CA9') + ' texto N % de M dias');
  assert.ok(css().includes('.objetivo'), F('CA9') + ' estilo .objetivo');
});
