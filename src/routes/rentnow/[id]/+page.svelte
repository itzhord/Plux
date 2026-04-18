<script lang="ts">
  import { Button } from '$lib/components/ui/button/index.js';
  import { Input } from '$lib/components/ui/input/index.js';
  import {
    ArrowRight,
    BadgeCheck,
    CalendarClock,
    CarFront,
    CreditCard,
    Fuel,
    MapPin,
    ShieldCheck,
    Star,
    Users,
    Wallet
  } from '@lucide/svelte';

  let { data }: { data: any } = $props();

  const pickupLocations = ['Lagos Airport', 'Lagos Mainland', 'Abuja CBD', 'Port Harcourt GRA'];

  const addOns = (Object.entries(data.addOnCatalog) as Array<
    [keyof typeof data.addOnCatalog, { label: string; pricePerDay: number }]
  >).map(([id, item]) => ({
    id,
    label: item.label,
    note:
      id === 'protection'
        ? 'Lower excess and roadside help during the trip.'
        : id === 'driver'
          ? 'Add a second approved driver for longer road trips.'
          : 'We can deliver the vehicle to your hotel or office.',
    pricePerDay: item.pricePerDay
  })) as Array<{
    id: string;
    label: string;
    note: string;
    pricePerDay: number;
  }>;

  const relatedCars = data.relatedCars ?? [];

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);

  const confirmationCode = () =>
    `PLX-${data.car.id}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

  let pickupLocation = $state(data.booking.pickupLocation);
  let dropoffLocation = $state(data.booking.dropoffLocation);
  let pickupDate = $state(data.booking.pickupDate);
  let dropoffDate = $state(data.booking.dropoffDate);
  let pickupTime = $state(data.booking.pickupTime);
  let dropoffTime = $state(data.booking.dropoffTime);
  let selectedExtras = $state<string[]>([...data.booking.extras]);
  let fullName = $state('');
  let email = $state('');
  let phone = $state('');
  let paymentMethod = $state('card');
  let cardNumber = $state('');
  let cardExpiry = $state('');
  let cardCvc = $state('');
  let notes = $state('');
  let termsAccepted = $state(false);
  let confirmed = $state(false);
  let bookingReference = $state('');
  let formError = $state('');

  const rentalDays = $derived.by(() => {
    if (!pickupDate || !dropoffDate) return 1;

    const start = new Date(`${pickupDate}T00:00:00`);
    const end = new Date(`${dropoffDate}T00:00:00`);
    const days = Math.ceil((end.getTime() - start.getTime()) / 86400000);

    return Number.isFinite(days) && days > 0 ? days : 1;
  });

  const baseTotal = $derived.by(() => data.car.price * rentalDays);
  const addOnTotal = $derived.by(() =>
    addOns.reduce((total, addon) => {
      if (!selectedExtras.includes(addon.id)) return total;

      return total + addon.pricePerDay * rentalDays;
    }, 0)
  );
  const serviceFee = $derived.by(() => Math.max(22, Math.round(baseTotal * 0.12)));
  const total = $derived.by(() => baseTotal + addOnTotal + serviceFee);

  const highlights = [
    'Transparent totals before checkout',
    'Trip protection and flexible extras',
    'Mobile-first booking experience',
    'Ready for pickup and delivery options'
  ];

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();

    if (!termsAccepted) {
      formError = 'Please accept the rental terms to continue.';
      return;
    }

    formError = '';
    confirmed = true;
    bookingReference = confirmationCode();
  }
</script>

<svelte:head>
  <title>Book {data.car.name} · Plux</title>
  <meta
    name="description"
    content={`Reserve ${data.car.name} with a modern checkout, clear pricing, and flexible pickup details.`}
  />
</svelte:head>

<main class="bg-slate-950 text-white">
  <section class="border-b border-white/10 bg-[radial-gradient(circle_at_top_right,_rgba(251,191,36,0.18),_transparent_34%),radial-gradient(circle_at_bottom_left,_rgba(56,189,248,0.14),_transparent_28%)]">
    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div class="space-y-4">
          <div class="flex items-center gap-2 text-sm text-slate-300">
            <a href="/" class="transition hover:text-white">Home</a>
            <span>/</span>
            <a href="/rents" class="transition hover:text-white">Fleet</a>
            <span>/</span>
            <span>{data.car.name}</span>
          </div>
          <div class="space-y-3">
            <p class="text-sm font-semibold uppercase tracking-[0.22em] text-amber-300">Booking details</p>
            <h1 class="text-4xl font-semibold tracking-tight sm:text-5xl">Select your trip, review the price, then confirm.</h1>
            <p class="max-w-3xl text-base leading-7 text-slate-300 sm:text-lg">
              The booking flow now keeps the car, the trip dates, the extras, and the total visible in one calm interface before payment.
            </p>
          </div>
        </div>

        <div class="grid gap-3 sm:grid-cols-3 lg:w-[28rem]">
          <div class="rounded-[1.5rem] border border-white/10 bg-white/5 p-4 text-center backdrop-blur">
            <div class="text-2xl font-semibold">{data.car.rating}</div>
            <p class="mt-1 text-sm text-slate-300">Average rating</p>
          </div>
          <div class="rounded-[1.5rem] border border-white/10 bg-white/5 p-4 text-center backdrop-blur">
            <div class="text-2xl font-semibold">{data.car.reviews ?? 0}</div>
            <p class="mt-1 text-sm text-slate-300">Reviews</p>
          </div>
          <div class="rounded-[1.5rem] border border-white/10 bg-white/5 p-4 text-center backdrop-blur">
            <div class="text-2xl font-semibold">{formatCurrency(data.car.price)}</div>
            <p class="mt-1 text-sm text-slate-300">Per day</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section data-nav-scheme="light" class="bg-[#f2ebe2] text-slate-950">
    <div class="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
      <div class="space-y-8">
        <article class="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
          <div class="grid gap-6 p-6 xl:grid-cols-[1.08fr_0.92fr] xl:p-8">
            <div class="space-y-4">
              <div class="rounded-[1.5rem] bg-slate-50 p-4">
                <img src={data.car.images.main} alt={data.car.name} class="h-72 w-full object-contain" />
              </div>
              <div class="grid grid-cols-3 gap-2">
                {#each data.car.images.thumbnails as thumbnail, index}
                  <div class="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                    <img src={thumbnail} alt={`${data.car.name} preview ${index + 1}`} class="h-24 w-full object-cover" />
                  </div>
                {/each}
              </div>
            </div>

            <div class="space-y-5">
              <div class="space-y-2">
                <div class="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-amber-800">
                  <CarFront class="h-4 w-4" />
                  {data.car.type}
                </div>
                <h2 class="text-3xl font-semibold tracking-tight text-slate-950">{data.car.name}</h2>
                <div class="flex items-center gap-2 text-sm text-slate-500">
                  <div class="flex items-center gap-1 text-amber-500">
                    <Star class="h-4 w-4 fill-current" />
                    <span class="font-medium text-slate-900">{data.car.rating}</span>
                  </div>
                  <span>·</span>
                  <span>{data.car.reviews ?? 0} reviews</span>
                </div>
              </div>

              <p class="text-sm leading-7 text-slate-600">{data.car.description}</p>

              <div class="grid grid-cols-3 gap-3 text-sm">
                <div class="rounded-2xl bg-slate-50 p-4">
                  <Users class="h-4 w-4 text-amber-700" />
                  <p class="mt-3 font-semibold text-slate-950">{data.car.capacity ?? '2 People'}</p>
                  <p class="text-xs text-slate-500">Capacity</p>
                </div>
                <div class="rounded-2xl bg-slate-50 p-4">
                  <Fuel class="h-4 w-4 text-amber-700" />
                  <p class="mt-3 font-semibold text-slate-950">{data.car.fuelCapacity ?? '—'}</p>
                  <p class="text-xs text-slate-500">Fuel</p>
                </div>
                <div class="rounded-2xl bg-slate-50 p-4">
                  <ShieldCheck class="h-4 w-4 text-amber-700" />
                  <p class="mt-3 font-semibold text-slate-950">{data.car.transmission ?? 'Auto'}</p>
                  <p class="text-xs text-slate-500">Transmission</p>
                </div>
              </div>
            </div>
          </div>
        </article>

        <div class="grid gap-4 md:grid-cols-2">
          <article class="rounded-[1.8rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div class="flex items-center gap-2 text-amber-700">
              <BadgeCheck class="h-5 w-5" />
              <h3 class="font-semibold text-slate-950">What is included</h3>
            </div>
            <ul class="mt-5 space-y-3 text-sm text-slate-600">
              {#each highlights as item}
                <li class="flex items-start gap-3">
                  <ShieldCheck class="mt-0.5 h-4 w-4 text-amber-700" />
                  <span>{item}</span>
                </li>
              {/each}
            </ul>
          </article>

          <article class="rounded-[1.8rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div class="flex items-center gap-2 text-amber-700">
              <CalendarClock class="h-5 w-5" />
              <h3 class="font-semibold text-slate-950">Trip timing</h3>
            </div>

            <div class="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label for="pickup-date-new" class="mb-2 block text-sm font-medium text-slate-700">Pickup date</label>
                <Input id="pickup-date-new" bind:value={pickupDate} type="date" />
              </div>
              <div>
                <label for="dropoff-date-new" class="mb-2 block text-sm font-medium text-slate-700">Drop-off date</label>
                <Input id="dropoff-date-new" bind:value={dropoffDate} type="date" />
              </div>
              <div>
                <label for="pickup-time-new" class="mb-2 block text-sm font-medium text-slate-700">Pickup time</label>
                <Input id="pickup-time-new" bind:value={pickupTime} type="time" />
              </div>
              <div>
                <label for="dropoff-time-new" class="mb-2 block text-sm font-medium text-slate-700">Drop-off time</label>
                <Input id="dropoff-time-new" bind:value={dropoffTime} type="time" />
              </div>
            </div>
          </article>
        </div>

        <article class="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <div class="flex items-center gap-2 text-amber-700">
            <MapPin class="h-5 w-5" />
            <h3 class="font-semibold text-slate-950">Pickup and drop-off</h3>
          </div>

          <div class="mt-5 grid gap-4 md:grid-cols-2">
            <div>
              <label for="pickup-location-new" class="mb-2 block text-sm font-medium text-slate-700">Pickup location</label>
              <select
                id="pickup-location-new"
                bind:value={pickupLocation}
                class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
              >
                <option value="">Choose pickup location</option>
                {#each pickupLocations as location}
                  <option value={location}>{location}</option>
                {/each}
              </select>
            </div>

            <div>
              <label for="dropoff-location-new" class="mb-2 block text-sm font-medium text-slate-700">Drop-off location</label>
              <select
                id="dropoff-location-new"
                bind:value={dropoffLocation}
                class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
              >
                <option value="">Choose drop-off location</option>
                {#each pickupLocations as location}
                  <option value={location}>{location}</option>
                {/each}
              </select>
            </div>
          </div>
        </article>

        <article class="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <h3 class="text-xl font-semibold text-slate-950">Protection and extras</h3>
          <p class="mt-2 text-sm text-slate-600">Add what you need now so the checkout total stays transparent.</p>

          <div class="mt-5 grid gap-4 md:grid-cols-3">
            {#each addOns as addon}
              <label class="flex cursor-pointer flex-col gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-4 transition hover:border-amber-300">
                <div class="flex items-start gap-3">
                  <input
                    bind:group={selectedExtras}
                    value={addon.id}
                    type="checkbox"
                    class="mt-1 h-4 w-4 rounded border-slate-300 text-amber-600 focus:ring-amber-500"
                  />
                  <div>
                    <p class="font-semibold text-slate-950">{addon.label}</p>
                    <p class="mt-1 text-sm leading-6 text-slate-600">{addon.note}</p>
                  </div>
                </div>
                <p class="text-sm font-medium text-amber-700">+ {formatCurrency(addon.pricePerDay)} / day</p>
              </label>
            {/each}
          </div>
        </article>

        <article class="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <h3 class="text-xl font-semibold text-slate-950">Reviews</h3>
          <div class="mt-5 space-y-4">
            {#each data.car.userReviews.slice(0, 2) as review}
              <div class="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                <div class="flex items-start justify-between gap-4">
                  <div>
                    <p class="font-semibold text-slate-950">{review.name}</p>
                    <p class="text-xs text-slate-500">{review.username}</p>
                  </div>
                  <div class="text-right text-xs text-slate-500">
                    <p>{review.date}</p>
                    <div class="mt-2 flex items-center gap-1 text-amber-500">
                      <Star class="h-4 w-4 fill-current" />
                      <span class="font-medium text-slate-900">{review.rating}</span>
                    </div>
                  </div>
                </div>
                <p class="mt-3 text-sm leading-6 text-slate-600">{review.comment}</p>
              </div>
            {/each}
          </div>
        </article>

        <section class="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <div class="flex items-center gap-2 text-amber-700">
            <CarFront class="h-5 w-5" />
            <h3 class="font-semibold text-slate-950">More cars to consider</h3>
          </div>
          <div class="mt-5 grid gap-4 md:grid-cols-3">
            {#each relatedCars as relatedCar}
              <article class="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                <p class="text-sm font-semibold uppercase tracking-[0.16em] text-amber-700">{relatedCar.type}</p>
                <h4 class="mt-2 font-semibold text-slate-950">{relatedCar.name}</h4>
                <img src={relatedCar.images.main} alt={relatedCar.name} class="my-4 h-28 w-full object-contain" />
                <div class="flex items-center justify-between">
                  <span class="font-semibold text-slate-950">{formatCurrency(relatedCar.price)} / day</span>
                  <Button href={`/rentnow/${relatedCar.id}`} variant="outline">View</Button>
                </div>
              </article>
            {/each}
          </div>
        </section>
      </div>

      <aside class="space-y-4 lg:sticky lg:top-28 lg:self-start">
        <form class="rounded-[2rem] border border-white/10 bg-slate-950 p-6 text-white shadow-2xl shadow-black/30" onsubmit={handleSubmit}>
          <div class="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <p class="text-sm uppercase tracking-[0.2em] text-amber-300">Booking summary</p>
              <h2 class="mt-2 text-2xl font-semibold">{data.car.name}</h2>
            </div>
            <div class="rounded-2xl border border-amber-300/20 bg-amber-300/10 px-3 py-2 text-right">
              <p class="text-xs uppercase tracking-[0.18em] text-amber-200">Total</p>
              <p class="mt-1 text-xl font-semibold text-white">{formatCurrency(total)}</p>
            </div>
          </div>

          <div class="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label for="full-name" class="mb-2 block text-sm font-medium text-slate-300">Full name</label>
              <Input id="full-name" bind:value={fullName} placeholder="Your name" class="border-white/10 bg-white/5 text-white placeholder:text-slate-400" />
            </div>
            <div>
              <label for="email" class="mb-2 block text-sm font-medium text-slate-300">Email</label>
              <Input id="email" bind:value={email} type="email" placeholder="Email address" class="border-white/10 bg-white/5 text-white placeholder:text-slate-400" />
            </div>
            <div>
              <label for="phone" class="mb-2 block text-sm font-medium text-slate-300">Phone number</label>
              <Input id="phone" bind:value={phone} type="tel" placeholder="Phone number" class="border-white/10 bg-white/5 text-white placeholder:text-slate-400" />
            </div>
            <div>
              <label for="notes" class="mb-2 block text-sm font-medium text-slate-300">Notes</label>
              <Input id="notes" bind:value={notes} placeholder="Pickup notes" class="border-white/10 bg-white/5 text-white placeholder:text-slate-400" />
            </div>
          </div>

          <div class="mt-6 rounded-[1.6rem] border border-white/10 bg-white/5 p-4">
            <div class="flex items-center gap-2 text-amber-300">
              <Wallet class="h-4 w-4" />
              <p class="text-sm font-semibold uppercase tracking-[0.18em]">Payment method</p>
            </div>
            <div class="mt-4 grid gap-3 sm:grid-cols-2">
              <label class="flex cursor-pointer items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-3">
                <input bind:group={paymentMethod} type="radio" value="card" class="h-4 w-4 text-amber-400 focus:ring-amber-300" />
                <span class="text-sm">Card</span>
              </label>
              <label class="flex cursor-pointer items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-3">
                <input bind:group={paymentMethod} type="radio" value="wallet" class="h-4 w-4 text-amber-400 focus:ring-amber-300" />
                <span class="text-sm">Wallet</span>
              </label>
            </div>

            {#if paymentMethod === 'card'}
              <div class="mt-4 grid gap-4 sm:grid-cols-2">
                <div class="sm:col-span-2">
                  <label for="card-number" class="mb-2 block text-sm font-medium text-slate-300">Card number</label>
                  <Input id="card-number" bind:value={cardNumber} placeholder="1234 1234 1234 1234" class="border-white/10 bg-white/5 text-white placeholder:text-slate-400" />
                </div>
                <div>
                  <label for="card-expiry" class="mb-2 block text-sm font-medium text-slate-300">Expiry</label>
                  <Input id="card-expiry" bind:value={cardExpiry} placeholder="MM / YY" class="border-white/10 bg-white/5 text-white placeholder:text-slate-400" />
                </div>
                <div>
                  <label for="card-cvc" class="mb-2 block text-sm font-medium text-slate-300">CVC</label>
                  <Input id="card-cvc" bind:value={cardCvc} placeholder="123" class="border-white/10 bg-white/5 text-white placeholder:text-slate-400" />
                </div>
              </div>
            {/if}
          </div>

          <div class="mt-6 rounded-[1.6rem] border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
            <div class="flex items-center justify-between gap-4">
              <span>Rental days</span>
              <span class="font-semibold text-white">{rentalDays}</span>
            </div>
            <div class="mt-3 flex items-center justify-between gap-4">
              <span>Base total</span>
              <span class="font-semibold text-white">{formatCurrency(baseTotal)}</span>
            </div>
            <div class="mt-3 flex items-center justify-between gap-4">
              <span>Add-ons</span>
              <span class="font-semibold text-white">{formatCurrency(addOnTotal)}</span>
            </div>
            <div class="mt-3 flex items-center justify-between gap-4">
              <span>Service fee</span>
              <span class="font-semibold text-white">{formatCurrency(serviceFee)}</span>
            </div>
            <div class="mt-4 flex items-center justify-between gap-4 border-t border-white/10 pt-4 text-base">
              <span class="font-semibold text-white">Total</span>
              <span class="font-semibold text-amber-300">{formatCurrency(total)}</span>
            </div>
          </div>

          <label class="mt-6 flex items-start gap-3 text-sm text-slate-300">
            <input bind:checked={termsAccepted} type="checkbox" class="mt-1 h-4 w-4 rounded border-white/20 text-amber-400 focus:ring-amber-300" />
            <span>I accept the rental terms, cancellation rules, and payment policy.</span>
          </label>

          {#if formError}
            <p class="mt-3 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">{formError}</p>
          {/if}

          <Button class="mt-6 w-full" type="submit">
            {#if confirmed}
              Booking confirmed
            {:else}
              Confirm booking
            {/if}
            <ArrowRight class="h-4 w-4" />
          </Button>

          <div class="mt-4 rounded-[1.6rem] border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
            <div class="flex items-center gap-2 text-amber-300">
              <CreditCard class="h-4 w-4" />
              <span class="font-semibold uppercase tracking-[0.18em]">Secure checkout</span>
            </div>
            <p class="mt-2 leading-6">Your payment details are protected and the booking summary stays visible until confirmation.</p>
          </div>

          {#if confirmed}
            <div class="mt-4 rounded-[1.6rem] border border-emerald-400/20 bg-emerald-500/10 p-4 text-sm text-emerald-100">
              <p class="font-semibold">Booking confirmed</p>
              <p class="mt-2 leading-6">Reference {bookingReference}. A confirmation summary should follow this booking flow once the backend is connected.</p>
            </div>
          {/if}
        </form>
      </aside>
    </div>
  </section>
</main>