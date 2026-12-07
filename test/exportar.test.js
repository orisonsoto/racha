'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { exportar, validarImport, fusionar } = require('../lib/exportar');

const h = (id, extra = {}) => ({ id, nombre: 'H' + id, color: '#aabbcc', creado: '2026-11-01', fechas: ['2026-11-02'], hora: '08:00', ...extra });

test('RACHA-EXPORT CA1 exportar devuelve version y habitos completos sin mutar', () => {
    const origen = [h('a'), h('b', { hora: null })];
    const copia = JSON.parse(JSON.stringify(origen));
    assert.deepEqual(exportar(origen), { version: 1, habitos: copia });
    assert.deepEqual(origen, copia);
});

test('RACHA-EXPORT CA2 validarImport acepta habitos validos', () => {
    assert.deepEqual(validarImport({ version: 1, habitos: [h('a'), h('b')] }), { ok: true, errores: [] });
});

test('RACHA-EXPORT CA3 validarImport senala indice y campo', () => {
    const r = validarImport({ version: 1, habitos: [h('a'), h('b', { color: 'rojo' })] });
    assert.equal(r.ok, false);
    assert.ok(r.errores.some(e => e.includes('habito 1') && e.includes('color')), JSON.stringify(r.errores));
});

test('RACHA-EXPORT CA4 validarImport da un error por problema', () => {
    assert.equal(validarImport({ version: 2, habitos: [] }).ok, false);
    assert.equal(validarImport({ version: 1, habitos: 'x' }).ok, false);
    assert.equal(validarImport({ version: 1, habitos: [h('a'), h('a')] }).ok, false);
    const r = validarImport({ version: 1, habitos: [h('a', { creado: '2026-13-01' }), h('b', { hora: '25:00' })] });
    assert.equal(r.ok, false);
    assert.equal(r.errores.length, 2, JSON.stringify(r.errores));
});

test('RACHA-EXPORT CA4 hora ausente se acepta como null', () => {
    const { hora, ...sinHora } = h('a');
    assert.equal(validarImport({ version: 1, habitos: [sinHora] }).ok, true);
});

test('RACHA-EXPORT CA5 fusionar conserva, actualiza y anade', () => {
    const act = [h('a'), h('b')];
    const r = fusionar(act, [h('b', { nombre: 'Nuevo' }), h('c')]);
    assert.deepEqual(r.map(x => x.id), ['a', 'b', 'c']);
    assert.equal(r[1].nombre, 'Nuevo');
    assert.equal(act[1].nombre, 'Hb');
});

async function servidor(inicial) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'racha-'));
    process.env.RACHA_DATA = path.join(dir, 'habitos.json');
    fs.writeFileSync(process.env.RACHA_DATA, JSON.stringify(inicial));
    delete require.cache[require.resolve('../server')];
    const { server } = require('../server');
    await new Promise(r => server.listen(0, '127.0.0.1', r));
    return { server, base: `http://127.0.0.1:${server.address().port}/api`, ruta: process.env.RACHA_DATA };
}

test('RACHA-EXPORT CA6 GET /api/export descarga racha-export.json', async () => {
    const { server, base } = await servidor([h('a')]);
    try {
        const r = await fetch(base + '/export');
        assert.equal(r.status, 200);
        assert.equal(r.headers.get('content-disposition'), 'attachment; filename="racha-export.json"');
        assert.deepEqual(await r.json(), { version: 1, habitos: [h('a')] });
    } finally { server.close(); }
});

test('RACHA-EXPORT CA7 POST /api/import fusiona, conserva hora, 400 y 413', async () => {
    const { server, base, ruta } = await servidor([h('a')]);
    try {
        const ok = await fetch(base + '/import', { method: 'POST', body: JSON.stringify({ version: 1, habitos: [h('a', { nombre: 'Nuevo' }), h('b')] }) });
        assert.equal(ok.status, 200);
        const cuerpo = await ok.json();
        assert.deepEqual([cuerpo.habitos.length, cuerpo.anadidos, cuerpo.actualizados], [2, 1, 1]);
        assert.equal(JSON.parse(fs.readFileSync(ruta, 'utf8'))[0].hora, '08:00');

        const antes = fs.readFileSync(ruta, 'utf8');
        const malo = await fetch(base + '/import', { method: 'POST', body: JSON.stringify({ version: 1, habitos: [h('c', { color: 'rojo' })] }) });
        assert.equal(malo.status, 400);
        const m = await malo.json();
        assert.ok(m.error && Array.isArray(m.errores) && m.errores.length > 0);
        assert.equal(fs.readFileSync(ruta, 'utf8'), antes);

        const vacio = await fetch(base + '/import', { method: 'POST', body: '' });
        assert.equal(vacio.status, 400);
        assert.equal((await vacio.json()).error, 'json invalido');

        const grande = await fetch(base + '/import', { method: 'POST', body: 'x'.repeat(1024 * 1024 + 1) });
        assert.equal(grande.status, 413);
    } finally { server.close(); }
});
