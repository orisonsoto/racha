'use strict';

const fs = require('fs');
const path = require('path');

function leerHabitos(ruta) {
  if (!fs.existsSync(ruta)) {
    return [];
  }

  const contenido = fs.readFileSync(ruta, 'utf-8');
  let datos;

  try {
    datos = JSON.parse(contenido);
  } catch (e) {
    throw new Error('datos corruptos');
  }

  if (!Array.isArray(datos)) {
    return [];
  }

  return datos;
}

function guardarHabitos(ruta, habitos) {
  const contenido = JSON.stringify(habitos, null, 2);
  const rutaTmp = ruta + '.tmp';
  const directorio = path.dirname(ruta);

  fs.mkdirSync(directorio, { recursive: true });
  fs.writeFileSync(rutaTmp, contenido, 'utf-8');
  fs.renameSync(rutaTmp, ruta);

  return habitos;
}

module.exports = {
  leerHabitos,
  guardarHabitos
};
