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

const vm = require('node:vm');

const luminancia = (hex) => {
  const c = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const contraste = (a, b) => {
  const [x, y] = [luminancia(a), luminancia(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
const variable = (css, tema, nombre) => {
  const bloque = css.match(new RegExp(`\\[data-tema="${tema}"\\]\\s*\\{([^}]*)\\}`));
  const m = bloque && bloque[1].match(new RegExp(`--${nombre}:\\s*(#[0-9a-fA-F]{6})`));
  return m && m[1];
};

test('RACHA-TEMAS CA5 contraste AA de texto en los 3 temas', () => {
  const css = leer('styles.css');
  for (const t of ['oscuro', 'claro', 'aurora']) {
    const card = variable(css, t, 'card');
    for (const v of ['text', 'muted', 'danger']) {
      const color = variable(css, t, v);
      assert.ok(color, `falta --${v} en ${t}`);
      assert.ok(contraste(color, card) >= 4.5, `${v} sobre card en ${t}`);
      assert.ok(contraste(color, variable(css, t, 'bg')) >= 4.5, `${v} sobre bg en ${t}`);
    }
    assert.ok(variable(css, t, 'line'), `falta --line en ${t}`);
  }
  const grad = css.match(/\[data-tema="aurora"\] body\s*\{[^}]*linear-gradient\(([^)]*)\)/);
  const paradas = grad[1].match(/#[0-9a-fA-F]{6}/g);
  for (const p of paradas) {
    for (const v of ['text', 'muted']) {
      assert.ok(contraste(variable(css, 'aurora', v), p) >= 4.5, `${v} sobre ${p} en aurora`);
    }
  }
});

test('RACHA-TEMAS CA5 cableado del navegador: tema inicial, cambio y persistencia', () => {
  const codigo = fs.readFileSync(path.join(PUBLIC, 'temas.js'), 'utf8');
  const guardado = { 'racha.tema': 'aurora' };
  let alCargar;
  let alCambiar;
  const sel = { value: '', addEventListener: (_, f) => { alCambiar = f; } };
  const win = {
    localStorage: { getItem: (k) => guardado[k] || null, setItem: (k, v) => { guardado[k] = v; } },
    document: {
      documentElement: { dataset: {} },
      addEventListener: (_, f) => { alCargar = f; },
      getElementById: (id) => (id === 'tema' ? sel : null),
    },
  };
  win.window = win;
  vm.runInNewContext(codigo, win);
  assert.strictEqual(win.document.documentElement.dataset.tema, 'aurora');
  alCargar();
  assert.strictEqual(sel.value, 'aurora');
  sel.value = 'claro';
  alCambiar();
  assert.strictEqual(win.document.documentElement.dataset.tema, 'claro');
  assert.strictEqual(guardado['racha.tema'], 'claro');
});

test('RACHA-TEMAS CA3 localStorage que lanza al leerse no rompe la carga', () => {
  const codigo = fs.readFileSync(path.join(PUBLIC, 'temas.js'), 'utf8');
  const win = {
    document: { documentElement: { dataset: {} }, addEventListener() {}, getElementById: () => null },
  };
  Object.defineProperty(win, 'localStorage', { get() { throw new Error('bloqueado'); } });
  win.window = win;
  vm.runInNewContext(codigo, win);
  assert.strictEqual(win.document.documentElement.dataset.tema, 'oscuro');
});

test('RACHA-TEMAS CA6 reduced-motion tambien cubre aurora y los colores fijos usan variables', () => {
  const css = leer('styles.css');
  assert.match(css, /\[data-tema="aurora"\] body[\s\S]*animation:\s*aurora/);
  assert.doesNotMatch(css, /#ffffff1[0-8]|#ffffff20/);
  assert.doesNotMatch(css, /\.error\s*\{[^}]*#ff6b6b/);
});

test('RACHA-TEMAS CA6 prefers-reduced-motion desactiva animaciones', () => {
  const css = leer('styles.css');
  assert.match(css, /@keyframes/);
  const m = css.match(/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{([\s\S]*)$/);
  assert.ok(m, 'falta bloque prefers-reduced-motion');
  assert.match(m[1], /animation\s*:\s*none/);
  assert.match(m[1], /transition\s*:\s*none/);
});
