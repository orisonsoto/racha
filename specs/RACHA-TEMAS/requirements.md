---
id: RACHA-TEMAS
level: MEDIUM
tipo: web
phase: requirements
status: approved
approved_by: PO
approved_at: 2026-12-07T07:50:17.528Z
approved_sha256: fcdf4aa052bd76533189950136766bf96b6364014cad36b5b620c54701ec8bcd
approved_via: mandato
---
# RACHA-TEMAS · Temas: selector de 3 temas animados — Requisitos

## Problema y usuario
Quien usa Racha solo tiene el modo oscuro. Quiere elegir entre 3 temas visuales y que la eleccion se recuerde.

## Comportamiento esperado (criterios de aceptación)
- **RACHA-TEMAS CA1:** Given el modulo temas When se lee TEMAS Then es ["oscuro","claro","aurora"] y temaValido("claro") es true y temaValido("rosa") es false.
- **RACHA-TEMAS CA2:** Given un storage con "racha.tema" = "aurora" When se llama leerTema(storage) Then devuelve "aurora".
- **RACHA-TEMAS CA3:** Given un storage vacio, con valor "rosa" o cuyo getItem lanza When se llama leerTema Then devuelve "oscuro".
- **RACHA-TEMAS CA4:** Given un storage When guardarTema(storage, "claro") Then guarda "claro" en "racha.tema" y devuelve true; con "rosa" o un storage que lanza devuelve false.
- **RACHA-TEMAS CA5:** Given la app abierta When se elige "Claro" en el selector Then el elemento raiz del documento pasa a data-tema="claro", los colores cambian con una transicion suave y al recargar se mantiene "claro".
- **RACHA-TEMAS CA6:** Given prefers-reduced-motion: reduce When se activa "aurora" Then el fondo no se anima y no hay transiciones.

## Fuera de alcance
- Temas personalizados por el usuario y sincronizar el tema con el servidor.

## Casos borde
- localStorage bloqueado (modo privado): se usa "oscuro" sin errores en consola.
- El tema se aplica antes del primer pintado para evitar parpadeo.

## Requisitos no funcionales
- Contraste AA en los 3 temas; sin dependencias; logica testeable con node:test usando un storage falso.

## Preguntas al PO
- ¿Que temas y animacion? Respondida por el PO 2026-11-28: oscuro (por defecto), claro y aurora (degradado animado), transicion suave y respeto a prefers-reduced-motion.
