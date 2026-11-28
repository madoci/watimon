<script lang="ts">
    import OpenPackButton from '#lib/OpenPackButton.svelte';
    import Pack from '#lib/Pack.svelte';
    import PageLayout from '#lib/PageLayout.svelte';
    import { resolve } from '$app/paths';
    import { cubicIn, cubicInOut } from 'svelte/easing';
    import { scale } from 'svelte/transition';

    let packShown = $state(false);
</script>

<div class="h-full w-full overflow-hidden">
    <PageLayout containerClass="h-full flex flex-col items-center">
        <div class="relative flex h-full w-full max-w-md justify-center">
            {#if !packShown}
                <div
                    in:scale={{ easing: cubicIn, start: 0, opacity: 0 }}
                    out:scale={{ easing: cubicInOut, start: 0, opacity: 0 }}
                    class="absolute bottom-0 flex w-full justify-center p-4"
                >
                    <a
                        href={resolve('/collection')}
                        class="flex h-18 w-24 cursor-pointer flex-col items-center justify-between rounded-2xl bg-blue-50 py-2 text-sm font-semibold text-[rgba(84,85,90,0.75)] opacity-85 shadow-lg select-none hover:opacity-95"
                    >
                        <div class="-mt-4 rounded-xl bg-blue-50">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 48 48"
                                height="50px"
                                width="50px"
                                fill="rgba(84,85,90,1)"
                            >
                                <path
                                    d="M25.9,39V36.73h8.2q0.27,0 0.45-0.17t0.18-0.44V9.88q0-0.27-0.17-0.44T34.12,9.27H13.84q0-0.18 0-0.35t0-0.33V7H34.12q1.18,0 2.03,0.85T37,9.88V36.15q0,1.22-0.85,2.03T34.12,39H25.9ZM9,19.21V14.99h1.95V9.77q0-1.13 0.88-1.95T13.84,7q0.4,0 0.92,0.12t1.26,0.41t1.78,0.7t2.47,1.01q1.17,0.49 2.57,1.08t2.42,0.98q0.81,0.35 1.29,1.06t0.48,1.62V40.17q0,1.46-1.22,2.23T23.27,42.6q-2.61-1-5.39-1.93t-4.46-1.4q-1.12-0.28-1.8-1.16t-0.67-2.03V33.12H9V28.85h1.95V19.21H9Zm15.4-5.53q-2.25-1.17-5.07-2.37t-5.23-2q-0.31-0.1-0.59,0.11T13.22,9.94v26.4q0,0.19 0.12,0.35t0.31,0.19q2.47,0.64 5.25,1.62t5.06,1.97q0.33,0.13 0.57-0.02t0.24-0.48V14.27q0-0.19-0.1-0.36T24.4,13.68ZM13.22,9.17V36.35V9.17Zm21.51,0.1q0,0 0,0.17t0,0.44V36.12q0,0.27 0,0.44t0,0.17V13.98q0-1.35 0-2.57t0-2.13Z"
                                />
                            </svg>
                        </div>
                        <div>Collection</div>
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
