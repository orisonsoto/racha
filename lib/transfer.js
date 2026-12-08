'use strict';

const LIMITE_BYTES = 1024 * 1024;

function validarImport(obj) {
    // plain object check
    if (obj === null || typeof obj !== 'object' || Array.isArray(obj) || Object.prototype.toString.call(obj) !== '[object Object]') {
        throw new Error('formato invalido');
    }

    if (obj.version !== 1) {
        throw new Error('version no soportada');
    }

    if (!Array.isArray(obj.habitos)) {
        throw new Error('habitos requerido');
    }

    const habitos = obj.habitos;
    const idsSeen = new Set();

    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    const colorRegex = /^#[0-9a-fA-F]{6}$/;

    const result = habitos.map((hab, i) => {
        if (hab === null || typeof hab !== 'object' || Array.isArray(hab)) {
            throw new Error('habito invalido en posicion ' + i);
        }
        // id
        if (typeof hab.id !== 'string' || hab.id.length === 0 || hab.id.length > 100) {
            throw new Error('habito invalido en posicion ' + i);
        }
        if (idsSeen.has(hab.id)) {
            throw new Error('id duplicado: ' + hab.id);
        }
        idsSeen.add(hab.id);

        // nombre
        if (typeof hab.nombre !== 'string') {
            throw new Error('habito invalido en posicion ' + i);
        }
        const nombreTrim = hab.nombre.trim();
        if (nombreTrim.length < 1 || nombreTrim.length > 40) {
            throw new Error('habito invalido en posicion ' + i);
        }

        // color
        if (typeof hab.color !== 'string' || !colorRegex.test(hab.color)) {
            throw new Error('habito invalido en posicion ' + i);
        }

        // creado
        if (typeof hab.creado !== 'string' || !dateRegex.test(hab.creado)) {
            throw new Error('habito invalido en posicion ' + i);
        }

        // fechas
        if (!Array.isArray(hab.fechas)) {
            throw new Error('habito invalido en posicion ' + i);
        }
        const fechasCopy = hab.fechas.map((f, idx) => {
            if (typeof f !== 'string' || !dateRegex.test(f)) {
                throw new Error('habito invalido en posicion ' + i);
            }
            return f;
        });

        return {
            id: hab.id,
            nombre: nombreTrim,
            color: hab.color,
            creado: hab.creado,
            fechas: fechasCopy
        };
    });

    return result;
}

function fusionarPorId(actuales, importados) {
    const importMap = new Map();
    importados.forEach(item => {
        if (item && typeof item.id === 'string') {
            importMap.set(item.id, item);
        }
    });

    const resultado = [];
    const idsProcesados = new Set();

    actuales.forEach(act => {
        if (act && typeof act.id === 'string' && importMap.has(act.id)) {
            resultado.push(importMap.get(act.id));
            idsProcesados.add(act.id);
        } else if (act && typeof act.id === 'string') {
            resultado.push(act);
            idsProcesados.add(act.id);
        } else {
            // If the actual item has no id, just keep it as is
            resultado.push(act);
        }
    });

    importados.forEach(imp => {
        if (imp && typeof imp.id === 'string' && !idsProcesados.has(imp.id)) {
            resultado.push(imp);
            idsProcesados.add(imp.id);
        }
    });

    return resultado;
}

module.exports = {
    LIMITE_BYTES,
    validarImport,
    fusionarPorId
};