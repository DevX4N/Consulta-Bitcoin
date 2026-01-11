import { NextResponse } from 'next/server';

export async function GET() {
    try {
        const res = await fetch('https://api.kucoin.com/api/v1/market/stats?symbol=BTC-USDT', {
            headers: { 'Content-Type': 'application/json' }
        });
        if (!res.ok) throw new Error(`KuCoin API error: ${res.statusText}`);
        const data = await res.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error('Error fetching from KuCoin:', error);
        return NextResponse.json({ error: 'Failed to fetch from KuCoin' }, { status: 500 });
    }
}
