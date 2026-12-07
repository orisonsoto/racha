---
id: RACHA-STATS
level: MEDIUM
phase: design
status: approved
approved_by: PO
approved_at: 2026-12-02T07:35:11.151Z
approved_sha256: b768223697a2411cc25e004d18be8d5f843df3b94a01aba275fa2244cc4bc04c
approved_via: 
---
# RACHA-STATS — Diseño

## Archivos afectados
- lib/stats.js
- server.js
- public/stats.html
- public/stats.js
- public/index.html
- public/styles.css
- test/stats.test.js

## Contratos
- `calendario90(habito, hoy) -> Array<{fecha: 'YYYY-MM-DD', estado: 'marcado'|'vacio'|'antes'}>` de longitud 90, del dia hoy-89 a hoy. "antes" si fecha < habito.creado.
- `cumplimientoMensual(habito, hoy) -> Array<{mes: 'YYYY-MM', pct: number|null}>` para cada mes que toca la ventana de 90 dias, en orden. Dias validos del mes = dias entre max(inicio de mes, creado) y min(fin de mes, hoy). pct = Math.round(100 * marcados / validos); null si validos = 0.
- `estadisticas(habitos, hoy) -> Array<{id, nombre, color, calendario, meses}>`.
- `GET /api/stats` -> 200 `application/json` con `estadisticas(habitos, hoy)`; 500 `{error}` si los datos estan corruptos.
- Exporta `module.exports = { calendario90, cumplimientoMensual, estadisticas }`.

## Decisiones y restricciones
- Aritmetica de fechas con `Date.UTC` sobre texto YYYY-MM-DD para evitar saltos por horario de verano.
- La pagina /stats es estatica (stats.html + stats.js) y consume /api/stats; sin librerias de graficos: rejilla CSS de 7 filas (dias) por 13 columnas (semanas).

## Integración con lo existente
- server.js anade la ruta GET /api/stats junto a /api/habitos y reutiliza leerHabitos y la funcion de "hoy" existente.
- index.html anade en la cabecera el enlace `<a href="/stats.html">Estadisticas</a>`.

## Ejemplos verificables
- creado 2026-08-01, hoy 2026-11-28 -> calendario[0].fecha = "2026-08-31", calendario[89].fecha = "2026-11-28".
- creado 2026-11-01, 14 fechas en noviembre, hoy 2026-11-28 -> {mes:"2026-11", pct:50}.
- creado 2026-09-10, fechas ["2026-09-10"], hoy 2026-11-28 -> 2026-08:null, 2026-09:5, 2026-10:0, 2026-11:0.

## Riesgos y rollback
- Errores de zona horaria en limites de mes: se prueban limites. Rollback: revertir el commit; no hay cambios de datos.

## Comando de pruebas
- `node --test test/*.test.js`
