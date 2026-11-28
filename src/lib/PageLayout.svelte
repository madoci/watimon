<script lang="ts">
    import type { Snippet } from 'svelte';

    interface PageLayoutProps {
        containerClass?: string;
        children?: Snippet;
    }

    let { containerClass, children }: PageLayoutProps = $props();
</script>

<div class="m-auto w-full max-w-4xl p-2 {containerClass ?? ''}">
    {@render children?.()}
</div>
