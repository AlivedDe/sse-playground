import { defineConfig, devices } from '@playwright/test';
import process from 'node:process';
const externalBaseUrl = process.env.E2E_BASE_URL;

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: process.env.CI ? 2 : undefined,

  timeout: 30_000,

  expect: {
    timeout: 5_000,
  },

  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
  ],

  use: {
    baseURL: externalBaseUrl ?? 'http://localhost:5173',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

  webServer: externalBaseUrl
    ? undefined
    : [
      {
        command:
          'dotnet run --project src/SsePlayground.Api --no-launch-profile --urls http://localhost:5000',
        cwd: '../backend',
        url: 'http://localhost:5000/api/health',
        timeout: 120_000,
        reuseExistingServer: false,
        env: {
          ASPNETCORE_ENVIRONMENT: 'Development',
        },
      },
      {
        command: 'npm run dev',
        cwd: '../frontend',
        url: 'http://localhost:5173/api/health',
        timeout: 60_000,
        reuseExistingServer: false,
      },
    ],
});
