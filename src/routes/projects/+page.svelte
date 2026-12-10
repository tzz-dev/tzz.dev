<script lang="ts">
	import type { PageProps } from './$types';
	import { introTitle } from '#lib/site.ts';
	import ExternalIcon from '#lib/components/ExternalIcon.svelte';
	import ProjectStatus from '#lib/components/ProjectStatus.svelte';

	let { data }: PageProps = $props();
	const c = $derived(data.content);
	const lang = $derived(data.fallback ? 'ja' : undefined);
	const labels = $derived(c.projectsPage.labels);
</script>

<svelte:head>
	<title>{introTitle(c.projectsPage.title, c.name)}</title>
</svelte:head>

<main id="main" {lang}>
	<div class="wrap">
		<div class="page-head">
			<span class="kicker">Projects</span>
			<h1 class="page-title">{c.projectsPage.title}</h1>
			<p class="page-lead">{c.projectsPage.lead}</p>
		</div>

		{#each c.projects as project, i (project.id)}
			<article
				class="project"
				aria-labelledby="pj-{project.id}"
				style={i === c.projects.length - 1 ? 'border-bottom:none;' : undefined}
			>
				<div class="project-head">
					<h2 id="pj-{project.id}">{project.name}</h2>
					<ProjectStatus status={project.status} label={project.statusLabel} />
				</div>
				<p class="tagline">{project.tagline}</p>
				{#each project.body as text (text)}
					<p class="body">{text}</p>
				{/each}
				{#if project.values.length}
					<h3 class="sub">{c.projectsPage.values}</h3>
					<ul class="checks">
						{#each project.values as value (value)}
							<li>{value}</li>
						{/each}
					</ul>
				{/if}
				<dl class="meta-table">
					<div class="cell">
						<dt>{labels.role}</dt>
						<dd>{project.role}</dd>
					</div>
					<div class="cell">
						<dt>{labels.status}</dt>
						<dd>{project.statusLabel}</dd>
					</div>
					<div class="cell">
						<dt>{labels.link}</dt>
						<dd>
							<!-- eslint-disable svelte/no-navigation-without-resolve -- external site -->
							<a href={project.url} target="_blank" rel="noopener">
								{project.host}
								<ExternalIcon size={13} />
							</a>
							<!-- eslint-enable svelte/no-navigation-without-resolve -->
						</dd>
					</div>
				</dl>
			</article>
		{/each}
	</div>
</main>
