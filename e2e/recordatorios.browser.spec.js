'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { test, expect } = require('@playwright/test');

const DATA = path.join(__dirname, '..', 'data', 'habitos.json');
let respaldo;

const hab = (id, nombre, extra) => Object.assign(
  { id, nombre, color: '#ff6b6b', creado: '2026-11-01', fechas: [] }, extra || {});

test.beforeAll(() => {
  fs.mkdirSync(path.dirname(DATA), { recursive: true });
  respaldo = fs.existsSync(DATA) ? fs.readFileSync(DATA) : null;
});
test.afterAll(() => {
  if (respaldo === null) fs.rmSync(DATA, { force: true }); else fs.writeFileSync(DATA, respaldo);
});

// Registra cada `new Notification(...)` y fija el permiso desde la prueba.
const espiar = (permiso) => `
  window.__avisos = [];
  function Falsa(titulo, opciones) { window.__avisos.push({ titulo, opciones }); }
  Falsa.permission = ${JSON.stringify(permiso)};
  Falsa.requestPermission = async () => Falsa.permission;
  window.Notification = Falsa;
`;

test('RACHA-RECORD CA7: avisa una sola vez a la hora con el habito sin marcar', async ({ page }) => {
  fs.writeFileSync(DATA, JSON.stringify([
    hab('a', 'Leer', { hora: '08:00' }),
    hab('b', 'Correr', { hora: '08:00' }),
    hab('c', 'Sin hora'),
  ]));
  await page.addInitScript(espiar('granted'));
  await page.clock.install({ time: new Date(2026, 10, 28, 8, 15, 0) });
  await page.goto('/');
  await page.clock.runFor(1000);
  await expect.poll(() => page.evaluate(() => window.__avisos.map((a) => a.titulo).sort()))
    .toEqual(['Correr', 'Leer']);
  await page.clock.runFor(61000);
  const tras = await page.evaluate(() => window.__avisos.length);
  expect(tras, 'un solo aviso al dia por habito').toBe(2);
  const guardado = await page.evaluate(() => sessionStorage.getItem('racha.avisados.2026-11-28'));
  expect(JSON.parse(guardado).sort()).toEqual(['a', 'b']);
});

test('RACHA-RECORD CA7: sin permiso muestra "Notificaciones desactivadas" y no avisa', async ({ page }) => {
  fs.writeFileSync(DATA, JSON.stringify([hab('a', 'Leer', { hora: '08:00' })]));
  await page.addInitScript(espiar('denied'));
  await page.clock.install({ time: new Date(2026, 10, 28, 9, 0, 0) });
  await page.goto('/');
  await page.clock.runFor(31000);
  await expect(page.getByText('Notificaciones desactivadas')).toBeVisible();
  expect(await page.evaluate(() => window.__avisos.length)).toBe(0);
});

test('RACHA-RECORD CA6: si el PUT de la hora falla, reintentar no duplica el habito', async ({ page }) => {
  fs.writeFileSync(DATA, JSON.stringify([]));
  await page.addInitScript(espiar('granted'));
  let falla = true;
  await page.route('**/api/habitos/*/hora', (route) => {
    if (falla) return route.fulfill({ status: 500, contentType: 'application/json', body: '{"error":"boom"}' });
    return route.continue();
  });
  await page.goto('/');
  await page.click('#fab');
  await page.fill('#nombre', 'Meditar');
  await page.fill('#hora', '07:30');
  await page.click('#form button[type="submit"]');
  await expect(page.locator('#error')).not.toBeEmpty();
  falla = false;
  await page.click('#form button[type="submit"]');
  await expect(page.locator('#dlg')).not.toBeVisible();
  const lista = await (await page.request.get('/api/habitos')).json();
  expect(lista.filter((h) => h.nombre === 'Meditar')).toHaveLength(1);
  expect(lista[0].hora).toBe('07:30');
});
