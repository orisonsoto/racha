'use strict';

const { Date } = globalThis;

function calcularRacha(fechas, hoy) {
  if (!Array.isArray(fechas) || fechas.length === 0) {
    return { actual: 0, mejor: 0 };
  }

  const hoyNum = parsearDia(hoy);
  const diasUnicos = new Set();

  for (const fecha of fechas) {
    const dia = parsearDia(fecha);
    if (dia !== null && dia <= hoyNum) {
      diasUnicos.add(dia);
    }
  }

  const diasOrdenados = Array.from(diasUnicos).sort((a, b) => a - b);

  if (diasOrdenados.length === 0) {
    return { actual: 0, mejor: 0 };
  }

  let mejor = 1;
  let rachaActual = 1;

  for (let i = 1; i < diasOrdenados.length; i++) {
    if (diasOrdenados[i] === diasOrdenados[i - 1] + 1) {
      rachaActual += 1;
    } else {
      rachaActual = 1;
    }
    if (rachaActual > mejor) {
      mejor = rachaActual;
    }
  }

  let actual = 0;
  if (diasOrdenados.includes(hoyNum)) {
    actual = 1;
    for (let i = diasOrdenados.length - 2; i >= 0; i--) {
      if (diasOrdenados[i] === diasOrdenados[i + 1] - 1) {
        actual += 1;
      } else {
        break;
      }
    }
  } else if (diasOrdenados.includes(hoyNum - 1)) {
    actual = 1;
    for (let i = diasOrdenados.length - 2; i >= 0; i--) {
      if (diasOrdenados[i] === diasOrdenados[i + 1] - 1) {
        actual += 1;
      } else {
        break;
      }
    }
  }

  return { actual, mejor };
}

function parsearDia(fecha) {
  if (typeof fecha !== 'string') return null;
  const match = fecha.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  const [, y, m, d] = match;
  const year = parseInt(y, 10);
  const month = parseInt(m, 10);
  const day = parseInt(d, 10);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  try {
    const date = new Date(Date.UTC(year, month - 1, day));
    if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
      return null;
    }
    return Math.floor(date.getTime() / 86400000);
  } catch (e) {
    return null;
  }
}

module.exports = { calcularRacha };
