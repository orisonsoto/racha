---
id: RACHA-SINCRO
level: MEDIUM
phase: tasks
status: approved
approved_by: orisonsoto
approved_at: 2026-12-08T20:10:28.228Z
approved_sha256: b596a3dbe84bb488fcc3aa6457db246de5dce51d61869499fb30d457c867caaf
approved_via: mandato
---
# RACHA-SINCRO — Tareas

## T1 · Exportar, validar y fusionar pausas y notas
- Motor: codex-hard
- Depende de: —
- Archivos: lib/exportar.js, lib/transfer.js
- Símbolos: exportar, validarImport, fusionarPorId, normalizar, validarPausas, validarNotas
- tokens_est: 4000
- multiarchivo: sí
- No partible: exportar e importar comparten el formato y se prueban de ida y vuelta
- CA: RACHA-SINCRO CA9, RACHA-SINCRO CA10, RACHA-SINCRO CA11, RACHA-SINCRO CA12
- Pruebas: `node --test --test-name-pattern="RACHA-SINCRO CA9" --test-name-pattern="RACHA-SINCRO CA1[012]" test/sincro.test.js`
- Hecho cuando: el ida y vuelta conserva pausas y notas, los archivos viejos se importan igual y uno inválido se rechaza entero.

## T2 · Importación por el servidor y persistencia
- Motor: codex-standard
- Depende de: T1
- Archivos: lib/rutas-transfer.js
- Símbolos: manejarTransfer
- tokens_est: 2000
- multiarchivo: no
- CA: RACHA-SINCRO CA13
- Pruebas: `node --test --test-name-pattern="RACHA-SINCRO CA13" test/sincro-api.test.js`
- Hecho cuando: tras importar y reiniciar el servidor, GET /api/habitos devuelve las pausas y notas; 400 sin escribir si el archivo es inválido; la suite completa sigue en verde.
