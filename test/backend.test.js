'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { marcarHoy, desmarcar, alternarHoy } = require('../lib/marcar');
const { calcularRacha } = require('../lib/racha');
const { progresoSemana } = require('../lib/semana');

const base = () => [
  { id: 'a', nombre: 'Leer', color: '#ff0000', creado: '2026-11-01', fechas: ['2026-11-26'] },
  { id: 'b', nombre: 'Correr', color: '#00ff00', creado: '2026-11-01', fechas: [] },
];

test('marcarHoy anade la fecha sin mutar ni duplicar', () => {
  const orig = base();
  const r = marcarHoy(orig, 'a', '2026-11-28');
  assert.deepEqual(r[0].fechas, ['2026-11-26', '2026-11-28']);
  assert.deepEqual(orig[0].fechas, ['2026-11-26']);
  assert.deepEqual(marcarHoy(r, 'a', '2026-11-28')[0].fechas, ['2026-11-26', '2026-11-28']);
  assert.deepEqual(r[1], orig[1]);
});

test('desmarcar quita la fecha y alternarHoy alterna', () => {
  const m = marcarHoy(base(), 'b', '2026-11-28');
  assert.deepEqual(desmarcar(m, 'b', '2026-11-28')[1].fechas, []);
  assert.deepEqual(alternarHoy(m, 'b', '2026-11-28')[1].fechas, []);
  assert.deepEqual(alternarHoy(base(), 'b', '2026-11-28')[1].fechas, ['2026-11-28']);
});

test('id inexistente lanza no encontrado', () => {
  assert.throws(() => marcarHoy(base(), 'x', '2026-11-28'), /no encontrado/);
  assert.throws(() => desmarcar(base(), 'x', '2026-11-28'), /no encontrado/);
});

test('calcularRacha: vacio', () => {
  assert.deepEqual(calcularRacha([], '2026-11-28'), { actual: 0, mejor: 0 });
});

test('calcularRacha: racha actual hasta hoy y mejor historica', () => {
  const f = ['2026-11-01', '2026-11-02', '2026-11-03', '2026-11-04', '2026-11-27', '2026-11-28'];
  assert.deepEqual(calcularRacha(f, '2026-11-28'), { actual: 2, mejor: 4 });
});

test('calcularRacha: cuenta hasta ayer si hoy no esta marcado; 0 si se rompio', () => {
  assert.equal(calcularRacha(['2026-11-26', '2026-11-27'], '2026-11-28').actual, 2);
  assert.equal(calcularRacha(['2026-11-25', '2026-11-26'], '2026-11-28').actual, 0);
});

test('calcularRacha: desordenado, duplicados y cruce de mes', () => {
  const f = ['2026-12-01', '2026-11-30', '2026-11-30', '2026-11-29'];
  assert.deepEqual(calcularRacha(f, '2026-12-01'), { actual: 3, mejor: 3 });
});

test('progresoSemana: 7 booleanos, ultimo = hoy', () => {
  const s = progresoSemana(['2026-11-22', '2026-11-25', '2026-11-28', '2026-11-10'], '2026-11-28');
  assert.deepEqual(s, [true, false, false, true, false, false, true]);
});

test('progresoSemana: cruce de mes', () => {
  const s = progresoSemana(['2026-11-30'], '2026-12-02');
  assert.deepEqual(s, [false, false, false, false, true, false, false]);
});
