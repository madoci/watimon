<script lang="ts">
    import { thrown } from './animations/pack-animations';
    import { fade } from 'svelte/transition';
    import PackSlicer from './PackSlicer.svelte';
    import { PACK_SIZE_RATIO, PACK_TOP_RATIO } from './images';

    const IMAGE_STYLE =
        'pointer-events-none w-full object-cover drop-shadow-2xl/25 aspect-(--image-ratio)';

    interface PackOpenerProps {
        imageSrc: string;
        onopen?: () => void;
    }

    let { imageSrc, onopen }: PackOpenerProps = $props();

    let openingDirection = $state(1);

    function handleOpen(direction: 1 | -1) {
        openingDirection = direction;
        onopen?.();
    }
</script>

<div class="select-none perspective-dramatic">
    <img
        out:thrown={{ direction: openingDirection < 0 ? 'left' : 'right' }}
        alt="Card pack top"
        src={imageSrc}
        class="{IMAGE_STYLE} object-top transform-3d"
        style:--image-ratio={PACK_SIZE_RATIO / PACK_TOP_RATIO}
        draggable="false"
    />
    <div class="relative">
        <img
            alt="Card pack bottom"
            src={imageSrc}
            class="{IMAGE_STYLE} object-bottom"
            style:--image-ratio={PACK_SIZE_RATIO / (1 - PACK_TOP_RATIO)}
            draggable="false"
        />
        <div out:fade={{ duration: 200 }} class="absolute top-0 left-0 h-0 w-full">
            <PackSlicer onopen={handleOpen} />
        </div>
    </div>
</div>
