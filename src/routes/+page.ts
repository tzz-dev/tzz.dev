import type { PageLoad } from './$types';
import { getLocale } from '#lib/paraglide/runtime.js';
import { contentFor } from '#lib/content.ts';

export const load: PageLoad = () => contentFor(getLocale());
