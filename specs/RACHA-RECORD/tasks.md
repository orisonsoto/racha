---
id: RACHA-RECORD
level: MEDIUM
phase: tasks
status: approved
approved_by: PO
approved_at: 2026-12-02T15:48:13.676Z
approved_sha256: 7105955849c1892a1164859a58ce5f6283d66b37e76c6af41a57a4e053be4397
approved_via: mandato
---
# RACHA-RECORD — Tareas

Pruebas en rojo (Claude, `test/recordatorios.test.js`, nombres `RACHA-RECORD CAn: …`) previas a T1-T3. Orden: T1 → T2; T3 es independiente de T2 (archivos disjuntos).

## T1 · Logica pura de recordatorios
- Motor: codex-simple
- Depende de: —
- Archivos: lib/recordatorios.js
- tokens_est: 1500
- multiarchivo: no
- CA: RACHA-RECORD CA1, RACHA-RECORD CA2, RACHA-RECORD CA3, RACHA-RECORD CA4, RACHA-RECORD CA5
- Pruebas: `node --test test/recordatorios.test.js`
- Hecho cuando: validarHora, fijarHora y pendientes cumplen los contratos de design.md, inmutables, exportados con `module.exports = { validarHora, fijarHora, pendientes }`.

## T2 · Ruta PUT /api/habitos/:id/hora
- Motor: codex-standard
- Depende de: T1
- Archivos: server.js
- tokens_est: 2500
- multiarchivo: no
- CA: RACHA-RECORD CA6
- Pruebas: `node --test test/recordatorios-api.test.js`
- Hecho cuando: la ruta responde 200/400/404 segun design.md, persiste con leerHabitos/guardarHabitos y quita la hora con null.

## T3 · Cliente: hora en el dialogo y notificaciones
- Motor: codex-standard
- Depende de: T1
- Archivos: public/recordatorios.js, public/index.html, public/app.js
- tokens_est: 4500
- multiarchivo: sí — el input de hora, el modulo de avisos y el envio de la hora al crear solo funcionan juntos; no se parte para no dejar la UI a medias.
- CA: RACHA-RECORD CA7
- No partible: el input de hora, el modulo de avisos y el envio de la hora al crear solo funcionan juntos.
- Pruebas: `node --test test/recordatorios-ui.test.js`
- Hecho cuando: boton de permiso, revision cada 30 s con sessionStorage `racha.avisados.<fecha>`, aviso con el nombre del habito y texto "Notificaciones desactivadas" sin permiso.
