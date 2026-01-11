import { NextResponse } from 'next/server';

export async function GET() {
    try {
        const res = await fetch('https://api-pub.bitfinex.com/v2/ticker/tBTCUSD', {
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!res.ok) {
            throw new Error(`Bitfinex API error: ${res.statusText}`);
        }

        const data = await res.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error('Error fetching from Bitfinex:', error);
        return NextResponse.json(
            { error: 'Failed to fetch data from Bitfinex' },
            { status: 500 }
        );
    }
}
