export type ExchangeName = 'Binance' | 'Coinbase' | 'Kraken' | 'Bitfinex' | 'OKX' | 'KuCoin';

export interface ExchangeTicker {
  name: ExchangeName;
  bid: number;
  ask: number;
  last: number;
  volume24h?: number;
  change24h?: number; // Percentage
  timestamp: number;
}

export interface MarketData {
  exchanges: ExchangeTicker[];
  bestBuy: ExchangeTicker | null; // Lowest Ask
  bestSell: ExchangeTicker | null; // Highest Bid
  spread: number;
  spreadPercentage: number;
  timestamp: number;
}

export type Currency = 'USD' | 'BRL';

export interface ExchangeError {
  name: ExchangeName;
  error: string;
}
