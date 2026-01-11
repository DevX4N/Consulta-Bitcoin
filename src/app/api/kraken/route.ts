import { NextResponse } from 'next/server';

export async function GET() {
    try {
        const res = await fetch('https://api.kraken.com/0/public/Ticker?pair=XBTUSD');
        if (!res.ok) throw new Error(`Kraken API error: ${res.statusText}`);
        const data = await res.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error('Error fetching from Kraken:', error);
        return NextResponse.json({ error: 'Failed to fetch from Kraken' }, { status: 500 });
    }
}
