<script lang="ts">
	import Footer from '$lib/blocks/Footer.svelte';
	import Nav from '$lib/blocks/Nav.svelte';
	import '../app.css';
	let { children } = $props();
</script>

<div>
	<Nav />
		{@render children()}
	<Footer />
</div>