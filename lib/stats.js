'use strict';

const DIA = 86400000;
const VENTANA = 90;

function aMs(fecha) {
  const [y, m, d] = fecha.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}

function aTexto(ms) {
  return new Date(ms).toISOString().slice(0, 10);
}

function calendario90(habito, hoy) {
  const marcadas = new Set(habito.fechas);
  const fin = aMs(hoy);
  const celdas = [];
  for (let i = VENTANA - 1; i >= 0; i--) {
    const fecha = aTexto(fin - i * DIA);
    const estado = fecha < habito.creado ? 'antes' : marcadas.has(fecha) ? 'marcado' : 'vacio';
    celdas.push({ fecha, estado });
  }
  return celdas;
}

function mesesVentana(hoy) {
  const inicio = new Date(aMs(hoy) - (VENTANA - 1) * DIA);
  const fin = new Date(aMs(hoy));
  const meses = [];
  let y = inicio.getUTCFullYear();
  let m = inicio.getUTCMonth();
  while (y < fin.getUTCFullYear() || (y === fin.getUTCFullYear() && m <= fin.getUTCMonth())) {
    meses.push({ y, m });
    m += 1;
    if (m > 11) { m = 0; y += 1; }
  }
  return meses;
}

function cumplimientoMensual(habito, hoy) {
  const marcadas = new Set(habito.fechas);
  return mesesVentana(hoy).map(({ y, m }) => {
    const mes = y + '-' + String(m + 1).padStart(2, '0');
    const finMes = aTexto(Date.UTC(y, m + 1, 0));
    const desde = mes + '-01' > habito.creado ? mes + '-01' : habito.creado;
    const hasta = finMes < hoy ? finMes : hoy;
    if (hasta < desde) return { mes, pct: null };
    const validos = (aMs(hasta) - aMs(desde)) / DIA + 1;
    let hechos = 0;
    for (const f of marcadas) if (f >= desde && f <= hasta) hechos += 1;
    return { mes, pct: Math.round(100 * hechos / validos) };
  });
}

function estadisticas(habitos, hoy) {
  return habitos.map((h) => ({
    id: h.id,
    nombre: h.nombre,
    color: h.color,
    calendario: calendario90(h, hoy),
    meses: cumplimientoMensual(h, hoy)
  }));
}

module.exports = { calendario90, cumplimientoMensual, estadisticas };
