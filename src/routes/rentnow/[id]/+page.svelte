<script lang="ts">
  import { page } from '$app/state';
  import { allCars } from '$lib/carStore.svelte';
  import Avatar1 from '$lib/assets/profile1.svg';
  import Avatar2 from '$lib/assets/profile2.svg';
  import Cars from '$lib/blocks/Cars.svelte';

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

  console.log('URL ID:', page.params.id);
  console.log('Parsed carId:', carId);
  console.log('All Cars:', allCars);
  console.log('Selected Car:', car);
</script>

<svelte:head>
  <title>Rentnow {car?.name || 'Car'}</title>
  <meta name="description" content="Rent the {car?.name || 'car'}" />
</svelte:head>

<main class="bg-gray-100 py-8">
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