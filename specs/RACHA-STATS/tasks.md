---
id: RACHA-STATS
level: MEDIUM
phase: tasks
status: approved
approved_by: PO
approved_at: 2026-12-07T21:40:12.889Z
approved_sha256: a94e12764ba0827041eee997e553c2553b61066d0b142f925e9ecd6b1e026e0e
approved_via: mandato
---
# RACHA-STATS — Tareas

<!-- Unidades pequeñas (≤ ~5 archivos, completables por un agente en < 30 turnos). Orden = dependencias.
     Motor según la tabla de reparto global: codex-simple | codex-standard | codex-hard | llm-omni | llm-local | claude.
     "Pruebas" cita los CA que la tarea pone en verde y el comando exacto. -->

## T1 · Modulo lib/stats.js (logica pura)
- Motor: llm-omni
- Depende de: —
- Archivos: lib/stats.js, test/stats.test.js
- CA: RACHA-STATS CA1, RACHA-STATS CA2, RACHA-STATS CA3, RACHA-STATS CA4, RACHA-STATS CA5
- Pruebas: `node --test test/stats.test.js`
- Hecho cuando: lib/stats.js exporta calendario90, cumplimientoMensual y estadisticas (puras, inmutables, fechas con Date.UTC) y las pruebas CA1-CA5 pasan. No tocar server.js.

## T2 · Ruta GET /api/stats
- Motor: codex-standard
- Depende de: T1
- Archivos: server.js, test/stats-api.test.js
- CA: RACHA-STATS CA6
- Pruebas: `node --test test/stats-api.test.js`
- Hecho cuando: server.js responde GET /api/stats con 200 JSON de estadisticas(leerHabitos(DATA), hoy()), 500 {error} si los datos estan corruptos, sin escribir datos; prueba CA6 pasa. Bloqueada hasta que RACHA-EXPORT-UI se fusione (toca server.js).

## T3 · Pagina /stats.html y enlace
- Motor: codex-standard
- Depende de: T1, T2
- Archivos: public/stats.html, public/stats.js, public/index.html, public/styles.css, test/stats-ui.test.js
- CA: RACHA-STATS CA7
- Pruebas: `node --test test/stats-ui.test.js`
- No partible: pagina, script, enlace y estilos se acoplan; partirlos deja la UI rota entre tareas.
- Hecho cuando: index.html tiene `<a href="/stats.html">Estadisticas</a>` en la cabecera; stats.html carga stats.js, que consume /api/stats y pinta rejilla CSS 7x13 con title accesible por celda y lista de % mensuales, con mensaje vacio sin habitos; prueba CA7 y suite completa pasan. Bloqueada hasta que RACHA-EXPORT-UI se fusione (toca index.html).
