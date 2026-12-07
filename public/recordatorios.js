// Recordatorios del navegador (RACHA-RECORD T3). Ticket: escalada-RACHA-RECORD-T3.json
(() => {
  const claveDia = (fecha) => 'racha.avisados.' + fecha;

  const fechaLocal = (d) => d.getFullYear() + '-' +
    String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const horaLocal = (d) => String(d.getHours()).padStart(2, '0') + ':' +
    String(d.getMinutes()).padStart(2, '0');

  const leerAvisados = (fecha) => {
    try { return JSON.parse(sessionStorage.getItem(claveDia(fecha)) || '[]'); } catch (e) { return []; }
  };
  const guardarAvisados = (fecha, ids) => {
    try { sessionStorage.setItem(claveDia(fecha), JSON.stringify(ids)); } catch (e) { /* sin almacenamiento */ }
  };

  const estado = document.createElement('button');
  estado.type = 'button';
  estado.id = 'avisos';
  estado.className = 'avisos';

  function pintar() {
    if (!('Notification' in window) || Notification.permission === 'denied') {
      estado.textContent = 'Notificaciones desactivadas';
      estado.disabled = true;
    } else if (Notification.permission === 'default') {
      estado.textContent = 'Activar avisos';
      estado.disabled = false;
    } else {
      estado.textContent = 'Avisos activados';
      estado.disabled = true;
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const top = document.querySelector('.top');
    if (top) top.appendChild(estado);
    pintar();
  });

  estado.addEventListener('click', async () => {
    if ('Notification' in window) await Notification.requestPermission();
    pintar();
  });

  async function revisar() {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    const ahora = new Date();
    const hoy = fechaLocal(ahora);
    const hhmm = horaLocal(ahora);
    let habitos;
    try {
      const res = await fetch('/api/habitos');
      if (!res.ok) return;
      habitos = await res.json();
    } catch (e) { return; }
    const avisados = leerAvisados(hoy);
    const toca = habitos.filter((h) => h.hora && h.hora <= hhmm && !h.hechoHoy && !avisados.includes(h.id));
    toca.forEach((h) => {
      new Notification(h.nombre, { body: 'Aun no has marcado este habito hoy.' });
      avisados.push(h.id);
    });
    if (toca.length) guardarAvisados(hoy, avisados);
  }

  setInterval(revisar, 30000); // revision cada 30 s
  revisar();
})();
