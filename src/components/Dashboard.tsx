'use client';

import { useBitcoinData } from '@/hooks/useBitcoinData';
import { useTranslation } from '@/hooks/useTranslation';
import { TickerCard } from '@/components/TickerCard';
import { CurrencySelector } from '@/components/CurrencySelector';
import { RefreshControl } from '@/components/RefreshControl';
import { PriceChart } from '@/components/PriceChart';
import { Bitcoin, AlertCircle } from 'lucide-react';

export default function Dashboard() {
    const { data, currency, toggleCurrency, intervalMs, setIntervalMs, loading, error, history } = useBitcoinData();
    const t = useTranslation(currency);

    return (
        <div className="min-h-screen bg-[#0f172a] text-slate-100 p-4 md:p-8">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Header */}
                <header className="flex flex-col md:flex-row justify-between items-center gap-4 border-b border-slate-800 pb-6">
                    <div className="flex items-center gap-3">
                        <div className="bg-orange-500 p-2 rounded-full shadow-lg shadow-orange-500/20">
                            <Bitcoin size={32} className="text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
                                {t.headerTitle}
                            </h1>
                            <p className="text-sm text-slate-400">{t.headerSubtitle}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <RefreshControl interval={intervalMs} onChange={setIntervalMs} />
                        <CurrencySelector currency={currency} onToggle={toggleCurrency} />
                    </div>
                </header>

                {/* Status / Error */}
                {error && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl flex items-center gap-2">
                        <AlertCircle size={20} />
                        <span>{error}</span>
                    </div>
                )}

                {/* Content */}
                {loading && !data ? (
                    <div className="h-64 flex items-center justify-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
                    </div>
                ) : (
                    <>
                        {/* Highlights (Spread) */}
                        {data && (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                                    <span className="text-sm text-slate-400 block">{t.bestBuy}</span>
                                    <span className="text-xl font-bold text-emerald-400">{data.bestBuy?.name}</span>
                                </div>
                                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                                    <span className="text-sm text-slate-400 block">{t.bestSell}</span>
                                    <span className="text-xl font-bold text-red-400">{data.bestSell?.name}</span>
                                </div>
                                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                                    <span className="text-sm text-slate-400 block">{t.spread}</span>
                                    <span className="text-xl font-bold text-blue-400">
                                        {new Intl.NumberFormat('en-US', { style: 'percent', minimumFractionDigits: 2 }).format(data.spreadPercentage / 100)}
                                    </span>
                                </div>
                            </div>
                        )}

                        {/* Chart */}
                        <PriceChart history={history} currency={currency} />

                        {/* Exchange Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {data?.exchanges.map((ticker) => (
                                <TickerCard
                                    key={ticker.name}
                                    data={ticker}
                                    currency={currency}
                                    isBestBuy={data.bestBuy?.name === ticker.name}
                                    isBestSell={data.bestSell?.name === ticker.name}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
