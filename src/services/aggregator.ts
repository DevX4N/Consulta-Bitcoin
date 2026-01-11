import { ExchangeTicker, MarketData, Currency } from '@/types';

export function normalizeMarketData(
    tickers: ExchangeTicker[],
    currency: Currency,
    usdBrlRate: number
): MarketData {
    // Convert prices if necessary
    const processedTickers = tickers.map((ticker) => {
        if (currency === 'BRL') {
            return {
                ...ticker,
                bid: ticker.bid * usdBrlRate,
                ask: ticker.ask * usdBrlRate,
                last: ticker.last * usdBrlRate,
            };
        }
        return ticker;
    });

    // Find Best Buy (Lowest Ask)
    const bestBuy = processedTickers.reduce((prev, curr) => {
        return (prev === null || curr.ask < prev.ask) ? curr : prev;
    }, null as ExchangeTicker | null);

    // Find Best Sell (Highest Bid)
    const bestSell = processedTickers.reduce((prev, curr) => {
        return (prev === null || curr.bid > prev.bid) ? curr : prev;
    }, null as ExchangeTicker | null);

    let spread = 0;
    let spreadPercentage = 0;

    if (bestBuy && bestSell) {
        spread = bestSell.bid - bestBuy.ask; // Profit margin: Sell High - Buy Low
        // Note: Usually spread is Ask - Bid (cost), but for arbitrage opportunity we look for Bid > Ask.
        // If standard spread (single exchange) it's Ask - Bid.
        // The user wants "Spread between best buy and best sell" and "Best opportunity".
        // If Bid (Sell at) > Ask (Buy at), there is an arbitrage profit.
        // However, usually market spread is defined as Lowest Ask - Highest Bid (the gap).
        // Let's define spread as the difference. 
        spread = bestBuy.ask - bestSell.bid;
        spreadPercentage = (spread / bestBuy.ask) * 100;
    }

    return {
        exchanges: processedTickers,
        bestBuy,
        bestSell,
        spread,
        spreadPercentage,
        timestamp: Date.now(),
    };
}
