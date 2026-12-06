# RACHA-SERVER-IMPORTA — Relevo (aparcada 2026-12-06)

## Hecho
- Spec MEDIUM (requirements, design, tasks) con lint OK; G1-G3 selladas por MANDATO; `spec.mjs ready` en verde.
- Prueba en rojo `test/server-importa.test.js` (RACHA-SERVER-IMPORTA CA1), falla hoy como debe.
- Commit c403524 en `claude/racha-record`.

## Fallo medido de la escalera en la T1
- Solo intentó `local:local-code`: 1 intento, causa `prueba`, motivo `bloque-no-casa`, 0 tokens.
- Paró con `motivo: parar:prueba` y `siguiente: claude` sin probar `omni:orq2-code` ni `codex-h9`.
- Ticket: `C:\Users\oriso\.claude\state\escalada-RACHA-SERVER-IMPORTA-T1.json`.
- La T1 no está implementada.

## Siguiente paso
- Relanzar la T1 por la escalera (`node ~/.claude/scripts/escalera.mjs --spec specs/RACHA-SERVER-IMPORTA --task T1`) cuando la orquestación de H9 arregle `bloque-no-casa` y el salto de motor.
