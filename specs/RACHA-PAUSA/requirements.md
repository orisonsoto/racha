---
id: RACHA-PAUSA
level: MEDIUM
tipo: web
phase: requirements
status: approved
approved_by: orisonsoto
approved_at: 2026-12-08T20:09:30.364Z
approved_sha256: 1fc1b389269c4304f800a7f5b975505520011e81db6d086c28e6c7ebcb27dbf0
approved_via: mandato
---
# RACHA-PAUSA · Pausar un hábito

Idea del PO: Poder pausar un hábito unos días sin romper la racha: mientras está en pausa no cuenta como fallo y se ve marcado como en pausa.

## Comportamiento esperado (criterios de aceptación)
- **RACHA-PAUSA CA1:** Given tengo un hábito con racha, When lo pauso unos días, Then no cuenta como fallo, la racha no se rompe y se ve marcado como en pausa
- **RACHA-PAUSA CA2:** Given lo que ya funcionaba antes de «Pausar un hábito», When se usa igual que antes, Then sigue funcionando sin ningún cambio
- **RACHA-PAUSA CA3:** Given las pruebas y las capturas de «Pausar un hábito», When se revisan, Then no contienen datos reales de personas
- **RACHA-PAUSA CA4:** Given el código de «Pausar un hábito», When se revisa, Then no contiene importes ni precios fijos escritos a mano y un cobro futuro se conectaría por un único punto con la pasarela de pagos
- **RACHA-PAUSA CA5:** Given el ejemplo de RACHA-PAUSA CA1, When se compara el resultado con lo pedido, Then hace exactamente lo pedido, sin funciones de más ni de menos
- **RACHA-PAUSA CA6:** Given entradas inesperadas (vacías, muy largas o con caracteres raros) en «Pausar un hábito», When se envían, Then se rechazan con un mensaje claro y no se rompe nada ni se pierden datos
- **RACHA-PAUSA CA7:** Given la pantalla de «Pausar un hábito», When se revisa su apariencia, Then usa el diseño propio del proyecto y no una plantilla genérica
- **RACHA-PAUSA CA8:** Given la historia terminada, When se entrega al PO, Then incluye una demostración funcionando, el informe de pruebas, la revisión de seguridad y un resumen de hasta 10 líneas
- **RACHA-PAUSA CA9:** Given un hábito con marcas el 2026-12-08, 2026-12-09 y 2026-12-13 y una pausa del 2026-12-10 al 2026-12-12, When se calcula la racha el 2026-12-13, Then la racha actual es 3 (los días en pausa ni suman ni la rompen)
- **RACHA-PAUSA CA10:** Given hoy está dentro de una pausa del hábito, When se piden los hábitos, Then ese hábito trae enPausa verdadero y su tarjeta muestra la etiqueta «En pausa»
- **RACHA-PAUSA CA11:** Given una pausa con «hasta» anterior a «desde», de más de 30 días, que empieza antes de hoy o con fechas no válidas, When se envía, Then se rechaza con 400 y un mensaje claro y los datos no cambian
- **RACHA-PAUSA CA12:** Given un hábito en pausa, When se reanuda hoy, Then la pausa vigente termina ayer (o se elimina si empezaba hoy) y las pausas futuras se eliminan

## Fuera de alcance
- Todo lo que no aparezca en el ejemplo CA1
- Casos poco comunes, mensajes de error especiales y mejoras que no estén en el ejemplo
- cuentas y permisos de usuarios finales

## Casos borde
- [SUPUESTO] Entrada vacía o fuera de rango en el ejemplo principal: se rechaza con un mensaje claro y no cambia datos

## Requisitos no funcionales
- [SUPUESTO] Textos visibles en español; sin datos reales ni secretos en pruebas, registros ni capturas
- [SUPUESTO] Esta historia sirve a un solo cliente: contradice la regla de la empresa de separar a los clientes y necesita la ratificación del PO
