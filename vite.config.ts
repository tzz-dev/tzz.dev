import { paraglideVitePlugin } from '@inlang/paraglide-js';
import { link_check } from '@mdsvex/plugin-link-check';
import { page_data } from '@mdsvex/plugin-page-data';
import { numbering } from '@mdsvex/plugin-numbering';
import { citations } from '@mdsvex/plugin-citations';
import { references } from '@mdsvex/plugin-references';
import { external_links } from '@mdsvex/plugin-external-links';
import { toc } from '@mdsvex/plugin-toc';
import { anchors } from '@mdsvex/plugin-anchors';
import { figures } from '@mdsvex/plugin-figures';
import { embeds } from '@mdsvex/plugin-embeds';
import { diagram } from '@mdsvex/plugin-diagram';
import { code_blocks } from '@mdsvex/plugin-code-blocks';
import { emoji } from '@mdsvex/plugin-emoji';
import { tabs } from '@mdsvex/plugin-tabs';
import { steps } from '@mdsvex/plugin-steps';
import { elements } from '@mdsvex/plugin-elements';
import { callouts } from '@mdsvex/plugin-callouts';
import { mdsvex } from 'mdsvex';
import { enhancedImages } from '@sveltejs/enhanced-img';
import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-auto';
import { sveltekit } from '@sveltejs/kit/vite';
import { createHighlighter } from 'shiki';
import { defineConfig, type Plugin } from 'vite';
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, statSync } from 'node:fs';

const POSTS_DIR = 'src/content/posts';

function git(...args: string[]) {
	try {
		return execFileSync('git', args, {
			encoding: 'utf8',
			stdio: ['ignore', 'pipe', 'ignore']
		}).trim();
	} catch {
		return '';
	}
}

/** Minutes to read a post: CJK characters count as words (500/min), other words 200/min. */
function readingMinutes(file: string) {
	const body = readFileSync(file, 'utf8').replace(/^---\n[\s\S]*?\n---\n?/, '');
	const cjk = (body.match(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Hangul}]/gu) ?? []).length;
	const words = body
		.replace(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Hangul}]/gu, ' ')
		.split(/\s+/)
		.filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
	return Math.max(1, Math.ceil(cjk / 500 + words / 200));
}

/** Virtual module: per-post created (first commit) / updated (last commit) dates from git. */
function postDates(): Plugin {
	const id = 'virtual:post-dates';
	return {
		name: 'post-dates',
		resolveId: (source) => (source === id ? '\0' + id : undefined),
		load(resolved) {
			if (resolved !== '\0' + id) return;
			// A shallow clone (e.g. CI default) has no real history; its dates would all be wrong.
			const useGit = git('rev-parse', '--is-shallow-repository') === 'false';
			const dates: Record<
				string,
				{ created?: string; updated?: string; mtime: string; minutes: number }
			> = {};
			for (const name of readdirSync(POSTS_DIR, { recursive: true })
				.map(String)
				.filter((n) => n.endsWith('.md'))) {
				const file = `${POSTS_DIR}/${name}`;
				const entry: (typeof dates)[string] = {
					mtime: statSync(file).mtime.toISOString(),
					minutes: readingMinutes(file)
				};
				if (useGit) {
					entry.created =
						git('log', '--follow', '--diff-filter=A', '--format=%aI', '--', file)
							.split('\n')
							.pop() || undefined;
					entry.updated = git('log', '-1', '--format=%aI', '--', file) || undefined;
				}
				dates[`/${file}`] = entry;
			}
			return `export default ${JSON.stringify(dates)};`;
		}
	};
}

// Syntax highlighting for fenced code, with the themes of the ui-sdk site: github-light-default and
// github-dark-default. Every token carries both colours as CSS variables (--shiki-light /
// --shiki-dark) and layout.css picks one with light-dark().
// Fences with no language, or one not listed here, are shown as plain text in the same box.
const shiki = await createHighlighter({
	themes: ['github-dark-default', 'github-light-default'],
	langs: [
		'bash',
		'css',
		'diff',
		'go',
		'html',
		'ini',
		'js',
		'json',
		'md',
		'php',
		'sql',
		'svelte',
		'toml',
		'ts',
		'yaml'
	]
});
const shikiLangs = new Set(shiki.getLoadedLanguages());

/** The share-card URL of every post, per language: /og/<slug>/image.png, /zh/og/..., /en/og/... */
function ogCardEntries(): `/${string}`[] {
	const prefix: Record<string, string> = { ja: '', 'zh-CN': '/zh', en: '/en' };
	return readdirSync(POSTS_DIR, { recursive: true })
		.map(String)
		.flatMap((file) => {
			const m = file.match(/^(.+)\.([^./]+)\.md$/);
			return m && m[2] in prefix ? [`${prefix[m[2]]}/og/${m[1]}/image.png` as `/${string}`] : [];
		});
}

/**
 * The Fontsource stylesheets say `font-display: swap`, which swaps the web font in whenever it
 * arrives and reflows the text (a big layout shift on a phone). `optional` uses the web font only
 * if it is ready almost at once, otherwise the page keeps the system font until the next visit.
 */
function fontDisplayOptional(): Plugin {
	return {
		name: 'font-display-optional',
		apply: 'build',
		// The stylesheet's @imports are only inlined late, so change the finished files.
		generateBundle(_, bundle) {
			for (const file of Object.values(bundle)) {
				if (file.type !== 'asset' || !/\/(ja|zh-CN)\.[^/]+\.css$/.test(file.fileName)) continue;
				const css = String(file.source).replaceAll('font-display:swap', 'font-display:optional');
				file.source = css.replaceAll('font-display: swap', 'font-display: optional');
			}
		}
	};
}

export default defineConfig({
	plugins: [
		postDates(),
		fontDisplayOptional(),
		mdsvex({
			extensions: ['.md', '.svx'],
			heading_ids: true,
			unwrap_images: true,
			highlight: (code, { lang }) =>
				shiki.codeToHtml(code.replace(/\n$/, ''), {
					lang: shikiLangs.has(lang) ? lang : 'text',
					themes: { light: 'github-light-default', dark: 'github-dark-default' },
					defaultColor: false
				}),
			plugins: [
				callouts(),
				elements(),
				steps(),
				tabs(),
				emoji(),
				code_blocks(),
				diagram(),
				embeds(),
				figures(),
				anchors(),
				toc(),
				external_links(),
				references(),
				citations(),
				numbering(),
				page_data(),
				link_check()
			]
		}),
		enhancedImages(),
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// Shiki gives every code block's <pre> tabindex="0" on purpose, so people without a mouse can
			// focus a block and scroll long lines with the arrow keys. Svelte flags that on a <pre>.
			onwarn: (warning, defaultHandler) => {
				if (warning.code === 'a11y_no_noninteractive_tabindex' && warning.filename?.endsWith('.md'))
					return;
				defaultHandler(warning);
			},

			// adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
			// If your environment is not supported, or you settled on a specific environment, switch out the adapter.
			// See https://svelte.dev/docs/kit/adapters for more information about adapters.
			adapter: adapter(),

			// The header and footer links are computed once and kept while you move between pages,
			// so they must be absolute (/rss.xml), not relative to the page they were rendered on (./rss.xml).
			paths: { relative: false },

			prerender: {
				// Nothing links to the feeds, the sitemap or the other languages' home pages
				// (the language switcher is a dropdown), so the crawler can't find them.
				entries: [
					'*',
					'/zh',
					'/en',
					'/tags',
					'/rss.xml',
					'/zh/rss.xml',
					'/en/rss.xml',
					'/sitemap.xml',
					...ogCardEntries()
				]
			}
		}),

		paraglideVitePlugin({
			project: './project.inlang',
			outdir: './src/lib/paraglide',
			emitTsDeclarations: true,
			strategy: ['url', 'cookie', 'baseLocale'],
			urlPatterns: [
				{
					pattern: '/:path(.*)?',
					localized: [
						['zh-CN', '/zh/:path(.*)?'],
						['en', '/en/:path(.*)?'],
						['ja', '/:path(.*)?']
					]
				}
			]
		})
	]
});
