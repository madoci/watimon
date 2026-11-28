<script lang="ts">
    import type { TransitionConfig } from 'svelte/transition';
    import type { CardInfo } from './database/types';
    import SwipeableCard from './SwipeableCard.svelte';

    export interface CardTransitionParameters {
        card: CardInfo;
        index: number;
        count: number;
    }

    interface CardPileProps {
        cards: CardInfo[];
        currentCard: CardInfo | undefined;
        lazyLoadCardFront?: boolean;
        cardInTransition?: (
            node: HTMLElement,
            params: CardTransitionParameters,
        ) => TransitionConfig;
        onswipe?: (nextCard: CardInfo | undefined) => void;
    }

    let { cards, currentCard, lazyLoadCardFront, cardInTransition, onswipe }: CardPileProps =
        $props();

    let reversedCards = $derived([...cards].reverse());
    let currentIndex = $derived.by(() => {
        const index = reversedCards.findIndex((c) => c?.id === currentCard?.id);
        return index === -1 ? index : index;
    });

    function safeCardInTransition(node: HTMLElement, params: CardTransitionParameters) {
        return cardInTransition?.(node, params) ?? {};
    }

    function easeShadowOpacity(indexDelta: number) {
        return 1 - (Math.pow(indexDelta, 2) / 20 + indexDelta / 8);
    }
</script>

<div class="relative h-full w-full select-none">
    {#each reversedCards as card, index (card?.id)}
        <div
            in:safeCardInTransition|global={{ card, index, count: reversedCards.length }}
            class="absolute top-1/2 left-0 w-full -translate-y-1/2"
        >
            <SwipeableCard
                {card}
                class="w-full"
                back={index < currentIndex}
                swiped={index > currentIndex}
                shadowOpacity={easeShadowOpacity(currentIndex - index)}
                disabled={index !== currentIndex}
                {lazyLoadCardFront}
                onswipe={() => onswipe?.(reversedCards[currentIndex - 1])}
            />
        </div>
    {/each}
</div>
