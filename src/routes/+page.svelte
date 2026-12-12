<script lang="ts">
	import type { PageProps } from './$types';
	import { resolve } from '$app/paths';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import { pageTitle } from '#lib/site.ts';
	import { Separator } from '@ui-sdk/svelte/separator';
	import LinkButton from '#lib/components/LinkButton.svelte';
	import ExternalIcon from '#lib/components/ExternalIcon.svelte';
	import ProjectStatus from '#lib/components/ProjectStatus.svelte';
	import RichText from '#lib/components/RichText.svelte';

	let { data }: PageProps = $props();
	const c = $derived(data.content);
	// Copy not yet written in the visitor's language is shown in Japanese and marked as such.
	const lang = $derived(data.fallback ? 'ja' : undefined);
	const live = $derived(c.projects.filter((p) => p.status === 'live'));
</script>

<svelte:head>
	<title>{pageTitle(c.homeTitle)}</title>
</svelte:head>

<main id="main" {lang}>
	<div class="wrap">
		<section class="hero">
			<div class="hero-grid" style="grid-template-columns:1fr;">
				<div>
					<h1>{c.hero.title}<span class="hl">{c.hero.highlight}</span>{c.hero.suffix}</h1>
					<p class="lead">{c.hero.lead}</p>
					<div class="hero-actions">
						<LinkButton href={resolve(localizeHref('/projects'))} variant="outline">
							{c.hero.projects}
						</LinkButton>
						<LinkButton href={resolve(localizeHref('/profile'))} variant="outline">
							{c.hero.profile}
						</LinkButton>
						<LinkButton href={resolve(localizeHref('/contact'))} variant="solid">
							{c.hero.contact} <span aria-hidden="true">→</span>
						</LinkButton>
					</div>
				</div>
			</div>
		</section>

		<Separator class="rule" />

		<section class="block" aria-labelledby="home-theme">
			<span class="kicker">{c.theme.kicker}</span>
			<h2 class="sec" id="home-theme">{c.theme.title}</h2>
			{#each c.theme.leads as text (text)}
				<p class="sec-lead">{text}</p>
			{/each}
			<div class="principles">
				{#each c.theme.principles as item, i (item.title)}
					<div class="principle">
						<span class="num">0{i + 1}</span>
						<h3>{item.title}</h3>
						<p>{item.text}</p>
					</div>
				{/each}
			</div>
		</section>

		<section class="block" aria-labelledby="home-projects">
			<span class="kicker">{c.projectsSection.kicker}</span>
			<h2 class="sec" id="home-projects">{c.projectsSection.title}</h2>
			<div class="cards">
				{#each live as project (project.id)}
					<article class="card">
						<div class="card-top">
							<h3>{project.name}</h3>
							<ProjectStatus status={project.status} label={project.statusLabel} />
						</div>
						<p class="tagline">{project.tagline}</p>
						<p class="desc">{project.summary}</p>
						<div class="card-foot">
							<!-- eslint-disable svelte/no-navigation-without-resolve -- external site -->
							<a class="ext-link" href={project.url} target="_blank" rel="noopener">
								{project.host}
								<ExternalIcon />
							</a>
							<!-- eslint-enable svelte/no-navigation-without-resolve -->
						</div>
					</article>
				{/each}
			</div>
			<div class="center-row">
				<LinkButton href={resolve(localizeHref('/projects'))} variant="outline">
					{c.projectsSection.all} <span aria-hidden="true">→</span>
				</LinkButton>
			</div>
		</section>

		<section class="block" aria-labelledby="home-about">
			<span class="kicker">{c.about.kicker}</span>
			<h2 class="sec" id="home-about">{c.about.title}</h2>
			<div class="band">
				<div>
					{#each c.about.paragraphs as text (text)}
						<p><RichText {text} /></p>
					{/each}
				</div>
				<div class="band-act">
					<LinkButton href={resolve(localizeHref('/profile'))} variant="outline">
						{c.about.more} <span aria-hidden="true">→</span>
					</LinkButton>
				</div>
			</div>
		</section>

		<section class="block" aria-labelledby="home-notes">
			<span class="kicker">{c.notes.kicker}</span>
			<h2 class="sec" id="home-notes">{c.notes.title}</h2>
			<p class="sec-lead">{c.notes.lead}</p>
			<div class="center-row" style="text-align:left; margin-top:22px;">
				<LinkButton href={resolve(localizeHref('/blog'))} variant="outline">
					{c.notes.more} <span aria-hidden="true">→</span>
				</LinkButton>
			</div>
		</section>

		<section class="block" aria-labelledby="home-contact">
			<div class="band band-accent">
				<div>
					<h2 id="home-contact">{c.contactBand.title}</h2>
					<p>{c.contactBand.text}</p>
				</div>
				<div class="band-act">
					<LinkButton href={resolve(localizeHref('/contact'))} variant="solid">
						{c.contactBand.cta} <span aria-hidden="true">→</span>
					</LinkButton>
				</div>
			</div>
		</section>
	</div>
</main>
