<script lang="ts">
    import { onMount } from 'svelte';
    import Granim from 'granim';

    const badges = [
        '🌏 2 soirées',
        '🎧 4 DJs',
        '💃 4 workshops gratuits',
        '📅 26-27 Juin',
        '📍 Les Pyramides',
        '🎂 10th anniversary',
    ];

    let canvas: HTMLCanvasElement;

    onMount(() => {
        const granim = new Granim({
            element: canvas,
            direction: 'diagonal',
            states: {
                'default-state': {
                    gradients: [
                        ['#4f46e5', '#6366f1', '#a78bfa'],
                        ['#a78bfa', '#6366f1', '#4f46e5'],
                        ['#4338ca', '#4f46e5', '#a78bfa'],
                        ['#a78bfa', '#8b5cf6', '#4f46e5'],
                    ],
                    transitionSpeed: 4000,
                },
            },
        });
        return () => granim.destroy();
    });
</script>

<div class="hero">
    <canvas bind:this={canvas} class="hero-canvas" aria-hidden="true"></canvas>
    <img
        src="https://image.noelshack.com/fichiers/2026/15/7/1776019379-logo-b.png"
        class="logo-img"
        alt="logo"
    />
    <h1>Deviens bénévole !</h1>
    <img
        src="https://image.noelshack.com/fichiers/2026/18/5/1777586883-lespyramides-2026-insta-instagram-post.jpg"
        class="logo-img artists"
        alt="LesPyramides artists"
    />
    <div class="hero-badges">
        {#each badges as b}
            <div class="badge">{b}</div>
        {/each}
    </div>
    <div class="hint">💡 en 2 minutes c'est fait</div>
</div>

<style>
    .hero {
        background-color: #4f46e5;
        border-radius: 28px;
        padding: 28px 22px 22px;
        text-align: center;
        margin-bottom: 16px;
        position: relative;
        overflow: hidden;
        box-shadow: 0 12px 40px rgba(79, 70, 229, 0.35);
        display: flex;
        flex-direction: column;
        gap: 12px;
        isolation: isolate;
    }
    .hero-canvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        z-index: -1;
        border-radius: inherit;
    }
    .hero h1 {
        font-family: 'Fredoka One', cursive;
        font-size: 26px;
        color: #fff;
        line-height: 1.2;
        text-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        margin: 0;
    }
    .logo-img {
        width: 220px;
        height: auto;
        object-fit: contain;
        display: block;
        margin: 0 auto;
        filter: drop-shadow(0 0 6px rgba(199, 210, 254, 0.9))
            drop-shadow(0 0 12px rgba(167, 139, 250, 0.8))
            drop-shadow(0 0 24px rgba(139, 92, 246, 0.6))
            drop-shadow(0 0 40px rgba(79, 70, 229, 0.4));
        animation: neonPulse 2s ease-in-out infinite;
    }
    .logo-img.artists {
        width: 90%;
    }
    @keyframes neonPulse {
        0%,
        100% {
            filter: drop-shadow(0 0 6px rgba(199, 210, 254, 0.9))
                drop-shadow(0 0 14px rgba(167, 139, 250, 0.8))
                drop-shadow(0 0 28px rgba(139, 92, 246, 0.6))
                drop-shadow(0 0 50px rgba(79, 70, 229, 0.4));
        }
        50% {
            filter: drop-shadow(0 0 10px rgba(224, 231, 255, 1))
                drop-shadow(0 0 22px rgba(196, 181, 253, 0.9))
                drop-shadow(0 0 40px rgba(139, 92, 246, 0.7))
                drop-shadow(0 0 70px rgba(67, 56, 202, 0.5));
        }
    }
    .hero-badges {
        display: flex;
        gap: 8px;
        justify-content: center;
        flex-wrap: wrap;
    }
    .badge {
        background: rgba(255, 255, 255, 0.2);
        border: 1.5px solid rgba(255, 255, 255, 0.35);
        border-radius: 50px;
        padding: 5px 12px;
        font-size: 12px;
        font-weight: 700;
        color: #fff;
    }
    .hint {
        font-size: 13px;
        color: #1e1b4b;
        font-weight: 600;
    }
</style>
