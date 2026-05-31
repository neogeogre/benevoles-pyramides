import { submitForm } from './submit-reset';
import { validate } from './form-flow';

export type EngagementState = {
    overlayShown: boolean;
    accepted: boolean;
};

export const engagement: EngagementState = $state({
    overlayShown: false,
    accepted: false,
});

function focusAndScrollTo(selector: string): void {
    const el = document.querySelector<HTMLElement>(selector);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
        setTimeout(() => el.focus({ preventScroll: true }), 350);
    }
}

export function tryShowEngagement(): void {
    if (!validate(2)) {
        focusAndScrollTo('#f-prenom');
        return;
    }
    if (!validate(3)) {
        focusAndScrollTo('#f-tel');
        return;
    }
    if (!validate(4)) {
        focusAndScrollTo('.availability-composer');
        return;
    }
    engagement.overlayShown = true;
}

export function cancelEngagement(): void {
    engagement.overlayShown = false;
}

export async function confirmEngagement(): Promise<void> {
    engagement.overlayShown = false;
    await submitForm();
}
