<script lang='ts'>
	import { page } from '$app/state';

	type Image = {
		src: string;
		alt: string;
	};

	type SEOMetadata = {
		name: string;
		title: string;
		description: string;
		image: Image;
		canonicalURL?: URL | string | null;
		locale?: string;
	};

	type OpenGraph = Partial<SEOMetadata> & {
		type?: string;
	};

	type Twitter = Partial<SEOMetadata> & {
		handle?: string;
		card?: 'summary' | 'summary_large_image';
	};

	type Props = SEOMetadata & {
		og?: OpenGraph;
		twitter?: Twitter;
	};

	let {
		name,
		title,
		description,
		image,
		locale = 'en',
		canonicalURL: canonicalURLProp,
		og: ogProps,
		twitter: twitterProps
	}: Props = $props();

	const canonicalURL = $derived(
		canonicalURLProp === undefined ? new URL(page.url.pathname, page.url.origin) : canonicalURLProp
	);

	const og = $derived({
		name,
		title,
		description,
		canonicalURL,
		image,
		locale,
		type: 'website',
		...ogProps
	} satisfies OpenGraph);

	const twitter = $derived({
		name,
		title,
		description,
		canonicalURL,
		image,
		locale,
		card: 'summary_large_image',
		...twitterProps
	} satisfies Twitter);

	/**
	 * Enforce some standard canonical URL formatting across the site.
	 */
	function formatCanonicalURL(url: string | URL) {
		const path = url.toString();
		const hasQueryParams = path.includes('?');
		// If there are query params, make sure the URL has no trailing slash
		if (hasQueryParams) {
			path.replace(/\/?$/, '');
		}
		// otherwise, canonical URL always has a trailing slash
		return path.replace(/\/?$/, hasQueryParams ? '' : '/');
	}
</script>

<svelte:head>
	<!-- Page Metadata -->
	{#if canonicalURL}
		<link rel='canonical' href={formatCanonicalURL(canonicalURL)} />
	{/if}
	<meta name='description' content={description} />

	<!-- OpenGraph Tags -->
	<meta property='og:title' content={og.title} />
	<meta property='og:type' content={og.type} />
	{#if og.canonicalURL}
		<meta property='og:url' content={formatCanonicalURL(og.canonicalURL)} />
	{/if}
	<meta property='og:locale' content={og.locale} />
	<meta property='og:description' content={og.description} />
	<meta property='og:site_name' content={og.name} />
	{#if og.image}
		<meta property='og:image' content={og.image.src} />
		<meta property='og:image:alt' content={og.image.alt} />
	{/if}

	<!-- Twitter Tags -->
	{#if twitter.card}
		<meta name='twitter:card' content={twitter.card} />
	{/if}
	{#if twitter.handle}
		<meta name='twitter:site' content={twitter.handle} />
	{/if}
	<meta name='twitter:title' content={twitter.title} />
	<meta name='twitter:description' content={twitter.description} />
	{#if twitter.image}
		<meta name='twitter:image' content={twitter.image.src} />
		<meta name='twitter:image:alt' content={twitter.image.alt} />
	{/if}

	<!--
		Robots meta tag for Google Search.
		Enables a large image preview in Google search results, most pertinently in Chrome’s “Discover” view on mobile.
		See: https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag#max-image-preview
	-->
	<meta name='robots' content='max-image-preview:large' />
</svelte:head>
