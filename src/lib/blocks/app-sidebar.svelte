<script lang="ts">
  import { Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "$lib/components/ui/sidebar";
  

  // Mock data for car types with selected states
  const carTypes = [
    { type: 'Sport', count: 10, selected: true },
    { type: 'SUV', count: 12, selected: true },
    { type: 'MPV', count: 16, selected: false },
    { type: 'Sedan', count: 20, selected: false },
    { type: 'Coupe', count: 14, selected: false },
    { type: 'Hatchback', count: 14, selected: false }
  ];
  
  // Mock data for capacity with selected states
  const capacities = [
    { size: '2 Person', count: 10, selected: true },
    { size: '4 Person', count: 14, selected: false },
    { size: '6 Person', count: 12, selected: false },
    { size: '8 or More', count: 16, selected: true }
  ];

  // Range slider value - adjust to match image ($100 max)
  let priceRange = 75; // Position looks to be around 75% of the slider
  let minPrice = 0;
  const maxPrice = 100;
  $: formattedPrice = priceRange.toFixed(2);

  // Toggle selection
  function toggleSelection(item: { type?: string; count?: number; selected: any; size?: string; }) {
    item.selected = !item.selected;
  }

  // Add this function to handle price changes
  function handlePriceChange(event: Event) {
    const target = event.target as HTMLInputElement;
    priceRange = parseInt(target.value);
  }

  // Add this to track the percentage for background fill
  $: fillPercentage = ((priceRange - minPrice) / (maxPrice - minPrice)) * 100;
</script>

<style lang="postcss">
  /* Add these styles for the range input */
  input[type="range"] {
    --fill-percent: 0%;
    -webkit-appearance: none;
    appearance: none;
    height: 0.5rem;
    border-radius: 0.5rem;
    background: linear-gradient(
      to right,
      theme(colors.blue.600) 0%,
      theme(colors.blue.600) var(--fill-percent),
      theme(colors.gray.200) var(--fill-percent),
      theme(colors.gray.200) 100%
    );
  }

  input[type="range"]::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 1rem;
    height: 1rem;
    background-color: white;
    border: 2px solid theme(colors.blue.600);
    border-radius: 50%;
    cursor: pointer;
    transition: all 0.15s ease-in-out;
  }

  input[type="range"]::-webkit-slider-thumb:hover {
    background-color: theme(colors.blue.600);
  }

  input[type="range"]::-moz-range-thumb {
    width: 1rem;
    height: 1rem;
    background-color: white;
    border: 2px solid theme(colors.blue.600);
    border-radius: 50%;
    cursor: pointer;
    transition: all 0.15s ease-in-out;
  }

  input[type="range"]::-moz-range-thumb:hover {
    background-color: theme(colors.blue.600);
  }
</style>

<Sidebar>
  <SidebarHeader>
    <div class="flex items-center gap-2 p-4 mt-[4rem]">
    </div>
  </SidebarHeader>
  <SidebarContent class="px-4">
    <!-- Type Filter -->
    <div class="mb-8 ml-3">
      <h2 class="text-xs font-medium uppercase text-gray-400 mb-4">TYPE</h2>
      <div class="space-y-3">
        {#each carTypes as item}
          <div class="flex space-x-2 items-center">
            <label class="flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                class="form-checkbox h-4 w-4 rounded text-blue-600 border-gray-300"
                checked={item.selected}
                on:change={() => toggleSelection(item)}
              >
              <span class="ml-2 text-sm text-gray-600 font-medium">{item.type}</span>
            </label>
            <span class="text-gray-400 text-sm">({item.count})</span>
          </div>
        {/each}
      </div>
    </div>

    <!-- Capacity Filter -->
    <div class="mb-8 ml-3">
      <h2 class="text-xs font-medium uppercase text-gray-400 mb-4">CAPACITY</h2>
      <div class="space-y-3 ml-">
        {#each capacities as item}
          <div class="flex space-x-2 items-center">
            <label class="flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                class="form-checkbox h-4 w-4 rounded text-blue-600 border-gray-300"
                checked={item.selected}
                on:change={() => toggleSelection(item)}
              >
              <span class="ml-2 text-sm text-gray-600 font-medium">{item.size}</span>
            </label>
            <span class="text-gray-400 text-sm">({item.count})</span>
          </div>
        {/each}
      </div>
    </div>

    <!-- Price Range Filter -->
    <div class="mb-8 p-4">
      <h2 class="text-xs font-medium uppercase text-gray-400 mb-4">PRICE</h2>
      <div class="space-y-4">
        <input 
          type="range" 
          min={minPrice} 
          max={maxPrice} 
          bind:value={priceRange}
          on:input={handlePriceChange}
          style="--fill-percent: {fillPercentage}%"
          class="w-full"
        >
        <div class="flex justify-between items-center mt-2">
          
          <span class="text-sm text-blue-600 font-semibold">
           Price ${formattedPrice}
          </span>
          
        </div>
      </div>
    </div>
  </SidebarContent>
</Sidebar>