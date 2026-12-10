import { baseLocale, type Locale } from '#lib/paraglide/runtime.js';

/**
 * Copy for the introduction pages (home, projects, profile). Only Japanese is written so far:
 * `contentFor` falls back to it for the other languages, and reports that so pages can mark the
 * text with lang="ja".
 */
export type Project = {
	id: string;
	name: string;
	status: 'live' | 'planned';
	statusLabel: string;
	tagline: string;
	summary: string;
	/** Short blurb on the profile page. */
	now: string;
	body: string[];
	values: string[];
	role: string;
	url: string;
	host: string;
};

export type Content = {
	name: string;
	/** Document titles: the home page, and `page｜name` for the others. */
	homeTitle: string;
	description: string;
	hero: {
		role: string;
		title: string;
		highlight: string;
		suffix: string;
		lead: string;
		projects: string;
		profile: string;
		contact: string;
	};
	theme: {
		kicker: string;
		title: string;
		leads: string[];
		principles: { title: string; text: string }[];
	};
	projectsSection: { kicker: string; title: string; all: string };
	about: { kicker: string; title: string; paragraphs: string[]; more: string };
	notes: { kicker: string; title: string; lead: string; more: string };
	contactBand: { title: string; text: string; cta: string };
	contactPage: ContactPage;
	blogLabel: string;
	footer: { motto: string; copy: string };
	projectsPage: {
		title: string;
		lead: string;
		values: string;
		labels: { role: string; status: string; link: string };
	};
	projects: Project[];
	profile: {
		title: string;
		motto: string;
		doingTitle: string;
		doing: string[];
		backgroundTitle: string;
		background: string[];
		nowTitle: string;
		topicsTitle: string;
		topics: string[];
		linksTitle: string;
		contactCta: string;
	};
};

export type ContactPage = {
	title: string;
	leads: string[];
	fields: {
		name: string;
		company: string;
		email: string;
		topic: string;
		message: string;
	};
	required: string;
	optional: string;
	select: string;
	topics: { value: string; label: string }[];
	errors: { name: string; email: string; topic: string; message: string; consent: string };
	consentTitle: string;
	consentText: string;
	privacyTitle: string;
	privacyText: string;
	submit: string;
	sending: string;
	sendError: string;
	doneTitle: string;
	doneText: string;
	back: string;
};

const ja: Content = {
	name: 'Tzz',
	homeTitle: 'Tzz｜プロダクトエンジニア',
	description:
		'プロダクトエンジニア、Tzzの公開ワークベンチ。OpenTel、AnyDrop、BitNaviなど、日本市場向けWebプロダクトの企画・開発と検証過程を公開しています。',
	hero: {
		role: 'プロダクトエンジニア',
		title: '日本の暮らしと仕事にある',
		highlight: '「分かりにくさ」',
		suffix: 'を、使えるプロダクトに変える。',
		lead: '日本市場向けのWebサービスを企画・開発しています。公式情報の確認、信頼できるデータ設計、そして現場で実際に使える道具づくりがテーマです。',
		projects: 'プロジェクトを見る',
		profile: 'プロフィール',
		contact: '連絡する'
	},
	theme: {
		kicker: '現在のテーマ',
		title: '確認できる情報を、判断できる形にする',
		leads: [
			'電話番号、暗号資産取引所、SES案件のように、情報はあっても「どれを信じればよいか」「次に何をすればよいか」が分かりにくい領域があります。',
			'私は、公式情報を確認し、出典と確認日を残し、利用者が比較・判断できる形に整理するプロダクトを作っています。'
		],
		principles: [
			{
				title: '公式情報を確認する',
				text: '出典のない情報や、確認できない主張をそのまま載せない。'
			},
			{
				title: '判断材料をそろえる',
				text: '価格だけでなく、条件、リスク、更新日まで含めて提示する。'
			},
			{
				title: '小さく公開して改善する',
				text: '完成を待たず、実際に使える形で公開し、利用状況を見ながら育てる。'
			}
		]
	},
	projectsSection: {
		kicker: 'Selected Projects',
		title: '公開中のプロダクト',
		all: 'すべてのプロジェクトを見る'
	},
	about: {
		kicker: 'About',
		title: 'Tzzについて',
		paragraphs: [
			'はじめまして、Tzzです。日本市場向けのWebプロダクトを企画・開発しながら、情報の信頼性やデータの確認方法を公開しています。',
			'Tridium **Niagara 4 Developer** 認定を保有。ビル設備・BMS領域で5年、ドライバ・モジュール開発に携わってきました。その経験を背景に、現場の課題をWebプロダクトとして形にすることをテーマにしています。'
		],
		more: 'プロフィールを見る'
	},
	notes: {
		kicker: 'Latest Notes',
		title: '最新のノート',
		lead: 'プロダクトの判断過程、データ確認の方法、日本市場向け開発で学んだことを記録しています。',
		more: 'ブログを見る'
	},
	contactBand: {
		title: '相談・連絡',
		text: 'プロダクト企画、Web開発、日本市場向け情報設計、BMS関連の相談を受け付けています。',
		cta: '連絡フォームへ'
	},
	blogLabel: 'ブログ',
	footer: {
		motto: '日本の暮らしと仕事にある「分かりにくさ」を、使えるプロダクトに変える。',
		copy: '© 2026 Tzz'
	},
	contactPage: {
		title: 'お問い合わせ',
		leads: [
			'プロダクト企画、Web開発、日本市場向け情報設計、BMS関連の相談を受け付けています。',
			'内容を確認のうえ、必要に応じて返信します。すべての連絡に返信できるとは限りません。'
		],
		fields: {
			name: 'お名前',
			company: '会社名・所属',
			email: 'メールアドレス',
			topic: '相談テーマ',
			message: '内容'
		},
		required: '必須',
		optional: '任意',
		select: '選択してください',
		topics: [
			{ value: 'product', label: 'プロダクト企画' },
			{ value: 'web', label: 'Web開発' },
			{ value: 'info-design', label: '日本市場向け情報設計' },
			{ value: 'bms', label: 'BMS関連' },
			{ value: 'other', label: 'その他' }
		],
		errors: {
			name: 'お名前を入力してください。',
			email: '返信可能なメールアドレスを入力してください。',
			topic: '相談テーマを選択してください。',
			message: '内容を入力してください。',
			consent: '送信にはプライバシーポリシーへの同意が必要です。'
		},
		consentTitle: 'プライバシーポリシーへの同意',
		consentText: '入力された情報の取り扱いについて確認し、同意します。',
		privacyTitle: 'プライバシーについて',
		privacyText:
			'入力された情報は、連絡への対応のためにのみ使用します。法令に基づく場合を除き、本人の同意なく第三者へ提供しません。',
		submit: '送信する',
		sending: '送信中…',
		sendError: '送信できませんでした。時間をおいて、もう一度お試しください。',
		doneTitle: '送信ありがとうございました。',
		doneText: '内容を確認のうえ、必要に応じて返信します。',
		back: 'フォームに戻る'
	},
	projectsPage: {
		title: 'プロジェクト',
		lead: '日本市場向けに企画・開発しているプロダクトです。それぞれ、解決したい課題、設計で大切にしていること、現在の状態を紹介します。',
		values: '大切にしていること',
		labels: { role: '役割', status: '状態', link: 'リンク' }
	},
	projects: [
		{
			id: 'anydrop',
			name: 'AnyDrop',
			status: 'live',
			statusLabel: '公開中・改善中',
			tagline: 'ブラウザ同士で、直接ファイルとテキストを送る。',
			summary:
				'同じネットワークのデバイスを自動で見つけ、異なるネットワークではプライベートルームのリンクやQRコードで接続するWebRTCツールです。ファイルはサーバーを経由せず、ブラウザ同士で直接転送されます。',
			now: 'ブラウザ同士で直接ファイルとテキストを送るWebRTCツール。同じネットワークでの自動発見と、リンク・QRコードによるプライベートルーム接続を提供しています。',
			body: [
				'近くにあるデバイスへファイルを送りたいだけなのに、アカウント登録やクラウドへのアップロードが必要になることがあります。',
				'AnyDropは、同じネットワークのデバイスを自動で見つけ、ブラウザ同士で直接ファイルとテキストを転送するWebRTCツールです。異なるネットワークでは、プライベートルームのリンクやQRコードで接続できます。ファイルはサーバーを経由しません。'
			],
			values: [
				'登録なしで、すぐに使えること',
				'ファイルをサーバーに預けないこと',
				'同じネットワークでは、相手を自動で見つけること',
				'接続状態と送信可否を分かりやすく表示すること'
			],
			role: '企画・開発',
			url: 'https://anydrop.jp',
			host: 'anydrop.jp'
		},
		{
			id: 'bitnavi',
			name: 'BitNavi',
			status: 'live',
			statusLabel: '公開中・データ拡充中',
			tagline: '登録業者だけを、確認して案内する暗号資産ナビ。',
			summary:
				'金融庁に登録された暗号資産交換業者だけを収録し、公式リンクと確認日を提示します。手数料やスプレッドを含む実質コストを比較できる形を目指しています。',
			now: '金融庁登録の暗号資産交換業者だけを収録するナビゲーションサイト。公式リンクの確認と、実質コストの見える化をテーマにしています。',
			body: [
				'暗号資産取引所を選ぶとき、公式サイトへのリンクが本物か、手数料の安さだけで比較してよいかは、初心者には判断しにくい問題です。',
				'BitNaviは、金融庁に登録された暗号資産交換業者だけを収録し、公式リンクと確認日を提示するナビゲーションサイトです。手数料やスプレッドを含む実質コストを比較できる形を目指しています。'
			],
			values: [
				'金融庁登録業者だけを収録する',
				'公式リンクを確認し、確認日を表示する',
				'手数料だけでなく、スプレッドを含む実質コストを見る',
				'未登録業者への注意喚起を行う'
			],
			role: '企画・開発',
			url: 'https://bitnavi.jp',
			host: 'bitnavi.jp'
		},
		{
			id: 'opentel',
			name: 'OpenTel',
			status: 'live',
			statusLabel: '公開中',
			tagline: '知らない電話番号を、出る前に調べる。',
			summary:
				'企業・公共機関が公式サイトで公開している窓口番号を集め、出典と確認日を付けた電話番号データベースです。個人番号や出典不明のユーザ投稿は使いません。',
			now: '知らない電話番号を、出る前に調べるための電話番号データベース。企業・公共機関が公式に公開している窓口番号だけを収録し、出典と確認日を付けています。',
			body: [
				'知らない番号から電話がかかってきたとき、検索結果だけでは「公式の窓口なのか」「出てもよいのか」が判断しにくいことがあります。',
				'OpenTelは、企業・公共機関が公式サイトで公開している窓口番号だけを集め、出典と確認日を付けた電話番号データベースです。個人番号や出典不明のユーザ投稿は使いません。'
			],
			values: [
				'公式サイトで確認できる番号だけを収録する',
				'出典と確認日を残す',
				'分からないものは、分からないと表示する',
				'詐欺と断定できないものは、注意喚起にとどめる'
			],
			role: '企画・開発',
			url: 'https://opentel.jp',
			host: 'opentel.jp'
		},
		{
			id: 'sehub',
			name: 'sehub.jp',
			status: 'planned',
			statusLabel: '企画中',
			tagline: 'SES案件と企業情報をつなぐ情報ハブ。',
			summary: 'SES案件、企業、エンジニアの情報を整理し、探しやすくする仕組みを検討しています。',
			now: 'SES案件と企業情報をつなぐ情報ハブを企画中です。案件、企業、エンジニアの情報を整理し、探しやすくする仕組みを検討しています。',
			body: [
				'SES案件、企業情報、エンジニアの情報は分散していて、比較や確認に手間がかかります。',
				'sehub.jpでは、案件・企業・エンジニアの情報を整理し、探しやすくするためのプラットフォームを企画しています。'
			],
			values: [],
			role: '企画',
			url: 'https://sehub.jp',
			host: 'sehub.jp'
		}
	],
	profile: {
		title: 'プロフィール',
		motto:
			'日本の暮らしと仕事にある「分かりにくさ」を、使えるプロダクトに変えることをテーマに、日本市場向けのWebサービスを企画・開発しています。',
		doingTitle: 'していること',
		doing: [
			'日本市場向けWebプロダクトの企画・開発',
			'公式情報の確認と、出典・確認日を含むデータ設計',
			'利用者が比較・判断しやすい情報設計',
			'ビル設備・BMS領域の知見を活かしたプロダクト検討'
		],
		backgroundTitle: '背景',
		background: [
			'Tridium **Niagara 4 Developer** 認定を保有。ビル設備・BMS領域で5年、ドライバ・モジュール開発に携わってきました。',
			'現場のシステム開発で求められる「確認できること」「再現できること」「運用で困らないこと」は、現在のWebプロダクト開発でも大切にしている基準です。'
		],
		nowTitle: '現在取り組んでいること',
		topicsTitle: '相談できるテーマ',
		topics: ['プロダクト企画', 'Web開発', '日本市場向け情報設計', 'BMS関連'],
		linksTitle: 'リンク',
		contactCta: '連絡フォームへ'
	}
};

const byLocale: Partial<Record<Locale, Content>> = { ja };

/** The copy for a language, or the Japanese copy (with `fallback: true`) when it isn't written yet. */
export function contentFor(locale: Locale) {
	const content = byLocale[locale];
	return content
		? { content, fallback: false }
		: { content: byLocale[baseLocale] ?? ja, fallback: true };
}
