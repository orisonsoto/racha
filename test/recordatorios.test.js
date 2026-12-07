'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');

let lib = {};
try { lib = require('../lib/recordatorios'); } catch (e) { lib = {}; }
const nada = () => { throw new Error('modulo lib/recordatorios ausente'); };
const { validarHora = nada, fijarHora = nada, pendientes = nada } = lib;

const F = (ca) => 'FALLA: ' + ca;
const base = () => [
  { id: 'a', nombre: 'A', fechas: [], hora: '08:00' },
  { id: 'b', nombre: 'B', fechas: ['2026-11-28'], hora: '08:00' },
  { id: 'c', nombre: 'C', fechas: [], hora: '09:00' },
  { id: 'd', nombre: 'D', fechas: [] },
];

test('RACHA-RECORD CA1: validarHora acepta HH:MM y null', () => {
  for (const v of ['07:30', '23:59', '00:00', null]) assert.equal(validarHora(v), true, F('CA1'));
  for (const v of ['7:30', '24:00', '12:60', 'abc', 730]) assert.equal(validarHora(v), false, F('CA1'));
});

test('RACHA-RECORD CA2: fijarHora devuelve copia sin mutar', () => {
  const orig = [{ id: 'a', nombre: 'A', fechas: [] }];
  const r = fijarHora(orig, 'a', '08:00');
  assert.equal(r[0].hora, '08:00', F('CA2'));
  assert.equal(orig[0].hora, undefined, F('CA2'));
  assert.notEqual(r, orig, F('CA2'));
});

test('RACHA-RECORD CA3: fijarHora valida hora e id', () => {
  const orig = [{ id: 'a', nombre: 'A', fechas: [] }];
  assert.throws(() => fijarHora(orig, 'a', '25:00'), /hora invalida/, F('CA3'));
  assert.throws(() => fijarHora(orig, 'zz', '08:00'), /no encontrado/, F('CA3'));
});

test('RACHA-RECORD CA4: pendientes devuelve solo los vencidos sin marcar', () => {
  assert.deepEqual(pendientes(base(), '2026-11-28', '08:15', []), ['a'], F('CA4'));
});

test('RACHA-RECORD CA5: pendientes no repite ya avisados', () => {
  assert.deepEqual(pendientes(base(), '2026-11-28', '10:00', []), ['a', 'c'], F('CA5'));
  assert.deepEqual(pendientes(base(), '2026-11-28', '10:00', ['a']), ['c'], F('CA5'));
});
