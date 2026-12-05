<script lang="ts">
    import { getLastPackCards, isLastPackUnopened, openPack, PACKS } from './database/packs';
    import { type CardInfo } from './database/types';
    import PackCardPile from './PackCardPile.svelte';
    import PackSelector from './PackSelector.svelte';
    import { finishPack } from './database/storage-data';
    import { CARD_SIZE_CLASS, PACK_SIZE_CLASS } from './images';

    interface PackProps {
        onemptied?: () => void;
    }

    let { onemptied }: PackProps = $props();

    const isLastPackUnfinished = isLastPackUnopened();

    let isPackOpened = $state(!!isLastPackUnfinished);
    let cards = $state<CardInfo[]>(isLastPackUnfinished ? getLastPackCards() : []);

    function handleOpen() {
        if (!isPackOpened) {
            isPackOpened = true;
            try {
                // For now, there is only one pack
                cards = openPack(PACKS[0]);
            } catch {
                // If an error occurs while attempting to open a pack, end opening
                onemptied?.();
            }
        }
    }

    function handleEmpty() {
        finishPack();
        onemptied?.();
    }
</script>

<div class="relative flex h-full w-full justify-center perspective-distant">
    <div class="relative h-full {CARD_SIZE_CLASS}">
        <div
            class="absolute left-1/2 z-5 flex h-full -translate-x-1/2 {PACK_SIZE_CLASS} {isPackOpened
                ? 'pointer-events-none'
                : ''}"
        >
            <PackSelector opened={isPackOpened} onopen={handleOpen} />
        </div>
        {#if isPackOpened}
            <div class="flex h-full w-full justify-center">
                <PackCardPile {cards} onemptied={handleEmpty} />
            </div>
        {/if}
    </div>
</div>
