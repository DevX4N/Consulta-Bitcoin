import { Currency } from '@/types';

type Dictionary = {
    headerTitle: string;
    headerSubtitle: string;
    bestBuy: string;
    bestSell: string;
    spread: string;
    priceTrend: string;
    waitingData: string;
    avgPrice: string;
    buyPrice: string;
    sellPrice: string;
    last: string;
    updated: string;
    '24h': string;
};

const en: Dictionary = {
    headerTitle: 'Bitcoin Tracker',
    headerSubtitle: 'Real-time market intelligence',
    bestBuy: 'Best Buy Price',
    bestSell: 'Best Sell Price',
    spread: 'Spread Opportunity',
    priceTrend: 'Price Trend (Average)',
    waitingData: 'Waiting for data points...',
    avgPrice: 'Avg Price',
    buyPrice: 'Buy Price (Ask)',
    sellPrice: 'Sell Price (Bid)',
    last: 'Last:',
    updated: 'Updated:',
    '24h': '(24h)',
};

const pt: Dictionary = {
    headerTitle: 'Rastreador Bitcoin',
    headerSubtitle: 'Inteligência de mercado em tempo real',
    bestBuy: 'Melhor Compra',
    bestSell: 'Melhor Venda',
    spread: 'Oportunidade (Spread)',
    priceTrend: 'Tendência de Preço (Média)',
    waitingData: 'Aguardando dados...',
    avgPrice: 'Preço Médio',
    buyPrice: 'Compra (Ask)',
    sellPrice: 'Venda (Bid)',
    last: 'Último:',
    updated: 'Atualizado:',
    '24h': '(24h)',
};

export function useTranslation(currency: Currency) {
    return currency === 'BRL' ? pt : en;
}
