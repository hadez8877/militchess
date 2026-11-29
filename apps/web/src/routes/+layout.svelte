<script lang='ts'>
	import type { LayoutProps } from './$types';
	import MainLayout from '~/layouts/MainLayout.svelte';
	import '~/styles/tailwind.css';

	let { children }: LayoutProps = $props();
</script>

<MainLayout>
	{@render children()}
</MainLayout>
