<script lang="ts">
	import { resolve } from '$app/paths';
	import { m } from '#lib/paraglide/messages.js';
	import { getLocale, localizeHref } from '#lib/paraglide/runtime.js';
	import { contentFor } from '#lib/content.ts';
	import { PROFILE_GITHUB_URL, TWITTER_URL } from '#lib/site.ts';
	import ThemeToggle from '#lib/components/ThemeToggle.svelte';

	const c = $derived(contentFor(getLocale()));
	const sitePages = $derived([
		{ label: m.nav_projects(), to: '/projects' },
		{ label: m.nav_profile(), to: '/profile' },
		{ label: m.nav_blog(), to: '/blog' },
		{ label: m.nav_contact(), to: '/contact' }
	]);
</script>

<footer class="site">
	<div class="wrap">
		<div class="footer-in">
			<div class="footer-brand" lang={c.fallback ? 'ja' : undefined}>
				<strong>{c.content.name}</strong>
				<p class="role">{c.content.hero.role}</p>
				<p class="motto">{c.content.footer.motto}</p>
			</div>
			<div>
				<h4>{m.footer_site()}</h4>
				<ul>
					{#each sitePages as page (page.to)}
						<li><a href={resolve(localizeHref(page.to))}>{page.label}</a></li>
					{/each}
				</ul>
			</div>
			<div>
				<h4>{m.footer_links()}</h4>
				<ul>
					<!-- eslint-disable svelte/no-navigation-without-resolve -- external links -->
					<li><a href={PROFILE_GITHUB_URL} target="_blank" rel="noopener">GitHub</a></li>
					<li><a href={TWITTER_URL} target="_blank" rel="noopener">X</a></li>
					<!-- eslint-enable svelte/no-navigation-without-resolve -->
					<!-- The feed is a file, not a page: reload so the client router doesn't look for a route. -->
					<li><a href={resolve(localizeHref('/rss.xml'))} data-sveltekit-reload>RSS</a></li>
				</ul>
			</div>
		</div>
		<div class="footer-bottom">
			<p class="copy" lang={c.fallback ? 'ja' : undefined}>
				{c.content.footer.copy}
				·
				<a href={resolve(localizeHref('/privacy'))}>{c.content.privacyPage.title}</a>
			</p>
			<p class="old serif">{m.site_slogan()}</p>
			<ThemeToggle />
		</div>
	</div>
</footer>
