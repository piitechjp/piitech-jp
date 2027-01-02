import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
	site: 'https://www.piitech.jp',
	// 旧サイトと同じ、末尾にスラッシュを付けない URL にする。
	// format が directory だと Cloudflare が /contact を /contact/ に転送する
	trailingSlash: 'never',
	build: { format: 'file' },
	// 既定では画像変換（IMAGES）とセッション（KV）が Cloudflare に作られる。使わないので外す
	adapter: cloudflare({ imageService: 'compile' }),
	session: false,
	integrations: [sitemap()],
	vite: { plugins: [tailwindcss()] }
});
