<!-- src/routes/+page.svelte -->
<script>
    import { onMount } from 'svelte';
    
    // cars for landing page
    import Car1 from '$lib/assets/car1.svg';
    import Car2 from '$lib/assets/car2.svg';
	import CarListing from '$lib/blocks/CarListing.svelte';
	import Footer from '$lib/blocks/Footer.svelte';
    
    let screenWidth = 1024; // Default to desktop view
    let searchQuery = '';
    
    onMount(() => {
      // Update screen width on resize
      const handleResize = () => {
        screenWidth = window.innerWidth;
      };
      
      window.addEventListener('resize', handleResize);
      handleResize(); // Initial check
      
      return () => {
        window.removeEventListener('resize', handleResize);
      };
    });
  </script>
  
  <main class="bg-gray-50 ">
    <!-- Header -->
    <!-- <header class="bg-white py-4 px-4 md:px-6 shadow-sm flex items-center justify-between">
      <div class="text-blue-600 font-bold text-xl md:text-2xl">Pait</div>
      
      <div class="relative flex-grow mx-4 max-w-md hidden md:block">
        <input 
          type="text" 
          bind:value={searchQuery}
          placeholder="Search something here"
          class="w-full py-2 px-4 pr-10 rounded-full border border-gray-200 focus:outline-none"
        />
        <div class="absolute right-3 top-2.5 text-gray-400">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>
      
      <div class="flex items-center gap-3">
        <button class="text-gray-500">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
        <button class="text-gray-500">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
        </button>
        <button class="text-gray-500">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </button>
        <div class="h-8 w-8 bg-gray-300 rounded-full overflow-hidden">
          <img src="/api/placeholder/32/32" alt="User profile" class="w-full h-full object-cover" />
        </div>
      </div>
    </header>
     -->
    <!-- Mobile Search Bar -->
    <!-- <div class="md:hidden p-4">
      <div class="relative">
        <input 
          type="text" 
          bind:value={searchQuery}
          placeholder="Search something here"
          class="w-full py-2 px-4 pr-10 rounded-full border border-gray-200 focus:outline-none"
        />
        <div class="absolute right-3 top-2.5 text-gray-400">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>
    </div>
     -->
    <!-- Content -->
    <div class="container mx-auto p-4 mt-5">
      <!-- Car Cards -->
      {#if screenWidth >= 768}
        <!-- Desktop/Tablet View: Two cards side by side -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <!-- Card 1 -->
          <div class="bg-blue-400 text-white lg:p-8 p-6 rounded-lg">
            <div class="flex">              
              <div class="lg:w-1/2 space-y-5">
                <h2 class="text-3xl font-bold mt-5">The Best Platform <br> for Car Rental</h2>
                <p class="text-md mb-4">Ease of doing a car rental safely and reliably. Of course at a low price.</p>
                <button class="bg-blue-600 relative z-10 text-white px-4 py-2 rounded-lg text-lg font-medium">Rental Car</button>
                <img src={Car1} alt="Silver sports car" class="lg:max-w-xl w-[20rem] lg:ml-[10rem]" />
              </div>
              <div class="w-1/2 flex items-center justify-center">
              </div>
            </div>
          </div>
          
          <!-- Card 2 -->
          <div class="bg-blue-500 text-white lg:p-8 p-6 rounded-lg relative overflow-hidden">
            

            <!-- Background pattern - circular shapes -->
          <div class="absolute inset-0 opacity-20">
            <div class="absolute rounded-full bg-blue-600 w-32 h-32 -top-6 -right-6"></div>
            <div class="absolute rounded-full bg-blue-600 w-40 h-40 bottom-4 -left-12"></div>
            <div class="absolute rounded-full bg-blue-600 w-24 h-24 top-20 right-20"></div>
          </div>
            <div class="flex">
              <div class="lg:w-1/2 space-y-5">
                <h2 class="text-3xl font-bold mt-5">Easy way to rent a car <br> at a low price</h2>
                <p class="text-md mb-4">Providing cheap car rental services  <br> and safe and comfortable facilities.</p>
                <button class="bg-[#54A6FF] relative z-10 text-white px-4 py-2 rounded-lg text-lg font-medium">Rental Car</button>
                <img src={Car2} alt="Silver sports car" class="max-w-full relative z-10 lg:ml-[10rem]" />
              </div>
              <div class="w-1/2 flex items-center mt-10 justify-center">
              </div>
            </div>
          </div>
        </div>
      {:else}
        <!-- Mobile View: Single card -->
        <div class="bg-blue-500 text-white p-4 rounded-lg mb-4">
          <div class="flex">
            <div class="">
              <h2 class="text-lg font-bold mb-2">The Best Platform for Car Rental</h2>
              <p class="text-xs mb-4">Ease of doing a car rental safely and reliably. Of course at a low price.</p>
              <button class="bg-blue-600 text-white px-3 py-1 rounded-lg text-xs font-medium">Rental Car</button>
              <img src={Car1} alt="White sports car" class="max-w-full mt-4" />
            </div>
           
          </div>
        </div>
      {/if}
      
<!-- Booking Form -->
    <div class={screenWidth >= 768 ? "grid grid-cols-2 gap-5" : "space-y-4"}>
      <!-- Pick-up Form -->
      <div class="bg-white  p-6 rounded-xl shadow-sm mx-auto">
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
      
      <!-- Swap Button (Only visible on desktop) -->
      {#if screenWidth >= 768}
        <div class="absolute left-1/2 top-[40rem] transform -translate-x-1/2 -translate-y-1/2 z-10">
          <button class="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg shadow-md">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
            </svg>
          </button>
        </div>
      {/if}
      
      <!-- Drop-off Form -->
      <div class="bg-white  p-6 rounded-xl shadow-sm mx-auto">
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

     
    </div>

    <CarListing />
  </main>
 