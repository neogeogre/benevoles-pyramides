import { formState } from './state.svelte';
import { showErr, hideErr } from './ui-errors';
import { validateAvailabilities } from './availability';

export function validate(n: number): boolean {
    hideErr(n);
    if (n === 2) {
        if (!formState.prenom.trim()) {
            showErr(2);
            return false;
        }
    } else if (n === 3) {
        const tel = formState.tel.trim();
        if (!tel || !/^[+0-9]+$/.test(tel)) {
            showErr(3);
            return false;
        }
    } else if (n === 4) {
        if (!validateAvailabilities()) {
            showErr(4);
            return false;
        }
    } else if (n === 6 && !formState.single[6]) {
        showErr(6);
        return false;
    }
    return true;
}
