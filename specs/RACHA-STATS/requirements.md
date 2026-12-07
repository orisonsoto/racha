---
id: RACHA-STATS
level: MEDIUM
tipo: web
phase: requirements
status: approved
approved_by: orisonsoto
approved_at: 2026-12-01T17:18:15.527Z
approved_sha256: 3d224f635ce1ab4dd8f29d9bc5f54e97a0158072dfd6e7a1dc6b8096b786c58e
approved_via: 
---
# RACHA-STATS · Estadisticas: calendario de calor 90 dias y % mensual — Requisitos

## Problema y usuario
Quien usa Racha solo ve la racha actual y la semana; no puede ver su constancia a medio plazo. Necesita una pagina /stats con el historial de 90 dias y el % de cumplimiento por mes de cada habito.

## Comportamiento esperado (criterios de aceptación)
- **RACHA-STATS CA1:** Given un habito creado el 2026-08-01 y hoy 2026-11-28 When se llama calendario90(habito, "2026-11-28") Then devuelve 90 celdas ordenadas de "2026-08-31" a "2026-11-28".
- **RACHA-STATS CA2:** Given un habito con fechas ["2026-11-27"] y creado "2026-11-20" When se llama calendario90 con hoy "2026-11-28" Then la celda "2026-11-27" tiene estado "marcado", "2026-11-28" "vacio" y "2026-11-19" "antes".
- **RACHA-STATS CA3:** Given un habito creado el 2026-11-01 con 14 fechas en noviembre y hoy 2026-11-28 When se llama cumplimientoMensual Then el mes "2026-11" tiene pct 50 (14 de 28 dias).
- **RACHA-STATS CA4:** Given un habito creado el 2026-11-15 y hoy 2026-11-28 When se llama cumplimientoMensual Then los meses "2026-08", "2026-09" y "2026-10" tienen pct null y "2026-11" se calcula sobre 14 dias.
- **RACHA-STATS CA5:** Given un habito creado 2026-09-10 con 1 fecha el 2026-09-10 When cumplimientoMensual con hoy "2026-11-28" Then "2026-09" tiene pct 5 (1 de 21, redondeado) y la lista contiene exactamente los meses "2026-08", "2026-09", "2026-10" y "2026-11".
- **RACHA-STATS CA6:** Given dos habitos guardados When se hace GET /api/stats Then responde 200 con un array de 2 objetos {id,nombre,color,calendario,meses} y los datos guardados no se modifican.
- **RACHA-STATS CA7:** Given la app abierta When se pulsa el enlace "Estadisticas" de la cabecera Then se abre /stats con un calendario de calor y la lista de % mensuales por habito.

## Fuera de alcance
- Rangos configurables distintos de 90 dias, comparativas entre habitos y exportar graficos.

## Casos borde
- Habito creado hoy: 89 celdas "antes" y 1 "vacio" o "marcado".
- Fechas duplicadas o fuera de la ventana se ignoran.
- Sin habitos: GET /api/stats devuelve [] y la pagina muestra un mensaje vacio.

## Requisitos no funcionales
- Logica pura e inmutable con "hoy" inyectado; sin dependencias npm; fechas como texto YYYY-MM-DD calculadas en UTC; cada celda con title accesible (fecha y estado).

## Preguntas al PO
- ¿Que meses y como se calcula el %? Respondida por el PO 2026-11-28: los meses de la ventana de 90 dias, por habito; dias marcados / dias transcurridos del mes desde la creacion hasta hoy, entero redondeado; null si no hay dias validos.
