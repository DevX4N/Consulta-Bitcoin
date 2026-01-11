import { ExchangeTicker, Currency } from '@/types';
import { formatCurrency } from '@/utils/format';
import { ArrowUp, ArrowDown, ExternalLink } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';

interface Props {
    data: ExchangeTicker;
    currency: Currency;
    isBestBuy?: boolean;
    isBestSell?: boolean;
}

const EXCHANGE_URLS: Record<string, string> = {
    Binance: 'https://www.binance.com/en/trade/BTC_USDT',
    Coinbase: 'https://www.coinbase.com/price/bitcoin',
    Kraken: 'https://www.kraken.com/prices/btc-bitcoin-price-chart/usd-us-dollar',
    Bitfinex: 'https://trading.bitfinex.com/t/BTC:USD',
    OKX: 'https://www.okx.com/trade-spot/btc-usdt',
    KuCoin: 'https://www.kucoin.com/trade/BTC-USDT'
};

export function TickerCard({ data, currency, isBestBuy, isBestSell }: Props) {
    const t = useTranslation(currency);

    const changeColor =
        (data.change24h || 0) >= 0 ? 'text-emerald-400' : 'text-red-400';
    const ChangeIcon = (data.change24h || 0) >= 0 ? ArrowUp : ArrowDown;

    const url = EXCHANGE_URLS[data.name] || '#';

    return (
        <div
            className={`relative p-4 rounded-xl border bg-slate-800 shadow-sm transition-all hover:shadow-lg ${isBestBuy
                    ? 'border-emerald-500/50 shadow-emerald-500/10 ring-1 ring-emerald-500/20'
                    : isBestSell
                        ? 'border-red-500/50 shadow-red-500/10 ring-1 ring-red-500/20'
                        : 'border-slate-700'
                }`}
        >
            {(isBestBuy || isBestSell) && (
                <div
                    className={`absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${isBestBuy ? 'bg-emerald-500 text-emerald-950' : 'bg-red-500 text-red-950'
                        }`}
                >
                    {isBestBuy ? t.bestBuy : t.bestSell}
                </div>
            )}

            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-lg font-bold text-slate-100">{data.name}</h3>
                    {data.change24h !== undefined && (
                        <div className={`flex items-center text-xs font-medium ${changeColor} mt-1`}>
                            <ChangeIcon size={12} className="mr-1" />
                            {Math.abs(data.change24h).toFixed(2)}% {t['24h']}
                        </div>
                    )}
                </div>
                <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-500 hover:text-slate-300 cursor-pointer transition-colors p-1"
                    title={`Open ${data.name}`}
                >
                    <ExternalLink size={16} />
                </a>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <span className="text-xs text-slate-400 uppercase font-semibold">{t.buyPrice}</span>
                    <div className="text-lg font-mono font-medium text-emerald-400 mt-1">
                        {formatCurrency(data.ask, currency)}
                    </div>
                </div>
                <div className="text-right">
                    <span className="text-xs text-slate-400 uppercase font-semibold">{t.sellPrice}</span>
                    <div className="text-lg font-mono font-medium text-red-400 mt-1">
                        {formatCurrency(data.bid, currency)}
                    </div>
                </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-700 flex justify-between items-center text-xs text-slate-500">
                <span>{t.last} {formatCurrency(data.last, currency)}</span>
                <span>{t.updated} {new Date(data.timestamp).toLocaleTimeString()}</span>
            </div>
        </div>
    );
}
