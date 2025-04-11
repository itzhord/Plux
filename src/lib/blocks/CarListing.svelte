<script lang="ts">
    // Popular cars
    import PC1 from '$lib/assets/pc1.svg'
    import PC2 from '$lib/assets/pc2.svg'
    import PC3 from '$lib/assets/pc3.svg'
    import PC4 from '$lib/assets/pc4.svg'

    // Recommended cars
    import RC1 from '$lib/assets/rc1.svg'
    import RC2 from '$lib/assets/rc2.svg'
    import RC3 from '$lib/assets/rc3.svg'
    import RC4 from '$lib/assets/rc4.svg'
    import RC5 from '$lib/assets/rc5.svg'
    import RC6 from '$lib/assets/rc6.svg'
    import RC7 from '$lib/assets/rc7.svg'
    import RC8 from '$lib/assets/rc8.svg'
	import { Fuel, ShipWheel, Users } from '@lucide/svelte';
	
   


    // Define car interface
    interface Car {
      id: number;
      name: string;
      type: string;
      image: string;
      price: number;
      originalPrice: number;
      favorited: boolean;
    }
  
    // Sample car data
    const popularCars: Car[] = [
      {
        id: 1,
        name: "Koenigsegg",
        type: "SPORT",
        image: PC1,
        price: 99,
        originalPrice: 109,
        favorited: true
      },
      {
        id: 2,
        name: "Nissan GT-R",
        type: "SPORT",
        image: PC2,
        price: 80,
        originalPrice: 100,
        favorited: false
      },
      {
        id: 3,
        name: "Rolls-Royce",
        type: "SEDAN",
        image: PC3,
        price: 96,
        originalPrice: 115,
        favorited: true
      },
      {
        id: 4,
        name: "Nissan GT-R",
        type: "SPORT",
        image: PC4,
        price: 80,
        originalPrice: 100,
        favorited: false
      }
    ];
  
    const recommendedCars: Car[] = [
      {
        id: 5,
        name: "All-New Rush",
        type: "SUV",
        image: RC1,
        price: 72,
        originalPrice: 80,
        favorited: false
      },
      {
        id: 6,
        name: "CR-V",
        type: "SUV",
        image: RC2,
        price: 80,
        originalPrice: 100,
        favorited: true
      },
      {
        id: 7,
        name: "All-New Terios",
        type: "SUV",
        image: RC3,
        price: 74,
        originalPrice: 90,
        favorited: false
      },
      {
        id: 8,
        name: "CR-V",
        type: "SUV",
        image: RC4,
        price: 80,
        originalPrice: 100,
        favorited: true
      }
    ];
  
    const mgCars: Car[] = [
      {
        id: 9,
        name: "MG ZX Exclusive",
        type: "HATCHBACK",
        image: RC5,
        price: 76,
        originalPrice: 95,
        favorited: true
      },
      {
        id: 10,
        name: "New MG ZS",
        type: "SUV",
        image: RC6,
        price: 80,
        originalPrice: 100,
        favorited: false
      },
      {
        id: 11,
        name: "MG ZX Excite",
        type: "HATCHBACK",
        image: RC7,
        price: 74,
        originalPrice: 90,
        favorited: true
      },
      {
        id: 12,
        name: "New MG ZS",
        type: "SUV",
        image: RC8,
        price: 80,
        originalPrice: 100,
        favorited: false
      }
    ];
  
    // Function to toggle favorite status with proper type definitions
    const toggleFavorite = (carId: number, carList: Car[]): Car[] => {
      return carList.map((car: Car) => 
        car.id === carId ? {...car, favorited: !car.favorited} : car
      );
    };
  </script>
  
  <div class="px-4 py-6 lg:px-8 lg:max-w-[80vw] m mx-auto">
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
              <button class="text-red-500 hover:text-red-600 focus:outline-none" aria-label="Add to favorites">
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
              <img src={car.image} alt={car.name} class="h-28 w-full object-contain mx-auto" />
            </div>
            
            <div class="mt-2">
              <h3 class="text-base font-medium">{car.name}</h3>
              <p class="text-xs text-gray-500">{car.type}</p>
            </div>
            
            <div class="mt-4 flex flex-wrap gap-5">
              <div class="flex items-center text-xs">
                <Fuel class='size-4 text-gray-600' />
                <span class="ml-1 text-gray-600">40L</span>
              </div>
              
              <div class="flex items-center text-xs">
                <ShipWheel class='size-4 text-gray-600' />
                <span class="ml-1 text-gray-600">Manual</span>
              </div>
              
              <div class="flex items-center text-xs">
                <Users class='size-4 text-gray-600'/>
                <span class="ml-1 text-gray-600">2 People</span>
              </div>
            </div>
            
            <div class="mt-4 flex justify-between items-center">
              <div>
                <span class="font-medium text-blue-600">${car.price}.00</span>
                <span class="text-xs text-gray-400 line-through">/${car.originalPrice}</span>
                <span class="text-xs text-gray-500">/day</span>
              </div>
              
              <button class="bg-blue-500 hover:bg-blue-600 text-white text-xs py-2 px-3 rounded-md">
                Rent Now
              </button>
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
              <button class="text-red-500 hover:text-red-600 focus:outline-none" aria-label="Add to favorites">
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
              <img src={car.image} alt={car.name} class="h-28 w-full object-contain mx-auto" />
            </div>
            
            <div class="mt-2">
              <h3 class="text-base font-medium">{car.name}</h3>
              <p class="text-xs text-gray-500">{car.type}</p>
            </div>
            
            <div class="mt-4 flex flex-wrap gap-2">
              <div class="flex items-center text-xs">
                <Fuel class='size-4 text-gray-600' />
                <span class="ml-1 text-gray-600">50L</span>
              </div>
              
              <div class="flex items-center text-xs">
                <ShipWheel class='size-4 text-gray-600' />
                <span class="ml-1 text-gray-600">Manual</span>
              </div>
              
              <div class="flex items-center text-xs">
               <Users class='size-4 text-gray-600'/>
                <span class="ml-1">2 People</span>
              </div>
            </div>
            
            <div class="mt-4 flex justify-between items-center">
              <div>
                <span class="font-medium text-blue-600">${car.price}.00</span>
                <span class="text-xs text-gray-400 line-through">/${car.originalPrice}</span>
                <span class="text-xs text-gray-500">/day</span>
              </div>
              
              <button class="bg-blue-500 hover:bg-blue-600 text-white text-xs py-2 px-3 rounded-md">
                Rent Now
              </button>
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
              <button class="text-red-500 hover:text-red-600 focus:outline-none" aria-label="Add to favorites">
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
              <img src={car.image} alt={car.name} class="h-28 w-full object-contain mx-auto" />
            </div>
            
            <div class="mt-2">
              <h3 class="text-base font-medium">{car.name}</h3>
              <p class="text-xs text-gray-500">{car.type}</p>
            </div>
            
            <div class="mt-4 flex flex-wrap gap-2">
              <div class="flex items-center text-xs">
                <Fuel class='size-4 text-gray-600' />
                <span class="ml-1 text-gray-600">80L</span>
              </div>
              
              <div class="flex items-center text-xs">
                <ShipWheel class='size-4 text-gray-600' />
                <span class="ml-1 text-gray-600">Manual</span>
              </div>
              
              <div class="flex items-center text-xs">
                <Users class='size-4 text-gray-600'/>
                <span class="ml-1 text-gray-600">2 People</span>
              </div>
            </div>
            
            <div class="mt-4 flex justify-between items-center">
              <div>
                <span class="font-medium text-blue-600">${car.price}.00</span>
                <span class="text-xs text-gray-400 line-through">/${car.originalPrice}</span>
                <span class="text-xs text-gray-500">/day</span>
              </div>
              
              <button class="bg-blue-500 hover:bg-blue-600 text-white text-xs py-2 px-3 rounded-md">
                Rent Now
              </button>
            </div>
          </div>
        {/each}
      </div>
    </div>
    
    <!-- Show More Button -->
    <div class="flex flex-col items-center justify-center mt-6 gap-2">
      <button class="bg-blue-500 hover:bg-blue-600 w-30 text-white py-2 px-6 rounded-md text-sm">
        Show more car
      </button>
      
      <div class="text-xs text-gray-400 ml-2 ">120 Car</div>
    </div>
  </div>