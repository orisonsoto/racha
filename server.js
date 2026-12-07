'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const { leerHabitos, guardarHabitos } = require('./lib/store');
const { crearHabito, eliminarHabito } = require('./lib/habitos');
const { alternarHoy } = require('./lib/marcar');
const { validarHora, fijarHora } = require('./lib/recordatorios');
const { calcularRacha } = require('./lib/racha');
const { progresoSemana } = require('./lib/semana');

const DATA = path.join(__dirname, 'data', 'habitos.json');
const PUBLIC = path.join(__dirname, 'public');

function validarHora(h) {
    return h === null || (typeof h === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(h));
}

function fijarHora(habitos, id, hora) {
    if (!validarHora(hora)) throw new Error('hora invalida');
    if (!habitos.some(h => h.id === id)) throw new Error('no encontrado');
    return habitos.map(h => h.id === id ? { ...h, hora } : h);
}

function pendientes(habitos, hoy, ahoraHHMM, yaAvisados) {
    return habitos
        .filter(h => h.hora != null && h.hora <= ahoraHHMM &&
            !h.fechas.includes(hoy) && !yaAvisados.includes(h.id))
        .map(h => h.id);
}

function hoy() {
    const d = new Date();
    return d.getFullYear() + '-' +
        String(d.getMonth() + 1).padStart(2, '0') + '-' +
        String(d.getDate()).padStart(2, '0');
}

function vista(h, d) {
    return {
        ...h,
        hechoHoy: h.fechas.includes(d),
        racha: calcularRacha(h.fechas, d),
        semana: progresoSemana(h.fechas, d)
    };
}

function parseBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
            if (body.length > 10240) {
                reject(new Error('Payload too large'));
            }
        });
        req.on('end', () => resolve(body));
        req.on('error', reject);
    });
}

function sendJson(res, status, data) {
    const json = JSON.stringify(data);
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(json);
}

function sendText(res, status, text) {
    res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(text);
}

function getMimeType(filePath) {
    const ext = path.extname(filePath).toLowerCase();
    switch (ext) {
        case '.html': return 'text/html; charset=utf-8';
        case '.css': return 'text/css; charset=utf-8';
        case '.js': return 'text/javascript; charset=utf-8';
        case '.svg': return 'image/svg+xml; charset=utf-8';
        case '.png': return 'image/png';
        case '.json': return 'application/json; charset=utf-8';
        default: return 'application/octet-stream';
    }
}

const server = http.createServer(async (req, res) => {
    try {
        const url = new URL(req.url, `http://${req.headers.host}`);
        let pathname = url.pathname;

        if (pathname.startsWith('/api')) {
            if (pathname === '/api/habitos') {
                if (req.method === 'GET') {
                    const habitos = leerHabitos(DATA);
                    const h = hoy();
                    sendJson(res, 200, habitos.map(hab => vista(hab, h)));
                } else if (req.method === 'POST') {
                    const body = await parseBody(req);
                    if (body.length > 10240) {
                        return sendJson(res, 413, { error: 'Payload too large' });
                    }
                    let data;
                    try {
                        data = JSON.parse(body);
                    } catch (e) {
                        return sendJson(res, 400, { error: 'Invalid JSON' });
                    }
                    if (!data.nombre || typeof data.nombre !== 'string') {
                        return sendJson(res, 400, { error: 'Nombre requerido' });
                    }
                    if (!data.color || !/^#[0-9a-fA-F]{6}$/.test(data.color)) {
                        return sendJson(res, 400, { error: 'Color inválido' });
                    }
                    const h = hoy();
                    let creado;
                    try { creado = crearHabito(leerHabitos(DATA), data.nombre, data.color, h); }
                    catch (e) { return sendJson(res, 400, { error: e.message }); }
                    const hab = creado.habito;
                    guardarHabitos(DATA, creado.habitos);
                    sendJson(res, 201, vista(hab, h));
                } else {
                    sendJson(res, 404, { error: 'no encontrado' });
                }
            } else if (pathname.match(/^\/api\/habitos\/[^\/]+\/hora$/)) {
                if (req.method === 'PUT') {
                    const body = await parseBody(req);
                    let data;
                    try {
                        data = JSON.parse(body);
                    } catch (e) {
                        return sendJson(res, 400, { error: 'json invalido' });
                    }
                    const id = pathname.split('/')[3];
                    let nuevos;
                    try {
                        nuevos = fijarHora(leerHabitos(DATA), id, data?.hora);
                    } catch (e) {
                        return sendJson(res, e.message === 'no encontrado' ? 404 : 400, { error: e.message });
                    }
                    guardarHabitos(DATA, nuevos);
                    sendJson(res, 200, vista(nuevos.find(h => h.id === id), hoy()));
                } else {
                    sendJson(res, 404, { error: 'no encontrado' });
                }
            } else if (pathname.match(/^\/api\/habitos\/[^\/]+\/hoy$/)) {
                if (req.method === 'POST') {
                    const parts = pathname.split('/');
                    const id = parts[3];
                    const habitos = leerHabitos(DATA);
                    const idx = habitos.findIndex(h => h.id === id);
                    if (idx === -1) {
                        return sendJson(res, 404, { error: 'no encontrado' });
                    }
                    const h = hoy();
                    const nuevos = alternarHoy(habitos, id, h);
                    const nuevoHab = nuevos[idx];
                    guardarHabitos(DATA, nuevos);
                    sendJson(res, 200, vista(nuevoHab, h));
                } else {
                    sendJson(res, 404, { error: 'no encontrado' });
                }
            } else if (pathname.match(/^\/api\/habitos\/[^\/]+\/hora$/)) {
            if (req.method === 'PUT') {
                const parts = pathname.split('/');
                const id = parts[3];
                const body = await parseBody(req);
                let data;
                try {
                    data = JSON.parse(body);
                } catch (e) {
                    return sendJson(res, 400, { error: 'json invalido' });
                }
                if (!data || typeof data !== 'object' || Array.isArray(data)) {
                    return sendJson(res, 400, { error: 'json invalido' });
                }
                const habitos = leerHabitos(DATA);
                const idx = habitos.findIndex(h => h.id === id);
                if (idx === -1) {
                    return sendJson(res, 404, { error: 'no encontrado' });
                }
                if (data.hora !== null && !validarHora(data.hora)) {
                    return sendJson(res, 400, { error: 'hora invalida' });
                }
                try {
                    const nuevos = fijarHora(habitos, id, data.hora);
                    const nuevoHab = nuevos[idx];
                    guardarHabitos(DATA, nuevos);
                    sendJson(res, 200, nuevoHab);
                } catch (e) {
                    return sendJson(res, 400, { error: e.message });
                }
            } else {
                sendJson(res, 404, { error: 'no encontrado' });
            }
        } else if (pathname.match(/^\/api\/habitos\/[^\/]+$/)) {
                if (req.method === 'DELETE') {
                    const parts = pathname.split('/');
                    const id = parts[3];
                    const habitos = leerHabitos(DATA);
                    const idx = habitos.findIndex(h => h.id === id);
                    if (idx === -1) {
                        return sendJson(res, 404, { error: 'no encontrado' });
                    }
                    const nuevoHabitos = eliminarHabito(habitos, id);
                    guardarHabitos(DATA, nuevoHabitos);
                    res.writeHead(204);
                    res.end();
                } else {
                    sendJson(res, 404, { error: 'no encontrado' });
                }
            } else {
                sendJson(res, 404, { error: 'no encontrado' });
            }
        } else {
            if (pathname === '/') {
                pathname = '/index.html';
            }
            const filePath = path.join(PUBLIC, path.normalize(decodeURIComponent(pathname)));
            if (!filePath.startsWith(PUBLIC)) {
                return sendText(res, 403, 'Forbidden');
            }
            fs.readFile(filePath, (err, data) => {
                if (err) {
                    return sendText(res, 404, 'Not Found');
                }
                const mimeType = getMimeType(filePath);
                res.writeHead(200, { 'Content-Type': mimeType });
                res.end(data);
            });
        }
    } catch (err) {
        console.error(err);
        sendJson(res, 500, { error: 'error interno' });
    }
});

if (require.main === module) {
    const PORT = process.env.PORT || 3000;
    server.listen(PORT, '127.0.0.1', () => {
        console.log('Racha en http://localhost:' + PORT);
    });
}

module.exports = { server, validarHora, fijarHora, pendientes };
