<script lang="ts">
	import Footer from '$lib/blocks/Footer.svelte';
	import Nav from '$lib/blocks/Nav.svelte';
	import '../app.css';
	let { children } = $props();
  </script>
  
  <div class="relative min-h-screen flex flex-col">
	<div class="top-0 sticky z-50 w-full">
	  <Nav />
	</div>
	<div class="flex-grow flex flex-col">
	  {@render children()}
	</div>
	<div class="top-0  w-full">
	<Footer />
	</div>
  </div>