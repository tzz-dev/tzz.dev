<script lang="ts">
	import type { PageProps } from './$types';
	import { Button } from '@ui-sdk/svelte/button';
	import { Checkbox, CheckboxIndicator } from '@ui-sdk/svelte/checkbox';
	import { Field, FieldError, FieldLabel } from '@ui-sdk/svelte/field';
	import { Input } from '@ui-sdk/svelte/input';
	import {
		Select,
		SelectContent,
		SelectItem,
		SelectTrigger,
		SelectValue
	} from '@ui-sdk/svelte/select';
	import { Textarea } from '@ui-sdk/svelte/textarea';
	import { introTitle } from '#lib/site.ts';
	import { resolve } from '$app/paths';
	import { localizeHref } from '#lib/paraglide/runtime.js';

	let { data }: PageProps = $props();
	const c = $derived(data.content);
	const p = $derived(c.contactPage);
	// The policy name inside the consent title is the link.
	const [consentBefore, consentAfter] = $derived(p.consentTitle.split(p.consentLink));
	const lang = $derived(data.fallback ? 'ja' : undefined);

	let done = $state(false);
	let sending = $state(false);
	let failed = $state(false);
	let form = $state<HTMLFormElement>();
	let formKey = $state(0);

	// ui-sdk checks the required fields before this runs.
	async function submit(event: SubmitEvent) {
		event.preventDefault();
		if (!form || sending) return;
		const data = new FormData(form);
		const value = (key: string) => {
			const entry = data.get(key);
			return typeof entry === 'string' ? entry : '';
		};
		sending = true;
		failed = false;
		try {
			const response = await fetch('/api/contact', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					name: value('name'),
					company: value('company'),
					email: value('email'),
					topic: value('topic'),
					message: value('message'),
					consent: data.has('consent'),
					website: value('website')
				})
			});
			if (response.ok) done = true;
			else failed = true;
		} catch {
			failed = true;
		} finally {
			sending = false;
		}
	}

	function back() {
		done = false;
		failed = false;
		formKey += 1;
	}
</script>

<svelte:head>
	<title>{introTitle(p.title, c.name)}</title>
</svelte:head>

<main id="main" {lang}>
	<div class="wrap">
		<div class="page-head">
			<span class="kicker">Contact</span>
			<h1 class="page-title">{p.title}</h1>
			<p class="page-lead">{p.leads[0]}</p>
			<p class="page-lead" style="margin-top:10px;">{p.leads[1]}</p>
		</div>

		{#key formKey}
			<form class="form-shell" bind:this={form} onsubmit={submit} hidden={done}>
				<Field name="name">
					<FieldLabel>{p.fields.name}<span class="req">{p.required}</span></FieldLabel>
					<Input type="text" autocomplete="name" required />
					<FieldError match="valueMissing">{p.errors.name}</FieldError>
				</Field>
				<Field name="company">
					<FieldLabel>{p.fields.company}<span class="opt">{p.optional}</span></FieldLabel>
					<Input type="text" autocomplete="organization" />
				</Field>
				<Field name="email">
					<FieldLabel>{p.fields.email}<span class="req">{p.required}</span></FieldLabel>
					<Input type="email" autocomplete="email" required />
					<FieldError match="valueMissing">{p.errors.email}</FieldError>
					<FieldError match="typeMismatch">{p.errors.email}</FieldError>
				</Field>
				<Field name="topic">
					<FieldLabel>{p.fields.topic}<span class="req">{p.required}</span></FieldLabel>
					<Select required placeholder={p.select} items={p.topics}>
						<SelectTrigger>
							<SelectValue />
						</SelectTrigger>
						<SelectContent>
							{#each p.topics as topic (topic.value)}
								<SelectItem value={topic.value}>{topic.label}</SelectItem>
							{/each}
						</SelectContent>
					</Select>
					<FieldError match="valueMissing">{p.errors.topic}</FieldError>
				</Field>
				<Field name="message">
					<FieldLabel>{p.fields.message}<span class="req">{p.required}</span></FieldLabel>
					<Textarea required />
					<FieldError match="valueMissing">{p.errors.message}</FieldError>
				</Field>
				<Field name="consent" class="consent-field">
					<Checkbox required>
						<CheckboxIndicator aria-hidden="true" />
					</Checkbox>
					<FieldLabel>
						<strong>
							{consentBefore}<a
								href={resolve(localizeHref('/privacy'))}
								target="_blank"
								rel="noopener"
							>
								{p.consentLink}
							</a>{consentAfter}
						</strong><span class="req">{p.required}</span>
					</FieldLabel>
					<FieldError match="valueMissing">{p.errors.consent}</FieldError>
				</Field>
				<input
					class="hp"
					type="text"
					name="website"
					tabindex="-1"
					autocomplete="off"
					aria-hidden="true"
				/>
				<div class="form-actions">
					<Button type="submit" class="pill" data-variant="solid" disabled={sending}>
						{sending ? p.sending : p.submit}
					</Button>
					{#if failed}
						<p class="send-error" role="alert">{p.sendError}</p>
					{/if}
				</div>
			</form>
		{/key}

		<div class="done-box" hidden={!done} tabindex="-1" role="status">
			<div class="check-ring" aria-hidden="true">
				<svg
					width="30"
					height="30"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2.4"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<path d="M4 12.5l5 5L20 6.5" />
				</svg>
			</div>
			<h2>{p.doneTitle}</h2>
			<p>{p.doneText}</p>
			<Button class="pill" onclick={back}>{p.back}</Button>
		</div>
	</div>
</main>
