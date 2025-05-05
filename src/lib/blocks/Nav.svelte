<!-- src/routes/+page.svelte -->
<script>
	import { Bell } from '@lucide/svelte';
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
    <nav class="bg-white py-4 lg:px-[10rem] px-3 md:px-6 shadow-sm flex items-center justify-between">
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
          <Bell />
        </button>
      </div>
    </nav>
    
   
 