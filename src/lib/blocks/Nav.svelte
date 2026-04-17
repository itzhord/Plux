<script lang="ts">
	import { page } from '$app/state';
	import { Button } from '$lib/components/ui/button/index.js';
	import { CarFront, Headphones, House, HandCoins, PhoneCall, Files } from '@lucide/svelte';

	const currentPath = $derived(page.url.pathname);

	const navItems = [
		{ name: 'Home', path: '/', Icon: House },
		{ name: 'Fleet', path: '/rents', Icon: HandCoins },
		{ name: 'Support', path: '/support', Icon: Headphones },
		{ name: 'Contact', path: '/contact', Icon: PhoneCall },
		{ name: 'About', path: '/about', Icon: Files }
	];
</script>

<nav class="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
	<div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
		<a href="/" class="group flex items-center gap-3">
			<div class="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/25 transition group-hover:scale-105">
				<CarFront class="h-5 w-5" />
			</div>
			<div>
				<p class="text-lg font-semibold tracking-tight text-white">Plux</p>
				<p class="text-xs text-slate-400">Premium car rentals</p>
			</div>
		</a>

		<div class="hidden items-center gap-2 lg:flex">
			{#each navItems as item}
				<a
					href={item.path}
					class={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
						currentPath === item.path
							? 'bg-white text-slate-950 shadow-sm'
							: 'text-slate-300 hover:bg-white/5 hover:text-white'
					}`}
				>
					<item.Icon class="h-4 w-4" />
					{item.name}
				</a>
			{/each}
		</div>

		<div class="hidden items-center gap-3 sm:flex">
			<Button href="/rents" variant="secondary">Browse fleet</Button>
			<Button href="/contact">Book support</Button>
		</div>
	</div>

	<div class="border-t border-white/10 lg:hidden">
		<div class="mx-auto grid max-w-7xl grid-cols-5 gap-1 px-2 py-2 sm:px-4">
			{#each navItems as item}
				<a
					href={item.path}
					class={`flex flex-col items-center justify-center rounded-2xl px-2 py-2 text-xs font-medium transition ${
						currentPath === item.path
							? 'bg-white text-slate-950'
							: 'text-slate-300 hover:bg-white/5 hover:text-white'
					}`}
				>
					<item.Icon class="h-5 w-5" />
					<span class="mt-1">{item.name}</span>
				</a>
			{/each}
		</div>
	</div>
</nav>
