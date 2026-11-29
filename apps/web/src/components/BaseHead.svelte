<script lang='ts'>
	import { page } from '$app/state';
	import smartypants from 'smartypants';
	import siteInfo from '~/data/site-info';
	import Favicon from './Favicon.svelte';
	import SEO from './SEO.svelte';

	type Image = {
		src: string;
		alt: string;
	};

	type Props = {
		title?: string;
		rawTitle?: string;
		description?: string;
		image?: Image;
		canonicalURL?: URL | null;
		pageType?: 'website' | 'article';
	};

	let {
		title: pageTitle,
		rawTitle,
		description = siteInfo.description,
		image = siteInfo.image,
		canonicalURL: canonicalURLProp,
		pageType = 'website'
	}: Props = $props();

	const title = $derived(rawTitle ?? [pageTitle, siteInfo.name].filter(Boolean).join(' | '));
	const resolvedTitle = $derived(smartypants(title, 1));
	const canonicalURL = $derived(
		canonicalURLProp === undefined ? new URL(page.url.href) : canonicalURLProp
	);
	const resolvedImage = $derived({
		src: new URL(image.src, page.url.origin).toString(),
		alt: image.alt
	});
</script>

<svelte:head>
	<!-- High Priority Global Metadata -->
	<title>{resolvedTitle}</title>
</svelte:head>

<!-- Low Priority Global Metadata -->
<Favicon />
<SEO
	name={siteInfo.name}
	{title}
	{description}
	image={resolvedImage}
	{canonicalURL}
	og={{ type: pageType }}
/>
