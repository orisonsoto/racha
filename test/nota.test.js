'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const F = (ca) => 'FALLA: ' + ca;
const cargar = (m) => { try { return require(m); } catch (e) { return {}; } };
const { validarNota, limpiarNota } = cargar('../lib/nota');

test('RACHA-NOTA CA10: nota vacia, solo espacios o ausente queda en null', () => {
  for (const fn of [validarNota, limpiarNota]) assert.equal(typeof fn, 'function', F('CA10') + ' falta implementar');
  assert.equal(limpiarNota(undefined), null, F('CA10'));
  assert.equal(limpiarNota(null), null, F('CA10'));
  assert.equal(limpiarNota(''), null, F('CA10'));
  assert.equal(limpiarNota('   '), null, F('CA10'));
  assert.equal(limpiarNota('  Corri 5 km '), 'Corri 5 km', F('CA10') + ' recorta');
  assert.deepEqual(validarNota('   '), { ok: true, nota: null }, F('CA10'));
  assert.deepEqual(validarNota(undefined), { ok: true, nota: null }, F('CA10'));
});

test('RACHA-NOTA CA11: nota de mas de 140 caracteres o no texto es invalida', () => {
  for (const fn of [validarNota, limpiarNota]) assert.equal(typeof fn, 'function', F('CA11') + ' falta implementar');
  assert.deepEqual(validarNota('  Corrí 5 km '), { ok: true, nota: 'Corrí 5 km' }, F('CA11') + ' valida');
  assert.deepEqual(validarNota('x'.repeat(140)), { ok: true, nota: 'x'.repeat(140) }, F('CA11') + ' 140 justos');
  assert.deepEqual(validarNota('x'.repeat(141)), { ok: false, error: 'nota invalida' }, F('CA11') + ' 141');
  assert.deepEqual(validarNota(123), { ok: false, error: 'nota invalida' }, F('CA11') + ' numero');
  assert.deepEqual(validarNota({}), { ok: false, error: 'nota invalida' }, F('CA11') + ' objeto');
});
