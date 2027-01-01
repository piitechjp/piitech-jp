import { defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'piitech-jp',
		compatibilityDate: '2026-12-31',
		assets: { notFoundHandling: '404-page' },
		// 独自ドメインをつなぐと既定では止まるので、プレビューのために明示する
		previewUrls: true
	}
});
