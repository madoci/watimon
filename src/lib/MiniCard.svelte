<script lang="ts">
    import { getCardFrontImage } from './images';
    import type { CardInfo } from './database/types';

    interface MiniCardProps {
        card: CardInfo;
    }

    let { card }: MiniCardProps = $props();

    let cardFrontImage = $derived(getCardFrontImage(card));
</script>

<img
    alt="{card.name} miniature"
    src={cardFrontImage}
    class="pointer-events-none h-full w-full overflow-hidden"
    draggable="false"
/>
