<script lang="ts">
    import { formState } from '../state.svelte';
    import { reset } from '../submit-reset';

    const dispos = $derived(formState.availabilities);
    const jours = $derived(dispos.map((x) => x.day).join(', '));
    const roles = $derived([...new Set(dispos.map((x) => x.role))].join(', '));
    const msg = $derived(formState.message.trim());
</script>

<div class="success">
    <div class="emoji">🎊</div>
    <h2><span>Merci beaucoup !</span></h2>
    <p class="lead">
        Ta candidature est enregistrée ! On te recontacte très vite. Merci de donner de ton
        énergie pour Les Pyramides !
    </p>
    <p class="lead">
        Tu peux rejoindre le groupe WhatsApp des bénévoles via ce lien:
        <a href="https://chat.whatsapp.com/Gc0ziGHZMIR7ONHRgZXBcw">Gc0ziGHZMIR7ONHRgZXBcw</a>
    </p>

    <div class="recap">
        <h3><span>Résumé</span></h3>
        <div class="rr"><span class="rl">Prenom</span><span class="rv">{formState.prenom.trim()}</span></div>
        <div class="rr"><span class="rl">Tel.</span><span class="rv">{formState.tel.trim()}</span></div>
        <div class="rr"><span class="rl">Jours</span><span class="rv">{jours}</span></div>
        <div class="rr"><span class="rl">Roles</span><span class="rv">{roles}</span></div>
        {#if msg}
            <div class="rr"><span class="rl">Commentaires</span><span class="rv">{msg}</span></div>
        {/if}
    </div>

    <button class="btn-reset" onclick={reset}>← Nouvelle candidature</button>
</div>

<style>
    .success {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 16px;
        padding: 10px 0 20px;
    }
    .emoji {
        font-size: 64px;
        animation: popBig 0.6s cubic-bezier(0.17, 0.89, 0.32, 1.49) both;
    }
    @keyframes popBig {
        from {
            transform: scale(0) rotate(-20deg);
            opacity: 0;
        }
        to {
            transform: scale(1) rotate(0);
            opacity: 1;
        }
    }
    h2 {
        font-family: 'Fredoka One', cursive;
        font-size: 30px;
        color: #1e1b4b;
        line-height: 1.2;
        margin: 0;
    }
    h2 span {
        color: #4f46e5;
    }
    .lead {
        font-size: 15px;
        color: #4338ca;
        line-height: 1.6;
        font-weight: 600;
        text-align: left;
        align-self: stretch;
    }
    .recap {
        background: #fff;
        border: 2px solid #c7d2fe;
        border-radius: 20px;
        padding: 16px 18px;
        width: 100%;
        text-align: left;
        display: flex;
        flex-direction: column;
        gap: 10px;
    }
    .recap h3 {
        margin: 0;
        font-family: 'Fredoka One', cursive;
        color: #1e1b4b;
    }
    .recap h3 span {
        color: #4f46e5;
    }
    .rr {
        display: flex;
        gap: 8px;
        font-size: 14px;
    }
    .rl {
        font-weight: 800;
        color: #4f46e5;
        min-width: 76px;
        flex-shrink: 0;
    }
    .rv {
        color: #312e81;
        font-weight: 600;
    }
    .btn-reset {
        background: #1e1b4b;
        border: none;
        border-radius: 50px;
        padding: 13px 28px;
        font-family: 'Fredoka One', cursive;
        font-size: 16px;
        color: #fff;
        cursor: pointer;
        transition: opacity 0.2s;
    }
    .btn-reset:hover {
        opacity: 0.8;
    }
</style>
