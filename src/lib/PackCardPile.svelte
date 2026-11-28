<script lang="ts">
    import { onMount, type ComponentProps } from 'svelte';
    import CardPile from './CardPile.svelte';
    import { RARITY, type CardInfo } from './database/types';
    import { slideCardUp } from './animations/pack-animations';
    import Glitters from './Glitters.svelte';

    // Set this to true to always lazy load card front images.
    // If false, the card front images are all loaded once the slide in transition
    // is finished.
    const LAZY_LOAD_CARD_FRONT = false;

    interface PackCardPileProps {
        cards: ComponentProps<typeof CardPile>['cards'];
        onemptied?: () => void;
    }

    let { cards, onemptied }: PackCardPileProps = $props();

    let currentCard = $state<CardInfo | undefined | 'init'>('init');
    let isTransitionEnded = $state(false);
    let isGlitterReady = $state(false);

    let selectedCard = $derived(currentCard === 'init' ? cards[0] : currentCard);

    function handleSwipe(card: CardInfo | undefined) {
        currentCard = card;
        if (!card) {
            // Wait for last card animation to finish before calling onemptied
            setTimeout(() => {
                onemptied?.();
            }, 500);
        }
    }

    onMount(() => {
        // The transition duration depends on card numbers. See the calculation done
        // in pack-animation.ts.
        const transitionDuration = 600 + Math.min((cards.length - 1) * 150, 500);

        const transitionTimeoutId = setTimeout(() => {
            isTransitionEnded = true;
        }, transitionDuration);

        // Wait for the cards transition to finish before showing glitters.
        // The glitters are delayed to take into account card rotation, which doesn't
        // happen on slide. So we substract that delay to the transition duration.
        const glitterTimeoutId = setTimeout(() => {
            isGlitterReady = true;
        }, transitionDuration - 250);

        return () => {
            clearTimeout(transitionTimeoutId);
            clearTimeout(glitterTimeoutId);
        };
    });
</script>

<div class="h-full w-full">
    <CardPile
        {cards}
        currentCard={selectedCard}
        lazyLoadCardFront={LAZY_LOAD_CARD_FRONT || !isTransitionEnded}
        cardInTransition={slideCardUp}
        onswipe={handleSwipe}
    />

    {#if isGlitterReady && selectedCard && selectedCard?.rarity !== RARITY.common}
        {#key selectedCard.id}
            <div class="pointer-events-none absolute top-1/2 h-0 w-full -translate-y-1/2 pb-[120%]">
                <Glitters />
            </div>
        {/key}
    {/if}
</div>
