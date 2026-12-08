---
id: RACHA-OBJETIVO
level: MEDIUM
phase: design
status: approved
approved_by: orisonsoto
approved_at: 2026-12-08T20:09:58.531Z
approved_sha256: 2f3f9817ed8e56c2e3c714943dcd3df6660b334ce3f3adb3897725db2e50d972
approved_via: mandato
---
# RACHA-OBJETIVO — Diseño

## Archivos afectados
- lib/objetivo.js
- lib/objetivo-estado.js
- server.js
- public/app.js
- public/styles.css
- test/objetivo.test.js
- test/objetivo-estado.test.js
- test/objetivo-api.test.js
- test/objetivo-ui.test.js

## Contratos
- Dato: `habito.objetivo: number|null` (entero de 1 a 365); ausente equivale a `null`.
- `validarObjetivo(valor) -> boolean`: `null` es válido (quita el objetivo); si no, entero de 1 a 365.
- `porcentajeObjetivo(fechas, objetivo) -> number|null`: `null` sin objetivo; si no, `Math.min(100, Math.round(100 * diasUnicos / objetivo))`.
- `fijarObjetivo(habitos, id, objetivo) -> habitos` (nuevo arreglo; lanza `no encontrado` u `objetivo invalido`).
- `PUT /api/habitos/:id/objetivo {objetivo}` -> 200 vista; 400 `{error:'objetivo invalido'}`; 404.
- La vista de cada hábito añade `objetivoPct`.

## Decisiones y restricciones
- Cuenta los días marcados en total (fechas únicas), no la racha.
- Funciones puras e inmutables; una función principal por archivo para el modelo local.
- Sin cuentas: herramienta local de un solo usuario (P6=D, P8=C).

## Integración con lo existente
- server.js añade la ruta junto a `/api/habitos/:id/hora`, con el mismo patrón.
- public/app.js añade en la tarjeta un campo numérico «Objetivo» y el texto «N % de M días».
- Riesgo de choque con RACHA-PAUSA y RACHA-NOTA en server.js y app.js: el carril se pone al día con main antes de T3.

## Ejemplos verificables
- porcentajeObjetivo(6 fechas distintas, 10) -> 60.
- porcentajeObjetivo(12 fechas distintas, 10) -> 100.
- porcentajeObjetivo(["2026-12-08","2026-12-08"], 4) -> 25.
- validarObjetivo(0) -> false; validarObjetivo(2.5) -> false; validarObjetivo(366) -> false; validarObjetivo(null) -> true.

## Riesgos y rollback
- Bajo riesgo: campo nuevo y opcional. Rollback: revertir el commit; los datos sin `objetivo` siguen siendo válidos.

## Comando de pruebas
- `node --test test/*.test.js`
