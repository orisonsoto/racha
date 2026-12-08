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

test('RACHA-OBJETIVO CA1: fijar objetivo por la API muestra el porcentaje', async () => {
  const fechas = [1, 2, 3, 4, 5, 6].map((n) => masDias(-n));
  const inicial = [{ id: 'a', nombre: 'Leer', color: '#112233', creado: '2026-01-01', fechas }];
  await conServidor(inicial, async (port) => {
    let r = await pedir(port, 'PUT', '/api/habitos/a/objetivo', { objetivo: 10 });
    assert.equal(r.status, 200, F('CA1'));
    assert.equal(r.json.objetivoPct, 60, F('CA1') + ' 60 %');
    r = await pedir(port, 'GET', '/api/habitos');
    assert.equal(r.json[0].objetivoPct, 60, F('CA1') + ' GET');
    r = await pedir(port, 'PUT', '/api/habitos/a/objetivo', { objetivo: null });
    assert.equal(r.status, 200, F('CA1') + ' quitar');
    assert.equal(r.json.objetivoPct, null, F('CA1') + ' sin porcentaje');
  });
});

test('RACHA-OBJETIVO CA1: objetivo invalido da 400 sin cambios e id desconocido 404', async () => {
  const inicial = [{ id: 'a', nombre: 'Leer', color: '#112233', creado: '2026-01-01', fechas: [] }];
  await conServidor(inicial, async (port) => {
    const antes = leer();
    let r = await pedir(port, 'PUT', '/api/habitos/a/objetivo', { objetivo: 0 });
    assert.equal(r.status, 400, F('CA1') + ' invalido');
    assert.equal(r.json.error, 'objetivo invalido', F('CA1') + ' mensaje');
    assert.equal(leer(), antes, F('CA1') + ' datos intactos');
    r = await pedir(port, 'PUT', '/api/habitos/zz/objetivo', { objetivo: 5 });
    assert.equal(r.status, 404, F('CA1') + ' id');
  });
});
