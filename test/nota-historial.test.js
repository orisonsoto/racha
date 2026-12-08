'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const F = (ca) => 'FALLA: ' + ca;
const cargar = (m) => { try { return require(m); } catch (e) { return {}; } };
const { historialNotas } = cargar('../lib/nota-historial');

test('RACHA-NOTA CA13: historial con las 5 notas mas recientes, de nueva a vieja', () => {
  for (const fn of [historialNotas]) assert.equal(typeof fn, 'function', F('CA13') + ' falta implementar');
  assert.deepEqual(historialNotas({ '2026-12-01': 'a', '2026-12-08': 'b', '2026-12-05': 'c' }), [
    { fecha: '2026-12-08', nota: 'b' }, { fecha: '2026-12-05', nota: 'c' }, { fecha: '2026-12-01', nota: 'a' },
  ], F('CA13') + ' orden');
  const muchas = {};
  for (let d = 1; d <= 7; d++) muchas['2026-12-0' + d] = 'n' + d;
  const r = historialNotas(muchas);
  assert.equal(r.length, 5, F('CA13') + ' corta en 5');
  assert.equal(r[0].fecha, '2026-12-07', F('CA13') + ' la mas nueva primero');
  assert.equal(historialNotas(muchas, 2).length, 2, F('CA13') + ' n');
  assert.deepEqual(historialNotas({}), [], F('CA13') + ' vacio');
  assert.deepEqual(historialNotas(undefined), [], F('CA13') + ' ausente');
});
