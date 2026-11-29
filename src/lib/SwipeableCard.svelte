<script lang="ts">
    import type { ComponentProps } from 'svelte';
    import Card from './Card.svelte';
    import Swiper from './Swiper.svelte';
    import type { Offset, SwipeEventType } from './Swiper.svelte';
    import classnames from './utils/classnames';

    interface SwipeableCardProps extends ComponentProps<typeof Card> {
        class?: string;
        swiped?: boolean;
        swipeOnClick?: boolean;
        noSwipedAnimation?: boolean;
        onswipe?: (direction: -1 | 1) => void;
        onclick?: (e: MouseEvent) => void;
    }

    const SWIPE_MOUSE_THRESHOLD = 100;
    const SWIPE_TOUCH_THRESHOLD = 70;
    const COMMON_STYLE = 'translate-x-(--pack-card-translation) rotate-(--pack-card-rotation)';
    const BASE_STYLE = 'transition-transform';
    const HIDDEN_STYLE =
        'translate-y-[5%] opacity-0 [--pack-card-duration:300ms] [--pack-card-opacity-delay:150ms] transition-[transform,translate,rotate,opacity] duration-[var(--pack-card-duration),var(--pack-card-duration),var(--pack-card-duration),calc(var(--pack-card-duration)-var(--pack-card-opacity-delay))] delay-[0ms,0ms,0ms,var(--pack-card-opacity-delay)] ease-linear';

    let {
        class: classProp,
        swiped,
        swipeOnClick,
        noSwipedAnimation,
        onswipe,
        onclick,
        ...props
    }: SwipeableCardProps = $props();

    let offset = $state(0);
    let swipedDirection = $state(0);
    let hidden = $state(false);

    let resolvedSwipedDirection = $derived(
        swiped !== false && !noSwipedAnimation ? swipedDirection : 0,
    );

    let translation = $derived(
        resolvedSwipedDirection ? `${resolvedSwipedDirection * 200}%` : `${offset}px`,
    );
    let rotation = $derived(resolvedSwipedDirection ? `${resolvedSwipedDirection * 5}deg` : '0deg');

    function swipe(direction: -1 | 1) {
        hidden = false;
        swipedDirection = direction;
        onswipe?.(direction);
    }

    function handleMove({ x }: Offset) {
        offset = x;
    }

    function handleMoveEnd({ x }: Offset, type: SwipeEventType) {
        offset = 0;
        if (Math.abs(x) > (type === 'touch' ? SWIPE_TOUCH_THRESHOLD : SWIPE_MOUSE_THRESHOLD)) {
            swipe(x < 0 ? -1 : 1);
        }
    }

    function handleClick(e: MouseEvent) {
        offset = 0;
        if (!resolvedSwipedDirection) {
            if (swipeOnClick !== false) {
                swipe(1);
            }
            onclick?.(e);
        }
    }

    function handleTransitionEnd() {
        if (resolvedSwipedDirection) {
            hidden = true;
        }
    }
</script>

<Swiper
    class={classnames(
        classProp,
        COMMON_STYLE,
        resolvedSwipedDirection ? HIDDEN_STYLE : BASE_STYLE,
        props.back && 'border border-transparent',
        !!resolvedSwipedDirection && hidden && 'hidden',
    )}
    style="--pack-card-translation: {translation}; --pack-card-rotation: {rotation};"
    disabled={props.disabled || !!resolvedSwipedDirection}
    aria-hidden={!!resolvedSwipedDirection}
    touchDeadzone={2}
    touchMinSpeed={{ x: 650, y: Infinity }}
    onmove={handleMove}
    onmoveend={handleMoveEnd}
    onclick={handleClick}
    ontransitionend={handleTransitionEnd}
>
    <Card {...props} class="w-full" />
</Swiper>
