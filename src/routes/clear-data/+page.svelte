<script lang="ts">
    import { clearStorageData } from '#lib/database/storage-data.ts';
    import { resolve } from '$app/paths';
    import { onMount } from 'svelte';

    let isCleared = $state(false);
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    function clearData() {
        clearStorageData();
        isCleared = true;
        timeoutId = setTimeout(() => {
            isCleared = false;
        }, 2000);
    }

    onMount(() => {
        return () => {
            timeoutId && clearTimeout(timeoutId);
        };
    });
</script>

<div class="m-auto flex h-full w-full max-w-md justify-center">
    <div class="m-auto flex flex-col items-center gap-12">
        <button
            class="cursor-pointer bg-red-700 px-6 py-3 text-lg font-semibold text-white hover:brightness-110 focus:brightness-110 disabled:bg-gray-600"
            disabled={isCleared}
            onclick={clearData}
        >
            {isCleared ? 'Données effacées !' : 'Effacer les données'}
        </button>
        <a href={resolve('/')} class="cursor:pointer font-medium text-blue-800 hover:underline">
            Retour
        </a>
    </div>
</div>
