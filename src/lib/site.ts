import { localizeHref, type Locale } from '#lib/paraglide/runtime.js';

export const SITE_URL = 'https://tzz.dev';
export const SITE_NAME = 'Tzz.Dev';
/** Default share-card image (1200x630) and the X account that Twitter cards credit. */
export const OG_IMAGE = '/og.png';
export const TWITTER_HANDLE = '@tzz_dev';
export const GITHUB_URL = 'https://github.com/tzz-dev/tzz.dev';
/** Browser tab / search result title: `page | site`. */
export const pageTitle = (title: string) => `${title} | ${SITE_NAME}`;
export const TWITTER_URL = 'https://x.com/tzz_dev';
/** AdSense publisher ID (same account as the old Hugo site). */
export const ADSENSE_ID = 'ca-pub-9168205516410210';
/** Google Tag Manager container. Google Analytics 4 (G-YTV79RC16K) is configured inside it. */
export const GTM_ID = 'GTM-M4V8KQPK';
/** Absolute URL of an unlocalized path in a language, without the trailing slash (`/zh/` is redirected to `/zh`). */
export const urlFor = (path: string, locale: Locale) =>
	SITE_URL + localizeHref(path, { locale }).replace(/(.)\/$/, '$1');
/** The personal GitHub account (the repository above lives under an organisation). */
export const PROFILE_GITHUB_URL = 'https://github.com/tzz-dev';

/**
 * giscus, the comments under posts, which live in this repository's GitHub Discussions. The IDs
 * are public; get the category's from https://giscus.app once Discussions is on and the giscus app
 * is installed. Without a `categoryId` the comments are not shown.
 */
export const GISCUS = {
	repo: 'tzz-dev/tzz.dev',
	repoId: 'R_kgDOOLnEIA',
	category: 'Comments',
	categoryId: 'DIC_kwDOOLnEIM4DNTNl'
};
