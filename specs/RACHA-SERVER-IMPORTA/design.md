---
id: RACHA-SERVER-IMPORTA
level: MEDIUM
phase: design
status: approved
approved_by: PO
approved_at: 2026-12-06T01:07:06.131Z
approved_sha256: 663f1a750b4df68f5d5745e218b800a58eac2a8fa034c9d96b16d6ea6dfcc50b
approved_via: mandato
---
# RACHA-SERVER-IMPORTA — Diseño

## Archivos afectados
- server.js
- test/server-importa.test.js

## Contratos
- server.js: `const { validarHora, fijarHora, pendientes } = require('./lib/recordatorios');` y sin definiciones locales de esas tres funciones.
- `module.exports = { server, validarHora, fijarHora, pendientes }` no cambia (reexporta las de lib).

## Decisiones y restricciones
- Una sola fuente de verdad para la logica de recordatorios: lib/recordatorios.js. Sin cambios en lib ni en la ruta PUT.

## Integración con lo existente
- La ruta PUT /api/habitos/:id/hora sigue llamando a fijarHora; ahora la de lib, con el mismo contrato (RACHA-RECORD design.md).

## Ejemplos verificables
- `grep "function validarHora" server.js` → sin resultados; `require('./lib/recordatorios')` presente.
- PUT con {"hora":"25:00"} sigue dando 400 {error:"hora invalida"} (test/recordatorios-api.test.js).

## Riesgos y rollback
- Riesgo bajo: si una suite falla, revertir el commit de la T1.

## Comando de pruebas
- `node --test test/server-importa.test.js test/recordatorios.test.js test/recordatorios-api.test.js test/recordatorios-ui.test.js test/backend.test.js`
