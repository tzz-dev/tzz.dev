<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import { getLocale } from '#lib/paraglide/runtime.js';

	type Props = {
		/** One `YYYY-MM-DD` per post (the day it was written), repeated when several share a day. */
		dates: string[];
	};

	let { dates }: Props = $props();

	const counts = $derived.by(() => {
		const perDay: Record<string, number> = {};
		for (const date of dates) perDay[date] = (perDay[date] ?? 0) + 1;
		return perDay;
	});

	// Years that have posts, newest first; the newest is shown first.
	const years = $derived([...new Set(dates.map((d) => +d.slice(0, 4)))].sort((a, b) => b - a));
	let picked = $state<number>();
	const year = $derived(picked ?? years[0]);

	const dayFmt = $derived(
		new Intl.DateTimeFormat(getLocale(), { dateStyle: 'long', timeZone: 'UTC' })
	);
	const monthFmt = $derived(
		new Intl.DateTimeFormat(getLocale(), { month: 'short', timeZone: 'UTC' })
	);

	// Weeks are columns, starting on Sunday like GitHub's graph; row 1 holds the month names.
	const grid = $derived.by(() => {
		const start = Date.UTC(year, 0, 1);
		const offset = new Date(start).getUTCDay();
		const days = (Date.UTC(year + 1, 0, 1) - start) / 86400000;
		const cells = Array.from({ length: days }, (_, i) => {
			const time = start + i * 86400000;
			const key = new Date(time).toISOString().slice(0, 10);
			const count = counts[key] ?? 0;
			return {
				key,
				count,
				label: dayFmt.format(time),
				column: Math.floor((offset + i) / 7) + 1,
				row: ((offset + i) % 7) + 2
			};
		});
		const months = Array.from({ length: 12 }, (_, month) => ({
			name: monthFmt.format(Date.UTC(year, month, 1)),
			column: cells.find(
				(c) => c.key === new Date(Date.UTC(year, month, 1)).toISOString().slice(0, 10)
			)!.column
		}));
		return { cells, months, columns: Math.floor((offset + days - 1) / 7) + 1 };
	});

	const total = $derived(grid.cells.reduce((sum, c) => sum + c.count, 0));
</script>

<div class="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
	<p class="text-sm text-neutral-600 dark:text-neutral-400">
		{m.heatmap_total({ count: total, year })}
	</p>
	{#if years.length > 1}
		<div class="flex gap-1" role="group" aria-label={m.heatmap_year()}>
			{#each years as y (y)}
				<button
					type="button"
					aria-pressed={y === year}
					onclick={() => (picked = y)}
					class="h-8 min-w-14 border px-3 text-sm transition-colors {y === year
						? 'border-(--accent-strong) bg-(--accent-strong) text-white'
						: 'border-transparent text-neutral-600 hover:text-(--ui-foreground) dark:text-neutral-400'}"
				>
					{y}
				</button>
			{/each}
		</div>
	{/if}
</div>

<div class="mt-3 overflow-x-auto border border-(--line) p-4">
	<div
		class="heatmap"
		style:--columns={grid.columns}
		role="img"
		aria-label={m.heatmap_total({ count: total, year })}
	>
		{#each grid.months as month (month.column)}
			<span class="month" style:grid-column={month.column}>{month.name}</span>
		{/each}
		{#each grid.cells as cell (cell.key)}
			<span
				class="cell"
				data-level={Math.min(cell.count, 4)}
				style:grid-column={cell.column}
				style:grid-row={cell.row}
				title={m.heatmap_day({ date: cell.label, count: cell.count })}
			></span>
		{/each}
	</div>
</div>

<style>
	div.border {
		--line: color-mix(in oklab, var(--ui-foreground) 30%, var(--canvas));
	}

	.heatmap {
		display: grid;
		grid-template-rows: auto repeat(7, auto);
		gap: 3px;
		/* Fill the box, but never get smaller than 11px cells: then the box scrolls sideways. */
		grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
		min-width: calc(var(--columns) * 14px);
	}

	.month {
		grid-row: 1;
		font-size: 11px;
		line-height: 1.6;
		white-space: nowrap;
		color: var(--ui-muted-foreground);
	}

	.cell {
		aspect-ratio: 1;
		background: color-mix(in oklab, var(--ui-foreground) 7%, var(--canvas));
	}

	.cell[data-level='1'] {
		background: color-mix(in oklab, var(--accent) 35%, var(--canvas));
	}

	.cell[data-level='2'] {
		background: color-mix(in oklab, var(--accent) 60%, var(--canvas));
	}

	.cell[data-level='3'] {
		background: color-mix(in oklab, var(--accent) 80%, var(--canvas));
	}

	.cell[data-level='4'] {
		background: var(--accent);
	}
</style>
