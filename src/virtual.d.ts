declare module 'virtual:post-dates' {
	const dates: Record<string, { created?: string; updated?: string; mtime: string }>;
	export default dates;
}
