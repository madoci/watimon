<script lang="ts">
    import { onMount, type ComponentProps } from 'svelte';
    import CardPile from './CardPile.svelte';
    import { RARITY, type CardInfo } from './database/types';
    import { slideCardUp } from './animations/pack-animations';
    import Glitters from './Glitters.svelte';

    interface PackCardPileProps {
        cards: ComponentProps<typeof CardPile>['cards'];
        onemptied?: () => void;
    }

    let { cards, onemptied }: PackCardPileProps = $props();

    let currentCard = $state<CardInfo | undefined | 'init'>('init');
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
        // Wait for the cards transition to finish before showing glitters.
        const timeoutId = setTimeout(() => {
            isGlitterReady = true;
        }, 800);

        return () => {
            clearTimeout(timeoutId);
        };
    });
</script>

<div class="h-full w-full">
    <CardPile
        {cards}
        currentCard={selectedCard}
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
