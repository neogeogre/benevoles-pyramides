<script lang="ts">
    import { formState } from '../state.svelte';
</script>

<div class="card">
    <div class="step-tag">💬 Suppléments</div>
    <div class="question">Un petit mot pour <span class="hl">nous</span> ? 😊</div>
    <div class="hint">
        ✍️ Motivation, contraintes, talents cachés... tout est bienvenu !
    </div>
    <textarea
        placeholder="Je peux porter des caisses lourdes ..."
        bind:value={formState.message}
    ></textarea>
</div>
