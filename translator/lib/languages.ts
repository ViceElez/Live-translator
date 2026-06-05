export const languages = [
    { code: 'auto', name: 'Auto detect' },
    { code: 'de', name: 'German' },
    { code: 'en', name: 'English' },
    { code: 'it', name: 'Italian' },
    { code: 'hr', name: 'Croatian' },
    { code: 'fr', name: 'French' },
    { code: 'es', name: 'Spanish' },
];

// Web Speech API uses different codes than Lingva
export const speechCodes: Record<string, string> = {
    de: 'de-DE',
    en: 'en-US',
    it: 'it-IT',
    hr: 'hr-HR',
    fr: 'fr-FR',
    es: 'es-ES',
    auto: 'en-US', // fallback for auto
};