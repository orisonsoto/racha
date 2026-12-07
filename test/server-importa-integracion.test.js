'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');

const { server } = require('../server');

function pedir(puerto, method, ruta, cuerpo) {
  return new Promise((resolve, reject) => {
    const payload = cuerpo === undefined ? null : JSON.stringify(cuerpo);
    const req = http.request(
      { host: '127.0.0.1', port: puerto, method, path: ruta, headers: payload ? { 'Content-Type': 'application/json' } : {} },
      (res) => {
        let texto = '';
        res.on('data', (c) => { texto += c; });
        res.on('end', () => resolve({ status: res.statusCode, texto }));
      }
    );
    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

test('RACHA-SERVER-IMPORTA CA1: integracion, server.js arranca y monta las rutas con lib/recordatorios', async (t) => {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const { port } = server.address();

  const lista = await pedir(port, 'GET', '/api/habitos');
  assert.equal(lista.status, 200, 'FALLA: CA1 GET /api/habitos');
  assert.ok(Array.isArray(JSON.parse(lista.texto)), 'FALLA: CA1 lista JSON');

  // fijarHora viene de lib/recordatorios: id inexistente => 404 sin escribir datos.
  const noExiste = await pedir(port, 'PUT', '/api/habitos/no-existe-integracion/hora', { hora: '08:30' });
  assert.equal(noExiste.status, 404, 'FALLA: CA1 PUT hora id inexistente');

  // validarHora viene de lib/recordatorios: hora invalida => 400.
  const invalida = await pedir(port, 'PUT', '/api/habitos/no-existe-integracion/hora', { hora: '99:99' });
  assert.equal(invalida.status, 400, 'FALLA: CA1 PUT hora invalida');
});
