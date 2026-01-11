import { useState, useEffect, useCallback, useRef } from 'react';
import { MarketData, Currency } from '@/types';
import { fetchAllTickers, fetchusdBrlRate, fetchHistoricalData } from '@/services/api';
import { normalizeMarketData } from '@/services/aggregator';

export function useBitcoinData(initialInterval: number = 30000) {
    const [data, setData] = useState<MarketData | null>(null);
    const [currency, setCurrency] = useState<Currency>('BRL');
    const [intervalMs, setIntervalMs] = useState<number>(initialInterval);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [history, setHistory] = useState<{ timestamp: number; price: number }[]>([]);

    const rateRef = useRef<number>(5.0); // Cache rate
    const historyLoaded = useRef<boolean>(false);

    const fetchData = useCallback(async () => {
        try {
            const rate = await fetchusdBrlRate();
            rateRef.current = rate;

            const tickers = await fetchAllTickers();
            const normalized = normalizeMarketData(tickers, currency, rate);

            setData(normalized);

            // Calculate average price for history
            if (normalized.exchanges.length > 0) {
                const avg = normalized.exchanges.reduce((sum, item) => sum + item.last, 0) / normalized.exchanges.length;
                setHistory(prev => {
                    const newPoint = { timestamp: Date.now(), price: avg };
                    const newHistory = [...prev, newPoint];
                    return newHistory.slice(-60); // Keep last 60 points (1 hour if 1min interval, or 50 if fast)
                });
            }

            setError(null);
        } catch (err) {
            console.error(err);
            setError('Failed to fetch data');
        } finally {
            setLoading(false);
        }
    }, [currency]);

    // Initial History Load
    useEffect(() => {
        const loadHistory = async () => {
            if (historyLoaded.current) return;
            historyLoaded.current = true;

            try {
                // Fetch rate first to convert history if needed
                const rate = await fetchusdBrlRate();
                rateRef.current = rate;

                const hist = await fetchHistoricalData();
                // Convert to current currency
                const converted = hist.map(h => ({
                    ...h,
                    price: currency === 'BRL' ? h.price * rate : h.price
                }));
                // Only set if history is empty (avoid overwriting live updates if they raced)
                setHistory(prev => prev.length === 0 ? converted : prev);
            } catch (e) {
                console.error('Failed to load history', e);
            }
        };
        loadHistory();
    }, [currency]); // Re-run if currency changes? 
    // Issue: If currency changes, we want to reload history in new currency? 
    // Current toggleCurrency clears history. So yes. 
    // Warning: we need to reset historyLoaded on currency change.

    // Effect for polling
    useEffect(() => {
        fetchData(); // Initial fetch
        const id = setInterval(fetchData, intervalMs);
        return () => clearInterval(id);
    }, [fetchData, intervalMs]);

    const toggleCurrency = () => {
        setCurrency((prev) => (prev === 'BRL' ? 'USD' : 'BRL'));
        setHistory([]); // Clear history
        historyLoaded.current = false; // Allow reload
    };

    return {
        data,
        currency,
        toggleCurrency,
        intervalMs,
        setIntervalMs,
        loading,
        error,
        history,
        refresh: fetchData
    };
}
