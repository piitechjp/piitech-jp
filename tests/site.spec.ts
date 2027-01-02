import { expect, test } from '@playwright/test';

// 公開後も変えない URL。ページを足したらここに加える
const pages = [
	{ path: '/', title: '株式会社ぴいてっく' },
	{ path: '/services', title: '事業内容 | 株式会社ぴいてっく' },
	{ path: '/works', title: '運営サービス | 株式会社ぴいてっく' },
	{ path: '/company', title: '会社概要 | 株式会社ぴいてっく' },
	{ path: '/contact', title: 'お問い合わせ | 株式会社ぴいてっく' },
	{ path: '/public-notice', title: '電子公告 | 株式会社ぴいてっく' },
	{ path: '/privacy-policy', title: 'プライバシーポリシー | 株式会社ぴいてっく' }
];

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

test('スマホではボタンでメニューを開け閉めできる', async ({ page }) => {
	await page.setViewportSize({ width: 375, height: 667 });
	await page.goto('/');
	const button = page.getByRole('button', { name: 'メニュー' });
	const link = page.getByRole('navigation', { name: 'メインメニュー' }).getByRole('link', {
		name: 'お問い合わせ'
	});

	await expect(link).toBeHidden();
	await button.click();
	await expect(button).toHaveAttribute('aria-expanded', 'true');
	await expect(link).toBeVisible();
	await button.click();
	await expect(button).toHaveAttribute('aria-expanded', 'false');
	await expect(link).toBeHidden();

	await button.click();
	await page.keyboard.press('Escape');
	await expect(link).toBeHidden();
	await expect(button).toBeFocused();
});

test('メニューを開いたまま幅を広げると、横並びに戻る', async ({ page }) => {
	await page.setViewportSize({ width: 375, height: 667 });
	await page.goto('/');
	await page.getByRole('button', { name: 'メニュー' }).click();
	await page.setViewportSize({ width: 1024, height: 768 });

	await expect(page.locator('#menu')).toHaveCSS('display', 'flex');
});

test('ブログを選ぶとメニューが閉じて、その場所へ移る', async ({ page }) => {
	await page.setViewportSize({ width: 375, height: 667 });
	await page.goto('/');
	const button = page.getByRole('button', { name: 'メニュー' });
	const menu = page.getByRole('navigation', { name: 'メインメニュー' });

	await button.click();
	await menu.getByRole('link', { name: 'ブログ' }).click();

	await expect(button).toHaveAttribute('aria-expanded', 'false');
	await expect(page.getByRole('heading', { name: 'ブログ', exact: true })).toBeInViewport();
});

for (const { path } of pages) {
	test(`${path} がスマホの幅からはみ出さない`, async ({ page }) => {
		await page.setViewportSize({ width: 320, height: 568 });
		await page.goto(path);

		const overflow = await page.evaluate(
			() => document.documentElement.scrollWidth - document.documentElement.clientWidth
		);
		expect(overflow).toBe(0);
	});
}

test('幅の狭いスマホでも、ブログの文字がカードの中に収まる', async ({ page }) => {
	await page.setViewportSize({ width: 320, height: 568 });
	await page.goto('/');

	// カードは overflow-hidden なので、はみ出した文字は切れて見えなくなる
	const clipped = await page
		.locator('#blog a')
		.evaluateAll((cards) => cards.filter((card) => card.scrollWidth > card.clientWidth).length);
	expect(clipped).toBe(0);
});

test('旧サイトの特商法ページは、会社概要へ一時的に転送する', async ({ request }) => {
	const response = await request.get('/commerce-law', { maxRedirects: 0 });

	expect(response.status()).toBe(302);
	expect(response.headers().location).toBe('/company');
});

test('電子公告のページへ、トップページのフッターからたどれる', async ({ page }) => {
	await page.goto('/');
	await page
		.getByRole('navigation', { name: 'フッターメニュー' })
		.getByRole('link', { name: '電子公告' })
		.click();

	await expect(page.getByRole('heading', { level: 1 })).toHaveText('電子公告');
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
