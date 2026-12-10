<script lang="ts">
	type Props = { status: 'live' | 'planned'; label: string };
	let { status, label }: Props = $props();
</script>

<span class="chip {status === 'live' ? 'chip-live' : 'chip-plan'}">
	<span class="dot"></span>{label}
</span>
