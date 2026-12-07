'use strict';
// Ticket de escalada: ~/.claude/state/escalada-RACHA-RECORD-T1.json
const HORA = /^([01]\d|2[0-3]):[0-5]\d$/;

function validarHora(h) {
  return h === null || (typeof h === 'string' && HORA.test(h));
}

function fijarHora(habitos, id, hora) {
  if (!validarHora(hora)) throw new Error('hora invalida');
  if (!habitos.some((h) => h.id === id)) throw new Error('no encontrado');
  return habitos.map((h) => (h.id === id ? { ...h, hora } : h));
}

function pendientes(habitos, hoy, ahoraHHMM, yaAvisados) {
  return habitos
    .filter((h) => h.hora && h.hora <= ahoraHHMM &&
      !(h.fechas || []).includes(hoy) && !yaAvisados.includes(h.id))
    .map((h) => h.id);
}

module.exports = { validarHora, fijarHora, pendientes };
