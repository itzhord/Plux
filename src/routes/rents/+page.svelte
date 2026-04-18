<script lang="ts">
  import { Button } from '$lib/components/ui/button/index.js';
  import { Input } from '$lib/components/ui/input/index.js';
  import { allCars } from '$lib/carStore.svelte';
  import { ArrowRight, CarFront, Fuel, Search, ShieldCheck, Star, Users } from '@lucide/svelte';

  const cars = allCars.flat().slice(0, 9);

  const stats = [
    { value: '9 min', label: 'average booking time' },
    { value: '21', label: 'cars in the live catalogue' },
    { value: '4.9/5', label: 'average renter rating' }
  ];

  const filters = ['All cars', 'SUV', 'Sedan', 'Luxury', 'Sport'];

  let query = '';

  const formatPrice = (value: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
</script>

<svelte:head>
  <title>Browse Fleet · Plux</title>
  <meta
    name="description"
    content="Browse the Plux fleet with premium cards, clear pricing, and a faster path to booking."
  />
</svelte:head>

<main class="bg-slate-950 text-white">
  <section class="border-b border-white/10 bg-[radial-gradient(circle_at_top_right,_rgba(251,191,36,0.16),_transparent_34%),radial-gradient(circle_at_bottom_left,_rgba(56,189,248,0.16),_transparent_30%)]">
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div class="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <div class="space-y-5">
          <span class="inline-flex rounded-full border border-amber-300/20 bg-amber-300/10 px-4 py-1 text-sm text-amber-200">
            Fleet overview
          </span>
          <h1 class="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Browse premium cars with less friction.
          </h1>
          <p class="max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
            Compare cars by rating, capacity, transmission, and starting price. Every card pushes the user closer to a clean booking decision.
          </p>
        </div>

        <div class="grid gap-4 sm:grid-cols-3">
          {#each stats as stat}
            <div class="rounded-[1.5rem] border border-white/10 bg-white/5 p-5 backdrop-blur">
              <div class="text-2xl font-semibold text-white">{stat.value}</div>
              <p class="mt-1 text-sm text-slate-300">{stat.label}</p>
            </div>
          {/each}
        </div>
      </div>

      <div class="mt-8 rounded-[1.8rem] border border-white/10 bg-white/5 p-4 backdrop-blur">
        <div class="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
          <Input
            bind:value={query}
            placeholder="Search by car, type, or feature"
            class="border-white/10 bg-white/5 text-white placeholder:text-slate-400"
          />
          <div class="flex flex-wrap gap-2 lg:justify-end">
            {#each filters as filter}
              <span class="inline-flex rounded-full border border-white/10 bg-slate-950/60 px-4 py-2 text-sm text-slate-200">
                {filter}
              </span>
            {/each}
          </div>
        </div>
      </div>
    </div>
  </section>

  <section data-nav-scheme="light" class="bg-[#f2ebe2] text-slate-950">
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="grid gap-8 lg:grid-cols-[1fr_0.32fr]">
        <div class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {#each cars as car}
            <article class="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_14px_40px_-28px_rgba(15,23,42,0.45)] transition hover:-translate-y-1 hover:shadow-lg">
              <div class="relative p-5">
                {#if car.favorited}
                  <span class="absolute right-5 top-5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">Popular</span>
                {/if}
                <div class="flex items-start justify-between gap-4">
                  <div>
                    <p class="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">{car.type}</p>
                    <h2 class="mt-2 text-xl font-semibold text-slate-950">{car.name}</h2>
                  </div>
                  <div class="flex items-center gap-1 rounded-full bg-slate-950 px-3 py-1 text-sm font-medium text-white">
                    <Star class="h-4 w-4 fill-current" />
                    {car.rating}
                  </div>
                </div>

                <img src={car.images.main} alt={car.name} class="mt-6 h-40 w-full object-contain transition duration-300 group-hover:scale-[1.03]" />

                <div class="mt-5 grid grid-cols-3 gap-3 text-sm text-slate-600">
                  <div class="rounded-2xl bg-slate-50 p-3 text-center">
                    <p class="font-semibold text-slate-950">{car.capacity ?? '2 People'}</p>
                    <p class="mt-1 text-xs">Capacity</p>
                  </div>
                  <div class="rounded-2xl bg-slate-50 p-3 text-center">
                    <p class="font-semibold text-slate-950">{car.transmission ?? 'Auto'}</p>
                    <p class="mt-1 text-xs">Transmission</p>
                  </div>
                  <div class="rounded-2xl bg-slate-50 p-3 text-center">
                    <p class="font-semibold text-slate-950">{car.fuelCapacity ?? '—'}</p>
                    <p class="mt-1 text-xs">Fuel</p>
                  </div>
                </div>
              </div>

              <div class="border-t border-slate-200 p-5">
                <div class="flex items-end justify-between gap-4">
                  <div>
                    <p class="text-sm text-slate-500">Starting from</p>
                    <div class="mt-1 flex items-end gap-2">
                      <span class="text-2xl font-semibold text-slate-950">{formatPrice(car.price)}</span>
                      <span class="pb-1 text-sm leading-none whitespace-nowrap text-slate-500">{car.period}</span>
                    </div>
                  </div>
                  <Button href={`/rentnow/${car.id}`}>
                    Rent now
                    <ArrowRight class="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </article>
          {/each}
        </div>

        <aside class="space-y-4 lg:sticky lg:top-28 lg:self-start">
          <div class="rounded-[2rem] bg-slate-950 p-6 text-white shadow-lg">
            <ShieldCheck class="h-5 w-5 text-amber-300" />
            <h2 class="mt-4 text-xl font-semibold">Trust first</h2>
            <p class="mt-2 text-sm leading-6 text-slate-300">
              Pricing, pickup guidance, and insurance options stay visible so users know what they are agreeing to before checkout.
            </p>
          </div>

          <div class="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <p class="text-sm font-semibold uppercase tracking-[0.18em] text-amber-700">Need help choosing?</p>
            <h3 class="mt-2 text-2xl font-semibold text-slate-950">The support team can help narrow the options.</h3>
            <p class="mt-3 text-sm leading-6 text-slate-600">
              Ask about airport pickup, family travel, or long-distance trips if you want a recommendation instead of browsing every card.
            </p>
            <Button href="/contact" variant="outline" class="mt-5 w-full">Contact support</Button>
          </div>

          <div class="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div class="flex items-center gap-3 text-amber-700">
              <CarFront class="h-5 w-5" />
              <h3 class="font-semibold text-slate-950">What matters most</h3>
            </div>
            <div class="mt-5 space-y-3 text-sm text-slate-600">
              <div class="flex items-center gap-3 rounded-2xl bg-slate-50 p-3"><Users class="h-4 w-4 text-amber-700" /> Capacity</div>
              <div class="flex items-center gap-3 rounded-2xl bg-slate-50 p-3"><Fuel class="h-4 w-4 text-amber-700" /> Fuel and efficiency</div>
              <div class="flex items-center gap-3 rounded-2xl bg-slate-50 p-3"><Star class="h-4 w-4 text-amber-700" /> Rating and reviews</div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>
</main>