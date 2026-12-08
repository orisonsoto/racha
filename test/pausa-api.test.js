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

test('RACHA-PAUSA CA1: pausar por la API marca el habito en pausa y reanudar lo quita', async () => {
  const inicial = [{ id: 'a', nombre: 'Leer', color: '#112233', creado: '2026-01-01', fechas: [masDias(-2), masDias(-1)] }];
  await conServidor(inicial, async (port) => {
    let r = await pedir(port, 'POST', '/api/habitos/a/pausa', { desde: masDias(0), hasta: masDias(2) });
    assert.equal(r.status, 200, F('CA1'));
    assert.equal(r.json.enPausa, true, F('CA1') + ' enPausa');
    assert.equal(r.json.racha.actual, 2, F('CA1') + ' la racha no se rompe');
    r = await pedir(port, 'GET', '/api/habitos');
    assert.equal(r.json[0].enPausa, true, F('CA1') + ' GET enPausa');
    r = await pedir(port, 'DELETE', '/api/habitos/a/pausa');
    assert.equal(r.status, 200, F('CA1') + ' reanudar');
    assert.equal(r.json.enPausa, false, F('CA1') + ' tras reanudar');
  });
});

test('RACHA-PAUSA CA1: pausa no valida da 400 sin cambiar datos e id desconocido da 404', async () => {
  const inicial = [{ id: 'a', nombre: 'Leer', color: '#112233', creado: '2026-01-01', fechas: [] }];
  await conServidor(inicial, async (port) => {
    const antes = leer();
    let r = await pedir(port, 'POST', '/api/habitos/a/pausa', { desde: masDias(3), hasta: masDias(1) });
    assert.equal(r.status, 400, F('CA1') + ' invalida');
    assert.equal(typeof r.json.error, 'string', F('CA1') + ' mensaje');
    assert.equal(leer(), antes, F('CA1') + ' datos intactos');
    r = await pedir(port, 'POST', '/api/habitos/zz/pausa', { desde: masDias(0), hasta: masDias(1) });
    assert.equal(r.status, 404, F('CA1') + ' id');
  });
});
