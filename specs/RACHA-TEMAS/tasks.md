---
id: RACHA-TEMAS
level: MEDIUM
phase: tasks
status: approved
approved_by: PO
approved_at: 2026-12-07T07:50:30.244Z
approved_sha256: a1677be81e7189029c465d97f430b745f699623c743c555ee17e666f7dfbdd51
approved_via: mandato
---
# RACHA-TEMAS — Tareas

<!-- Unidades pequeñas (≤ ~5 archivos, completables por un agente en < 30 turnos). Orden = dependencias.
     Motor según la tabla de reparto global: codex-simple | codex-standard | codex-hard | llm-omni | llm-local | claude.
     "Pruebas" cita los CA que la tarea pone en verde y el comando exacto. -->

## T1 · Modulo temas.js (logica pura)
- Motor: codex-standard
- Depende de: —
- Archivos: public/temas.js, test/temas.test.js
- CA: RACHA-TEMAS CA1, RACHA-TEMAS CA2, RACHA-TEMAS CA3, RACHA-TEMAS CA4
- Pruebas: `node --test test/temas.test.js | tail -30`
- Hecho cuando: temas.js exporta TEMAS, CLAVE, temaValido, leerTema, guardarTema, aplicarTema (UMD) y las pruebas CA1-CA4 pasan.

## T2 · Selector y estilos de tema
- Motor: codex-standard
- Depende de: T1
- Archivos: public/index.html, public/styles.css, public/temas.js, test/temas.test.js
- CA: RACHA-TEMAS CA5, RACHA-TEMAS CA6
- Pruebas: `node --test test/temas.test.js | tail -30`
- No partible: el select, el atributo data-tema y las variables CSS se acoplan; partirlos deja la UI rota entre tareas.
- Hecho cuando: index.html carga temas.js en head sin defer y tiene select id="tema"; styles.css define los 3 temas con transicion, aurora animada y bloque prefers-reduced-motion; pruebas CA5-CA6 pasan.
