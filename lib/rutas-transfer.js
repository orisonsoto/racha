'use strict';

const { leerHabitos, guardarHabitos } = require('./store');
const { LIMITE_BYTES } = require('./transfer');
const { exportar, validarImport, fusionar } = require('./exportar');

function enviarJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body)
  });
  res.end(body);
}

async function manejarTransfer(req, res, pathname, ruta) {
  if (pathname === '/api/export' && req.method === 'GET') {
    try {
      const habitos = leerHabitos(ruta);
      const body = JSON.stringify(exportar(habitos));
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Disposition': 'attachment; filename="racha-export.json"',
        'Content-Length': Buffer.byteLength(body)
      });
      res.end(body);
      return true;
    } catch (e) {
      if (!res.headersSent) {
        enviarJson(res, 500, { error: 'error interno' });
      }
      return true;
    }
  }

  if (pathname === '/api/import' && req.method === 'POST') {
    try {
      let chunks = [];
      let totalSize = 0;
      let limitExceeded = false;

      req.on('data', (chunk) => {
        if (!limitExceeded) {
          totalSize += chunk.length;
          if (totalSize > LIMITE_BYTES) {
            limitExceeded = true;
          } else {
            chunks.push(chunk);
          }
        }
      });

      return new Promise((resolve) => {
        req.on('end', async () => {
          try {
            if (limitExceeded) {
              enviarJson(res, 413, { error: 'archivo demasiado grande' });
              resolve(true);
              return;
            }

            const rawBody = Buffer.concat(chunks);
            let datos;
            try {
              datos = JSON.parse(rawBody.toString('utf8'));
            } catch (parseErr) {
              enviarJson(res, 400, { error: 'json invalido' });
              resolve(true);
              return;
            }

            const v = validarImport(datos);
            if (!v.ok) {
              enviarJson(res, 400, { error: 'importacion invalida', errores: v.errores });
              resolve(true);
              return;
            }

            const existentes = leerHabitos(ruta);
            const previos = new Set(existentes.map((e) => e.id));
            const fusion = fusionar(existentes, datos.habitos);
            const actualizados = datos.habitos.filter((x) => previos.has(x.id)).length;
            guardarHabitos(ruta, fusion);
            enviarJson(res, 200, {
              habitos: fusion,
              anadidos: datos.habitos.length - actualizados,
              actualizados,
              total: fusion.length
            });
            resolve(true);
          } catch (e) {
            if (!res.headersSent) {
              enviarJson(res, 500, { error: 'error interno' });
            }
            resolve(true);
          }
        });
      });
    } catch (e) {
      if (!res.headersSent) {
        enviarJson(res, 500, { error: 'error interno' });
      }
      return true;
    }
  }

  if ((pathname === '/api/export' && req.method !== 'GET') ||
      (pathname === '/api/import' && req.method !== 'POST')) {
    enviarJson(res, 405, { error: 'metodo no permitido' });
    return true;
  }

  return false;
}

module.exports = { manejarTransfer };
