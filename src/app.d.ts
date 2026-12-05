// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		/** What the layout reads from whichever page is showing (`page.data`). */
		interface PageData {
			availableLocales?: import('#lib/paraglide/runtime.js').Locale[];
			post?: {
				title: string;
				slug: string;
				date: string;
				updated?: string;
				description?: string;
				image?: string;
				tags?: string[];
			};
			section?: { name: string };
			tag?: { name: string };
		}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
