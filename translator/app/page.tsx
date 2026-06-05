'use client';
import { useState } from 'react';
import { MicButton } from '@/components/MicButton';
import { CaptionBox } from '@/components/CaptionBox';
import { InterimText } from '@/components/InterimText';
import { LanguageSelect } from '@/components/LanguageSelect';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';

const LINGVA_INSTANCES = [
    'https://lingva.ml',
    'https://lingva.thedaviddelta.com',
];

async function translateDirect(text: string, sourceLang: string, targetLang: string): Promise<string> {
    const source = sourceLang === 'auto' ? 'auto' : sourceLang;
    const encoded = encodeURIComponent(text);

    for (const instance of LINGVA_INSTANCES) {
        try {
            const res = await fetch(`${instance}/api/v1/${source}/${targetLang}/${encoded}`);
            if (res.ok) {
                const data = await res.json();
                if (data.translation) return data.translation;
            }
        } catch {
            // try next instance
        }
    }
    return text; // fallback: show original if all fail
}

export default function TranslatePage() {
    const [sourceLang, setSourceLang] = useState('auto');
    const [targetLang, setTargetLang] = useState('en');
    const [captions, setCaptions] = useState<string[]>([]);
    const [isTranslating, setIsTranslating] = useState(false);

    const handleFinalText = async (text: string) => {
        setIsTranslating(true);
        try {
            const translated = await translateDirect(text, sourceLang, targetLang);
            setCaptions(prev => [...prev, translated]);
        } finally {
            setIsTranslating(false);
        }
    };

    const { interimText, isListening, start, stop } =
        useSpeechRecognition(sourceLang, handleFinalText);

    return (
        <main className="max-w-2xl mx-auto px-4 py-12">
            <h1 className="text-2xl font-medium mb-8">Live Translate</h1>

            <div className="flex gap-4 mb-8">
                <LanguageSelect
                    label="Speaking"
                    value={sourceLang}
                    onChange={setSourceLang}
                />
                <LanguageSelect
                    label="Translate to"
                    value={targetLang}
                    onChange={setTargetLang}
                    excludeAuto
                />
            </div>

            <MicButton isListening={isListening} onStart={start} onStop={stop} />

            {isListening && (
                <p className="text-xs text-green-500 mt-2">
                    {isTranslating ? 'Translating...' : 'Listening...'}
                </p>
            )}

            <InterimText text={interimText} />
            <CaptionBox captions={captions} />

            {captions.length > 0 && (
                <button
                    onClick={() => setCaptions([])}
                    className="mt-4 text-sm text-gray-400 hover:text-gray-600"
                >
                    Clear captions
                </button>
            )}
        </main>
    );
}