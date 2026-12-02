'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const F = (ca) => 'FALLA: ' + ca;
const leer = (p) => { try { return fs.readFileSync(path.join(__dirname, '..', p), 'utf8'); } catch (e) { return ''; } };

test('RACHA-RECORD CA7: cliente de recordatorios (comprobacion estatica)', () => {
  const js = leer('public/recordatorios.js');
  const html = leer('public/index.html');
  assert.ok(js.length > 0, F('CA7'));
  assert.match(js, /Notification\.requestPermission/, F('CA7'));
  assert.match(js, /setInterval\([\s\S]*30000/, F('CA7'));
  assert.match(js, /sessionStorage/, F('CA7'));
  assert.match(js, /racha\.avisados\./, F('CA7'));
  assert.match(js, /Notificaciones desactivadas/, F('CA7'));
  assert.match(js, /new Notification\(/, F('CA7'));
  assert.match(html, /type="time"/, F('CA7'));
  assert.match(html, /recordatorios\.js/, F('CA7'));
});
