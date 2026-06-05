'use client';
import { useEffect, useRef } from 'react';

type Props = { captions: string[] };

export function CaptionBox({ captions }: Props) {
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [captions]);

    return (
        <div className="mt-6 h-64 overflow-y-auto border border-gray-200 rounded-xl p-4 bg-white">
            {captions.length === 0 ? (
                <p className="text-gray-300 text-sm">Translated text will appear here...</p>
            ) : (
                captions.map((line, i) => (
                    <p key={i} className="mb-2 text-gray-800">{line}</p>
                ))
            )}
            <div ref={bottomRef} />
        </div>
    );
}