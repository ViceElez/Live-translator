'use client';

type Props = {
    isListening: boolean;
    onStart: () => void;
    onStop: () => void;
};

export function MicButton({ isListening, onStart, onStop }: Props) {
    return (
        <button
            onClick={isListening ? onStop : onStart}
            className={`px-6 py-3 rounded-full text-white font-medium transition-all ${
                isListening
                    ? 'bg-red-500 hover:bg-red-600'
                    : 'bg-blue-500 hover:bg-blue-600'
            }`}
        >
            {isListening ? '⏹ Stop' : '🎙 Start Listening'}
        </button>
    );
}