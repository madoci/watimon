<script lang="ts">
    import OpenPackButton from '#lib/OpenPackButton.svelte';
    import Pack from '#lib/Pack.svelte';
    import PageLayout from '#lib/PageLayout.svelte';
    import { cubicIn, cubicInOut } from 'svelte/easing';
    import { scale } from 'svelte/transition';

    let packShown = $state(false);
</script>

<div class="h-full w-full overflow-hidden">
    <PageLayout containerClass="h-full flex flex-col items-center">
        <div class="relative flex h-full w-full max-w-md justify-center">
            {#if !packShown}
                <div class="absolute bottom-0 flex w-full justify-center p-4">
                    <a
                        href="/gallery"
                        title="Collection"
                        class="flex w-20 cursor-pointer flex-col items-center rounded-2xl bg-blue-50/85 p-2 text-sm font-semibold text-[rgba(84,85,90,0.75)] shadow-lg"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 40 40"
                            height="40px"
                            width="40px"
                            fill="rgb(84,85,90)"
                        >
                            <path
                                d="M21.57,32.5V30.41h6.64q0.22,0 0.38-0.14t0.15-0.37V8.44q0-0.22-0.14-0.37T28.23,7.93H11.73q0-0.27 0-0.5t0-0.42V5.83h16.5q1.07,0 1.84,0.77t0.77,1.84V29.91q0,1.09-0.77,1.84T28.23,32.5H21.57ZM7.5,16.16V12.45H9.12V8.38q0-1.05 0.77-1.8t1.84-0.75q0.33,0 0.77,0.11t1.04,0.34t1.41,0.55T16.83,7.6Q17.75,8 18.85,8.47t2.17,0.93q0.73,0.33 1.17,0.97t0.44,1.44V33.19q0,1.36-1.13,2.08t-2.33,0.17q-2.14-0.86-4.37-1.61t-3.56-1.11q-0.96-0.23-1.54-1T9.12,29.97V27.63H7.5V23.89H9.12V16.16H7.5Zm12.72-4.66q-1.81-0.93-4.08-1.92T11.93,7.96q-0.26-0.08-0.49,0.09T11.21,8.49V30.12q0,0.16 0.1,0.29t0.26,0.16q1.98,0.51 4.22,1.32t4.07,1.61q0.27,0.12 0.47-0.01t0.2-0.4V12q0-0.16-0.08-0.29t-0.22-0.2ZM11.21,7.85V30.12V7.85ZM28.74,7.93q0,0 0,0.14t0,0.37V29.89q0,0.22 0,0.37t0,0.14V11.82q0-1.1 0-2.1t0-1.79Z"
                            />
                        </svg>
                        <span>Galerie</span>
                    </a>
                </div>
                <div
                    in:scale={{ easing: cubicIn, start: 0, opacity: 0 }}
                    out:scale={{ easing: cubicInOut, start: 0, opacity: 0 }}
                    class="absolute top-1/2 left-1/2 w-75/100 -translate-1/2"
                >
                    <OpenPackButton onclick={() => (packShown = !packShown)} />
                </div>
            {:else}
                <div out:scale={{ start: 0, opacity: 0 }}>
                    <Pack onemptied={() => (packShown = false)} />
                </div>
            {/if}
        </div>
    </PageLayout>
</div>
