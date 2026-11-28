<script lang="ts">
    import { HoverTilt } from 'hover-tilt';
    import cardBackImage from './assets/local/card-back_scaled.png';
    import type { CardInfo } from './database/types';
    import { CARD_SIZE_RATIO, getImage } from './card-image';

    const CARD_ROUNDED_CLASS = 'rounded-[15px] sm:rounded-[20px]';

    interface CardProps {
        card: CardInfo;
        class?: string;
        back?: boolean;
        shadowOpacity?: number;
    }

    let { card, class: classProp, back, shadowOpacity }: CardProps = $props();

    let cardFrontImage = $derived(getImage(card));

    let resolvedShadowOpacity = $derived(Math.max(Math.min(shadowOpacity ?? 1, 1), 0) * 25);
</script>

<div
    class="aspect-(--card-size-ratio) perspective-distant {classProp || ''}"
    style:--card-size-ratio={CARD_SIZE_RATIO}
    style:--card-shadow-opacity={`${resolvedShadowOpacity}%`}
>
    <div
        class="relative h-full w-full transition-transform duration-800 transform-3d {back
            ? 'rotate-y-180'
            : ''}"
    >
        {#each [false, true] as isBack}
            <HoverTilt
                class="absolute transition backface-hidden {CARD_ROUNDED_CLASS} {isBack
                    ? 'rotate-y-180'
                    : ''}"
                shadow
                shadowBlur={50}
                tiltFactor={0.75}
                scaleFactor={1.1}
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
            </HoverTilt>
        {/each}
    </div>
</div>
