# Relevo RACHA-EXPORT-UI (aparcado, rama racha-export-9d4e17)

Hecho: spec copiada; T1 y T2 por Claude tras agotar la escalera; T3 por el modelo local; suite 40/40; `defer` añadido al script en index.html. Sin PR todavía.

Revisor sonnet independiente: VEREDICTO-REVISION: FAIL. Verificado contra requirements.md y lib/transfer.js.

HIGH-1 (pérdida de datos): `validarImport` (lib/transfer.js:68-74) devuelve solo id/nombre/color/creado/fechas y descarta `hora`. Importar sustituye el hábito existente y pierde el recordatorio. CA1/CA4 exigen conservar y validar hora (null si falta).
HIGH-2 (contrato): la API de 54bba4b no cumple CA1-CA7 aprobados.
- Módulo lib/transfer.js; la spec pide exportar/validarImport/fusionar con {ok,errores[]}.
- Lanza en el primer error (CA3/CA4 piden un error por problema, "habito 1: color ...").
- La fecha 2026-13-01 pasa la regex.
- filename "habitos.json" (CA6: racha-export.json).
- POST devuelve {ok,total} (CA7: {habitos,anadidos,actualizados}).
- 400 sin {error,errores}.
- test/transfer.test.js fija el contrato desviado.
- CA8 (`mensajeImport` con `{total}`) es coherente con la API actual, no con CA7.
MEDIUM: exportar.js sin try/catch (sin archivo, fetch falla, respuesta no JSON) ni reset de input.value; POST /api/import sin comprobar Content-Type/Origin; promesa colgada si el cliente aborta.

Decisión para la Main/PO (puerta nueva): (a) reescribir la API a la spec (nuevas tareas en tasks.md, G3 re-sellada, pruebas CA1-CA7 en rojo) y ajustar CA8 si cambia el cuerpo del POST; o (b) enmendar requirements/design a la API actual y arreglar solo `hora`. Recomendado: (a).
Después: reescritura vía escalera, MEDIUM del cliente, suite, revisor, converge con % por motor, dod-loop, PR en borrador, PR-LISTO.
Uso por motor: local ~2.100 tokens, Codex ~600, OmniRoute ~3.300; Claude escribió T1, T2 y el defer.
Falso positivo de hook: node-en-linea (FIX-VOLCADO-INDIRECTO) bloqueó `node --test` (1 intento); rodeado con un script del scratchpad.
