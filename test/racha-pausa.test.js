'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const F = (ca) => 'FALLA: ' + ca;
const cargar = (m) => { try { return require(m); } catch (e) { return {}; } };
const { rachaConPausas } = cargar('../lib/racha-pausa');
const { calcularRacha } = cargar('../lib/racha');

const FECHAS = ['2026-12-08', '2026-12-09', '2026-12-13'];
const P = [{ desde: '2026-12-10', hasta: '2026-12-12' }];

test('RACHA-PAUSA CA9: los dias en pausa ni suman ni rompen la racha', () => {
  for (const fn of [rachaConPausas, calcularRacha]) assert.equal(typeof fn, 'function', F('CA9') + ' falta implementar');
  assert.deepEqual(rachaConPausas(FECHAS, P, '2026-12-13'), { actual: 3, mejor: 3 }, F('CA9') + ' ejemplo del diseno');
  assert.deepEqual(rachaConPausas(FECHAS, [], '2026-12-13'), { actual: 1, mejor: 2 }, F('CA9') + ' sin pausas');
  assert.equal(rachaConPausas(['2026-12-08', '2026-12-09'], P, '2026-12-11').actual, 2, F('CA9') + ' hoy en pausa sin marca');
  assert.equal(rachaConPausas(['2026-12-08', '2026-12-09'], P, '2026-12-13').actual, 2, F('CA9') + ' hoy sin marcar tras pausa');
  assert.equal(rachaConPausas(['2026-12-08', '2026-12-09'], P, '2026-12-14').actual, 0, F('CA9') + ' fallo tras la pausa rompe');
});

test('RACHA-PAUSA CA9: sin pausas da lo mismo que calcularRacha', () => {
  for (const fn of [rachaConPausas, calcularRacha]) assert.equal(typeof fn, 'function', F('CA9') + ' falta implementar');
  const casos = [
    [[], '2026-12-08'],
    [['2026-12-08'], '2026-12-08'],
    [['2026-12-06', '2026-12-07'], '2026-12-08'],
    [['2026-12-01', '2026-12-02', '2026-12-03', '2026-12-05'], '2026-12-08'],
  ];
  for (const [f, hoy] of casos) {
    assert.deepEqual(rachaConPausas(f, [], hoy), calcularRacha(f, hoy), F('CA9') + ' ' + JSON.stringify(f));
    assert.deepEqual(rachaConPausas(f, undefined, hoy), calcularRacha(f, hoy), F('CA9') + ' pausas ausentes');
  }
});
