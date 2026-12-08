'use strict';

const ETIQUETA_ESTADO = { marcado: 'marcado', vacio: 'sin marcar', antes: 'antes de crear el habito' };

function elemento(tag, clase, texto) {
  const el = document.createElement(tag);
  if (clase) el.className = clase;
  if (texto !== undefined) el.textContent = texto;
  return el;
}

function pintarCalendario(calendario) {
  const rejilla = elemento('div', 'stats-rejilla');
  rejilla.setAttribute('role', 'img');
  rejilla.setAttribute('aria-label', 'Calendario de los ultimos 90 dias');
  for (const celda of calendario) {
    const c = elemento('span', 'stats-celda stats-' + celda.estado);
    c.title = celda.fecha + ': ' + (ETIQUETA_ESTADO[celda.estado] || celda.estado);
    rejilla.appendChild(c);
  }
  return rejilla;
}

function pintarMeses(meses) {
  const lista = elemento('ul', 'stats-meses');
  for (const m of meses) {
    const valor = m.pct === null ? 'sin datos' : m.pct + '%';
    lista.appendChild(elemento('li', '', m.mes + ': ' + valor));
  }
  return lista;
}

function pintarHabito(h) {
  const tarjeta = elemento('section', 'stats-habito');
  tarjeta.style.setProperty('--c', h.color);
  tarjeta.appendChild(elemento('h2', '', h.nombre));
  tarjeta.appendChild(pintarCalendario(h.calendario));
  tarjeta.appendChild(pintarMeses(h.meses));
  return tarjeta;
}

async function cargar() {
  const resumen = document.getElementById('stats-resumen');
  const lista = document.getElementById('stats-lista');
  try {
    const res = await fetch('/api/stats');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const datos = await res.json();
    if (datos.length === 0) {
      resumen.textContent = 'Todavia no hay habitos. Crea uno para ver tus estadisticas.';
      return;
    }
    resumen.textContent = 'Ultimos 90 dias y cumplimiento mensual por habito';
    for (const h of datos) lista.appendChild(pintarHabito(h));
  } catch (e) {
    resumen.textContent = 'No se pudieron cargar las estadisticas.';
  }
}

document.addEventListener('DOMContentLoaded', cargar);
