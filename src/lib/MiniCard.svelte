<script lang="ts">
    import { getImage } from './card-image';
    import type { CardInfo } from './database/types';

    interface MiniCardProps {
        card: CardInfo;
    }

    let { card }: MiniCardProps = $props();

    let cardFrontImage = $derived(getImage(card));
</script>

<img
    alt="{card.name} miniature"
    src={cardFrontImage}
    class="pointer-events-none h-full w-full overflow-hidden"
    draggable="false"
/>
