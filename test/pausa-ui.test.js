'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const PUB = path.join(__dirname, '..', 'public');
const F = (ca) => 'FALLA: ' + ca;
const app = () => fs.readFileSync(path.join(PUB, 'app.js'), 'utf8');
const css = () => fs.readFileSync(path.join(PUB, 'styles.css'), 'utf8');

test('RACHA-PAUSA CA10: la tarjeta ofrece Pausar/Reanudar y muestra la etiqueta En pausa', () => {
  const a = app();
  assert.ok(a.includes('enPausa'), F('CA10') + ' usa enPausa');
  assert.ok(a.includes('En pausa'), F('CA10') + ' etiqueta');
  assert.ok(a.includes('Pausar'), F('CA10') + ' boton Pausar');
  assert.ok(a.includes('Reanudar'), F('CA10') + ' boton Reanudar');
  assert.ok(a.includes('/pausa'), F('CA10') + ' llama a la API');
  assert.ok(a.includes('en-pausa'), F('CA10') + ' clase en-pausa');
  assert.ok(css().includes('.en-pausa'), F('CA10') + ' estilo .en-pausa');
});
