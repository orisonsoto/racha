# Relevo RACHA-STATS
- Rama racha-stats-5e8b21, con origin/main fusionado. G1 y G2 selladas; G3 pendiente de la Main (MANDATO).
- tasks.md: T1 lib/stats.js (llm-omni, CA1-5), T2 ruta /api/stats (codex-standard, CA6), T3 stats.html/js + enlace + estilos (codex-standard, CA7).
- Pruebas en rojo, una por tarea: test/stats.test.js (T1), test/stats-api.test.js (T2), test/stats-ui.test.js (T3). Las 3 fallan por aserciones.
- `spec.mjs ready RACHA-STATS` solo falla por "tasks: sin aprobar" (G3). No se ejecuto `spec.mjs approve`.
- T2 y T3 tocan server.js e index.html/styles.css: NO empezar hasta que la Main avise de que RACHA-EXPORT-UI se fusiono.
- Siguiente tras el aviso: escalera T1..T3 (commit y push antes de cada una), suite completa, revisor sonnet, spec-converge, dod-loop, PR en borrador y aviso PR-LISTO.
