'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const F = (ca) => 'FALLA: ' + ca;
const cargar = (m) => { try { return require(m); } catch (e) { return {}; } };
const { pausar, reanudar } = cargar('../lib/pausa-estado');

const base = () => [{ id: 'a', nombre: 'Leer', color: '#112233', creado: '2026-12-01', fechas: [] }];

test('RACHA-PAUSA CA12: pausar anade la pausa sin mutar la entrada', () => {
  for (const fn of [pausar, reanudar]) assert.equal(typeof fn, 'function', F('CA12') + ' falta implementar');
  const h = base();
  const copia = JSON.stringify(h);
  const r = pausar(h, 'a', { desde: '2026-12-10', hasta: '2026-12-12' }, '2026-12-08');
  assert.deepEqual(r[0].pausas, [{ desde: '2026-12-10', hasta: '2026-12-12' }], F('CA12'));
  assert.equal(JSON.stringify(h), copia, F('CA12') + ' sin mutar');
  assert.throws(() => pausar(h, 'x', { desde: '2026-12-10', hasta: '2026-12-12' }, '2026-12-08'), /no encontrado/, F('CA12') + ' id');
  assert.throws(() => pausar(h, 'a', { desde: '2026-12-10', hasta: '2026-12-09' }, '2026-12-08'), F('CA12') + ' invalida');
});

test('RACHA-PAUSA CA12: reanudar recorta la vigente y quita las futuras', () => {
  for (const fn of [pausar, reanudar]) assert.equal(typeof fn, 'function', F('CA12') + ' falta implementar');
  const h = [{ ...base()[0], pausas: [
    { desde: '2026-12-05', hasta: '2026-12-20' },
    { desde: '2026-12-25', hasta: '2026-12-27' },
    { desde: '2026-11-01', hasta: '2026-11-03' },
  ] }];
  const copia = JSON.stringify(h);
  const r = reanudar(h, 'a', '2026-12-08');
  assert.deepEqual(r[0].pausas, [
    { desde: '2026-12-05', hasta: '2026-12-07' },
    { desde: '2026-11-01', hasta: '2026-11-03' },
  ], F('CA12'));
  assert.equal(JSON.stringify(h), copia, F('CA12') + ' sin mutar');
  const h2 = [{ ...base()[0], pausas: [{ desde: '2026-12-08', hasta: '2026-12-10' }] }];
  assert.deepEqual(reanudar(h2, 'a', '2026-12-08')[0].pausas, [], F('CA12') + ' empezaba hoy');
  assert.throws(() => reanudar(h, 'x', '2026-12-08'), /no encontrado/, F('CA12') + ' id');
});
