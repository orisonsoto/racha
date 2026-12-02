---
id: RACHA-RECORD
phase: convergence
status: pass
---
# RACHA-RECORD — Convergencia

<!-- Generado por `spec.mjs trace` (tabla) + juicio del revisor Claude (abajo). -->

## Trazabilidad criterio → prueba
<!-- trace:begin -->
| CA | prueba (archivo:linea) | estado |
| --- | --- | --- |
| RACHA-RECORD CA1 | test/recordatorios.test.js:18 | pass |
| RACHA-RECORD CA2 | test/recordatorios.test.js:23 | pass |
| RACHA-RECORD CA3 | test/recordatorios.test.js:31 | pass |
| RACHA-RECORD CA4 | test/recordatorios.test.js:37 | pass |
| RACHA-RECORD CA5 | test/recordatorios.test.js:41 | pass |
| RACHA-RECORD CA6 | e2e/recordatorios.browser.spec.js:58 | pass |
| RACHA-RECORD CA7 | e2e/recordatorios.browser.spec.js:29 | pass |
<!-- trace:end -->

## Revisión contra la spec (revisor Claude)
Implementó: T1 claude (ticket escalada-RACHA-RECORD-T1), T2 llm-local (escalera; Claude corrigió import de alternarHoy y exports), T3 claude (ticket escalada-RACHA-RECORD-T3)
Revisor: ecc:typescript-reviewer · modelo: sonnet · escalón: 1
Revisado: 03e3144678c2 (2.ª pasada, tras los arreglos; la 1.ª fue f55eb5b4d7cc) · archivos: lib/recordatorios.js, server.js, public/recordatorios.js, public/index.html, public/app.js, test/recordatorios.test.js
Pre-revisión: orq2-code omitida: no se ejecutó; el revisor sonnet revisa el diff entero

Resumen del revisor: sin hallazgos CRITICAL ni HIGH; sin regresion en server.js (rama /hoy con alternarHoy intacta); contrato PUT conforme a design.md; cliente conforme a CA7 (permiso por clic, 30 s, sessionStorage racha.avisados.<fecha>, texto de desactivadas); sin XSS ni secretos. VEREDICTO-REVISION: APPROVE.
Notas (MEDIUM/LOW, no bloquean):
- MEDIUM server.js ~141: cuerpo JSON literal `null` lanza TypeError y responde 500 en vez de 400 hora invalida.
- MEDIUM public/app.js ~201: si el POST funciona y el PUT falla, el reintento duplica el habito.
- LOW: sessionStorage es por pestana; `pendientes` de lib no se usa en el cliente (logica replicada con hechoHoy del API).
- MEDIUM test CA5: solo comprueba !includes('a'); un pendientes que devolviera siempre [] tambien pasaria (anadir aserciones positivas).
- LOW: sangria rota del bloque nuevo en server.js (cosmetico).
2.ª pasada (sonnet, diff 8775a0e..HEAD): las 3 notas MEDIUM quedan resueltas sin regresion (PUT con cuerpo no-objeto -> 400, T2 por escalera local; reintento reutiliza el habito creado, public/app.js; CA5 con aserciones positivas). E2E real de CA7 con Playwright 1.65.2 (chromium, reloj fijo, data/habitos.json restaurado); package.json con version exacta, solo local. Sin CRITICAL/HIGH. LOW: un cancelar tras un PUT fallido deja un habito sin hora; el reintento ignora cambios de nombre/color. VEREDICTO-REVISION: APPROVE.
Letra y espiritu de CA1-CA7: cumplidos; CA7 y el reintento de CA6 se prueban ahora en navegador real (e2e/recordatorios.browser.spec.js). Sin desviaciones que exijan actualizar la spec.

VEREDICTO: PASS
