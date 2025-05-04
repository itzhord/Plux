<script lang="ts">
  import { page } from '$app/state';
  import { allCars } from '$lib/carStore.svelte';
  import Avatar1 from '$lib/assets/profile1.svg';
  import Avatar2 from '$lib/assets/profile2.svg';
  import Cars from '$lib/blocks/Cars.svelte';
  import * as Breadcrumb from "$lib/components/ui/breadcrumb/index.js"

  let carId = $derived(parseInt(page.params.id, 10));
  let car = $derived(
    isNaN(carId) ? null : allCars.flat().find(c => c.id === carId)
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

 
</script>

<svelte:head>
  <title>Rentnow {car?.name || 'Car'}</title>
  <meta name="description" content="Rent the {car?.name || 'car'}" />
</svelte:head>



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
            <div class="flex items-end items-center justify-between">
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
              <label class="block text-sm text-gray-500 mb-2">Locations</label>
              <div class="relative">
                <select class="w-full border border-gray-200 rounded-lg p-3 pr-8 text-sm appearance-none bg-white">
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
              <label class="block text-sm text-gray-500 mb-2">Date</label>
              <div class="relative">
                <select class="w-full border border-gray-200 rounded-lg p-3 pr-8 text-sm appearance-none bg-white">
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
              <label class="block text-sm text-gray-500 mb-2">Time</label>
              <div class="relative">
                <select class="w-full border border-gray-200 rounded-lg p-3 pr-8 text-sm appearance-none bg-white">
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
            <button class="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg shadow-md">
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
              <label class="block text-sm text-gray-500 mb-2">Locations</label>
              <div class="relative">
                <select class="w-full border border-gray-200 rounded-lg p-3 pr-8 text-sm appearance-none bg-white">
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
              <label class="block text-sm text-gray-500 mb-2">Date</label>
              <div class="relative">
                <select class="w-full border border-gray-200 rounded-lg p-3 pr-8 text-sm appearance-none bg-white">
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
              <label class="block text-sm text-gray-500 mb-2">Time</label>
              <div class="relative">
                <select class="w-full border border-gray-200 rounded-lg p-3 pr-8 text-sm appearance-none bg-white">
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