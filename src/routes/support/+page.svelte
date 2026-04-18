<script lang="ts">
  import { Button } from '$lib/components/ui/button/index.js';
  import { ArrowRight, CreditCard, MapPin, PhoneCall, ShieldCheck, Sparkles, Users } from '@lucide/svelte';

  const faqItems = [
    {
      question: 'How does booking work?',
      answer:
        'Choose a car, select your pickup details, review the total price, and complete checkout. Once confirmed, your booking details are shown immediately.'
    },
    {
      question: 'What do I need to rent a car?',
      answer:
        "A valid driver's license, payment method, and any age or deposit requirements shown on the booking page."
    },
    {
      question: 'Can I change or cancel my booking?',
      answer:
        'Yes. Flexible cancellation and modification options will be surfaced clearly during checkout and in the support center.'
    },
    {
      question: 'Is insurance included?',
      answer:
        'Coverage options and add-ons will be shown at checkout so customers can compare protection levels before payment.'
    },
    {
      question: 'Can I book for business?',
      answer:
        'Yes. Contact the team for recurring rentals, fleet needs, airport transfers, or custom billing support.'
    }
  ];

  const helpCards = [
    {
      icon: PhoneCall,
      title: 'Urgent help',
      text: 'Need immediate booking support? Call the support line for quick assistance.'
    },
    {
      icon: CreditCard,
      title: 'Payments',
      text: 'Questions about checkout, cards, deposits, or refunds are handled here.'
    },
    {
      icon: ShieldCheck,
      title: 'Policies',
      text: 'Understand insurance, cancellation terms, and rental requirements before booking.'
    },
    {
      icon: MapPin,
      title: 'Pickup guidance',
      text: 'Get help choosing the best pickup or drop-off option for your trip.'
    }
  ];
</script>

<svelte:head>
  <title>Support · Plux</title>
  <meta
    name="description"
    content="Get answers about bookings, payment, rental requirements, and support options for Plux."
  />
</svelte:head>

<main class="bg-slate-950 text-white">
  <section class="relative overflow-hidden border-b border-white/10">
    <div class="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,_rgba(251,191,36,0.14),_transparent_34%),radial-gradient(circle_at_bottom_left,_rgba(56,189,248,0.14),_transparent_30%)]"></div>
    <div class="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div class="max-w-3xl space-y-6">
        <span class="inline-flex rounded-full border border-amber-300/20 bg-amber-300/10 px-4 py-1 text-sm text-amber-200">
          Help center
        </span>
        <h1 class="text-4xl font-semibold tracking-tight sm:text-5xl">Answers before the ride begins.</h1>
        <p class="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
          The support center covers booking flow, pricing, insurance, and pickup guidance so customers feel confident before they book.
        </p>
        <div class="flex flex-col gap-3 sm:flex-row">
          <Button href="/contact">Contact support</Button>
          <Button href="/rents" variant="secondary">
            Browse fleet
            <ArrowRight class="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  </section>

  <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
    <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {#each helpCards as card}
        <article class="rounded-[1.8rem] border border-white/10 bg-white/5 p-6 shadow-sm backdrop-blur">
          <div class="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-300/10 text-amber-200">
            <svelte:component this={card.icon} class="h-5 w-5" />
          </div>
          <h2 class="mt-4 text-lg font-semibold text-white">{card.title}</h2>
          <p class="mt-2 text-sm leading-6 text-slate-300">{card.text}</p>
        </article>
      {/each}
    </div>

    <div class="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <article class="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-sm backdrop-blur">
        <p class="text-sm font-semibold uppercase tracking-[0.22em] text-amber-300">Support guide</p>
        <h2 class="mt-2 text-2xl font-semibold text-white">Common topics we handle.</h2>
        <ul class="mt-6 space-y-3 text-sm text-slate-300">
          <li class="flex items-start gap-3"><Users class="mt-0.5 h-4 w-4 text-amber-300" /> Car selection and feature guidance</li>
          <li class="flex items-start gap-3"><CreditCard class="mt-0.5 h-4 w-4 text-amber-300" /> Payments, deposits, and refund support</li>
          <li class="flex items-start gap-3"><ShieldCheck class="mt-0.5 h-4 w-4 text-amber-300" /> Insurance, cancellation, and policy clarity</li>
          <li class="flex items-start gap-3"><PhoneCall class="mt-0.5 h-4 w-4 text-amber-300" /> 24/7 escalation for urgent booking issues</li>
        </ul>
      </article>

      <div class="space-y-4">
        {#each faqItems as item}
          <details class="group rounded-[1.8rem] border border-white/10 bg-white/5 p-5 shadow-sm backdrop-blur">
            <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-white">
              <span>{item.question}</span>
              <span class="text-amber-300 transition group-open:rotate-45">+</span>
            </summary>
            <p class="mt-4 max-w-3xl text-sm leading-6 text-slate-300">
              {item.answer}
            </p>
          </details>
        {/each}
      </div>
    </div>

    <div class="mt-10 rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(251,191,36,0.12),rgba(15,23,42,0.9))] p-6 shadow-sm backdrop-blur">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p class="text-sm font-semibold uppercase tracking-[0.22em] text-amber-300">Still need help?</p>
          <h2 class="mt-2 text-2xl font-semibold text-white">Talk to a real person before you book.</h2>
        </div>
        <Button href="/contact">
          Contact the team
          <Sparkles class="h-4 w-4" />
        </Button>
      </div>
    </div>
  </section>
</main>