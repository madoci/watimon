<script lang="ts">
    import Portal from 'svelte-portal';
    import { CARD_SIZE_RATIO } from '#lib/card-image.ts';
    import { getCards } from '#lib/database/cards.ts';
    import type { CardInfo } from '#lib/database/types.ts';
    import MiniCard from '#lib/MiniCard.svelte';
    import OpenPackButton from '#lib/OpenPackButton.svelte';
    import PageLayout from '#lib/PageLayout.svelte';
    import { getCollection } from '#lib/storage-data.ts';
    import SwipeableCard from '#lib/SwipeableCard.svelte';

    const MINI_CARD_STYLE =
        'aspect-(--card-size-ratio) flex items-center justify-center w-[96px] sm:w-[128px] rounded-[5px] sm:rounded-[7px]';

    const cards = getCards();
    const collection = getCollection();

    let selectedCard = $state<CardInfo | null>(null);
    let swipeDirection = $state<number>(0);

    function handleSwipe(direction: -1 | 1) {
        if (!selectedCard) {
            return;
        }

        const selectedId = selectedCard.id;
        const selectedIndex = cards.findIndex((c) => c?.id === selectedId);
        for (let i = 1; i <= cards.length; i++) {
            const card = cards[(-direction * i + selectedIndex + cards.length) % cards.length];
            if (card && collection[card.id]) {
                swipeDirection = direction;
                selectedCard = card;
                break;
            }
        }
    }

    function handleClose(e: Event) {
        e.stopPropagation();
        swipeDirection = 0;
        selectedCard = null;
    }

    function slideCard(node: HTMLElement, params: { direction: number }) {
        return {
            duration: params.direction ? 400 : 0,
            css: (t: number) =>
                params.direction
                    ? `position: absolute; transform: translateX(${params.direction * (1 - t) * 200}%);`
                    : '',
        };
    }
</script>

<PageLayout containerClass="flex flex-col items-center gap-4">
    <div class="relative flex h-8 w-1/8 min-w-32">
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
                        <button
                            class="{MINI_CARD_STYLE} cursor-pointer shadow-md/15"
                            onclick={() => (selectedCard = card)}
                        >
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
    </div>
    {#if selectedCard}
        <Portal target="body">
            <!-- svelte-ignore a11y_no_static_element_interactions -->
            <!-- svelte-ignore a11y_click_events_have_key_events -->
            <div class="absolute top-0 left-0 h-full w-full bg-black/35" onclick={handleClose}>
                <button
                    title="Close"
                    class="absolute top-6 right-6 cursor-pointer opacity-50 hover:opacity-70 focus:opacity-70"
                    onclick={handleClose}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 48 48"
                        height="50px"
                        width="50px"
                        fill="rgba(255,255,255,1)"
                    >
                        <path
                            d="M12.55,37.05l-1.6-1.6L22.4,24L10.95,12.55l1.6-1.6L24,22.4L35.45,10.95l1.6,1.6L25.6,24L37.05,35.45l-1.6,1.6L24,25.6L12.55,37.05Z"
                        />
                    </svg>
                </button>
                <div
                    class="relative m-auto flex h-full w-[279px] items-center justify-center sm:w-[372px]"
                    onclick={(e) => e.stopPropagation()}
                >
                    {#key selectedCard.id}
                        <div
                            in:slideCard={{ direction: -swipeDirection }}
                            out:slideCard={{ direction: swipeDirection }}
                            class="absolute w-full"
                        >
                            <SwipeableCard
                                class="w-full drop-shadow-xl/25"
                                card={selectedCard}
                                swipeOnClick={false}
                                noSwipedAnimation={true}
                                onswipe={handleSwipe}
                                onclick={handleClose}
                            />
                        </div>
                    {/key}
                </div>
            </div>
        </Portal>
    {/if}
</PageLayout>
