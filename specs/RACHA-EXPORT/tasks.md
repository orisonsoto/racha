---
id: RACHA-EXPORT
level: MEDIUM
phase: tasks
status: approved
approved_by: PO
approved_at: 2026-12-02T13:14:52.585Z
approved_sha256: c06bdbd65b0dbb88d76f896a1df5b31863bd856d9f369f345b4953936fbeb043
approved_via: 
---
# RACHA-EXPORT — Tareas

## T1 · Funcion mensajeImport
- Motor: llm-local
- Depende de: —
- Archivos: public/exportar.js
- CA: RACHA-EXPORT CA8
- Pruebas: `node --test test/exportar-ui-script.test.js`
- Hecho cuando: public/exportar.js define solo mensajeImport(status, cuerpo) y la exporta en Node con `if (typeof module !== 'undefined') module.exports = { mensajeImport };` (menos de 1,5K tokens de salida); test/exportar-ui-script.test.js en verde.

## T2 · Enganche del navegador en exportar.js
- Motor: llm-local
- Depende de: T1
- Archivos: public/exportar.js
- CA: RACHA-EXPORT CA8
- Pruebas: `node --test test/exportar-ui-enganche.test.js`
- Hecho cuando: exportar.js anade engancharUi(doc, fetchFn) que escucha `change` en #importar-archivo, envia su texto por POST a /api/import y escribe mensajeImport en #importar-mensaje; en navegador la llama con document y fetch al cargar; la exporta junto a mensajeImport; T1 sigue en verde.

## T3 · Botones de exportar e importar en index.html
- Motor: llm-local
- Depende de: T2
- Archivos: public/index.html
- CA: RACHA-EXPORT CA8
- Pruebas: `node --test test/exportar-ui-html.test.js`
- Hecho cuando: index.html tiene el enlace Exportar (href /api/export, download), el boton Importar, el input file oculto #importar-archivo (accept .json), el elemento #importar-mensaje y carga exportar.js; node --test test/*.test.js sigue verde.
