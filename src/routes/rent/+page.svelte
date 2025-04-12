<script lang="ts">
    import type { PageData } from './$types';

    import { onMount } from 'svelte';

    import DC1 from '$lib/assets/Dc1.svg'
    import DC2 from '$lib/assets/Dc2.svg'
    import DC3 from '$lib/assets/Dc3.svg'
    import DC4 from '$lib/assets/Dc4.svg'
    import DC5 from '$lib/assets/Dc5.svg'
    import DC6 from '$lib/assets/Dc6.svg'
    import DC7 from '$lib/assets/Dc7.svg'
    import DC8 from '$lib/assets/Dc8.svg'
    import DC9 from '$lib/assets/Dc9.svg'
    
    // Mock data for car types
    const carTypes = [
      { type: 'Sport', count: 10 },
      { type: 'SUV', count: 12 },
      { type: 'MPV', count: 16 },
      { type: 'Sedan', count: 20 },
      { type: 'Coupe', count: 14 },
      { type: 'Hatchback', count: 14 }
    ];
    
    // Mock data for capacity
    const capacities = [
      { size: '2 Person', count: 10 },
      { size: '4 Person', count: 14 },
      { size: '6 Person', count: 12 },
      { size: '8 or More', count: 16 }
    ];
    
    // Mock data for cars
    let cars = [
      {
        id: 1,
        name: 'Koenigsegg',
        type: 'Sport',
        image: DC1,
        favorite: true,
        manual: true,
        people: 2,
        price: 99.00,
        originalPrice: 120.00
      },
      {
        id: 2,
        name: 'Nissan GT-R',
        type: 'Sport',
        image: DC2,
        favorite: false,
        manual: false,
        people: 2,
        price: 80.00,
        originalPrice: 100.00
      },
      {
        id: 3,
        name: 'Rolls-Royce',
        type: 'Sedan',
        image: DC3,
        favorite: false,
        manual: false,
        people: 4,
        price: 96.00,
        originalPrice: 120.00
      },
      {
        id: 4,
        name: 'All New Rush',
        type: 'SUV',
        image: DC4,
        favorite: false,
        manual: true,
        people: 6,
        price: 72.00,
        originalPrice: 80.00
      },
      {
        id: 5,
        name: 'CR-V',
        type: 'SUV',
        image: DC5,
        favorite: true,
        manual: false,
        people: 6,
        price: 80.00,
        originalPrice: null
      },
      {
        id: 6,
        name: 'All New Terios',
        type: 'SUV',
        image: DC6,
        favorite: false,
        manual: false,
        people: 6,
        price: 74.00,
        originalPrice: null
      },
      {
        id: 7,
        name: 'MG ZX Exclusive',
        type: 'Hatchback',
        image: DC7,
        favorite: false,
        manual: false,
        people: 4,
        price: 76.00,
        originalPrice: null
      },
      {
        id: 8,
        name: 'New MG ZS',
        type: 'SUV',
        image: DC8,
        favorite: false,
        manual: false,
        people: 6,
        price: 80.00,
        originalPrice: null
      },
      {
        id: 9,
        name: 'MG ZX Excite',
        type: 'Hatchback',
        image: DC9,
        favorite: true,
        manual: false,
        people: 4,
        price: 74.00,
        originalPrice: null
      }
    ];
    
    // State for active tab
    let activeTab = 'pickup';
    
    // State for viewport
    let isMobile = false;
    
    // Range slider value
    let priceRange = 800;
    const maxPrice = 1000;
    
    // Toggle favorite status
    const toggleFavorite = (carId: number) => {
      cars.forEach(car => {
        if (car.id === carId) {
          car.favorite = !car.favorite;
        }
      });
      cars = [...cars]; // trigger reactivity
    };
    
    // Check if viewport is mobile
    const checkMobile = () => {
      isMobile = window.innerWidth < 768;
    };
    
    onMount(() => {
      checkMobile();
      window.addEventListener('resize', checkMobile);
      
      return () => {
        window.removeEventListener('resize', checkMobile);
      };
    });

let { data }: { data: PageData } = $props();
</script>
  
  <div class=" bg-gray-50 pb-8">
    <div class="container max-w-8xl mx-auto px-4 py-6">
      <!-- Filter Section -->
      <div class="mb-6 md:flex md:items-start md:space-x-4 {isMobile ? 'hidden' : ''}">
        <div class="w-full md:hidden bg-white rounded-lg p-4 shadow-sm">
          <h2 class="text-lg font-semibold mb-4">TYPE</h2>
          <div class="space-y-2">
            {#each carTypes as { type, count }}
              <div class="flex justify-between items-center">
                <label class="flex items-center cursor-pointer">
                  <input type="checkbox" class="form-checkbox h-4 w-4 text-blue-600 rounded">
                  <span class="ml-2 text-gray-700">{type}</span>
                </label>
                <span class="text-gray-500 text-sm">({count})</span>
              </div>
            {/each}
          </div>
          
          <h2 class="text-lg font-semibold mt-6 mb-4">CAPACITY</h2>
          <div class="space-y-2">
            {#each capacities as { size, count }}
              <div class="flex justify-between items-center">
                <label class="flex items-center cursor-pointer">
                  <input type="checkbox" class="form-checkbox h-4 w-4 text-blue-600 rounded">
                  <span class="ml-2 text-gray-700">{size}</span>
                </label>
                <span class="text-gray-500 text-sm">({count})</span>
              </div>
            {/each}
          </div>
          
          <h2 class="text-lg font-semibold mt-6 mb-4">PRICE</h2>
          <div>
            <input 
              type="range" 
              min="0" 
              max={maxPrice} 
              bind:value={priceRange}
              class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            >
            <div class="flex justify-between mt-2">
              <span class="text-sm text-gray-500">Max. ${maxPrice.toFixed(2)}</span>
              <span class="text-sm text-gray-500">${priceRange.toFixed(2)}</span>
            </div>
          </div>
        </div>
        
        <!-- Pickup/Drop-off Section -->
        <div class="w-full md:w-3/4">
          <div class="bg-white rounded-lg p-4 shadow-sm">
            <div class="flex">
              <button 
                class="flex items-center mr-8 {activeTab === 'pickup' ? 'text-blue-600' : 'text-gray-500'}"
                on:click={() => activeTab = 'pickup'}
              >
                <div class="w-4 h-4 rounded-full bg-blue-600 mr-2 flex items-center justify-center">
                  <div class="w-1 h-1 bg-white rounded-full"></div>
                </div>
                <span>Pick-Up</span>
              </button>
              
              <button 
                class="flex items-center {activeTab === 'dropoff' ? 'text-blue-600' : 'text-gray-500'}"
                on:click={() => activeTab = 'dropoff'}
              >
                <div class="w-4 h-4 rounded-full bg-blue-600 mr-2 flex items-center justify-center">
                  <div class="w-1 h-1 bg-white rounded-full"></div>
                </div>
                <span>Drop-Off</span>
              </button>
            </div>
            
            <div class="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label class="block text-sm text-gray-500 mb-1">Locations</label>
                <select class="w-full p-2 border border-gray-200 rounded-lg text-gray-700">
                  <option>Select your city</option>
                </select>
              </div>
              
              <div>
                <label class="block text-sm text-gray-500 mb-1">Date</label>
                <select class="w-full p-2 border border-gray-200 rounded-lg text-gray-700">
                  <option>Select your date</option>
                </select>
              </div>
              
              <div>
                <label class="block text-sm text-gray-500 mb-1">Time</label>
                <select class="w-full p-2 border border-gray-200 rounded-lg text-gray-700">
                  <option>Select your time</option>
                </select>
              </div>
            </div>
          </div>
          
          <!-- Car Grid (Desktop) -->
          <div class="{isMobile ? 'hidden' : 'grid'} grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
            {#each cars as car}
              <div class="bg-white rounded-lg p-4 shadow-sm">
                <div class="flex justify-between items-start">
                  <div>
                    <h3 class="font-semibold">{car.name}</h3>
                    <p class="text-xs text-gray-500">{car.type}</p>
                  </div>
                  <button 
                    on:click={() => toggleFavorite(car.id)}
                    class="w-6 h-6 flex items-center justify-center"
                  >
                    {#if car.favorite}
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 text-red-500">
                        <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
                      </svg>
                    {:else}
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 text-gray-400">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                      </svg>
                    {/if}
                  </button>
                </div>
                
                <div class="my-4 flex justify-center">
                  <img src={car.image} alt={car.name} class="h-28 object-contain" />
                </div>
                
                <div class="flex justify-between mt-4 mb-2">
                  <div class="flex items-center text-xs text-gray-500">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="w-4 h-4 mr-1">
                      <path d="M6.75 3a.75.75 0 00-.75.75v1.5c0 .414.336.75.75.75h1.5a.75.75 0 00.75-.75v-1.5a.75.75 0 00-.75-.75h-1.5zM11.75 3a.75.75 0 00-.75.75v1.5c0 .414.336.75.75.75h1.5a.75.75 0 00.75-.75v-1.5a.75.75 0 00-.75-.75h-1.5zM6.75 8a.75.75 0 00-.75.75v1.5c0 .414.336.75.75.75h1.5a.75.75 0 00.75-.75v-1.5a.75.75 0 00-.75-.75h-1.5zM11.75 8a.75.75 0 00-.75.75v1.5c0 .414.336.75.75.75h1.5a.75.75 0 00.75-.75v-1.5a.75.75 0 00-.75-.75h-1.5zM6.75 13a.75.75 0 00-.75.75v1.5c0 .414.336.75.75.75h1.5a.75.75 0 00.75-.75v-1.5a.75.75 0 00-.75-.75h-1.5zM11.75 13a.75.75 0 00-.75.75v1.5c0 .414.336.75.75.75h1.5a.75.75 0 00.75-.75v-1.5a.75.75 0 00-.75-.75h-1.5z" />
                    </svg>
                    {car.manual ? 'Manual' : 'Auto'}
                  </div>
                  
                  <div class="flex items-center text-xs text-gray-500">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="w-4 h-4 mr-1">
                      <path d="M10 9a3 3 0 100-6 3 3 0 000 6zM6 8a2 2 0 11-4 0 2 2 0 014 0zM1.49 15.326a.78.78 0 01-.358-.442 3 3 0 014.308-3.516 6.484 6.484 0 00-1.905 3.959c-.023.222-.014.442.025.654a4.97 4.97 0 01-2.07-.655zM16.44 15.98a4.97 4.97 0 002.07-.654.78.78 0 00.357-.442 3 3 0 00-4.308-3.517 6.484 6.484 0 011.907 3.96 2.32 2.32 0 01-.026.654zM18 8a2 2 0 11-4 0 2 2 0 014 0zM5.304 16.19a.844.844 0 01-.277-.71 5 5 0 019.947 0 .843.843 0 01-.277.71A6.975 6.975 0 0110 18a6.974 6.974 0 01-4.696-1.81z" />
                    </svg>
                    {car.people} People
                  </div>
                </div>
                
                <div class="flex justify-between items-center mt-4">
                  <div>
                    <span class="font-semibold text-lg">${car.price.toFixed(2)}</span>
                    <span class="text-xs text-gray-500">/day</span>
                    {#if car.originalPrice}
                      <div class="text-xs text-gray-500 line-through">${car.originalPrice.toFixed(2)}</div>
                    {/if}
                  </div>
                  
                  <button class="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-lg text-sm">
                    Rent Now
                  </button>
                </div>
              </div>
            {/each}
          </div>
        </div>
      </div>
      
      <!-- Mobile view -->
      <div class="{isMobile ? 'block' : 'hidden'} space-y-4">
        {#each cars as car}
          <div class="bg-white rounded-lg p-4 shadow-sm">
            <div class="flex justify-between items-start">
              <div>
                <h3 class="font-semibold">{car.name}</h3>
                <p class="text-xs text-gray-500">{car.type}</p>
              </div>
              <button 
                on:click={() => toggleFavorite(car.id)}
                class="w-6 h-6 flex items-center justify-center"
              >
                {#if car.favorite}
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 text-red-500">
                    <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
                  </svg>
                {:else}
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 text-gray-400">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                  </svg>
                {/if}
              </button>
            </div>
            
            <div class="flex mt-3">
              <img src={car.image} alt={car.name} class="h-12 w-28 object-contain" />
              
              <div class="ml-4 flex-1">
                <div class="flex justify-between mb-1">
                  <div class="flex items-center text-xs text-gray-500">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="w-4 h-4 mr-1">
                      <path d="M6.75 3a.75.75 0 00-.75.75v1.5c0 .414.336.75.75.75h1.5a.75.75 0 00.75-.75v-1.5a.75.75 0 00-.75-.75h-1.5zM11.75 3a.75.75 0 00-.75.75v1.5c0 .414.336.75.75.75h1.5a.75.75 0 00.75-.75v-1.5a.75.75 0 00-.75-.75h-1.5zM6.75 8a.75.75 0 00-.75.75v1.5c0 .414.336.75.75.75h1.5a.75.75 0 00.75-.75v-1.5a.75.75 0 00-.75-.75h-1.5zM11.75 8a.75.75 0 00-.75.75v1.5c0 .414.336.75.75.75h1.5a.75.75 0 00.75-.75v-1.5a.75.75 0 00-.75-.75h-1.5zM6.75 13a.75.75 0 00-.75.75v1.5c0 .414.336.75.75.75h1.5a.75.75 0 00.75-.75v-1.5a.75.75 0 00-.75-.75h-1.5zM11.75 13a.75.75 0 00-.75.75v1.5c0 .414.336.75.75.75h1.5a.75.75 0 00.75-.75v-1.5a.75.75 0 00-.75-.75h-1.5z" />
                    </svg>
                    {car.manual ? 'Manual' : 'Auto'}
                  </div>
                  
                  <div class="flex items-center text-xs text-gray-500">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="w-4 h-4 mr-1">
                      <path d="M10 9a3 3 0 100-6 3 3 0 000 6zM6 8a2 2 0 11-4 0 2 2 0 014 0zM1.49 15.326a.78.78 0 01-.358-.442 3 3 0 014.308-3.516 6.484 6.484 0 00-1.905 3.959c-.023.222-.014.442.025.654a4.97 4.97 0 01-2.07-.655zM16.44 15.98a4.97 4.97 0 002.07-.654.78.78 0 00.357-.442 3 3 0 00-4.308-3.517 6.484 6.484 0 011.907 3.96 2.32 2.32 0 01-.026.654zM18 8a2 2 0 11-4 0 2 2 0 014 0zM5.304 16.19a.844.844 0 01-.277-.71 5 5 0 019.947 0 .843.843 0 01-.277.71A6.975 6.975 0 0110 18a6.974 6.974 0 01-4.696-1.81z" />
                    </svg>
                    {car.people} People
                  </div>
                </div>
                
                <div class="flex justify-between items-center">
                  <div>
                    <span class="font-semibold">${car.price.toFixed(2)}</span>
                    <span class="text-xs text-gray-500">/day</span>
                  </div>
                  
                  <button class="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-lg text-sm">
                    Rent Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        {/each}
        
        <div class="pt-4 pb-8 flex justify-center">
          <button class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg text-sm">
            Show more car
          </button>
        </div>
        
        <div class="text-right text-xs text-gray-500 mt-2">
          120 Car
        </div>
      </div>
    </div>
  </div>