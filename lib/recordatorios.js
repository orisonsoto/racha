'use strict';

'use strict';

// lib/recordatorios.js

/**
 * Valida si una cadena de hora cumple con el formato HH:MM o es null.
 *
 * @param {string|null} h - La cadena de hora a validar.
 * @returns {boolean} true si es válida o null, false en otro caso.
 */
function validarHora(h) {
  if (h === null) {
    return true;
  }
  if (typeof h !== 'string') {
    return false;
  }
  const regex = /^([01]\d|2[0-3]):[0-5]\d$/;
  return regex.test(h);
}

/**
 * Actualiza la hora de un hábito dentro del array sin mutar el original.
 *
 * @param {Array} habitos - Lista de hábitos.
 * @param {string} id - Id del hábito a actualizar.
 * @param {string|null} hora - Nueva hora (HH:MM) o null para eliminarla.
 * @returns {Array} Copia del array con el hábito actualizado.
 * @throws {Error} Si la hora es inválida o el id no existe.
 */
function fijarHora(habitos, id, hora) {
  if (!validarHora(hora)) {
    throw new Error('hora invalida');
  }

  const encontrado = habitos.some(h => h.id === id);
  if (!encontrado) {
    throw new Error('no encontrado');
  }

  // Creamos una nueva lista, copiando cada hábito; el que coincida recibe la nueva hora.
  return habitos.map(h => (h.id === id ? { ...h, hora } : { ...h }));
}

/**
 * Devuelve los ids de los hábitos cuyo recordatorio está pendiente.
 *
 * @param {Array} habitos - Lista de hábitos.
 * @param {string} hoy - Fecha actual (YYYY-MM-DD).
 * @param {string} ahoraHHMM - Hora actual (HH:MM).
 * @param {Array<string>} yaAvisados - IDs ya avisados.
 * @returns {string[]} IDs pendientes.
 */
function pendientes(habitos, hoy, ahoraHHMM, yaAvisados) {
  return habitos
    .filter(h => {
      // hora debe estar definida y ser <= a la hora actual
      if (h.hora == null) {
        return false;
      }
      if (h.hora > ahoraHHMM) {
        return false;
      }

      // la fecha de hoy no debe estar ya registrada
      if (Array.isArray(h.fechas) && h.fechas.includes(hoy)) {
        return false;
      }
      if (typeof h.fechas === 'string' && h.fechas === hoy) {
        return false;
      }

      // no debe estar en la lista de ya avisados
      if (yaAvisados.includes(h.id)) {
        return false;
      }

      return true;
    })
    .map(h => h.id);
}

module.exports = {
  validarHora,
  fijarHora,
  pendientes,
};

/**
 * Valida si una cadena de hora cumple con el formato HH:MM o es null.
 *
 * @param {string|null} h - La cadena de hora a validar.
 * @returns {boolean} true si es válida o null, false en otro caso.
 */
function validarHora(h) {
  if (h === null) {
    return true;
  }
  if (typeof h !== 'string') {
    return false;
  }
  const regex = /^([01]\d|2[0-3]):[0-5]\d$/;
  return regex.test(h);
}

/**
 * Actualiza la hora de un hábito dentro del array sin mutar el original.
 *
 * @param {Array} habitos - Lista de hábitos.
 * @param {string} id - Id del hábito a actualizar.
 * @param {string|null} hora - Nueva hora (HH:MM) o null para eliminarla.
 * @returns {Array} Copia del array con el hábito actualizado.
 * @throws {Error} Si la hora es inválida o el id no existe.
 */
function fijarHora(habitos, id, hora) {
  if (!validarHora(hora)) {
    throw new Error('hora invalida');
  }

  const encontrado = habitos.some(h => h.id === id);
  if (!encontrado) {
    throw new Error('no encontrado');
  }

  // Creamos una nueva lista, copiando cada hábito; el que coincida recibe la nueva hora.
  return habitos.map(h => (h.id === id ? { ...h, hora } : { ...h }));
}

/**
 * Devuelve los ids de los hábitos cuyo recordatorio está pendiente.
 *
 * @param {Array} habitos - Lista de hábitos.
 * @param {string} hoy - Fecha actual (YYYY-MM-DD).
 * @param {string} ahoraHHMM - Hora actual (HH:MM).
 * @param {Array<string>} yaAvisados - IDs ya avisados.
 * @returns {string[]} IDs pendientes.
 */
function pendientes(habitos, hoy, ahoraHHMM, yaAvisados) {
  return habitos
    .filter(h => {
      // hora debe estar definida y ser <= a la hora actual
      if (h.hora == null) {
        return false;
      }
      if (h.hora > ahoraHHMM) {
        return false;
      }

      // la fecha de hoy no debe estar ya registrada
      if (Array.isArray(h.fechas) && h.fechas.includes(hoy)) {
        return false;
      }
      if (typeof h.fechas === 'string' && h.fechas === hoy) {
        return false;
      }

      // no debe estar en la lista de ya avisados
      if (yaAvisados.includes(h.id)) {
        return false;
      }

      return true;
    })
    .map(h => h.id);
}

module.exports = {
  validarHora,
  fijarHora,
  pendientes,
};
