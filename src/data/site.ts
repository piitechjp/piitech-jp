export const siteName = '株式会社ぴいてっく';

export const company = {
	name: siteName,
	representative: '代表取締役 栗原 誠',
	established: '2026年11月10日',
	address: '福井県坂井市'
};

/** ヘッダーに出すページ。フッターでは、この前後にほかのページを足す */
export const mainLinks = [
	{ name: '事業内容', href: '/services' },
	{ name: '運営サービス', href: '/works' },
	{ name: 'ブログ', href: '/#blog' },
	{ name: '会社概要', href: '/company' },
	{ name: 'お問い合わせ', href: '/contact' }
];
