<script lang="ts">
  import { Button } from '$lib/components/ui/button/index.js';
  import { Input } from '$lib/components/ui/input/index.js';
  import { ArrowRight, Clock3, Mail, MapPin, PhoneCall, Send } from '@lucide/svelte';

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

<main class="bg-slate-950 text-white">
  <section class="relative overflow-hidden border-b border-white/10">
    <div class="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,_rgba(251,191,36,0.16),_transparent_34%),radial-gradient(circle_at_bottom_left,_rgba(56,189,248,0.14),_transparent_30%)]"></div>
    <div class="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div class="max-w-3xl space-y-6">
        <span class="inline-flex rounded-full border border-amber-300/20 bg-amber-300/10 px-4 py-1 text-sm text-amber-200">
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
    <div class="grid gap-10 lg:grid-cols-[1.03fr_0.97fr]">
      <div class="space-y-6">
        <div>
          <p class="text-sm font-semibold uppercase tracking-[0.22em] text-amber-300">Get in touch</p>
          <h2 class="mt-2 text-3xl font-semibold tracking-tight text-white">We usually reply within 24 hours.</h2>
          <p class="mt-3 max-w-2xl text-slate-300">
            Use the form below for general enquiries, support requests, partnership discussions, or corporate booking assistance.
          </p>
        </div>

        <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {#each supportPoints as point}
            <article class="rounded-[1.75rem] border border-white/10 bg-white/5 p-5 shadow-sm backdrop-blur">
              <div class="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-300/10 text-amber-200">
                <svelte:component this={point.icon} class="h-5 w-5" />
              </div>
              <h3 class="mt-4 font-semibold text-white">{point.title}</h3>
              <p class="mt-1 text-sm text-white">{point.value}</p>
              <p class="mt-2 text-sm text-slate-400">{point.note}</p>
            </article>
          {/each}
        </div>

        <div class="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
          <div class="flex items-center gap-3 text-amber-300">
            <MapPin class="h-5 w-5" />
            <h3 class="font-semibold text-white">Branches and pickup hubs</h3>
          </div>
          <div class="mt-6 grid gap-4 md:grid-cols-3">
            {#each offices as office}
              <div class="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                <p class="font-semibold text-white">{office.city}</p>
                <p class="mt-2 text-sm text-slate-300">{office.address}</p>
                <p class="mt-3 text-sm text-amber-200">{office.phone}</p>
              </div>
            {/each}
          </div>
        </div>
      </div>

      <div class="rounded-[1.9rem] border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-xl">
        <div class="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <h2 class="text-2xl font-semibold text-white">Send a message</h2>
            <p class="mt-1 text-sm text-slate-400">Tell us what you need and we will route it to the right person.</p>
          </div>
          <Button href="/support" variant="outline" class="hidden sm:inline-flex">View FAQ</Button>
        </div>

        <form class="mt-6 space-y-4" onsubmit={(event) => event.preventDefault()}>
          <div class="grid gap-4 sm:grid-cols-2">
            <Input bind:value={name} placeholder="Your name" class="border-white/10 bg-white/5 text-white placeholder:text-slate-400" />
            <Input bind:value={email} type="email" placeholder="Email address" class="border-white/10 bg-white/5 text-white placeholder:text-slate-400" />
          </div>
          <Input bind:value={subject} placeholder="Subject" class="border-white/10 bg-white/5 text-white placeholder:text-slate-400" />
          <textarea
            bind:value={message}
            rows="6"
            placeholder="How can we help?"
            class="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-3 text-sm text-white outline-none transition placeholder:text-slate-400 focus:border-amber-300/40 focus:ring-2 focus:ring-amber-300/20"
          ></textarea>
          <div class="flex flex-col gap-3 sm:flex-row">
            <Button class="w-full sm:w-auto">
              Send enquiry
              <Send class="h-4 w-4" />
            </Button>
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
