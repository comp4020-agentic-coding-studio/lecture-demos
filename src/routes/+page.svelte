<script lang="ts">
	import { invalidateAll } from '$app/navigation';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();

	// Every room's changes come down this one stream; each one re-runs the
	// page's load, so the feed and the room counts stay current.
	$effect(() => {
		if (!data.user) return;
		const events = new EventSource('/feed');
		events.onmessage = () => invalidateAll();
		return () => events.close();
	});

	const stamp = (at: Date) =>
		at.toLocaleString('en-AU', {
			month: 'short',
			day: 'numeric',
			hour: 'numeric',
			minute: '2-digit',
			timeZone: 'Australia/Sydney',
		});
</script>

<svelte:head>
	<title>lecture-demos: rooms, cards, community</title>
</svelte:head>

<div class="cl-home">
	<aside class="cl-left">
		<p class="cl-logo"><a href="/">lecture-demos</a></p>
		{#if data.user}
			<form method="POST" action="?/create" class="cl-post">
				<label for="room-name">create a posting</label>
				<input id="room-name" name="name" type="text" placeholder="name a new room" required />
				<button>post</button>
			</form>
			{#if form?.message}<p class="error" role="alert">{form.message}</p>{/if}
		{:else}
			<p><a href="/login">create a posting</a></p>
		{/if}
		<ul class="cl-links">
			<li><a href="/readme/">about</a></li>
			<li><a href="/readme/">help, faq, abuse, legal</a></li>
			<li><a href="#feed">live feed</a></li>
		</ul>
	</aside>

	<div class="cl-centre">
		<h1>canberra</h1>

		<section aria-labelledby="rooms-heading" class="cl-box">
			<h2 id="rooms-heading"><a href="#rooms-heading">rooms</a></h2>
			{#if data.rooms.length}
				<ul class="cl-cols">
					{#each data.rooms as r (r.id)}
						<li>
							<a href="/rooms/{r.id}">{r.name}</a>
							<span class="cl-count">({r.cards})</span>
						</li>
					{/each}
				</ul>
			{:else}
				<p class="meta">no rooms yet</p>
			{/if}
		</section>

		<section aria-labelledby="feed-heading" class="cl-box" id="feed">
			<h2 id="feed-heading">live feed: all cards, all rooms</h2>
			{#if !data.user}
				<p class="meta"><a href="/login">sign in</a> to see what everyone is posting, as it happens</p>
			{:else if data.feed.length}
				<ol class="cl-feed" aria-live="polite">
					{#each data.feed as c (c.id)}
						<li class="cl-row" class:cl-gone={c.kind === 'deleted'}>
							<time datetime={c.at.toISOString()}>{stamp(c.at)}</time>
							{#if c.kind === 'deleted'}
								<del>{c.text}</del>
							{:else}
								<a href="/rooms/{c.roomId}">{c.text}</a>
							{/if}
							<span class="cl-where">({c.room})</span>
							<span class="cl-tag cl-{c.kind}">{c.kind === 'created' ? 'new' : c.kind}</span>
							<span class="cl-by">posted by {c.author}</span>
						</li>
					{/each}
				</ol>
			{:else}
				<p class="meta">nothing posted yet</p>
			{/if}
		</section>
	</div>
</div>
