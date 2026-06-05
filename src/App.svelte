<script lang="ts">
    import '../formulaire.css';

    import { formState } from './lib/state.svelte';
    import { tryShowEngagement } from './lib/engagement.svelte';

    import Floaties from './lib/components/Floaties.svelte';
    import LogoBackground from './lib/components/LogoBackground.svelte';
    import Hero from './lib/components/Hero.svelte';
    import InfoCard from './lib/components/InfoCard.svelte';
    import RetributionsCard from './lib/components/RetributionsCard.svelte';
    import DispoCard from './lib/components/DispoCard.svelte';
    import ExtraCard from './lib/components/ExtraCard.svelte';
    import SuccessView from './lib/components/SuccessView.svelte';
    import EngagementOverlay from './lib/components/EngagementOverlay.svelte';
</script>

<svelte:head>
    <title>Bénévoles 💃 Les Pyramides</title>
    <link
        href="https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@400;600;700;800;900&display=swap"
        rel="stylesheet"
    />
</svelte:head>

<Floaties />
<LogoBackground />

<div class="wrapper">
    <Hero />

    {#if !formState.showSuccess}
        <InfoCard />
        <RetributionsCard />
        <DispoCard />
        <ExtraCard />
        <button class="btn-next" onclick={tryShowEngagement}>Envoyer</button>
    {:else}
        <SuccessView />
    {/if}

    <EngagementOverlay />
</div>
