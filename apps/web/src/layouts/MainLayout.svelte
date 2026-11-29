<script lang='ts'>
	import type { ComponentProps, Snippet } from 'svelte';
	import BaseHead from '../components/BaseHead.svelte';

	type Props = ComponentProps<typeof BaseHead> & {
		children: Snippet;
		subnav?: Snippet;
		customClass?: string;
		bgClass?: string;
	};

	// TODO: update default background color to a brown tone
	let { subnav, children, bgClass = 'bg-white/10', customClass, ...head }: Props = $props();
</script>

<BaseHead {...head} />
<div
	class:list={[
		'flex min-h-screen max-w-screen flex-col overflow-x-clip break-words [color-scheme:white] [word-break:break-word]',
		bgClass,
		customClass
	]}
>
	{@render subnav?.()}
	<main id='main' class='relative z-10 flex flex-1 flex-col'>
		{@render children()}
	</main>
</div>
