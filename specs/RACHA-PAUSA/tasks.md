---
id: RACHA-PAUSA
level: MEDIUM
phase: tasks
status: approved
approved_by: orisonsoto
approved_at: 2026-12-08T20:10:12.071Z
approved_sha256: f61157adc5a9767d4c0735ba3b0093f2a161e5f5834445ae4fc065dd75dcb152
approved_via: mandato
---
# RACHA-PAUSA — Tareas

## T1 · Validar pausa y saber si un día está en pausa
- Motor: llm-local
- Depende de: —
- Archivos: lib/pausa.js
- Símbolos: validarPausa, enPausa, aDia
- tokens_est: 900
- multiarchivo: no
- CA: RACHA-PAUSA CA10, RACHA-PAUSA CA11
- Pruebas: `node --test --test-name-pattern="RACHA-PAUSA CA1[01]" test/pausa.test.js`
- Hecho cuando: lib/pausa.js exporta validarPausa y enPausa (puras, con aDia como auxiliar) y las pruebas CA10 y CA11 pasan.

## T2 · Racha que respeta las pausas
- Motor: llm-local
- Depende de: T1
- Archivos: lib/racha-pausa.js
- Símbolos: rachaConPausas, diaNum, esNeutro
- tokens_est: 1200
- multiarchivo: no
- CA: RACHA-PAUSA CA9
- Pruebas: `node --test --test-name-pattern="RACHA-PAUSA CA9" test/racha-pausa.test.js`
- Hecho cuando: rachaConPausas cumple los ejemplos del diseño y, sin pausas, da lo mismo que calcularRacha.

## T3 · Pausar y reanudar un hábito
- Motor: llm-local
- Depende de: T1
- Archivos: lib/pausa-estado.js
- Símbolos: pausar, reanudar, ayer
- tokens_est: 1100
- multiarchivo: no
- CA: RACHA-PAUSA CA12
- Pruebas: `node --test --test-name-pattern="RACHA-PAUSA CA12" test/pausa-estado.test.js`
- Hecho cuando: pausar y reanudar devuelven un arreglo nuevo sin mutar la entrada y la prueba CA12 pasa.

## T4 · Rutas de pausa y vista en el servidor
- Motor: codex-standard
- Depende de: T1, T2, T3
- Archivos: server.js
- Símbolos: vista
- tokens_est: 2000
- multiarchivo: no
- CA: RACHA-PAUSA CA1
- Pruebas: `node --test --test-name-pattern="RACHA-PAUSA CA1:" test/pausa-api.test.js`
- Hecho cuando: POST y DELETE /api/habitos/:id/pausa funcionan según el contrato, la vista trae enPausa y racha con pausas, y la suite completa sigue en verde (CA2).

## T5 · Botón Pausar y etiqueta «En pausa»
- Motor: codex-standard
- Depende de: T4
- Archivos: public/app.js, public/styles.css
- Símbolos: pintarPausa
- tokens_est: 2000
- multiarchivo: sí
- No partible: el botón y su estilo se prueban juntos en la tarjeta
- CA: RACHA-PAUSA CA10
- Pruebas: `node --test --test-name-pattern="RACHA-PAUSA CA10" test/pausa-ui.test.js`
- Hecho cuando: la tarjeta muestra «Pausar»/«Reanudar» y la etiqueta «En pausa» cuando enPausa es verdadero.
