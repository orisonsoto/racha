const PALETA = ['#ff6b6b', '#ffa94d', '#ffd43b', '#69db7c', '#38d9a9', '#4dabf7', '#9775fa', '#f783ac'];

const api = async (path, opts = {}) => {
  const res = await fetch(path, {
    headers: { 'Content-Type': 'application/json' },
    ...opts,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || 'Error en la operación');
  }
  if (res.status === 204) return null;
  return res.json();
};

const $ = (sel) => document.querySelector(sel);

const confeti = (color, x, y) => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const canvas = $('#confeti');
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  ctx.scale(dpr, dpr);

  const W = window.innerWidth;
  const H = window.innerHeight;
  const particles = [];
  const total = 120;

  for (let i = 0; i < total; i++) {
    particles.push({
      x, y,
      vx: (Math.random() - 0.5) * 15,
      vy: (Math.random() - 1) * 15 - 5,
      w: 6, h: 10,
      color: Math.random() > 0.5 ? color : PALETA[Math.floor(Math.random() * PALETA.length)],
      angle: Math.random() * 360,
      spin: (Math.random() - 0.5) * 10,
      life: 1,
    });
  }

  let raf;
  const loop = () => {
    ctx.clearRect(0, 0, W, H);
    let alive = false;
    particles.forEach(p => {
      if (p.life <= 0) return;
      alive = true;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.5;
      p.vx *= 0.96;
      p.angle += p.spin;
      p.life -= 0.008;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.angle * Math.PI) / 180);
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });

    if (alive) {
      raf = requestAnimationFrame(loop);
    } else {
      ctx.clearRect(0, 0, W, H);
    }
  };
  loop();
};

let habitos = [];

const renderCard = (h) => {
  const card = document.createElement('div');
  card.className = `card ${h.hechoHoy ? 'hecho' : ''}`;
  card.style.setProperty('--c', h.color);
  card.style.setProperty('--n', h.racha.actual);

  const C = 2 * Math.PI * 52;
  const hechos = h.semana.filter(Boolean).length;
  const offset = C * (1 - hechos / 7);

  card.innerHTML = `
    <div class="top">
      <span class="nombre"></span>
      <button class="borrar" aria-label="Borrar">&times;</button>
    </div>
    <button class="marcar" aria-label="Marcar hoy">
      <svg class="anillo" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="52" fill="none" stroke="#ffffff18" stroke-width="10" />
        <circle class="prog" cx="60" cy="60" r="52" fill="none" stroke="var(--c)" stroke-width="10" stroke-linecap="round" transform="rotate(-90 60 60)" stroke-dasharray="${C}" stroke-dashoffset="${C}" />
        <text x="60" y="60" text-anchor="middle" dy=".35em" fill="var(--text)" font-size="18" font-weight="bold">${hechos}/7</text>
      </svg>
      <span class="estado">${h.hechoHoy ? '¡Hecho hoy!' : 'Marcar hoy'}</span>
    </button>
    <div class="info">
      <div class="llama ${h.racha.actual === 0 ? 'apagada' : ''}">🔥 <span>${h.racha.actual}</span></div>
      <div class="mejor">Mejor: ${h.racha.mejor}</div>
      <div class="semana">
        ${h.semana.map((on, i) => `<div class="dia ${on ? 'on' : ''} ${i === 6 ? 'hoy' : ''}"></div>`).join('')}
      </div>
    </div>
  `;

  card.querySelector('.nombre').textContent = h.nombre;
  const prog = card.querySelector('.prog');
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      prog.style.strokeDashoffset = offset;
    });
  });

  card.querySelector('.marcar').addEventListener('click', async (e) => {
    try {
      const updated = await api(`/api/habitos/${h.id}/hoy`, { method: 'POST' });
      if (updated.hechoHoy) {
        confeti(updated.color, e.clientX, e.clientY);
      }
      habitos = habitos.map(x => x.id === updated.id ? updated : x);
      pintar();
    } catch (err) {
      $('#resumen').textContent = err.message;
    }
  });

  card.querySelector('.borrar').addEventListener('click', async () => {
    if (confirm(`¿Borrar «${h.nombre}»?`)) {
      try {
        await api(`/api/habitos/${h.id}`, { method: 'DELETE' });
        cargar();
      } catch (err) {
        $('#resumen').textContent = err.message;
      }
    }
  });

  return card;
};

const pintar = () => {
  const tablero = $('#tablero');
  tablero.innerHTML = '';
  habitos.forEach(h => tablero.appendChild(renderCard(h)));

  const hechosHoy = habitos.filter(h => h.hechoHoy).length;
  const resumen = $('#resumen');
  const vacio = $('#vacio');

  if (habitos.length === 0) {
    resumen.textContent = 'Crea tu primer hábito';
    vacio.hidden = false;
  } else {
    resumen.textContent = `${hechosHoy} de ${habitos.length} hábitos hechos hoy`;
    vacio.hidden = true;
  }
};

const cargar = async () => {
  try {
    habitos = await api('/api/habitos');
    pintar();
  } catch (err) {
    $('#resumen').textContent = err.message;
  }
};

const dlg = $('#dlg');
const form = $('#form');
const errorEl = $('#error');
const nombreInput = $('#nombre');

$('#fab').addEventListener('click', () => {
  dlg.showModal();
  errorEl.textContent = '';
  nombreInput.value = '';
  nombreInput.focus();
  const firstRadio = document.querySelector('input[name="color"]');
  if (firstRadio) firstRadio.checked = true;
});

$('#cancelar').addEventListener('click', () => dlg.close());

// Si el POST funciona y el PUT de la hora falla, el reintento reutiliza el habito ya creado.
let creadoId = null;
dlg.addEventListener('close', () => { creadoId = null; });

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const nombre = nombreInput.value.trim();
  const color = document.querySelector('input[name="color"]:checked')?.value;

  if (!nombre || !color) {
    errorEl.textContent = 'Nombre y color son obligatorios.';
    return;
  }

  try {
    if (!creadoId) {
      const creado = await api('/api/habitos', {
        method: 'POST',
        body: JSON.stringify({ nombre, color }),
      });
      creadoId = creado.id;
    }
    const hora = $('#hora').value;
    if (hora) {
      await api('/api/habitos/' + creadoId + '/hora', {
        method: 'PUT',
        body: JSON.stringify({ hora }),
      });
    }
    dlg.close();
    cargar();
  } catch (err) {
    errorEl.textContent = err.message;
  }
});

PALETA.forEach((c, i) => {
  const r = document.createElement('input');
  Object.assign(r, { type: 'radio', name: 'color', value: c, checked: i === 0 });
  r.style.background = c;
  r.setAttribute('aria-label', 'Color ' + c);
  $('#colores').appendChild(r);
});

cargar();
