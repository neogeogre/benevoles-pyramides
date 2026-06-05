import { formState, COMPOSER_DEFAULTS } from './state.svelte';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = '33b3b14d-e0b9-4610-a760-d16c7328dea3';

export async function submitForm(): Promise<void> {
    const recap = {
        prenom: formState.prenom.trim(),
        tel: formState.tel.trim(),
        availabilities: formState.availabilities,
        message: formState.message.trim(),
        submittedAt: new Date().toISOString(),
    };

    try {
        const res = await fetch(WEB3FORMS_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
            },
            body: JSON.stringify({
                access_key: WEB3FORMS_ACCESS_KEY,
                subject: 'nouveau bénévole: Les Pyramides',
                from_name: 'Les-Pyramides-form',
                prenom: recap.prenom,
                tel: recap.tel,
                availabilities: JSON.stringify(recap.availabilities, null, 2),
                message: recap.message,
                submittedAt: recap.submittedAt,
            }),
        });
        const data = await res.json().catch(() => ({}));
        if (!data?.success) {
            console.error('Web3Forms rejected the submission:', data);
        }
    } catch (err) {
        console.error('Failed to send candidature email', err);
    }

    formState.showSuccess = true;
}

export function reset(): void {
    formState.cur = 1;
    formState.multi[4] = [];
    formState.multi[5] = [];
    formState.single[6] = null;
    formState.prenom = '';
    formState.tel = '';
    formState.message = '';
    formState.availabilities = [];
    formState.composer = { ...COMPOSER_DEFAULTS };
    formState.composerDuplicate = false;
    for (const k of Object.keys(formState.errors)) {
        formState.errors[Number(k)] = false;
    }
    formState.showSuccess = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
