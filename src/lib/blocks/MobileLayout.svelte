// src/lib/layout/MobileLayout.svelte
<script>
  import { slide } from 'svelte/transition';
  
  export let carModel;
  export let subtotal;
  export let tax;
  export let totalPrice;
  export let reviewCount;
  export let rating;
  
  let showSummary = false;
</script>

<div class="mb-6">
  <button 
    class="w-full bg-gray-100 rounded-md p-3 flex justify-between items-center"
    on:click={() => showSummary = !showSummary}
  >
    <span class="font-medium">Rental Summary</span>
    <svg 
      class="h-5 w-5 transform transition-transform {showSummary ? 'rotate-180' : ''}"
      fill="none" 
      viewBox="0 0 24 24" 
      stroke="currentColor"
    >
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
    </svg>
  </button>
  
  {#if showSummary}
    <div transition:slide={{ duration: 300 }} class="bg-white p-4 rounded-b-md border border-gray-200 border-t-0">
      <div class="flex items-center mb-4">
        <div class="bg-blue-100 rounded-lg p-2 w-16 h-12 flex items-center justify-center">
          <img src="/car-image.svg" alt="Car" class="h-8 max-w-full" />
        </div>
        <div class="ml-3">
          <h3 class="text-base font-medium text-gray-900">{carModel}</h3>
          <div class="flex items-center">
            {#each Array(5) as _, i}
              <svg class="h-3 w-3 {i < rating ? 'text-yellow-400' : 'text-gray-300'}" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
            {/each}
            <span class="text-xs text-gray-500 ml-1">{reviewCount} Reviewer</span>
          </div>
        </div>
      </div>
      
      <div class="border-t border-gray-200 pt-3">
        <div class="flex justify-between py-1 text-sm">
          <span class="text-gray-500">Subtotal</span>
          <span class="font-medium">${subtotal.toFixed(2)}</span>
        </div>
        
        <div class="flex justify-between py-1 text-sm">
          <span class="text-gray-500">Tax</span>
          <span class="font-medium">${tax.toFixed(2)}</span>
        </div>
        
        <div class="flex justify-between py-1 items-center text-sm">
          <span class="text-gray-500">Apply promo code</span>
          <button class="text-blue-600 text-xs font-medium">Apply now</button>
        </div>
      </div>
      
      <div class="border-t border-gray-200 pt-3 mt-2">
        <div class="flex flex-col">
          <div class="flex justify-between">
            <span class="text-base font-medium">Total Rental Price</span>
            <span class="text-xl font-bold">${totalPrice.toFixed(2)}</span>
          </div>
          <span class="text-xs text-gray-500">Overall price and includes rental discount</span>
        </div>
      </div>
    </div>
  {/if}
</div>

