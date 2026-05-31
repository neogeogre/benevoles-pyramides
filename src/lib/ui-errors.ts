import { formState } from './state.svelte';

export function showErr(n: number): void {
    formState.errors[n] = true;
}

export function hideErr(n: number): void {
    formState.errors[n] = false;
}
