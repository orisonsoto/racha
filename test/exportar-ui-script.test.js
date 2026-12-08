'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const RUTA_UI = path.join(__dirname, '..', 'public', 'exportar.js');
const FALLA = 'FALLA: RACHA-EXPORT CA8';

function cargarUi() {
    assert.ok(fs.existsSync(RUTA_UI), `${FALLA} falta public/exportar.js`);
    return require(RUTA_UI);
}

test('RACHA-EXPORT CA8 mensajeImport con 200 informa el total', () => {
    const { mensajeImport } = cargarUi();
    assert.equal(mensajeImport(200, { ok: true, total: 3 }), 'Importacion correcta: 3 habitos', `${FALLA} mensaje 200`);
});

test('RACHA-EXPORT CA8 mensajeImport con 400 muestra el error', () => {
    const { mensajeImport } = cargarUi();
    assert.equal(mensajeImport(400, { error: 'JSON invalido' }), 'Error al importar: JSON invalido', `${FALLA} mensaje 400`);
});
