'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const F = (ca) => 'FALLA: ' + ca;
const cargar = (m) => { try { return require(m); } catch (e) { return {}; } };
const { validarObjetivo, porcentajeObjetivo } = cargar('../lib/objetivo');

const dias = (n) => Array.from({ length: n }, (_, i) => '2026-11-' + String(i + 1).padStart(2, '0'));

test('RACHA-OBJETIVO CA9: 6 dias marcados con objetivo 10 da 60', () => {
  for (const fn of [validarObjetivo, porcentajeObjetivo]) assert.equal(typeof fn, 'function', F('CA9') + ' falta implementar');
  assert.equal(porcentajeObjetivo(dias(6), 10), 60, F('CA9'));
  assert.equal(porcentajeObjetivo(['2026-12-08', '2026-12-08'], 4), 25, F('CA9') + ' dias unicos');
  assert.equal(porcentajeObjetivo(dias(1), 3), 33, F('CA9') + ' redondeo');
  assert.equal(porcentajeObjetivo(dias(6), null), null, F('CA9') + ' sin objetivo');
});

test('RACHA-OBJETIVO CA10: el porcentaje nunca pasa de 100', () => {
  for (const fn of [validarObjetivo, porcentajeObjetivo]) assert.equal(typeof fn, 'function', F('CA10') + ' falta implementar');
  assert.equal(porcentajeObjetivo(dias(10), 10), 100, F('CA10') + ' igual');
  assert.equal(porcentajeObjetivo(dias(12), 10), 100, F('CA10') + ' mayor');
});

test('RACHA-OBJETIVO CA11: objetivo no entero o fuera de 1..365 es invalido', () => {
  for (const fn of [validarObjetivo, porcentajeObjetivo]) assert.equal(typeof fn, 'function', F('CA11') + ' falta implementar');
  for (const v of [1, 10, 365, null]) assert.equal(validarObjetivo(v), true, F('CA11') + ' valido ' + v);
  for (const v of [0, -1, 2.5, 366, '10', undefined, NaN]) assert.equal(validarObjetivo(v), false, F('CA11') + ' invalido ' + v);
});
