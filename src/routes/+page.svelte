<script lang="ts">
  import { Button } from '$lib/components/ui/button/index.js';
  import { Input } from '$lib/components/ui/input/index.js';
  import { allCars } from '$lib/carStore.svelte';
  import {
    ArrowRight,
    BadgeCheck,
    CarFront,
    CheckCircle2,
    Clock3,
    Fuel,
    MapPin,
    Search,
    ShieldCheck,
    Star,
    Users,
    WandSparkles
  } from '@lucide/svelte';

  const featuredCars = allCars.flat().slice(0, 6);

  const categories = [
    { name: 'SUV', note: 'Roomy and road-trip ready' },
    { name: 'Sedan', note: 'Comfort for daily drives' },
    { name: 'Luxury', note: 'Premium finishes and quiet cabins' },
    { name: 'Electric', note: 'Efficient and future-facing' },
    { name: 'Sport', note: 'Sharper performance profile' },
    { name: 'Family', note: 'Flexible seating and cargo space' }
  ];

  const steps = [
    {
      title: 'Search your trip',
      text: 'Choose a location, dates, and the kind of drive you want.'
    },
    {
      title: 'Compare clear options',
      text: 'See ratings, pricing, capacity, and trip-ready features at a glance.'
    },
    {
      title: 'Review the total',
      text: 'Understand fees, protection, and support before you pay.'
    },
    {
      title: 'Pick up and go',
      text: 'Confirm the handoff and get back on the road faster.'
    }
  ];

  const benefits = [
    {
      title: 'No hidden fees',
      text: 'Base price, service fee, and protection options are visible before checkout.'
    },
    {
      title: '24/7 support',
      text: 'Customers can reach the team for changes, extensions, and urgent help.'
    },
    {
      title: 'Flexible cancellation',
      text: 'Clear policies reduce hesitation and help users commit sooner.'
    },
    {
      title: 'Fast pickup',
      text: 'Pickup details stay visible from the first booking step to the final confirmation.'
    }
  ];

  const trustPoints = [
    'Transparent pricing and clear booking summaries',
    'Trip protection and policy visibility before payment',
    'Mobile-first controls for fast booking on smaller screens',
    'Trust cues near every CTA so users do not need to hunt for reassurance'
  ];

  const stats = [
    { value: '200+', label: 'vehicles ready to book' },
    { value: '24/7', label: 'customer support' },
    { value: '4.9/5', label: 'average renter rating' }
  ];

  let pickup = '';
  let dropoff = '';
  let tripDate = '';

  const formatPrice = (value: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
</script>

<svelte:head>
  <title>Plux · Premium car rentals</title>
  <meta
    name="description"
    content="Book premium cars in minutes with transparent pricing, helpful support, and a calmer rental experience."
  />
</svelte:head>

<main class="bg-slate-950 text-white">
  <section class="relative overflow-hidden border-b border-white/10">
    <div class="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,_rgba(251,191,36,0.24),_transparent_30%),radial-gradient(circle_at_bottom_left,_rgba(56,189,248,0.18),_transparent_32%)]"></div>
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div class="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
        <div class="space-y-8">
          <span class="inline-flex rounded-full border border-amber-300/20 bg-amber-300/10 px-4 py-1 text-sm text-amber-200">
            Luxury booking platform
          </span>
          <div class="space-y-5">
            <h1 class="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Luxury cars. Honest pricing. Faster booking.
            </h1>
            <p class="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Plux now feels like a real rental product: stronger trust, cleaner checkout, a better mobile experience, and a visual system that looks intentional on every page.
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

          <div class="flex flex-wrap gap-3">
            {#each trustPoints.slice(0, 3) as point}
              <div class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
                <CheckCircle2 class="h-4 w-4 text-amber-300" />
                <span>{point}</span>
              </div>
            {/each}
          </div>
        </div>

        <div class="relative">
          <div class="absolute inset-0 -z-10 translate-x-4 translate-y-4 rounded-[2rem] bg-amber-300/10 blur-3xl"></div>
          <div class="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.94),rgba(15,23,42,0.78))] p-4 shadow-2xl shadow-black/30 backdrop-blur-xl">
            <div class="rounded-[1.5rem] border border-white/10 bg-slate-950/90 p-6">
              <div class="flex items-center justify-between gap-4">
                <div>
                  <p class="text-sm uppercase tracking-[0.24em] text-slate-400">Quick booking</p>
                  <h2 class="mt-2 text-2xl font-semibold">Find a car in under a minute</h2>
                </div>
                <div class="hidden rounded-2xl border border-amber-300/20 bg-amber-300/10 p-3 text-amber-200 sm:block">
                  <Search class="h-5 w-5" />
                </div>
              </div>

              <form class="mt-6 space-y-4" onsubmit={(event) => event.preventDefault()}>
                <div class="grid gap-3 sm:grid-cols-2">
                  <Input
                    bind:value={pickup}
                    placeholder="Pickup city or airport"
                    class="border-white/10 bg-white/5 text-white placeholder:text-slate-400"
                  />
                  <Input
                    bind:value={dropoff}
                    placeholder="Drop-off city or airport"
                    class="border-white/10 bg-white/5 text-white placeholder:text-slate-400"
                  />
                </div>
                <Input
                  bind:value={tripDate}
                  type="date"
                  class="border-white/10 bg-white/5 text-white placeholder:text-slate-400"
                />

                <div class="grid gap-3 sm:grid-cols-2">
                  <Button href="/rents" class="w-full">
                    Search cars
                    <ArrowRight class="h-4 w-4" />
                  </Button>
                  <Button href="/contact" variant="secondary" class="w-full">
                    Contact support
                  </Button>
                </div>
              </form>

              <div class="mt-6 grid gap-3 sm:grid-cols-3">
                <div class="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
                  <Clock3 class="h-4 w-4 text-amber-300" />
                  <p class="mt-3 font-medium">Fast pickup</p>
                  <p class="mt-1 text-slate-400">Direct handoff and less waiting.</p>
                </div>
                <div class="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
                  <ShieldCheck class="h-4 w-4 text-amber-300" />
                  <p class="mt-3 font-medium">Trust first</p>
                  <p class="mt-1 text-slate-400">Clear protection and policy cues.</p>
                </div>
                <div class="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
                  <MapPin class="h-4 w-4 text-amber-300" />
                  <p class="mt-3 font-medium">Location ready</p>
                  <p class="mt-1 text-slate-400">Support for city and airport trips.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section data-nav-scheme="light" class="bg-[#f2ebe2] text-slate-950">
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p class="text-sm font-semibold uppercase tracking-[0.22em] text-amber-700">Browse by category</p>
          <h2 class="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Built around how people actually rent.</h2>
        </div>
        <Button href="/rents" variant="outline">Explore fleet</Button>
      </div>

      <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {#each categories as category}
          <div class="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-[0_14px_45px_-28px_rgba(15,23,42,0.5)] transition hover:-translate-y-1 hover:shadow-lg">
            <div class="flex items-start justify-between gap-4">
              <div>
                <h3 class="text-lg font-semibold text-slate-950">{category.name}</h3>
                <p class="mt-1 text-sm text-slate-500">{category.note}</p>
              </div>
              <div class="rounded-2xl bg-amber-50 p-3 text-amber-700">
                <CarFront class="h-5 w-5" />
              </div>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <section data-nav-scheme="light" class="bg-white text-slate-950">
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p class="text-sm font-semibold uppercase tracking-[0.22em] text-amber-700">Featured inventory</p>
          <h2 class="mt-2 text-3xl font-semibold tracking-tight text-slate-950">The cars that best fit the new flow.</h2>
        </div>
        <Button href="/rents" variant="outline">View all cars</Button>
      </div>

      <div class="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {#each featuredCars as car}
          <article class="group overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-50 shadow-sm transition hover:-translate-y-1 hover:shadow-[0_24px_60px_-34px_rgba(15,23,42,0.5)]">
            <div class="relative p-6">
              <div class="flex items-start justify-between gap-4">
                <div>
                  <p class="text-sm font-medium uppercase tracking-[0.18em] text-amber-700">{car.type}</p>
                  <h3 class="mt-2 text-xl font-semibold text-slate-950">{car.name}</h3>
                </div>
                <div class="flex items-center gap-1 rounded-full bg-slate-950 px-3 py-1 text-sm font-medium text-white">
                  <Star class="h-4 w-4 fill-current" />
                  {car.rating}
                </div>
              </div>

              <img
                src={car.images.main}
                alt={car.name}
                class="mt-6 h-40 w-full object-contain transition duration-300 group-hover:scale-[1.03]"
              />

              <div class="mt-6 grid grid-cols-3 gap-3 text-sm text-slate-600">
                <div class="rounded-2xl bg-white p-3 text-center">
                  <p class="font-semibold text-slate-950">{car.capacity}</p>
                  <p class="mt-1 text-xs">Capacity</p>
                </div>
                <div class="rounded-2xl bg-white p-3 text-center">
                  <p class="font-semibold text-slate-950">{car.transmission}</p>
                  <p class="mt-1 text-xs">Transmission</p>
                </div>
                <div class="rounded-2xl bg-white p-3 text-center">
                  <p class="font-semibold text-slate-950">{car.fuelCapacity}</p>
                  <p class="mt-1 text-xs">Fuel</p>
                </div>
              </div>
            </div>

            <div class="border-t border-slate-200 bg-white p-6">
              <div class="flex items-end justify-between gap-4">
                <div>
                  <p class="text-sm text-slate-500">Starting from</p>
                  <div class="mt-1 flex items-baseline gap-2">
                    <span class="text-2xl font-semibold text-slate-950">{formatPrice(car.price)}</span>
                    <span class="text-sm text-slate-500">{car.period}</span>
                  </div>
                </div>
                <Button href={`/rentnow/${car.id}`}>Rent now</Button>
              </div>
            </div>
          </article>
        {/each}
      </div>
    </div>
  </section>

  <section class="bg-slate-950 text-white">
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
        <div class="space-y-5">
          <p class="text-sm font-semibold uppercase tracking-[0.22em] text-amber-300">Why it works</p>
          <h2 class="text-3xl font-semibold tracking-tight">The product should answer trust, price, and action in that order.</h2>
          <p class="max-w-2xl text-slate-300">
            The booking experience is now organized around a clearer hierarchy: help users decide quickly, surface risk early, and keep the primary action obvious on every screen.
          </p>
        </div>

        <div class="grid gap-4 sm:grid-cols-2">
          {#each benefits as benefit}
            <article class="rounded-[1.6rem] border border-white/10 bg-white/5 p-5 backdrop-blur">
              <BadgeCheck class="h-5 w-5 text-amber-300" />
              <h3 class="mt-4 text-lg font-semibold">{benefit.title}</h3>
              <p class="mt-2 text-sm leading-6 text-slate-300">{benefit.text}</p>
            </article>
          {/each}
        </div>
      </div>

      <div class="mt-10 grid gap-4 md:grid-cols-4">
        {#each steps as step, index}
          <div class="rounded-[1.6rem] border border-white/10 bg-black/20 p-5">
            <div class="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-300/20 bg-amber-300/10 text-lg font-semibold text-amber-200">
              0{index + 1}
            </div>
            <h3 class="mt-5 text-lg font-semibold">{step.title}</h3>
            <p class="mt-2 text-sm leading-6 text-slate-300">{step.text}</p>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <section data-nav-scheme="light" class="bg-[#f2ebe2] text-slate-950">
    <div class="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8">
      <div class="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
        <div class="flex items-center gap-3 text-amber-700">
          <ShieldCheck class="h-5 w-5" />
          <p class="text-sm font-semibold uppercase tracking-[0.22em]">Trust blocks</p>
        </div>
        <h2 class="mt-3 text-3xl font-semibold tracking-tight text-slate-950">Reassurance should appear where users make decisions.</h2>
        <div class="mt-6 grid gap-3">
          {#each trustPoints as point}
            <div class="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
              <CheckCircle2 class="mt-0.5 h-4 w-4 text-amber-700" />
              <span>{point}</span>
            </div>
          {/each}
        </div>
      </div>

      <div class="grid gap-4 sm:grid-cols-2">
        <div class="rounded-[2rem] bg-slate-950 p-6 text-white shadow-lg">
          <Clock3 class="h-5 w-5 text-amber-300" />
          <h3 class="mt-4 text-lg font-semibold">Fast booking</h3>
          <p class="mt-2 text-sm leading-6 text-slate-300">A shorter flow, fewer steps, and a better mobile thumb zone.</p>
        </div>
        <div class="rounded-[2rem] bg-slate-950 p-6 text-white shadow-lg">
          <MapPin class="h-5 w-5 text-amber-300" />
          <h3 class="mt-4 text-lg font-semibold">Pickup ready</h3>
          <p class="mt-2 text-sm leading-6 text-slate-300">Location-based booking and handoff details stay visible.</p>
        </div>
        <div class="rounded-[2rem] bg-slate-950 p-6 text-white shadow-lg">
          <Fuel class="h-5 w-5 text-amber-300" />
          <h3 class="mt-4 text-lg font-semibold">Better details</h3>
          <p class="mt-2 text-sm leading-6 text-slate-300">Price, fuel, capacity, and transmission all show up together.</p>
        </div>
        <div class="rounded-[2rem] bg-slate-950 p-6 text-white shadow-lg">
          <WandSparkles class="h-5 w-5 text-amber-300" />
          <h3 class="mt-4 text-lg font-semibold">Polished motion</h3>
          <p class="mt-2 text-sm leading-6 text-slate-300">Small transitions and better spacing make the site feel intentional.</p>
        </div>
      </div>
    </div>
  </section>
</main>
 