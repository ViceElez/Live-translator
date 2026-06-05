'use client';
import { useRef, useState } from 'react';
import { speechCodes } from '@/lib/languages';

export function useSpeechRecognition(sourceLang: string, onFinalText?: (text: string) => void) {
    const [interimText, setInterimText] = useState('');
    const [isListening, setIsListening] = useState(false);
    const recognitionRef = useRef<any>(null);
    const isListeningRef = useRef(false);

    const start = () => {
        const SpeechRecognition =
            (window as any).SpeechRecognition ||
            (window as any).webkitSpeechRecognition;

        if (!SpeechRecognition) {
            alert('Speech recognition is only supported in Chrome or Edge.');
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = speechCodes[sourceLang] || 'en-US';

        recognition.onresult = (event: any) => {
            let interimAccum = '';

            for (let i = event.resultIndex; i < event.results.length; i++) {
                const transcript = event.results[i][0].transcript.trim();
                if (event.results[i].isFinal) {
                    // Fire translation immediately for each final sentence
                    if (transcript) onFinalText?.(transcript);
                } else {
                    interimAccum += transcript;
                }
            }

            setInterimText(interimAccum);
        };

        recognition.onend = () => {
            if (isListeningRef.current) recognition.start();
        };

        recognition.onerror = (event: any) => {
            if (event.error === 'not-allowed') {
                alert('Microphone permission denied. Please allow mic access.');
                stop();
            }
        };

        recognitionRef.current = recognition;
        recognition.start();
        isListeningRef.current = true;
        setIsListening(true);
    };

    const stop = () => {
        isListeningRef.current = false;
        recognitionRef.current?.stop();
        setIsListening(false);
        setInterimText('');
    };

    return { interimText, isListening, start, stop };
}