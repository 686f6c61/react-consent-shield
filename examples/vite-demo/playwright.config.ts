import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: process.env.DEMO_URL ?? 'http://127.0.0.1:8080',
    browserName: 'chromium',
    viewport: { width: 390, height: 844 },
  },
});
