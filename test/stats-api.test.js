'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const DATA = path.join(__dirname, '..', 'data', 'habitos.json');
const F = (ca) => 'FALLA: ' + ca;

function pedir(port, ruta) {
  return new Promise((resolve, reject) => {
    http.get({ host: '127.0.0.1', port, path: ruta }, (res) => {
      let t = ''; res.on('data', (c) => { t += c; });
      res.on('end', () => {
        let j = null; try { j = JSON.parse(t); } catch (e) { j = null; }
        resolve({ status: res.statusCode, type: res.headers['content-type'], json: j, text: t });
      });
    }).on('error', reject);
  });
}

test('RACHA-STATS CA6: GET /api/stats devuelve 200 con un objeto por habito y no modifica datos', async () => {
  fs.mkdirSync(path.dirname(DATA), { recursive: true });
  const respaldo = fs.existsSync(DATA) ? fs.readFileSync(DATA) : null;
  const inicial = JSON.stringify([
    { id: 'a', nombre: 'A', color: '#ff0000', creado: '2026-11-01', fechas: ['2026-11-02'] },
    { id: 'b', nombre: 'B', color: '#0000ff', creado: '2026-10-01', fechas: [] }
  ]);
  fs.writeFileSync(DATA, inicial);
  const srv = require('../server').server;
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  try {
    const r = await pedir(srv.address().port, '/api/stats');
    assert.equal(r.status, 200, F('CA6'));
    assert.match(r.type || '', /application\/json/, F('CA6'));
    assert.ok(Array.isArray(r.json) && r.json.length === 2, F('CA6'));
    for (const o of r.json) {
      assert.deepEqual(Object.keys(o).sort(), ['calendario', 'color', 'id', 'meses', 'nombre'], F('CA6'));
      assert.equal(o.calendario.length, 90, F('CA6'));
    }
    assert.equal(fs.readFileSync(DATA, 'utf8'), inicial, F('CA6') + ' datos intactos');
  } finally {
    await new Promise((r) => srv.close(r));
    if (respaldo === null) fs.rmSync(DATA, { force: true }); else fs.writeFileSync(DATA, respaldo);
  }
});
