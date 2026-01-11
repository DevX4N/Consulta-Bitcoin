import { Currency } from '@/types';

interface Props {
    currency: Currency;
    onToggle: () => void;
}

export function CurrencySelector({ currency, onToggle }: Props) {
    return (
        <div className="flex items-center space-x-2 bg-slate-800 p-1 rounded-lg border border-slate-700">
            <button
                onClick={() => currency !== 'BRL' && onToggle()}
                className={`px-3 py-1 rounded text-sm font-semibold transition-colors ${currency === 'BRL'
                        ? 'bg-emerald-500 text-white shadow'
                        : 'text-slate-400 hover:text-white'
                    }`}
            >
                BRL
            </button>
            <button
                onClick={() => currency !== 'USD' && onToggle()}
                className={`px-3 py-1 rounded text-sm font-semibold transition-colors ${currency === 'USD'
                        ? 'bg-blue-500 text-white shadow'
                        : 'text-slate-400 hover:text-white'
                    }`}
            >
                USD
            </button>
        </div>
    );
}
