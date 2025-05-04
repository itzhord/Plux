<script lang="ts">
    import * as Sidebar from "$lib/components/ui/sidebar/index.js";
    import AppSidebar from "$lib/blocks/app-sidebar.svelte";
    
    let { children } = $props();
  </script>
    
  <Sidebar.Provider class="relative z-0  h-full">
    <div class="h-full bg-white">
      <AppSidebar />
    </div>
    <main class="flex-grow">
      {@render children?.()}
    </main>
  </Sidebar.Provider>