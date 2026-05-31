export const TOTAL = 8;

export type Availability = {
    day: string;
    moment: string;
    duration: string;
    role: string;
};

export type FormState = {
    cur: number;
    multi: { 4: string[]; 5: string[] };
    single: { 6: string | null };
    prenom: string;
    tel: string;
    message: string;
    availabilities: Availability[];
    composer: Availability;
    composerDuplicate: boolean;
    errors: Record<number, boolean>;
    showSuccess: boolean;
};

export const COMPOSER_DEFAULTS: Availability = {
    day: 'Vendredi',
    moment: 'matin',
    duration: '2h',
    role: 'Mise en place',
};

export const formState: FormState = $state({
    cur: 1,
    multi: { 4: [], 5: [] },
    single: { 6: null },
    prenom: '',
    tel: '',
    message: '',
    availabilities: [],
    composer: { ...COMPOSER_DEFAULTS },
    composerDuplicate: false,
    errors: {},
    showSuccess: false,
});
