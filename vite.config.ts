import { enhancedImages } from '@sveltejs/enhanced-img';
import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import dotenv from 'dotenv';

dotenv.config({ path: [`.env.${process.env.NODE_ENV}`, '.env.production', '.env'] });

export default defineConfig({
    plugins: [
        enhancedImages(),
        tailwindcss(),
        sveltekit({
            compilerOptions: {
                // Force runes mode for the project, except for libraries. Can be removed in svelte 6.
                runes: ({ filename }) =>
                    filename.split(/[/\\]/).includes('node_modules') ? undefined : true,
            },

            // adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
            // If your environment is not supported, or you settled on a specific environment, switch out the adapter.
            // See https://svelte.dev/docs/kit/adapters for more information about adapters.
            adapter: adapter({
                pages: process.env.OUTPUT_DIRECTORY,
                assets: process.env.OUTPUT_DIRECTORY,
            }),
            paths: {
                base: process.env.BASE_PATH ? `/${process.env.BASE_PATH}` : '',
            },
        }),
    ],
});
