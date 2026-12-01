'use strict';

const { leerHabitos, guardarHabitos } = require('./store');
const { LIMITE_BYTES, validarImport, fusionarPorId } = require('./transfer');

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
      const data = { version: 1, habitos };
      const body = JSON.stringify(data);
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Disposition': 'attachment; filename="habitos.json"',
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
      let habitos;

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
              enviarJson(res, 400, { error: 'JSON invalido' });
              resolve(true);
              return;
            }

            try {
              habitos = validarImport(datos);
            } catch (valErr) {
              enviarJson(res, 400, { error: valErr.message });
              resolve(true);
              return;
            }

            const existentes = leerHabitos(ruta);
            const fusion = fusionarPorId(existentes, habitos);
            guardarHabitos(ruta, fusion);
            enviarJson(res, 200, { ok: true, total: fusion.length });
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
