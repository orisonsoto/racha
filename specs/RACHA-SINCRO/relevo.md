# Relevo RACHA-SINCRO (2026-12-08)

- Lote: docs/lotes/2026-12-08.md (en la rama racha-pausa-a1f3). G1 aprobado por el PO; G2 sellado por MANDATO.
- Rama: racha-sincro-d4e6 (desde origin/main dc3c3b6).
- G3: BLOQUEADO. tasks.md cambió tras su sello (comandos de prueba sin \b ni |) y el control no acepta volver a sellarlo desde la Main cliente: firma APRUEBO-G3 tecleada, con o sin @hash, da `motivo: forma`. Hallazgo anotado en .claude/carriles/cola.md para H9.
- Pruebas en rojo: aún no escritas; se escriben al abrir el carril, tras fusionar PAUSA y NOTA.
- Dependencias: RACHA-PAUSA y RACHA-NOTA fusionadas en main.
- Siguiente paso: con el G3 resellado, `spec.mjs ready RACHA-SINCRO` desde el worktree (no admite --dir) y abrir el carril con la escalera por tarea.
