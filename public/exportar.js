'use strict';

function mensajeImport(status, cuerpo) {
    if (status === 200) {
        return `Importacion correcta: ${cuerpo.total} habitos`;
    }
    return `Error al importar: ${cuerpo.error}`;
}

if (typeof module !== 'undefined') module.exports = { mensajeImport };
