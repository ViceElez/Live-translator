type Props = { text: string };

export function InterimText({ text }: Props) {
    if (!text) return null;
    return (
        <p className="text-gray-400 italic text-sm mt-4 min-h-6">
            {text}...
        </p>
    );
}