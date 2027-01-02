import { defineConfig, devices } from '@playwright/test';

// 開発サーバー（4321）を開いたままでも、ビルド済みのサイトを確かめられるように分ける
const port = 4322;
const baseURL = `http://localhost:${port}`;

export default defineConfig({
	testDir: './tests',
	forbidOnly: Boolean(process.env.CI),
	reporter: process.env.CI ? 'github' : 'list',
	use: { baseURL },
	projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
	// ビルド済みのサイトを Cloudflare と同じ実行環境（workerd）で配信する。先に npm run build が要る
	webServer: {
		// AI のツールから実行すると Astro は裏で起動してすぐ終わる。--ignore-lock で前面に留める
		command: `npm run preview -- --port ${port} --ignore-lock`,
		url: baseURL,
		reuseExistingServer: false
	}
});
