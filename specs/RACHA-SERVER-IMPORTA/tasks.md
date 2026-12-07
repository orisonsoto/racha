---
id: RACHA-SERVER-IMPORTA
level: MEDIUM
phase: tasks
status: approved
approved_by: PO
approved_at: 2026-12-06T01:07:11.961Z
approved_sha256: 727f7d6fef396fcfada46282122e51c2cafd6ec1de75b0df1b370179447d1938
approved_via: mandato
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
