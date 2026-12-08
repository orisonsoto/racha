---
id: RACHA-NOTA
level: MEDIUM
tipo: web
phase: requirements
status: approved
approved_by: orisonsoto
approved_at: 2026-12-08T20:09:32.346Z
approved_sha256: f3c9865773cbec52614b910a28f195798b92252f098ad018358b471387536f4a
approved_via: mandato
---
# RACHA-NOTA · Nota al marcar un hábito

Idea del PO: Añadir una nota corta opcional al marcar un hábito como hecho y mostrarla en el historial.

## Comportamiento esperado (criterios de aceptación)
- **RACHA-NOTA CA1:** Given marco un hábito como hecho, When añado una nota corta opcional, Then la nota se muestra en el historial
- **RACHA-NOTA CA2:** Given lo que ya funcionaba antes de «Nota al marcar un hábito», When se usa igual que antes, Then sigue funcionando sin ningún cambio
- **RACHA-NOTA CA3:** Given las pruebas y las capturas de «Nota al marcar un hábito», When se revisan, Then no contienen datos reales de personas
- **RACHA-NOTA CA4:** Given el código de «Nota al marcar un hábito», When se revisa, Then no contiene importes ni precios fijos escritos a mano y un cobro futuro se conectaría por un único punto con la pasarela de pagos
- **RACHA-NOTA CA5:** Given el ejemplo de RACHA-NOTA CA1, When se compara el resultado con lo pedido, Then hace exactamente lo pedido, sin funciones de más ni de menos
- **RACHA-NOTA CA6:** Given entradas inesperadas (vacías, muy largas o con caracteres raros) en «Nota al marcar un hábito», When se envían, Then se rechazan con un mensaje claro y no se rompe nada ni se pierden datos
- **RACHA-NOTA CA7:** Given la pantalla de «Nota al marcar un hábito», When se revisa su apariencia, Then usa el diseño propio del proyecto y no una plantilla genérica
- **RACHA-NOTA CA8:** Given la historia terminada, When se entrega al PO, Then incluye una demostración funcionando, el informe de pruebas, la revisión de seguridad y un resumen de hasta 10 líneas
- **RACHA-NOTA CA9:** Given la nota «Corrí 5 km», When marco hoy el hábito con esa nota, Then el hábito queda marcado y la nota de hoy es «Corrí 5 km»
- **RACHA-NOTA CA10:** Given una nota vacía, solo espacios o ausente, When marco hoy el hábito, Then se marca sin nota, igual que antes
- **RACHA-NOTA CA11:** Given una nota de más de 140 caracteres o que no es texto, When se envía, Then se rechaza con 400 «nota invalida» y nada cambia
- **RACHA-NOTA CA12:** Given un día marcado con nota, When lo desmarco, Then la nota de ese día se borra
- **RACHA-NOTA CA13:** Given notas en varios días, When veo la tarjeta del hábito, Then el historial muestra las 5 notas más recientes con su fecha, de la más nueva a la más vieja

## Fuera de alcance
- Todo lo que no aparezca en el ejemplo CA1
- Casos poco comunes, mensajes de error especiales y mejoras que no estén en el ejemplo
- cuentas y permisos de usuarios finales

## Casos borde
- [SUPUESTO] Entrada vacía o fuera de rango en el ejemplo principal: se rechaza con un mensaje claro y no cambia datos

## Requisitos no funcionales
- [SUPUESTO] Textos visibles en español; sin datos reales ni secretos en pruebas, registros ni capturas
- [SUPUESTO] Esta historia sirve a un solo cliente: contradice la regla de la empresa de separar a los clientes y necesita la ratificación del PO
