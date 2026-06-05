<script lang="ts">
    import { engagement, cancelEngagement, confirmEngagement } from '../engagement.svelte';
</script>

{#if engagement.overlayShown}
    <div class="overlay">
        <div class="card">
            <div class="title">
                Avant d'envoyer...<br /><span>Un engagement important !</span>
            </div>
            <div class="text">
                "En soumettant ce formulaire, je m'engage à honorer mon rôle de bénévole lors
                du Festival Les Pyramides. Je comprends que Salsamas compte sur ma présence
                et ma fiabilité pour que l'événement se déroule dans les meilleures
                conditions."
            </div>
            <label class="check" class:checked={engagement.accepted}>
                <input type="checkbox" bind:checked={engagement.accepted} />
                <span>
                    ✅ J'ai lu et j'accepte cet engagement — Salsamas peut compter sur moi !
                </span>
            </label>
            <button
                class="btn-send"
                class:active={engagement.accepted}
                onclick={confirmEngagement}
                disabled={!engagement.accepted}
            >
                📨 Envoyer ma candidature !
            </button>
            <button class="btn-cancel" onclick={cancelEngagement}>
                ← modifier le formulaire
            </button>
        </div>
    </div>
{/if}

<style>
    .overlay {
        position: fixed;
        inset: 0;
        z-index: 9998;
        background: rgba(0, 0, 0, 0.88);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
        animation: fadeIn 0.3s ease;
    }
    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
    .card {
        background: #f5f3ff;
        border-radius: 24px;
        padding: 32px 28px;
        max-width: 440px;
        width: 100%;
        box-shadow:
            0 40px 100px rgba(0, 0, 0, 0.6),
            0 0 0 2px rgba(79, 70, 229, 0.3);
        animation: popIn 0.5s cubic-bezier(0.17, 0.89, 0.32, 1.2) both;
        display: flex;
        flex-direction: column;
        gap: 18px;
    }
    @keyframes popIn {
        from {
            opacity: 0;
            transform: scale(0.7) translateY(40px) rotate(-3deg);
        }
        to {
            opacity: 1;
            transform: scale(1) translateY(0) rotate(0);
        }
    }
    .title {
        font-family: 'Fredoka One', cursive;
        font-size: 24px;
        color: #1e1b4b;
        text-align: center;
        line-height: 1.2;
    }
    .title span {
        color: #4f46e5;
    }
    .text {
        font-size: 14px;
        color: #4338ca;
        line-height: 1.7;
        font-weight: 500;
        background: #fff;
        border: 2px solid #c7d2fe;
        border-radius: 14px;
        padding: 16px;
        font-style: italic;
        text-align: left;
    }
    .check {
        display: flex;
        gap: 12px;
        align-items: flex-start;
        background: #eef2ff;
        border: 2px solid #c7d2fe;
        border-radius: 14px;
        padding: 14px;
        cursor: pointer;
        transition: border-color 0.2s;
    }
    .check:hover {
        border-color: #4f46e5;
    }
    .check.checked {
        border-color: #22c55e;
        background: #f0fff4;
    }
    .check input {
        width: 20px;
        height: 20px;
        cursor: pointer;
        accent-color: #4f46e5;
        flex-shrink: 0;
        margin-top: 1px;
    }
    .check span {
        font-size: 14px;
        font-weight: 700;
        color: #1e1b4b;
        line-height: 1.4;
    }
    .btn-send {
        background: linear-gradient(135deg, #4f46e5, #6366f1);
        color: #fff;
        border: none;
        border-radius: 50px;
        padding: 16px 24px;
        font-family: 'Fredoka One', cursive;
        font-size: 17px;
        cursor: pointer;
        opacity: 0.35;
        transition: all 0.3s;
        box-shadow: 0 6px 20px rgba(79, 70, 229, 0.25);
    }
    .btn-send.active {
        opacity: 1;
        box-shadow: 0 6px 28px rgba(79, 70, 229, 0.45);
        animation: glow 2s ease-in-out infinite;
    }
    .btn-send:disabled {
        cursor: default;
    }
    @keyframes glow {
        0%,
        100% {
            box-shadow: 0 6px 24px rgba(79, 70, 229, 0.5);
        }
        50% {
            box-shadow:
                0 6px 40px rgba(79, 70, 229, 0.8),
                0 0 60px rgba(167, 139, 250, 0.3);
        }
    }
    .btn-cancel {
        background: none;
        border: none;
        color: #7c7299;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 1px;
        text-transform: uppercase;
        cursor: pointer;
        text-align: center;
    }
    .btn-cancel:hover {
        color: #4f46e5;
    }
</style>
