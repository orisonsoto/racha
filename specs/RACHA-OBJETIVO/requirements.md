---
id: RACHA-OBJETIVO
level: MEDIUM
tipo: web
phase: requirements
status: approved
approved_by: orisonsoto
approved_at: 2026-12-08T20:09:34.293Z
approved_sha256: a2508b3fdd793d9a15db7cc959a708223a655f78d27172f21cbc74f731e26de9
approved_via: mandato
---
# RACHA-OBJETIVO · Objetivo de días por hábito

Idea del PO: Poder fijar un objetivo de días por hábito y mostrar el porcentaje alcanzado.

## Comportamiento esperado (criterios de aceptación)
- **RACHA-OBJETIVO CA1:** Given tengo un hábito, When fijo un objetivo de días, Then se muestra el porcentaje alcanzado
- **RACHA-OBJETIVO CA2:** Given lo que ya funcionaba antes de «Objetivo de días por hábito», When se usa igual que antes, Then sigue funcionando sin ningún cambio
- **RACHA-OBJETIVO CA3:** Given las pruebas y las capturas de «Objetivo de días por hábito», When se revisan, Then no contienen datos reales de personas
- **RACHA-OBJETIVO CA4:** Given el código de «Objetivo de días por hábito», When se revisa, Then no contiene importes ni precios fijos escritos a mano y un cobro futuro se conectaría por un único punto con la pasarela de pagos
- **RACHA-OBJETIVO CA5:** Given el ejemplo de RACHA-OBJETIVO CA1, When se compara el resultado con lo pedido, Then hace exactamente lo pedido, sin funciones de más ni de menos
- **RACHA-OBJETIVO CA6:** Given entradas inesperadas (vacías, muy largas o con caracteres raros) en «Objetivo de días por hábito», When se envían, Then se rechazan con un mensaje claro y no se rompe nada ni se pierden datos
- **RACHA-OBJETIVO CA7:** Given la pantalla de «Objetivo de días por hábito», When se revisa su apariencia, Then usa el diseño propio del proyecto y no una plantilla genérica
- **RACHA-OBJETIVO CA8:** Given la historia terminada, When se entrega al PO, Then incluye una demostración funcionando, el informe de pruebas, la revisión de seguridad y un resumen de hasta 10 líneas
- **RACHA-OBJETIVO CA9:** Given un hábito con 6 días marcados y objetivo 10, When se piden los hábitos, Then trae objetivoPct 60 y la tarjeta muestra «60 % de 10 días»
- **RACHA-OBJETIVO CA10:** Given días marcados iguales o mayores que el objetivo, When se calcula el porcentaje, Then es 100 (nunca más)
- **RACHA-OBJETIVO CA11:** Given un objetivo que no es entero, menor que 1 o mayor que 365, When se envía, Then se rechaza con 400 «objetivo invalido» y nada cambia
- **RACHA-OBJETIVO CA12:** Given un hábito con objetivo, When se envía objetivo null, Then se quita el objetivo y no se muestra porcentaje

## Fuera de alcance
- Todo lo que no aparezca en el ejemplo CA1
- Casos poco comunes, mensajes de error especiales y mejoras que no estén en el ejemplo
- cuentas y permisos de usuarios finales

## Casos borde
- [SUPUESTO] Entrada vacía o fuera de rango en el ejemplo principal: se rechaza con un mensaje claro y no cambia datos

## Requisitos no funcionales
- [SUPUESTO] Textos visibles en español; sin datos reales ni secretos en pruebas, registros ni capturas
- [SUPUESTO] Esta historia sirve a un solo cliente: contradice la regla de la empresa de separar a los clientes y necesita la ratificación del PO
