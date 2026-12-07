---
id: RACHA-TEMAS
level: MEDIUM
phase: design
status: approved
approved_by: PO
approved_at: 2026-12-07T07:50:23.981Z
approved_sha256: 9f0401c3de3ff92f0402babd20b8a5187620f648cc768272c4a091ab98a3d70b
approved_via: mandato
---
# RACHA-TEMAS — Diseño

## Archivos afectados
- public/temas.js
- public/index.html
- public/styles.css
- test/temas.test.js

## Contratos
- `TEMAS = ['oscuro', 'claro', 'aurora']`, `CLAVE = 'racha.tema'`.
- `temaValido(t) -> boolean`.
- `leerTema(storage) -> string`: valor guardado si es valido; si no, o si getItem lanza, `'oscuro'`.
- `guardarTema(storage, t) -> boolean`: true si t es valido y setItem no lanza.
- `aplicarTema(doc, t)`: pone `doc.documentElement.dataset.tema = t` (solo navegador).
- UMD: `module.exports = {...}` en Node; `window.Temas` en navegador.

## Decisiones y restricciones
- Variables CSS por `[data-tema="..."]` en styles.css; aurora usa un degradado con `@keyframes` y `background-size` animado.
- `@media (prefers-reduced-motion: reduce)` desactiva animaciones y transiciones.
- Script de temas.js cargado en <head> sin defer para aplicar el tema antes del pintado.

## Integración con lo existente
- El tema oscuro actual pasa a ser `[data-tema="oscuro"]` sin cambiar sus colores.
- index.html anade un <select id="tema"> en la cabecera.

## Ejemplos verificables
- leerTema({getItem: () => 'aurora'}) -> 'aurora'; leerTema({getItem: () => { throw new Error() }}) -> 'oscuro'.
- guardarTema(storageFalso, 'rosa') -> false.

## Riesgos y rollback
- Contraste insuficiente en claro: se revisa a mano. Rollback: revertir commit (sin datos).

## Comando de pruebas
- `node --test test/*.test.js`
