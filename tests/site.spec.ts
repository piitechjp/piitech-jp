import { expect, test } from '@playwright/test';

// 公開後も変えない URL。ページを足したらここに加える
const pages = [{ path: '/', title: '株式会社ぴいてっく' }];

for (const { path, title } of pages) {
	test(`${path} が開き、題名と正規 URL が正しい`, async ({ page }) => {
		const response = await page.goto(path);

		expect(response?.status()).toBe(200);
		await expect(page).toHaveTitle(title);
		await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
		await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
			'href',
			new URL(path, 'https://www.piitech.jp').href
		);
	});
}

test('存在しない URL は404ページになる', async ({ page }) => {
	const response = await page.goto('/does-not-exist');

	expect(response?.status()).toBe(404);
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('ページが見つかりませんでした');
});

test('サイト内のリンクが切れていない', async ({ page, baseURL }) => {
	const queue = new Set(pages.map(({ path }) => path));
	const queueLinks = async () => {
		const links = await page
			.locator('a[href]')
			.evaluateAll((anchors) => anchors.map((anchor) => (anchor as HTMLAnchorElement).href));
		for (const link of links) {
			const { origin, pathname } = new URL(link);
			if (origin === baseURL) queue.add(pathname);
		}
	};

	// 404ページは404を返すのが正しいので、中のリンクだけを調べる
	await page.goto('/does-not-exist');
	await queueLinks();

	const broken: string[] = [];
	// Set は走査中に足した要素も順に回る
	for (const path of queue) {
		const response = await page.goto(path);
		if (!response?.ok()) broken.push(path);
		await queueLinks();
	}

	expect(broken).toEqual([]);
});
