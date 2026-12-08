---
id: RACHA-PAUSA
level: MEDIUM
phase: design
status: approved
approved_by: orisonsoto
approved_at: 2026-12-08T20:09:46.388Z
approved_sha256: 39944a6385108e6ad2548f4c1c5df6bcd7f88dec6054454feb186ffb7e79dbce
approved_via: mandato
---
# RACHA-PAUSA — Diseño

## Archivos afectados
- lib/pausa.js
- lib/racha-pausa.js
- lib/pausa-estado.js
- server.js
- public/app.js
- public/styles.css
- test/pausa.test.js
- test/racha-pausa.test.js
- test/pausa-estado.test.js
- test/pausa-api.test.js
- test/pausa-ui.test.js

## Contratos
- Dato: `habito.pausas: Array<{desde: 'YYYY-MM-DD', hasta: 'YYYY-MM-DD'}>`, ambos días incluidos; ausente equivale a `[]`.
- `validarPausa(pausa, hoy) -> {ok: true} | {ok: false, error: string}`: fechas de calendario válidas, `desde >= hoy`, `hasta >= desde`, como máximo 30 días.
- `enPausa(pausas, fecha) -> boolean`: verdadero si `fecha` cae dentro de alguna pausa.
- `rachaConPausas(fechas, pausas, hoy) -> {actual, mejor}`: como `calcularRacha`, pero un día en pausa sin marca es neutro (ni suma ni rompe). Si hoy no está marcado y no está en pausa, la racha actual se cuenta desde ayer (igual que hoy).
- `pausar(habitos, id, pausa, hoy) -> habitos` (nuevo arreglo; lanza `no encontrado` o el error de validación).
- `reanudar(habitos, id, hoy) -> habitos`: elimina las pausas con `desde > hoy`; la que contiene hoy se recorta a `hasta = ayer` o se elimina si `desde == hoy`.
- `POST /api/habitos/:id/pausa {desde, hasta}` -> 200 vista; 400 `{error}`; 404.
- `DELETE /api/habitos/:id/pausa` -> 200 vista (reanuda); 404.
- La vista de cada hábito añade `enPausa` y calcula `racha` con `rachaConPausas`.

## Decisiones y restricciones
- Funciones puras e inmutables; fechas con `Date.UTC` sobre texto YYYY-MM-DD.
- Un módulo y una función principal por archivo para que el modelo local pueda hacer cada tarea.
- Sin cuentas: herramienta local de un solo usuario (P6=D, P8=C).

## Integración con lo existente
- server.js añade la ruta de pausa junto a `/api/habitos/:id/hora` y cambia `vista()` para usar `rachaConPausas` y `enPausa`.
- public/app.js añade en cada tarjeta un botón «Pausar» (dos campos de fecha) o «Reanudar», y la etiqueta «En pausa».
- Riesgo de choque: RACHA-NOTA y RACHA-OBJETIVO también tocan server.js y app.js. Antes de su tarea de integración, cada carril se pone al día con main.

## Ejemplos verificables
- fechas ["2026-12-08","2026-12-09","2026-12-13"], pausas [{desde:"2026-12-10",hasta:"2026-12-12"}], hoy "2026-12-13" -> {actual: 3, mejor: 3}.
- Mismas fechas sin pausas -> {actual: 1, mejor: 2}.
- validarPausa({desde:"2026-12-10",hasta:"2026-12-09"}, "2026-12-08") -> {ok:false}.
- validarPausa({desde:"2026-12-10",hasta:"2027-01-20"}, "2026-12-08") -> {ok:false} (más de 30 días).
- reanudar con pausa {desde:"2026-12-05",hasta:"2026-12-20"} y hoy "2026-12-08" -> {desde:"2026-12-05",hasta:"2026-12-07"}.

## Riesgos y rollback
- Cambiar el cálculo de la racha podría alterar rachas existentes: CA2 y la prueba «sin pausas = calcularRacha» lo cubren. Rollback: revertir el commit; los datos antiguos siguen siendo válidos (sin `pausas`).

## Comando de pruebas
- `node --test test/*.test.js`
