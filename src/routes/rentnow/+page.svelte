<script lang="ts">
  import { Button } from '$lib/components/ui/button/index.js';
  import { ArrowRight, BadgeCheck, CalendarClock, CarFront, ShieldCheck, Star } from '@lucide/svelte';

  const steps = [
    'Browse the fleet and pick the right car for the trip.',
    'Open the car page to review pricing, protection, and pickup details.',
    'Confirm the booking in one place without bouncing to a second payment page.'
  ];

  const highlights = [
    'Pricing and policy information are visible before confirmation.',
    'The checkout page is optimized for mobile first.',
    'Trust cues appear next to the booking action, not hidden in the footer.'
  ];
</script>

<svelte:head>
  <title>Choose a Car · Plux</title>
  <meta
    name="description"
    content="Choose a car first, then continue into the full booking experience with transparent pricing and pickup details."
  />
</svelte:head>

<main class="bg-slate-950 text-white">
  <section class="relative overflow-hidden border-b border-white/10">
    <div class="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,_rgba(251,191,36,0.16),_transparent_34%),radial-gradient(circle_at_bottom_left,_rgba(56,189,248,0.14),_transparent_30%)]"></div>
    <div class="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div class="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div class="space-y-6">
          <span class="inline-flex rounded-full border border-amber-300/20 bg-amber-300/10 px-4 py-1 text-sm text-amber-200">
            Booking entry point
          </span>
          <h1 class="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Pick a car first, then book without friction.
          </h1>
          <p class="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            The checkout now lives on the car detail page. This route exists to explain the flow and push users toward the fleet as quickly as possible.
          </p>
          <div class="flex flex-col gap-3 sm:flex-row">
            <Button href="/rents">
              Browse fleet
              <ArrowRight class="h-4 w-4" />
            </Button>
            <Button href="/support" variant="secondary">Read support answers</Button>
          </div>
        </div>

        <div class="grid gap-4 sm:grid-cols-2">
          <div class="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
            <CarFront class="h-5 w-5 text-amber-300" />
            <h2 class="mt-4 text-lg font-semibold">Browse first</h2>
            <p class="mt-2 text-sm leading-6 text-slate-300">See the fleet, compare class, and choose the right car for the trip.</p>
          </div>
          <div class="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
            <CalendarClock class="h-5 w-5 text-amber-300" />
            <h2 class="mt-4 text-lg font-semibold">Choose dates</h2>
            <p class="mt-2 text-sm leading-6 text-slate-300">The car page handles pickup, drop-off, extras, and payment in one place.</p>
          </div>
          <div class="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
            <ShieldCheck class="h-5 w-5 text-amber-300" />
            <h2 class="mt-4 text-lg font-semibold">Trust visible</h2>
            <p class="mt-2 text-sm leading-6 text-slate-300">Insurance, cancellation, and support cues stay near the booking action.</p>
          </div>
          <div class="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
            <Star class="h-5 w-5 text-amber-300" />
            <h2 class="mt-4 text-lg font-semibold">Premium feel</h2>
            <p class="mt-2 text-sm leading-6 text-slate-300">The whole flow is paced more like a premium product than a form stack.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section data-nav-scheme="light" class="bg-[#f2ebe2] text-slate-950">
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <div class="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <p class="text-sm font-semibold uppercase tracking-[0.22em] text-amber-700">How it flows</p>
          <h2 class="mt-2 text-3xl font-semibold tracking-tight text-slate-950">The checkout path is now shorter and clearer.</h2>
          <div class="mt-6 space-y-3">
            {#each steps as step, index}
              <div class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4">
                <div class="flex h-10 w-10 items-center justify-center rounded-full bg-slate-950 text-sm font-semibold text-white">0{index + 1}</div>
                <p class="text-sm leading-6 text-slate-600">{step}</p>
              </div>
            {/each}
          </div>
        </div>

        <div class="rounded-[2rem] bg-slate-950 p-6 text-white shadow-lg">
          <BadgeCheck class="h-5 w-5 text-amber-300" />
          <h2 class="mt-4 text-3xl font-semibold tracking-tight">Why this route still matters</h2>
          <div class="mt-6 space-y-3">
            {#each highlights as item}
              <div class="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                <ShieldCheck class="mt-0.5 h-4 w-4 text-amber-300" />
                <p class="text-sm leading-6 text-slate-300">{item}</p>
              </div>
            {/each}
          </div>
          <Button href="/rents" class="mt-6 w-full">Start with the fleet</Button>
        </div>
      </div>
    </div>
  </section>
</main>