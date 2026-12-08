---
id: RACHA-NOTA
level: MEDIUM
phase: design
status: approved
approved_by: orisonsoto
approved_at: 2026-12-08T20:09:53.379Z
approved_sha256: 41431b2db9cdd87ceffd0cbff5e9e5d67cbb6e1f496f8f0e28fa4bfe8b7e9645
approved_via: mandato
---
# RACHA-NOTA — Diseño

## Archivos afectados
- lib/nota.js
- lib/nota-estado.js
- lib/nota-historial.js
- server.js
- public/app.js
- public/styles.css
- test/nota.test.js
- test/nota-estado.test.js
- test/nota-historial.test.js
- test/nota-api.test.js
- test/nota-ui.test.js

## Contratos
- Dato: `habito.notas: {[fecha 'YYYY-MM-DD']: string}`; ausente equivale a `{}`.
- `limpiarNota(valor) -> string|null`: `null` si es `undefined`, `null`, vacío o solo espacios; si no, el texto recortado.
- `validarNota(valor) -> {ok: true, nota: string|null} | {ok: false, error: 'nota invalida'}`: no texto o más de 140 caracteres tras recortar → error.
- `fijarNota(habitos, id, fecha, nota) -> habitos`: con `nota` null no cambia nada; si no, guarda `notas[fecha] = nota` (nuevo arreglo).
- `quitarNota(habitos, id, fecha) -> habitos`: elimina `notas[fecha]` si existe.
- `historialNotas(notas, n = 5) -> Array<{fecha, nota}>` ordenado de más nueva a más vieja, como máximo `n`.
- `POST /api/habitos/:id/hoy` acepta un cuerpo opcional `{nota}`: al marcar guarda la nota; al desmarcar borra la de hoy; 400 `{error:'nota invalida'}` sin cambios.
- La vista de cada hábito añade `historial: historialNotas(h.notas)`.

## Decisiones y restricciones
- Funciones puras e inmutables; una función principal por archivo para el modelo local.
- La nota se pinta con `textContent` (nunca `innerHTML`) para evitar inyección de HTML.
- Sin cuentas: herramienta local de un solo usuario (P6=D, P8=C).

## Integración con lo existente
- server.js lee el cuerpo opcional en la ruta `/hoy` existente, que hoy no lee cuerpo; un cuerpo vacío mantiene el comportamiento actual (CA2, CA10).
- public/app.js añade un campo de texto opcional junto al botón de marcar y la lista «Historial» en la tarjeta.
- Riesgo de choque con RACHA-PAUSA y RACHA-OBJETIVO en server.js y app.js: el carril se pone al día con main antes de T4.

## Ejemplos verificables
- validarNota("  Corrí 5 km ") -> {ok:true, nota:"Corrí 5 km"}.
- validarNota("   ") -> {ok:true, nota:null}.
- validarNota("x".repeat(141)) -> {ok:false, error:"nota invalida"}.
- historialNotas({"2026-12-01":"a","2026-12-08":"b","2026-12-05":"c"}) -> [{fecha:"2026-12-08",nota:"b"},{fecha:"2026-12-05",nota:"c"},{fecha:"2026-12-01",nota:"a"}].

## Riesgos y rollback
- Cambiar la ruta `/hoy` podría romper el marcado: CA2 y CA10 lo cubren. Rollback: revertir el commit; los datos sin `notas` siguen siendo válidos.

## Comando de pruebas
- `node --test test/*.test.js`
