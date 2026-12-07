'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const F = (ca) => 'FALLA: ' + ca;
const server = fs.readFileSync(path.join(__dirname, '..', 'server.js'), 'utf8');

test('RACHA-SERVER-IMPORTA CA1: server.js reutiliza lib/recordatorios.js', () => {
  assert.match(server, /require\(\s*['"]\.\/lib\/recordatorios['"]\s*\)/, F('CA1'));
  for (const nombre of ['validarHora', 'fijarHora', 'pendientes']) {
    assert.doesNotMatch(server, new RegExp('function\\s+' + nombre + '\\s*\\('), F('CA1'));
  }
});
