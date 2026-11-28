<script lang="ts">
    import { HoverTilt } from 'hover-tilt';
    import cardBackImage from './assets/local/card-back_scaled.png';
    import type { CardInfo } from './database/types';
    import { CARD_SIZE_RATIO, getImage } from './card-image';
    import classnames from './utils/classnames';

    const CARD_ROUNDED_CLASS = 'rounded-[15px] sm:rounded-[20px]';

    interface CardProps {
        card: CardInfo;
        class?: string;
        back?: boolean;
        shadowOpacity?: number;
        disabled?: boolean;
    }

    let { card, class: classProp, back, shadowOpacity, disabled }: CardProps = $props();

    let cardFrontImage = $derived(getImage(card));

    let resolvedShadowOpacity = $derived(Math.max(Math.min(shadowOpacity ?? 1, 1), 0) * 25);
</script>

<div
    class={classnames(
        'aspect-(--card-size-ratio) perspective-distant',
        disabled && 'pointer-events-none',
        classProp,
    )}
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
            </HoverTilt>
        {/each}
    </div>
</div>
