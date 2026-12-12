<script lang="ts">
	import type { PageProps } from './$types';
	import { pageTitle } from '#lib/site.ts';
	import { resolve } from '$app/paths';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import { Avatar, AvatarFallback, AvatarImage } from '@ui-sdk/svelte/avatar';
	import avatar from '#lib/assets/avatar.png';
	import LinkButton from '#lib/components/LinkButton.svelte';
	import RichText from '#lib/components/RichText.svelte';

	let { data }: PageProps = $props();
	const c = $derived(data.content);
	const lang = $derived(data.fallback ? 'ja' : undefined);
</script>

<svelte:head>
	<title>{pageTitle(c.profile.title)}</title>
</svelte:head>

<main id="main" {lang}>
	<div class="wrap">
		<div class="profile-head">
			<Avatar class="profile">
				<AvatarImage src={avatar} alt={c.name} width="512" height="512" />
				<AvatarFallback>{c.name}</AvatarFallback>
			</Avatar>
			<div>
				<span class="kicker">Profile</span>
				<h1>{c.name}</h1>
				<p class="role">{c.hero.role}</p>
				<p class="motto-line">{c.profile.motto}</p>
			</div>
		</div>

		<section class="block" aria-labelledby="pf-doing">
			<h2 class="sec" id="pf-doing" style="margin-top:0;">{c.profile.doingTitle}</h2>
			<ul class="plain">
				{#each c.profile.doing as item (item)}
					<li>{item}</li>
				{/each}
			</ul>
		</section>

		<section class="block" aria-labelledby="pf-stack">
			<h2 class="sec" id="pf-stack" style="margin-top:0;">{c.profile.stackTitle}</h2>
			<p class="stack-note">{c.profile.stackLead}</p>
			<dl class="tech-stack">
				{#each c.profile.stack as group (group.group)}
					<div class="tech-row">
						<dt>{group.group}</dt>
						<dd>
							<ul class="tech-chips">
								{#each group.items as item (item)}
									<li>{item}</li>
								{/each}
							</ul>
						</dd>
					</div>
				{/each}
			</dl>
		</section>

		<section class="block" aria-labelledby="pf-bg">
			<h2 class="sec" id="pf-bg" style="margin-top:0;">{c.profile.backgroundTitle}</h2>
			{#each c.profile.background as text (text)}
				<p class="sec-lead"><RichText {text} /></p>
			{/each}
		</section>

		<section class="block" aria-labelledby="pf-now">
			<h2 class="sec" id="pf-now" style="margin-top:0;">{c.profile.nowTitle}</h2>
			<p class="sec-lead">{c.profile.nowLead}</p>
			<div class="now-list">
				{#each c.projects as project (project.id)}
					<div class="now-item">
						<h3>{project.name}</h3>
						<p>{project.now}</p>
					</div>
				{/each}
			</div>
		</section>

		<section class="block" aria-labelledby="pf-topics">
			<h2 class="sec" id="pf-topics" style="margin-top:0;">{c.profile.topicsTitle}</h2>
			<div class="topic-chips">
				{#each c.profile.topics as topic (topic)}
					<span class="tchip">{topic}</span>
				{/each}
			</div>
			<div style="margin-top:28px;">
				<LinkButton href={resolve(localizeHref('/contact'))} variant="solid">
					{c.profile.contactCta} <span aria-hidden="true">→</span>
				</LinkButton>
			</div>
		</section>
	</div>
</main>
