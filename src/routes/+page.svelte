<!-- src/routes/+page.svelte -->
<script>
    import { onMount } from 'svelte';
    
    // cars for landing page
    import Car1 from '$lib/assets/car1.svg';
    import Car2 from '$lib/assets/car2.svg';
    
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
  
  <main class="bg-gray-50 min-h-screen">
    <!-- Header -->
    <header class="bg-white py-4 px-4 md:px-6 shadow-sm flex items-center justify-between">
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
    
    <!-- Mobile Search Bar -->
    <div class="md:hidden p-4">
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
    
    <!-- Content -->
    <div class="container mx-auto p-4">
      <!-- Car Cards -->
      {#if screenWidth >= 768}
        <!-- Desktop/Tablet View: Two cards side by side -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <!-- Card 1 -->
          <div class="bg-blue-500 text-white p-4 rounded-lg">
            <div class="flex">
              <div class="w-1/2">
                <h2 class="text-xl font-bold mb-2">The Best Platform for Car Rental</h2>
                <p class="text-sm mb-4">Ease of doing a car rental safely and reliably. Of course at a low price.</p>
                <button class="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium">Rental Car</button>
              </div>
              <div class="w-1/2 flex items-center justify-center">
                <img src={Car1} alt="White sports car" class="max-w-full" />
              </div>
            </div>
          </div>
          
          <!-- Card 2 -->
          <div class="bg-blue-500 text-white p-4 rounded-lg">
            <div class="flex">
              <div class="w-1/2">
                <h2 class="text-xl font-bold mb-2">Easy way to rent a car at a low price</h2>
                <p class="text-sm mb-4">Providing cheap car rental services and safe and comfortable facilities.</p>
                <button class="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium">Rental Car</button>
              </div>
              <div class="w-1/2 flex items-center justify-center">
                <img src={Car2} alt="Silver sports car" class="max-w-full" />
              </div>
            </div>
          </div>
        </div>
      {:else}
        <!-- Mobile View: Single card -->
        <div class="bg-blue-500 text-white p-4 rounded-lg mb-4">
          <div class="flex">
            <div class="w-1/2">
              <h2 class="text-lg font-bold mb-2">The Best Platform for Car Rental</h2>
              <p class="text-xs mb-4">Ease of doing a car rental safely and reliably. Of course at a low price.</p>
              <button class="bg-blue-600 text-white px-3 py-1 rounded-lg text-xs font-medium">Rental Car</button>
            </div>
            <div class="w-1/2 flex items-center justify-center">
              <img src="/api/placeholder/100/80" alt="White sports car" class="max-w-full" />
            </div>
          </div>
        </div>
      {/if}
      
      <!-- Booking Form -->
      <div class={screenWidth >= 768 ? "grid grid-cols-2 gap-4" : "space-y-4"}>
        <!-- Pick-up Form -->
        <div class="bg-white p-4 rounded-lg shadow-sm">
          <div class="flex items-center mb-4">
            <div class="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center">
              <div class="w-2 h-2 bg-white rounded-full"></div>
            </div>
            <span class="ml-2 text-sm font-medium">Pick - Up</span>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-2">
            <div class="mb-2">
              <label class="block text-xs text-gray-500 mb-1">Locations</label>
              <select class="w-full border border-gray-200 rounded p-2 text-sm">
                <option>Select your city</option>
              </select>
            </div>
            
            <div class="mb-2">
              <label class="block text-xs text-gray-500 mb-1">Date</label>
              <select class="w-full border border-gray-200 rounded p-2 text-sm">
                <option>Select your date</option>
              </select>
            </div>
            
            <div class="mb-2">
              <label class="block text-xs text-gray-500 mb-1">Time</label>
              <select class="w-full border border-gray-200 rounded p-2 text-sm">
                <option>Select your time</option>
              </select>
            </div>
          </div>
        </div>
        
        <!-- Drop-off Form -->
        <div class="bg-white p-4 rounded-lg shadow-sm">
          <div class="flex items-center mb-4">
            <div class="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center">
              <div class="w-2 h-2 bg-white rounded-full"></div>
            </div>
            <span class="ml-2 text-sm font-medium">Drop - Off</span>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-2">
            <div class="mb-2">
              <label class="block text-xs text-gray-500 mb-1">Locations</label>
              <select class="w-full border border-gray-200 rounded p-2 text-sm">
                <option>Select your city</option>
              </select>
            </div>
            
            <div class="mb-2">
              <label class="block text-xs text-gray-500 mb-1">Date</label>
              <select class="w-full border border-gray-200 rounded p-2 text-sm">
                <option>Select your date</option>
              </select>
            </div>
            
            <div class="mb-2">
              <label class="block text-xs text-gray-500 mb-1">Time</label>
              <select class="w-full border border-gray-200 rounded p-2 text-sm">
                <option>Select your time</option>
              </select>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Search Button -->
      {#if screenWidth >= 768}
        <div class="flex justify-end mt-4">
          <button class="bg-blue-600 text-white p-2 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      {/if}
    </div>
  </main>