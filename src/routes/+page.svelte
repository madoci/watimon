<script lang="ts">
    import OpenPackButton from '#lib/OpenPackButton.svelte';
    import Pack from '#lib/Pack.svelte';
    import PageLayout from '#lib/PageLayout.svelte';
    import { cubicIn, cubicInOut } from 'svelte/easing';
    import { scale } from 'svelte/transition';

    let packShown = $state(false);
</script>

<div class="h-full w-full overflow-hidden">
    <PageLayout containerClass="h-full flex flex-col items-center">
        <div class="relative flex h-full w-full max-w-md justify-center">
            {#if !packShown}
                <div
                    in:scale={{ easing: cubicIn, start: 0, opacity: 0 }}
                    out:scale={{ easing: cubicInOut, start: 0, opacity: 0 }}
                    class="absolute top-1/2 left-1/2 w-75/100 -translate-1/2"
                >
                    <OpenPackButton
                        renderOpenable={() => 'Ouvrir un booster'}
                        renderReopenable={() => "Reprendre l'ouverture"}
                        renderUnopenable={(duration) => `Nouveau booster dans ${duration}`}
                        onclick={() => (packShown = !packShown)}
                    />
                </div>
            {:else}
                <div out:scale={{ start: 0, opacity: 0 }}>
                    <Pack onemptied={() => (packShown = false)} />
                </div>
            {/if}
        </div>
    </PageLayout>
</div>
