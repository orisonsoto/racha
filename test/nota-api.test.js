'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const DATA = path.join(__dirname, '..', 'data', 'habitos.json');
const F = (ca) => 'FALLA: ' + ca;

function fecha(d) {
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function masDias(n) { const d = new Date(); d.setDate(d.getDate() + n); return fecha(d); }

function pedir(port, metodo, ruta, cuerpo) {
  return new Promise((resolve, reject) => {
    const datos = cuerpo === undefined ? '' : JSON.stringify(cuerpo);
    const req = http.request({ host: '127.0.0.1', port, path: ruta, method: metodo,
      headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(datos) } }, (res) => {
      let t = ''; res.on('data', (c) => { t += c; });
      res.on('end', () => { let j = null; try { j = JSON.parse(t); } catch (e) { j = null; } resolve({ status: res.statusCode, json: j }); });
    });
    req.on('error', reject);
    req.end(datos);
  });
}

async function conServidor(inicial, fn) {
  fs.mkdirSync(path.dirname(DATA), { recursive: true });
  const respaldo = fs.existsSync(DATA) ? fs.readFileSync(DATA) : null;
  fs.writeFileSync(DATA, JSON.stringify(inicial));
  const srv = require('../server').server;
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  try { await fn(srv.address().port); } finally {
    await new Promise((r) => srv.close(r));
    if (respaldo === null) fs.rmSync(DATA, { force: true }); else fs.writeFileSync(DATA, respaldo);
  }
}
const leer = () => fs.readFileSync(DATA, 'utf8');

test('RACHA-NOTA CA1: marcar con nota la guarda y desmarcar la borra', async () => {
  const inicial = [{ id: 'a', nombre: 'Leer', color: '#112233', creado: '2026-01-01', fechas: [] }];
  await conServidor(inicial, async (port) => {
    let r = await pedir(port, 'POST', '/api/habitos/a/hoy', { nota: 'Corrí 5 km' });
    assert.equal(r.status, 200, F('CA1'));
    assert.equal(r.json.hechoHoy, true, F('CA1') + ' marcado');
    assert.deepEqual(r.json.historial, [{ fecha: masDias(0), nota: 'Corrí 5 km' }], F('CA1') + ' historial');
    r = await pedir(port, 'POST', '/api/habitos/a/hoy');
    assert.equal(r.json.hechoHoy, false, F('CA1') + ' desmarcado');
    assert.deepEqual(r.json.historial, [], F('CA1') + ' nota borrada');
  });
});

test('RACHA-NOTA CA1: sin nota marca igual y nota invalida da 400 sin cambios', async () => {
  const inicial = [{ id: 'a', nombre: 'Leer', color: '#112233', creado: '2026-01-01', fechas: [] }];
  await conServidor(inicial, async (port) => {
    const antes = leer();
    let r = await pedir(port, 'POST', '/api/habitos/a/hoy', { nota: 'x'.repeat(141) });
    assert.equal(r.status, 400, F('CA1') + ' invalida');
    assert.equal(r.json.error, 'nota invalida', F('CA1') + ' mensaje');
    assert.equal(leer(), antes, F('CA1') + ' datos intactos');
    r = await pedir(port, 'POST', '/api/habitos/a/hoy');
    assert.equal(r.status, 200, F('CA1') + ' sin cuerpo');
    assert.equal(r.json.hechoHoy, true, F('CA1') + ' marca sin nota');
  });
});
