import contents from '../assets/illustrations/contents.png';
import requirements from '../assets/illustrations/requirements.png';
import support from '../assets/illustrations/support.png';
import website from '../assets/illustrations/website.png';

/** 受託で引き受けていること。summary はトップページ、ほかは事業内容のページで使う */
export const services = [
	{
		name: '要件定義・設計・ディレクション',
		image: requirements,
		summary: '何をつくるべきかの整理から、技術選び、システム構成の設計までお引き受けします。',
		description:
			'目的から必要な要件を整理し、システム構成を設計します。制作の進行管理もお任せいただけます。開発のご依頼がセットでなくても承ります。',
		situations: [
			'試作品はできたけれど、公開まで持っていくのに専門家の意見がほしい',
			'やりたいことが多く、何からつくるか決められない',
			'使う技術やサービスを、費用も含めて比べて決めたい'
		],
		offers: [
			'目的と課題の聞き取り、要件の整理',
			'技術やサービスの比較と、費用を含めたご提案',
			'システム構成・画面・データの設計',
			'制作の進行管理'
		]
	},
	{
		name: '技術顧問・AI開発の導入',
		image: support,
		summary:
			'技術や開発の進め方のご相談に、継続してお応えします。AIを使った開発の導入もお手伝いします。',
		description:
			'技術選びや開発の進め方のご相談に、継続して伴走します。AIの確認だけで済ませず、設計の意図に合っているかを人の目で見て判断します。',
		situations: [
			'つくりたいものは決まっているが、この進め方や設計でよいか、専門家の意見がほしい',
			'開発にAIを取り入れたいが、品質が落ちないか心配',
			'社内に、技術の判断を相談できる人がいない'
		],
		offers: [
			'設計やコードのレビュー',
			'AIを使った開発の手順づくりと、チームへのレクチャー',
			'自動テストなど、品質を確かめる仕組みづくり',
			'定期的な技術のご相談'
		]
	},
	{
		name: 'Webサイト制作・システム開発',
		image: website,
		summary: '公開後の運用までを見据えて、WordPressのサイトからAWSを使ったシステムまでつくります。',
		description:
			'公開後の保守・運用までを見据えて、最適な構成をご提案し制作します。デザインから対応することも可能です。',
		situations: [
			'会社やサービスのWebサイトを、新しくつくりたい',
			'更新のたびに依頼しなくて済むようにしたい',
			'業務に合わせたシステムをつくりたい'
		],
		offers: [
			'WordPressなどのCMSを使ったWebサイトの制作',
			'Webアプリケーションの設計と開発',
			'AWSなどのクラウド環境の構築'
		]
	},
	{
		name: '保守・運用改善',
		image: contents,
		summary: '公開後のサイトやシステムを保守し、アクセス解析などをもとに改善します。',
		description: '公開後のサイトやシステムの保守と、運用の改善をお手伝いします。',
		situations: [
			'つくった会社と連絡が取れず、保守を任せられる先を探している',
			'アクセスは見ているが、次に何を直せばいいか分からない'
		],
		offers: ['不具合の対応と、ソフトウェアの更新', 'アクセス解析とSEO対策']
	}
];
