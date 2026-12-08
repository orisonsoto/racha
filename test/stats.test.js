'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');

const F = (ca) => 'FALLA: ' + ca;
const stats = () => {
  try { return require('../lib/stats'); } catch (e) { return assert.fail(F('CA1 CA2 CA3 CA4 CA5') + ' lib/stats.js no cargable: ' + e.code); }
};

function habito(creado, fechas, extra) {
  return { id: 'h', nombre: 'H', color: '#00ff00', creado, fechas, ...extra };
}

test('RACHA-STATS CA1: calendario90 devuelve 90 celdas de hoy-89 a hoy', () => {
  const cal = stats().calendario90(habito('2026-08-01', []), '2026-11-28');
  assert.equal(cal.length, 90, F('CA1'));
  assert.equal(cal[0].fecha, '2026-08-31', F('CA1'));
  assert.equal(cal[89].fecha, '2026-11-28', F('CA1'));
  for (let i = 1; i < 90; i++) assert.ok(cal[i].fecha > cal[i - 1].fecha, F('CA1') + ' orden');
});

test('RACHA-STATS CA2: estados marcado, vacio y antes', () => {
  const cal = stats().calendario90(habito('2026-11-20', ['2026-11-27']), '2026-11-28');
  const por = Object.fromEntries(cal.map((c) => [c.fecha, c.estado]));
  assert.equal(por['2026-11-27'], 'marcado', F('CA2'));
  assert.equal(por['2026-11-28'], 'vacio', F('CA2'));
  assert.equal(por['2026-11-19'], 'antes', F('CA2'));
});

test('RACHA-STATS CA2: borde habito creado hoy, duplicadas y fuera de ventana, sin mutar', () => {
  const h = Object.freeze(habito('2026-11-28', Object.freeze(['2026-11-28', '2026-11-28', '2020-01-01'])));
  const cal = stats().calendario90(h, '2026-11-28');
  assert.equal(cal.filter((c) => c.estado === 'antes').length, 89, F('CA2'));
  assert.equal(cal[89].estado, 'marcado', F('CA2'));
  assert.equal(cal.filter((c) => c.estado === 'marcado').length, 1, F('CA2'));
});

test('RACHA-STATS CA3: cumplimiento 50% con 14 de 28 dias', () => {
  const fechas = Array.from({ length: 14 }, (_, i) => '2026-11-' + String(i + 1).padStart(2, '0'));
  const m = stats().cumplimientoMensual(habito('2026-11-01', fechas), '2026-11-28');
  assert.equal(m.find((x) => x.mes === '2026-11').pct, 50, F('CA3'));
});

test('RACHA-STATS CA4: meses previos a la creacion son null y el actual usa 14 dias', () => {
  const fechas = ['2026-11-15', '2026-11-16', '2026-11-17', '2026-11-18', '2026-11-19', '2026-11-20', '2026-11-21'];
  const m = stats().cumplimientoMensual(habito('2026-11-15', fechas), '2026-11-28');
  for (const mes of ['2026-08', '2026-09', '2026-10']) {
    assert.equal(m.find((x) => x.mes === mes).pct, null, F('CA4') + ' ' + mes);
  }
  assert.equal(m.find((x) => x.mes === '2026-11').pct, 50, F('CA4') + ' 7 de 14');
});

test('RACHA-STATS CA5: pct redondeado y lista exacta de meses', () => {
  const m = stats().cumplimientoMensual(habito('2026-09-10', ['2026-09-10']), '2026-11-28');
  assert.deepEqual(m.map((x) => x.mes), ['2026-08', '2026-09', '2026-10', '2026-11'], F('CA5'));
  assert.deepEqual(m.map((x) => x.pct), [null, 5, 0, 0], F('CA5'));
});

test('RACHA-STATS CA5: estadisticas compone id, nombre, color, calendario, meses', () => {
  const r = stats().estadisticas([habito('2026-09-10', [])], '2026-11-28');
  assert.equal(r.length, 1, F('CA5'));
  assert.deepEqual(Object.keys(r[0]).sort(), ['calendario', 'color', 'id', 'meses', 'nombre'], F('CA5'));
  assert.deepEqual(stats().estadisticas([], '2026-11-28'), [], F('CA5'));
});
