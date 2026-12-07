---
id: RACHA-RECORD
level: MEDIUM
phase: tasks
status: approved
approved_by: PO
approved_at: 2026-12-05T08:37:08.262Z
approved_sha256: 213ef6378d9503733587bfb9a595f7e7c588df5b59e5fbf45a81d7a3c3426ebe
approved_via: 
---
# RACHA-RECORD — Tareas

Pruebas en rojo (Claude, `test/recordatorios.test.js`, nombres `RACHA-RECORD CAn: …`) previas a T1-T5. Orden: T1 → T2 → T3 (mismo archivo, una funcion por tarea, a la medida del local); T4 y T5 dependen de T3 y son independientes entre si (archivos disjuntos).

## T1 · validarHora
- Motor: llm-local
- Depende de: —
- Archivos: lib/recordatorios.js
- tokens_est: 500
- multiarchivo: no
- CA: RACHA-RECORD CA1
- Pruebas: `node --test --test-name-pattern="RACHA-RECORD CA1:" test/recordatorios.test.js`
- Hecho cuando: validarHora cumple su contrato de design.md y el archivo exporta `module.exports = { validarHora }`.

## T2 · fijarHora
- Motor: llm-local
- Depende de: T1
- Archivos: lib/recordatorios.js
- tokens_est: 600
- multiarchivo: no
- CA: RACHA-RECORD CA2, RACHA-RECORD CA3
- Pruebas: `node --test --test-name-pattern="RACHA-RECORD CA[23]:" test/recordatorios.test.js`
- Hecho cuando: fijarHora devuelve copia inmutable o lanza 'hora invalida'/'no encontrado' segun design.md y se añade al export.

## T3 · pendientes
- Motor: llm-local
- Depende de: T2
- Archivos: lib/recordatorios.js
- tokens_est: 600
- multiarchivo: no
- CA: RACHA-RECORD CA4, RACHA-RECORD CA5
- Pruebas: `node --test --test-name-pattern="RACHA-RECORD CA[45]:" test/recordatorios.test.js`
- Hecho cuando: pendientes cumple su contrato y el export final es `module.exports = { validarHora, fijarHora, pendientes }`.

## T4 · Ruta PUT /api/habitos/:id/hora
- Motor: codex-standard
- Depende de: T3
- Archivos: server.js
- tokens_est: 2500
- multiarchivo: no
- CA: RACHA-RECORD CA6
- Pruebas: `node --test test/recordatorios-api.test.js`
- Hecho cuando: la ruta responde 200/400/404 segun design.md, persiste con leerHabitos/guardarHabitos y quita la hora con null.

## T5 · Cliente: hora en el dialogo y notificaciones
- Motor: codex-standard
- Depende de: T3
- Archivos: public/recordatorios.js, public/index.html, public/app.js
- tokens_est: 4500
- multiarchivo: sí — el input de hora, el modulo de avisos y el envio de la hora al crear solo funcionan juntos; no se parte para no dejar la UI a medias.
- CA: RACHA-RECORD CA7
- No partible: el input de hora, el modulo de avisos y el envio de la hora al crear solo funcionan juntos.
- Pruebas: `node --test test/recordatorios-ui.test.js`
- Hecho cuando: boton de permiso, revision cada 30 s con sessionStorage `racha.avisados.<fecha>`, aviso con el nombre del habito y texto "Notificaciones desactivadas" sin permiso.
