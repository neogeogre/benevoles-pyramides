<script lang="ts">
    const SRC = 'https://image.noelshack.com/fichiers/2026/15/7/1776019699-salsamas10th.png';
    const COUNT = 6;

    const items = Array.from({ length: COUNT }, () => ({
        width: 120 + Math.random() * 120,
        left: Math.random() * 100,
        duration: 12 + Math.random() * 16,
        delay: -Math.random() * 25,
    }));
</script>

<div class="logo-bgs">
    {#each items as it}
        <img
            src={SRC}
            alt=""
            class="logo-bg-item"
            style:width="{it.width}px"
            style:left="{it.left}%"
            style:animation-duration="{it.duration}s"
            style:animation-delay="{it.delay}s"
        />
    {/each}
</div>

<style>
    .logo-bgs {
        position: fixed;
        inset: 0;
        pointer-events: none;
        z-index: 0;
        overflow: hidden;
    }
    .logo-bg-item {
        position: fixed;
        pointer-events: none;
        animation: floatLogo linear infinite;
        opacity: 0.15;
        z-index: 0;
        filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.1));
    }
    @keyframes floatLogo {
        0% {
            transform: translateY(110vh) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 0.18;
        }
        90% {
            opacity: 0.18;
        }
        100% {
            transform: translateY(-10vh) rotate(360deg);
            opacity: 0;
        }
    }
</style>
