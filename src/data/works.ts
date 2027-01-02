import ecomi from '../assets/illustrations/ecomi.svg';
import filmlog from '../assets/illustrations/filmlog.svg';

/** 自社で運営しているサイト */
export const works = [
	{
		name: 'ええこみ！',
		description: '漫画など電子書籍のセール情報ブログです。',
		href: 'https://e-comi.pitolick.com',
		/** 画面の画像を出せないときの絵 */
		fallback: ecomi
	},
	{
		name: 'フィルムログ',
		description: '映画などのレビューブログです。',
		href: 'https://filmlog.pitolick.com',
		fallback: filmlog
	}
];
