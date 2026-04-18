<script lang="ts">
	import Footer from '$lib/blocks/Footer.svelte';
	import Nav from '$lib/blocks/Nav.svelte';
	import '../app.css';
	let { children } = $props();
  </script>
  
  <div class="flex min-h-dvh flex-col">
	<Nav />
	<main class="flex-1">
	  {@render children()}
	</main>
	<Footer />
  </div>