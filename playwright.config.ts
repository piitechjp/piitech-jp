import { defineConfig, devices } from '@playwright/test';

// 開発サーバー（4321）を開いたままでも、ビルド済みの dist を確かめられるように分ける
const port = 4322;
const baseURL = `http://localhost:${port}`;

export default defineConfig({
	testDir: './tests',
	forbidOnly: Boolean(process.env.CI),
	reporter: process.env.CI ? 'github' : 'list',
	use: { baseURL },
	projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
	// ビルド済みの dist を配信する。先に npm run build が要る
	webServer: {
		command: `npm run preview -- --port ${port}`,
		url: baseURL,
		reuseExistingServer: false
	}
});
