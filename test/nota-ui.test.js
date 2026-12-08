'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const PUB = path.join(__dirname, '..', 'public');
const F = (ca) => 'FALLA: ' + ca;
const app = () => fs.readFileSync(path.join(PUB, 'app.js'), 'utf8');
const css = () => fs.readFileSync(path.join(PUB, 'styles.css'), 'utf8');

test('RACHA-NOTA CA13: la tarjeta tiene campo de nota e historial pintado con textContent', () => {
  const a = app();
  assert.ok(a.includes('historial'), F('CA13') + ' usa historial');
  assert.ok(a.includes('Historial'), F('CA13') + ' titulo Historial');
  assert.ok(a.includes('nota'), F('CA13') + ' envia nota');
  assert.ok(a.includes('maxlength') || a.includes('maxLength'), F('CA13') + ' limite en el campo');
  assert.ok(a.includes('textContent'), F('CA13') + ' textContent');
  assert.ok(css().includes('.historial'), F('CA13') + ' estilo .historial');
});
