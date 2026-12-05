// lib/recordatorios.js

/**
 * Valida si una cadena de hora cumple con el formato HH:MM.
 * @param {string} h - La cadena de hora a validar.
 * @returns {boolean}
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
 * Actualiza la hora de un hábito específico dentro del array de hábitos.
 * @param {Array} habitos - Array de objetos hábito.
 * @param {string} id - El ID del hábito a actualizar.
 * @param {string|null} hora - La nueva hora (formato HH:MM) o null para quitar.
 * @returns {Array} - Una copia del array de hábitos con la actualización.
 * @throws {Error} - Si la hora es inválida o el hábito no se encuentra.
 */
function fijarHora(habitos, id, hora) {
    if (!validarHora(hora)) {
        throw new Error('hora invalida');
    }

    const nuevoHabilitos = habitos.map(h => {
        if (h.id === id) {
            return { ...h, hora };
        }
        return h;
    });

    // Verificamos si se encontró el id. Si el array original y el nuevo tienen la misma longitud
    // y el mismo primer elemento (asumiendo IDs únicos y orden estable), podría ser insuficiente.
    // Mejor: buscar explícitamente.
    const encontrado = habitos.some(h => h.id === id);

    if (!encontrado) {
        throw new Error('no encontrado');
    }

    return nuevoHabilitos;
}

/**
 * Identifica los hábitos que están pendientes de recordatorio.
 * @param {Array} habitos - Array de objetos hábito.
 * @param {string} hoy - Fecha actual en formato YYYY-MM-DD.
 * @param {string} ahoraHHMM - Hora actual en formato HH:MM.
 * @param {Array<string>} yaAvisados - Array de IDs de hábitos ya avisados.
 * @returns {string[]} - Lista de IDs de hábitos pendientes.
 */
function pendientes(habitos, hoy, ahoraHHMM, yaAvisados) {
    return habitos
        .filter(h => {
            // Debe tener hora definida (no nula)
            if (h.hora === null || h.hora === undefined) {
                return false;
            }
            // La hora debe ser <= a la hora actual (comparación de texto es válida para HH:MM)
            if (h.hora > ahoraHHMM) {
                return false;
            }
            // La fecha de hoy NO debe estar incluida en las fechas del hábito (asumiendo que 'fechas' es un array o string)
            // Asumimos que h.fechas es un array de strings YYYY-MM-DD.
            if (Array.isArray(h.fechas)) {
                if (h.fechas.includes(hoy)) {
                    return false;
                }
            } else if (typeof h.fechas === 'string') {
                if (h.fechas === hoy) {
                    return false;
                }
            }
            // El ID no debe estar en yaAvisados
            if (yaAvisados.includes(h.id)) {
                return false;
            }
            return true;
        })
        .map(h => h.id);
}

module.exports = { validarHora, fijarHora, pendientes };
