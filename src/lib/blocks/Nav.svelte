<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { Button } from '$lib/components/ui/button/index.js';
	import { CarFront, Compass, Headphones, House, PhoneCall, ShieldCheck, Sparkles } from '@lucide/svelte';

	const currentPath = $derived(page.url.pathname);
	let navElement: HTMLElement | null = null;
	let navTheme = $state<'dark' | 'light'>('dark');

	const navShellClass = $derived(
		navTheme === 'light'
			? 'border-slate-200/80 bg-[rgba(242,235,226,0.88)] text-slate-950 shadow-[0_18px_60px_-42px_rgba(15,23,42,0.28)]'
			: 'border-white/10 bg-slate-950/88 text-white'
	);

	const surfaceChipClass = $derived(
		navTheme === 'light'
			? 'border-slate-200 bg-white/80 text-slate-700'
			: 'border-white/10 bg-white/5 text-slate-300'
	);

	const brandTextClass = $derived(navTheme === 'light' ? 'text-slate-950' : 'text-white');
	const brandSubtextClass = $derived(navTheme === 'light' ? 'text-slate-600' : 'text-slate-400');
	const badgeClass = $derived(
		navTheme === 'light'
			? 'border-slate-200 bg-white/80 text-slate-700'
			: 'border-white/10 bg-white/5 text-slate-300'
	);

	function updateTheme() {
		if (!navElement || typeof window === 'undefined') return;

		const rect = navElement.getBoundingClientRect();
		const pointX = Math.round(window.innerWidth / 2);
		const pointY = Math.min(window.innerHeight - 1, Math.max(0, rect.bottom + 8));
		const hit = document.elementFromPoint(pointX, pointY);

		let node: Element | null = hit;

		while (node) {
			if (node instanceof HTMLElement && node.dataset.navScheme) {
				navTheme = node.dataset.navScheme === 'light' ? 'light' : 'dark';
				return;
			}

			node = node.parentElement;
		}

		navTheme = 'dark';
	}

	onMount(() => {
		updateTheme();

		const handleScroll = () => requestAnimationFrame(updateTheme);

		window.addEventListener('scroll', handleScroll, { passive: true });
		window.addEventListener('resize', handleScroll);

		return () => {
			window.removeEventListener('scroll', handleScroll);
			window.removeEventListener('resize', handleScroll);
		};
	});

	const navItems = [
		{ name: 'Home', path: '/', Icon: House },
		{ name: 'Fleet', path: '/rents', Icon: CarFront },
		{ name: 'How it works', path: '/about', Icon: Sparkles },
		{ name: 'Support', path: '/support', Icon: Headphones },
		{ name: 'Contact', path: '/contact', Icon: PhoneCall },
		{ name: 'About', path: '/about', Icon: Compass }
	];
</script>

<nav
	bind:this={navElement}
	class={`sticky top-0 z-50 border-b backdrop-blur-xl supports-[backdrop-filter]:bg-opacity-100 ${navShellClass}`}
>
	<div class="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
		<div class="flex items-center justify-between gap-4">
			<a href="/" class="group flex items-center gap-3">
				<div class={`flex h-12 w-12 items-center justify-center rounded-[1.15rem] border transition duration-200 group-hover:-translate-y-0.5 group-hover:scale-[1.02] ${navTheme === 'light' ? 'border-slate-200 bg-white/80 text-amber-600 shadow-[0_20px_50px_-24px_rgba(15,23,42,0.15)]' : 'border-white/10 bg-[linear-gradient(145deg,rgba(251,191,36,0.22),rgba(255,255,255,0.06))] text-amber-200 shadow-[0_20px_50px_-24px_rgba(251,191,36,0.7)]'}`}>
					<CarFront class="h-5 w-5" />
				</div>
				<div>
					<p class={`text-lg font-semibold tracking-tight ${brandTextClass}`}>Plux</p>
					<p class={`text-xs ${brandSubtextClass}`}>Premium booking platform</p>
				</div>
			</a>

			<div class="hidden items-center gap-3 md:flex">
				<div class={`rounded-full px-3 py-2 text-xs ${surfaceChipClass}`}>
					<span class="inline-flex items-center gap-2">
						<ShieldCheck class="h-4 w-4 text-amber-300" />
						4.9 renter rating · transparent pricing
					</span>
				</div>
				<Button href="/rents" variant="secondary">Browse fleet</Button>
				<Button href="/contact">Start booking</Button>
			</div>
		</div>

		<div class="mt-4 hidden items-center justify-between gap-4 lg:flex">
			<div class="flex items-center gap-2">
				{#each navItems as item}
					<a
						href={item.path}
						class={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
							currentPath === item.path
								? navTheme === 'light'
									? 'border-slate-300 bg-white text-slate-950'
									: 'border-amber-300/40 bg-amber-300/10 text-amber-200'
								: navTheme === 'light'
									? 'border-slate-200 bg-white/70 text-slate-700 hover:border-slate-300 hover:bg-white hover:text-slate-950'
									: 'border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:bg-white/10 hover:text-white'
						}`}
					>
						<item.Icon class="h-4 w-4" />
						{item.name}
					</a>
				{/each}
			</div>
			<div class={`text-xs ${brandSubtextClass}`}>
				Fast pickup, premium vehicles, and cleaner checkout.
			</div>
		</div>

		<div class="mt-4 flex gap-2 overflow-x-auto pb-1 lg:hidden">
			{#each navItems as item}
				<a
					href={item.path}
					class={`inline-flex min-w-max items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
						currentPath === item.path
							? navTheme === 'light'
								? 'border-slate-300 bg-white text-slate-950'
								: 'border-amber-300/40 bg-amber-300/10 text-amber-200'
							: navTheme === 'light'
								? 'border-slate-200 bg-white/70 text-slate-700'
								: 'border-white/10 bg-white/5 text-slate-300'
					}`}
				>
					<item.Icon class="h-4 w-4" />
					{item.name}
				</a>
			{/each}
		</div>
	</div>
</nav>
