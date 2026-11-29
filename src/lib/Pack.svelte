<script lang="ts">
    import { getLastPackCards, isLastPackUnopened, openPack } from './database/packs';
    import { PACK, type CardInfo } from './database/types';
    import PackCardPile from './PackCardPile.svelte';
    import PackSelector from './PackSelector.svelte';
    import { finishPack } from './database/storage-data';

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
                cards = openPack(PACK.forgottenCurse);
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
    <div class="relative h-full w-[279px] sm:w-[372px]">
        <div
            class="absolute left-1/2 z-5 flex h-full w-[110%] -translate-x-1/2 {isPackOpened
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
