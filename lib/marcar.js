'use strict';

const path = require('path');
const fs = require('fs');

function findIndex(habitos, id) {
    return habitos.findIndex(h => h.id === id);
}

function updateHabitFees(habitos, index, newFees) {
    return habitos.map((h, i) => {
        if (i === index) {
            return { ...h, fechas: newFees };
        }
        return h;
    });
}

function addFeeIfMissing(fees, fee) {
    if (fees.includes(fee)) {
        return fees;
    }
    const newFees = [...fees, fee];
    return newFees.sort((a, b) => {
        if (a < b) return -1;
        if (a > b) return 1;
        return 0;
    });
}

function removeFee(fees, fee) {
    return fees.filter(f => f !== fee);
}

function marcarHoy(habitos, id, hoy) {
    const index = findIndex(habitos, id);
    if (index === -1) {
        throw new Error('no encontrado');
    }
    const habit = habitos[index];
    const newFees = addFeeIfMissing(habit.fechas, hoy);
    return updateHabitFees(habitos, index, newFees);
}

function desmarcar(habitos, id, hoy) {
    const index = findIndex(habitos, id);
    if (index === -1) {
        throw new Error('no encontrado');
    }
    const habit = habitos[index];
    const newFees = removeFee(habit.fechas, hoy);
    return updateHabitFees(habitos, index, newFees);
}

function alternarHoy(habitos, id, hoy) {
    const index = findIndex(habitos, id);
    if (index === -1) {
        throw new Error('no encontrado');
    }
    const habit = habitos[index];
    const hasToday = habit.fechas.includes(hoy);
    if (hasToday) {
        return desmarcar(habitos, id, hoy);
    } else {
        return marcarHoy(habitos, id, hoy);
    }
}

module.exports = {
    marcarHoy,
    desmarcar,
    alternarHoy
};
