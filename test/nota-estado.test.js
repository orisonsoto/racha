'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const F = (ca) => 'FALLA: ' + ca;
const cargar = (m) => { try { return require(m); } catch (e) { return {}; } };
const { fijarNota, quitarNota } = cargar('../lib/nota-estado');

const base = () => [{ id: 'a', nombre: 'Leer', color: '#112233', creado: '2026-12-01', fechas: ['2026-12-08'] }];

test('RACHA-NOTA CA9: fijarNota guarda la nota del dia sin mutar la entrada', () => {
  for (const fn of [fijarNota, quitarNota]) assert.equal(typeof fn, 'function', F('CA9') + ' falta implementar');
  const h = base();
  const copia = JSON.stringify(h);
  const r = fijarNota(h, 'a', '2026-12-08', 'Corrí 5 km');
  assert.deepEqual(r[0].notas, { '2026-12-08': 'Corrí 5 km' }, F('CA9'));
  assert.equal(JSON.stringify(h), copia, F('CA9') + ' sin mutar');
  assert.deepEqual(fijarNota(h, 'a', '2026-12-08', null), h, F('CA9') + ' null no cambia');
  assert.throws(() => fijarNota(h, 'x', '2026-12-08', 'a'), /no encontrado/, F('CA9') + ' id');
});

test('RACHA-NOTA CA12: quitarNota borra la nota de ese dia', () => {
  for (const fn of [fijarNota, quitarNota]) assert.equal(typeof fn, 'function', F('CA12') + ' falta implementar');
  const h = [{ ...base()[0], notas: { '2026-12-08': 'a', '2026-12-07': 'b' } }];
  const copia = JSON.stringify(h);
  const r = quitarNota(h, 'a', '2026-12-08');
  assert.deepEqual(r[0].notas, { '2026-12-07': 'b' }, F('CA12'));
  assert.equal(JSON.stringify(h), copia, F('CA12') + ' sin mutar');
  assert.deepEqual(quitarNota(base(), 'a', '2026-12-08')[0].notas || {}, {}, F('CA12') + ' sin notas');
  assert.throws(() => quitarNota(h, 'x', '2026-12-08'), /no encontrado/, F('CA12') + ' id');
});
