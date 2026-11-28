'use strict';

const crypto = require('crypto');
const path = require('path');

/**
 * Crea un nuevo hábito.
 * @param {Array} habitos - Array de objetos hábito existentes.
 * @param {string} nombre - Nombre del hábito.
 * @param {string} color - Color en formato hex '#rrggbb'.
 * @param {string} hoy - Fecha actual en formato 'YYYY-MM-DD'.
 * @returns {{ habitos: Array, habito: Object }} Nuevo estado y el hábito creado.
 */
function crearHabito(habitos, nombre, color, hoy) {
    if (typeof nombre !== 'string') {
        throw new Error('nombre invalido');
    }

    const nombreTrimmed = nombre.trim();

    if (nombreTrimmed.length < 1 || nombreTrimmed.length > 40) {
        throw new Error('nombre invalido');
    }

    if (!/^#[0-9a-fA-F]{6}$/.test(color)) {
        throw new Error('color invalido');
    }

    const nombreLower = nombreTrimmed.toLowerCase();
    const existeDuplicado = habitos.some(h => h.nombre.toLowerCase() === nombreLower);

    if (existeDuplicado) {
        throw new Error('nombre duplicado');
    }

    const nuevoHabito = {
        id: crypto.randomUUID(),
        nombre: nombreTrimmed,
        color: color.toLowerCase(),
        creado: hoy,
        fechas: []
    };

    return {
        habitos: [...habitos, nuevoHabito],
        habito: nuevoHabito
    };
}

/**
 * Elimina un hábito por su ID.
 * @param {Array} habitos - Array de objetos hábito existentes.
 * @param {string} id - ID del hábito a eliminar.
 * @returns {Array} Nuevo array de hábitos sin el eliminado.
 */
function eliminarHabito(habitos, id) {
    const existe = habitos.some(h => h.id === id);

    if (!existe) {
        throw new Error('no encontrado');
    }

    return habitos.filter(h => h.id !== id);
}

module.exports = {
    crearHabito,
    eliminarHabito
};
