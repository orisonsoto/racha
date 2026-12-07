---
id: RACHA-SERVER-IMPORTA
level: MEDIUM
phase: requirements
tipo: servicio
status: approved
approved_by: PO
approved_at: 2026-12-06T01:06:57.378Z
approved_sha256: 3ea99e3f862add8c4f815782ec6394ea416a90df926b41fbfaaf506e94a385f5
approved_via: mandato
---
# RACHA-SERVER-IMPORTA — Requisitos

Seguimiento de RACHA-RECORD: server.js redefine validarHora, fijarHora y pendientes en vez de reutilizar lib/recordatorios.js.

## Criterios de aceptación
- **RACHA-SERVER-IMPORTA CA1:** Given server.js When se lee su codigo Then importa validarHora, fijarHora y pendientes con require('./lib/recordatorios') y no define ninguna de las tres; y las cuatro suites del proyecto siguen en verde.

## Fuera de alcance
- Cambiar el comportamiento de la ruta PUT /api/habitos/:id/hora.

## Casos borde
- server.js sigue exportando validarHora, fijarHora y pendientes en module.exports (las reexporta).

## Requisitos no funcionales
- Sin cambios en lib/recordatorios.js.
