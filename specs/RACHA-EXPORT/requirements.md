---
id: RACHA-EXPORT
level: MEDIUM
tipo: web
phase: requirements
status: approved
approved_by: PO
approved_at: 2026-12-02T07:52:11.118Z
approved_sha256: 1d0b62a3d56421739dad1b2e0d8d97b3e99102208123edf8a4136cfd574b89d5
approved_via: mandato
---
# RACHA-EXPORT · Exportar e importar habitos en JSON — Requisitos

## Problema y usuario
Quien usa Racha quiere guardar una copia de sus habitos y su historial, o llevarlos a otro equipo, sin perder datos.

## Comportamiento esperado (criterios de aceptación)
- **RACHA-EXPORT CA1:** Given dos habitos When se llama exportar(habitos) Then devuelve {version:1, habitos} con los dos habitos completos (fechas y hora) y el array original no cambia.
- **RACHA-EXPORT CA2:** Given un objeto {version:1, habitos:[h1, h2]} con habitos validos When se llama validarImport Then devuelve {ok:true, errores:[]}.
- **RACHA-EXPORT CA3:** Given un objeto cuyo habito en indice 1 tiene color "rojo" When se llama validarImport Then devuelve ok:false y un error que contiene "habito 1" y "color".
- **RACHA-EXPORT CA4:** Given version distinta de 1, habitos que no es array, ids repetidos, fecha "2026-13-01" u hora "25:00" When se llama validarImport Then devuelve ok:false con un error por cada problema.
- **RACHA-EXPORT CA5:** Given habitos existentes [a, b] e importados [b', c] When se llama fusionar Then devuelve [a, b', c]: a se conserva, b se actualiza con b' y c se anade; nada se borra.
- **RACHA-EXPORT CA6:** Given habitos guardados When GET /api/export Then responde 200 con Content-Disposition attachment; filename="racha-export.json" y el cuerpo de exportar.
- **RACHA-EXPORT CA7:** Given un cuerpo valido When POST /api/import Then responde 200 {habitos, anadidos, actualizados} y persiste; con un habito invalido responde 400 {error, errores} sin guardar nada; con mas de 1 MB responde 413.
- **RACHA-EXPORT CA8:** Given la app abierta When se carga index.html Then hay un boton "Exportar" que enlaza a /api/export y un boton "Importar" con un input file oculto que acepta .json; y Given una respuesta de /api/import When se llama mensajeImport(status, cuerpo) Then con 200 {total:3} devuelve "Importacion correcta: 3 habitos" y con 400 {error:"JSON invalido"} devuelve "Error al importar: JSON invalido".

## Fuera de alcance
- Otros formatos (CSV), cifrado del archivo, borrar habitos al importar.

## Casos borde
- Archivo vacio o JSON mal formado: 400 {error:"json invalido"}.
- Habito importado sin campo hora: se acepta como null.
- Importar el mismo archivo dos veces no duplica habitos (fusion por id).

## Requisitos no funcionales
- Importacion todo o nada; limite de 1 MB comprobado mientras se lee el cuerpo; mensajes de error en espanol con indice y motivo; sin dependencias npm.

## Preguntas al PO
- ¿Fusionar o reemplazar? Respondida por el PO 2026-11-28: fusionar por id, nada se borra.
- ¿Contenido y errores? Respondida por el PO 2026-11-28: {version:1, habitos} con historial y hora; todo o nada; limite 1 MB.
