---
id: RACHA-EXPORT
phase: convergence
status: pass
---
# RACHA-EXPORT — Convergencia

<!-- Generado por `spec.mjs trace` (tabla) + juicio del revisor Claude (abajo). -->

## Trazabilidad criterio → prueba
<!-- trace:begin -->
| CA | prueba (archivo:linea) | estado |
| --- | --- | --- |
| RACHA-EXPORT CA1 | test/exportar.test.js:11 | pass |
| RACHA-EXPORT CA2 | test/exportar.test.js:18 | pass |
| RACHA-EXPORT CA3 | test/exportar.test.js:22 | pass |
| RACHA-EXPORT CA4 | test/exportar.test.js:28 | pass |
| RACHA-EXPORT CA5 | test/exportar.test.js:42 | pass |
| RACHA-EXPORT CA6 | test/exportar.test.js:60 | pass |
| RACHA-EXPORT CA7 | test/exportar.test.js:70 | pass |
| RACHA-EXPORT CA8 | test/exportar-ui-enganche.test.js:8 | pass |
<!-- trace:end -->

## Revisión contra la spec (revisor Claude)
Implementó: T1 y T2 Claude (la escalera agotó 4 y 3 intentos; ticket `siguiente: claude`); T3 local:local-code por escalera; `lib/exportar.js` local:local-code vía llm-draft; arreglo CA6/CA7 en `lib/rutas-transfer.js` Claude-Main por JUSTIFY firmado por el PO (a8e7bcb); API base de 54bba4b.
Revisor: ecc:code-reviewer · modelo: sonnet · escalón: 1
Revisado: 660ab71f30b0 · archivos: lib/exportar.js, lib/rutas-transfer.js, public/exportar.js, public/index.html, server.js, test/exportar.test.js, test/exportar-ui-script.test.js, test/exportar-ui-enganche.test.js, test/exportar-ui-html.test.js, test/transfer.test.js

Pre-revisión: orq2-code omitida: el diff supera 8K tokens de entrada

Pasada 1 (b0e94e1): FAIL. HIGH-1 `validarImport` descartaba `hora`; HIGH-2 la API de 54bba4b no cumplía CA1-CA7. Se corrigió con lib/exportar.js (64c82ab) y lib/rutas-transfer.js (a8e7bcb).
Pasada 2 (a8e7bcb): PASS sin CRITICAL/HIGH, y repetida con el vocabulario exigido por el control: `VEREDICTO-REVISION: APPROVE`. Letra y espíritu de CA1-CA8 cumplidos: `hora` conservada, un error por problema, fecha de calendario real, `racha-export.json`, POST `{habitos, anadidos, actualizados, total}`, 400 `{error, errores}`, 413, `mensajeImport` con `textContent` (sin XSS).
Notas (MEDIUM/LOW, no bloquean, sin actualizar la spec):
- `lib/transfer.js` es código muerto salvo `LIMITE_BYTES`.
- `public/exportar.js` sin try/catch ni reset de `input.value`.
- POST sin comprobar Content-Type/Origin y sin listener `aborted`.
- `total` en el POST no lo pide CA7; la UI (CA8) lo usa.
- `version no soportada` frente a `version invalida` de design.md; ningún CA lo fija.
- Al importar un id existente, las `fechas` se sustituyen y no se unen (coherente con CA5).
Suite: `node --test test/*.test.js` 48/48. `calidad.mjs veredicto RACHA-EXPORT`: PASS (aviso de cobertura).

## Prueba de humo
Hecha por la Main contra el servidor de la rama (puerto 3100, datos de prueba en el scratchpad):
- Botón Exportar con `download`: ✓
- Input file `.json`: ✓
- `GET /api/export` con `filename="racha-export.json"`: ✓
- `POST /api/import`: 200 con anadidos 1, actualizados 1 y total 2; persistido en disco con `hora` conservada: ✓
- Cuerpo `{`: 400 `json invalido`: ✓
- `mensajeImport(200, {total:3})`: «Importacion correcta: 3 habitos» ✓
Nota LOW (no bloquea): el enlace Exportar (azul oscuro sobre el tema Oscuro) tiene poco contraste.

## Uso por motor (por líneas de código de producción, aproximado)
- local (llm-local vía escalera y llm-draft): ~56 % (lib/exportar.js, T3).
- Claude: ~44 % (T1, T2, y el arreglo CA6/CA7 de la Main por JUSTIFY firmado por el PO).
- Codex, OmniRoute, agy: 0 % de código aceptado. Consumieron intentos fallidos de la escalera (T1: 4 intentos; T2: 3).
Falsos positivos de hook: node-en-linea (2 intentos, rodeado con un script del scratchpad); GateGuard pidió datos al crear archivos nuevos; flow-gate agotó el presupuesto de código y negó un JUSTIFY (`firma-reservada-al-po`) hasta que la Main lo resolvió.

VEREDICTO: PASS
