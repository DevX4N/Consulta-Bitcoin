import { Clock } from 'lucide-react';

interface Props {
    interval: number;
    onChange: (ms: number) => void;
}

const INTERVALS = [
    { label: '5s', value: 5000 },
    { label: '10s', value: 10000 },
    { label: '30s', value: 30000 },
];

export function RefreshControl({ interval, onChange }: Props) {
    return (
        <div className="flex items-center space-x-2 bg-slate-800 p-1 rounded-lg border border-slate-700">
            <div className="px-2 text-slate-400">
                <Clock size={16} />
            </div>
            {INTERVALS.map((opt) => (
                <button
                    key={opt.value}
                    onClick={() => onChange(opt.value)}
                    className={`px-3 py-1 rounded text-sm font-medium transition-colors ${interval === opt.value
                            ? 'bg-slate-600 text-white'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                >
                    {opt.label}
                </button>
            ))}
        </div>
    );
}
