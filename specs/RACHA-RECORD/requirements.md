---
id: RACHA-RECORD
level: MEDIUM
tipo: web
phase: requirements
status: approved
approved_by: PO
approved_at: 2026-12-02T07:35:12.465Z
approved_sha256: 9b3238d7fa85163fba49ab628ee181942bf54b7ed34b11da3000715efe62aeca
approved_via: 
---
# RACHA-RECORD · Recordatorios: hora opcional y notificacion del navegador — Requisitos

## Problema y usuario
Quien usa Racha olvida marcar sus habitos. Quiere fijar una hora por habito y recibir un aviso del navegador si a esa hora aun no lo ha marcado.

## Comportamiento esperado (criterios de aceptación)
- **RACHA-RECORD CA1:** Given los valores "07:30", "23:59", "00:00" y null When se llama validarHora Then devuelve true; y con "7:30", "24:00", "12:60", "abc" y 730 devuelve false.
- **RACHA-RECORD CA2:** Given un habito "a" sin hora When se llama fijarHora(habitos, "a", "08:00") Then devuelve un array nuevo con hora "08:00" en "a" y el array original no cambia.
- **RACHA-RECORD CA3:** Given un habito "a" When fijarHora con "25:00" Then lanza "hora invalida"; y con id inexistente lanza "no encontrado".
- **RACHA-RECORD CA4:** Given habitos a(hora "08:00", sin marcar hoy), b(hora "08:00", marcado hoy), c(hora "09:00"), d(sin hora) When pendientes(habitos, "2026-11-28", "08:15", []) Then devuelve ["a"].
- **RACHA-RECORD CA5:** Given el habito "a" ya avisado hoy When pendientes(habitos, "2026-11-28", "10:00", ["a"]) Then no incluye "a" (un solo aviso al dia).
- **RACHA-RECORD CA6:** Given un habito existente When PUT /api/habitos/:id/hora con {"hora":"08:00"} Then responde 200 con el habito actualizado y lo persiste; con {"hora":"8h"} responde 400 {error}; con id inexistente 404 {error}; con {"hora":null} quita la hora.
- **RACHA-RECORD CA7:** Given la pestana abierta y permiso de notificaciones concedido When llega la hora de un habito no marcado Then se muestra una notificacion con el nombre del habito; sin permiso, la UI muestra "Notificaciones desactivadas" y no avisa.

## Fuera de alcance
- Avisos con la pestana cerrada (service worker), repeticiones y varias horas por habito.

## Casos borde
- Habito sin campo hora (datos antiguos) se trata como null.
- La lista de avisados del dia se guarda en sessionStorage por fecha: recargar no repite avisos.
- Al cambiar de dia la lista de avisados se vacia.

## Requisitos no funcionales
- Logica pura e inmutable con fecha y hora inyectadas; sin dependencias npm; compatible con datos existentes (campo opcional).

## Preguntas al PO
- ¿Alcance de las notificaciones? Respondida por el PO 2026-11-28: solo con la pestana abierta, temporizador + Notification API.
- ¿Formato y repeticion? Respondida por el PO 2026-11-28: HH:MM local 24 h, un solo aviso al dia si no esta marcado; sin permiso no avisa y lo indica.
