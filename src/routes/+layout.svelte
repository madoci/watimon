<script lang="ts">
    import { onMount } from 'svelte';
    import { Toaster } from 'svelte-sonner';
    import './layout.css';
    import type { LayoutProps } from './$types';
    import favicon from '#lib/assets/favicon.svg';
    import { readDataFromStorage } from '#lib/database/storage-data.ts';
    import { initializeTimeTick } from '#lib/time-tick.svelte.ts';

    let { children }: LayoutProps = $props();

    onMount(() => {
        // Intialize time tick shared state
        const cleanupTimeTick = initializeTimeTick();

        // Update saved data when storage changes
        window.addEventListener('storage', readDataFromStorage);

        return () => {
            cleanupTimeTick();
            window.removeEventListener('storage', readDataFromStorage);
        };
    });
</script>

<svelte:head>
    <link rel="icon" href={favicon} />
</svelte:head>

<div class="relative h-full w-full overflow-y-auto">
    {@render children()}
</div>
<Toaster richColors={true} />
