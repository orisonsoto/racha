'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const DATA = path.join(__dirname, '..', 'data', 'habitos.json');
const F = (ca) => 'FALLA: ' + ca;
let srv, port, respaldo;

function pedir(metodo, ruta, cuerpo) {
  return new Promise((resolve, reject) => {
    const req = http.request({ host: '127.0.0.1', port, path: ruta, method: metodo,
      headers: { 'Content-Type': 'application/json' } }, (res) => {
      let t = ''; res.on('data', (c) => { t += c; });
      res.on('end', () => { let j = null; try { j = JSON.parse(t); } catch (e) { j = null; } resolve({ status: res.statusCode, json: j }); });
    });
    req.on('error', reject);
    if (cuerpo !== undefined) req.write(typeof cuerpo === 'string' ? cuerpo : JSON.stringify(cuerpo));
    req.end();
  });
}

test.before(async () => {
  fs.mkdirSync(path.dirname(DATA), { recursive: true });
  respaldo = fs.existsSync(DATA) ? fs.readFileSync(DATA) : null;
  fs.writeFileSync(DATA, JSON.stringify([{ id: 'a', nombre: 'A', color: '#ff0000', creado: '2026-11-01', fechas: [] }]));
  srv = require('../server').server;
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  port = srv.address().port;
});

test.after(async () => {
  await new Promise((r) => srv.close(r));
  if (respaldo === null) fs.rmSync(DATA, { force: true }); else fs.writeFileSync(DATA, respaldo);
});

test('RACHA-RECORD CA6: cuerpo JSON null o no objeto responde 400 y no 500', async () => {
  for (const cuerpo of ['null', '42', '"x"', '[]']) {
    const r = await pedir('PUT', '/api/habitos/a/hora', cuerpo);
    assert.equal(r.status, 400, F('CA6') + ' cuerpo=' + cuerpo);
    assert.ok(r.json && r.json.error, F('CA6'));
  }
});

test('RACHA-RECORD CA6: PUT /api/habitos/:id/hora', async () => {
  const ok = await pedir('PUT', '/api/habitos/a/hora', { hora: '08:00' });
  assert.equal(ok.status, 200, F('CA6'));
  assert.equal(ok.json && ok.json.hora, '08:00', F('CA6'));
  const guardado = JSON.parse(fs.readFileSync(DATA, 'utf8'));
  assert.equal(guardado[0].hora, '08:00', F('CA6'));
  const mala = await pedir('PUT', '/api/habitos/a/hora', { hora: '8h' });
  assert.equal(mala.status, 400, F('CA6'));
  assert.ok(mala.json && mala.json.error, F('CA6'));
  const nf = await pedir('PUT', '/api/habitos/zz/hora', { hora: '08:00' });
  assert.equal(nf.status, 404, F('CA6'));
  assert.ok(nf.json && nf.json.error, F('CA6'));
  const quita = await pedir('PUT', '/api/habitos/a/hora', { hora: null });
  assert.equal(quita.status, 200, F('CA6'));
  assert.equal(quita.json && quita.json.hora, null, F('CA6'));
});
