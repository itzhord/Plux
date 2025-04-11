<script>
    import { onMount } from 'svelte';
    
    let isMobile = false;
    
    // Function to check if screen is mobile size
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
  </script>
  
  <footer class=" border-gray-200 py-8 mt-12 bg-white">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {#if isMobile}
        <!-- Mobile Footer Layout -->
        <div class="flex flex-col space-y-8">
          <div class="flex flex-col">
            <h2 class="text-blue-600 font-bold text-xl mb-2">PIAT</h2>
            <p class="text-sm text-gray-500">Our vision is to provide convenience and help increase your sales business.</p>
          </div>
          
          <div class="grid grid-cols-2 gap-8">
            <div>
              <h3 class="font-semibold mb-4">About</h3>
              <ul class="space-y-3">
                <li><a href="#" class="text-gray-500 hover:text-blue-600">How it works</a></li>
                <li><a href="#" class="text-gray-500 hover:text-blue-600">Featured</a></li>
                <li><a href="#" class="text-gray-500 hover:text-blue-600">Partnership</a></li>
                <li><a href="#" class="text-gray-500 hover:text-blue-600">Business Relation</a></li>
              </ul>
            </div>
            
            <div>
              <h3 class="font-semibold mb-4">Socials</h3>
              <ul class="space-y-3">
                <li><a href="#" class="text-gray-500 hover:text-blue-600">Discord</a></li>
                <li><a href="#" class="text-gray-500 hover:text-blue-600">Instagram</a></li>
                <li><a href="#" class="text-gray-500 hover:text-blue-600">Twitter</a></li>
                <li><a href="#" class="text-gray-500 hover:text-blue-600">Facebook</a></li>
              </ul>
            </div>
          </div>
          
          <div>
            <h3 class="font-semibold mb-4">Community</h3>
            <ul class="space-y-3">
              <li><a href="#" class="text-gray-500 hover:text-blue-600">Events</a></li>
              <li><a href="#" class="text-gray-500 hover:text-blue-600">Blog</a></li>
              <li><a href="#" class="text-gray-500 hover:text-blue-600">Podcast</a></li>
              <li><a href="#" class="text-gray-500 hover:text-blue-600">Invite a friend</a></li>
            </ul>
          </div>
          
          <div class="pt-4">
            <div class="flex justify-between text-xs text-gray-500">
              <p>©2023 PIAT. All rights reserved</p>
              <div class="flex space-x-4">
                <a href="#" class="hover:text-blue-600">Privacy & Policy</a>
                <a href="#" class="hover:text-blue-600">Terms & Condition</a>
              </div>
            </div>
          </div>
        </div>
      {:else}
        <!-- Desktop Footer Layout -->
        <div class="flex flex-col space-y-8">
          <div class="flex justify-between">
            <div class="w-1/4">
              <h2 class="text-blue-600 font-bold text-xl mb-2">PIAT</h2>
              <p class="text-sm text-gray-500">Our vision is to provide convenience and help increase your sales business.</p>
            </div>
            
            <div>
              <h3 class="font-semibold mb-4">About</h3>
              <ul class="space-y-3">
                <li><a href="#" class="text-gray-500 hover:text-blue-600">How it works</a></li>
                <li><a href="#" class="text-gray-500 hover:text-blue-600">Featured</a></li>
                <li><a href="#" class="text-gray-500 hover:text-blue-600">Partnership</a></li>
                <li><a href="#" class="text-gray-500 hover:text-blue-600">Business Relation</a></li>
              </ul>
            </div>
            
            <div>
              <h3 class="font-semibold mb-4">Community</h3>
              <ul class="space-y-3">
                <li><a href="#" class="text-gray-500 hover:text-blue-600">Events</a></li>
                <li><a href="#" class="text-gray-500 hover:text-blue-600">Blog</a></li>
                <li><a href="#" class="text-gray-500 hover:text-blue-600">Podcast</a></li>
                <li><a href="#" class="text-gray-500 hover:text-blue-600">Invite a friend</a></li>
              </ul>
            </div>
            
            <div>
              <h3 class="font-semibold mb-4">Socials</h3>
              <ul class="space-y-3">
                <li><a href="#" class="text-gray-500 hover:text-blue-600">Discord</a></li>
                <li><a href="#" class="text-gray-500 hover:text-blue-600">Instagram</a></li>
                <li><a href="#" class="text-gray-500 hover:text-blue-600">Twitter</a></li>
                <li><a href="#" class="text-gray-500 hover:text-blue-600">Facebook</a></li>
              </ul>
            </div>
          </div>
          
          <div class=" border-gray-100 pt-4">
            <div class="flex justify-between text-xs text-gray-500">
              <p>©2023 PIAT. All rights reserved</p>
              <div class="flex space-x-4">
                <a href="#" class="hover:text-blue-600">Privacy & Policy</a>
                <a href="#" class="hover:text-blue-600">Terms & Condition</a>
              </div>
            </div>
          </div>
        </div>
      {/if}
    </div>
  </footer>