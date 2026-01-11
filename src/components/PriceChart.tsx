import { XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Currency } from '@/types';
import { formatCurrency } from '@/utils/format';
import { useTranslation } from '@/hooks/useTranslation';

interface Props {
    history: { timestamp: number; price: number }[];
    currency: Currency;
}

export function PriceChart({ history, currency }: Props) {
    const t = useTranslation(currency);

    if (history.length < 2) {
        return (
            <div className="h-72 w-full flex items-center justify-center text-slate-500 border border-slate-700 border-dashed rounded-xl bg-slate-800">
                {t.waitingData}
            </div>
        );
    }

    return (
        <div className="h-72 w-full bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-sm overflow-hidden">
            <h3 className="text-lg font-bold text-slate-100 mb-4">{t.priceTrend}</h3>
            <div className="w-full h-[85%]">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={history}>
                        <defs>
                            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <XAxis
                            dataKey="timestamp"
                            tickFormatter={(ts) => new Date(ts).toLocaleTimeString()}
                            stroke="#64748b"
                            fontSize={12}
                            tickMargin={10}
                        />
                        <YAxis
                            domain={['auto', 'auto']}
                            tickFormatter={(val) => formatCurrency(val, currency)}
                            stroke="#64748b"
                            fontSize={12}
                            width={80}
                        />
                        <Tooltip
                            labelFormatter={(ts) => new Date(ts).toLocaleTimeString()}
                            // eslint-disable-next-line @typescript-eslint/no-explicit-any
                            formatter={(val: any) => [
                                formatCurrency(Number(val), currency),
                                t.avgPrice
                            ]}
                            contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }}
                        />
                        <Area
                            type="monotone"
                            dataKey="price"
                            stroke="#f59e0b"
                            fillOpacity={1}
                            fill="url(#colorPrice)"
                            strokeWidth={2}
                            animationDuration={500}
                            isAnimationActive={false}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
