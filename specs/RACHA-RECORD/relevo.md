# RACHA-RECORD — Relevo (aparcada 2026-12-05)

## Hecho
- T1-T5 implementadas en `claude/racha-record` (T1 local-code, T2-T3 orq2-code, T4 codex-h9, T5 Claude por ticket con AUTORIZO-JUSTIFY).
- Cuatro suites en verde (recordatorios, recordatorios-api, recordatorios-ui, backend).
- Trace CA1-CA7 completo en `convergence.md`; pre-revision orq2-code registrada.
- Duplicado de `lib/recordatorios.js` (escalera T3, intento 2, omni:orq2-code, commit e1ff28c) corregido en 6ddee8b y anotado como defecto de la orquestacion.

## Pendiente
- Revisor de tipo: bloqueado por orq-obligatoria ("Claude 87.5 % > 70 % de los tokens de la historia activa").
- Prueba de navegador del flujo principal: la exige `calidad.mjs` para tipo `web` (`~/.claude/calidad/minimos.json`: pruebas ["navegador"], nota "Probar en navegador el flujo principal."). Se detecta si el comando `Pruebas:` de una tarea o la ruta de un archivo de prueba contiene navegador, browser, playwright, cypress o puppeteer.
- Seguimiento aparte: RACHA-SERVER-IMPORTA (server.js redefine validarHora, fijarHora y pendientes); aparcada, ver specs/RACHA-SERVER-IMPORTA/relevo.md.

## Siguiente paso
1. El PO decide quien revisa (levantar orq-obligatoria para el revisor o revisor por otro motor) y quien escribe la prueba de navegador.
2. Con ambos: `calidad.mjs veredicto RACHA-RECORD`, segunda opinion JEV, dod-loop y PR.
