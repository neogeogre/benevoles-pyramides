<script lang="ts">
    type Tier = { level: string; duration: string; perks: string[] };

    const tiers: Tier[] = [
        {
            level: 'Level 1',
            duration: '2h de bénévolat',
            perks: [
                'Boissons softs offertes pendant le service',
                '2 softs soirée',
                '1 cocktail soirée',
                '1 collation (installation rangement)',
            ],
        },
        {
            level: 'Level 2',
            duration: '4h de bénévolat',
            perks: [
                'Boissons softs offertes pendant le service',
                '2 softs soirée',
                '2 cocktails soirée',
                '1 collation (installation rangement)',
                '1 repas (installation rangement)',
            ],
        },
    ];
</script>

<div class="card">
    <div class="retrib">
        <div class="retrib-title">🎁 Rétributions</div>
        <div class="retrib-grid">
            {#each tiers as tier}
                <div class="tier">
                    <div class="tier-level">{tier.level}</div>
                    <div class="tier-head">⏱️ {tier.duration}</div>
                    <ul class="perks">
                        {#each tier.perks as perk}
                            <li><span class="check">✓</span>{perk}</li>
                        {/each}
                    </ul>
                </div>
            {/each}
        </div>
    </div>
</div>

<style>
    .retrib {
        background: linear-gradient(135deg, rgba(79, 70, 229, 0.12), rgba(167, 139, 250, 0.08));
        border: 2px solid rgba(79, 70, 229, 0.25);
        border-radius: 18px;
        padding: 18px;
        display: flex;
        flex-direction: column;
        gap: 12px;
    }
    .retrib-title {
        font-family: 'Fredoka One', cursive;
        font-size: 17px;
        color: #1e1b4b;
        margin-bottom: 4px;
    }
    .retrib-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
    }
    .tier {
        background: #fff;
        border-radius: 14px;
        padding: 14px;
        border: 2px solid #c7d2fe;
    }
    .tier-level {
        display: inline-block;
        background: linear-gradient(135deg, #4f46e5, #a78bfa);
        color: #fff;
        font-family: 'Fredoka One', cursive;
        font-size: 12px;
        padding: 3px 10px;
        border-radius: 50px;
        margin-bottom: 6px;
        letter-spacing: 0.4px;
    }
    .tier-head {
        font-family: 'Fredoka One', cursive;
        font-size: 15px;
        color: #4f46e5;
        margin-bottom: 8px;
    }
    @media (max-width: 480px) {
        .retrib-grid {
            grid-template-columns: 1fr;
        }
    }
    .perks {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 5px;
    }
    .perks li {
        font-size: 13px;
        font-weight: 700;
        color: #1e1b4b;
        display: flex;
        gap: 6px;
    }
    .check {
        color: #22c55e;
    }
</style>
