<script lang="ts">
    import { formState } from '../state.svelte';
    import {
        DAYS,
        MOMENTS,
        DURATIONS,
        ROLES,
        addAvailability,
        removeAvailability,
    } from '../availability';

    const totalHours = $derived(
        formState.availabilities.reduce(
            (sum, a) => sum + (parseInt(a.duration, 10) || 0),
            0,
        ),
    );
    const nextLevel = $derived(
        totalHours < 2
            ? { remaining: 2 - totalHours, label: 'Level 1' }
            : totalHours < 4
              ? { remaining: 4 - totalHours, label: 'Level 2' }
              : null,
    );
    const currentLevel = $derived(
        totalHours >= 4 ? 'Level 2' : totalHours >= 2 ? 'Level 1' : null,
    );

    const availableMoments = $derived(
        formState.composer.day === 'Samedi' ? ['soirée'] : MOMENTS,
    );
    $effect(() => {
        if (!availableMoments.includes(formState.composer.moment)) {
            formState.composer.moment = availableMoments[0];
        }
    });

    const availableRoles = $derived(
        formState.composer.moment === 'matin'
            ? ROLES.filter((r) => r.value === 'Mise en place')
            : ROLES.filter((r) => r.value !== 'Mise en place'),
    );
    $effect(() => {
        if (!availableRoles.some((r) => r.value === formState.composer.role)) {
            formState.composer.role = availableRoles[0].value;
        }
    });
</script>

<div class="card">
    <div class="step-tag">🗓️ Disponibilitées</div>
    <div class="question">Quels <span class="hl">jours</span> es-tu dispo ?</div>
    <div class="hint">
        Sélectionne un ou plusieurs créneau horaire, avec le role que tu péfèrerais avoir.
        Nous allons tenter de respecter tes choix autant que possible.
        Il nous manque beaucoup de monde au rangement.
    </div>
    <div
        class="availability-composer"
        class:invalid={formState.errors[4] || formState.composerDuplicate}
    >
        {#if formState.composerDuplicate}
            <span class="required-tooltip">créneau déjà soumis</span>
        {:else if formState.errors[4]}
            <span class="required-tooltip">champs requis</span>
        {/if}
        <label class="composer-field">
            <span class="composer-label">Jour</span>
            <select bind:value={formState.composer.day}>
                {#each DAYS as d}
                    <option value={d}>{d}</option>
                {/each}
            </select>
        </label>
        <label class="composer-field">
            <span class="composer-label">Moment</span>
            <select bind:value={formState.composer.moment}>
                {#each availableMoments as m}
                    <option value={m}>{m}</option>
                {/each}
            </select>
        </label>
        <label class="composer-field">
            <span class="composer-label">Durée</span>
            <select bind:value={formState.composer.duration}>
                {#each DURATIONS as d}
                    <option value={d}>{d}</option>
                {/each}
            </select>
        </label>
        <label class="composer-field">
            <span class="composer-label">Rôle</span>
            <select bind:value={formState.composer.role}>
                {#each availableRoles as r}
                    <option value={r.value}>{r.label}</option>
                {/each}
            </select>
        </label>
        <button
            type="button"
            class="add-btn"
            onclick={addAvailability}
            aria-label="Ajouter cette disponibilité"
        >
            ajouter
        </button>
    </div>

    <div class="rows">
        {#each formState.availabilities as a, i (i)}
            <div class="row">
                <span class="day">{a.day}</span>
                <span>{a.moment}</span>
                <span>{a.duration}</span>
                <span>{a.role}</span>
                <button
                    type="button"
                    class="remove-btn"
                    onclick={() => removeAvailability(i)}
                    aria-label="Retirer cette disponibilité"
                >
                    −
                </button>
            </div>
        {/each}
    </div>
    {#if formState.availabilities.length > 0}
        <div class="total-block">
            <div class="total-line">
                <span class="total-label">Total</span>
                <span class="total-value">{totalHours}h</span>
                {#if currentLevel}
                    <span class="total-badge">🎁 {currentLevel} débloqué</span>
                {/if}
            </div>
            {#if nextLevel}
                <div class="total-encourage">
                    👉 {nextLevel.remaining}h de plus avant le {nextLevel.label}
                </div>
            {:else}
                <div class="total-encourage max">
                    🎉 Tu as atteint le niveau maximum !
                </div>
            {/if}
        </div>
    {/if}
    {#if formState.errors[4]}
        <div class="err show">⚠️ Merci d'ajouter au moins une disponibilité !</div>
    {/if}
</div>

<style>
    .availability-composer {
        position: relative;
        display: grid;
        grid-template-columns: 1fr 1fr 0.6fr 1.3fr auto;
        gap: 8px;
        align-items: end;
        background: #f5f3ff;
        border: 2px solid #c7d2fe;
        border-radius: 14px;
        padding: 10px;
        margin-bottom: 12px;
    }
    .composer-field {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
    }
    .composer-label {
        font-size: 11px;
        font-weight: 800;
        color: #4338ca;
        text-transform: uppercase;
        letter-spacing: 0.6px;
        text-align: left;
    }
    select {
        width: 100%;
        padding: 10px 12px;
        border: 2px solid #c7d2fe;
        border-radius: 10px;
        background: #fff;
        font-family: 'Nunito', sans-serif;
        font-weight: 700;
    }
    .add-btn {
        padding: 0 18px;
        height: 42px;
        border: none;
        border-radius: 10px;
        background: #4f46e5;
        color: #fff;
        font-size: 16px;
        font-weight: 900;
        font-family: 'Fredoka One', cursive;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 1;
        transition:
            transform 0.15s,
            background 0.2s;
    }
    .add-btn:hover {
        background: #4338ca;
        transform: scale(1.05);
    }
    .add-btn:active {
        transform: scale(0.95);
    }

    .rows {
        display: flex;
        flex-direction: column;
        gap: 10px;
    }
    .total-block {
        margin-top: 12px;
        background: linear-gradient(135deg, rgba(79, 70, 229, 0.08), rgba(167, 139, 250, 0.12));
        border: 2px solid rgba(79, 70, 229, 0.2);
        border-radius: 14px;
        padding: 12px 14px;
        display: flex;
        flex-direction: column;
        gap: 6px;
    }
    .total-line {
        display: flex;
        align-items: center;
        gap: 10px;
        flex-wrap: wrap;
    }
    .total-label {
        font-size: 12px;
        font-weight: 800;
        color: #4338ca;
        text-transform: uppercase;
        letter-spacing: 0.6px;
    }
    .total-value {
        font-family: 'Fredoka One', cursive;
        font-size: 22px;
        color: #4f46e5;
        line-height: 1;
    }
    .total-badge {
        background: linear-gradient(135deg, #4f46e5, #a78bfa);
        color: #fff;
        font-family: 'Fredoka One', cursive;
        font-size: 12px;
        padding: 4px 10px;
        border-radius: 50px;
        margin-left: auto;
    }
    .total-encourage {
        font-size: 13px;
        font-weight: 700;
        color: #1e1b4b;
    }
    .total-encourage.max {
        color: #22c55e;
    }
    .row {
        display: grid;
        grid-template-columns: 1fr 1fr 0.6fr 1.3fr auto;
        gap: 8px;
        align-items: center;
        background: #f5f3ff;
        border: 2px solid #c7d2fe;
        border-radius: 14px;
        padding: 10px;
    }
    .day {
        display: flex;
        gap: 8px;
        align-items: center;
        font-weight: 700;
        color: #1e1b4b;
    }
    .remove-btn {
        width: 32px;
        height: 32px;
        border: 2px solid #c7d2fe;
        border-radius: 8px;
        background: #fff;
        color: #4f46e5;
        font-size: 20px;
        font-weight: 900;
        font-family: 'Fredoka One', cursive;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 1;
        transition:
            transform 0.15s,
            background 0.2s,
            border-color 0.2s;
    }
    .remove-btn:hover {
        background: #e0e7ff;
        border-color: #4f46e5;
        transform: scale(1.05);
    }
    .remove-btn:active {
        transform: scale(0.95);
    }

    @media (max-width: 480px) {
        .availability-composer {
            grid-template-columns: 1fr 1fr;
            padding: 8px;
            gap: 6px;
        }
        .add-btn {
            grid-column: 1 / -1;
            width: 100%;
            height: 38px;
        }
        select {
            padding: 8px 10px;
            font-size: 14px;
        }
        .row {
            grid-template-columns: 1fr 1fr auto;
            grid-template-rows: auto auto;
            padding: 8px 10px;
            gap: 4px 8px;
            border-width: 1px;
        }
        .row > .day {
            grid-column: 1 / 2;
            grid-row: 1;
        }
        .row > span:not(.day):nth-of-type(2) {
            grid-column: 2 / 3;
            grid-row: 1;
        }
        .row > span:not(.day):nth-of-type(3) {
            grid-column: 1 / 2;
            grid-row: 2;
        }
        .row > span:not(.day):nth-of-type(4) {
            grid-column: 2 / 3;
            grid-row: 2;
        }
        .remove-btn {
            grid-column: 3;
            grid-row: 1 / 3;
            align-self: center;
            height: 36px;
        }
    }
</style>
