<script lang="ts">
  import { Button } from '$lib/components/ui/button/index.js';
  import { BadgeCheck, CarFront, Clock3, ShieldCheck, Star, Users } from '@lucide/svelte';

  const stats = [
    { value: '20k+', label: 'happy customers' },
    { value: '540+', label: 'cars in the fleet' },
    { value: '24/7', label: 'support coverage' },
    { value: '4.9/5', label: 'renter rating' }
  ];

  const values = [
    {
      title: 'Clarity',
      text: 'Every step should be understandable at a glance — from search to checkout.'
    },
    {
      title: 'Trust',
      text: 'Pricing, protection, pickup details, and support should be visible before payment.'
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
  <meta name="description" content="Learn about Plux, a modern premium car rental experience built for clarity and speed." />
</svelte:head>

<main class="bg-slate-950 text-white">
  <section class="relative overflow-hidden">
    <div class="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,_rgba(59,130,246,0.28),_transparent_35%),radial-gradient(circle_at_bottom_left,_rgba(14,165,233,0.18),_transparent_30%)]"></div>
    <div class="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div class="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div class="space-y-6">
          <span class="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-1 text-sm text-slate-200">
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

  <section class="bg-slate-50 text-slate-900">
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="grid gap-8 lg:grid-cols-3">
        {#each values as value}
          <article class="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <BadgeCheck class="h-5 w-5" />
            </div>
            <h2 class="mt-5 text-xl font-semibold text-slate-950">{value.title}</h2>
            <p class="mt-2 text-sm leading-6 text-slate-600">{value.text}</p>
          </article>
        {/each}
      </div>

      <div class="mt-10 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div class="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <p class="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">What users should expect</p>
          <h2 class="mt-2 text-3xl font-semibold tracking-tight text-slate-950">A brand experience that removes doubt.</h2>
          <ul class="mt-6 space-y-3 text-sm leading-6 text-slate-600">
            {#each highlights as item}
              <li class="flex items-start gap-3">
                <ShieldCheck class="mt-0.5 h-4 w-4 text-blue-600" />
                <span>{item}</span>
              </li>
            {/each}
          </ul>
        </div>

        <div class="grid gap-4 sm:grid-cols-2">
          <div class="rounded-[2rem] bg-slate-950 p-6 text-white shadow-lg">
            <CarFront class="h-5 w-5 text-blue-300" />
            <h3 class="mt-4 text-lg font-semibold">Curated fleet</h3>
            <p class="mt-2 text-sm leading-6 text-slate-300">A clean selection of cars organized for faster decisions.</p>
          </div>
          <div class="rounded-[2rem] bg-slate-950 p-6 text-white shadow-lg">
            <Users class="h-5 w-5 text-blue-300" />
            <h3 class="mt-4 text-lg font-semibold">Human support</h3>
            <p class="mt-2 text-sm leading-6 text-slate-300">Fast answers for trip changes, business rentals, and urgent booking help.</p>
          </div>
          <div class="rounded-[2rem] bg-slate-950 p-6 text-white shadow-lg">
            <Clock3 class="h-5 w-5 text-blue-300" />
            <h3 class="mt-4 text-lg font-semibold">Fast checkout</h3>
            <p class="mt-2 text-sm leading-6 text-slate-300">Shorter steps and clearer booking summaries before payment.</p>
          </div>
          <div class="rounded-[2rem] bg-slate-950 p-6 text-white shadow-lg">
            <Star class="h-5 w-5 text-blue-300" />
            <h3 class="mt-4 text-lg font-semibold">Premium feel</h3>
            <p class="mt-2 text-sm leading-6 text-slate-300">Modern spacing, calmer color choices, and higher visual polish.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</main>
