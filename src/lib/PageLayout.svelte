<script lang="ts">
    import type { Snippet } from 'svelte';

    const LINK_STYLE = 'text-black';

    interface PageLayoutProps {
        containerClass?: string;
        children?: Snippet;
    }

    let { containerClass, children }: PageLayoutProps = $props();
</script>

<div class="m-auto w-full max-w-4xl p-2 {containerClass ?? ''}">
    <div class="absolute top-0 left-0 flex w-full">
        <div class="flex gap-10 p-2">
            <a href="/" class={LINK_STYLE}>Accueil</a>
            <a href="/gallery" class={LINK_STYLE}>Gallery</a>
            <a href="/clear-data" class={LINK_STYLE}>Clear data</a>
        </div>
    </div>
    {@render children?.()}
</div>
