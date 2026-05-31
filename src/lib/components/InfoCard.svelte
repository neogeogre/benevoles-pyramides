<script lang="ts">
    import { formState } from '../state.svelte';
    import { hideErr } from '../ui-errors';

    function sanitizeTel() {
        formState.tel = formState.tel.replace(/[^+0-9]/g, '');
        hideErr(3);
    }
</script>

<div class="card">
    <div class="step-tag">👤 Tes info</div>
    <div class="question">Tu t'appelles <span class="hl">comment</span> ?</div>
    <div class="field">
        <input
            type="text"
            id="f-prenom"
            placeholder="Ton prénom ou pseudo de danseur..."
            bind:value={formState.prenom}
            class:invalid={formState.errors[2]}
            oninput={() => hideErr(2)}
        />
        {#if formState.errors[2]}
            <span class="required-tooltip">champs requis</span>
        {/if}
    </div>
    {#if formState.errors[2]}
        <div class="err show">⚠️ Merci d'indiquer ton prénom !</div>
    {/if}

    <div class="question">Ton <span class="hl">numéro</span> de téléphone ?</div>
    <div class="hint">📱 On utilise un groupe whatsApp pour se coordonner !</div>
    <div class="field">
        <input
            type="tel"
            id="f-tel"
            placeholder="+41790000000"
            inputmode="tel"
            style="flex:1;padding:14px 16px;background:#eef2ff;border:2px solid #c7d2fe;border-radius:14px;font-family:'Nunito',sans-serif;font-size:16px;font-weight:700;color:#1e1b4b;outline:none;transition:all 0.2s;"
            bind:value={formState.tel}
            class:invalid={formState.errors[3]}
            oninput={sanitizeTel}
        />
        {#if formState.errors[3]}
            <span class="required-tooltip">champs requis</span>
        {/if}
    </div>
    {#if formState.errors[3]}
        <div class="err show">
            ⚠️ Numéro invalide — chiffres et « + » uniquement, sans espaces.
        </div>
    {/if}
</div>
