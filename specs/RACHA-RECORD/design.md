---
id: RACHA-RECORD
level: MEDIUM
phase: design
status: approved
approved_by: PO
approved_at: 2026-12-02T15:44:45.342Z
approved_sha256: d68bd41f2e490e57b4962f101e5c8350173d932927f23510696782b537038ea8
approved_via: 
---
# RACHA-RECORD — Diseño

## Archivos afectados
- lib/recordatorios.js
- server.js
- public/recordatorios.js
- public/index.html
- public/app.js
- test/recordatorios.test.js

## Contratos
- `validarHora(h) -> boolean`: true si h === null o coincide con `/^([01]\d|2[0-3]):[0-5]\d$/`.
- `fijarHora(habitos, id, hora) -> Array`: copia con `hora` actualizada (null quita la hora); lanza `Error('hora invalida')` o `Error('no encontrado')`.
- `pendientes(habitos, hoy, ahoraHHMM, yaAvisados) -> string[]`: ids con hora no nula, hora <= ahoraHHMM (comparacion de texto), hoy no incluido en fechas e id no incluido en yaAvisados.
- `PUT /api/habitos/:id/hora` cuerpo `{"hora": "HH:MM" | null}` -> 200 habito; 400 `{error:"hora invalida"}`; 404 `{error:"no encontrado"}`; 400 `{error:"json invalido"}` si el cuerpo no es JSON.
- Exporta `module.exports = { validarHora, fijarHora, pendientes }`.

## Decisiones y restricciones
- Sin service worker (decision PO). public/recordatorios.js pide permiso al pulsar un boton (no al cargar), revisa cada 30 s con setInterval y guarda avisados en sessionStorage con clave `racha.avisados.<fecha>`.
- La comparacion HH:MM por texto es valida porque el formato tiene ancho fijo.

## Integración con lo existente
- server.js anade la ruta PUT junto a las de /api/habitos/:id y reutiliza leerHabitos/guardarHabitos.
- index.html anade input type="time" opcional en el dialogo y carga recordatorios.js; app.js envia la hora tras crear el habito.

## Ejemplos verificables
- pendientes([a{hora:"08:00",fechas:[]}, b{hora:"08:00",fechas:["2026-11-28"]}, c{hora:"09:00"}, d{}], "2026-11-28", "08:15", []) -> ["a"].
- validarHora("23:59") -> true; validarHora("24:00") -> false.

## Riesgos y rollback
- El navegador puede bloquear notificaciones: la UI lo indica. Rollback: revertir commit; el campo hora es opcional y no rompe datos.

## Comando de pruebas
- `node --test test/*.test.js`
