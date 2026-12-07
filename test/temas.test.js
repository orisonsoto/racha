'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const PUBLIC = path.join(__dirname, '..', 'public');
const leer = (f) => fs.readFileSync(path.join(PUBLIC, f), 'utf8');
const Temas = () => require('../public/temas.js');

const storageFalso = (inicial = {}) => {
  const datos = { ...inicial };
  return {
    getItem: (k) => (k in datos ? datos[k] : null),
    setItem: (k, v) => { datos[k] = String(v); },
    datos,
  };
};
const storageQueLanza = () => ({
  getItem: () => { throw new Error('bloqueado'); },
  setItem: () => { throw new Error('bloqueado'); },
});

test('RACHA-TEMAS CA1 TEMAS y temaValido', () => {
  const { TEMAS, temaValido } = Temas();
  assert.deepStrictEqual(TEMAS, ['oscuro', 'claro', 'aurora']);
  assert.strictEqual(temaValido('claro'), true);
  assert.strictEqual(temaValido('rosa'), false);
});

test('RACHA-TEMAS CA2 leerTema devuelve el valor guardado', () => {
  const { leerTema, CLAVE } = Temas();
  assert.strictEqual(CLAVE, 'racha.tema');
  assert.strictEqual(leerTema(storageFalso({ 'racha.tema': 'aurora' })), 'aurora');
});

test('RACHA-TEMAS CA3 leerTema cae a oscuro', () => {
  const { leerTema } = Temas();
  assert.strictEqual(leerTema(storageFalso()), 'oscuro');
  assert.strictEqual(leerTema(storageFalso({ 'racha.tema': 'rosa' })), 'oscuro');
  assert.strictEqual(leerTema(storageQueLanza()), 'oscuro');
});

test('RACHA-TEMAS CA4 guardarTema', () => {
  const { guardarTema } = Temas();
  const s = storageFalso();
  assert.strictEqual(guardarTema(s, 'claro'), true);
  assert.strictEqual(s.datos['racha.tema'], 'claro');
  assert.strictEqual(guardarTema(s, 'rosa'), false);
  assert.strictEqual(guardarTema(storageQueLanza(), 'claro'), false);
});

test('RACHA-TEMAS CA5 aplicarTema, selector y estilos', () => {
  const { aplicarTema } = Temas();
  const doc = { documentElement: { dataset: {} } };
  aplicarTema(doc, 'claro');
  assert.strictEqual(doc.documentElement.dataset.tema, 'claro');

  const html = leer('index.html');
  assert.match(html, /<select[^>]*id="tema"/);
  const head = html.split(/<\/head>/i)[0];
  const etiqueta = head.match(/<script[^>]*src="temas\.js"[^>]*>/);
  assert.ok(etiqueta, 'temas.js debe cargarse en head');
  assert.doesNotMatch(etiqueta[0], /defer|async/);

  const css = leer('styles.css');
  for (const t of ['oscuro', 'claro', 'aurora']) {
    assert.ok(css.includes(`[data-tema="${t}"]`), `falta tema ${t}`);
  }
  assert.match(css, /transition\s*:/);
});

test('RACHA-TEMAS CA6 prefers-reduced-motion desactiva animaciones', () => {
  const css = leer('styles.css');
  assert.match(css, /@keyframes/);
  const m = css.match(/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{([\s\S]*)$/);
  assert.ok(m, 'falta bloque prefers-reduced-motion');
  assert.match(m[1], /animation\s*:\s*none/);
  assert.match(m[1], /transition\s*:\s*none/);
});
