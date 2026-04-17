<script lang="ts">
  import { Button } from '$lib/components/ui/button/index.js';
  import { Input } from '$lib/components/ui/input/index.js';
  import { allCars } from '$lib/carStore.svelte';
  import {
    ArrowRight,
    CarFront,
    CheckCircle2,
    Clock3,
    MapPin,
    Search,
    ShieldCheck,
    Star,
    Zap
  } from '@lucide/svelte';

  const featuredCars = allCars.flat().slice(0, 6);

  const categories = [
    { name: 'SUV', note: 'Space and comfort' },
    { name: 'Sedan', note: 'Daily driving' },
    { name: 'Luxury', note: 'Premium feel' },
    { name: 'Electric', note: 'Silent & efficient' },
    { name: 'Sport', note: 'Performance first' },
    { name: 'Family', note: 'More seats' }
  ];

  const steps = [
    {
      title: 'Search your ride',
      text: 'Pick a city, airport, date, or delivery point in seconds.'
    },
    {
      title: 'Choose the right car',
      text: 'Compare ratings, pricing, capacity, and trip-ready details.'
    },
    {
      title: 'Review and pay',
      text: 'See total pricing, protection, and trip details before checkout.'
    },
    {
      title: 'Collect and drive',
      text: 'Receive pickup details, handoff instructions, and support.'
    }
  ];

  const trustPoints = [
    'Transparent pricing with no hidden fees',
    'Flexible changes and support options',
    'Trip protection and policy clarity',
    'Fast pickup and delivery-ready booking'
  ];

  const appHighlights = [
    'Save favourites and revisit bookings',
    'Get support for changes and extensions',
    'Receive booking confirmation instantly'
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
    content="Book premium cars in minutes with transparent pricing, helpful support, and a modern rental experience."
  />
</svelte:head>

<main class="bg-slate-950 text-white">
  <section class="relative overflow-hidden">
    <div class="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,_rgba(59,130,246,0.35),_transparent_35%),radial-gradient(circle_at_bottom_left,_rgba(14,165,233,0.18),_transparent_30%)]"></div>
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div class="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div class="space-y-8">
          <span class="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-1 text-sm text-slate-200">
            Modern car rental experience
          </span>
          <div class="space-y-5">
            <h1 class="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Premium cars, faster booking, cleaner checkout.
            </h1>
            <p class="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Plux is being rebuilt into a booking-first rental platform with a modern homepage, stronger trust signals, clear support pages, and a smoother pay flow.
            </p>
          </div>

          <div class="grid gap-4 sm:grid-cols-3">
            {#each stats as stat}
              <div class="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                <div class="text-2xl font-semibold text-white">{stat.value}</div>
                <p class="mt-1 text-sm text-slate-300">{stat.label}</p>
              </div>
            {/each}
          </div>
        </div>

        <div class="rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur-xl">
          <div class="rounded-[1.5rem] bg-slate-950/90 p-6">
            <div class="flex items-center justify-between gap-4">
              <div>
                <p class="text-sm uppercase tracking-[0.2em] text-slate-400">Quick booking</p>
                <h2 class="mt-2 text-2xl font-semibold">Find a car in under a minute</h2>
              </div>
              <div class="hidden rounded-2xl bg-blue-500/15 p-3 text-blue-300 sm:block">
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

            <div class="mt-6 grid gap-3 sm:grid-cols-2">
              {#each trustPoints as point}
                <div class="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
                  <CheckCircle2 class="mt-0.5 h-4 w-4 text-blue-400" />
                  <span>{point}</span>
                </div>
              {/each}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="bg-slate-50 text-slate-900">
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p class="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Browse by category</p>
          <h2 class="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Built around the way people actually rent.</h2>
        </div>
        <Button href="/rents" variant="outline">Explore fleet</Button>
      </div>

      <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {#each categories as category}
          <div class="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-lg font-semibold text-slate-950">{category.name}</h3>
                <p class="mt-1 text-sm text-slate-500">{category.note}</p>
              </div>
              <div class="rounded-2xl bg-blue-50 p-3 text-blue-600">
                <CarFront class="h-5 w-5" />
              </div>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <section class="bg-white text-slate-900">
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p class="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Featured inventory</p>
          <h2 class="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Top cars ready for the new booking flow.</h2>
        </div>
        <Button href="/rentnow/1" variant="outline">Open a car page</Button>
      </div>

      <div class="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {#each featuredCars as car}
          <article class="group overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-50 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div class="relative p-6">
              <div class="flex items-start justify-between gap-4">
                <div>
                  <p class="text-sm font-medium uppercase tracking-[0.18em] text-blue-600">{car.type}</p>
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
                class="mt-6 h-40 w-full object-contain transition duration-300 group-hover:scale-105"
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

  <section class="bg-slate-50 text-slate-900">
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="grid gap-8 lg:grid-cols-2">
        <div>
          <p class="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">How it works</p>
          <h2 class="mt-2 text-3xl font-semibold tracking-tight text-slate-950">A clearer booking journey from discovery to checkout.</h2>
        </div>
        <p class="max-w-2xl text-slate-600">
          The revamp focuses on reducing friction at every step: search, compare, select, review, and pay. That means fewer dead ends and a better experience on mobile.
        </p>
      </div>

      <div class="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {#each steps as step, index}
          <div class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-lg font-semibold text-blue-600">
              0{index + 1}
            </div>
            <h3 class="mt-5 text-lg font-semibold text-slate-950">{step.title}</h3>
            <p class="mt-2 text-sm leading-6 text-slate-600">{step.text}</p>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <section class="bg-slate-950 text-white">
    <div class="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
      <div class="space-y-5">
        <p class="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">Trust and support</p>
        <h2 class="text-3xl font-semibold tracking-tight">Everything users need to feel safe before they pay.</h2>
        <p class="max-w-2xl text-slate-300">
          The new product structure will make insurance, support, pickup guidance, and pricing transparency visible before the user reaches checkout.
        </p>
        <div class="grid gap-3 sm:grid-cols-2">
          {#each trustPoints as point}
            <div class="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
              <ShieldCheck class="mt-0.5 h-4 w-4 text-blue-300" />
              <span>{point}</span>
            </div>
          {/each}
        </div>
      </div>

      <div class="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
        <div class="grid gap-4 sm:grid-cols-2">
          <div class="rounded-3xl bg-white p-5 text-slate-950">
            <Clock3 class="h-5 w-5 text-blue-600" />
            <h3 class="mt-4 text-lg font-semibold">Fast booking</h3>
            <p class="mt-2 text-sm leading-6 text-slate-600">A shorter flow, fewer steps, and less confusion.</p>
          </div>
          <div class="rounded-3xl bg-white p-5 text-slate-950">
            <MapPin class="h-5 w-5 text-blue-600" />
            <h3 class="mt-4 text-lg font-semibold">Pickup ready</h3>
            <p class="mt-2 text-sm leading-6 text-slate-600">Location-based booking and clear handoff details.</p>
          </div>
        </div>

        <div class="mt-4 rounded-3xl bg-blue-500/15 p-5 text-slate-100">
          <div class="flex items-center gap-3 text-blue-300">
            <Zap class="h-5 w-5" />
            <p class="text-sm font-semibold uppercase tracking-[0.2em]">App and loyalty</p>
          </div>
          <ul class="mt-4 space-y-3 text-sm leading-6 text-slate-200">
            {#each appHighlights as highlight}
              <li class="flex items-start gap-3">
                <CheckCircle2 class="mt-0.5 h-4 w-4 text-blue-300" />
                <span>{highlight}</span>
              </li>
            {/each}
          </ul>
        </div>
      </div>
    </div>
  </section>
</main>
 