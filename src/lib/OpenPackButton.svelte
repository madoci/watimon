<script lang="ts">
    import { onMount } from 'svelte';
    import { resolve } from '$app/paths';
    import { getRemainingTime } from './database/packs';
    import { getTimeTick } from './time-tick.svelte';
    import { scale } from 'svelte/transition';
    import classnames from './utils/classnames';

    const SHARED_STYLE =
        'rounded-full border-white bg-linear-120 from-blue-400 via-cyan-300 to-blue-400 bg-size-[400%_100%] shadow-md';
    const BUTTON_STYLE =
        'w-full button-animation cursor-pointer text-white select-none text-shadow-md disabled:cursor-default';

    interface OpenPackButtonProps {
        small?: boolean;
        onclick?: () => void;
    }

    const formatter = new Intl.DurationFormat('fr-FR', { style: 'digital', hours: '2-digit' });

    let { small, onclick }: OpenPackButtonProps = $props();

    let isLoaded = $state(false);

    let value = $derived(getRemainingTime(getTimeTick()));

    // Svelte build an initial HTML file with some mocked values.
    // In this case, we don't want it to choose the openable not the unopenable text at launch.
    // This code makes Svelte build an HTML file with another content that will be replaced immediatly.
    onMount(() => {
        isLoaded = true;
    });
</script>

{#if !isLoaded}
    <div
        out:scale
        class={classnames(
            SHARED_STYLE,
            'loading-animation absolute top-1/2 left-1/2 w-2/3 -translate-1/2 p-1',
            small && 'hidden',
        )}
    ></div>
{:else if small}
    <a
        href={resolve('/')}
        class="{SHARED_STYLE} {BUTTON_STYLE} flex items-center justify-center border-2 text-base font-semibold"
    >
        {value >= 0 ? formatter.format({ seconds: value }) : 'Ouvrir'}
    </a>
{:else}
    <button
        in:scale
        class="{SHARED_STYLE} {BUTTON_STYLE} border-4 p-4 text-xl font-bold"
        disabled={value >= 0}
        {onclick}
    >
        {value >= 0
            ? `Nouveau booster dans ${formatter.format({ seconds: value })}`
            : value === -1
              ? "Reprendre l'ouverture"
              : 'Ouvrir un booster'}
    </button>
{/if}

<style>
    .button-animation {
        animation: gradient-pan 12s ease infinite;
    }

    .loading-animation {
        animation: gradient-pan 2s linear infinite;
    }

    @keyframes gradient-pan {
        0% {
            background-position: 0% 50%;
        }
        50% {
            background-position: 100% 50%;
        }
        100% {
            background-position: 0% 50%;
        }
    }
</style>
