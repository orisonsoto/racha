---
id: RACHA-EXPORT
level: MEDIUM
phase: design
status: approved
approved_by: PO
approved_at: 2026-12-02T07:52:17.511Z
approved_sha256: 29bb719afd7311bedac0cad56d331794a8c374f70a531b79b7e273d6c6bdbe52
approved_via: mandato
---
# RACHA-EXPORT — Diseño

## Archivos afectados
- lib/exportar.js
- server.js
- public/exportar.js
- public/index.html
- test/exportar.test.js

## Contratos
- `exportar(habitos) -> {version: 1, habitos: Array}` (copia profunda).
- `validarImport(obj) -> {ok: boolean, errores: string[]}`. Reglas por habito i: id string no vacio; nombre string 1-40 tras trim; color `/^#[0-9a-fA-F]{6}$/`; creado y cada fecha `YYYY-MM-DD` de calendario real; hora ausente, null o `HH:MM` 00:00-23:59; ids unicos. Mensaje: `habito <i>: <campo> invalido`. Errores globales: `version invalida`, `habitos debe ser un array`.
- `fusionar(habitos, importados) -> {habitos: Array, anadidos: number, actualizados: number}`; orden: existentes en su orden y nuevos al final.
- `GET /api/export` -> 200 JSON con cabecera `Content-Disposition: attachment; filename="racha-export.json"`.
- `POST /api/import` -> 200 `{habitos, anadidos, actualizados}`; 400 `{error:"json invalido"}`; 400 `{error:"importacion invalida", errores}`; 413 `{error:"archivo demasiado grande"}` si supera 1048576 bytes.
- Exporta `module.exports = { exportar, validarImport, fusionar }`.
- `public/exportar.js`: `mensajeImport(status, cuerpo) -> string` (200: `Importacion correcta: <total> habitos`; otro: `Error al importar: <error>`). En navegador engancha el boton Exportar (`href="/api/export"` con `download`) y el input file oculto de Importar (`accept=".json"`; POST del texto a `/api/import` y muestra el mensaje). En Node exporta `{ mensajeImport }`.

## Decisiones y restricciones
- Todo o nada (decision PO): si validarImport no es ok no se escribe nada.
- Fusion por id (decision PO): el importado reemplaza al existente con el mismo id.

## Integración con lo existente
- server.js anade las dos rutas y reutiliza leerHabitos/guardarHabitos (escritura atomica).
- index.html anade botones Exportar e Importar (input file oculto) y carga exportar.js.

## Ejemplos verificables
- fusionar([a,b],[b2,c]) -> {habitos:[a,b2,c], anadidos:1, actualizados:1}.
- validarImport({version:1,habitos:[ok, {..color:"rojo"}]}) -> ok:false, errores:["habito 1: color invalido"].

## Riesgos y rollback
- Importar datos ajenos podria sobrescribir habitos con el mismo id: es la decision del PO. Rollback: revertir commit.

## Comando de pruebas
- `node --test test/*.test.js`
