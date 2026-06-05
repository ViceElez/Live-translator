import { languages } from '@/lib/languages';

type Props = {
    label: string;
    value: string;
    onChange: (val: string) => void;
    excludeAuto?: boolean;
};

export function LanguageSelect({ label, value, onChange, excludeAuto }: Props) {
    const list = excludeAuto ? languages.filter(l => l.code !== 'auto') : languages;
    return (
        <div className="flex flex-col gap-1">
            <label className="text-sm text-gray-500">{label}</label>
            <select
                value={value}
                onChange={e => onChange(e.target.value)}
                className="border border-gray-200 rounded-lg px-3 py-2 text-sm"
            >
                {list.map(l => (
                    <option key={l.code} value={l.code}>{l.name}</option>
                ))}
            </select>
        </div>
    );
}