import { defineConfig, devices } from '@playwright/test';

const baseURL = 'http://localhost:4321';

export default defineConfig({
	testDir: './tests',
	forbidOnly: Boolean(process.env.CI),
	reporter: process.env.CI ? 'github' : 'list',
	use: { baseURL },
	projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
	// ビルド済みの dist を配信する。先に npm run build が要る
	webServer: { command: 'npm run preview', url: baseURL, reuseExistingServer: !process.env.CI }
});
