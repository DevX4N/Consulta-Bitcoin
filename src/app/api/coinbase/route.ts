import { NextResponse } from 'next/server';

export async function GET() {
    try {
        const [tickerRes, statsRes] = await Promise.all([
            fetch('https://api.exchange.coinbase.com/products/BTC-USD/ticker', { headers: { 'User-Agent': 'CryptoDashboard/1.0' } }),
            fetch('https://api.exchange.coinbase.com/products/BTC-USD/stats', { headers: { 'User-Agent': 'CryptoDashboard/1.0' } })
        ]);

        if (!tickerRes.ok || !statsRes.ok) {
            throw new Error('Failed to fetch from Coinbase');
        }

        const ticker = await tickerRes.json();
        const stats = await statsRes.json();

        return NextResponse.json({ ticker, stats });
    } catch (error) {
        console.error('Error fetching from Coinbase:', error);
        return NextResponse.json({ error: 'Failed to fetch from Coinbase' }, { status: 500 });
    }
}
