---
id: RACHA-SERVER-IMPORTA
level: SMALL
phase: tasks
---
# RACHA-SERVER-IMPORTA — Tareas

Prueba en rojo (Claude): `test/server-importa.test.js`, nombre `RACHA-SERVER-IMPORTA CA1: …`.

## T1 · server.js importa de lib/recordatorios.js
- Motor: llm-local
- Depende de: —
- Archivos: server.js
- tokens_est: 600
- multiarchivo: no
- CA: RACHA-SERVER-IMPORTA CA1
- Pruebas: `node --test test/server-importa.test.js`
- Hecho cuando: server.js hace `const { validarHora, fijarHora, pendientes } = require('./lib/recordatorios');`, borra sus tres definiciones locales y mantiene `module.exports = { server, validarHora, fijarHora, pendientes }`; las cuatro suites siguen en verde.
