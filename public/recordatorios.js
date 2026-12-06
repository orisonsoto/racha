'use strict';
// RACHA-RECORD CA7: browser reminders for habits with a due time.
(() => {
  const hoy = () => new Date().toISOString().slice(0, 10);
  const ahora = () => new Date().toTimeString().slice(0, 5);
  const clave = () => 'racha.avisados.' + hoy();
  const avisados = () => JSON.parse(sessionStorage.getItem(clave()) || '[]');

  const revisar = (habitos) => {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    const ya = avisados();
    const fecha = hoy(), hhmm = ahora();
    const due = habitos().filter((h) => h.hora && h.hora <= hhmm
      && !(h.fechas || []).includes(fecha) && !ya.includes(h.id));
    due.forEach((h) => new Notification('Racha', { body: 'Toca: ' + h.nombre }));
    if (due.length) sessionStorage.setItem(clave(), JSON.stringify([...ya, ...due.map((h) => h.id)]));
  };

  const pintarEstado = (el) => {
    const ok = 'Notification' in window && Notification.permission === 'granted';
    el.textContent = ok ? 'Notificaciones activas' : 'Notificaciones desactivadas';
  };

  window.RachaRecordatorios = {
    iniciar(habitos) {
      const estado = document.getElementById('avisos-estado');
      const boton = document.getElementById('avisos-permiso');
      if (estado) pintarEstado(estado);
      if (boton) boton.addEventListener('click', async () => {
        if ('Notification' in window) await Notification.requestPermission();
        if (estado) pintarEstado(estado);
      });
      setInterval(() => revisar(habitos), 30000); // every 30 s
    },
  };
})();
