---
id: RACHA-NOTA
level: MEDIUM
phase: tasks
status: approved
approved_by: orisonsoto
approved_at: 2026-12-08T20:10:17.248Z
approved_sha256: 3a35166dc2fe88e5f6417b5bba34ecf72c524ae532650afe5f1e4089e3fc9f20
approved_via: mandato
---
# RACHA-NOTA — Tareas

## T1 · Limpiar y validar una nota
- Motor: llm-local
- Depende de: —
- Archivos: lib/nota.js
- Símbolos: validarNota, limpiarNota, NOTA_MAX
- tokens_est: 600
- multiarchivo: no
- CA: RACHA-NOTA CA10, RACHA-NOTA CA11
- Pruebas: `node --test --test-name-pattern="RACHA-NOTA CA1[01]" test/nota.test.js`
- Hecho cuando: validarNota y limpiarNota cumplen los ejemplos del diseño y las pruebas CA10 y CA11 pasan.

## T2 · Guardar y quitar la nota de un día
- Motor: llm-local
- Depende de: —
- Archivos: lib/nota-estado.js
- Símbolos: fijarNota, quitarNota, buscarIndice
- tokens_est: 900
- multiarchivo: no
- CA: RACHA-NOTA CA9, RACHA-NOTA CA12
- Pruebas: `node --test --test-name-pattern="RACHA-NOTA CA9" --test-name-pattern="RACHA-NOTA CA12" test/nota-estado.test.js`
- Hecho cuando: fijarNota y quitarNota devuelven un arreglo nuevo sin mutar la entrada y las pruebas CA9 y CA12 pasan.

## T3 · Historial de las últimas notas
- Motor: llm-local
- Depende de: —
- Archivos: lib/nota-historial.js
- Símbolos: historialNotas
- tokens_est: 500
- multiarchivo: no
- CA: RACHA-NOTA CA13
- Pruebas: `node --test --test-name-pattern="RACHA-NOTA CA13" test/nota-historial.test.js`
- Hecho cuando: historialNotas ordena de más nueva a más vieja, corta en n y la prueba CA13 pasa.

## T4 · Nota opcional en la ruta de marcar y historial en la vista
- Motor: codex-standard
- Depende de: T1, T2, T3
- Archivos: server.js
- Símbolos: vista
- tokens_est: 2000
- multiarchivo: no
- CA: RACHA-NOTA CA1
- Pruebas: `node --test --test-name-pattern="RACHA-NOTA CA1:" test/nota-api.test.js`
- Hecho cuando: POST /api/habitos/:id/hoy acepta {nota} según el contrato, la vista trae historial y la suite completa sigue en verde (CA2).

## T5 · Campo de nota e historial en la tarjeta
- Motor: codex-standard
- Depende de: T4
- Archivos: public/app.js, public/styles.css
- Símbolos: pintarHistorial
- tokens_est: 2000
- multiarchivo: sí
- No partible: el campo, la lista y su estilo se prueban juntos en la tarjeta
- CA: RACHA-NOTA CA13
- Pruebas: `node --test --test-name-pattern="RACHA-NOTA CA13" test/nota-ui.test.js`
- Hecho cuando: la tarjeta tiene el campo opcional de nota y muestra el historial con textContent.
