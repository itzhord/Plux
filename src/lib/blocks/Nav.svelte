<!-- src/routes/+page.svelte -->
<script>
    import { onMount } from 'svelte';
    
  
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
  
 
    <!-- Header -->
    <nav class="bg-white py-4 lg:px-[10rem] md:px-6 shadow-sm flex items-center justify-between">
      <div class="text-blue-600 font-bold text-xl md:text-2xl"><a href="/">Pait</a></div>
      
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
          <img src="/api/placeholder/32/32" alt="PaitUser profile" class="w-full h-full object-cover" />
        </div>
      </div>
    </nav>
    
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
 