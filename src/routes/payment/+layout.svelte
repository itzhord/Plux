<script lang="ts">
    import type { Snippet } from 'svelte';
    import type { LayoutData } from './$types';

    import '../app.css';
    import { onMount } from 'svelte';

    import MobileLayout from '$lib/blocks/MobileLayout.svelte';
  
  let windowWidth = 0;
  let isMobile = false;
  
  onMount(() => {
    const handleResize = () => {
      windowWidth = window.innerWidth;
      isMobile = windowWidth < 768;
    };
    
    window.addEventListener('resize', handleResize);
    handleResize();
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  });

    let { data, children }: { data: LayoutData, children: Snippet } = $props();
</script>

{@render children()}