import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

const envName = process.env.ENV || 'qa';
const envPath = path.resolve(__dirname, `.env.${envName}`);
const result = dotenv.config({ path: envPath });

console.log(`Running against environment: [${envName}]`);
console.log(`Looking for: ${envPath}`);
console.log(result.error ? `NOT LOADED: ${result.error.message}` : 'Env file loaded');


export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',

  use: {
    baseURL: process.env.BASE_URL,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});