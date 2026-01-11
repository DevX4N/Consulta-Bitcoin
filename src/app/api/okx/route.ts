import { NextResponse } from 'next/server';

export async function GET() {
    try {
        const res = await fetch('https://www.okx.com/api/v5/market/ticker?instId=BTC-USD');
        if (!res.ok) throw new Error(`OKX API error: ${res.statusText}`);
        const data = await res.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error('Error fetching from OKX:', error);
        return NextResponse.json({ error: 'Failed to fetch from OKX' }, { status: 500 });
    }
}
