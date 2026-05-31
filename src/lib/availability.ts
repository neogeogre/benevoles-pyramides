import { formState } from './state.svelte';
import { hideErr } from './ui-errors';

export interface Role {
    value: string;
    label: string;
}

export const DAYS: string[] = ['Vendredi', 'Samedi'];

export const MOMENTS: string[] = ['matin', 'après-midi', 'soirée'];

export const DURATIONS: string[] = ['2h', '4h'];

export const ROLES: Role[] = [
    { value: 'Mise en place', label: '🪑 Mise en place' },
    { value: 'Caisse', label: '💳 Caisse' },
    { value: 'Bar', label: '🍹 Bar' },
    { value: 'Rangement', label: '📦 Rangement' },
];

let dupTimerId: ReturnType<typeof setTimeout> | null = null;

export function addAvailability(): void {
    const { day, moment, duration, role } = formState.composer;
    const exists = formState.availabilities.some(
        (a) => a.day === day && a.moment === moment,
    );
    if (exists) {
        formState.composerDuplicate = true;
        if (dupTimerId !== null) clearTimeout(dupTimerId);
        dupTimerId = setTimeout(() => {
            formState.composerDuplicate = false;
            dupTimerId = null;
        }, 2500);
        return;
    }
    formState.composerDuplicate = false;
    if (dupTimerId !== null) {
        clearTimeout(dupTimerId);
        dupTimerId = null;
    }
    formState.availabilities = [
        ...formState.availabilities,
        { day, moment, duration, role },
    ];
    hideErr(4);
}

export function removeAvailability(index: number): void {
    formState.availabilities = formState.availabilities.filter((_, i) => i !== index);
}

export function validateAvailabilities(): boolean {
    return formState.availabilities.length > 0;
}
