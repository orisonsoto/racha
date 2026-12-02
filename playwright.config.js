'use strict';
const { defineConfig } = require('@playwright/test');

const PORT = 3101;

module.exports = defineConfig({
  testDir: 'e2e',
  workers: 1,
  timeout: 30000,
  reporter: 'list',
  use: { baseURL: 'http://127.0.0.1:' + PORT },
  projects: [{ name: 'chromium', use: { browserName: 'chromium' } }],
  webServer: {
    command: 'node server.js',
    env: { PORT: String(PORT) },
    url: 'http://127.0.0.1:' + PORT + '/api/habitos',
    reuseExistingServer: false,
    timeout: 15000,
  },
});
