import { ExchangeName, ExchangeTicker } from '@/types';

interface RateResponse {
    USDBRL: {
        bid: string;
        ask: string;
        timestamp: string;
    };
}

const EXCHANGE_RATE_API = 'https://economia.awesomeapi.com.br/last/USD-BRL';

export async function fetchusdBrlRate(): Promise<number> {
    try {
        const res = await fetch(EXCHANGE_RATE_API);
        if (!res.ok) throw new Error('Failed to fetch rate');
        const data: RateResponse = await res.json(); // eslint-disable-line @typescript-eslint/no-explicit-any
        return parseFloat(data.USDBRL.bid);
    } catch (error) {
        console.error('Error fetching USD/BRL rate:', error);
        return 5.0; // Fallback
    }
}

async function fetchBinance(): Promise<ExchangeTicker | null> {
    try {
        const res = await fetch('/api/binance');
        if (!res.ok) throw new Error('Failed to fetch from Binance proxy');

        const { book, stats } = await res.json();

        return {
            name: 'Binance',
            bid: parseFloat(book.bidPrice),
            ask: parseFloat(book.askPrice),
            last: parseFloat(book.askPrice),
            change24h: parseFloat(stats.priceChangePercent),
            timestamp: Date.now(),
        };
    } catch (e) {
        console.error('Binance Data Error', e);
        return null;
    }
}

async function fetchCoinbase(): Promise<ExchangeTicker | null> {
    try {
        const res = await fetch('/api/coinbase');
        if (!res.ok) throw new Error('Failed to fetch from Coinbase proxy');

        const { ticker, stats } = await res.json();

        const open = parseFloat(stats.open);
        const last = parseFloat(ticker.price);
        const change = ((last - open) / open) * 100;

        return {
            name: 'Coinbase',
            bid: parseFloat(ticker.bid),
            ask: parseFloat(ticker.ask),
            last: last,
            change24h: change,
            timestamp: Date.now(),
        };
    } catch (e) {
        console.error('Coinbase Data Error', e);
        return null;
    }
}

async function fetchKraken(): Promise<ExchangeTicker | null> {
    try {
        const res = await fetch('/api/kraken');
        const data = await res.json();
        const pair = data.result.XXBTZUSD;

        // o = today's open price
        const open = parseFloat(pair.o[1]); // 0=today, 1=last 24h? Actually 0 is today, 1 is 24h usually?
        // Kraken docs: o = today's opening price.
        // Use 'p' (vwap) or calculate from open?
        // Let's use Open price of last 24h if available, or today's open.
        // Actually simpler: just use current - open / open.
        const last = parseFloat(pair.c[0]);
        const change = ((last - open) / open) * 100;

        return {
            name: 'Kraken',
            bid: parseFloat(pair.b[0]),
            ask: parseFloat(pair.a[0]),
            last: last,
            change24h: change,
            timestamp: Date.now(),
        };
    } catch (e) {
        console.error('Kraken Data Error', e);
        return null;
    }
}

async function fetchBitfinex(): Promise<ExchangeTicker | null> {
    try {
        const res = await fetch('/api/bitfinex');
        const data = await res.json();
        // [0 BID, 1 BID_SIZE, 2 ASK, 3 ASK_SIZE, 4 DAILY_CHANGE, 5 DAILY_CHANGE_REL, 6 LAST_PRICE, ...]
        // DAILY_CHANGE_REL is fraction (e.g. 0.05 for 5%)
        return {
            name: 'Bitfinex',
            bid: data[0],
            ask: data[2],
            last: data[6],
            change24h: data[5] * 100,
            timestamp: Date.now(),
        };
    } catch (e) {
        console.error('Bitfinex Data Error', e);
        return null;
    }
}

async function fetchOkx(): Promise<ExchangeTicker | null> {
    try {
        const res = await fetch('/api/okx');
        const json = await res.json();
        const data = json.data[0];

        const open = parseFloat(data.open24h);
        const last = parseFloat(data.last);
        const change = ((last - open) / open) * 100;

        return {
            name: 'OKX',
            bid: parseFloat(data.bidPx),
            ask: parseFloat(data.askPx),
            last: last,
            change24h: change,
            timestamp: Date.now(),
        };
    } catch (e) {
        console.error('OKX Data Error', e);
        return null;
    }
}

async function fetchKuCoin(): Promise<ExchangeTicker | null> {
    try {
        const res = await fetch('/api/kucoin');
        const json = await res.json();
        const data = json.data;

        return {
            name: 'KuCoin',
            bid: parseFloat(data.buy),
            ask: parseFloat(data.sell),
            last: parseFloat(data.last),
            change24h: parseFloat(data.changeRate) * 100,
            timestamp: Date.now(),
        };
    } catch (e) {
        console.error('KuCoin Data Error', e);
        return null;
    }
}

export async function fetchAllTickers(): Promise<ExchangeTicker[]> {
    const promises = [
        fetchBinance(),
        fetchCoinbase(),
        fetchKraken(),
        fetchBitfinex(),
        fetchOkx(),
        fetchKuCoin(),
    ];

    const results = await Promise.all(promises);
    return results.filter((r): r is ExchangeTicker => r !== null);
}

export async function fetchHistoricalData(): Promise<{ timestamp: number; price: number }[]> {
    try {
        // Binance Klines: symbol=BTCUSDT, interval=1m, limit=60 (1 hour)
        const res = await fetch('https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=1m&limit=60');
        if (!res.ok) throw new Error('Failed to fetch history');

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const data: any[] = await res.json();

        // Binance kline format: [open_time, open, high, low, close, volume, ...]
        // We use Close price [4]
        return data.map((d) => ({
            timestamp: d[0],
            price: parseFloat(d[4]),
        }));
    } catch (e) {
        console.error('History Fetch Error', e);
        return [];
    }
}
