'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const RUTA_UI = path.join(__dirname, '..', 'public', 'exportar.js');
const FALLA = 'FALLA: RACHA-EXPORT CA8';

function cargarEnganche() {
    assert.ok(fs.existsSync(RUTA_UI), `${FALLA} falta public/exportar.js`);
    const { engancharUi } = require(RUTA_UI);
    assert.equal(typeof engancharUi, 'function', `${FALLA} falta engancharUi`);
    return engancharUi;
}

function documentoFalso() {
    const oyentes = {};
    const elementos = {
        'importar-archivo': { addEventListener: (ev, fn) => { oyentes[ev] = fn; }, files: [] },
        'importar-mensaje': { textContent: '' },
        importar: { addEventListener: (ev, fn) => { oyentes[`boton-${ev}`] = fn; } }
    };
    return { oyentes, elementos, doc: { getElementById: (id) => elementos[id] || null } };
}

test('RACHA-EXPORT CA8 engancharUi escucha el cambio del input file', () => {
    const engancharUi = cargarEnganche();
    const { oyentes, doc } = documentoFalso();
    engancharUi(doc, async () => ({ status: 200, json: async () => ({ total: 1 }) }));
    assert.equal(typeof oyentes.change, 'function', `${FALLA} no escucha change en importar-archivo`);
});

test('RACHA-EXPORT CA8 engancharUi envia el archivo a /api/import y muestra el mensaje', async () => {
    const engancharUi = cargarEnganche();
    const { oyentes, elementos, doc } = documentoFalso();
    const pedidos = [];
    engancharUi(doc, async (url, opciones) => {
        pedidos.push({ url, metodo: opciones && opciones.method, cuerpo: opciones && opciones.body });
        return { status: 200, json: async () => ({ ok: true, total: 2 }) };
    });
    assert.equal(typeof oyentes.change, 'function', `${FALLA} no escucha change en importar-archivo`);
    elementos['importar-archivo'].files = [{ text: async () => '{"version":1,"habitos":[]}' }];
    await oyentes.change();
    assert.deepEqual(pedidos, [{ url: '/api/import', metodo: 'POST', cuerpo: '{"version":1,"habitos":[]}' }], `${FALLA} pedido a /api/import`);
    assert.equal(elementos['importar-mensaje'].textContent, 'Importacion correcta: 2 habitos', `${FALLA} mensaje mostrado`);
});
