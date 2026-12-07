'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { validarImport, fusionarPorId, LIMITE_BYTES } = require('../lib/transfer');

const h = (id, extra = {}) => ({ id, nombre: 'H' + id, color: '#aabbcc', creado: '2026-11-01', fechas: [], ...extra });

test('LIMITE_BYTES es 1 MB', () => {
  assert.equal(LIMITE_BYTES, 1024 * 1024);
});

test('validarImport acepta {version:1,habitos:[...]} y devuelve los habitos', () => {
  assert.deepEqual(validarImport({ version: 1, habitos: [h('a')] }), [h('a')]);
});

test('validarImport rechaza version, forma y campos invalidos', () => {
  assert.throws(() => validarImport(null), /formato/);
  assert.throws(() => validarImport({ version: 2, habitos: [] }), /version/);
  assert.throws(() => validarImport({ version: 1 }), /habitos/);
  assert.throws(() => validarImport({ version: 1, habitos: [{ ...h('a'), id: '' }] }), /habito/);
  assert.throws(() => validarImport({ version: 1, habitos: [{ ...h('a'), color: 'red' }] }), /habito/);
  assert.throws(() => validarImport({ version: 1, habitos: [{ ...h('a'), fechas: ['ayer'] }] }), /habito/);
  assert.throws(() => validarImport({ version: 1, habitos: [h('a'), h('a')] }), /duplicad/);
  for (const malo of [null, 7, 'x', [h('a')]]) {
    assert.throws(() => validarImport({ version: 1, habitos: [malo] }), /habito invalido en posicion 0/);
  }
});

test('fusionarPorId reemplaza por id, anade nuevos y no muta', () => {
  const act = [h('a'), h('b')];
  const imp = [h('b', { nombre: 'Nuevo' }), h('c')];
  const r = fusionarPorId(act, imp);
  assert.deepEqual(r.map(x => x.id), ['a', 'b', 'c']);
  assert.equal(r[1].nombre, 'Nuevo');
  assert.equal(act[1].nombre, 'Hb');
});

test('rutas: GET export descarga y POST import fusiona; 413 y 400', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'racha-'));
  process.env.RACHA_DATA = path.join(dir, 'habitos.json');
  fs.writeFileSync(process.env.RACHA_DATA, JSON.stringify([h('a')]));
  delete require.cache[require.resolve('../server')];
  const { server } = require('../server');
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}/api`;
  try {
    const ex = await fetch(base + '/export');
    assert.equal(ex.status, 200);
    assert.match(ex.headers.get('content-disposition'), /racha-export\.json/);
    assert.deepEqual(await ex.json(), require('../lib/exportar').exportar([h('a')]));

    const ok = await fetch(base + '/import', { method: 'POST', body: JSON.stringify({ version: 1, habitos: [h('b')] }) });
    assert.equal(ok.status, 200);
    assert.deepEqual((await ok.json()).total, 2);

    const malo = await fetch(base + '/import', { method: 'POST', body: '{"version":9}' });
    assert.equal(malo.status, 400);

    const grande = await fetch(base + '/import', { method: 'POST', body: 'x'.repeat(LIMITE_BYTES + 1) });
    assert.equal(grande.status, 413);
  } finally {
    server.close();
  }
});
