<script lang="ts">
    import {  initialMgCars, initialPopularCars, initialRecommendedCars, toggleFavorite, totalCarCount, type Car  } from '$lib/carStore.svelte';
    import { Fuel, ShipWheel, Users } from '@lucide/svelte';

    let popularCars = $state<Car[]>(initialPopularCars);
    let recommendedCars = $state<Car[]>(initialRecommendedCars);
    let mgCars = $state<Car[]>(initialMgCars);  
    
    function handleToggleFavorite(carId: number) {
      toggleFavorite(carId);
    }
  </script>
  
  <div class="px-4 py-6 lg:px-8 lg:max-w-[80vw] mx-auto">
    <!-- Popular Cars Section -->
    <div class="mb-8">
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-lg font-medium text-gray-800">Popular Car</h2>
        <a href="#" class="text-sm text-blue-500">View All</a>
      </div>
      
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {#each popularCars as car (car.id)}
          <div class="bg-white rounded-lg shadow overflow-hidden p-4">
            <div class="flex justify-end">
              <button 
                on:click={() => handleToggleFavorite(car.id)} 
                class="text-red-500 hover:text-red-600 focus:outline-none" 
                aria-label="Add to favorites"
              >
                {#if car.favorited}
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd" />
                  </svg>
                {:else}
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                {/if}
              </button>
            </div>
            
            <div class="py-2">
              <img src={car.images.main} alt={car.name} class="h-28 w-full object-contain mx-auto" />
            </div>
            
            <div class="mt-2">
              <h3 class="text-base font-medium">{car.name}</h3>
              <p class="text-xs text-gray-500">{car.type}</p>
            </div>
            
            <div class="mt-4 flex flex-wrap gap-5">
              <div class="flex items-center text-xs">
                <Fuel class='size-4 text-gray-600' />
                <span class="ml-1 text-gray-600">{car.fuelCapacity || "40L"}</span>
              </div>
              
              <div class="flex items-center text-xs">
                <ShipWheel class='size-4 text-gray-600' />
                <span class="ml-1 text-gray-600">{car.transmission || "Manual"}</span>
              </div>
              
              <div class="flex items-center text-xs">
                <Users class='size-4 text-gray-600'/>
                <span class="ml-1 text-gray-600">{car.capacity || "2 People"}</span>
              </div>
            </div>
            
            <div class="mt-4 flex justify-between items-center">
              <div>
                <span class="font-medium text-blue-600">${car.price}.00</span>
                <span class="text-xs text-gray-400 line-through">/${car.originalPrice}</span>
                <span class="text-xs text-gray-500">/day</span>
              </div>
              
              <a href="/rentnow/{car.id}" class="bg-blue-500 hover:bg-blue-600 text-white text-xs py-2 px-3 rounded-md">
                Rent Now
              </a>
            </div>
          </div>
        {/each}
      </div>
    </div>
    
    <!-- Recommended Cars Section -->
    <div class="mb-8">
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-lg font-medium text-gray-800">Recommended Car</h2>
      </div>
      
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {#each recommendedCars as car (car.id)}
          <div class="bg-white rounded-lg shadow overflow-hidden p-4">
            <div class="flex justify-end">
              <button 
                on:click={() => handleToggleFavorite(car.id)} 
                class="text-red-500 hover:text-red-600 focus:outline-none" 
                aria-label="Add to favorites"
              >
                {#if car.favorited}
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd" />
                  </svg>
                {:else}
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                {/if}
              </button>
            </div>
            
            <div class="py-2">
              <img src={car.images.main} alt={car.name} class="h-28 w-full object-contain mx-auto" />
            </div>
            
            <div class="mt-2">
              <h3 class="text-base font-medium">{car.name}</h3>
              <p class="text-xs text-gray-500">{car.type}</p>
            </div>
            
            <div class="mt-4 flex flex-wrap gap-2">
              <div class="flex items-center text-xs">
                <Fuel class='size-4 text-gray-600' />
                <span class="ml-1 text-gray-600">{car.fuelCapacity || "50L"}</span>
              </div>
              
              <div class="flex items-center text-xs">
                <ShipWheel class='size-4 text-gray-600' />
                <span class="ml-1 text-gray-600">{car.transmission || "Manual"}</span>
              </div>
              
              <div class="flex items-center text-xs">
                <Users class='size-4 text-gray-600'/>
                <span class="ml-1 text-gray-600">{car.capacity || "2 People"}</span>
              </div>
            </div>
            
            <div class="mt-4 flex justify-between items-center">
              <div>
                <span class="font-medium text-blue-600">${car.price}.00</span>
                <span class="text-xs text-gray-400 line-through">/${car.originalPrice}</span>
                <span class="text-xs text-gray-500">/day</span>
              </div>
              
              <a href="/rentnow/{car.id}" class="bg-blue-500 hover:bg-blue-600 text-white text-xs py-2 px-3 rounded-md">
                Rent Now
              </a>
            </div>
          </div>
        {/each}
      </div>
    </div>
    
    <!-- MG Cars Section -->
    <div class="mb-8">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {#each mgCars as car (car.id)}
          <div class="bg-white rounded-lg shadow overflow-hidden p-4">
            <div class="flex justify-end">
              <button 
                on:click={() => handleToggleFavorite(car.id)} 
                class="text-red-500 hover:text-red-600 focus:outline-none" 
                aria-label="Add to favorites"
              >
                {#if car.favorited}
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd" />
                  </svg>
                {:else}
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                {/if}
              </button>
            </div>
            
            <div class="py-2">
              <img src={car.images.main} alt={car.name} class="h-28 w-full object-contain mx-auto" />
            </div>
            
            <div class="mt-2">
              <h3 class="text-base font-medium">{car.name}</h3>
              <p class="text-xs text-gray-500">{car.type}</p>
            </div>
            
            <div class="mt-4 flex flex-wrap gap-2">
              <div class="flex items-center text-xs">
                <Fuel class='size-4 text-gray-600' />
                <span class="ml-1 text-gray-600">{car.fuelCapacity || "80L"}</span>
              </div>
              
              <div class="flex items-center text-xs">
                <ShipWheel class='size-4 text-gray-600' />
                <span class="ml-1 text-gray-600">{car.transmission || "Manual"}</span>
              </div>
              
              <div class="flex items-center text-xs">
                <Users class='size-4 text-gray-600'/>
                <span class="ml-1 text-gray-600">{car.capacity || "2 People"}</span>
              </div>
            </div>
            
            <div class="mt-4 flex justify-between items-center">
              <div>
                <span class="font-medium text-blue-600">${car.price}.00</span>
                <span class="text-xs text-gray-400 line-through">/${car.originalPrice}</span>
                <span class="text-xs text-gray-500">/day</span>
              </div>
              
              <a href="/rentnow/{car.id}" class="bg-blue-500 hover:bg-blue-600 text-white text-xs py-2 px-3 rounded-md">
                Rent Now
              </a>
            </div>
          </div>
        {/each}
      </div>
    </div>
    
    <!-- Show More Button -->
    <div class="flex flex-col items-center justify-center mt-6 gap-2">
      <a href="/rent" class="bg-blue-500 hover:bg-blue-600 w-30 text-white py-2 px-6 rounded-md text-sm">
        Show more car
      </a>
      
      <div class="text-xs text-gray-400 ml-2">{totalCarCount} Car</div>
    </div>
  </div>