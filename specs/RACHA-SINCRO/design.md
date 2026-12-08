---
id: RACHA-SINCRO
level: MEDIUM
phase: design
status: approved
approved_by: orisonsoto
approved_at: 2026-12-08T20:10:03.764Z
approved_sha256: 716f5797ec3abd03f4a3343071c74f82bcebaf2704f4886ea5f158de74084784
approved_via: mandato
---
# RACHA-SINCRO — Diseño

## Archivos afectados
- lib/exportar.js
- lib/transfer.js
- lib/rutas-transfer.js
- test/sincro.test.js
- test/sincro-api.test.js

## Contratos
- `exportar(habitos)` incluye en cada hábito `pausas` (copia, `[]` si falta) y `notas` (copia, `{}` si falta).
- `validarImport(obj)` acepta `pausas` y `notas` opcionales: cada pausa con `desde`/`hasta` de calendario válidas y `hasta >= desde`; cada nota con clave fecha válida y texto de hasta 140 caracteres. Un error en cualquier hábito rechaza el archivo entero.
- La normalización y `fusionarPorId` conservan `pausas` y `notas` (faltan → `[]` / `{}`).
- `POST` de importación existente: 400 `{error}` sin escribir nada si la validación falla.

## Decisiones y restricciones
- Reutiliza los formatos de RACHA-PAUSA y RACHA-NOTA. Para importar no exige `desde >= hoy`: una pausa pasada sigue siendo válida.
- Compatibilidad hacia atrás: los archivos sin estos campos se importan como antes.
- Sin cuentas: herramienta local de un solo usuario (P6=D, P8=C).

## Integración con lo existente
- Toca solo el flujo de exportar e importar; las pausas y notas ya viven en data/habitos.json desde RACHA-PAUSA y RACHA-NOTA.
- Depende de que RACHA-PAUSA y RACHA-NOTA estén fusionadas en main.

## Ejemplos verificables
- exportar([{id:"a",nombre:"Leer",color:"#112233",creado:"2026-12-01",fechas:[],pausas:[{desde:"2026-12-10",hasta:"2026-12-12"}],notas:{"2026-12-08":"b"}}]) incluye esas pausas y notas.
- Importar un hábito sin pausas ni notas -> pausas [] y notas {}.
- Importar una pausa {desde:"2026-12-12",hasta:"2026-12-10"} -> 400 y datos sin cambios.

## Riesgos y rollback
- Si `validarImport` se vuelve más estricto podría rechazar archivos viejos: CA11 lo cubre. Rollback: revertir el commit.

## Comando de pruebas
- `node --test test/*.test.js`
