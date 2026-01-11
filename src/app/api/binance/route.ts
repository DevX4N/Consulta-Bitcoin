import { NextResponse } from 'next/server';

export async function GET() {
    try {
        const [bookRes, statsRes] = await Promise.all([
            fetch('https://api.binance.com/api/v3/ticker/bookTicker?symbol=BTCUSDT'),
            fetch('https://api.binance.com/api/v3/ticker/24hr?symbol=BTCUSDT')
        ]);

        if (!bookRes.ok || !statsRes.ok) {
            throw new Error('Failed to fetch from Binance');
        }

        const book = await bookRes.json();
        const stats = await statsRes.json();

        return NextResponse.json({ book, stats });
    } catch (error) {
        console.error('Error fetching from Binance:', error);
        return NextResponse.json({ error: 'Failed to fetch from Binance' }, { status: 500 });
    }
}
