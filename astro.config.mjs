import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
	site: 'https://www.piitech.jp',
	// 旧サイトと同じ、末尾にスラッシュを付けない URL にする。
	// format が directory だと Cloudflare が /contact を /contact/ に転送する
	trailingSlash: 'never',
	build: { format: 'file' },
	integrations: [sitemap()],
	vite: { plugins: [tailwindcss()] }
});
