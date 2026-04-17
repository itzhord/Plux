<script lang="ts">
  import { Button } from '$lib/components/ui/button/index.js';
  import { ArrowRight, ShieldCheck, PhoneCall, CreditCard, CarFront, MapPin } from '@lucide/svelte';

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
        'Yes. Flexible cancellation and modification options are part of the revamp plan and will be surfaced clearly during checkout.'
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

<main class="bg-slate-50 text-slate-900">
  <section class="bg-slate-950 text-white">
    <div class="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div class="max-w-3xl space-y-6">
        <span class="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-1 text-sm text-slate-200">
          Help center
        </span>
        <h1 class="text-4xl font-semibold tracking-tight sm:text-5xl">Answers before the ride begins.</h1>
        <p class="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
          The support center will power FAQs, rental policies, payment guidance, and trip preparation so customers feel confident before they book.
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
        <article class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div class="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <svelte:component this={card.icon} class="h-5 w-5" />
          </div>
          <h2 class="mt-4 text-lg font-semibold text-slate-950">{card.title}</h2>
          <p class="mt-2 text-sm leading-6 text-slate-600">{card.text}</p>
        </article>
      {/each}
    </div>

    <div class="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <article class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p class="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">What to expect</p>
        <h2 class="mt-2 text-2xl font-semibold text-slate-950">A simpler support flow</h2>
        <p class="mt-3 text-slate-600">
          The support experience will eventually include searchable policies, location-specific FAQs, booking status guidance, and emergency help details.
        </p>
        <ul class="mt-6 space-y-3 text-sm text-slate-700">
          <li class="flex items-start gap-3"><CarFront class="mt-0.5 h-4 w-4 text-blue-600" /> Car selection and feature guidance</li>
          <li class="flex items-start gap-3"><CreditCard class="mt-0.5 h-4 w-4 text-blue-600" /> Payments, deposits, and refund support</li>
          <li class="flex items-start gap-3"><ShieldCheck class="mt-0.5 h-4 w-4 text-blue-600" /> Insurance, cancellation, and policy clarity</li>
          <li class="flex items-start gap-3"><PhoneCall class="mt-0.5 h-4 w-4 text-blue-600" /> 24/7 escalation for urgent booking issues</li>
        </ul>
      </article>

      <div class="space-y-4">
        {#each faqItems as item}
          <details class="group rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-950">
              <span>{item.question}</span>
              <span class="text-slate-400 transition group-open:rotate-45">+</span>
            </summary>
            <p class="mt-4 max-w-3xl text-sm leading-6 text-slate-600">
              {item.answer}
            </p>
          </details>
        {/each}
      </div>
    </div>
  </section>
</main>
