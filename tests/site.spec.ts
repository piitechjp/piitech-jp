import { expect, test, type Page } from '@playwright/test';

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

// mShots の代わりに、決めた大きさの画像か失敗を返す
const mockScreenshots = async (page: Page, size?: { width: number; height: number }) => {
	await page.route('https://s.wordpress.com/**', (route) =>
		size
			? route.fulfill({
					contentType: 'image/svg+xml',
					body: `<svg xmlns="http://www.w3.org/2000/svg" width="${size.width}" height="${size.height}"/>`
				})
			: route.abort()
	);
};

test('運営サービスに、サイトの画面の画像を出す', async ({ page }) => {
	await mockScreenshots(page, { width: 800, height: 600 });
	await page.goto('/works');
	const image = page.locator('[data-screenshot]').first();

	await expect(image).toHaveAttribute('src', /e-comi\.pitolick\.com/);
	await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(800);
	await expect(image).toBeVisible();
});

for (const { name, size } of [
	{ name: '撮影の準備中', size: { width: 400, height: 300 } },
	{ name: '読み込めない', size: undefined }
]) {
	test(`サイトの画面の画像が${name}のときは、代わりの絵を見せる`, async ({ page }) => {
		await mockScreenshots(page, size);
		await page.goto('/works');

		const image = page.locator('[data-screenshot]').first();
		await expect(image).toBeHidden();
		const fallback = image.locator('xpath=..').locator('img:not([data-screenshot])');
		await expect(fallback).toBeVisible();
		await expect
			.poll(() => fallback.evaluate((img: HTMLImageElement) => img.naturalWidth))
			.toBeGreaterThan(0);
	});
}

test('スマホでは、ボタンがどのページでも中央にそろう', async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	for (const path of ['/', '/services', '/works', '/company']) {
		await page.goto(path);
		const offsets = await page.locator('[data-arrow-link]').evaluateAll((links) =>
			links.map((link) => {
				const { left, right } = link.getBoundingClientRect();
				return Math.abs((left + right) / 2 - document.documentElement.clientWidth / 2);
			})
		);
		expect(offsets.length).toBeGreaterThan(0);
		expect(Math.max(...offsets)).toBeLessThan(1);
	}
});

test('ボタンは、マウスを乗せてもキーボードで選んでも色が変わり、矢印が動く', async ({ page }) => {
	const button = page.getByRole('link', { name: '代表挨拶を読む' });
	const arrow = button.locator('[aria-hidden]');
	const brand = 'rgb(41, 173, 143)';

	await page.goto('/');
	await expect(button).not.toHaveCSS('background-color', brand);
	await button.hover();
	await expect(button).toHaveCSS('background-color', brand);
	await expect(arrow).toHaveCSS('translate', '4px');

	await page.mouse.move(0, 0);
	await expect(button).not.toHaveCSS('background-color', brand);
	await expect(arrow).not.toHaveCSS('translate', '4px');
	await page.keyboard.press('Tab');
	await button.focus();
	await expect(button).toHaveCSS('background-color', brand);
	await expect(arrow).toHaveCSS('translate', '4px');
	await expect(button).toHaveCSS('outline-style', 'solid');
});

test('動きを減らす設定では、ボタンの色だけが変わる', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/');
	const button = page.getByRole('link', { name: '代表挨拶を読む' });
	await button.hover();
	await page.mouse.down();

	await expect(button).toHaveCSS('background-color', 'rgb(41, 173, 143)');
	await expect(button).toHaveCSS('scale', 'none');
	await expect(button.locator('[aria-hidden]')).toHaveCSS('translate', 'none');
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
