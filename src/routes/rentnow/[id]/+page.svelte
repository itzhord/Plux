<script lang="ts">
  import { page } from '$app/state';
  import { allCars } from '$lib/carStore.svelte';
  import { Button } from '$lib/components/ui/button/index.js';
  import { Input } from '$lib/components/ui/input/index.js';
  import Avatar1 from '$lib/assets/profile1.svg';
  import Avatar2 from '$lib/assets/profile2.svg';
  import Cars from '$lib/blocks/Cars.svelte';
  import * as Breadcrumb from "$lib/components/ui/breadcrumb/index.js";
  import {
    ArrowRight,
    BadgeCheck,
    CalendarClock,
    CarFront,
    Clock3,
    Fuel,
    MapPin,
    ShieldCheck,
    Star,
    Users
  } from '@lucide/svelte';

  let { data }: { data: any } = $props();

  let carId = $derived(parseInt(page.params.id, 10));
  let car = $derived(
    isNaN(carId) ? allCars.flat()[0] : allCars.flat().find(c => c.id === carId) ?? allCars.flat()[0]
  );

    // Star rating component
    function StarRating(rating: number) {
      const fullStars = Math.floor(rating);
      const halfStar = rating % 1 >= 0.5;
      const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    
      return {
        full: Array(fullStars).fill('★'),
        half: halfStar ? ['★'] : [],
        empty: Array(emptyStars).fill('☆')
      };
    }
    let screenWidth = 1024; // Default to desktop view

  const addOns = [
    {
      id: 'protection',
      label: 'Full protection',
      note: 'Lower excess and roadside help during the trip.',
      icon: ShieldCheck
    },
    {
      id: 'driver',
      label: 'Additional driver',
      note: 'Add a second approved driver for longer road trips.',
      icon: Users
    },
    {
      id: 'delivery',
      label: 'Hotel delivery',
      note: 'We can deliver the vehicle to your hotel or office.',
      icon: MapPin
    }
  ] as const;

  const pickupLocations = [
    'Lagos Airport',
    'Lagos Mainland',
    'Abuja CBD',
    'Port Harcourt GRA'
  ];

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);

  let pickupLocation = $state(data.booking.pickupLocation);
  let dropoffLocation = $state(data.booking.dropoffLocation);
  let pickupDate = $state(data.booking.pickupDate);
  let dropoffDate = $state(data.booking.dropoffDate);
  let pickupTime = $state(data.booking.pickupTime);
  let dropoffTime = $state(data.booking.dropoffTime);
  let selectedExtras = $state<string[]>([...data.booking.extras]);

  const carData = $derived.by(() => {
    const carId = Number.parseInt(page.params.id, 10);
    return Number.isFinite(carId) ? allCars.flat().find((item) => item.id === carId) ?? null : null;
  });

  const rentalDays = $derived.by(() => {
    if (!pickupDate || !dropoffDate) return 1;

    const start = new Date(`${pickupDate}T00:00:00`);
    const end = new Date(`${dropoffDate}T00:00:00`);
    const days = Math.ceil((end.getTime() - start.getTime()) / 86400000);

    return Number.isFinite(days) && days > 0 ? days : 1;
  });

  const baseTotal = $derived.by(() => (carData ? carData.price * rentalDays : 0));
  const selectedAddOnTotal = $derived.by(() =>
    addOns.reduce((sum, addon) => {
      if (!selectedExtras.includes(addon.id)) return sum;

      return sum + data.addOnCatalog[addon.id].pricePerDay * rentalDays;
    }, 0)
  );
  const serviceFee = $derived.by(() => Math.max(18, Math.round(baseTotal * 0.12)));
  const total = $derived.by(() => baseTotal + selectedAddOnTotal + serviceFee);
  const paymentHref = $derived.by(() => {
    if (!carData) return '/rents';

    const params = new URLSearchParams({
      car: String(carData.id),
      pickupLocation,
      dropoffLocation,
      pickupDate,
      dropoffDate,
      pickupTime,
      dropoffTime,
      days: String(rentalDays),
      extras: selectedExtras.join(',')
    });

    return `/payment?${params.toString()}`;
  });

  const highlights = [
    'Transparent totals before checkout',
    'Trip protection and flexible extras',
    'Mobile-first booking experience',
    'Ready for pickup and delivery options'
  ];

 
</script>

<svelte:head>
  <title>Book {data.car.name} · Plux</title>
  <meta
    name="description"
    content={`Reserve ${data.car.name} with a modern checkout, clear pricing, and flexible pickup details.`}
  />
</svelte:head>

<main class="bg-slate-950 text-white">
  <section class="border-b border-white/10 bg-[radial-gradient(circle_at_top_right,_rgba(59,130,246,0.2),_transparent_30%)]">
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
            <p class="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">Booking details</p>
            <h1 class="text-4xl font-semibold tracking-tight sm:text-5xl">Select your trip, review the price, then continue to payment.</h1>
            <p class="max-w-3xl text-base leading-7 text-slate-300 sm:text-lg">
              The new booking flow is focused on clarity: the car, the trip dates, the protection options, and the total are all visible before payment.
            </p>
          </div>
        </div>

        <div class="grid gap-3 sm:grid-cols-3 lg:w-[28rem]">
          <div class="rounded-3xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur">
            <div class="text-2xl font-semibold">{data.car.rating}</div>
            <p class="mt-1 text-sm text-slate-300">Average rating</p>
          </div>
          <div class="rounded-3xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur">
            <div class="text-2xl font-semibold">{data.car.reviews ?? 0}</div>
            <p class="mt-1 text-sm text-slate-300">Reviews</p>
          </div>
          <div class="rounded-3xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur">
            <div class="text-2xl font-semibold">{formatCurrency(data.car.price)}</div>
            <p class="mt-1 text-sm text-slate-300">Per day</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="bg-slate-50 text-slate-900">
    <div class="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
      <div class="space-y-8">
        <article class="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
          <div class="grid gap-6 p-6 md:grid-cols-[1.15fr_0.85fr] md:p-8">
            <div class="rounded-[1.5rem] bg-slate-50 p-4">
              <img
                src={data.car.images.main}
                alt={data.car.name}
                class="h-72 w-full object-contain"
              />
            </div>

            <div class="space-y-5">
              <div class="space-y-2">
                <div class="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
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
                  <Users class="h-4 w-4 text-blue-600" />
                  <p class="mt-3 font-semibold text-slate-950">{data.car.capacity ?? '2 People'}</p>
                  <p class="text-xs text-slate-500">Capacity</p>
                </div>
                <div class="rounded-2xl bg-slate-50 p-4">
                  <Clock3 class="h-4 w-4 text-blue-600" />
                  <p class="mt-3 font-semibold text-slate-950">{data.car.transmission ?? 'Auto'}</p>
                  <p class="text-xs text-slate-500">Transmission</p>
                </div>
                <div class="rounded-2xl bg-slate-50 p-4">
                  <Fuel class="h-4 w-4 text-blue-600" />
                  <p class="mt-3 font-semibold text-slate-950">{data.car.fuelCapacity ?? '—'}</p>
                  <p class="text-xs text-slate-500">Fuel</p>
                </div>
              </div>

              <div class="grid grid-cols-3 gap-2">
                {#each data.car.images.thumbnails as thumbnail, index}
                  <div class="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                    <img
                      src={thumbnail}
                      alt={`${data.car.name} preview ${index + 1}`}
                      class="h-24 w-full object-cover"
                    />
                  </div>
                {/each}
              </div>
            </div>
          </div>
        </article>

        <div class="grid gap-4 md:grid-cols-2">
          <article class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div class="flex items-center gap-2 text-blue-600">
              <BadgeCheck class="h-5 w-5" />
              <h3 class="font-semibold text-slate-950">What is included</h3>
            </div>
            <ul class="mt-5 space-y-3 text-sm text-slate-600">
              {#each highlights as item}
                <li class="flex items-start gap-3">
                  <ShieldCheck class="mt-0.5 h-4 w-4 text-blue-600" />
                  <span>{item}</span>
                </li>
              {/each}
            </ul>
          </article>

          <article class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div class="flex items-center gap-2 text-blue-600">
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
          <div class="flex items-center gap-2 text-blue-600">
            <MapPin class="h-5 w-5" />
            <h3 class="font-semibold text-slate-950">Pickup and drop-off</h3>
          </div>

          <div class="mt-5 grid gap-4 md:grid-cols-2">
            <div>
              <label for="pickup-location-new" class="mb-2 block text-sm font-medium text-slate-700">Pickup location</label>
              <select
                id="pickup-location-new"
                bind:value={pickupLocation}
                class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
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
                class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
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
              <label class="flex cursor-pointer flex-col gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-4 transition hover:border-blue-300">
                <div class="flex items-start gap-3">
                  <input
                    bind:group={selectedExtras}
                    value={addon.id}
                    type="checkbox"
                    class="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <div>
                    <div class="flex items-center gap-2">
                      <addon.icon class="h-4 w-4 text-blue-600" />
                      <span class="font-medium text-slate-950">{addon.label}</span>
                    </div>
                    <p class="mt-2 text-sm leading-6 text-slate-600">{addon.note}</p>
                  </div>
                </div>
                <p class="text-sm font-semibold text-slate-950">
                  {formatCurrency(18)} <span class="font-normal text-slate-500">/ day</span>
                </p>
              </label>
            {/each}
          </div>
        </article>
      </div>

      <aside class="lg:sticky lg:top-6 h-fit">
        <div class="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg">
          <p class="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Booking summary</p>
          <h2 class="mt-2 text-2xl font-semibold text-slate-950">Review the trip before payment</h2>

          <div class="mt-6 space-y-4 rounded-3xl bg-slate-50 p-5">
            <div class="flex items-center justify-between gap-4 text-sm">
              <span class="text-slate-500">Vehicle</span>
              <span class="font-medium text-slate-950">{data.car.name}</span>
            </div>
            <div class="flex items-center justify-between gap-4 text-sm">
              <span class="text-slate-500">Pickup</span>
              <span class="font-medium text-slate-950">{pickupLocation || 'Choose location'}</span>
            </div>
            <div class="flex items-center justify-between gap-4 text-sm">
              <span class="text-slate-500">Drop-off</span>
              <span class="font-medium text-slate-950">{dropoffLocation || 'Choose location'}</span>
            </div>
            <div class="flex items-center justify-between gap-4 text-sm">
              <span class="text-slate-500">Duration</span>
              <span class="font-medium text-slate-950">{rentalDays} day{rentalDays === 1 ? '' : 's'}</span>
            </div>
          </div>

          <div class="mt-6 space-y-3 text-sm">
            <div class="flex items-center justify-between gap-4">
              <span class="text-slate-500">Car price</span>
              <span class="font-medium text-slate-950">{formatCurrency(baseTotal)}</span>
            </div>
            <div class="flex items-center justify-between gap-4">
              <span class="text-slate-500">Add-ons</span>
              <span class="font-medium text-slate-950">{formatCurrency(selectedAddOnTotal)}</span>
            </div>
            <div class="flex items-center justify-between gap-4">
              <span class="text-slate-500">Service fee</span>
              <span class="font-medium text-slate-950">{formatCurrency(serviceFee)}</span>
            </div>
            <div class="flex items-center justify-between gap-4 border-t border-slate-200 pt-4 text-base font-semibold text-slate-950">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>

          <div class="mt-6 space-y-3 rounded-3xl border border-blue-100 bg-blue-50 p-4 text-sm text-slate-700">
            {#each highlights as item}
              <div class="flex items-start gap-3">
                <ShieldCheck class="mt-0.5 h-4 w-4 text-blue-600" />
                <span>{item}</span>
              </div>
            {/each}
          </div>

          <Button href={paymentHref} class="mt-6 w-full">
            Continue to payment
            <ArrowRight class="h-4 w-4" />
          </Button>

          <p class="mt-4 text-center text-xs leading-6 text-slate-500">
            Payment details are reviewed on the next step before booking is confirmed.
          </p>
        </div>
      </aside>
    </div>
  </section>
</main>

{#if false}

<main class="bg-gray-100 py-8">
  <div class="container max-w-[70vw] mx-auto flex justify-center">
    <Breadcrumb.Root>
      <Breadcrumb.List>
       <Breadcrumb.Item>
        <Breadcrumb.Link href="/">Home</Breadcrumb.Link>
       </Breadcrumb.Item>
       <Breadcrumb.Separator />
       <Breadcrumb.Item>
        <Breadcrumb.Link href="/rent">Rent</Breadcrumb.Link>
       </Breadcrumb.Item>
       <Breadcrumb.Separator />
       <Breadcrumb.Item>
        <Breadcrumb.Page>Car</Breadcrumb.Page>
       </Breadcrumb.Item>
      </Breadcrumb.List>
     </Breadcrumb.Root>
  </div>
  <div class="p-4 md:p-6 rounded-lg w-full lg:px-8 lg:max-w-[70vw] mx-auto">
    {#if car}
      <div class="flex flex-col md:flex-row gap-6">
        <!-- Left section: Car images and info -->
        <div class="w-full md:w-1/2">
          <div class="bg-blue-600 rounded-lg p-4 mb-4">
            <h2 class="text-lg md:text-xl lg:text-3xl font-bold text-white">Sports car with the best design and acceleration</h2>
            <p class="text-sm text-white mt-2">Safety and comfort while driving a beautiful and elegant car</p>
            <!-- Main image -->
            <div class="relative mt-4">
              <img src={car.images.main} alt={car.name} class="h-48 md:h-64 object-contain rounded-lg" />
            </div>
          </div>
          
          <!-- Thumbnail images -->
          <div class="grid grid-cols-3 gap-2">
            {#each car.images.thumbnails as thumbnail, i}
              <div class="rounded-lg overflow-hidden">
                <img src={thumbnail} alt={`${car.name} view ${i+1}`} class="w-full h-30 md:h-20 object-cover" />
              </div>
            {/each}
          </div>
        </div>
        
        <!-- Right section: Car details -->
        <div class="w-full md:w-1/2 bg-white p-7 rounded-3xl">
          <!-- Car title and rating -->
          <div class="mb-4">
            <h1 class="text-xl md:text-2xl lg:text-3xl font-bold">{car.name}</h1>
            <div class="flex items-center mt-1">
              <div class="flex text-yellow-400">
                {#each StarRating(car.rating).full as _}
                  <span>★</span>
                {/each}
                {#each StarRating(car.rating).half as _}
                  <span>★</span>
                {/each}
                {#each StarRating(car.rating).empty as _}
                  <span class="text-gray-300">☆</span>
                {/each}
              </div>
              <span class="text-sm text-gray-500 ml-2">{car.reviews} reviews</span>
            </div>
          </div>
          
          <!-- Car description -->
          <p class="text-sm lg:text-lg text-gray-600 mb-6">{car.description}</p>
          
          <!-- Car specs -->
          <div class="grid grid-cols-2 gap-4 mb-6">
            <div class="flex flex-col">
              <span class="text-sm lg:text-xl text-gray-500">Type Car</span>
              <span class="lg:text-xl font-medium">{car.type}</span>
            </div>
            <div class="flex flex-col">
              <span class="text-sm lg:text-xl text-gray-500">Steering</span>
              <span class="lg:text-xl font-medium">{car.transmission}</span>
            </div>
            <div class="flex flex-col">
              <span class="text-sm lg:text-xl text-gray-500">Capacity</span>
              <span class="lg:text-xl font-medium">{car.capacity}</span>
            </div>
            <div class="flex flex-col">
              <span class="text-sm lg:text-xl text-gray-500">Gasoline</span>
              <span class="lg:text-xl font-medium">{car.fuelCapacity}</span>
            </div>
          </div>
          
          <!-- Price and CTA -->
          <div class="mt-auto p-4">
            <div class="flex items-center justify-between">
              <div>
                <span class="text-xl md:text-2xl -mt-2 font-bold">{car.price}</span>
                <span class="text-gray-500">{car.period}</span>
              </div>
              <button class="bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg">
                Rent Now
              </button>
            </div>
          </div>
        </div>
      </div>
       <!-- Booking Form -->
       <div class="grid grid-cols-1 mt-7 md:grid-cols-2 gap-4 md:gap-5 relative">
        <!-- Pick-up Form -->
        <div class="bg-white p-4 md:p-6 rounded-xl shadow-sm">
          <div class="flex items-center mb-6">
            <div class="w-4 h-4 rounded-full bg-blue-600 flex items-center justify-center">
              <div class="w-1.5 h-1.5 bg-white rounded-full"></div>
            </div>
            <span class="ml-2 text-sm font-medium">Pick - Up</span>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div class="mb-2">
              <label for="pickup-location" class="block text-sm text-gray-500 mb-2">Locations</label>
              <div class="relative">
                <select id="pickup-location" class="w-full border border-gray-200 rounded-lg p-3 pr-8 text-sm appearance-none bg-white">
                  <option>Select your city</option>
                </select>
                <div class="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                  <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
            
            <div class="mb-2">
              <label for="pickup-date" class="block text-sm text-gray-500 mb-2">Date</label>
              <div class="relative">
                <select id="pickup-date" class="w-full border border-gray-200 rounded-lg p-3 pr-8 text-sm appearance-none bg-white">
                  <option>Select your date</option>
                </select>
                <div class="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                  <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
            
            <div class="mb-2">
              <label for="pickup-time" class="block text-sm text-gray-500 mb-2">Time</label>
              <div class="relative">
                <select id="pickup-time" class="w-full border border-gray-200 rounded-lg p-3 pr-8 text-sm appearance-none bg-white">
                  <option>Select your time</option>
                </select>
                <div class="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                  <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Swap Button with responsive positioning -->
        {#if screenWidth >= 768}
          <div class="absolute left-1/2 md:left-1/2 lg:left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
            <button aria-label="Swap pickup and drop-off" class="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg shadow-md">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 md:h-6 md:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
              </svg>
            </button>
          </div>
        {/if}
        
        <!-- Drop-off Form -->
        <div class="bg-white p-4 md:p-6 rounded-xl shadow-sm">
          <div class="flex items-center mb-6">
            <div class="w-4 h-4 rounded-full bg-blue-600 flex items-center justify-center">
              <div class="w-1.5 h-1.5 bg-white rounded-full"></div>
            </div>
            <span class="ml-2 text-sm font-medium">Drop - Off</span>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div class="mb-2">
              <label for="dropoff-location" class="block text-sm text-gray-500 mb-2">Locations</label>
              <div class="relative">
                <select id="dropoff-location" class="w-full border border-gray-200 rounded-lg p-3 pr-8 text-sm appearance-none bg-white">
                  <option>Select your city</option>
                </select>
                <div class="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                  <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
            
            <div class="mb-2">
              <label for="dropoff-date" class="block text-sm text-gray-500 mb-2">Date</label>
              <div class="relative">
                <select id="dropoff-date" class="w-full border border-gray-200 rounded-lg p-3 pr-8 text-sm appearance-none bg-white">
                  <option>Select your date</option>
                </select>
                <div class="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                  <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
            
            <div class="mb-2">
              <label for="dropoff-time" class="block text-sm text-gray-500 mb-2">Time</label>
              <div class="relative">
                <select id="dropoff-time" class="w-full border border-gray-200 rounded-lg p-3 pr-8 text-sm appearance-none bg-white">
                  <option>Select your time</option>
                </select>
                <div class="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                  <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Reviews section -->
      <section class="mt-6 bg-white rounded-lg p-10 shadow-sm">
        <div class="flex items-center space-x-3">
          <h3 class="font-bold lg:text-2xl">Reviews</h3>
          <span class="text-sm bg-blue-600 text-white px-2 py-1 rounded-lg">{car.userReviews.length}</span>
        </div>
        
        <!-- User reviews -->
        <section class="mt-6 space-y-4">
          {#each car.userReviews as review}
            <div class="flex md:flex-row flex-col gap-4 p-4 rounded-lg">
              <img src={review.image} alt="" class="-mt-10">
              <div class="pb-4">
                <div class="flex justify-between items-start">
                  <div class="flex items-center">
                    <div>
                      <p class="font-medium">{review.name}</p>
                      <p class="text-xs text-gray-500">{review.username}</p>
                    </div>
                  </div>
                  <div>
                    <p class="text-xs text-gray-500">{review.date}</p>
                    <!-- Review stars -->
                    <div class="flex text-yellow-400 mt-">
                      {#each StarRating(review.rating).full as _}
                        <span>★</span>
                      {/each}
                      {#each StarRating(review.rating).half as _}
                        <span>★</span>
                      {/each}
                      {#each StarRating(review.rating).empty as _}
                        <span class="text-gray-300">☆</span>
                      {/each}
                    </div>
                  </div>
                </div>
                <p class="text-sm mt-2">{review.comment}</p>
              </div>
            </div>
          {/each}
        </section>
        
        <button class="w-full mt-4 text-center text-sm text-blue-500">Show All</button>
      </section>
    {:else}
      <p class="text-center text-gray-500">Car not found</p>
    {/if}
  </div>

  <Cars />
</main>
{/if}