<script lang="ts">
    import './layout.css';
    import favicon from '#lib/assets/local/favicon.svg';
    import type { LayoutProps } from './$types';
    import { onMount } from 'svelte';
    import { readDataFromStorage } from '#lib/database/storage-data.ts';
    import { initializeTimeTick } from '#lib/time-tick.svelte.ts';
    import { Toaster } from 'svelte-sonner';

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
