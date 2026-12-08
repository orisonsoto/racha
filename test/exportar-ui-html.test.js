'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const HTML = fs.readFileSync(path.join(__dirname, '..', 'public', 'index.html'), 'utf8');
const FALLA = 'FALLA: RACHA-EXPORT CA8';

test('RACHA-EXPORT CA8 index.html tiene Exportar enlazado a /api/export', () => {
    assert.match(HTML, /<a[^>]*href="\/api\/export"[^>]*download[^>]*>\s*Exportar\s*<\/a>|<a[^>]*download[^>]*href="\/api\/export"[^>]*>\s*Exportar\s*<\/a>/,
        `${FALLA} falta el enlace Exportar`);
});

test('RACHA-EXPORT CA8 index.html tiene Importar con input file oculto .json', () => {
    assert.match(HTML, />\s*Importar\s*</, `${FALLA} falta el boton Importar`);
    assert.match(HTML, /<input[^>]*type="file"[^>]*accept="\.json"[^>]*hidden|<input[^>]*hidden[^>]*type="file"[^>]*accept="\.json"/,
        `${FALLA} falta el input file oculto`);
    assert.match(HTML, /<input[^>]*id="importar-archivo"/, `${FALLA} falta id importar-archivo`);
    assert.match(HTML, /id="importar-mensaje"/, `${FALLA} falta id importar-mensaje`);
    assert.match(HTML, /<script src="exportar\.js"/, `${FALLA} falta cargar exportar.js`);
});
