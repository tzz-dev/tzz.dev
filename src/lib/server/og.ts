import { createRequire } from 'node:module';
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

/** Build-time only: draws the share card of a post (1200x630 PNG) with satori and resvg. */

const WIDTH = 1200;
const HEIGHT = 630;

// Noto Sans JP, bold, in the 125 unicode-range slices @fontsource ships. satori does not fall back
// across fonts of one family, so each slice gets its own name and font-family lists them all.
let fonts: { name: string; data: Buffer; weight: 700; style: 'normal' }[] | undefined;
function loadFonts() {
	if (!fonts) {
		const dir = join(
			dirname(createRequire(import.meta.url).resolve('@fontsource/noto-sans-jp/package.json')),
			'files'
		);
		fonts = readdirSync(dir)
			.filter((f) => f.endsWith('-700-normal.woff'))
			.map((f, i) => ({
				name: `noto${i}`,
				data: readFileSync(join(dir, f)),
				weight: 700,
				style: 'normal'
			}));
	}
	return fonts;
}

// Share-card colours are Tailwind's: stone-900, stone-500, stone-50 and orange-700 (the same as
// the site's palette; satori can't read CSS variables, so the hex values are written out).
const logo =
	'data:image/svg+xml;base64,' +
	Buffer.from(
		`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none"><rect width="32" height="32" fill="#1c1917"/><path d="M7.5 9.5h17M16 9.5V23.5" stroke="#fafaf9" stroke-width="3.2" stroke-linejoin="miter"/><path d="M32 20.5V32H20.5z" fill="#c2410c"/></svg>`
	).toString('base64');

type El = {
	type: string;
	props: { style?: Record<string, unknown>; children?: unknown; [k: string]: unknown };
};
const h = (type: string, style: Record<string, unknown>, children?: unknown, props = {}): El => ({
	type,
	props: { style, children, ...props }
});

/** Shrink the title as it gets longer so that it fits in four lines. */
const titleSize = (title: string) => {
	const n = [...title].length;
	return n <= 18 ? 84 : n <= 32 ? 72 : n <= 52 ? 60 : n <= 80 ? 50 : 42;
};

type Card = { title: string; siteName: string; meta?: string };

export async function drawOgSvg(card: Card) {
	const { default: satori } = await import('satori');
	const f = loadFonts();
	const family = f.map((x) => x.name).join(', ');

	// The accent bar is absolutely positioned, so it sits in a wrapper, not among the flex items.
	const content = h(
		'div',
		{
			display: 'flex',
			flexDirection: 'column',
			justifyContent: 'space-between',
			// fill the card; a fixed height would not count the padding and overflow it
			flex: 1,
			padding: '64px 80px 76px'
		},
		[
			h('div', { display: 'flex', alignItems: 'center', gap: 20 }, [
				h('img', { width: 64, height: 64 }, undefined, { src: logo, width: 64, height: 64 }),
				h('div', { display: 'flex', fontSize: 34, letterSpacing: '-0.02em' }, card.siteName)
			]),
			h(
				'div',
				{
					display: 'flex',
					width: 1040,
					fontSize: titleSize(card.title),
					lineHeight: 1.3,
					letterSpacing: '-0.01em',
					wordBreak: 'break-word',
					// at most four lines; the size table above keeps normal titles well inside it
					maxHeight: titleSize(card.title) * 1.3 * 4,
					overflow: 'hidden'
				},
				card.title
			),
			h('div', { display: 'flex', fontSize: 28, color: '#78716c' }, card.meta || ' ')
		]
	);
	const bar = h('div', {
		position: 'absolute',
		left: 0,
		bottom: 0,
		width: WIDTH,
		height: 14,
		background: '#c2410c'
	});
	const tree = h(
		'div',
		{
			position: 'relative',
			display: 'flex',
			width: WIDTH,
			height: HEIGHT,
			background: '#fafaf9',
			color: '#1c1917',
			fontFamily: family
		},
		[content, bar]
	);

	return satori(tree, { width: WIDTH, height: HEIGHT, fonts: f });
}

export async function renderOg(card: Card) {
	const { Resvg } = await import('@resvg/resvg-js');
	const svg = await drawOgSvg(card);
	return new Resvg(svg, { fitTo: { mode: 'width', value: WIDTH } }).render().asPng();
}
