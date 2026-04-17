<script lang="ts">
  import { Button } from '$lib/components/ui/button/index.js';
  import { Input } from '$lib/components/ui/input/index.js';
  import { ArrowRight, Clock3, Mail, MapPin, PhoneCall } from '@lucide/svelte';

  const supportPoints = [
    {
      icon: Mail,
      title: 'Email support',
      value: 'hello@plux.rent',
      note: 'Replies within one business day'
    },
    {
      icon: PhoneCall,
      title: 'Phone',
      value: '+1 (555) 210-4040',
      note: 'Available for urgent booking help'
    },
    {
      icon: Clock3,
      title: 'Working hours',
      value: 'Mon - Sat · 8:00 - 20:00',
      note: 'Live chat during business hours'
    }
  ];

  const offices = [
    {
      city: 'Lagos',
      address: '14 Admiralty Way, Lekki Phase 1',
      phone: '+234 901 000 1122'
    },
    {
      city: 'Abuja',
      address: '28 Constitution Avenue, Central Business District',
      phone: '+234 809 220 4401'
    },
    {
      city: 'Port Harcourt',
      address: '22 Aba Road, GRA Phase 2',
      phone: '+234 815 778 3004'
    }
  ];

  let name = '';
  let email = '';
  let subject = '';
  let message = '';
</script>

<svelte:head>
  <title>Contact Plux</title>
  <meta
    name="description"
    content="Contact Plux for booking help, fleet enquiries, business rentals, and support."
  />
</svelte:head>

<main class="bg-slate-50 text-slate-900">
  <section class="bg-slate-950 text-white">
    <div class="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div class="max-w-3xl space-y-6">
        <span class="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-1 text-sm text-slate-200">
          Contact and bookings
        </span>
        <h1 class="text-4xl font-semibold tracking-tight sm:text-5xl">
          Talk to the team behind your next drive.
        </h1>
        <p class="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
          Whether you need fleet guidance, booking help, a business rental quote, or a quick answer before checkout, the Plux team is ready to help.
        </p>
      </div>
    </div>
  </section>

  <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
    <div class="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
      <div class="space-y-6">
        <div>
          <p class="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Get in touch</p>
          <h2 class="mt-2 text-3xl font-semibold tracking-tight text-slate-950">We usually reply within 24 hours.</h2>
          <p class="mt-3 max-w-2xl text-slate-600">
            Use the form below for general enquiries, support requests, partnership discussions, or corporate booking assistance.
          </p>
        </div>

        <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {#each supportPoints as point}
            <article class="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <div class="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <svelte:component this={point.icon} class="h-5 w-5" />
              </div>
              <h3 class="mt-4 font-semibold text-slate-950">{point.title}</h3>
              <p class="mt-1 text-sm text-slate-900">{point.value}</p>
              <p class="mt-2 text-sm text-slate-500">{point.note}</p>
            </article>
          {/each}
        </div>

        <div class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div class="flex items-center gap-3 text-blue-600">
            <MapPin class="h-5 w-5" />
            <h3 class="font-semibold text-slate-950">Branches and pickup hubs</h3>
          </div>
          <div class="mt-6 grid gap-4 md:grid-cols-3">
            {#each offices as office}
              <div class="rounded-2xl bg-slate-50 p-4">
                <p class="font-semibold text-slate-950">{office.city}</p>
                <p class="mt-2 text-sm text-slate-600">{office.address}</p>
                <p class="mt-3 text-sm text-slate-900">{office.phone}</p>
              </div>
            {/each}
          </div>
        </div>
      </div>

      <div class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div class="flex items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <h2 class="text-2xl font-semibold text-slate-950">Send a message</h2>
            <p class="mt-1 text-sm text-slate-500">Tell us what you need and we will route it to the right person.</p>
          </div>
          <Button href="/support" variant="outline" class="hidden sm:inline-flex">View FAQ</Button>
        </div>

        <form class="mt-6 space-y-4" onsubmit={(event) => event.preventDefault()}>
          <div class="grid gap-4 sm:grid-cols-2">
            <Input bind:value={name} placeholder="Your name" />
            <Input bind:value={email} type="email" placeholder="Email address" />
          </div>
          <Input bind:value={subject} placeholder="Subject" />
          <textarea
            bind:value={message}
            rows="6"
            placeholder="How can we help?"
            class="w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          ></textarea>
          <div class="flex flex-col gap-3 sm:flex-row">
            <Button class="w-full sm:w-auto">Send enquiry</Button>
            <Button href="/rents" variant="secondary" class="w-full sm:w-auto">
              Browse cars
              <ArrowRight class="h-4 w-4" />
            </Button>
          </div>
        </form>
      </div>
    </div>
  </section>
</main>
