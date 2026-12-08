'use strict';

module.exports = {
  exportar,
  validarImport,
  fusionar,
  normalizar
};

function exportar(habitos) {
  if (!Array.isArray(habitos)) return { version: 1, habitos: [] };
  return {
    version: 1,
    habitos: habitos.map(h => ({
      id: h.id,
      nombre: h.nombre,
      color: h.color,
      creado: h.creado,
      fechas: h.fechas ? [...h.fechas] : [],
      hora: h.hora !== undefined ? h.hora : null
    }))
  };
}

function validarImport(obj) {
  const errores = [];
  const isPlainObject = obj !== null && typeof obj === 'object' && Object.prototype.toString.call(obj) === '[object Object]';

  if (!isPlainObject) {
    errores.push('formato invalido');
    return { ok: false, errores };
  }

  if (obj.version !== 1) {
    errores.push('version no soportada');
  }

  if (!Array.isArray(obj.habitos)) {
    errores.push('habitos debe ser un array');
    return { ok: false, errores };
  }

  const ids = [];
  obj.habitos.forEach((h, i) => {
    if (typeof h !== 'object' || h === null || Array.isArray(h)) {
      errores.push(`habito ${i}: no es un objeto`);
      return;
    }

    if (!validarId(h.id)) errores.push(`habito ${i}: id invalido`);
    if (!validarNombre(h.nombre)) errores.push(`habito ${i}: nombre invalido`);
    if (!validarColor(h.color)) errores.push(`habito ${i}: color invalido`);
    if (!validarFechaCreado(h.creado)) errores.push(`habito ${i}: creado invalido`);
    if (!validarFechas(h.fechas)) errores.push(`habito ${i}: fechas invalidas`);
    if (!validarHora(h.hora)) errores.push(`habito ${i}: hora invalida`);

    if (validarId(h.id)) {
      if (ids.includes(h.id)) {
        errores.push(`habito ${i}: id repetido`);
      } else {
        ids.push(h.id);
      }
    }
  });

  return { ok: errores.length === 0, errores };
}

function fusionar(existentes, importados) {
  const result = [...existentes];
  const importadosArray = Array.isArray(importados) ? importados : [];
  
  importadosArray.forEach(h => {
    if (typeof h === 'object' && h !== null && !Array.isArray(h) && validarId(h.id)) {
      const idx = result.findIndex(e => e.id === h.id);
      if (idx !== -1) {
        result[idx] = normalizar(h);
      } else {
        result.push(normalizar(h));
      }
    }
  });

  return result;
}

function normalizar(habito) {
  return {
    id: habito.id,
    nombre: habito.nombre ? String(habito.nombre).trim() : '',
    color: habito.color,
    creado: habito.creado,
    fechas: Array.isArray(habito.fechas) ? [...habito.fechas] : [],
    hora: (habito.hora === null || habito.hora === undefined || !validarHora(habito.hora)) ? null : habito.hora
  };
}

function validarId(id) {
  if (typeof id !== 'string') return false;
  if (id.length < 1 || id.length > 100) return false;
  return true;
}

function validarNombre(nombre) {
  if (typeof nombre !== 'string') return false;
  const trimmed = nombre.trim();
  if (trimmed.length < 1 || trimmed.length > 40) return false;
  return true;
}

function validarColor(color) {
  if (typeof color !== 'string') return false;
  return /^#[0-9a-fA-F]{6}$/.test(color);
}

function validarFechaCreado(fecha) {
  if (typeof fecha !== 'string') return false;
  return validarFechaCalendario(fecha);
}

function validarFechas(fechas) {
  if (!Array.isArray(fechas)) return false;
  return fechas.every(f => typeof f === 'string' && validarFechaCalendario(f));
}

function validarHora(hora) {
  if (hora === null || hora === undefined) return true;
  if (typeof hora !== 'string') return false;
  if (!/^\d{2}:\d{2}$/.test(hora)) return false;
  const parts = hora.split(':');
  const h = parseInt(parts[0], 10);
  const m = parseInt(parts[1], 10);
  if (h < 0 || h > 23) return false;
  if (m < 0 || m > 59) return false;
  return true;
}

function validarFechaCalendario(fecha) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return false;
  const parts = fecha.split('-');
  const year = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10);
  const day = parseInt(parts[2], 10);

  if (month < 1 || month > 12) return false;
  if (day < 1) return false;

  const d = new Date(year, month - 1, day);
  return d.getFullYear() === year && d.getMonth() === (month - 1) && d.getDate() === day;
}