<script lang="ts">
    /*
     CSS effects defined here are minor tweaks of the CSS found on https://poke-holo.simey.me/.
     */
    import type { Effect } from './database/types';
    import grainImage from './assets/grain.webp';

    const CONTAINER_STYLE =
        'pointer-events-none absolute top-0 left-0 h-full w-full rounded-[inherit]';
    const AFTER_STYLE =
        'after:absolute after:top-0 after:left-0 after:h-full after:w-full after:rounded-[inherit] after:content-none';

    interface CardEffectProps {
        effect: Effect;
    }

    let { effect }: CardEffectProps = $props();
</script>

<div
    class="card-effect {effect} {CONTAINER_STYLE} {AFTER_STYLE}"
    style:--grain-image="url({grainImage})"
></div>

<style>
    .card-effect {
        --background-x: calc(((var(--hover-tilt-x) - 0.5) / 3 + 0.5) * 100%);
        --background-y: calc(((var(--hover-tilt-y) - 0.5) / 3 + 0.5) * 100%);
        --pointer-from-center: calc(
            clamp(sqrt(pow(var(--hover-tilt-x) - 0.5, 2) + pow(var(--hover-tilt-y) - 0.5, 2)), 0, 1)
        );
        opacity: var(--hover-tilt-opacity, 0);
        clip-path: inset(0.5px round var(--card-border-radius));
        /*clip-path: inset(2.8% 4% round 2.55% / 1.5%);*/
        will-change: background-image, background-position, filter, opacity;
    }

    .card-effect::after {
        will-change: background-image, background-position, filter, opacity;
    }

    .card-effect.rainbow {
        --angle: -22deg;
        --space: 5%;
        background-image: repeating-linear-gradient(
            var(--angle),
            hsla(283, 49%, 60%, 0.75) calc(var(--space) * 1),
            hsla(2, 74%, 59%, 0.75) calc(var(--space) * 2),
            hsla(53, 67%, 53%, 0.75) calc(var(--space) * 3),
            hsla(93, 56%, 52%, 0.75) calc(var(--space) * 4),
            hsla(176, 38%, 50%, 0.75) calc(var(--space) * 5),
            hsla(228, 100%, 77%, 0.75) calc(var(--space) * 6),
            hsla(283, 49%, 61%, 0.75) calc(var(--space) * 7)
        );
        background-size: 300% 400%;
        background-position:
            0% calc(var(--background-y) * 1),
            var(--background-x) var(--background-y);
        background-blend-mode: color-dodge;
        mix-blend-mode: color-dodge;
        filter: brightness(calc((var(--pointer-from-center) * 0.3) + 0.5)) contrast(2.3) saturate(1);
    }

    .card-effect.rainbow::after {
        content: '';
        background-image: radial-gradient(
            farthest-corner ellipse at calc(((var(--hover-tilt-x)) * 50%) + 25%)
                calc(((var(--hover-tilt-y)) * 50%) + 25%),
            hsl(0, 0%, 100%) 5%,
            hsla(300, 100%, 11%, 0.6) 40%,
            hsl(0, 0%, 22%) 120%
        );
        background-size: 400% 500%;
        background-position: center center;
        mix-blend-mode: hard-light;
        filter: brightness(calc((var(--pointer-from-center) * 0.2) + 0.4)) contrast(0.85)
            saturate(1.1);
    }

    .card-effect.sunshine,
    .card-effect.sunshine::after {
        --grain-image-size: 500px;
        --angle: 133deg;
        --space: 5%;
        --sunshine-color-1: hsl(2, 100%, 73%);
        --sunshine-color-2: hsl(53, 100%, 69%);
        --sunshine-color-3: hsl(93, 100%, 69%);
        --sunshine-color-4: hsl(176, 100%, 76%);
        --sunshine-color-5: hsl(228, 100%, 74%);
        --sunshine-color-6: hsl(283, 100%, 73%);
        background-image:
            var(--grain-image),
            repeating-linear-gradient(
                0deg,
                var(--sunshine-color-1) calc(var(--space) * 1),
                var(--sunshine-color-2) calc(var(--space) * 2),
                var(--sunshine-color-3) calc(var(--space) * 3),
                var(--sunshine-color-4) calc(var(--space) * 4),
                var(--sunshine-color-5) calc(var(--space) * 5),
                var(--sunshine-color-6) calc(var(--space) * 6),
                var(--sunshine-color-1) calc(var(--space) * 7)
            ),
            repeating-linear-gradient(
                var(--angle),
                #0e152e 0%,
                hsl(180, 10%, 60%) 3.8%,
                hsl(180, 29%, 66%) 4.5%,
                hsl(180, 10%, 60%) 5.2%,
                #0e152e 10%,
                #0e152e 12%
            ),
            radial-gradient(
                farthest-corner circle at calc(var(--hover-tilt-x) * 100%)
                    calc(var(--hover-tilt-y) * 100%),
                hsla(0, 0%, 0%, 0.1) 12%,
                hsla(0, 0%, 0%, 0.15) 20%,
                hsla(0, 0%, 0%, 0.25) 120%
            );
        background-blend-mode: screen, hue, hard-light;
        background-size:
            var(--grain-image-size) 100%,
            200% 700%,
            300% 100%,
            200% 100%;
        background-position:
            center,
            0% var(--background-y),
            var(--background-x) var(--background-y),
            var(--background-x) var(--background-y);
        mix-blend-mode: color-dodge;
        filter: brightness(0.8) contrast(2.95) saturate(0.65);
    }

    .card-effect.sunshine::after {
        content: '';
        background-position:
            center,
            0% var(--background-y),
            calc(var(--background-x) * -1) calc(var(--background-y) * -1),
            var(--background-x) var(--background-y);
        background-size:
            var(--grain-image-size) 100%,
            200% 400%,
            195% 100%,
            200% 100%;
        filter: brightness(1) contrast(2.5) saturate(1.75);
        mix-blend-mode: soft-light;
    }
</style>
