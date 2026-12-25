import { fetchIndex, fetchTicker } from './finnode';
import { getMeta } from './companyMeta';

export interface PricePoint { date: string; close: number }

export interface Stock {
  symbol: string;
  name: string;
  sector: string;
  emoji: string;
  price: number;
  updated: string;
  changePercent: number;
  history: PricePoint[];
  isDemo: boolean;
}

// Module-level cache (lives for the page session)
let cache: Stock[] = [];

function demoStock(symbol: string): Stock {
  const meta = getMeta(symbol);
  const history: PricePoint[] = Array.from({ length: 30 }, (_, i) => ({
    date: `demo-${i}`,
    close: meta.demoPrice + i * 0.3 + Math.sin(i * 0.8) * meta.demoPrice * 0.03,
  }));
  return {
    symbol,
    name: meta.name,
    sector: meta.sector,
    emoji: meta.emoji,
    price: history[history.length - 1].close,
    updated: 'unavailable',
    changePercent: 0,
    history,
    isDemo: true,
  };
}

function mapTicker(data: Awaited<ReturnType<typeof fetchTicker>>): Stock | null {
  if (!data.prices?.length) return null;
  const sorted = [...data.prices].sort((a, b) => a.Date.localeCompare(b.Date));
  const history = sorted.map(p => ({ date: p.Date, close: p.Close }));
  const latest = sorted[sorted.length - 1].Close;
  const prev = sorted.length >= 2 ? sorted[sorted.length - 2].Close : latest;
  const changePct = prev !== 0 ? ((latest - prev) / prev) * 100 : 0;
  const meta = getMeta(data.symbol);
  return {
    symbol: data.symbol,
    name: meta.name,
    sector: meta.sector,
    emoji: meta.emoji,
    price: latest,
    updated: data.updated,
    changePercent: changePct,
    history,
    isDemo: false,
  };
}

export async function getAllStocks(): Promise<Stock[]> {
  if (cache.length) return cache;
  return refreshAll();
}

export async function refreshAll(): Promise<Stock[]> {
  try {
    const index = await fetchIndex();
    const results = await Promise.allSettled(
      index.tickers.map(t => fetchTicker(t))
    );
    const stocks = results.map((r, i) => {
      if (r.status === 'fulfilled') {
        return mapTicker(r.value) ?? demoStock(index.tickers[i]);
      }
      return demoStock(index.tickers[i]);
    });
    cache = stocks;
    return stocks;
  } catch {
    // Full fallback
    const { COMPANY_META } = await import('./companyMeta');
    cache = Object.keys(COMPANY_META).map(demoStock);
    return cache;
  }
}

export function getCachedStock(symbol: string): Stock | undefined {
  return cache.find(s => s.symbol === symbol);
}
