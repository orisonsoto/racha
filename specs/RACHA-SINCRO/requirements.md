---
id: RACHA-SINCRO
level: MEDIUM
tipo: datos
phase: requirements
status: approved
approved_by: orisonsoto
approved_at: 2026-12-08T20:09:36.203Z
approved_sha256: 30ee7862973446c3ee49c1c2ce144167be83a7d9aebf2a9b38b95976d68be345
approved_via: mandato
---
# RACHA-SINCRO · Pausas y notas en el servidor

Idea del PO: Que las pausas y las notas se guarden también en el servidor y se recuperen al importar.

## Comportamiento esperado (criterios de aceptación)
- **RACHA-SINCRO CA1:** Given tengo pausas y notas en mis hábitos, When se guardan también en el servidor y luego importo, Then recupero las pausas y las notas
- **RACHA-SINCRO CA2:** Given lo que ya funcionaba antes de «Pausas y notas en el servidor», When se usa igual que antes, Then sigue funcionando sin ningún cambio
- **RACHA-SINCRO CA3:** Given las pruebas y las capturas de «Pausas y notas en el servidor», When se revisan, Then no contienen datos reales de personas
- **RACHA-SINCRO CA4:** Given el código de «Pausas y notas en el servidor», When se revisa, Then no contiene importes ni precios fijos escritos a mano y un cobro futuro se conectaría por un único punto con la pasarela de pagos
- **RACHA-SINCRO CA5:** Given el ejemplo de RACHA-SINCRO CA1, When se compara el resultado con lo pedido, Then hace exactamente lo pedido, sin funciones de más ni de menos
- **RACHA-SINCRO CA6:** Given entradas inesperadas (vacías, muy largas o con caracteres raros) en «Pausas y notas en el servidor», When se envían, Then se rechazan con un mensaje claro y no se rompe nada ni se pierden datos
- **RACHA-SINCRO CA7:** Given la pantalla de «Pausas y notas en el servidor», When se revisa su apariencia, Then usa el diseño propio del proyecto y no una plantilla genérica
- **RACHA-SINCRO CA8:** Given la historia terminada, When se entrega al PO, Then incluye una demostración funcionando, el informe de pruebas, la revisión de seguridad y un resumen de hasta 10 líneas
- **RACHA-SINCRO CA9:** Given hábitos con pausas y notas, When exporto, Then el archivo incluye las pausas y las notas de cada hábito
- **RACHA-SINCRO CA10:** Given un archivo exportado con pausas y notas válidas, When lo importo, Then se recuperan las mismas pausas y notas en el servidor
- **RACHA-SINCRO CA11:** Given un archivo antiguo sin pausas ni notas, When lo importo, Then se importa como antes, con pausas [] y notas {}
- **RACHA-SINCRO CA12:** Given un archivo con alguna pausa o nota no válida, When lo importo, Then se rechaza entero con 400 y los datos no cambian
- **RACHA-SINCRO CA13:** Given pausas y notas guardadas, When se reinicia el servidor, Then siguen disponibles en GET /api/habitos

## Fuera de alcance
- Todo lo que no aparezca en el ejemplo CA1
- Casos poco comunes, mensajes de error especiales y mejoras que no estén en el ejemplo
- cuentas y permisos de usuarios finales

## Casos borde
- [SUPUESTO] Entrada vacía o fuera de rango en el ejemplo principal: se rechaza con un mensaje claro y no cambia datos

## Requisitos no funcionales
- [SUPUESTO] Textos visibles en español; sin datos reales ni secretos en pruebas, registros ni capturas
- [SUPUESTO] Esta historia sirve a un solo cliente: contradice la regla de la empresa de separar a los clientes y necesita la ratificación del PO
