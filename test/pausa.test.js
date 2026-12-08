'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const F = (ca) => 'FALLA: ' + ca;
const cargar = (m) => { try { return require(m); } catch (e) { return {}; } };
const { validarPausa, enPausa } = cargar('../lib/pausa');

const P = [{ desde: '2026-12-10', hasta: '2026-12-12' }];

test('RACHA-PAUSA CA10: enPausa dice si un dia cae dentro de una pausa', () => {
  for (const fn of [validarPausa, enPausa]) assert.equal(typeof fn, 'function', F('CA10') + ' falta implementar');
  assert.equal(enPausa(P, '2026-12-10'), true, F('CA10') + ' primer dia');
  assert.equal(enPausa(P, '2026-12-11'), true, F('CA10') + ' dia intermedio');
  assert.equal(enPausa(P, '2026-12-12'), true, F('CA10') + ' ultimo dia');
  assert.equal(enPausa(P, '2026-12-09'), false, F('CA10') + ' antes');
  assert.equal(enPausa(P, '2026-12-13'), false, F('CA10') + ' despues');
  assert.equal(enPausa([], '2026-12-11'), false, F('CA10') + ' sin pausas');
  assert.equal(enPausa(undefined, '2026-12-11'), false, F('CA10') + ' pausas ausentes');
});

test('RACHA-PAUSA CA11: validarPausa rechaza pausas no validas', () => {
  for (const fn of [validarPausa, enPausa]) assert.equal(typeof fn, 'function', F('CA11') + ' falta implementar');
  const hoy = '2026-12-08';
  assert.deepEqual(validarPausa({ desde: '2026-12-10', hasta: '2026-12-12' }, hoy), { ok: true }, F('CA11') + ' valida');
  assert.deepEqual(validarPausa({ desde: '2026-12-08', hasta: '2026-12-08' }, hoy), { ok: true }, F('CA11') + ' un dia desde hoy');
  assert.deepEqual(validarPausa({ desde: '2026-12-10', hasta: '2027-01-08' }, hoy), { ok: true }, F('CA11') + ' 30 dias justos');
  for (const [p, motivo] of [
    [{ desde: '2026-12-10', hasta: '2026-12-09' }, 'hasta antes de desde'],
    [{ desde: '2026-12-10', hasta: '2027-01-09' }, 'mas de 30 dias'],
    [{ desde: '2026-12-07', hasta: '2026-12-09' }, 'empieza antes de hoy'],
    [{ desde: '2026-02-30', hasta: '2026-03-02' }, 'fecha imposible'],
    [{ desde: 'manana', hasta: '2026-12-12' }, 'texto no fecha'],
    [{}, 'vacia'],
    [null, 'nula'],
  ]) {
    const r = validarPausa(p, hoy);
    assert.equal(r.ok, false, F('CA11') + ' ' + motivo);
    assert.equal(typeof r.error, 'string', F('CA11') + ' mensaje ' + motivo);
    assert.ok(r.error.length > 0, F('CA11') + ' mensaje no vacio ' + motivo);
  }
});
