<script>
	import { onMount } from 'svelte';
	import { page } from '$app/state';

	import { Headphones, House, HandCoins, PhoneCall, Files } from '@lucide/svelte';

	
	// Determine active page based on current route
	const currentPath = $derived(page.url.pathname);

	const NavItems = [
		{ name: 'Home', path: '/', Icon: House },
		{ name: 'Rent Now', path: '/rents', Icon: HandCoins },
		{ name: 'Support', path: '/support', Icon: Headphones },
		{ name: 'Contact', path: '/contact', Icon: PhoneCall },
		{ name: 'About', path: '/about', Icon: Files },
	];
</script>


<!-- Navigation Bar -->
<nav class="flex items-center justify-between px-4 py-3 md:px-5 lg:px-[8rem] bg-none">
	<div class="flex items-center">
		<div class="flex items-center">
			<span class="ml-2 text-lg font-bold text-white md:text-xl">Pait</span>
		</div>
	</div>

	<!-- Desktop Menu with SvelteKit active states -->
	<div
		class="hidden items-center rounded-xl border-4 border-gray-500 bg-gray-100 px-2 py-2 backdrop-blur-lg md:flex lg:space-x-6 lg:px-8"
	>
		{#each NavItems as item}
			<a
				href={item.path}
				class="rounded-lg px-3 py-2 transition-colors duration-200 {currentPath === item.path
					? 'bg-gray-300'
					: 'hover:bg-gray-300'}"
			>
				{item.name}
			</a>
		{/each}
	</div>

	<div class="flex items-center space-x-4">
		<!-- svelte-ignore a11y_consider_explicit_label -->
		<!-- <button class="hidden md:block">
			<lord-icon
				src="https://cdn.lordicon.com/fkdzyfle.json"
				trigger="hover"
				colors="primary:#ffffff,secondary:#ffffff"
				style="size:35px"
			>
			</lord-icon>
		</button> -->
		<!-- svelte-ignore a11y_consider_explicit_label -->
		<!-- <button class="hidden md:block">
			<lord-icon
				src="https://cdn.lordicon.com/vspbqszr.json"
				trigger="hover"
				colors="primary:#ffffff,secondary:#ffffff"
				style="size:35px"
			>
			</lord-icon>
		</button> -->

		
	</div>

	<!-- Mobile Menu -->
	<div
	class="md:hidden items-center mx-auto flex justify-center fixed bottom-1 rounded-xl border-4 border-gray-500 bg-gray-100 px-2 py-2 space-x-6"
>
	{#each NavItems as item (item.path)}
		<div class="relative group">
			<a
				href={item.path}
				class="rounded-lg px-3 py-2 transition-colors duration-200 flex flex-col items-center justify-center {currentPath === item.path
					? 'bg-gray-300'
					: 'hover:bg-gray-300'}"
			>
				<item.Icon class="h-6 w-6" />
			</a>

			<!-- Tooltip -->
			<span
				class="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 rounded bg-black px-2 py-1 text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200"
			>
				{item.name}
			</span>
		</div>
	{/each}
</div>

</nav>
