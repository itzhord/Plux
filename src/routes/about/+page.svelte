<script lang="ts">
  import { Button } from '$lib/components/ui/button/index.js';
  import { BadgeCheck, CarFront, Clock3, ShieldCheck, Star, Users } from '@lucide/svelte';

  const stats = [
    { value: '20k+', label: 'happy customers' },
    { value: '540+', label: 'cars in the fleet' },
    { value: '24/7', label: 'support coverage' },
    { value: '4.9/5', label: 'average renter rating' }
  ];

  const values = [
    {
      title: 'Clarity',
      text: 'Every step should be understandable at a glance, from search to checkout.'
    },
    {
      title: 'Trust',
      text: 'Pricing, protection, pickup details, and support should stay visible before payment.'
    },
    {
      title: 'Momentum',
      text: 'The fastest route to a car is the best route. We remove friction wherever possible.'
    }
  ];

  const highlights = [
    'Transparent pricing with no hidden fees',
    'Flexible trip and pickup options',
    'High-touch support before and after booking',
    'A premium mobile-first booking journey'
  ];
</script>

<svelte:head>
  <title>About Plux</title>
  <meta name="description" content="Learn about Plux, a premium car rental experience built for clarity, speed, and trust." />
</svelte:head>

<main class="bg-slate-950 text-white">
  <section class="relative overflow-hidden border-b border-white/10">
    <div class="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,_rgba(251,191,36,0.18),_transparent_34%),radial-gradient(circle_at_bottom_left,_rgba(56,189,248,0.16),_transparent_30%)]"></div>
    <div class="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div class="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
        <div class="space-y-6">
          <span class="inline-flex rounded-full border border-amber-300/20 bg-amber-300/10 px-4 py-1 text-sm text-amber-200">
            About Plux
          </span>
          <h1 class="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Built to make car rental feel calm, premium, and obvious.
          </h1>
          <p class="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            Plux is being shaped into a booking-first rental brand with cleaner content, stronger trust signals, and a checkout flow that helps users move forward without hesitation.
          </p>

          <div class="flex flex-col gap-3 sm:flex-row">
            <Button href="/rents">Browse fleet</Button>
            <Button href="/contact" variant="secondary">Talk to support</Button>
          </div>
        </div>

        <div class="grid gap-4 sm:grid-cols-2">
          {#each stats as stat}
            <div class="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
              <div class="text-3xl font-semibold text-white">{stat.value}</div>
              <p class="mt-2 text-sm leading-6 text-slate-300">{stat.label}</p>
            </div>
          {/each}
        </div>
      </div>
    </div>
  </section>

  <section data-nav-scheme="light" class="bg-[#f2ebe2] text-slate-900">
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="grid gap-8 lg:grid-cols-3">
        {#each values as value}
          <article class="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-700">
              <BadgeCheck class="h-5 w-5" />
            </div>
            <h2 class="mt-5 text-xl font-semibold text-slate-950">{value.title}</h2>
            <p class="mt-2 text-sm leading-6 text-slate-600">{value.text}</p>
          </article>
        {/each}
      </div>

      <div class="mt-10 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div class="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <p class="text-sm font-semibold uppercase tracking-[0.22em] text-amber-700">What users should expect</p>
          <h2 class="mt-2 text-3xl font-semibold tracking-tight text-slate-950">A brand experience that removes doubt.</h2>
          <ul class="mt-6 space-y-3 text-sm leading-6 text-slate-600">
            {#each highlights as item}
              <li class="flex items-start gap-3">
                <ShieldCheck class="mt-0.5 h-4 w-4 text-amber-700" />
                <span>{item}</span>
              </li>
            {/each}
          </ul>
        </div>

        <div class="grid gap-4 sm:grid-cols-2">
          <div class="rounded-[2rem] bg-slate-950 p-6 text-white shadow-lg">
            <CarFront class="h-5 w-5 text-amber-300" />
            <h3 class="mt-4 text-lg font-semibold">Curated fleet</h3>
            <p class="mt-2 text-sm leading-6 text-slate-300">A clean selection of cars organized for faster decisions.</p>
          </div>
          <div class="rounded-[2rem] bg-slate-950 p-6 text-white shadow-lg">
            <Users class="h-5 w-5 text-amber-300" />
            <h3 class="mt-4 text-lg font-semibold">Human support</h3>
            <p class="mt-2 text-sm leading-6 text-slate-300">Fast answers for trip changes, business rentals, and urgent booking help.</p>
          </div>
          <div class="rounded-[2rem] bg-slate-950 p-6 text-white shadow-lg">
            <Clock3 class="h-5 w-5 text-amber-300" />
            <h3 class="mt-4 text-lg font-semibold">Fast checkout</h3>
            <p class="mt-2 text-sm leading-6 text-slate-300">Shorter steps and clearer booking summaries before payment.</p>
          </div>
          <div class="rounded-[2rem] bg-slate-950 p-6 text-white shadow-lg">
            <Star class="h-5 w-5 text-amber-300" />
            <h3 class="mt-4 text-lg font-semibold">Premium feel</h3>
            <p class="mt-2 text-sm leading-6 text-slate-300">Modern spacing, calmer color choices, and higher visual polish.</p>
          </div>
        </div>
      </div>

      <div class="mt-10 flex flex-col gap-4 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">
        <div>
          <p class="text-sm font-semibold uppercase tracking-[0.22em] text-amber-700">Next step</p>
          <h2 class="mt-2 text-2xl font-semibold text-slate-950">Move from learning to booking in one step.</h2>
        </div>
        <Button href="/rents">Browse the fleet</Button>
      </div>
    </div>
  </section>
</main>
