<script lang="ts">
    const EMOJIS = ['💃', '🕺', '🎶', '🎧', '🌟', '🎉', '🎊', '🥁', '🎺'];
    const COUNT = 16;

    const items = Array.from({ length: COUNT }, (_, i) => ({
        emoji: EMOJIS[i % EMOJIS.length],
        left: Math.random() * 100,
        duration: 9 + Math.random() * 12,
        delay: -Math.random() * 20,
        size: 16 + Math.random() * 18,
    }));
</script>

<div class="floaties">
    {#each items as it}
        <div
            class="floaty"
            style:left="{it.left}%"
            style:animation-duration="{it.duration}s"
            style:animation-delay="{it.delay}s"
            style:font-size="{it.size}px"
        >
            {it.emoji}
        </div>
    {/each}
</div>

<style>
    .floaties {
        position: fixed;
        inset: 0;
        pointer-events: none;
        z-index: 0;
        overflow: hidden;
    }
    .floaty {
        position: absolute;
        animation: floatUp linear infinite;
        opacity: 0.1;
    }
    @keyframes floatUp {
        0% {
            transform: translateY(110vh) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 0.1;
        }
        90% {
            opacity: 0.1;
        }
        100% {
            transform: translateY(-10vh) rotate(360deg);
            opacity: 0;
        }
    }
</style>
