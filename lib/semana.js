'use strict';

const path = require('path');

/**
 * Calcula el progreso de la semana actual.
 * @param {string[]} fechas - Array de fechas en formato 'YYYY-MM-DD'.
 * @param {string} hoy - Fecha actual en formato 'YYYY-MM-DD'.
 * @returns {boolean[]} Array de 7 booleanos. Posicion 0 = hace 6 dias, Posicion 6 = hoy.
 */
function progresoSemana(fechas, hoy) {
    const fechasSet = new Set(fechas);
    const resultado = new Array(7).fill(false);

    // Convertir hoy a timestamp UTC para calculos
    const hoyParts = hoy.split('-');
    const hoyDate = new Date(Date.UTC(
        parseInt(hoyParts[0], 10),
        parseInt(hoyParts[1], 10) - 1,
        parseInt(hoyParts[2], 10)
    ));

    // Iterar de hace 6 dias hasta hoy
    for (let i = 0; i < 7; i++) {
        // Calcular la fecha de hace (6 - i) dias desde hoy
        const diasAtras = 6 - i;
        const fechaActual = new Date(hoyDate.getTime());
        fechaActual.setUTCDate(fechaActual.getUTCDate() - diasAtras);

        const fechaStr = fechaActual.toISOString().slice(0, 10);
        
        if (fechasSet.has(fechaStr)) {
            resultado[i] = true;
        }
    }

    return resultado;
}

module.exports = {
    progresoSemana
};
