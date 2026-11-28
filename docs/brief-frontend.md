# Brief de diseño — frontend de Racha

Archivos: `public/index.html`, `public/styles.css`, `public/app.js`. Sin librerías, sin CDNs, sin build. JS vanilla (ES2022, sin módulos), `fetch` al mismo origen.

## Contrato de la API (ya implementada)
- `GET /api/habitos` → `200 [Habito]`
- `POST /api/habitos` body `{nombre, color}` → `201 Habito` | `400 {error}`
- `POST /api/habitos/:id/hoy` → alterna el día de hoy → `200 Habito`
- `DELETE /api/habitos/:id` → `204`
- `Habito = { id, nombre, color:'#rrggbb', creado, fechas:[...], hechoHoy:boolean, racha:{actual,mejor}, semana:[7 booleanos, índice 6 = hoy] }`

## index.html
- `lang="es"`, meta viewport, `<link rel="stylesheet" href="styles.css">`, `<script src="app.js" defer>`.
- `<header class="top">`: `<h1>Racha</h1>` + `<p id="resumen">` (p. ej. "3 de 5 hábitos hechos hoy").
- `<main id="tablero" class="tablero" aria-live="polite">` (las tarjetas las pinta app.js).
- `<p id="vacio" class="vacio" hidden>` con texto de estado vacío.
- `<button id="fab" class="fab" aria-label="Crear hábito">+</button>`.
- `<dialog id="dlg" class="dlg">` con `<form id="form">`: input `#nombre` (maxlength 40, required), `<div id="colores" class="colores">` (radios de color los pinta app.js), `<p id="error" class="error" role="alert">`, botones Cancelar (`#cancelar`, type=button) y Crear (submit).
- `<canvas id="confeti" class="confeti">`.

## styles.css
- Modo oscuro por defecto: variables en `:root` → `--bg:#0d0f14; --card:#171a22; --text:#eef0f6; --muted:#8a90a2; --radius:20px`. Fuente `system-ui`.
- Fondo del body con un degradado radial sutil morado/azul en una esquina.
- `.tablero`: grid `repeat(auto-fill, minmax(260px,1fr))`, gap 18px, padding 16px; max-width 1100px centrado.
- `.card`: usa la variable `--c` (color del hábito puesta inline por JS). Fondo `linear-gradient(135deg, color-mix(in srgb, var(--c) 55%, #171a22), #171a22 75%)`, borde 1px `color-mix(in srgb, var(--c) 40%, transparent)`, radius, padding 18px, sombra `0 10px 30px -12px var(--c)`. Hover: translateY(-3px). Al estar hecha (`.card.hecho`): glow más intenso.
- Layout de la tarjeta: arriba nombre + botón borrar (`.borrar`, discreto, ×); centro el anillo; abajo la llama + "N días" + "Mejor: M" y la fila de 7 puntos de la semana (`.semana`, punto `.dia` relleno con `.on` si true, el de hoy `.hoy` con borde).
- `.anillo` (SVG 120×120): círculo de fondo con trazo `#ffffff18`, círculo de progreso `.prog` con `stroke: var(--c)`, `stroke-width:10`, `stroke-linecap: round`, rotado -90° (transform-origin centro), `transition: stroke-dashoffset .8s cubic-bezier(.2,.8,.2,1)`. Texto central "X/7".
- El anillo va dentro de `button.marcar` (sin fondo ni borde, cursor pointer); `:active` scale(.95). Debajo un texto pequeño "Marcar hoy" / "¡Hecho hoy!".
- `.llama`: emoji 🔥 con `font-size: min(calc(1rem + var(--n) * 0.12rem), 3.2rem)`, animación `flicker` (escala/rotación leve, 1.2s infinite alternate); `.llama.apagada` (racha 0) → `filter: grayscale(1); opacity:.4; animation:none`.
- `.fab`: fijo abajo-derecha 24px, 62×62, circular, degradado `#ff7a18 → #af002d`, "+" blanco 32px, sombra, hover rotate(90deg).
- `.dlg`: fondo `--card`, texto claro, radius, sin borde; `::backdrop` oscuro con blur. Input oscuro. Radios de color (`input[type=radio]` con appearance none) como círculos de 32px con fondo del color; el `:checked` con anillo blanco.
- `.confeti`: `position:fixed; inset:0; pointer-events:none; z-index:50`.
- Responsive: en < 520px, una columna, header más compacto, fab 56px.
- `@media (prefers-reduced-motion: reduce)`: sin animaciones ni transiciones.

## app.js
- Paleta de 8 colores: `#ff6b6b #ffa94d #ffd43b #69db7c #38d9a9 #4dabf7 #9775fa #f783ac`.
- `api(path, opts)`: fetch con JSON; si `!res.ok` lanza Error con `error` del cuerpo; 204 → null.
- Estado: `let habitos = []`. `cargar()` → GET y `pintar()`.
- `pintar()`: vacía `#tablero` y crea una tarjeta por hábito **con `document.createElement`/`createElementNS` (SVG) y `textContent`** (nunca innerHTML con datos del usuario). `style.setProperty('--c', h.color)`, `--n` = racha actual. Clase `hecho` si `hechoHoy`.
  - Anillo: r=52, circunferencia `C = 2πr`; `stroke-dasharray = C`; `stroke-dashoffset` = `C * (1 - hechos/7)` donde hechos = número de true en semana. Para animarlo, crea con offset = C y en doble `requestAnimationFrame` asigna el valor final.
  - Click en `.marcar` → `POST /api/habitos/:id/hoy`; si el nuevo `hechoHoy` es true → `confeti(h.color, e.clientX, e.clientY)`; reemplaza el hábito en `habitos` con `map` (sin mutar) y `pintar()`.
  - Click en `.borrar` → `confirm('¿Borrar «nombre»?')` → DELETE → `cargar()`.
  - `#resumen`: "X de N hábitos hechos hoy" o "Crea tu primer hábito".
  - `#vacio.hidden = habitos.length > 0`.
- FAB abre `dlg.showModal()`, limpia `#error` y `#nombre`, lo enfoca, marca el primer color. Submit: `preventDefault`, POST con el color del radio marcado, cierra, `cargar()`; error → texto en `#error`. Cancelar cierra.
- `confeti(color, x, y)`: canvas a tamaño de ventana (devicePixelRatio), 120 partículas desde (x,y) con velocidad aleatoria hacia arriba, gravedad, rotación, colores = color del hábito + paleta; rectángulos 6×10; ~1.6 s con `requestAnimationFrame`, luego limpia. Si `matchMedia('(prefers-reduced-motion: reduce)').matches` no hace nada.
- Errores de red: muestra el mensaje en `#resumen`.
- Arranque: `cargar()` al cargar (el script va con defer).
