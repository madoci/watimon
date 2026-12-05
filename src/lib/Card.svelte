<script lang="ts">
    import { HoverTilt } from 'hover-tilt';
    import type { CardInfo } from './database/types';
    import { CARD_SIZE_RATIO, getCardBackImage, getCardFrontImage } from './images';
    import classnames from './utils/classnames';
    import CardEffect from './CardEffect.svelte';

    const CARD_BORDER_RADIUS = '[--card-border-radius:15px] sm:[--card-border-radius:20px]';
    const CARD_ROUNDED_CLASS = 'rounded-(--card-border-radius)';

    interface CardProps {
        card: CardInfo;
        class?: string;
        back?: boolean;
        shadowOpacity?: number;
        disabled?: boolean;
        lazyLoadCardFront?: boolean;
    }

    let {
        card,
        class: classProp,
        back,
        shadowOpacity,
        disabled,
        lazyLoadCardFront,
    }: CardProps = $props();

    let cardFrontImage = $derived(getCardFrontImage(card));
    let cardBackImage = $derived(getCardBackImage());

    let resolvedShadowOpacity = $derived(Math.max(Math.min(shadowOpacity ?? 1, 1), 0) * 25);
</script>

<div
    class={classnames(
        'aspect-(--card-size-ratio) perspective-distant',
        CARD_BORDER_RADIUS,
        disabled && 'pointer-events-none',
        classProp,
    )}
    style:--card-size-ratio={CARD_SIZE_RATIO}
    style:--card-shadow-opacity={`${resolvedShadowOpacity}%`}
>
    <div
        class="relative flex h-full w-full items-center justify-center transition-transform duration-800 transform-3d {back
            ? 'rotate-y-180'
            : ''}"
    >
        {#each back && lazyLoadCardFront ? [true] : [false, true] as isBack (isBack)}
            <div
                class="absolute h-full w-full overflow-hidden border border-transparent transition backface-hidden {CARD_ROUNDED_CLASS} {isBack
                    ? 'rotate-y-180'
                    : ''}"
            >
                <div class="h-full w-full bg-gray-200"></div>
            </div>
            <HoverTilt
                class="absolute transition backface-hidden {CARD_ROUNDED_CLASS} {isBack
                    ? 'rotate-y-180'
                    : ''}"
                shadow
                shadowBlur={50}
                tiltFactor={disabled ? 0 : 0.75}
                scaleFactor={disabled ? 1 : 1.1}
            >
                <img
                    alt="{card.name} {isBack ? 'back' : 'front'}"
                    src={isBack ? cardBackImage : cardFrontImage}
                    class="pointer-events-none h-full w-full overflow-hidden {CARD_ROUNDED_CLASS} {back ===
                    isBack
                        ? 'shadow-xl/(--card-shadow-opacity)'
                        : ''}"
                    draggable="false"
                />
                {#if !isBack && card.effect}
                    <CardEffect effect={card.effect} />
                {/if}
            </HoverTilt>
        {/each}
    </div>
</div>
