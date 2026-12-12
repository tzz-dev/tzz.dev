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
	/** Page part of the home page title (`pageTitle` adds the site name), like the other pages. */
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
	privacyPage: PrivacyPage;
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
		stackTitle: string;
		stackLead: string;
		stack: { group: string; items: string[] }[];
		backgroundTitle: string;
		background: string[];
		nowTitle: string;
		nowLead: string;
		topicsTitle: string;
		topics: string[];
		contactCta: string;
	};
};

export type PrivacyPage = {
	title: string;
	lead: string;
	sections: { title: string; paragraphs: string[] }[];
	updated: string;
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
	/** The part of `consentTitle` that links to the privacy page. */
	consentLink: string;
	submit: string;
	sending: string;
	sendError: string;
	doneTitle: string;
	doneText: string;
	back: string;
};

const ja: Content = {
	name: 'Tzz',
	homeTitle: 'フルスタックエンジニア／テクニカルコンサルタント',
	description:
		'フルスタックエンジニア、Tzzのサイト。Webサービスの設計・開発から技術相談まで。BMS領域5年、Niagara 4 Developer認定保有。',
	hero: {
		role: 'フルスタックエンジニア／テクニカルコンサルタント',
		title: '設計から運用まで、',
		highlight: '「確かに動く」',
		suffix: 'ところまで作り切る。',
		lead: 'フルスタックエンジニアです。フロントエンドからバックエンド、インフラ、データ設計まで一貫して担当し、Webサービスの開発と技術相談を行っています。ビル設備・BMS領域での5年の開発経験を背景に、「確認できること」「再現できること」「運用で困らないこと」を基準にしています。',
		projects: 'プロジェクトを見る',
		profile: 'プロフィール',
		contact: '連絡する'
	},
	theme: {
		kicker: '仕事の進め方',
		title: '要件整理から運用まで、一人で完結できる',
		leads: [
			'企画だけ、実装だけでは、サービスは現場で使える状態になりません。設計から実装、公開後の運用・改善までを一貫して担当し、最後まで作り切ることを仕事の進め方にしています。'
		],
		principles: [
			{
				title: '設計する',
				text: '技術選定、アーキテクチャ、データ設計。公式情報や出典の扱いまで含めて、後から検証できる形にする。'
			},
			{
				title: '実装する',
				text: 'フロントエンド、バックエンド、API、インフラまで。動くものを早く出し、実際に使える状態まで仕上げる。'
			},
			{
				title: '運用・改善する',
				text: '公開して終わりにせず、利用状況とフィードバックを見ながら改善する。既存システムの調査や技術相談にも対応する。'
			}
		]
	},
	projectsSection: {
		kicker: 'Selected Projects',
		title: '公開中のWebサービス',
		all: 'すべてのプロジェクトを見る'
	},
	about: {
		kicker: 'About',
		title: 'Tzzについて',
		paragraphs: [
			'はじめまして、Tzzです。フルスタックエンジニアとして、Webサービスの設計・開発と技術相談を行っています。',
			'Tridium **Niagara 4 Developer** 認定を保有。ビル設備・BMS領域で5年、ドライバ・モジュール開発に携わってきました。現場のシステム開発で培った「確認できること」「再現できること」「運用で困らないこと」という基準は、現在のWeb開発でも変わりません。'
		],
		more: 'プロフィールを見る'
	},
	notes: {
		kicker: 'Latest Notes',
		title: '最新のノート',
		lead: '設計・開発の判断過程、データ確認の方法、日本市場向け開発で学んだことを記録しています。',
		more: 'ブログを見る'
	},
	contactBand: {
		title: '相談・連絡',
		text: 'Web開発、技術相談・設計レビュー、データ設計・既存システムの調査、BMS・Niagara関連の相談を受け付けています。',
		cta: '連絡フォームへ'
	},
	blogLabel: 'ブログ',
	footer: {
		motto: '設計から運用まで、「確かに動く」ところまで作り切る。',
		copy: '© 2026 Tzz.Dev'
	},
	contactPage: {
		title: 'お問い合わせ',
		leads: [
			'Web開発、技術相談・設計レビュー、データ設計・既存システムの調査、BMS・Niagara関連の相談を受け付けています。',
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
			{ value: 'web', label: 'Web開発（設計・実装）' },
			{ value: 'consulting', label: '技術相談・設計レビュー' },
			{ value: 'data-design', label: 'データ設計・既存システムの調査' },
			{ value: 'bms', label: 'BMS・Niagara関連' },
			{ value: 'other', label: 'その他' }
		],
		errors: {
			name: 'お名前を入力してください。',
			email: '返信可能なメールアドレスを入力してください。',
			topic: '相談テーマを選択してください。',
			message: '内容を入力してください。',
			consent: '送信にはプライバシーポリシーへの同意が必要です。'
		},
		consentTitle: 'プライバシーポリシーに同意します',
		consentLink: 'プライバシーポリシー',
		submit: '送信する',
		sending: '送信中…',
		sendError: '送信できませんでした。時間をおいて、もう一度お試しください。',
		doneTitle: '送信ありがとうございました。',
		doneText: '内容を確認のうえ、必要に応じて返信します。',
		back: 'ホームへ戻る'
	},
	privacyPage: {
		title: 'プライバシーポリシー',
		lead: '当サイト（tzz.dev）で取得する情報と、その取り扱いについて説明します。',
		sections: [
			{
				title: '取得する情報',
				paragraphs: [
					'お問い合わせフォームに入力された、お名前、会社名・所属（任意）、メールアドレス、相談テーマ、内容を取得します。',
					'記事ごとの閲覧数と「いいね」の数を集計します。これらは数のみを記録し、閲覧した人を特定できる情報（IPアドレスなど）は保存しません。',
					'記事へのコメントは、GitHub（giscus）を通じて投稿されます。コメントの投稿には、GitHubアカウントとその公開プロフィール情報が表示されます。',
					'アクセス解析と広告配信のため、閲覧したページ、閲覧環境（ブラウザ、端末、おおよその地域）、参照元などのアクセス情報を、Cookieなどを通じて取得します（詳しくは「Cookieとアクセス解析・広告」をご覧ください）。'
				]
			},
			{
				title: '利用目的',
				paragraphs: [
					'取得した情報は、お問い合わせへの対応（内容の確認と返信）のためにのみ使用します。'
				]
			},
			{
				title: '情報の送信と保管',
				paragraphs: [
					'フォームの内容は、メール配信サービス（Resend）を通じて運営者のメールアドレスに送信されるとともに、取りこぼしを防ぐため、データベース（Supabase）にも保存されます。',
					'受信したメールと保存した内容は、対応が完了したあと、必要な期間のみ保管し、不要になった時点で削除します。'
				]
			},
			{
				title: '第三者への提供',
				paragraphs: [
					'法令に基づく場合を除き、本人の同意なく第三者へ提供しません。上記のメール配信とデータベースへの保存は、その実行のために必要な範囲での委託にあたります。',
					'アクセス情報は、アクセス解析と広告配信のため、Google LLCに送信されます。コメント欄を表示すると、GitHub, Inc.およびgiscusとの通信が発生します。これらの情報は、各事業者のプライバシーポリシーに従って取り扱われます。'
				]
			},
			{
				title: 'Cookieとアクセス解析・広告',
				paragraphs: [
					'アクセス状況を把握するため、Googleタグマネージャーを通じてGoogleアナリティクス（GA4）を使用しています。閲覧したページ、閲覧環境、おおよその地域などが、Cookieなどにより収集されます。収集されるデータは統計的に処理され、これだけで個人を特定することはありません。',
					'広告の配信にGoogle AdSenseを使用しています。Googleなどの第三者配信事業者は、Cookieを使用して、ユーザーの過去のアクセス情報に基づいた広告を配信することがあります。',
					'Cookieは、ブラウザの設定で無効にできます。また、パーソナライズ広告は、Googleの広告設定から無効にできます。無効にしても、当サイトを閲覧できます。',
					'そのほか、テーマ（ライト／ダーク）の設定、「いいね」をした記事、閲覧数の重複を避けるための記録など、表示のための情報はお使いのブラウザ内にのみ保存されます。'
				]
			},
			{
				title: 'コメント機能',
				paragraphs: [
					'記事のコメント欄は、giscus（giscus.app）が提供し、GitHub Discussionsに保存されます。コメント欄を表示すると、GitHubおよびgiscusのサーバーとの通信が発生します。コメントの取り扱いは、GitHubのプライバシーに関する声明に従います。',
					'不適切なコメントは、予告なく削除することがあります。'
				]
			},
			{
				title: '開示・訂正・削除のご請求',
				paragraphs: [
					'ご自身の情報の開示、訂正、削除をご希望の場合は、お問い合わせフォームからご連絡ください。本人確認のうえ、合理的な範囲で対応します。'
				]
			},
			{
				title: '改定について',
				paragraphs: [
					'内容は、必要に応じて予告なく改定することがあります。改定後は、このページに掲載します。'
				]
			}
		],
		updated: '最終更新日：2026年12月13日'
	},
	projectsPage: {
		title: 'プロジェクト',
		lead: '自分で設計・開発して公開しているWebサービスです。それぞれ、解決したい課題、設計で大切にしていること、現在の状態を紹介します。技術検証と運用の実践の場でもあります。',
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
			role: '設計・開発',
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
			role: '設計・開発',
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
			role: '設計・開発',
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
				'sehub.jpでは、案件・企業・エンジニアの情報を整理し、探しやすくするためのプラットフォームを設計しています。'
			],
			values: [],
			role: '企画・設計',
			url: 'https://sehub.jp',
			host: 'sehub.jp'
		}
	],
	profile: {
		title: 'プロフィール',
		motto:
			'Webサービスの設計・開発と技術相談を行っています。フロントエンドからバックエンド、データ設計、インフラまでを一貫して担当し、小さく公開して改善する進め方を得意としています。',
		doingTitle: 'していること',
		doing: [
			'Webサービスの設計・開発（フロントエンド／バックエンド／API／インフラ）',
			'技術選定・アーキテクチャ・データ設計の相談、設計レビュー',
			'公式情報の確認と、出典・確認日を含むデータ設計',
			'ビル設備・BMS領域の知見を活かしたシステム開発・相談'
		],
		stackTitle: '使用技術',
		stackLead: '公開プロジェクトと業務で実際に使用している技術です。',
		stack: [
			{
				group: 'フロントエンド',
				items: [
					'TypeScript',
					'Svelte 5 / SvelteKit',
					'React / Next.js',
					'Tailwind CSS',
					'HTML / CSS'
				]
			},
			{
				group: 'バックエンド・API',
				items: ['API設計', 'PostgreSQL', 'データ設計', 'Cloudflare Workers', 'Durable Objects']
			},
			{
				group: 'インフラ・運用',
				items: ['Vercel', 'Cloudflare', 'Resend', 'Git / GitHub', 'pnpm']
			},
			{
				group: 'リアルタイム通信',
				items: ['WebRTC', 'WebSocket']
			},
			{
				group: 'ビル設備・BMS',
				items: ['Tridium Niagara 4', 'ドライバ・モジュール開発']
			}
		],
		backgroundTitle: '背景',
		background: [
			'Tridium **Niagara 4 Developer** 認定を保有。ビル設備・BMS領域で5年、ドライバ・モジュール開発に携わってきました。',
			'現場のシステム開発で求められる「確認できること」「再現できること」「運用で困らないこと」は、現在のWeb開発でも大切にしている基準です。'
		],
		nowTitle: '現在取り組んでいること',
		nowLead:
			'自分で設計・開発して公開しているWebサービスです。技術検証と運用の実践の場でもあります。',
		topicsTitle: '相談できるテーマ',
		topics: [
			'Web開発（設計・実装）',
			'技術相談・設計レビュー',
			'データ設計・既存システムの調査',
			'BMS・Niagara関連',
			'その他'
		],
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
