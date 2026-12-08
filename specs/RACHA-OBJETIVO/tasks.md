---
id: RACHA-OBJETIVO
level: MEDIUM
phase: tasks
status: approved
approved_by: orisonsoto
approved_at: 2026-12-08T20:10:23.001Z
approved_sha256: 1125fd708cd02b964eefefcf85e0eff9b5c073fd8ad655b0358bfa0c91b5a624
approved_via: mandato
---
# RACHA-OBJETIVO — Tareas

## T1 · Validar objetivo y calcular el porcentaje
- Motor: llm-local
- Depende de: —
- Archivos: lib/objetivo.js
- Símbolos: validarObjetivo, porcentajeObjetivo, OBJETIVO_MAX
- tokens_est: 600
- multiarchivo: no
- CA: RACHA-OBJETIVO CA9, RACHA-OBJETIVO CA10, RACHA-OBJETIVO CA11
- Pruebas: `node --test --test-name-pattern="RACHA-OBJETIVO CA9" --test-name-pattern="RACHA-OBJETIVO CA1[01]" test/objetivo.test.js`
- Hecho cuando: validarObjetivo y porcentajeObjetivo cumplen los ejemplos del diseño y las pruebas CA9-CA11 pasan.

## T2 · Fijar o quitar el objetivo de un hábito
- Motor: llm-local
- Depende de: T1
- Archivos: lib/objetivo-estado.js
- Símbolos: fijarObjetivo
- tokens_est: 600
- multiarchivo: no
- CA: RACHA-OBJETIVO CA12
- Pruebas: `node --test --test-name-pattern="RACHA-OBJETIVO CA12" test/objetivo-estado.test.js`
- Hecho cuando: fijarObjetivo devuelve un arreglo nuevo, quita el objetivo con null y la prueba CA12 pasa.

## T3 · Ruta de objetivo y porcentaje en la vista
- Motor: codex-standard
- Depende de: T1, T2
- Archivos: server.js
- Símbolos: vista
- tokens_est: 1500
- multiarchivo: no
- CA: RACHA-OBJETIVO CA1
- Pruebas: `node --test --test-name-pattern="RACHA-OBJETIVO CA1:" test/objetivo-api.test.js`
- Hecho cuando: PUT /api/habitos/:id/objetivo funciona según el contrato, la vista trae objetivoPct y la suite completa sigue en verde (CA2).

## T4 · Campo de objetivo y porcentaje en la tarjeta
- Motor: codex-standard
- Depende de: T3
- Archivos: public/app.js, public/styles.css
- Símbolos: pintarObjetivo
- tokens_est: 1500
- multiarchivo: sí
- No partible: el campo, el texto y su estilo se prueban juntos en la tarjeta
- CA: RACHA-OBJETIVO CA9
- Pruebas: `node --test --test-name-pattern="RACHA-OBJETIVO CA9" test/objetivo-ui.test.js`
- Hecho cuando: la tarjeta muestra «60 % de 10 días» con objetivo y nada sin él.
