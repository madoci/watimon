<script lang="ts">
    import { CARD_SIZE_RATIO } from '#lib/card-image.ts';
    import { getCards } from '#lib/database/cards.ts';
    import MiniCard from '#lib/MiniCard.svelte';
    import OpenPackButton from '#lib/OpenPackButton.svelte';
    import PageLayout from '#lib/PageLayout.svelte';
    import { getCollection } from '#lib/storage-data.ts';

    const MINI_CARD_STYLE =
        'aspect-(--card-size-ratio) flex items-center justify-center w-[96px] sm:w-[128px] rounded-[5px] sm:rounded-[7px]';

    const cards = getCards();
    const collection = getCollection();
</script>

<PageLayout containerClass="flex flex-col items-center gap-4">
    <div class="relative flex h-8 w-1/8">
        <OpenPackButton small />
    </div>
    <div
        class="grid w-full grid-cols-3 gap-y-4 overflow-x-hidden p-6 sm:grid-cols-4 md:grid-cols-5"
    >
        {#each cards as card}
            {#if card}
                <div
                    class="flex w-full items-center justify-center"
                    style:--card-size-ratio={CARD_SIZE_RATIO}
                >
                    {#if collection[card.id]}
                        <button class="{MINI_CARD_STYLE} cursor-pointer shadow-md/15">
                            <MiniCard {card} />
                        </button>
                    {:else}
                        <div
                            class="{MINI_CARD_STYLE} border border-white/30 bg-white/20 text-4xl font-thin text-white/40 shadow-md/5"
                        >
                            ?
                        </div>
                    {/if}
                </div>
            {/if}
        {/each}
        {#each cards as card}
            {#if card}
                <div class="flex w-full items-center justify-center">
                    <div class="h-32 w-24 rounded-lg bg-black/15">{card.id}</div>
                </div>
            {/if}
        {/each}
    </div>
</PageLayout>
