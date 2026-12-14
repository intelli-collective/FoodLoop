import { defineConfig } from '@playwright/test'

const port = Number(process.env.FOODLOOP_TEST_PORT ?? 4173)
if (!Number.isInteger(port) || port < 1024 || port > 65535) {
  throw new Error('FOODLOOP_TEST_PORT must be an integer between 1024 and 65535.')
}
const baseURL = `http://127.0.0.1:${port}`
const server = process.env.FOODLOOP_TEST_PREVIEW === '1' ? 'preview' : 'dev'
export default defineConfig({
  testDir: './e2e',
  use: {
    baseURL,
    viewport: { width: 390, height: 844 },
    trace: 'retain-on-failure',
    launchOptions: process.env.CHROMIUM_PATH
      ? { executablePath: process.env.CHROMIUM_PATH }
      : {},
  },
  webServer: {
    command: `npm run ${server} -- --host 127.0.0.1 --port ${port} --strictPort`,
    url: baseURL,
    reuseExistingServer: false,
  },
})
