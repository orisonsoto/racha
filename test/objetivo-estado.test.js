'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const F = (ca) => 'FALLA: ' + ca;
const cargar = (m) => { try { return require(m); } catch (e) { return {}; } };
const { fijarObjetivo } = cargar('../lib/objetivo-estado');

const base = () => [{ id: 'a', nombre: 'Leer', color: '#112233', creado: '2026-12-01', fechas: [], objetivo: 10 }];

test('RACHA-OBJETIVO CA12: fijarObjetivo fija, quita con null y no muta', () => {
  for (const fn of [fijarObjetivo]) assert.equal(typeof fn, 'function', F('CA12') + ' falta implementar');
  const h = base();
  const copia = JSON.stringify(h);
  assert.equal(fijarObjetivo(h, 'a', 20)[0].objetivo, 20, F('CA12') + ' fija');
  assert.equal(fijarObjetivo(h, 'a', null)[0].objetivo, null, F('CA12') + ' quita');
  assert.equal(JSON.stringify(h), copia, F('CA12') + ' sin mutar');
  assert.throws(() => fijarObjetivo(h, 'a', 0), /objetivo invalido/, F('CA12') + ' invalido');
  assert.throws(() => fijarObjetivo(h, 'x', 5), /no encontrado/, F('CA12') + ' id');
});
